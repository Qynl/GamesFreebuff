import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { BuildingData, ParkData, StreetData } from './types';
import type { RoadNetwork } from './roads';
import { buildRoadClipIndex, CURB_HEIGHT, roadBlockDepth } from './streetscape';

/**
 * streetLife.ts
 * ------------
 * Procedural instancing for the Midtown scene. Every visible item in this
 * module is a THREE.InstancedMesh. Instance transforms come from the real
 * street centerlines, park polygons and building footprints in MapDataset.
 *
 * Local conventions:
 *   - 1 unit = 1 meter, +X east, +Z south, +Y up.
 *   - Cars point along local +Z. Street lamps / signals reach along local +X.
 *   - One RNG instance drives all geometry, so a seed produces the same world.
 */

export interface StreetLifeOptions {
  carCount?: number;
  lampSpacing?: number;
  treeCount?: number;
  seed?: number;
}

export interface InstancedWorld {
  group: THREE.Group;
  lampEmitters: { x: number; y: number; z: number; color: THREE.ColorRepresentation }[];
  stats: {
    batches: number;
    cars: number;
    lamps: number;
    trees: number;
    roofProps: number;
    sidewalkProps: number;
    instances: number;
  };
  update(dt: number, elapsed: number, nightFactor: number): void;
  dispose(): void;
}

interface P2 {
  x: number;
  z: number;
}

interface Polyline {
  street: StreetData;
  pts: P2[];
  /** cum[i] = arc length from pts[0] to pts[i]. */
  cum: number[];
  len: number;
}

interface RouteSample {
  x: number;
  z: number;
  /** Unit tangent pointing in the direction of increasing arc length. */
  tx: number;
  tz: number;
}

interface Car {
  route: Polyline;
  s: number;
  speed: number;
  dir: 1 | -1;
  laneOffset: number;
  sx: number;
  sy: number;
  taxi: boolean;
  signIndex: number;
}

interface LampSpec {
  x: number;
  z: number;
  yaw: number;
  color: number;
}

interface TreeSpec {
  x: number;
  z: number;
  scale: number;
  yaw: number;
  color: number;
  upperColor: number;
  park: boolean;
}

interface ParkRing {
  ring: number[];
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  area: number;
}

const ROUTE_LIMIT = 1480; // + max lane offset stays inside the ±1500m contract
const DEFAULT_SEED = 20261227;
/** Dense hero zone: Times Square / 7th Avenue / Bryant Park / Empire State. */
const CORE = { minX: -230, maxX: 280, minZ: -520, maxZ: 1100 };

function inCore(x: number, z: number): boolean {
  return x >= CORE.minX && x <= CORE.maxX && z >= CORE.minZ && z <= CORE.maxZ;
}
const UP = new THREE.Vector3(0, 1, 0);
const IDENTITY_Q = new THREE.Quaternion();

// ---------------------------------------------------------------------------
// Deterministic RNG helpers
// ---------------------------------------------------------------------------

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle<T>(items: T[], rng: () => number): T[] {
  const copy = items.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

function makeCdf(weights: number[]): number[] {
  const cdf = new Array<number>(weights.length);
  let total = 0;
  for (let i = 0; i < weights.length; i++) {
    total += Math.max(0, weights[i]);
    cdf[i] = total;
  }
  return cdf;
}

function pickWeightedIndex(cdf: number[], rng: () => number): number {
  const total = cdf.length > 0 ? cdf[cdf.length - 1] : 0;
  if (total <= 0) return 0;
  const target = rng() * total;
  let lo = 0;
  let hi = cdf.length - 1;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (cdf[mid] < target) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

// ---------------------------------------------------------------------------
// Geometry / street helpers
// ---------------------------------------------------------------------------

function parseStreetPoints(pts: number[]): P2[] {
  const out: P2[] = [];
  for (let i = 0; i + 1 < pts.length; i += 2) {
    const x = pts[i];
    const z = pts[i + 1];
    if (!Number.isFinite(x) || !Number.isFinite(z)) continue;
    const prev = out[out.length - 1];
    if (prev && Math.hypot(prev.x - x, prev.z - z) < 0.05) continue;
    out.push({ x, z });
  }
  return out;
}

/** Liang–Barsky segment clip against the square [-max, max] on X and Z. */
function clipSegment(a: P2, b: P2, max: number): [P2, P2] | null {
  const dx = b.x - a.x;
  const dz = b.z - a.z;
  let t0 = 0;
  let t1 = 1;
  const p = [-dx, dx, -dz, dz];
  const q = [a.x + max, max - a.x, a.z + max, max - a.z];
  for (let i = 0; i < 4; i++) {
    if (Math.abs(p[i]) < 1e-9) {
      if (q[i] < 0) return null;
    } else {
      const r = q[i] / p[i];
      if (p[i] < 0) {
        if (r > t1) return null;
        if (r > t0) t0 = r;
      } else {
        if (r < t0) return null;
        if (r < t1) t1 = r;
      }
    }
  }
  if (t0 > t1) return null;
  return [
    { x: a.x + dx * t0, z: a.z + dz * t0 },
    { x: a.x + dx * t1, z: a.z + dz * t1 },
  ];
}

function clipPolyline(pts: P2[], max: number): P2[][] {
  const pieces: P2[][] = [];
  let current: P2[] = [];
  for (let i = 0; i + 1 < pts.length; i++) {
    const clipped = clipSegment(pts[i], pts[i + 1], max);
    if (!clipped) {
      if (current.length >= 2) pieces.push(current);
      current = [];
      continue;
    }
    const [c0, c1] = clipped;
    if (current.length === 0) {
      current.push(c0);
    } else {
      const last = current[current.length - 1];
      if (Math.hypot(last.x - c0.x, last.z - c0.z) > 0.05) {
        if (current.length >= 2) pieces.push(current);
        current = [c0];
      }
    }
    current.push(c1);
  }
  if (current.length >= 2) pieces.push(current);
  return pieces;
}

function makePolyline(street: StreetData, pts: P2[]): Polyline | null {
  if (pts.length < 2) return null;
  const cum = [0];
  for (let i = 1; i < pts.length; i++) {
    const d = Math.hypot(pts[i].x - pts[i - 1].x, pts[i].z - pts[i - 1].z);
    if (d < 0.25) {
      // Drop near-duplicate vertices; keep cumulative array aligned.
      pts.splice(i, 1);
      i--;
      continue;
    }
    cum.push(cum[i - 1] + d);
  }
  if (pts.length < 2) return null;
  const len = cum[cum.length - 1];
  if (!Number.isFinite(len) || len < 1) return null;
  return { street, pts, cum, len };
}

function buildRoutes(streets: StreetData[], kinds: StreetData['kind'][], minLen: number): Polyline[] {
  const routes: Polyline[] = [];
  for (const street of streets) {
    if (!kinds.includes(street.kind)) continue;
    const raw = parseStreetPoints(street.pts);
    if (raw.length < 2) continue;
    for (const piece of clipPolyline(raw, ROUTE_LIMIT)) {
      const route = makePolyline(street, piece);
      if (route && route.len >= minLen) routes.push(route);
    }
  }
  return routes;
}

function sampleAt(route: Polyline, s: number): RouteSample {
  const cum = route.cum;
  const clamped = Math.min(Math.max(s, 0), route.len - 1e-4);
  let lo = 0;
  let hi = cum.length - 2;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (cum[mid] <= clamped) lo = mid;
    else hi = mid - 1;
  }
  const i = Math.max(0, Math.min(lo, route.pts.length - 2));
  const a = route.pts[i];
  const b = route.pts[i + 1];
  const segLen = Math.max(1e-6, cum[i + 1] - cum[i]);
  const t = Math.min(1, Math.max(0, (clamped - cum[i]) / segLen));
  const inv = 1 / segLen;
  return {
    x: a.x + (b.x - a.x) * t,
    z: a.z + (b.z - a.z) * t,
    tx: (b.x - a.x) * inv,
    tz: (b.z - a.z) * inv,
  };
}

/**
 * Picks `count` entries spread evenly across the source array. This keeps
 * lamps and trees distributed across the whole map instead of clustered at
 * the start of the street list.
 */
function evenlyPick<T>(items: T[], count: number): T[] {
  if (count >= items.length) return items.slice();
  if (count <= 0) return [];
  const out: T[] = [];
  const stride = items.length / count;
  for (let i = 0; i < count; i++) {
    out.push(items[Math.min(items.length - 1, Math.floor((i + 0.5) * stride))]);
  }
  return out;
}

function clampedWidth(street: StreetData): number {
  const w = Number.isFinite(street.width) ? street.width : 16;
  return Math.min(34, Math.max(8, w));
}

/* ------------------------------ Curb snapping ------------------------------ */

interface CurbStation {
  cid: number;
  x: number;
  z: number;
  tx: number;
  tz: number;
  hw: number;
}

interface CurbIndex {
  stations: CurbStation[];
  grid: Map<number, number[]>;
}

const CURB_CELL = 48;
const CURB_GRID = 128;

/** Samples every road corridor every 3 m so street furniture can sit on the real curb line. */
function buildCurbIndex(road: RoadNetwork): CurbIndex {
  const stations: CurbStation[] = [];
  const grid = new Map<number, number[]>();
  for (const c of road.corridors) {
    const hw = c.width * 0.5;
    const n = Math.max(2, Math.ceil(c.len / 3));
    for (let i = 0; i <= n; i++) {
      const q = road.sample(c.id, (c.len * i) / n);
      const idx = stations.push({ cid: c.id, x: q.x, z: q.z, tx: q.tx, tz: q.tz, hw }) - 1;
      const key = (Math.floor(q.x / CURB_CELL) + CURB_GRID) * 512 + (Math.floor(q.z / CURB_CELL) + CURB_GRID);
      const list = grid.get(key);
      if (list) list.push(idx);
      else grid.set(key, [idx]);
    }
  }
  return { stations, grid };
}

/**
 * Snaps a route sample to the corridor it runs on and returns the point `off`
 * metres behind that corridor's curb on the same side of the street
 * (negative = on the roadway). Returns null on any roadway, corner cut-out,
 * sliplane or far from a corridor, so furniture never stands in traffic.
 */
function curbSpot(
  index: CurbIndex,
  p: RouteSample,
  side: number,
  off: number,
): { x: number; z: number; sx: number; sz: number } | null {
  const wx = -p.tz * side;
  const wz = p.tx * side;
  const ix = Math.floor(p.x / CURB_CELL);
  const iz = Math.floor(p.z / CURB_CELL);
  let best: CurbStation | null = null;
  let bd = 900;
  for (let gx = -1; gx <= 1; gx++) {
    for (let gz = -1; gz <= 1; gz++) {
      const list = index.grid.get((ix + gx + CURB_GRID) * 512 + (iz + gz + CURB_GRID));
      if (!list) continue;
      for (let k = 0; k < list.length; k++) {
        const q = index.stations[list[k]];
        const dx = p.x - q.x;
        const dz = p.z - q.z;
        const d = dx * dx + dz * dz;
        if (d < bd) {
          bd = d;
          best = q;
        }
      }
    }
  }
  if (!best) return null;
  const q: CurbStation = best;
  const dot = wx * -q.tz + wz * q.tx;
  if (Math.abs(dot) < 0.55) return null;
  const sgn = dot >= 0 ? 1 : -1;
  const sx = -q.tz * sgn;
  const sz = q.tx * sgn;
  const x = q.x + sx * (q.hw + off);
  const z = q.z + sz * (q.hw + off);
  const cx = Math.floor(x / CURB_CELL);
  const cz = Math.floor(z / CURB_CELL);
  for (let gx = -1; gx <= 1; gx++) {
    for (let gz = -1; gz <= 1; gz++) {
      const list = index.grid.get((cx + gx + CURB_GRID) * 512 + (cz + gz + CURB_GRID));
      if (!list) continue;
      for (let k = 0; k < list.length; k++) {
        const o = index.stations[list[k]];
        if (o.cid === q.cid) continue;
        const dx = x - o.x;
        const dz = z - o.z;
        const lim = o.hw + 0.65;
        if (dx * dx + dz * dz < lim * lim) return null;
      }
    }
  }
  return { x, z, sx, sz };
}

function pointInRing(ring: number[], x: number, z: number): boolean {
  let inside = false;
  const n = Math.floor(ring.length / 2);
  for (let i = 0, j = n - 1; i < n; j = i++) {
    const xi = ring[i * 2];
    const zi = ring[i * 2 + 1];
    const xj = ring[j * 2];
    const zj = ring[j * 2 + 1];
    if (zi > z !== zj > z && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) {
      inside = !inside;
    }
  }
  return inside;
}

function ringInfo(ring: number[]): ParkRing | null {
  const n = Math.floor(ring.length / 2);
  if (n < 3) return null;
  let minX = Infinity;
  let maxX = -Infinity;
  let minZ = Infinity;
  let maxZ = -Infinity;
  let area2 = 0;
  for (let i = 0; i < n; i++) {
    const x = ring[i * 2];
    const z = ring[i * 2 + 1];
    if (!Number.isFinite(x) || !Number.isFinite(z)) return null;
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (z < minZ) minZ = z;
    if (z > maxZ) maxZ = z;
    const nx = (i + 1) % n;
    area2 += x * ring[nx * 2 + 1] - ring[nx * 2] * z;
  }
  const area = Math.abs(area2) * 0.5;
  if (area < 4) return null;
  return { ring, minX, maxX, minZ, maxZ, area };
}

// ---------------------------------------------------------------------------
// Geometry builders
// ---------------------------------------------------------------------------

const TAU = Math.PI * 2;

/**
 * Merge parts that may mix indexed (Lathe/Tube/Torus/Cylinder) and non-indexed
 * (ExtrudeGeometry) buffers. Extra attributes are dropped so every part shares
 * the same position/normal/uv layout.
 */
function mergeParts(parts: THREE.BufferGeometry[], label: string): THREE.BufferGeometry {
  let mixedIndex = false;
  for (const p of parts) if (!p.index) mixedIndex = true;
  const prepared: THREE.BufferGeometry[] = [];
  for (const p of parts) {
    for (const name of Object.keys(p.attributes)) {
      if (name !== 'position' && name !== 'normal' && name !== 'uv') p.deleteAttribute(name);
    }
    if (mixedIndex && p.index) prepared.push(p.toNonIndexed());
    else prepared.push(p);
  }
  const merged = mergeGeometries(prepared, false);
  for (const part of parts) part.dispose();
  if (mixedIndex) for (const part of prepared) part.dispose();
  if (!merged) throw new Error(`streetLife: failed to merge geometry for ${label}`);
  merged.computeBoundingSphere();
  return merged;
}

/* --------------------------- High-poly geometry kit ----------------------- */

/** Lathe a [radius, y] profile around +Y, then scale/rotate/translate it. */
function latheAt(
  profile: ReadonlyArray<readonly [number, number]>,
  radial: number,
  x = 0, y = 0, z = 0,
  rx = 0, ry = 0, rz = 0,
  sx = 1, sy = 1, sz = 1,
): THREE.BufferGeometry {
  const pts = profile.map(([r, py]) => new THREE.Vector2(Math.max(0.002, r), py));
  const g: THREE.BufferGeometry = new THREE.LatheGeometry(pts, radial);
  if (sx !== 1 || sy !== 1 || sz !== 1) g.scale(sx, sy, sz);
  if (rx) g.rotateX(rx);
  if (ry) g.rotateY(ry);
  if (rz) g.rotateZ(rz);
  g.translate(x, y, z);
  return g;
}

function boxAt(w: number, h: number, d: number, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0): THREE.BoxGeometry {
  const g = new THREE.BoxGeometry(w, h, d);
  if (rx) g.rotateX(rx);
  if (ry) g.rotateY(ry);
  if (rz) g.rotateZ(rz);
  g.translate(x, y, z);
  return g;
}

function cylAt(
  rTop: number, rBottom: number, h: number, seg: number,
  x = 0, y = 0, z = 0,
  rx = 0, ry = 0, rz = 0,
  open = false,
): THREE.CylinderGeometry {
  const g = new THREE.CylinderGeometry(rTop, rBottom, h, seg, 1, open);
  if (rx) g.rotateX(rx);
  if (ry) g.rotateY(ry);
  if (rz) g.rotateZ(rz);
  g.translate(x, y, z);
  return g;
}

function torusAt(
  radius: number, tube: number, radial: number, tubular: number,
  x = 0, y = 0, z = 0,
  rx = 0, ry = 0, rz = 0,
  arc = TAU,
): THREE.TorusGeometry {
  const g = new THREE.TorusGeometry(radius, tube, radial, tubular, arc);
  if (rx) g.rotateX(rx);
  if (ry) g.rotateY(ry);
  if (rz) g.rotateZ(rz);
  g.translate(x, y, z);
  return g;
}

function sphereAt(
  radius: number, wSeg: number, hSeg: number,
  x = 0, y = 0, z = 0,
  sx = 1, sy = 1, sz = 1,
): THREE.SphereGeometry {
  const g = new THREE.SphereGeometry(radius, wSeg, hSeg);
  if (sx !== 1 || sy !== 1 || sz !== 1) g.scale(sx, sy, sz);
  g.translate(x, y, z);
  return g;
}

/** Rounded, bevelled box built with ExtrudeGeometry (solid caps, softened edges). */
function bevelBox(w: number, h: number, d: number, radius = 0.04, bevel = 0.02, curveSegments = 3): THREE.BufferGeometry {
  const b = Math.min(bevel, w * 0.2, h * 0.2, d * 0.3);
  const sw = Math.max(0.004, w - b * 2);
  const sh = Math.max(0.004, h - b * 2);
  const r = Math.max(0.002, Math.min(radius, sw * 0.49, sh * 0.49));
  const x0 = -sw / 2;
  const y0 = -sh / 2;
  const shape = new THREE.Shape();
  shape.moveTo(x0 + r, y0);
  shape.lineTo(x0 + sw - r, y0);
  shape.quadraticCurveTo(x0 + sw, y0, x0 + sw, y0 + r);
  shape.lineTo(x0 + sw, y0 + sh - r);
  shape.quadraticCurveTo(x0 + sw, y0 + sh, x0 + sw - r, y0 + sh);
  shape.lineTo(x0 + r, y0 + sh);
  shape.quadraticCurveTo(x0, y0 + sh, x0, y0 + sh - r);
  shape.lineTo(x0, y0 + r);
  shape.quadraticCurveTo(x0, y0, x0 + r, y0);
  const depth = Math.max(0.004, d - b * 2);
  const g = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: b > 0.001,
    bevelThickness: b,
    bevelSize: b,
    bevelSegments: 1,
    curveSegments: Math.max(1, Math.min(curveSegments, 2)),
    steps: 1,
  });
  g.translate(0, 0, -depth / 2);
  return g;
}

/** Tapered curved tube along a Catmull-Rom spline (poles, goosenecks, branches, frames). */
function taperedTube(
  points: ReadonlyArray<readonly [number, number, number]>,
  r0: number, r1: number,
  tubular = 16, radial = 7,
  closed = false,
): THREE.BufferGeometry {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(p[0], p[1], p[2])), closed, 'catmullrom', 0.5);
  const g: THREE.BufferGeometry = new THREE.TubeGeometry(curve, tubular, 1, radial, closed);
  const pos = g.attributes.position as THREE.BufferAttribute;
  const ring = radial + 1;
  for (let i = 0; i <= tubular; i++) {
    const t = i / tubular;
    const c = curve.getPointAt(t);
    const r = r0 + (r1 - r0) * t;
    for (let j = 0; j < ring; j++) {
      const k = i * ring + j;
      pos.setXYZ(k, c.x + (pos.getX(k) - c.x) * r, c.y + (pos.getY(k) - c.y) * r, c.z + (pos.getZ(k) - c.z) * r);
    }
  }
  g.computeVertexNormals();
  g.computeBoundingSphere();
  return g;
}

/** Sculpted organic blob: an icosahedron ruffled by two smooth sine fields. */
function blobAt(
  radius: number, detail: number,
  x: number, y: number, z: number,
  seed: number,
  sx = 1, sy = 1, sz = 1,
): THREE.BufferGeometry {
  const g = new THREE.IcosahedronGeometry(radius, detail);
  const pos = g.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const px = pos.getX(i);
    const py = pos.getY(i);
    const pz = pos.getZ(i);
    const n = 1 + 0.13 * Math.sin(px * 13.1 + seed * 2.7 + py * 9.3) * Math.cos(pz * 11.7 - seed * 1.9 + py * 7.1);
    pos.setXYZ(i, px * n * sx + x, py * n * sy + y, pz * n * sz + z);
  }
  g.computeVertexNormals();
  return g;
}

function makeCarGeometries(): {
  body: THREE.BoxGeometry;
  cabin: THREE.BoxGeometry;
  wheel: THREE.CylinderGeometry;
  headlight: THREE.BoxGeometry;
  taillight: THREE.BoxGeometry;
  taxiSign: THREE.BoxGeometry;
} {
  const wheel = new THREE.CylinderGeometry(0.34, 0.34, 0.24, 10, 1);
  wheel.rotateZ(Math.PI / 2);
  return {
    body: new THREE.BoxGeometry(1.9, 0.68, 4.6),
    cabin: new THREE.BoxGeometry(1.66, 0.62, 2.3),
    wheel,
    headlight: new THREE.BoxGeometry(0.36, 0.16, 0.09),
    taillight: new THREE.BoxGeometry(0.36, 0.16, 0.09),
    taxiSign: new THREE.BoxGeometry(0.62, 0.2, 0.26),
  };
}

function makeLampGeometries(): {
  structure: THREE.BufferGeometry;
  head: THREE.BufferGeometry;
} {
  const parts: THREE.BufferGeometry[] = [];
  // Fluted cast-iron pedestal base.
  parts.push(latheAt([
    [0.36, 0.0], [0.37, 0.05], [0.34, 0.1], [0.31, 0.16], [0.3, 0.42],
    [0.27, 0.48], [0.23, 0.52], [0.2, 0.64], [0.185, 0.72], [0.175, 0.9],
  ], 14));
  parts.push(torusAt(0.325, 0.032, 4, 14, 0, 0.13, 0, Math.PI / 2));
  parts.push(torusAt(0.235, 0.026, 4, 12, 0, 0.62, 0, Math.PI / 2));
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * TAU;
    parts.push(cylAt(0.018, 0.025, 0.32, 5, Math.cos(a) * 0.295, 0.28, Math.sin(a) * 0.295));
  }
  // Tapered fluted shaft with turned collars.
  parts.push(latheAt([
    [0.17, 0.86], [0.15, 1.0], [0.14, 2.4], [0.125, 4.6], [0.11, 7.0],
    [0.1, 7.82], [0.145, 7.9], [0.145, 8.0], [0.105, 8.06], [0.1, 8.16],
  ], 12));
  parts.push(torusAt(0.152, 0.026, 4, 12, 0, 0.98, 0, Math.PI / 2));
  parts.push(torusAt(0.137, 0.024, 4, 12, 0, 4.72, 0, Math.PI / 2));
  // Gooseneck davit arm and its scrolled brace.
  parts.push(taperedTube([
    [0.02, 8.06, 0], [0.1, 8.5, 0], [0.42, 8.76, 0], [0.95, 8.82, 0],
    [1.42, 8.68, 0], [1.8, 8.44, 0],
  ], 0.085, 0.06, 24, 7));
  parts.push(taperedTube([
    [0.07, 7.5, 0], [0.3, 7.98, 0], [0.58, 8.44, 0], [0.86, 8.76, 0],
  ], 0.05, 0.034, 13, 5));
  parts.push(torusAt(0.09, 0.028, 4, 10, 0.09, 7.46, 0));
  // Cobra-head luminaire shell with photocell.
  parts.push(sphereAt(1, 16, 8, 1.76, 8.39, 0, 0.43, 0.14, 0.21));
  parts.push(cylAt(0.045, 0.055, 0.1, 10, 1.56, 8.53, 0));
  parts.push(sphereAt(0.04, 10, 6, 1.56, 8.6, 0, 1, 0.6, 1));
  const structure = mergeParts(parts, 'lamp');

  // Emissive lens: a wide flat ellipsoid under the housing; the light emitter
  // sits at (1.78, 8.18) so it stays inside the glowing lens.
  const head = sphereAt(1, 16, 8, 1.82, 8.29, 0, 0.33, 0.085, 0.155);
  return { structure, head };
}

function makeSignalGeometries(): {
  structure: THREE.BufferGeometry;
  lens: THREE.BufferGeometry;
} {
  const parts: THREE.BufferGeometry[] = [];
  parts.push(latheAt([[0.3, 0.0], [0.31, 0.04], [0.26, 0.09], [0.23, 0.36], [0.21, 0.42], [0.16, 0.5], [0.145, 0.92]], 12));
  parts.push(torusAt(0.235, 0.026, 4, 12, 0, 0.4, 0, Math.PI / 2));
  parts.push(latheAt([[0.145, 0.9], [0.13, 1.6], [0.105, 3.2], [0.09, 4.48], [0.12, 4.54], [0.12, 4.62], [0.07, 4.68], [0.02, 4.72]], 10));
  parts.push(taperedTube([
    [0.02, 4.4, 0], [0.22, 4.68, 0], [0.95, 4.76, 0], [2.1, 4.72, 0], [3.06, 4.62, 0],
  ], 0.075, 0.052, 18, 6));
  parts.push(taperedTube([[0.06, 3.86, 0], [0.34, 4.3, 0], [0.72, 4.62, 0], [1.06, 4.74, 0]], 0.045, 0.03, 10, 5));
  // Hanging three-lens head with backplate, visors and mounting bracket.
  parts.push(bevelBox(0.56, 1.34, 0.07, 0.08, 0.02).translate(3.05, 4.12, -0.17));
  parts.push(bevelBox(0.44, 1.12, 0.26, 0.1, 0.03).translate(3.05, 4.12, 0.02));
  parts.push(boxAt(0.2, 0.12, 0.2, 3.05, 4.72, 0));
  for (const ly of [4.44, 4.12, 3.8]) {
    parts.push(torusAt(0.142, 0.02, 4, 12, 3.05, ly, 0.17));
    parts.push(cylAt(0.15, 0.128, 0.13, 12, 3.05, ly + 0.015, 0.2, Math.PI / 2, 0, 0, true));
  }
  const structure = mergeParts(parts, 'signal');
  // Red lens on both faces so the glow reads from any approach.
  const lens = mergeParts([
    sphereAt(0.118, 10, 6, 3.05, 4.44, 0.15, 1, 1, 0.55),
    sphereAt(0.118, 10, 6, 3.05, 4.44, -0.14, 1, 1, 0.55),
  ], 'signal lens');
  return { structure, lens };
}

function makeTreeGeometries(): {
  trunk: THREE.BufferGeometry;
  canopy: THREE.BufferGeometry;
} {
  const trunkParts: THREE.BufferGeometry[] = [];
  // Flared, gently curved street-tree trunk.
  trunkParts.push(latheAt([
    [0.38, 0.0], [0.34, 0.05], [0.29, 0.22], [0.25, 0.7], [0.22, 2.0], [0.2, 3.3], [0.17, 3.66],
  ], 10));
  // Root buttresses.
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * TAU + 0.4;
    const c = Math.cos(a);
    const s = Math.sin(a);
    trunkParts.push(taperedTube([[c * 0.05, 0.46, s * 0.05], [c * 0.2, 0.22, s * 0.2], [c * 0.4, 0.02, s * 0.4]], 0.11, 0.05, 4, 4));
  }
  // Five main limbs and their twigs reaching into the canopy.
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * TAU + 0.3;
    const c = Math.cos(a);
    const s = Math.sin(a);
    const lift = 0.25 * (i % 2);
    trunkParts.push(taperedTube([
      [c * 0.04, 3.25 + lift, s * 0.04], [c * 0.34, 3.86 + lift, s * 0.34],
      [c * 0.8, 4.46 + lift, s * 0.8], [c * 1.24, 5.0 + lift, s * 1.24],
    ], 0.13, 0.045, 6, 5));
    trunkParts.push(taperedTube([
      [c * 0.5, 4.06 + lift, s * 0.5], [c * 0.7 - s * 0.38, 4.66 + lift, s * 0.7 + c * 0.38],
      [c * 0.86 - s * 0.62, 5.14 + lift, s * 0.86 + c * 0.62],
    ], 0.05, 0.018, 5, 4));
  }
  const trunk = mergeParts(trunkParts, 'tree trunk');

  // Leaf crown: seven ruffled clusters inside a unit ball (ten when the crown is
  // drawn twice, which gives fourteen overlapping masses per tree).
  const canopyParts: THREE.BufferGeometry[] = [
    blobAt(0.62, 1, 0.0, 0.02, 0.0, 1),
    blobAt(0.48, 1, 0.34, -0.04, 0.16, 2),
    blobAt(0.46, 1, -0.32, 0.0, -0.2, 3),
    blobAt(0.4, 1, 0.12, 0.3, -0.26, 4),
    blobAt(0.36, 1, -0.14, 0.32, 0.24, 5),
    blobAt(0.32, 1, 0.36, -0.3, -0.1, 6),
    blobAt(0.3, 1, -0.34, -0.28, 0.22, 7),
  ];
  const canopy = mergeParts(canopyParts, 'tree canopy');
  return { trunk, canopy };
}

function makeWaterTankGeometries(): {
  tank: THREE.BufferGeometry;
  roof: THREE.BufferGeometry;
} {
  const tankParts: THREE.BufferGeometry[] = [];
  // Staved wooden tank with a slight belly and a closed top.
  tankParts.push(latheAt([
    [0.02, 2.5], [2.18, 2.5], [2.28, 2.62], [2.33, 3.3], [2.34, 4.5],
    [2.31, 5.7], [2.24, 6.46], [2.3, 6.55], [2.3, 6.62], [0.02, 6.62],
  ], 14));
  // Raised vertical staves.
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * TAU;
    tankParts.push(boxAt(0.08, 3.78, 0.05, Math.cos(a) * 2.31, 4.55, Math.sin(a) * 2.31, 0, -a + Math.PI / 2, 0));
  }
  // Steel hoops around the staves.
  for (const [hy, hr] of [[2.86, 2.3], [3.72, 2.345], [4.58, 2.355], [5.44, 2.34], [6.28, 2.29]] as const) {
    tankParts.push(torusAt(hr, 0.05, 3, 12, 0, hy, 0, Math.PI / 2));
  }
  // Legs, foot blocks, ring beams and X-bracing.
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      tankParts.push(cylAt(0.13, 0.2, 2.46, 10, sx * 1.55, 1.23, sz * 1.55));
      tankParts.push(boxAt(0.5, 0.12, 0.5, sx * 1.55, 0.06, sz * 1.55));
    }
  }
  for (const y of [1.2, 2.3]) {
    tankParts.push(boxAt(3.1, 0.11, 0.11, 0, y, 1.55));
    tankParts.push(boxAt(3.1, 0.11, 0.11, 0, y, -1.55));
    tankParts.push(boxAt(0.11, 0.11, 3.1, 1.55, y, 0));
    tankParts.push(boxAt(0.11, 0.11, 3.1, -1.55, y, 0));
  }
  const braceLen = Math.hypot(3.1, 1.02);
  const braceAng = Math.atan2(1.02, 3.1);
  for (const s of [-1, 1]) {
    tankParts.push(boxAt(braceLen, 0.065, 0.06, 0, 1.75, 1.55, 0, 0, s * braceAng));
    tankParts.push(boxAt(braceLen, 0.065, 0.06, 0, 1.75, -1.55, 0, 0, s * braceAng));
    tankParts.push(boxAt(0.06, 0.065, braceLen, 1.55, 1.75, 0, s * braceAng, 0, 0));
    tankParts.push(boxAt(0.06, 0.065, braceLen, -1.55, 1.75, 0, s * braceAng, 0, 0));
  }
  // Walkway deck under the tank.
  tankParts.push(latheAt([[2.5, 2.4], [2.8, 2.4], [2.82, 2.44], [2.82, 2.52], [2.78, 2.56], [0.02, 2.56]], 18));
  // Ladder up the +Z face with stand-off brackets.
  const ladderX = 0.96;
  for (const sx of [-0.22, 0.22]) {
    tankParts.push(taperedTube([
      [ladderX + sx, 0.4, 2.58], [ladderX + sx, 2.3, 2.62], [ladderX + sx, 5.6, 2.42], [ladderX + sx, 6.5, 2.36],
    ], 0.034, 0.03, 8, 4));
  }
  for (let r = 0; r < 8; r++) {
    tankParts.push(cylAt(0.022, 0.022, 0.44, 5, ladderX, 1.05 + r * 0.7, 2.58, 0, 0, Math.PI / 2));
  }
  for (const ry of [1.3, 2.4, 4.2, 6.3]) {
    tankParts.push(boxAt(0.56, 0.05, 0.05, ladderX, ry, 2.38));
  }
  const tank = mergeParts(tankParts, 'water tank');

  const roofParts: THREE.BufferGeometry[] = [];
  // Eaves disc, conical shingle roof, sixteen ribs, finial and weather vane.
  roofParts.push(cylAt(2.66, 2.7, 0.14, 14, 0, 6.64, 0));
  roofParts.push(torusAt(2.66, 0.05, 3, 12, 0, 6.62, 0, Math.PI / 2));
  roofParts.push(latheAt([[0.02, 8.42], [2.62, 6.7]], 14));
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU;
    const c = Math.cos(a);
    const s = Math.sin(a);
    roofParts.push(taperedTube([[c * 0.22, 8.36, s * 0.22], [c * 1.4, 7.58, s * 1.4], [c * 2.62, 6.72, s * 2.62]], 0.04, 0.05, 3, 3));
  }
  roofParts.push(latheAt([[0.02, 8.24], [0.11, 8.26], [0.13, 8.46], [0.08, 8.52], [0.055, 8.68], [0.02, 8.76]], 10));
  roofParts.push(boxAt(0.03, 0.03, 0.9, 0, 8.58, 0));
  roofParts.push(boxAt(0.03, 0.22, 0.26, 0, 8.58, 0.42));
  const roof = mergeParts(roofParts, 'water tank roof');
  return { tank, roof };
}

function makeBulkheadGeometry(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  // Weatherproofed stair bulkhead: rounded corners, plinth and a stepped cornice.
  parts.push(bevelBox(3.4, 2.6, 4.4, 0.07, 0.03, 4).translate(0, 1.3, 0));
  parts.push(bevelBox(3.58, 0.24, 4.58, 0.04, 0.025, 3).translate(0, 0.12, 0));
  parts.push(bevelBox(3.7, 0.1, 4.7, 0.04, 0.02, 3).translate(0, 2.5, 0));
  parts.push(bevelBox(3.86, 0.2, 4.86, 0.05, 0.025, 3).translate(0, 2.64, 0));
  // Recessed door in a raised frame, with threshold, panels, hinges and ring pull.
  parts.push(bevelBox(1.24, 2.18, 0.12, 0.05, 0.025).translate(0, 1.09, 2.2));
  parts.push(bevelBox(0.98, 1.92, 0.14, 0.04, 0.02).translate(0, 0.98, 2.23));
  parts.push(boxAt(1.2, 0.08, 0.24, 0, 0.04, 2.26));
  parts.push(boxAt(0.7, 0.06, 0.04, 0, 1.5, 2.3));
  for (const hy of [0.42, 1.0, 1.58]) parts.push(cylAt(0.035, 0.035, 0.16, 8, -0.48, hy, 2.31));
  parts.push(torusAt(0.075, 0.02, 5, 12, 0.36, 1.02, 2.33));
  parts.push(boxAt(0.08, 0.05, 0.06, 0.36, 1.06, 2.31));
  // Side window with sill and mullion.
  parts.push(bevelBox(0.1, 0.72, 0.96, 0.03, 0.02).translate(1.71, 1.62, 0.5));
  parts.push(boxAt(0.12, 0.06, 1.06, 1.72, 1.25, 0.5));
  parts.push(boxAt(0.12, 0.62, 0.05, 1.73, 1.62, 0.5));
  // Roof vents with mushroom caps.
  for (const [vx, vz, vh] of [[1.05, -1.25, 0.62], [-1.15, 0.95, 0.42]] as const) {
    parts.push(cylAt(0.15, 0.17, vh, 12, vx, 2.7 + vh / 2, vz));
    parts.push(latheAt([[0.15, 0.0], [0.22, 0.03], [0.26, 0.07], [0.24, 0.12], [0.02, 0.14]], 14, vx, 2.7 + vh, vz));
  }
  // Wall lantern beside the door.
  parts.push(boxAt(0.1, 0.05, 0.24, 0.82, 2.08, 2.26));
  parts.push(latheAt([[0.03, 0.0], [0.12, 0.04], [0.13, 0.1], [0.1, 0.24], [0.05, 0.28], [0.02, 0.3]], 10, 0.82, 1.82, 2.3));
  return mergeParts(parts, 'bulkhead');
}

function makeAntennaGeometry(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  // Roof mount plate with four anchor bolts.
  parts.push(bevelBox(0.72, 0.16, 0.72, 0.06, 0.025).translate(0, 0.08, 0));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) parts.push(cylAt(0.035, 0.035, 0.06, 6, sx * 0.25, 0.18, sz * 0.25));
  }
  // Tapered mast, tip at y = 9.0 so the aviation beacon still sits on top.
  parts.push(latheAt([[0.17, 0.14], [0.15, 0.5], [0.11, 2.4], [0.085, 4.6], [0.07, 6.6], [0.05, 8.2], [0.03, 8.95], [0.02, 9.0]], 12));
  for (const cy of [2.1, 4.4, 6.5]) parts.push(torusAt(0.1, 0.024, 5, 12, 0, cy, 0, Math.PI / 2));
  // Tripod gusset struts at the base.
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * TAU;
    const c = Math.cos(a);
    const s = Math.sin(a);
    parts.push(taperedTube([[c * 0.3, 0.16, s * 0.3], [c * 0.14, 1.1, s * 0.14], [c * 0.07, 2.1, s * 0.07]], 0.034, 0.026, 6, 5));
  }
  // Yagi crossbars of decreasing length, alternating axes.
  const bars: Array<[number, number, number]> = [[6.2, 1.5, 0], [6.8, 1.15, Math.PI / 2], [7.35, 0.95, 0], [7.8, 0.7, Math.PI / 2], [8.2, 0.46, 0]];
  for (const [by, bl, ry] of bars) parts.push(cylAt(0.024, 0.024, bl, 6, 0, by, 0, 0, ry, Math.PI / 2));
  // Microwave dishes with feed horns and radio heads.
  for (const [dx, dy, dz, ry] of [[0.36, 3.4, 0.1, 0.9], [-0.34, 4.65, -0.1, -2.1]] as const) {
    const dish = latheAt([[0.02, 0.0], [0.2, 0.05], [0.33, 0.13], [0.4, 0.25], [0.39, 0.27]], 16, 0, 0, 0, Math.PI / 2, ry, 0);
    dish.translate(dx, dy, dz);
    parts.push(dish);
    const feed = cylAt(0.035, 0.055, 0.18, 8, 0, 0, 0.24, Math.PI / 2, 0, 0);
    feed.rotateY(ry);
    feed.translate(dx, dy, dz);
    parts.push(feed);
    parts.push(boxAt(0.14, 0.16, 0.12, dx - Math.sin(ry) * 0.16, dy, dz - Math.cos(ry) * 0.16));
  }
  return mergeParts(parts, 'antenna');
}

function makeAcGeometry(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  // Bevelled casing on steel rails.
  parts.push(bevelBox(1.85, 1.0, 1.35, 0.09, 0.035, 4).translate(0, 0.56, 0));
  parts.push(boxAt(1.72, 0.08, 0.14, 0, 0.04, 0.46));
  parts.push(boxAt(1.72, 0.08, 0.14, 0, 0.04, -0.46));
  // Top condenser fan: shroud ring, venturi collar, six pitched blades, hub, guard.
  parts.push(torusAt(0.4, 0.045, 5, 16, 0.3, 1.075, 0, Math.PI / 2));
  parts.push(cylAt(0.4, 0.33, 0.16, 16, 0.3, 1.05, 0, 0, 0, 0, true));
  parts.push(cylAt(0.09, 0.1, 0.08, 12, 0.3, 1.07, 0));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * TAU;
    parts.push(boxAt(0.26, 0.022, 0.11, 0.3 + Math.cos(a) * 0.21, 1.06, Math.sin(a) * 0.21, 0.32, -a, 0));
  }
  for (const g of [0, Math.PI / 2]) parts.push(boxAt(0.8, 0.02, 0.025, 0.3, 1.1, 0, 0, g, 0));
  parts.push(torusAt(0.2, 0.018, 4, 14, 0.3, 1.1, 0, Math.PI / 2));
  // Side louver slats and service panel.
  for (let i = 0; i < 7; i++) parts.push(boxAt(0.03, 0.05, 0.98, -0.93, 0.22 + i * 0.1, 0));
  parts.push(bevelBox(0.04, 0.6, 0.72, 0.02, 0.012).translate(0.93, 0.52, 0));
  // Second vent stack and refrigerant pipes.
  parts.push(cylAt(0.13, 0.15, 0.14, 14, -0.42, 1.1, 0.12));
  parts.push(latheAt([[0.15, 0.0], [0.18, 0.03], [0.17, 0.07], [0.07, 0.11], [0.02, 0.12]], 14, -0.42, 1.17, 0.12));
  parts.push(taperedTube([[-0.82, 0.9, -0.6], [-0.98, 0.75, -0.62], [-1.0, 0.2, -0.62], [-0.95, 0.04, -0.62]], 0.045, 0.045, 8, 6));
  return mergeParts(parts, 'ac unit');
}

/* ----------------------------- Sidewalk props ---------------------------- */

function makeTrashCanGeometry(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  // Green mesh basket: tapered outer body, rolled rim, inner liner and base ring.
  parts.push(latheAt([[0.3, 0.0], [0.33, 0.03], [0.33, 0.09], [0.29, 0.13], [0.3, 0.3], [0.32, 0.6], [0.335, 0.86]], 16));
  parts.push(latheAt([[0.3, 0.86], [0.3, 0.76], [0.28, 0.3], [0.26, 0.14], [0.02, 0.12]], 16));
  parts.push(torusAt(0.345, 0.034, 5, 16, 0, 0.88, 0, Math.PI / 2));
  parts.push(torusAt(0.335, 0.03, 5, 16, 0, 0.1, 0, Math.PI / 2));
  for (const [by, br] of [[0.32, 0.303], [0.58, 0.318], [0.8, 0.332]] as const) {
    parts.push(latheAt([[br - 0.02, by - 0.024], [br + 0.012, by - 0.016], [br + 0.012, by + 0.016], [br - 0.02, by + 0.024]], 16));
  }
  // Twelve raised basket ribs.
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * TAU;
    const c = Math.cos(a);
    const s = Math.sin(a);
    parts.push(taperedTube([[c * 0.305, 0.14, s * 0.305], [c * 0.318, 0.5, s * 0.318], [c * 0.34, 0.86, s * 0.34]], 0.017, 0.017, 3, 3));
  }
  // Four scrolled feet.
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * TAU + Math.PI / 4;
    parts.push(boxAt(0.1, 0.05, 0.1, Math.cos(a) * 0.27, 0.025, Math.sin(a) * 0.27, 0, -a, 0));
  }
  return mergeParts(parts, 'trash can');
}

function makeHydrantGeometry(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  // Flange base with eight bolts.
  parts.push(latheAt([[0.02, 0.0], [0.21, 0.0], [0.22, 0.035], [0.21, 0.07], [0.17, 0.09], [0.16, 0.14]], 14));
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU;
    parts.push(cylAt(0.018, 0.018, 0.035, 6, Math.cos(a) * 0.188, 0.075, Math.sin(a) * 0.188));
  }
  // Barrel with collar rings and an ogee bonnet.
  parts.push(latheAt([[0.158, 0.12], [0.172, 0.15], [0.168, 0.3], [0.156, 0.46], [0.172, 0.52], [0.156, 0.57], [0.148, 0.585]], 14));
  parts.push(torusAt(0.166, 0.022, 4, 14, 0, 0.56, 0, Math.PI / 2));
  parts.push(latheAt([[0.15, 0.58], [0.175, 0.62], [0.17, 0.67], [0.125, 0.75], [0.065, 0.79], [0.05, 0.82]], 14));
  parts.push(cylAt(0.04, 0.05, 0.1, 5, 0, 0.86, 0));
  // Side outlets with flanges, domed caps and operating nuts.
  for (const sx of [-1, 1]) {
    parts.push(cylAt(0.075, 0.082, 0.15, 10, sx * 0.2, 0.45, 0, 0, 0, Math.PI / 2));
    parts.push(torusAt(0.083, 0.018, 4, 10, sx * 0.24, 0.45, 0, 0, Math.PI / 2, 0));
    parts.push(sphereAt(0.082, 10, 6, sx * 0.3, 0.45, 0, 0.55, 1, 1));
    parts.push(cylAt(0.022, 0.026, 0.05, 5, sx * 0.34, 0.45, 0, 0, 0, Math.PI / 2));
  }
  // Front pumper outlet.
  parts.push(cylAt(0.095, 0.102, 0.17, 12, 0, 0.43, 0.21, Math.PI / 2));
  parts.push(torusAt(0.102, 0.02, 4, 12, 0, 0.43, 0.24));
  parts.push(sphereAt(0.1, 10, 6, 0, 0.43, 0.325, 1, 1, 0.55));
  parts.push(cylAt(0.03, 0.035, 0.06, 5, 0, 0.43, 0.39, Math.PI / 2));
  // Hanging cap chains: three links per side.
  for (const sx of [-1, 1]) {
    for (let k = 0; k < 3; k++) {
      parts.push(torusAt(0.026, 0.008, 3, 6, sx * (0.33 + k * 0.025), 0.37 - k * 0.055, 0.03 + k * 0.012, 0, k % 2 === 0 ? 0 : Math.PI / 2, Math.PI / 2));
    }
  }
  return mergeParts(parts, 'hydrant');
}

function makeMeterGeometry(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  // Flared base plinth with four anchor bolts and a turned pole.
  parts.push(latheAt([[0.02, 0.0], [0.15, 0.0], [0.155, 0.03], [0.13, 0.07], [0.09, 0.11], [0.065, 0.15]], 14));
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * TAU + 0.6;
    parts.push(cylAt(0.018, 0.018, 0.04, 6, Math.cos(a) * 0.12, 0.045, Math.sin(a) * 0.12));
  }
  parts.push(latheAt([[0.058, 0.1], [0.055, 0.5], [0.048, 1.08], [0.066, 1.16], [0.072, 1.22], [0.062, 1.28]], 10));
  parts.push(torusAt(0.064, 0.016, 4, 12, 0, 1.2, 0, Math.PI / 2));
  // Rounded meter head with recessed dial, lens dome, coin slot and rain hood.
  parts.push(bevelBox(0.28, 0.4, 0.2, 0.055, 0.022, 3).translate(0, 1.47, 0.02));
  parts.push(cylAt(0.095, 0.095, 0.03, 16, 0, 1.49, 0.115, Math.PI / 2));
  parts.push(cylAt(0.08, 0.08, 0.02, 14, 0, 1.49, 0.135, Math.PI / 2));
  parts.push(sphereAt(0.07, 12, 6, 0, 1.49, 0.146, 1, 1, 0.28));
  parts.push(boxAt(0.06, 0.022, 0.03, 0, 1.61, 0.125));
  parts.push(bevelBox(0.34, 0.055, 0.27, 0.03, 0.018, 3).translate(0, 1.69, 0.02));
  parts.push(boxAt(0.11, 0.1, 0.04, 0, 1.36, 0.125));
  return mergeParts(parts, 'meter');
}

function makeNewsBoxGeometry(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  // Rounded cabinet with stepped hood and two plinth feet.
  parts.push(bevelBox(0.46, 0.78, 0.4, 0.04, 0.022, 4).translate(0, 0.56, 0));
  parts.push(bevelBox(0.52, 0.1, 0.46, 0.045, 0.025, 4).translate(0, 0.99, 0));
  parts.push(bevelBox(0.5, 0.06, 0.42, 0.03, 0.02, 3).translate(0, 1.05, -0.01));
  for (const sx of [-1, 1]) {
    parts.push(bevelBox(0.07, 0.2, 0.36, 0.025, 0.018, 3).translate(sx * 0.16, 0.1, 0));
    parts.push(latheAt([[0.02, 0.0], [0.06, 0.0], [0.06, 0.03], [0.03, 0.05]], 10, sx * 0.16, 0.0, 0.14));
    parts.push(latheAt([[0.02, 0.0], [0.06, 0.0], [0.06, 0.03], [0.03, 0.05]], 10, sx * 0.16, 0.0, -0.14));
  }
  // Window frame around the display face (the paper face is a separate mesh).
  parts.push(bevelBox(0.42, 0.06, 0.05, 0.025, 0.016, 3).translate(0, 0.885, 0.21));
  parts.push(bevelBox(0.42, 0.06, 0.05, 0.025, 0.016, 3).translate(0, 0.395, 0.21));
  parts.push(bevelBox(0.055, 0.55, 0.05, 0.022, 0.014, 3).translate(-0.185, 0.64, 0.21));
  parts.push(bevelBox(0.055, 0.55, 0.05, 0.022, 0.014, 3).translate(0.185, 0.64, 0.21));
  // Pull handle, coin mechanism, lock and hinges.
  parts.push(taperedTube([[-0.1, 0.36, 0.24], [-0.1, 0.32, 0.27], [0.1, 0.32, 0.27], [0.1, 0.36, 0.24]], 0.018, 0.018, 10, 6));
  parts.push(bevelBox(0.085, 0.14, 0.05, 0.02, 0.014, 3).translate(0.16, 0.34, 0.225));
  parts.push(cylAt(0.024, 0.024, 0.025, 12, -0.15, 0.34, 0.225, Math.PI / 2));
  for (const hy of [0.32, 0.86]) parts.push(cylAt(0.024, 0.024, 0.12, 8, -0.225, hy, 0.185));
  parts.push(boxAt(0.12, 0.02, 0.05, 0, 0.78, 0.215));
  return mergeParts(parts, 'news box');
}

function makeNewsFaceGeometry(): THREE.BufferGeometry {
  return bevelBox(0.33, 0.44, 0.036, 0.02, 0.012, 3).translate(0, 0.64, 0.222);
}

function makeBenchGeometry(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  // Five rounded seat slats and three tilted backrest slats.
  for (const z of [-0.3, -0.15, 0, 0.15, 0.3]) {
    parts.push(bevelBox(1.72, 0.05, 0.125, 0.02, 0.012, 1).translate(0, 0.45, z));
  }
  for (const y of [0.69, 0.82, 0.95]) {
    const back = bevelBox(1.72, 0.11, 0.05, 0.02, 0.012, 1);
    back.rotateX(-0.2);
    back.translate(0, y, -0.3 - (y - 0.6) * 0.21);
    parts.push(back);
  }
  // Cast side frames: front leg, swept armrest with scroll, rear stile, stretcher.
  for (const sx of [-0.78, 0.78]) {
    parts.push(taperedTube([[sx, 0.02, 0.2], [sx, 0.24, 0.23], [sx, 0.44, 0.2]], 0.045, 0.036, 6, 6));
    parts.push(cylAt(0.07, 0.075, 0.035, 12, sx, 0.018, 0.2));
    parts.push(taperedTube([[sx, 0.02, -0.31], [sx, 0.26, -0.29], [sx, 0.46, -0.27], [sx, 0.72, -0.335], [sx, 0.99, -0.415]], 0.045, 0.032, 8, 5));
    parts.push(taperedTube([[sx, 0.63, -0.33], [sx, 0.68, -0.14], [sx, 0.665, 0.08], [sx, 0.6, 0.25]], 0.042, 0.036, 7, 5));
    parts.push(torusAt(0.07, 0.03, 4, 10, sx, 0.535, 0.3, 0, 0, 0, 4.2));
    parts.push(taperedTube([[sx, 0.19, -0.29], [sx, 0.2, 0.0], [sx, 0.19, 0.23]], 0.028, 0.028, 4, 5));
    parts.push(cylAt(0.07, 0.075, 0.035, 12, sx, 0.018, -0.3));
    // Bolt heads fixing the slats to the frame.
    parts.push(cylAt(0.022, 0.022, 0.035, 8, sx, 0.485, 0.3));
    parts.push(cylAt(0.022, 0.022, 0.035, 8, sx, 0.485, -0.3));
    parts.push(cylAt(0.02, 0.02, 0.035, 8, sx, 0.95, -0.39, 0.2, 0, 0));
  }
  // Centre support frame.
  parts.push(taperedTube([[0, 0.02, 0.2], [0, 0.24, 0.22], [0, 0.44, 0.19]], 0.034, 0.028, 5, 5));
  parts.push(taperedTube([[0, 0.02, -0.3], [0, 0.4, -0.275], [0, 0.72, -0.335], [0, 0.97, -0.41]], 0.034, 0.026, 8, 5));
  parts.push(boxAt(1.5, 0.05, 0.06, 0, 0.4, 0.0));
  return mergeParts(parts, 'bench');
}

function makeMailboxGeometry(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  // Turned foot pads and four bevelled legs.
  for (const sx of [-0.22, 0.22]) {
    for (const sz of [-0.18, 0.18]) {
      parts.push(bevelBox(0.075, 0.62, 0.075, 0.02, 0.014, 2).translate(sx, 0.33, sz));
      parts.push(latheAt([[0.02, 0.0], [0.07, 0.0], [0.075, 0.025], [0.055, 0.05]], 10, sx, 0.0, sz));
    }
  }
  // Rounded cabinet body with overhanging base molding.
  parts.push(bevelBox(0.6, 0.68, 0.52, 0.055, 0.03, 4).translate(0, 0.98, 0));
  parts.push(bevelBox(0.64, 0.07, 0.56, 0.04, 0.02, 3).translate(0, 0.65, 0));
  // Arched roof: solid half-tube, overhanging rim and two arch straps.
  const arch = new THREE.CylinderGeometry(0.285, 0.285, 0.62, 16, 1, false, 0, Math.PI);
  arch.rotateZ(Math.PI / 2);
  arch.scale(1, 1, 0.93);
  arch.translate(0, 1.32, 0);
  parts.push(arch);
  const rim = new THREE.CylinderGeometry(0.31, 0.31, 0.66, 16, 1, true, 0, Math.PI);
  rim.rotateZ(Math.PI / 2);
  rim.scale(1, 1, 0.94);
  rim.translate(0, 1.31, 0);
  parts.push(rim);
  for (const sx of [-0.2, 0.2]) parts.push(torusAt(0.292, 0.016, 4, 12, sx, 1.32, 0, 0, Math.PI / 2, 0, Math.PI));
  // Door panel with pull handle, label plate, mail slot and latch.
  parts.push(bevelBox(0.5, 0.5, 0.05, 0.035, 0.018, 3).translate(0, 1.03, 0.265));
  parts.push(taperedTube([[-0.16, 1.12, 0.29], [-0.16, 1.09, 0.315], [0.16, 1.09, 0.315], [0.16, 1.12, 0.29]], 0.02, 0.02, 8, 6));
  parts.push(bevelBox(0.24, 0.1, 0.02, 0.02, 0.01, 2).translate(0, 0.9, 0.3));
  parts.push(bevelBox(0.36, 0.05, 0.05, 0.02, 0.012, 2).translate(0, 1.23, 0.3));
  parts.push(cylAt(0.03, 0.03, 0.03, 10, 0.2, 1.02, 0.3, Math.PI / 2));
  for (const sx of [-0.21, 0.21]) {
    for (const sy of [0.83, 1.22]) parts.push(cylAt(0.014, 0.014, 0.02, 6, sx, sy, 0.3, Math.PI / 2));
  }
  return mergeParts(parts, 'mailbox');
}

function makeBikeRackGeometry(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  // Two flanged inverted-U hoops with clamps and a tie bar.
  for (const ox of [-0.55, 0.55]) {
    parts.push(torusAt(0.34, 0.036, 6, 18, ox, 0.52, 0, 0, 0, 0, Math.PI));
    for (const sx of [-0.34, 0.34]) {
      parts.push(cylAt(0.036, 0.04, 0.54, 9, ox + sx, 0.27, 0));
      parts.push(latheAt([[0.02, 0.0], [0.085, 0.0], [0.09, 0.03], [0.07, 0.055], [0.045, 0.07]], 12, ox + sx, 0.0, 0));
      parts.push(cylAt(0.052, 0.052, 0.025, 10, ox + sx, 0.47, 0));
    }
    parts.push(cylAt(0.028, 0.028, 0.68, 8, ox, 0.48, 0, 0, 0, Math.PI / 2));
  }
  return mergeParts(parts, 'bike rack');
}

function makeBollardGeometry(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  // Turned cast-iron bollard with base flange, waist rings and dome cap.
  parts.push(latheAt([
    [0.17, 0.0], [0.17, 0.045], [0.15, 0.08], [0.14, 0.12], [0.118, 0.17],
    [0.11, 0.55], [0.105, 0.7], [0.132, 0.74], [0.132, 0.79], [0.1, 0.84], [0.095, 0.87],
  ], 16));
  parts.push(sphereAt(0.098, 16, 8, 0, 0.875, 0, 1, 0.8, 1));
  parts.push(torusAt(0.136, 0.022, 5, 16, 0, 0.765, 0, Math.PI / 2));
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * TAU + 0.5;
    parts.push(cylAt(0.02, 0.02, 0.035, 6, Math.cos(a) * 0.148, 0.085, Math.sin(a) * 0.148));
  }
  return mergeParts(parts, 'bollard');
}

function makePlanterGeometry(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  // Bevelled concrete trough with raised side panels, stepped rim and feet.
  parts.push(bevelBox(1.5, 0.52, 0.58, 0.06, 0.028, 4).translate(0, 0.26, 0));
  parts.push(bevelBox(1.6, 0.09, 0.68, 0.045, 0.022, 3).translate(0, 0.55, 0));
  parts.push(bevelBox(1.64, 0.06, 0.72, 0.03, 0.018, 3).translate(0, 0.61, 0));
  for (const sz of [-1, 1]) {
    for (const ox of [-0.44, 0, 0.44]) {
      parts.push(bevelBox(0.36, 0.3, 0.035, 0.03, 0.014, 1).translate(ox, 0.28, sz * 0.292));
    }
  }
  parts.push(bevelBox(1.38, 0.05, 0.48, 0.04, 0.016, 2).translate(0, 0.6, 0));
  return mergeParts(parts, 'planter');
}

function makeShrubGeometry(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  // Dense clipped shrub: one large ruffled centre and a ring of leaf clusters.
  const blobs: Array<[number, number, number, number, number]> = [
    [0.0, 0.99, 0.0, 0.38, 2],
    [-0.45, 0.88, 0.0, 0.3, 1],
    [0.45, 0.88, 0.02, 0.3, 1],
    [-0.22, 0.8, 0.08, 0.26, 1],
    [0.23, 0.82, -0.08, 0.27, 1],
    [0.05, 1.15, 0.04, 0.26, 1],
    [-0.05, 0.94, 0.16, 0.2, 1],
    [0.6, 0.77, -0.03, 0.22, 1],
    [-0.6, 0.77, 0.03, 0.22, 1],
  ];
  for (let i = 0; i < blobs.length; i++) {
    const [bx, by, bz, br, det] = blobs[i];
    parts.push(blobAt(br, det, bx, by, bz, 11 + i, 1, 1, 0.82));
  }
  return mergeParts(parts, 'shrub');
}

/** Round bistro table with two folding chairs, used on the plazas. */
/** Round bistro table with two folding chairs, used on the plazas. */
function makeCafeSetGeometry(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  // Round bistro table: bevelled top, rim, turned pedestal and weighted foot.
  parts.push(latheAt([[0.02, 0.7], [0.33, 0.7], [0.4, 0.725], [0.42, 0.75], [0.42, 0.772], [0.4, 0.795], [0.02, 0.795]], 18));
  parts.push(torusAt(0.415, 0.016, 4, 18, 0, 0.762, 0, Math.PI / 2));
  parts.push(latheAt([
    [0.02, 0.03], [0.27, 0.03], [0.29, 0.05], [0.26, 0.075], [0.14, 0.11],
    [0.065, 0.16], [0.048, 0.28], [0.06, 0.4], [0.04, 0.44], [0.048, 0.66],
    [0.1, 0.69], [0.13, 0.71],
  ], 14));
  // Two bistro chairs: tubular frames, rounded seats and three curved back slats.
  for (const sz of [-1, 1]) {
    parts.push(bevelBox(0.45, 0.045, 0.42, 0.05, 0.014, 2).translate(0, 0.465, sz * 0.8));
    for (const by of [0.62, 0.735, 0.85]) {
      const backZ = 0.945 + (by - 0.6) * 0.24;
      const slat = bevelBox(0.44, 0.095, 0.035, 0.03, 0.012, 1);
      slat.rotateX(-sz * 0.24);
      slat.translate(0, by, sz * backZ);
      parts.push(slat);
    }
    for (const sx of [-0.19, 0.19]) {
      parts.push(taperedTube([[sx, 0.02, sz * 0.63], [sx, 0.24, sz * 0.65], [sx, 0.45, sz * 0.68]], 0.024, 0.02, 5, 4));
      parts.push(taperedTube([[sx, 0.02, sz * 0.97], [sx, 0.24, sz * 0.95], [sx, 0.46, sz * 0.92], [sx, 0.7, sz * 0.965], [sx, 0.9, sz * 1.015]], 0.024, 0.02, 8, 4));
      parts.push(cylAt(0.035, 0.035, 0.03, 8, sx, 0.015, sz * 0.64));
      parts.push(cylAt(0.035, 0.035, 0.03, 8, sx, 0.015, sz * 0.96));
    }
    parts.push(cylAt(0.02, 0.02, 0.38, 6, 0, 0.2, sz * 0.66, 0, 0, Math.PI / 2));
    parts.push(cylAt(0.02, 0.02, 0.38, 6, 0, 0.2, sz * 0.94, 0, 0, Math.PI / 2));
    parts.push(taperedTube([[-0.21, 0.915, sz * 1.02], [0, 0.93, sz * 1.04], [0.21, 0.915, sz * 1.02]], 0.025, 0.025, 6, 5));
  }
  return mergeParts(parts, 'cafe set');
}

/** Market parasol standing over a bistro table. */
function makeParasolGeometry(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  // Weighted base, slender pole, hub and finial.
  parts.push(latheAt([[0.02, 0.0], [0.3, 0.0], [0.32, 0.03], [0.28, 0.06], [0.12, 0.09], [0.05, 0.11]], 18));
  parts.push(latheAt([[0.048, 0.08], [0.04, 0.2], [0.032, 1.2], [0.03, 2.26], [0.05, 2.36], [0.055, 2.42]], 12));
  // Ten-step curved dome canopy with eight ribs underneath.
  parts.push(latheAt([[0.04, 2.52], [0.34, 2.48], [0.7, 2.4], [1.0, 2.29], [1.22, 2.16], [1.3, 2.02], [1.32, 1.98]], 16));
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU;
    const c = Math.cos(a);
    const s = Math.sin(a);
    parts.push(taperedTube([
      [c * 0.05, 2.43, s * 0.05], [c * 0.42, 2.38, s * 0.42], [c * 0.82, 2.25, s * 0.82], [c * 1.24, 2.0, s * 1.24],
    ], 0.013, 0.01, 6, 4));
  }
  parts.push(latheAt([[0.02, 2.42], [0.06, 2.45], [0.07, 2.52], [0.04, 2.58], [0.028, 2.66], [0.012, 2.72]], 10));
  return mergeParts(parts, 'cafe parasol');
}

function makeSteamStackGeometry(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  // Ribbed orange-and-white stack: flared base, flanged pipe, hoops and rolled top lip.
  parts.push(latheAt([[0.02, 0.0], [0.66, 0.0], [0.68, 0.04], [0.65, 0.09], [0.56, 0.13], [0.5, 0.15]], 18));
  parts.push(latheAt([
    [0.46, 0.12], [0.42, 0.16], [0.4, 0.22], [0.415, 0.5], [0.415, 0.84],
    [0.45, 0.86], [0.45, 0.9], [0.4, 0.92], [0.38, 0.92], [0.36, 0.88], [0.02, 0.86],
  ], 18));
  parts.push(torusAt(0.42, 0.03, 4, 14, 0, 0.4, 0, Math.PI / 2));
  parts.push(torusAt(0.42, 0.03, 4, 14, 0, 0.68, 0, Math.PI / 2));
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU + 0.2;
    parts.push(cylAt(0.026, 0.026, 0.035, 6, Math.cos(a) * 0.6, 0.1, Math.sin(a) * 0.6));
  }
  for (const sx of [-1, 1]) parts.push(torusAt(0.08, 0.022, 5, 10, sx * 0.46, 0.7, 0, 0, 0, 0, Math.PI));
  return mergeParts(parts, 'steam stack');
}

function makeSteamTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 32;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#e8e2d4';
    ctx.fillRect(0, 0, 32, 128);
    ctx.fillStyle = '#d86a24';
    for (let i = 0; i < 8; i += 2) ctx.fillRect(0, i * 16, 32, 16);
    ctx.fillStyle = 'rgba(40,30,20,0.25)';
    ctx.fillRect(0, 0, 32, 6);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.needsUpdate = true;
  return tex;
}

// ---------------------------------------------------------------------------
// Instance batch helpers
// ---------------------------------------------------------------------------

function makeInstanced(
  geometry: THREE.BufferGeometry,
  material: THREE.Material,
  count: number,
  name: string,
  dynamic: boolean,
  castShadow: boolean,
): THREE.InstancedMesh {
  const mesh = new THREE.InstancedMesh(geometry, material, count);
  mesh.name = name;
  mesh.castShadow = castShadow;
  mesh.receiveShadow = false;
  if (dynamic) {
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    mesh.frustumCulled = false;
  } else {
    mesh.frustumCulled = true;
  }
  return mesh;
}

function finishStatic(mesh: THREE.InstancedMesh): void {
  mesh.instanceMatrix.needsUpdate = true;
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  mesh.computeBoundingSphere();
}

const _pos = new THREE.Vector3();
const _scale = new THREE.Vector3();
const _quat = new THREE.Quaternion();
const _mat = new THREE.Matrix4();

function setStaticMatrix(
  mesh: THREE.InstancedMesh,
  index: number,
  x: number,
  y: number,
  z: number,
  yaw: number,
  sx: number,
  sy: number,
  sz: number,
): void {
  _pos.set(x, y, z);
  _quat.setFromAxisAngle(UP, yaw);
  _scale.set(sx, sy, sz);
  _mat.compose(_pos, _quat, _scale);
  mesh.setMatrixAt(index, _mat);
}

function staticMatrix(
  x: number,
  y: number,
  z: number,
  yaw: number,
  sx = 1,
  sy = 1,
  sz = 1,
): THREE.Matrix4 {
  return new THREE.Matrix4().compose(
    new THREE.Vector3(x, y, z),
    new THREE.Quaternion().setFromAxisAngle(UP, yaw),
    new THREE.Vector3(sx, sy, sz),
  );
}

function offsetMatrix(x: number, y: number, z: number, sx = 1, sy = 1, sz = 1): THREE.Matrix4 {
  return new THREE.Matrix4().compose(
    new THREE.Vector3(x, y, z),
    IDENTITY_Q,
    new THREE.Vector3(sx, sy, sz),
  );
}

function roofPoint(b: BuildingData, ox: number, oz: number): { x: number; z: number } {
  const c = Math.cos(b.rot);
  const s = Math.sin(b.rot);
  return {
    x: b.cx + ox * c + oz * s,
    z: b.cz - ox * s + oz * c,
  };
}

// ---------------------------------------------------------------------------
// Main builder
// ---------------------------------------------------------------------------

export function buildStreetLife(
  input: { buildings: BuildingData[]; streets: StreetData[]; parks: ParkData[]; roads: RoadNetwork },
  options: StreetLifeOptions = {},
): InstancedWorld {
  const seed = Number.isFinite(options.seed) ? Number(options.seed) : DEFAULT_SEED;
  const rng = mulberry32(seed);
  const carTarget = Math.max(0, Math.min(500, Math.floor(options.carCount ?? 190)));
  const lampSpacing = Math.max(12, Math.min(150, options.lampSpacing ?? 42));
  const treeTarget = Math.max(0, Math.min(1600, Math.floor(options.treeCount ?? 480)));
  const lampTarget = 236;
  // Real three-lens signals now come from traffic.ts; these old red glow posts stay off.
  const signalTarget = 0;

  const group = new THREE.Group();
  group.name = 'street-life';
  const batches: THREE.InstancedMesh[] = [];
  const geometries: THREE.BufferGeometry[] = [];
  const materials = new Set<THREE.Material>();
  const lampEmitters: { x: number; y: number; z: number; color: THREE.ColorRepresentation }[] = [];

  const register = <T extends THREE.InstancedMesh>(mesh: T): T => {
    group.add(mesh);
    batches.push(mesh);
    return mesh;
  };
  const ownGeometry = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };
  const ownMaterial = <T extends THREE.Material>(m: T): T => {
    materials.add(m);
    return m;
  };

  // Clipped, drivable routes shared by traffic, lamps, trees and signals.
  const allRoutes = buildRoutes(input.streets, ['avenue', 'street', 'other'], 18);
  const avenueRoutes = buildRoutes(input.streets, ['avenue'], 25);
  const streetRoutes = buildRoutes(input.streets, ['street'], 25);
  const driveRoutes = [...avenueRoutes, ...streetRoutes];
  const curbIndex = buildCurbIndex(input.roads);

  // -------------------------------------------------------------------------
  // 1. Traffic — six instanced batches for all moving vehicles
  // -------------------------------------------------------------------------
  const cars: Car[] = [];
  const carPool = driveRoutes.length > 0 ? driveRoutes : allRoutes;
  if (carTarget > 0 && carPool.length > 0) {
    const avePool = avenueRoutes.length > 0 ? avenueRoutes : carPool;
    const strPool = streetRoutes.length > 0 ? streetRoutes : carPool;
    // Put just over half of the traffic in the hero corridor so the 7th Avenue
    // and Times Square cameras see a believable stream of cabs and cars.
    const coreAvePool = avePool.filter((r) => {
      const m = sampleAt(r, r.len * 0.5);
      return inCore(m.x, m.z);
    });
    const coreStrPool = strPool.filter((r) => {
      const m = sampleAt(r, r.len * 0.5);
      return inCore(m.x, m.z);
    });
    const aveCdf = makeCdf(avePool.map((r) => r.len));
    const strCdf = makeCdf(strPool.map((r) => r.len));
    const coreAveCdf = makeCdf(coreAvePool.map((r) => r.len));
    const coreStrCdf = makeCdf(coreStrPool.map((r) => r.len));
    for (let i = 0; i < carTarget; i++) {
      const roll = rng();
      let useAvenue: boolean;
      let pool: Polyline[];
      let cdf: number[];
      if (roll < 0.34 && coreAvePool.length > 0) {
        useAvenue = true;
        pool = coreAvePool;
        cdf = coreAveCdf;
      } else if (roll < 0.52 && coreStrPool.length > 0) {
        useAvenue = false;
        pool = coreStrPool;
        cdf = coreStrCdf;
      } else if (roll < 0.8) {
        useAvenue = true;
        pool = avePool;
        cdf = aveCdf;
      } else {
        useAvenue = false;
        pool = strPool;
        cdf = strCdf;
      }
      const route = pool[pickWeightedIndex(cdf, rng)];
      const width = clampedWidth(route.street);
      const maxOffset = Math.max(0.55, width * 0.5 - 1.35);
      const laneOffset = Math.min(maxOffset, 0.65 + rng() * Math.max(0.2, maxOffset - 0.65));
      const taxi = rng() < 0.65;
      const sx = 0.94 + rng() * 0.1;
      const sy = taxi ? 0.94 + rng() * 0.08 : 0.98 + rng() * 0.15;
      const speed = useAvenue ? 8.2 + rng() * 6.2 : 6.4 + rng() * 5.6;
      cars.push({
        route,
        s: rng() * route.len,
        speed,
        dir: rng() < 0.5 ? 1 : -1,
        laneOffset,
        sx,
        sy,
        taxi,
        signIndex: -1,
      });
    }

    // Keep the hero corridors — 7th Avenue from the 40s to Times Square and
    // the Broadway bowtie — visibly busy from the street-level camera.
    const heroAvePool = avePool.filter((r) => {
      if (r.street.name !== '7th Avenue' && r.street.name !== 'Broadway') return false;
      const m = sampleAt(r, r.len * 0.5);
      return inCore(m.x, m.z) && m.z >= -560 && m.z <= 190;
    });
    const heroCdf = makeCdf(heroAvePool.map((r) => r.len));
    const heroCarTarget = Math.floor(carTarget * 0.17);
    for (let i = 0; i < heroCarTarget && heroAvePool.length > 0; i++) {
      const route = heroAvePool[pickWeightedIndex(heroCdf, rng)];
      const width = clampedWidth(route.street);
      const maxOffset = Math.max(0.55, width * 0.5 - 1.35);
      const laneOffset = Math.min(maxOffset, 0.65 + rng() * Math.max(0.2, maxOffset - 0.65));
      const taxi = rng() < 0.74;
      cars.push({
        route,
        s: rng() * route.len,
        speed: 4.6 + rng() * 5.6,
        dir: rng() < 0.5 ? 1 : -1,
        laneOffset,
        sx: 0.95 + rng() * 0.08,
        sy: taxi ? 0.94 + rng() * 0.08 : 0.98 + rng() * 0.14,
        taxi,
        signIndex: -1,
      });
    }
  }
  let taxiCount = 0;
  for (const car of cars) {
    if (car.taxi) car.signIndex = taxiCount++;
  }
  const carCount = cars.length;

  const carBodyMat = ownMaterial(
    new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3, metalness: 0.48 }),
  );
  const carCabinMat = ownMaterial(
    new THREE.MeshStandardMaterial({ color: 0x0e1824, roughness: 0.12, metalness: 0.68 }),
  );
  const wheelMat = ownMaterial(
    new THREE.MeshStandardMaterial({ color: 0x0c0d10, roughness: 0.86, metalness: 0.08 }),
  );
  const headlightMat = ownMaterial(
    new THREE.MeshStandardMaterial({
      color: 0x28241c,
      emissive: 0xfff0d2,
      emissiveIntensity: 3.2,
      roughness: 0.28,
      metalness: 0.1,
    }),
  );
  const taillightMat = ownMaterial(
    new THREE.MeshStandardMaterial({
      color: 0x2c0709,
      emissive: 0xff1f2b,
      emissiveIntensity: 2.4,
      roughness: 0.3,
      metalness: 0.1,
    }),
  );
  const taxiSignMat = ownMaterial(
    new THREE.MeshStandardMaterial({
      color: 0x3b2a04,
      emissive: 0xffc24a,
      emissiveIntensity: 2.6,
      roughness: 0.4,
      metalness: 0.05,
    }),
  );

  const carGeo = makeCarGeometries();
  ownGeometry(carGeo.body);
  ownGeometry(carGeo.cabin);
  ownGeometry(carGeo.wheel);
  ownGeometry(carGeo.headlight);
  ownGeometry(carGeo.taillight);
  ownGeometry(carGeo.taxiSign);

  const carBody = register(
    makeInstanced(carGeo.body, carBodyMat, Math.max(1, carCount), 'cars-body', true, true),
  );
  const carCabin = register(
    makeInstanced(carGeo.cabin, carCabinMat, Math.max(1, carCount), 'cars-cabin', true, true),
  );
  const carWheels = register(
    makeInstanced(carGeo.wheel, wheelMat, Math.max(1, carCount * 4), 'cars-wheels', true, false),
  );
  const carHeadlights = register(
    makeInstanced(carGeo.headlight, headlightMat, Math.max(1, carCount * 2), 'cars-headlights', true, false),
  );
  const carTaillights = register(
    makeInstanced(carGeo.taillight, taillightMat, Math.max(1, carCount * 2), 'cars-taillights', true, false),
  );
  const carTaxiSigns = register(
    makeInstanced(carGeo.taxiSign, taxiSignMat, Math.max(1, taxiCount), 'cars-taxi-signs', true, false),
  );
  if (carCount === 0) {
    carBody.count = 0;
    carCabin.count = 0;
    carWheels.count = 0;
    carHeadlights.count = 0;
    carTaillights.count = 0;
  }
  if (taxiCount === 0) carTaxiSigns.count = 0;

  // Paint every car once; taxi yellow dominates, as it does in Midtown.
  const taxiColors = [0xf2b100, 0xffc21a, 0xe6a600, 0xf7bd12];
  const otherColors = [0x111318, 0x111318, 0x0e1014, 0xe7e9ec, 0xb9bec5, 0x9d1f28, 0x1b2c48, 0x4f5660];
  const colorScratch = new THREE.Color();
  for (let i = 0; i < carCount; i++) {
    const car = cars[i];
    const hex = car.taxi
      ? taxiColors[Math.floor(rng() * taxiColors.length)]
      : otherColors[Math.floor(rng() * otherColors.length)];
    colorScratch.setHex(hex);
    carBody.setColorAt(i, colorScratch);
  }
  if (carBody.instanceColor) carBody.instanceColor.needsUpdate = true;

  const BODY_LOCAL = offsetMatrix(0, 0.67, 0);
  const CABIN_LOCAL = offsetMatrix(0, 1.27, -0.24);
  const WHEEL_LOCALS = [
    offsetMatrix(-0.94, 0.34, 1.46),
    offsetMatrix(0.94, 0.34, 1.46),
    offsetMatrix(-0.94, 0.34, -1.46),
    offsetMatrix(0.94, 0.34, -1.46),
  ];
  const HEAD_LOCALS = [offsetMatrix(-0.62, 0.76, 2.31), offsetMatrix(0.62, 0.76, 2.31)];
  const TAIL_LOCALS = [offsetMatrix(-0.64, 0.78, -2.31), offsetMatrix(0.64, 0.78, -2.31)];
  const TAXI_SIGN_LOCAL = offsetMatrix(0, 1.65, -0.16);

  const carMatrix = new THREE.Matrix4();
  const tmpMatrix = new THREE.Matrix4();
  const carPos = new THREE.Vector3();
  const carQuat = new THREE.Quaternion();
  const carScale = new THREE.Vector3();

  const updateCars = (step: number): void => {
    let wheelIndex = 0;
    let lightIndex = 0;
    for (let i = 0; i < carCount; i++) {
      const car = cars[i];
      const route = car.route;
      car.s += car.speed * step;
      if (car.s >= route.len) car.s %= route.len;
      if (car.s < 0) car.s = ((car.s % route.len) + route.len) % route.len;
      const baseS = car.dir > 0 ? car.s : route.len - car.s;
      const p = sampleAt(route, baseS);
      const fx = p.tx * car.dir;
      const fz = p.tz * car.dir;
      // Right-hand side of travel direction: right = (-fz, fx).
      const rx = -fz;
      const rz = fx;
      const x = p.x + rx * car.laneOffset;
      const z = p.z + rz * car.laneOffset;
      const yaw = Math.atan2(fx, fz);

      carPos.set(x, 0, z);
      carQuat.setFromAxisAngle(UP, yaw);
      carScale.set(car.sx, car.sy, car.sx);
      carMatrix.compose(carPos, carQuat, carScale);

      tmpMatrix.multiplyMatrices(carMatrix, BODY_LOCAL);
      carBody.setMatrixAt(i, tmpMatrix);
      tmpMatrix.multiplyMatrices(carMatrix, CABIN_LOCAL);
      carCabin.setMatrixAt(i, tmpMatrix);

      for (let w = 0; w < 4; w++) {
        tmpMatrix.multiplyMatrices(carMatrix, WHEEL_LOCALS[w]);
        carWheels.setMatrixAt(wheelIndex++, tmpMatrix);
      }
      for (let h = 0; h < 2; h++) {
        tmpMatrix.multiplyMatrices(carMatrix, HEAD_LOCALS[h]);
        carHeadlights.setMatrixAt(lightIndex, tmpMatrix);
        tmpMatrix.multiplyMatrices(carMatrix, TAIL_LOCALS[h]);
        carTaillights.setMatrixAt(lightIndex, tmpMatrix);
        lightIndex++;
      }
      if (car.signIndex >= 0) {
        tmpMatrix.multiplyMatrices(carMatrix, TAXI_SIGN_LOCAL);
        carTaxiSigns.setMatrixAt(car.signIndex, tmpMatrix);
      }
    }
    carBody.instanceMatrix.needsUpdate = true;
    carCabin.instanceMatrix.needsUpdate = true;
    carWheels.instanceMatrix.needsUpdate = true;
    carHeadlights.instanceMatrix.needsUpdate = true;
    carTaillights.instanceMatrix.needsUpdate = true;
    if (taxiCount > 0) carTaxiSigns.instanceMatrix.needsUpdate = true;
  };

  // -------------------------------------------------------------------------
  // 2. Street lamps — instanced pole/arm structure + emissive heads
  // -------------------------------------------------------------------------
  const coreAvenueCandidates: LampSpec[] = [];
  const coreStreetCandidates: LampSpec[] = [];
  const outerCandidates: LampSpec[] = [];
  const lampRoutes = [...avenueRoutes, ...streetRoutes];
  for (const route of lampRoutes) {
    const startSide = rng() < 0.5 ? 1 : -1;
    let k = 0;
    for (let s = 1.5 + rng() * 4; s < route.len - 1; s += lampSpacing, k++) {
      const p = sampleAt(route, s);
      const sideSign = (k % 2 === 0 ? 1 : -1) * startSide;
      // Stand the pole on the real sidewalk just behind the curb stone.
      const spot = curbSpot(curbIndex, p, sideSign, 0.55);
      if (!spot) continue;
      const sx = spot.sx;
      const sz = spot.sz;
      const x = spot.x;
      const z = spot.z;
      if (Math.abs(x) > ROUTE_LIMIT || Math.abs(z) > ROUTE_LIMIT) continue;
      // Local +X points into the road: inward = (-sx, -sz).
      const yaw = Math.atan2(sz, -sx);
      const roll = rng();
      const color = roll < 0.8 ? 0xffc77a : roll < 0.9 ? 0xffd9a6 : 0xdfeaff;
      const spec: LampSpec = { x, z, yaw, color };
      if (inCore(x, z) && route.street.kind === 'avenue') coreAvenueCandidates.push(spec);
      else if (inCore(x, z)) coreStreetCandidates.push(spec);
      else outerCandidates.push(spec);
    }
  }
  // Prioritise the hero corridor (avenues first, then cross streets), then
  // spread the remaining lamps evenly across the rest of Midtown.
  const coreAveTake = evenlyPick(coreAvenueCandidates, Math.min(68, coreAvenueCandidates.length));
  const coreStreetTake = evenlyPick(coreStreetCandidates, Math.min(40, coreStreetCandidates.length));
  const remainingLampSlots = Math.max(0, lampTarget - coreAveTake.length - coreStreetTake.length);
  const outerTake = evenlyPick(outerCandidates, Math.min(remainingLampSlots, outerCandidates.length));
  const lampSpecs = [...coreAveTake, ...coreStreetTake, ...outerTake];

  const lampPoleMat = ownMaterial(
    new THREE.MeshStandardMaterial({ color: 0x1b2322, roughness: 0.55, metalness: 0.68 }),
  );
  const lampHeadMat = ownMaterial(
    new THREE.MeshStandardMaterial({
      color: 0x3c3324,
      emissive: 0xffd18a,
      emissiveIntensity: 3.4,
      roughness: 0.35,
      metalness: 0.15,
    }),
  );
  const lampGeo = makeLampGeometries();
  ownGeometry(lampGeo.structure);
  ownGeometry(lampGeo.head);
  const lampStructures = register(
    makeInstanced(lampGeo.structure, lampPoleMat, Math.max(1, lampSpecs.length), 'lamps-structure', false, true),
  );
  const lampHeads = register(
    makeInstanced(lampGeo.head, lampHeadMat, Math.max(1, lampSpecs.length), 'lamps-heads', false, false),
  );
  if (lampSpecs.length === 0) {
    lampStructures.count = 0;
    lampHeads.count = 0;
  }
  for (let i = 0; i < lampSpecs.length; i++) {
    const lamp = lampSpecs[i];
    setStaticMatrix(lampStructures, i, lamp.x, 0, lamp.z, lamp.yaw, 1, 1, 1);
    setStaticMatrix(lampHeads, i, lamp.x, 0, lamp.z, lamp.yaw, 1, 1, 1);
    // Local lamp head sits at (1.78, 8.2, 0). With yaw defined above, local +X
    // maps to world (cos(yaw), 0, -sin(yaw)).
    lampEmitters.push({
      x: lamp.x + Math.cos(lamp.yaw) * 1.78,
      y: 8.18,
      z: lamp.z - Math.sin(lamp.yaw) * 1.78,
      color: lamp.color,
    });
  }
  finishStatic(lampStructures);
  finishStatic(lampHeads);

  // -------------------------------------------------------------------------
  // 3. Traffic signals — small red glow accents at intersections
  // -------------------------------------------------------------------------
  const signalSpecs: LampSpec[] = [];
  const signalPool = avenueRoutes.length > 0 ? avenueRoutes : driveRoutes;
  if (signalPool.length > 0) {
    const signalCdf = makeCdf(signalPool.map((r) => r.len));
    let attempts = 0;
    while (signalSpecs.length < signalTarget && attempts < signalTarget * 6) {
      attempts++;
      const route = signalPool[pickWeightedIndex(signalCdf, rng)];
      const atEnd = rng() < 0.5;
      const s = Math.min(route.len - 0.5, Math.max(0.5, (atEnd ? route.len : 0) + (rng() - 0.5) * 3.0));
      const p = sampleAt(route, s);
      const side = rng() < 0.5 ? 1 : -1;
      const sx = -p.tz * side;
      const sz = p.tx * side;
      const curb = clampedWidth(route.street) * 0.5 + 0.85;
      const x = p.x + sx * curb;
      const z = p.z + sz * curb;
      if (Math.abs(x) > ROUTE_LIMIT || Math.abs(z) > ROUTE_LIMIT) continue;
      signalSpecs.push({ x, z, yaw: Math.atan2(sz, -sx), color: 0xff2b2b });
    }
  }
  const signalMat = ownMaterial(
    new THREE.MeshStandardMaterial({ color: 0x1d2524, roughness: 0.52, metalness: 0.7 }),
  );
  const signalLensMat = ownMaterial(
    new THREE.MeshStandardMaterial({
      color: 0x3b0709,
      emissive: 0xff2525,
      emissiveIntensity: 3.0,
      roughness: 0.3,
      metalness: 0.1,
    }),
  );
  const signalGeo = makeSignalGeometries();
  ownGeometry(signalGeo.structure);
  ownGeometry(signalGeo.lens);
  const signalStructures = register(
    makeInstanced(signalGeo.structure, signalMat, Math.max(1, signalSpecs.length), 'signals-structure', false, false),
  );
  const signalLenses = register(
    makeInstanced(signalGeo.lens, signalLensMat, Math.max(1, signalSpecs.length), 'signals-red', false, false),
  );
  if (signalSpecs.length === 0) {
    signalStructures.count = 0;
    signalLenses.count = 0;
  }
  for (let i = 0; i < signalSpecs.length; i++) {
    const sig = signalSpecs[i];
    setStaticMatrix(signalStructures, i, sig.x, 0, sig.z, sig.yaw, 1, 1, 1);
    setStaticMatrix(signalLenses, i, sig.x, 0, sig.z, sig.yaw, 1, 1, 1);
  }
  finishStatic(signalStructures);
  finishStatic(signalLenses);

  // -------------------------------------------------------------------------
  // 4. Trees — park-first sampling, then street trees
  // -------------------------------------------------------------------------
  const parkRings: ParkRing[] = [];
  for (const park of input.parks) {
    for (const ring of park.rings) {
      const info = ringInfo(ring);
      if (!info) continue;
      if (info.maxX < -ROUTE_LIMIT || info.minX > ROUTE_LIMIT) continue;
      if (info.maxZ < -ROUTE_LIMIT || info.minZ > ROUTE_LIMIT) continue;
      parkRings.push(info);
    }
  }
  const roadClip = buildRoadClipIndex(input.roads);
  const parkCdf = makeCdf(parkRings.map((r) => r.area));
  const treeRouteCdf = makeCdf(allRoutes.map((r) => r.len));
  const treeSpecs: TreeSpec[] = [];
  const leafPalette = [0x2f5f33, 0x3d6d38, 0x4b7a3c, 0x28522d, 0x557b3b, 0x35683c, 0x7a7432];
  const leafWeights = [0.2, 0.2, 0.18, 0.14, 0.12, 0.12, 0.04];
  const leafCdf = makeCdf(leafWeights);
  const parkTreeTarget = Math.round(treeTarget * 0.7);

  const pushTree = (x: number, z: number, park: boolean): void => {
    const scale = park ? 0.88 + rng() * 0.42 : 0.78 + rng() * 0.34;
    const color = leafPalette[pickWeightedIndex(leafCdf, rng)];
    const upper = new THREE.Color(color).multiplyScalar(1.13).getHex();
    treeSpecs.push({ x, z, scale, yaw: rng() * Math.PI * 2, color, upperColor: upper, park });
  };

  if (treeTarget > 0) {
    let parkPlaced = 0;
    if (parkRings.length > 0) {
      for (let i = 0; i < parkTreeTarget; i++) {
        for (let attempt = 0; attempt < 28; attempt++) {
          const ring = parkRings[pickWeightedIndex(parkCdf, rng)];
          const x = ring.minX + rng() * (ring.maxX - ring.minX);
          const z = ring.minZ + rng() * (ring.maxZ - ring.minZ);
          if (Math.abs(x) > ROUTE_LIMIT || Math.abs(z) > ROUTE_LIMIT) continue;
          if (!pointInRing(ring.ring, x, z)) continue;
          // Some mapped park rings overlap a roadway (Park Avenue malls sit on
          // duplicated carriageways): no tree trunk may stand on the asphalt.
          if (roadBlockDepth(roadClip, x, z, 1.0) > 0) continue;
          pushTree(x, z, true);
          parkPlaced++;
          break;
        }
      }
    }
    let guard = 0;
    while (treeSpecs.length < treeTarget && guard < treeTarget * 8 && allRoutes.length > 0) {
      guard++;
      const route = allRoutes[pickWeightedIndex(treeRouteCdf, rng)];
      const p = sampleAt(route, rng() * route.len);
      const side = rng() < 0.5 ? 1 : -1;
      const spot = curbSpot(curbIndex, p, side, 1.45);
      if (!spot) continue;
      const x = spot.x;
      const z = spot.z;
      if (Math.abs(x) > ROUTE_LIMIT || Math.abs(z) > ROUTE_LIMIT) continue;
      // Avoid dense clumps right on top of already chosen trees.
      let tooClose = false;
      for (let j = treeSpecs.length - 1; j >= Math.max(0, treeSpecs.length - 24); j--) {
        const t = treeSpecs[j];
        if (Math.hypot(t.x - x, t.z - z) < 2.4) {
          tooClose = true;
          break;
        }
      }
      if (tooClose) continue;
      pushTree(x, z, false);
    }
  }
  const treeCountPlaced = treeSpecs.length;

  const treeGeo = makeTreeGeometries();
  ownGeometry(treeGeo.trunk);
  ownGeometry(treeGeo.canopy);
  const trunkMat = ownMaterial(
    new THREE.MeshStandardMaterial({ color: 0x5c4433, roughness: 0.92, metalness: 0.0 }),
  );
  const leafMat = ownMaterial(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.88,
      metalness: 0.0,
      flatShading: true,
    }),
  );
  const treeTrunks = register(
    makeInstanced(treeGeo.trunk, trunkMat, Math.max(1, treeCountPlaced), 'trees-trunks', false, true),
  );
  const treeCanopies = register(
    makeInstanced(treeGeo.canopy, leafMat, Math.max(1, treeCountPlaced * 2), 'trees-canopies', false, true),
  );
  if (treeCountPlaced === 0) {
    treeTrunks.count = 0;
    treeCanopies.count = 0;
  }
  for (let i = 0; i < treeCountPlaced; i++) {
    const t = treeSpecs[i];
    setStaticMatrix(treeTrunks, i, t.x, 0, t.z, t.yaw, t.scale, t.scale, t.scale);
    // Lower canopy: offset above the trunk.
    setStaticMatrix(
      treeCanopies,
      i * 2,
      t.x,
      5.0 * t.scale,
      t.z,
      t.yaw,
      2.25 * t.scale,
      1.8 * t.scale,
      2.25 * t.scale,
    );
    // Upper canopy: slightly offset in the tree's local frame.
    const ox = 0.42 * t.scale;
    const oz = -0.32 * t.scale;
    const c = Math.cos(t.yaw);
    const s = Math.sin(t.yaw);
    setStaticMatrix(
      treeCanopies,
      i * 2 + 1,
      t.x + ox * c + oz * s,
      6.72 * t.scale,
      t.z - ox * s + oz * c,
      t.yaw,
      1.55 * t.scale,
      1.45 * t.scale,
      1.55 * t.scale,
    );
    colorScratch.setHex(t.color);
    treeCanopies.setColorAt(i * 2, colorScratch);
    colorScratch.setHex(t.upperColor);
    treeCanopies.setColorAt(i * 2 + 1, colorScratch);
  }
  finishStatic(treeTrunks);
  finishStatic(treeCanopies);

  // -------------------------------------------------------------------------
  // 4b. Sidewalk furniture — curb-line clutter along every avenue and street
  // -------------------------------------------------------------------------
  const extraTextures: THREE.Texture[] = [];
  interface PropSlot {
    x: number;
    z: number;
    faceYaw: number;
    alongYaw: number;
  }
  const propSlots: Array<PropSlot & { core: boolean }> = [];
  for (const route of driveRoutes) {
    const startSide = rng() < 0.5 ? 1 : -1;
    let k = 0;
    for (let s = 2 + rng() * 5; s < route.len - 1; s += 11 + rng() * 5, k++) {
      const p = sampleAt(route, s);
      const sideSign = (k % 2 === 0 ? 1 : -1) * startSide;
      // Keep clutter on the real sidewalk, off intersections and cross streets.
      const spot = curbSpot(curbIndex, p, sideSign, 0.78);
      if (!spot) continue;
      const sx = spot.sx;
      const sz = spot.sz;
      const x = spot.x;
      const z = spot.z;
      if (Math.abs(x) > ROUTE_LIMIT || Math.abs(z) > ROUTE_LIMIT) continue;
      propSlots.push({ x, z, faceYaw: Math.atan2(-sx, -sz), alongYaw: Math.atan2(p.tx, p.tz), core: inCore(x, z) });
    }
  }
  type PropName = 'trash' | 'hydrant' | 'meter' | 'news' | 'bench' | 'planter' | 'bollard' | 'bikeRack' | 'mailbox';
  const propCaps: Record<PropName, number> = {
    trash: 430,
    hydrant: 270,
    meter: 420,
    news: 250,
    bench: 150,
    planter: 230,
    bollard: 320,
    bikeRack: 84,
    mailbox: 46,
  };
  const propPlaced: Record<PropName, PropSlot[]> = {
    trash: [],
    hydrant: [],
    meter: [],
    news: [],
    bench: [],
    planter: [],
    bollard: [],
    bikeRack: [],
    mailbox: [],
  };
  // Core blocks are filled first so the hero streets always look cluttered.
  const orderedSlots = [...shuffle(propSlots.filter((p) => p.core), rng), ...shuffle(propSlots.filter((p) => !p.core), rng)];
  let remainingProps = Object.values(propCaps).reduce((a, b) => a + b, 0);
  for (const slot of orderedSlots) {
    if (remainingProps <= 0) break;
    const roll = rng();
    const type: PropName =
      roll < 0.19 ? 'trash'
        : roll < 0.31 ? 'hydrant'
          : roll < 0.5 ? 'meter'
            : roll < 0.61 ? 'news'
              : roll < 0.69 ? 'bench'
                : roll < 0.81 ? 'planter'
                  : roll < 0.94 ? 'bollard'
                    : roll < 0.975 ? 'bikeRack'
                      : 'mailbox';
    if (propPlaced[type].length >= propCaps[type]) continue;
    propPlaced[type].push(slot);
    remainingProps -= 1;
  }

  // ---- Plaza furniture: benches, planters, bins and cafe tables on the real plazas ----
  const plazaCafes: PropSlot[] = [];
  {
    const taken: Array<{ x: number; z: number; r: number }> = [];
    const freeAt = (x: number, z: number, r: number): boolean => {
      for (const t of taken) {
        const lim = r + t.r;
        const dx = x - t.x;
        const dz = z - t.z;
        if (dx * dx + dz * dz < lim * lim) return false;
      }
      return true;
    };
    for (const park of input.parks) {
      if (park.kind !== 'plaza' && park.kind !== 'park') continue;
      for (const ring of park.rings) {
        const info = ringInfo(ring);
        if (!info || info.area < 80) continue;
        const cx = (info.minX + info.maxX) * 0.5;
        const cz = (info.minZ + info.maxZ) * 0.5;
        // Only open spaces in the busy heart of Midtown get furniture.
        if (cx < -300 || cx > 1100 || cz < -700 || cz > 1000) continue;
        const w = info.maxX - info.minX;
        const d = info.maxZ - info.minZ;
        const inset = Math.min(1.9, Math.min(w, d) * 0.2);
        // Local X of a planter lies along the long side of the open space.
        const alongYaw = w >= d ? 0 : -Math.PI / 2;
        const inside = (x: number, z: number): boolean =>
          pointInRing(ring, x, z) &&
          pointInRing(ring, x + inset, z) &&
          pointInRing(ring, x - inset, z) &&
          pointInRing(ring, x, z + inset) &&
          pointInRing(ring, x, z - inset) &&
          // Keep furniture off the asphalt where a ring overlaps a roadway.
          roadBlockDepth(roadClip, x, z, 0.9) <= 0;
        const place = (list: PropSlot[], count: number, radius: number): void => {
          let left = count;
          for (let attempt = 0; attempt < count * 16 && left > 0; attempt += 1) {
            const x = info.minX + rng() * w;
            const z = info.minZ + rng() * d;
            if (!inside(x, z) || !freeAt(x, z, radius)) continue;
            const dx = cx - x;
            const dz = cz - z;
            const fl = Math.hypot(dx, dz) || 1;
            // Benches face the middle of the plaza.
            list.push({ x, z, faceYaw: Math.atan2(dx / fl, dz / fl), alongYaw });
            taken.push({ x, z, r: radius });
            left -= 1;
          }
        };
        const busy =
          park.name === 'Father Duffy Square' ||
          park.name === 'Herald Square' ||
          park.name === 'Greeley Square Park' ||
          park.name === 'Bryant Park';
        const nBench = Math.min(busy ? 28 : 10, Math.max(1, Math.round(info.area / 130)));
        const nPlanter = Math.min(busy ? 16 : 8, Math.max(1, Math.round(info.area / 170)));
        const nTrash = Math.min(4, Math.max(1, Math.round(info.area / 520)));
        const nCafe =
          park.name === 'Father Duffy Square' ? 22
            : park.name === 'Herald Square' ? 12
              : park.name === 'Greeley Square Park' ? 6
                : park.name === 'Bryant Park' ? 26
                  : park.kind === 'plaza' ? Math.min(4, Math.round(info.area / 220)) : 0;
        place(propPlaced.bench, nBench, 1.15);
        place(propPlaced.planter, nPlanter, 1.15);
        place(propPlaced.trash, nTrash, 0.85);
        place(plazaCafes, nCafe, 1.55);
      }
    }
  }

  // ---- Raised planted medians: the Park Ave and Broadway malls ----
  {
    const mallPos: number[] = [];
    const mallNor: number[] = [];
    const mallCol: number[] = [];
    const mallIdx: number[] = [];
    const lawnA = new THREE.Color('#3d6a35');
    const lawnB = new THREE.Color('#5e8b46');
    const curbTop = new THREE.Color('#a9a89f');
    const curbSide = new THREE.Color('#85857f');
    const shadeTmp = new THREE.Color();
    const pushVert = (x: number, y: number, z: number, nx: number, ny: number, nz: number, c: THREE.Color): number => {
      mallPos.push(x, y, z);
      mallNor.push(nx, ny, nz);
      mallCol.push(c.r, c.g, c.b);
      return mallPos.length / 3 - 1;
    };
    const topY = 0.03;
    for (const park of input.parks) {
      if (!/malls?$/i.test(park.name)) continue;
      for (const ring of park.rings) {
        const info = ringInfo(ring);
        if (!info || info.area < 80) continue;
        const n = ring.length >> 1;
        const contour: THREE.Vector2[] = [];
        for (let i = 0; i < n; i++) contour.push(new THREE.Vector2(ring[i * 2], ring[i * 2 + 1]));
        let faces: number[][] = [];
        try {
          faces = THREE.ShapeUtils.triangulateShape(contour, []);
        } catch {
          faces = [];
        }
        // Lawn top: triangulated ring, gently mottled green, just above the pavement plane.
        for (const tri of faces) {
          let [a, b, c] = tri;
          if (a === undefined || b === undefined || c === undefined) continue;
          const ax = ring[a * 2];
          const az = ring[a * 2 + 1];
          const bx = ring[b * 2];
          const bz = ring[b * 2 + 1];
          const cx = ring[c * 2];
          const cz = ring[c * 2 + 1];
          if ((bz - az) * (cx - ax) - (bx - ax) * (cz - az) < 0) {
            const sw = b;
            b = c;
            c = sw;
          }
          const ids = [a, b, c].map((k) => {
            const x = ring[k * 2];
            const z = ring[k * 2 + 1];
            const mott = 0.5 + 0.5 * Math.sin(x * 0.37 + z * 0.21) * Math.cos(z * 0.29 - x * 0.17);
            shadeTmp.copy(lawnA).lerp(lawnB, mott);
            return pushVert(x, topY, z, 0, 1, 0, shadeTmp);
          });
          mallIdx.push(ids[0], ids[1], ids[2]);
        }
        // Granite curb around the lawn, down to the road surface.
        for (let i = 0; i < n; i++) {
          const j = (i + 1) % n;
          const ax = ring[i * 2];
          const az = ring[i * 2 + 1];
          const bx = ring[j * 2];
          const bz = ring[j * 2 + 1];
          const ex = bx - ax;
          const ez = bz - az;
          const el = Math.hypot(ex, ez) || 1;
          const nx = ez / el;
          const nz = -ex / el;
          const a0 = pushVert(ax, topY, az, nx, 0, nz, curbTop);
          const b0 = pushVert(bx, topY, bz, nx, 0, nz, curbTop);
          const b1 = pushVert(bx, -CURB_HEIGHT, bz, nx, 0, nz, curbSide);
          const a1 = pushVert(ax, -CURB_HEIGHT, az, nx, 0, nz, curbSide);
          mallIdx.push(a0, b0, b1, a0, b1, a1);
        }
      }
    }
    if (mallIdx.length > 0) {
      const mallGeo = ownGeometry(new THREE.BufferGeometry());
      mallGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(mallPos), 3));
      mallGeo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(mallNor), 3));
      mallGeo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(mallCol), 3));
      mallGeo.setIndex(mallIdx);
      mallGeo.computeBoundingSphere();
      const mallMat = ownMaterial(
        new THREE.MeshStandardMaterial({
          name: 'NYC_MallIslands',
          vertexColors: true,
          roughness: 0.92,
          metalness: 0.0,
          side: THREE.DoubleSide,
          envMapIntensity: 0.3,
        }),
      );
      const mallMesh = new THREE.Mesh(mallGeo, mallMat);
      mallMesh.name = 'NYC_MallIslands';
      mallMesh.receiveShadow = true;
      mallMesh.matrixAutoUpdate = false;
      mallMesh.updateMatrix();
      group.add(mallMesh);
    }
  }

  const ironMat = ownMaterial(new THREE.MeshStandardMaterial({ name: 'SidewalkIron', color: 0x202a24, roughness: 0.55, metalness: 0.55 }));
  const trashMat = ownMaterial(new THREE.MeshStandardMaterial({ name: 'SidewalkTrash', color: 0x27402f, roughness: 0.6, metalness: 0.35 }));
  const hydrantMat = ownMaterial(new THREE.MeshStandardMaterial({ name: 'SidewalkHydrant', color: 0xffffff, roughness: 0.55, metalness: 0.3 }));
  const newsMat = ownMaterial(new THREE.MeshStandardMaterial({ name: 'SidewalkNews', color: 0xffffff, roughness: 0.5, metalness: 0.25 }));
  const newsFaceMat = ownMaterial(new THREE.MeshStandardMaterial({ name: 'SidewalkNewsFace', color: 0xd8d2c2, roughness: 0.32, metalness: 0.1 }));
  const woodMat = ownMaterial(new THREE.MeshStandardMaterial({ name: 'SidewalkWood', color: 0x6a4a30, roughness: 0.8, metalness: 0.02 }));
  const concreteMat = ownMaterial(new THREE.MeshStandardMaterial({ name: 'SidewalkConcrete', color: 0x8a867c, roughness: 0.9, metalness: 0.02 }));
  const shrubMat = ownMaterial(new THREE.MeshStandardMaterial({ name: 'SidewalkShrub', color: 0x33603a, roughness: 0.9, metalness: 0, flatShading: true }));
  const mailMat = ownMaterial(new THREE.MeshStandardMaterial({ name: 'SidewalkMailbox', color: 0x1f4f92, roughness: 0.42, metalness: 0.35 }));
  const cafeMat = ownMaterial(new THREE.MeshStandardMaterial({ name: 'PlazaCafeSteel', color: 0xffffff, roughness: 0.5, metalness: 0.45 }));
  const parasolMat = ownMaterial(new THREE.MeshStandardMaterial({ name: 'PlazaParasol', color: 0xffffff, roughness: 0.75, metalness: 0.02, side: THREE.DoubleSide }));
  const steamTex = makeSteamTexture();
  extraTextures.push(steamTex);

  const placeProps = (
    geo: THREE.BufferGeometry,
    material: THREE.Material,
    list: PropSlot[],
    name: string,
    yawPick: 'face' | 'along' | 'random',
    palette?: number[],
  ): THREE.InstancedMesh => {
    ownGeometry(geo);
    const mesh = register(makeInstanced(geo, material, Math.max(1, list.length), name, false, true));
    if (list.length === 0) {
      mesh.count = 0;
      return mesh;
    }
    for (let i = 0; i < list.length; i++) {
      const slot = list[i];
      const spinRaw = Math.sin(slot.x * 12.9898 + slot.z * 78.233) * 43758.5453;
      const spin = ((spinRaw % 1) + 1) % 1;
      const s = 0.93 + spin * 0.14;
      const yaw = yawPick === 'face' ? slot.faceYaw : yawPick === 'along' ? slot.alongYaw : spin * Math.PI * 2;
      setStaticMatrix(mesh, i, slot.x, 0, slot.z, yaw, s, s, s);
      if (palette) {
        colorScratch.setHex(palette[Math.floor(rng() * palette.length) % palette.length]);
        mesh.setColorAt(i, colorScratch);
      }
    }
    finishStatic(mesh);
    return mesh;
  };

  placeProps(makeTrashCanGeometry(), trashMat, propPlaced.trash, 'prop-trash-cans', 'random');
  placeProps(makeHydrantGeometry(), hydrantMat, propPlaced.hydrant, 'prop-hydrants', 'face', [0xb9b6aa, 0xc7a22b, 0xa8392c, 0x8f9698]);
  placeProps(makeMeterGeometry(), ironMat, propPlaced.meter, 'prop-muni-meters', 'face');
  const newsBody = placeProps(makeNewsBoxGeometry(), newsMat, propPlaced.news, 'prop-news-boxes', 'face', [0xb3352e, 0x2f5fa8, 0xd6a52e, 0x2e7a46, 0xe6e0d2, 0x7a3a8c]);
  {
    const faceGeo = ownGeometry(makeNewsFaceGeometry());
    const faces = register(makeInstanced(faceGeo, newsFaceMat, Math.max(1, propPlaced.news.length), 'prop-news-faces', false, false));
    if (propPlaced.news.length === 0) faces.count = 0;
    for (let i = 0; i < propPlaced.news.length; i++) {
      newsBody.getMatrixAt(i, tmpMatrix);
      faces.setMatrixAt(i, tmpMatrix);
    }
    finishStatic(faces);
  }
  placeProps(makeBenchGeometry(), woodMat, propPlaced.bench, 'prop-benches', 'face');
  placeProps(makePlanterGeometry(), concreteMat, propPlaced.planter, 'prop-planters', 'along');
  placeProps(makeShrubGeometry(), shrubMat, propPlaced.planter, 'prop-planter-shrubs', 'along');
  placeProps(makeBollardGeometry(), ironMat, propPlaced.bollard, 'prop-bollards', 'random');
  placeProps(makeBikeRackGeometry(), ironMat, propPlaced.bikeRack, 'prop-bike-racks', 'along');
  placeProps(makeMailboxGeometry(), mailMat, propPlaced.mailbox, 'prop-mailboxes', 'face');
  placeProps(makeCafeSetGeometry(), cafeMat, plazaCafes, 'prop-cafe-sets', 'random', [0x2b2f2c, 0x3a2c22, 0x23323a, 0x40342a]);
  placeProps(makeParasolGeometry(), parasolMat, plazaCafes, 'prop-cafe-parasols', 'random', [0xb83a30, 0xd9b23c, 0xe6e0d2, 0x2f5f8a, 0x2f6a46, 0xd9d3c6]);

  // Orange-and-white Con Edison steam stacks at the curb, a Midtown signature.
  const steamPlaced: Array<{ x: number; z: number; h: number }> = [];
  const steamPool = avenueRoutes.length > 0 ? avenueRoutes : driveRoutes;
  let steamGuard = 0;
  while (steamPlaced.length < 34 && steamGuard < 600 && steamPool.length > 0) {
    steamGuard++;
    const route = steamPool[Math.floor(rng() * steamPool.length) % steamPool.length];
    const p = sampleAt(route, rng() * route.len);
    if (!inCore(p.x, p.z)) continue;
    const side = rng() < 0.5 ? 1 : -1;
    // Steam stacks stand in the gutter right beside the curb stone.
    const spot = curbSpot(curbIndex, p, side, -0.5);
    if (!spot) continue;
    const x = spot.x;
    const z = spot.z;
    if (Math.abs(x) > ROUTE_LIMIT || Math.abs(z) > ROUTE_LIMIT) continue;
    if (steamPlaced.some((q) => Math.hypot(q.x - x, q.z - z) < 24)) continue;
    steamPlaced.push({ x, z, h: 2.1 + rng() * 1.2 });
  }
  const steamGeo = ownGeometry(makeSteamStackGeometry());
  const steamMat = ownMaterial(new THREE.MeshStandardMaterial({ name: 'SidewalkSteamStack', map: steamTex, roughness: 0.7, metalness: 0.12 }));
  const steamMesh = register(makeInstanced(steamGeo, steamMat, Math.max(1, steamPlaced.length), 'prop-steam-stacks', false, true));
  if (steamPlaced.length === 0) steamMesh.count = 0;
  for (let i = 0; i < steamPlaced.length; i++) {
    const st = steamPlaced[i];
    setStaticMatrix(steamMesh, i, st.x, 0, st.z, rng() * Math.PI * 2, 1, st.h, 1);
  }
  finishStatic(steamMesh);

  const sidewalkProps =
    propPlaced.trash.length + propPlaced.hydrant.length + propPlaced.meter.length + propPlaced.news.length + propPlaced.bench.length +
    propPlaced.planter.length + propPlaced.bollard.length + propPlaced.bikeRack.length + propPlaced.mailbox.length + steamPlaced.length +
    plazaCafes.length * 2;

  // -------------------------------------------------------------------------
  // 5. Rooftop details — water towers, bulkheads, antennas, AC units
  // -------------------------------------------------------------------------
  const usable = input.buildings.filter(
    (b) =>
      Number.isFinite(b.cx) &&
      Number.isFinite(b.cz) &&
      Number.isFinite(b.height) &&
      Number.isFinite(b.w) &&
      Number.isFinite(b.d) &&
      Number.isFinite(b.rot) &&
      b.height > 5 &&
      b.w > 1 &&
      b.d > 1 &&
      // Named landmarks receive custom crown/spire geometry elsewhere.
      !b.name,
  );
  const usedForRoof = new Set<BuildingData>();

  // Water towers: the classic wooden NYC rooftop silhouette.
  const waterCandidates = usable.filter(
    (b) =>
      b.height >= 14 &&
      b.height <= 85 &&
      b.area >= 150 &&
      Math.min(b.w, b.d) >= 9 &&
      Math.max(b.w, b.d) <= 95,
  );
  const waterTowers = shuffle(waterCandidates, rng).slice(0, 300);
  const waterGeo = makeWaterTankGeometries();
  ownGeometry(waterGeo.tank);
  ownGeometry(waterGeo.roof);
  const tankMat = ownMaterial(
    new THREE.MeshStandardMaterial({ color: 0x76513a, roughness: 0.84, metalness: 0.04 }),
  );
  const tankRoofMat = ownMaterial(
    new THREE.MeshStandardMaterial({ color: 0x343a40, roughness: 0.62, metalness: 0.42 }),
  );
  const waterPlaced: { x: number; y: number; z: number; yaw: number; s: number }[] = [];
  for (const b of waterTowers) {
    const s = Math.min(0.72 + rng() * 0.33, Math.min(b.w, b.d) / 14.2);
    if (s < 0.52) continue;
    const marginX = Math.max(0, b.w * 0.5 - 2.75 * s);
    const marginZ = Math.max(0, b.d * 0.5 - 2.75 * s);
    const ox = (rng() * 2 - 1) * marginX;
    const oz = (rng() * 2 - 1) * marginZ;
    const p = roofPoint(b, ox, oz);
    waterPlaced.push({
      x: p.x,
      y: b.height + 0.06,
      z: p.z,
      yaw: b.rot + (rng() - 0.5) * 0.35,
      s,
    });
    usedForRoof.add(b);
  }
  const waterTanks = register(
    makeInstanced(waterGeo.tank, tankMat, Math.max(1, waterPlaced.length), 'roof-water-tanks', false, true),
  );
  const waterTankRoofs = register(
    makeInstanced(waterGeo.roof, tankRoofMat, Math.max(1, waterPlaced.length), 'roof-water-tank-caps', false, true),
  );
  if (waterPlaced.length === 0) {
    waterTanks.count = 0;
    waterTankRoofs.count = 0;
  }
  for (let i = 0; i < waterPlaced.length; i++) {
    const w = waterPlaced[i];
    setStaticMatrix(waterTanks, i, w.x, w.y, w.z, w.yaw, w.s, w.s, w.s);
    setStaticMatrix(waterTankRoofs, i, w.x, w.y, w.z, w.yaw, w.s, w.s, w.s);
  }
  finishStatic(waterTanks);
  finishStatic(waterTankRoofs);

  // Bulkheads / stairwell penthouses.
  const bulkCandidates = usable.filter(
    (b) =>
      !usedForRoof.has(b) &&
      b.height >= 10 &&
      b.height <= 150 &&
      b.area >= 90 &&
      Math.min(b.w, b.d) >= 9 &&
      Math.max(b.w, b.d) <= 130,
  );
  const bulkChosen = shuffle(bulkCandidates, rng).slice(0, 280);
  const bulkGeo = makeBulkheadGeometry();
  ownGeometry(bulkGeo);
  const bulkMat = ownMaterial(
    new THREE.MeshStandardMaterial({ color: 0x877f73, roughness: 0.9, metalness: 0.02 }),
  );
  const bulkPlaced: { x: number; y: number; z: number; yaw: number; s: number }[] = [];
  for (const b of bulkChosen) {
    const s = 0.8 + rng() * 0.34;
    const marginX = Math.max(0, b.w * 0.5 - 2.45 * s);
    const marginZ = Math.max(0, b.d * 0.5 - 2.8 * s);
    const ox = (rng() * 2 - 1) * marginX;
    const oz = (rng() * 2 - 1) * marginZ;
    const p = roofPoint(b, ox, oz);
    bulkPlaced.push({ x: p.x, y: b.height + 0.04, z: p.z, yaw: b.rot, s });
    usedForRoof.add(b);
  }
  const bulkheads = register(
    makeInstanced(bulkGeo, bulkMat, Math.max(1, bulkPlaced.length), 'roof-bulkheads', false, true),
  );
  if (bulkPlaced.length === 0) bulkheads.count = 0;
  for (let i = 0; i < bulkPlaced.length; i++) {
    const k = bulkPlaced[i];
    setStaticMatrix(bulkheads, i, k.x, k.y, k.z, k.yaw, k.s, k.s, k.s);
  }
  finishStatic(bulkheads);

  // Antennas + red aviation beacons on the tallest roofs.
  const antennaCandidates = usable
    .filter((b) => b.height >= 90 && b.area >= 150 && Math.min(b.w, b.d) >= 7)
    .sort((a, b) => b.height - a.height)
    .slice(0, 96);
  const antennaChosen = shuffle(antennaCandidates, rng).slice(0, 58);
  const antennaGeo = makeAntennaGeometry();
  ownGeometry(antennaGeo);
  const antennaMat = ownMaterial(
    new THREE.MeshStandardMaterial({ color: 0x4a515a, roughness: 0.4, metalness: 0.78 }),
  );
  const beaconMat = ownMaterial(
    new THREE.MeshStandardMaterial({
      color: 0x3b0608,
      emissive: 0xff2626,
      emissiveIntensity: 3.6,
      roughness: 0.3,
      metalness: 0.1,
    }),
  );
  const beaconGeo = ownGeometry(new THREE.SphereGeometry(0.17, 6, 4));
  const antennaPlaced: { x: number; y: number; z: number; s: number }[] = [];
  for (const b of antennaChosen) {
    const s = Math.min(1.35, 0.82 + (b.height / 300) * 0.35 + rng() * 0.15);
    const marginX = Math.max(0, b.w * 0.5 - 1.0);
    const marginZ = Math.max(0, b.d * 0.5 - 1.0);
    const ox = (rng() * 2 - 1) * marginX;
    const oz = (rng() * 2 - 1) * marginZ;
    const p = roofPoint(b, ox, oz);
    antennaPlaced.push({ x: p.x, y: b.height, z: p.z, s });
    usedForRoof.add(b);
  }
  const antennas = register(
    makeInstanced(antennaGeo, antennaMat, Math.max(1, antennaPlaced.length), 'roof-antennas', false, true),
  );
  const beacons = register(
    makeInstanced(beaconGeo, beaconMat, Math.max(1, antennaPlaced.length), 'roof-beacons', false, false),
  );
  if (antennaPlaced.length === 0) {
    antennas.count = 0;
    beacons.count = 0;
  }
  for (let i = 0; i < antennaPlaced.length; i++) {
    const a = antennaPlaced[i];
    setStaticMatrix(antennas, i, a.x, a.y, a.z, rng() * Math.PI, a.s, a.s, a.s);
    // The mast tip sits at local y = 9.
    setStaticMatrix(beacons, i, a.x, a.y + 9.0 * a.s + 0.08, a.z, 0, a.s, a.s, a.s);
  }
  finishStatic(antennas);
  finishStatic(beacons);

  // Rooftop AC / mechanical units, two per selected roof.
  const acCandidates = usable.filter(
    (b) =>
      !usedForRoof.has(b) &&
      b.height >= 12 &&
      b.height <= 120 &&
      b.area >= 110 &&
      Math.min(b.w, b.d) >= 7 &&
      Math.max(b.w, b.d) <= 110,
  );
  const acChosen = shuffle(acCandidates, rng).slice(0, 112);
  const acGeo = makeAcGeometry();
  ownGeometry(acGeo);
  const acMat = ownMaterial(
    new THREE.MeshStandardMaterial({ color: 0x9aa0a5, roughness: 0.56, metalness: 0.48 }),
  );
  const acPlaced: { x: number; y: number; z: number; yaw: number; s: number }[] = [];
  for (const b of acChosen) {
    for (let k = 0; k < 2; k++) {
      const s = 0.78 + rng() * 0.34;
      const marginX = Math.max(0, b.w * 0.5 - 1.25 * s);
      const marginZ = Math.max(0, b.d * 0.5 - 1.05 * s);
      const ox = (rng() * 2 - 1) * marginX;
      const oz = (rng() * 2 - 1) * marginZ;
      const p = roofPoint(b, ox, oz);
      acPlaced.push({ x: p.x, y: b.height + 0.04, z: p.z, yaw: b.rot + (rng() - 0.5) * 0.4, s });
    }
    usedForRoof.add(b);
  }
  const acUnits = register(
    makeInstanced(acGeo, acMat, Math.max(1, acPlaced.length), 'roof-ac-units', false, false),
  );
  if (acPlaced.length === 0) acUnits.count = 0;
  for (let i = 0; i < acPlaced.length; i++) {
    const a = acPlaced[i];
    setStaticMatrix(acUnits, i, a.x, a.y, a.z, a.yaw, a.s, a.s, a.s);
  }
  finishStatic(acUnits);

  const roofProps = waterPlaced.length + bulkPlaced.length + antennaPlaced.length + acPlaced.length;
  const instanceTotal = batches.reduce((sum, mesh) => sum + mesh.count, 0);

  let disposed = false;
  let lastNight = -1;

  const updateEmissives = (nightFactor: number): void => {
    const n = Math.min(1, Math.max(0, Number.isFinite(nightFactor) ? nightFactor : 0));
    if (Math.abs(n - lastNight) < 0.0005) return;
    lastNight = n;
    headlightMat.emissiveIntensity = 1.5 + n * 3.2;
    taillightMat.emissiveIntensity = 1.1 + n * 2.6;
    taxiSignMat.emissiveIntensity = 1.0 + n * 2.3;
    lampHeadMat.emissiveIntensity = 0.16 + n * 4.5;
    signalLensMat.emissiveIntensity = 0.45 + n * 3.4;
    beaconMat.emissiveIntensity = 0.5 + n * 3.6;
  };

  const update = (dt: number, _elapsed: number, nightFactor: number): void => {
    if (disposed) return;
    const step = Math.min(0.1, Math.max(0, Number.isFinite(dt) ? dt : 0));
    updateEmissives(nightFactor);
    if (carCount > 0) updateCars(step);
  };

  const dispose = (): void => {
    if (disposed) return;
    disposed = true;
    for (const mesh of batches) {
      mesh.dispose();
      if (mesh.parent) mesh.parent.remove(mesh);
    }
    batches.length = 0;
    for (const geo of geometries) geo.dispose();
    geometries.length = 0;
    for (const mat of materials) mat.dispose();
    materials.clear();
    for (const tex of extraTextures) tex.dispose();
    extraTextures.length = 0;
    group.clear();
  };

  // Prime all transforms and emissive levels before the first rendered frame.
  update(0, 0, 0.65);

  return {
    group,
    lampEmitters,
    stats: {
      batches: batches.length,
      cars: carCount,
      lamps: lampSpecs.length,
      trees: treeCountPlaced,
      roofProps,
      sidewalkProps,
      instances: instanceTotal,
    },
    update,
    dispose,
  };
}
