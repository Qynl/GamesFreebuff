import * as THREE from 'three';
import { WORLD_EXTENT } from '../config';
import type { AtmosphereState } from '../render/atmosphere';
import type { TextureLibrary } from '../render/textures';
import type { BuildingData } from './types';
import type { Corridor, RoadNetwork } from './roads';

/**
 * streetscape.ts
 * --------------
 * Real street surfaces built as geometry on top of the ground plane:
 *
 *  - Raised concrete sidewalk slabs along every corridor, measured back to
 *    the real building line of each block (the same data the walls use).
 *  - A pale granite curb stone along the road edge plus a vertical curb face
 *    down to the asphalt, so the walkway meets the street with a real 15 cm
 *    curb instead of a blurred texture edge.
 *  - A dark wet gutter strip on the asphalt beside each curb.
 *  - Painted lane lines as real geometry: white dashes between lanes of the
 *    same direction and double yellow centre lines on two-way streets.
 *
 * The carriageway itself is the ground plane, which sits CURB_HEIGHT below
 * the sidewalk top. Props, doors, buildings and residents live on the
 * sidewalk plane (y = 0); traffic sits on the road plane (y = -CURB_HEIGHT).
 */

/** Height of the sidewalk above the asphalt, in metres. */
export const CURB_HEIGHT = 0.15;
/** Padding around the city that the ground mask and street-glow map cover. */
export const STREET_GLOW_PAD = 170;

export interface StreetLamp {
  x: number;
  z: number;
  color: THREE.ColorRepresentation;
}

export interface StreetscapeOptions {
  /** Street-lamp heads: their warm light pools are baked into the night glow map. */
  lamps?: StreetLamp[];
}
/** Width of the pale granite curb stone at the road edge. */
export const CURB_STONE_WIDTH = 0.3;
/** Width of the dark gutter strip on the roadway beside the curb. */
export const GUTTER_WIDTH = 0.7;

const MIN_SIDEWALK = 4.2;
const MAX_SIDEWALK = 9.0;
/** Arc-length spacing of the measured sidewalk width table. */
const SAMPLE_STEP = 4;
const CONCRETE_TILE = 4.6;
const DASH_LEN = 3.0;
const DASH_GAP = 5.5;
const LANE_LINE_W = 0.14;
const YELLOW_OFF = 0.13;
const YELLOW_W = 0.1;
/** Paint height above the asphalt plane. */
const PAINT_Y = -CURB_HEIGHT + 0.02;
/** How far before an intersection lane lines stop (covers crosswalk + stop bar). */
const PAINT_CLEAR = 5.4;

export interface StreetscapeStats {
  sidewalks: number;
  sidewalkWidthMin: number;
  sidewalkWidthMax: number;
  sidewalkTriangles: number;
  curbTriangles: number;
  paintTriangles: number;
}

export interface Streetscape {
  group: THREE.Group;
  /** World-mapped warm lamp pools, shared with the ground shader. */
  glowTexture: THREE.Texture;
  setAtmosphere(state: AtmosphereState): void;
  stats: StreetscapeStats;
  dispose(): void;
}

function clampNum(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

/* --------------------------- Street-lamp glow map -------------------------- */

const GLOW_SIZE = 2048;
const TAU = Math.PI * 2;

/**
 * Bakes every street lamp into one low-resolution warm light map over the city
 * (same bounds and orientation as the ground mask). Night streets, curbs and
 * sidewalks sample it so the lamps really light the pavement around them.
 */
function buildGlowTexture(lamps: StreetLamp[]): THREE.CanvasTexture {
  const minX = WORLD_EXTENT.minX - STREET_GLOW_PAD;
  const maxX = WORLD_EXTENT.maxX + STREET_GLOW_PAD;
  const minZ = WORLD_EXTENT.minZ - STREET_GLOW_PAD;
  const maxZ = WORLD_EXTENT.maxZ + STREET_GLOW_PAD;
  const spanX = maxX - minX;
  const spanZ = maxZ - minZ;
  const canvas = document.createElement('canvas');
  canvas.width = GLOW_SIZE;
  canvas.height = GLOW_SIZE;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, GLOW_SIZE, GLOW_SIZE);
    ctx.globalCompositeOperation = 'lighter';
    const pxPerM = GLOW_SIZE / ((spanX + spanZ) * 0.5);
    const color = new THREE.Color();
    // Three nested pools per lamp: a bright core on the road, a mid pool on
    // the sidewalk and a wide faint halo that blends into the city glow.
    const pools: Array<[number, number]> = [
      [26, 0.2],
      [13, 0.5],
      [6.5, 0.55],
    ];
    for (const lamp of lamps) {
      const px = ((lamp.x - minX) / spanX) * GLOW_SIZE;
      const py = ((lamp.z - minZ) / spanZ) * GLOW_SIZE;
      if (px < -40 || py < -40 || px > GLOW_SIZE + 40 || py > GLOW_SIZE + 40) continue;
      color.set(lamp.color);
      const hex = color.getHex();
      const cr = (hex >> 16) & 255;
      const cg = (hex >> 8) & 255;
      const cb = hex & 255;
      for (const [radiusM, alpha] of pools) {
        const radius = radiusM * pxPerM;
        const grad = ctx.createRadialGradient(px, py, 0, px, py, radius);
        grad.addColorStop(0, `rgba(${cr},${cg},${cb},${alpha})`);
        grad.addColorStop(0.45, `rgba(${cr},${cg},${cb},${alpha * 0.55})`);
        grad.addColorStop(1, `rgba(${cr},${cg},${cb},0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(px, py, radius, 0, TAU);
        ctx.fill();
      }
    }
    ctx.globalCompositeOperation = 'source-over';
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.name = 'NYC_StreetGlow';
  texture.flipY = false;
  texture.colorSpace = THREE.NoColorSpace;
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = true;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

/* ------------------------------ Mesh builder ------------------------------ */

class GeoAcc {
  readonly pos: number[] = [];
  readonly nor: number[] = [];
  readonly uv: number[] = [];
  readonly idx: number[] = [];

  get triangles(): number {
    return this.idx.length / 3;
  }

  add(x: number, y: number, z: number, nx: number, ny: number, nz: number, u: number, v: number): number {
    const i = this.pos.length / 3;
    this.pos.push(x, y, z);
    this.nor.push(nx, ny, nz);
    this.uv.push(u, v);
    return i;
  }

  quad(a: number, b: number, c: number, d: number): void {
    this.idx.push(a, b, c, a, c, d);
  }

  /** Adds a quad and flips its winding if needed so the front faces (nx, ny, nz). */
  quadFacing(a: number, b: number, c: number, d: number, nx: number, ny: number, nz: number): void {
    const p = this.pos;
    const e1x = p[b * 3] - p[a * 3];
    const e1y = p[b * 3 + 1] - p[a * 3 + 1];
    const e1z = p[b * 3 + 2] - p[a * 3 + 2];
    const e2x = p[c * 3] - p[a * 3];
    const e2y = p[c * 3 + 1] - p[a * 3 + 1];
    const e2z = p[c * 3 + 2] - p[a * 3 + 2];
    const cx = e1y * e2z - e1z * e2y;
    const cy = e1z * e2x - e1x * e2z;
    const cz = e1x * e2y - e1y * e2x;
    if (cx * nx + cy * ny + cz * nz >= 0) this.quad(a, b, c, d);
    else this.quad(a, d, c, b);
  }

  geometry(): THREE.BufferGeometry | null {
    if (this.idx.length === 0) return null;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(this.pos), 3));
    g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(this.nor), 3));
    g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(this.uv), 2));
    g.setIndex(this.idx);
    g.computeBoundingSphere();
    return g;
  }
}

/* ----------------------------- Building probe ----------------------------- */

/** Fast "is this point inside a building footprint?" test on a coarse grid. */
function createBuildingProbe(buildings: BuildingData[]): (x: number, z: number) => boolean {
  const CELL = 48;
  const OFF = 64;
  const grid = new Map<number, number[]>();
  const bounds = new Float64Array(buildings.length * 4);
  for (let i = 0; i < buildings.length; i++) {
    const pts = buildings[i].pts;
    let minX = Infinity;
    let maxX = -Infinity;
    let minZ = Infinity;
    let maxZ = -Infinity;
    for (let k = 0; k + 1 < pts.length; k += 2) {
      const x = pts[k];
      const z = pts[k + 1];
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (z < minZ) minZ = z;
      if (z > maxZ) maxZ = z;
    }
    bounds[i * 4] = minX;
    bounds[i * 4 + 1] = maxX;
    bounds[i * 4 + 2] = minZ;
    bounds[i * 4 + 3] = maxZ;
    const ix0 = Math.floor(minX / CELL);
    const ix1 = Math.floor(maxX / CELL);
    const iz0 = Math.floor(minZ / CELL);
    const iz1 = Math.floor(maxZ / CELL);
    for (let ix = ix0; ix <= ix1; ix++) {
      for (let iz = iz0; iz <= iz1; iz++) {
        const key = (ix + OFF) * 1024 + (iz + OFF);
        const list = grid.get(key);
        if (list) list.push(i);
        else grid.set(key, [i]);
      }
    }
  }
  return (x: number, z: number): boolean => {
    const key = (Math.floor(x / CELL) + OFF) * 1024 + (Math.floor(z / CELL) + OFF);
    const list = grid.get(key);
    if (!list) return false;
    for (let li = 0; li < list.length; li++) {
      const i = list[li];
      if (x < bounds[i * 4] || x > bounds[i * 4 + 1] || z < bounds[i * 4 + 2] || z > bounds[i * 4 + 3]) continue;
      const pts = buildings[i].pts;
      const n = pts.length / 2;
      let hit = false;
      for (let p = 0, q = n - 1; p < n; q = p++) {
        const xi = pts[p * 2];
        const zi = pts[p * 2 + 1];
        const xj = pts[q * 2];
        const zj = pts[q * 2 + 1];
        if (zi > z !== zj > z && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) hit = !hit;
      }
      if (hit) return true;
    }
    return false;
  };
}

/* -------------------------- Measured sidewalk widths ---------------------- */

/** Per corridor: [side -1, side +1] sidewalk width tables sampled every SAMPLE_STEP metres. */
type WidthTable = Array<[Float32Array, Float32Array]>;

function measureWidths(road: RoadNetwork, inside: (x: number, z: number) => boolean): WidthTable {
  const DEFAULT_SW = 4.6;
  return road.corridors.map((c) => {
    const n = Math.max(2, Math.ceil(c.len / SAMPLE_STEP) + 1);
    const sides: [Float32Array, Float32Array] = [new Float32Array(n), new Float32Array(n)];
    const hw = c.width * 0.5;
    for (const side of [-1, 1] as const) {
      const raw = new Float64Array(n).fill(NaN);
      for (let i = 0; i < n; i++) {
        const s = Math.min(c.len, i * SAMPLE_STEP);
        const p = road.sample(c.id, s);
        const nx = -p.tz * side;
        const nz = p.tx * side;
        // Cast outward from the road edge to the first facade.
        for (let r = hw + 0.35; r <= hw + 12.6; r += 0.35) {
          if (inside(p.x + nx * r, p.z + nz * r)) {
            raw[i] = r - hw + 0.45; // tuck slightly under the wall
            break;
          }
        }
      }
      let first = -1;
      let last = -1;
      for (let i = 0; i < n; i++) {
        if (!Number.isNaN(raw[i])) {
          if (first < 0) first = i;
          last = i;
        }
      }
      const out = sides[side > 0 ? 1 : 0];
      if (first < 0) {
        out.fill(DEFAULT_SW);
        continue;
      }
      for (let i = 0; i < first; i++) raw[i] = raw[first];
      for (let i = last + 1; i < n; i++) raw[i] = raw[last];
      let prev = raw[first];
      for (let i = first + 1; i <= last; i++) {
        if (Number.isNaN(raw[i])) raw[i] = prev;
        else prev = raw[i];
      }
      // 1. Keep the slab at least as wide as every nearby facade, so the outer
      //    edge tucks under walls instead of leaving a sunken strip beside them.
      const minW = new Float64Array(n);
      for (let i = 0; i < n; i++) {
        let m = Infinity;
        for (let k = Math.max(0, i - 2); k <= Math.min(n - 1, i + 2); k++) {
          if (raw[k] < m) m = raw[k];
        }
        minW[i] = m;
      }
      // 2. Smooth the outer edge a little, then clamp to a sane city sidewalk.
      for (let i = 0; i < n; i++) {
        let sum = 0;
        let cnt = 0;
        for (let k = Math.max(0, i - 2); k <= Math.min(n - 1, i + 2); k++) {
          sum += minW[k];
          cnt++;
        }
        out[i] = clampNum(sum / cnt, MIN_SIDEWALK, MAX_SIDEWALK);
      }
    }
    return sides;
  });
}

function widthAt(tables: WidthTable, cid: number, side: 1 | -1, s: number): number {
  const arr = tables[cid][side > 0 ? 1 : 0];
  const f = clampNum(s / SAMPLE_STEP, 0, arr.length - 1);
  const i = Math.floor(f);
  const j = Math.min(arr.length - 1, i + 1);
  const t = f - i;
  return arr[i] + (arr[j] - arr[i]) * t;
}

/* --------------------------- Intersection cut-outs ------------------------ */

interface Cut {
  s0: number;
  s1: number;
}

/* ------------------------------ Road clipping ----------------------------- */

/** One corridor segment: a rotated rectangle covering its roadway. */
export interface RoadBox {
  cid: number;
  x: number;
  z: number;
  tx: number;
  tz: number;
  rx: number;
  rz: number;
  half: number;
  /** Extent behind the start point and beyond the end point (half at bends, 0 at corridor ends). */
  ext0: number;
  ext1: number;
  len: number;
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

export interface RoadClipIndex {
  boxes: RoadBox[];
  grid: Map<number, number[]>;
}

const CLIP_CELL = 64;

/** Buckets every corridor segment's roadway box into a coarse grid. */
export function buildRoadClipIndex(road: RoadNetwork): RoadClipIndex {
  const boxes: RoadBox[] = [];
  const grid = new Map<number, number[]>();
  for (const c of road.corridors) {
    const half = c.width * 0.5;
    const n = c.pts.length;
    const seg: Array<{ x: number; z: number; tx: number; tz: number; len: number }> = [];
    for (let i = 0; i + 1 < n; i++) {
      const a = c.pts[i];
      const b = c.pts[i + 1];
      const dx = b.x - a.x;
      const dz = b.z - a.z;
      const len = Math.hypot(dx, dz);
      if (len < 0.05) continue;
      seg.push({ x: a.x, z: a.z, tx: dx / len, tz: dz / len, len });
    }
    // Bends are mitered: each side reaches half * tan(turn / 2) toward the
    // joint, so the rectangles meet on the outer corner without reaching far
    // into the sidewalk beside a gentle curve. Corridor ends stay square, so
    // a T-junction never cuts the sidewalk opposite the street that stops.
    const jointExt = (p: { tx: number; tz: number }, q: { tx: number; tz: number }): number => {
      const dot = Math.max(-1, Math.min(1, p.tx * q.tx + p.tz * q.tz));
      return Math.min(2 * half, half * Math.tan(0.5 * Math.acos(dot))) + 0.05;
    };
    for (let i = 0; i < seg.length; i++) {
      const a = seg[i];
      const tx = a.tx;
      const tz = a.tz;
      const len = a.len;
      const ext0 = i === 0 ? 0 : jointExt(seg[i - 1], a);
      const ext1 = i === seg.length - 1 ? 0 : jointExt(a, seg[i + 1]);
      const rx = -tz;
      const rz = tx;
      const x0 = a.x - tx * ext0;
      const z0 = a.z - tz * ext0;
      const x1 = a.x + tx * (len + ext1);
      const z1 = a.z + tz * (len + ext1);
      const box: RoadBox = {
        cid: c.id,
        x: a.x,
        z: a.z,
        tx,
        tz,
        rx,
        rz,
        half,
        ext0,
        ext1,
        len,
        minX: Math.min(x0, x1) - half * Math.abs(rx),
        maxX: Math.max(x0, x1) + half * Math.abs(rx),
        minZ: Math.min(z0, z1) - half * Math.abs(rz),
        maxZ: Math.max(z0, z1) + half * Math.abs(rz),
      };
      const id = boxes.push(box) - 1;
      for (let gx = Math.floor(box.minX / CLIP_CELL); gx <= Math.floor(box.maxX / CLIP_CELL); gx++) {
        for (let gz = Math.floor(box.minZ / CLIP_CELL); gz <= Math.floor(box.maxZ / CLIP_CELL); gz++) {
          const key = (gx + 128) * 512 + (gz + 128);
          const list = grid.get(key);
          if (list) list.push(id);
          else grid.set(key, [id]);
        }
      }
    }
  }
  return { boxes, grid };
}

/** How far (x, z) lies inside any roadway box grown by `pad` (positive = blocked, ≤ 0 = clear). */
export function roadBlockDepth(index: RoadClipIndex, x: number, z: number, pad: number): number {
  let deepest = 0;
  const gx = Math.floor(x / CLIP_CELL);
  const gz = Math.floor(z / CLIP_CELL);
  for (let ix = gx - 1; ix <= gx + 1; ix++) {
    for (let iz = gz - 1; iz <= gz + 1; iz++) {
      const list = index.grid.get((ix + 128) * 512 + (iz + 128));
      if (!list) continue;
      for (const bi of list) {
        const b = index.boxes[bi];
        const dx = x - b.x;
        const dz = z - b.z;
        const pe = b.rx * dx + b.rz * dz;
        const al = b.tx * dx + b.tz * dz;
        const d = Math.min(b.half + pad - Math.abs(pe), al + b.ext0 + pad, b.len + b.ext1 - al + pad);
        if (d > deepest) deepest = d;
      }
    }
  }
  return deepest;
}

/**
 * Returns the nearest point to (x, z) that stands at least `pad` metres clear
 * of every roadway box, searching up to `maxRadius` metres around it. Signal
 * poles use this so a parallel carriageway (Park Avenue) or a skewed crossing
 * can never leave a pole standing on the asphalt. A point that is already
 * clear is returned unchanged.
 */
export function settleOffRoads(index: RoadClipIndex, x: number, z: number, pad: number, maxRadius: number): { x: number; z: number } {
  if (roadBlockDepth(index, x, z, pad) <= 0) return { x, z };
  const step = 0.35;
  const n = Math.ceil(maxRadius / step);
  let bx = x;
  let bz = z;
  let best = maxRadius * maxRadius;
  for (let ix = -n; ix <= n; ix++) {
    for (let iz = -n; iz <= n; iz++) {
      const d2 = (ix * ix + iz * iz) * step * step;
      if (d2 >= best) continue;
      const cx = x + ix * step;
      const cz = z + iz * step;
      if (roadBlockDepth(index, cx, cz, pad) > 0) continue;
      best = d2;
      bx = cx;
      bz = cz;
    }
  }
  return best < maxRadius * maxRadius ? { x: bx, z: bz } : { x, z };
}

/** Keeps the half `nx*(x-cx) + nz*(z-cz) >= d` of a convex polygon [x,z,...]. */
function clipPoly(poly: number[], nx: number, nz: number, cx: number, cz: number, d: number): number[] {
  const out: number[] = [];
  const count = poly.length >> 1;
  let ax = poly[(count - 1) * 2];
  let az = poly[(count - 1) * 2 + 1];
  let da = nx * (ax - cx) + nz * (az - cz) - d;
  for (let i = 0; i < count; i++) {
    const bx = poly[i * 2];
    const bz = poly[i * 2 + 1];
    const db = nx * (bx - cx) + nz * (bz - cz) - d;
    if (da >= 0) out.push(ax, az);
    if ((da >= 0) !== (db >= 0)) {
      const t = da / (da - db);
      out.push(ax + (bx - ax) * t, az + (bz - az) * t);
    }
    ax = bx;
    az = bz;
    da = db;
  }
  return out;
}

function polyArea2(poly: number[]): number {
  let a = 0;
  const n = poly.length >> 1;
  for (let i = 0, j = n - 1; i < n; j = i++) {
    a += poly[j * 2] * poly[i * 2 + 1] - poly[i * 2] * poly[j * 2 + 1];
  }
  return Math.abs(a);
}

/** Keeps the convex pieces of a polygon that lie outside one roadway box. */
function clipBoxOut(quad: number[], b: RoadBox): number[][] {
  const out: number[][] = [];
  const before = clipPoly(quad, -b.tx, -b.tz, b.x, b.z, b.ext0);
  if (polyArea2(before) > 0.002) out.push(before);
  const rest = clipPoly(quad, b.tx, b.tz, b.x, b.z, -b.ext0);
  if (rest.length < 6) return out;
  const after = clipPoly(rest, b.tx, b.tz, b.x, b.z, b.len + b.ext1);
  if (polyArea2(after) > 0.002) out.push(after);
  const mid = clipPoly(rest, -b.tx, -b.tz, b.x, b.z, -(b.len + b.ext1));
  if (mid.length < 6) return out;
  const plus = clipPoly(mid, b.rx, b.rz, b.x, b.z, b.half);
  if (polyArea2(plus) > 0.002) out.push(plus);
  const minus = clipPoly(mid, -b.rx, -b.rz, b.x, b.z, b.half);
  if (polyArea2(minus) > 0.002) out.push(minus);
  return out;
}

/**
 * Cuts every other corridor's roadway out of a convex ground polygon. A
 * corridor that stops at a junction only removes the half on its own side, so
 * sidewalks opposite a T-junction stay continuous; pieces stay convex and end
 * exactly on the crossing curb lines, closing corners at any skew.
 */
function clipByRoads(quad: number[], index: RoadClipIndex, cid: number): number[][] {
  let qMinX = Infinity;
  let qMaxX = -Infinity;
  let qMinZ = Infinity;
  let qMaxZ = -Infinity;
  for (let i = 0; i < quad.length; i += 2) {
    if (quad[i] < qMinX) qMinX = quad[i];
    if (quad[i] > qMaxX) qMaxX = quad[i];
    if (quad[i + 1] < qMinZ) qMinZ = quad[i + 1];
    if (quad[i + 1] > qMaxZ) qMaxZ = quad[i + 1];
  }
  let pieces: number[][] = [quad];
  const gx0 = Math.floor((qMinX - 0.05) / CLIP_CELL);
  const gx1 = Math.floor((qMaxX + 0.05) / CLIP_CELL);
  const gz0 = Math.floor((qMinZ - 0.05) / CLIP_CELL);
  const gz1 = Math.floor((qMaxZ + 0.05) / CLIP_CELL);
  for (let gx = gx0; gx <= gx1 && pieces.length > 0; gx++) {
    for (let gz = gz0; gz <= gz1 && pieces.length > 0; gz++) {
      const list = index.grid.get((gx + 128) * 512 + (gz + 128));
      if (!list) continue;
      for (let k = 0; k < list.length && pieces.length > 0; k++) {
        const b = index.boxes[list[k]];
        if (b.cid === cid) continue;
        if (b.maxX <= qMinX || b.minX >= qMaxX || b.maxZ <= qMinZ || b.minZ >= qMaxZ) continue;
        const next: number[][] = [];
        for (const piece of pieces) {
          let minA = Infinity;
          let maxA = -Infinity;
          let minP = Infinity;
          let maxP = -Infinity;
          for (let i = 0; i < piece.length; i += 2) {
            const dx = piece[i] - b.x;
            const dz = piece[i + 1] - b.z;
            const al = b.tx * dx + b.tz * dz;
            const pe = b.rx * dx + b.rz * dz;
            if (al < minA) minA = al;
            if (al > maxA) maxA = al;
            if (pe < minP) minP = pe;
            if (pe > maxP) maxP = pe;
          }
          if (maxP <= -b.half || minP >= b.half || maxA <= -b.ext0 || minA >= b.len + b.ext1) {
            next.push(piece);
          } else {
            for (const cut of clipBoxOut(piece, b)) next.push(cut);
          }
        }
        pieces = next;
      }
    }
  }
  return pieces;
}

/** Subtracts [lo, hi] from a list of kept parameter intervals. */
function removeInterval(list: Array<[number, number]>, lo: number, hi: number): Array<[number, number]> {
  if (hi <= lo) return list;
  const out: Array<[number, number]> = [];
  for (const [a, b] of list) {
    if (hi <= a || lo >= b) {
      out.push([a, b]);
      continue;
    }
    if (lo > a) out.push([a, lo]);
    if (hi < b) out.push([hi, b]);
  }
  return out;
}

/** Parameter span where v0 + t*dv lies in [lo, hi], clipped to [0, 1]. */
function linearSpan(v0: number, dv: number, lo: number, hi: number): [number, number] | null {
  if (Math.abs(dv) < 1e-9) return v0 >= lo && v0 <= hi ? [0, 1] : null;
  let t0 = (lo - v0) / dv;
  let t1 = (hi - v0) / dv;
  if (t0 > t1) {
    const sw = t0;
    t0 = t1;
    t1 = sw;
  }
  t0 = Math.max(0, t0);
  t1 = Math.min(1, t1);
  return t1 > t0 ? [t0, t1] : null;
}

/** Keeps the spans of segment a->b (t in [0,1]) that lie outside every roadway. */
function clipLineByRoads(ax: number, az: number, bx: number, bz: number, index: RoadClipIndex, cid: number): Array<[number, number]> {
  let spans: Array<[number, number]> = [[0, 1]];
  const vx = bx - ax;
  const vz = bz - az;
  const minX = Math.min(ax, bx);
  const maxX = Math.max(ax, bx);
  const minZ = Math.min(az, bz);
  const maxZ = Math.max(az, bz);
  for (let gx = Math.floor((minX - 0.05) / CLIP_CELL); gx <= Math.floor((maxX + 0.05) / CLIP_CELL) && spans.length > 0; gx++) {
    for (let gz = Math.floor((minZ - 0.05) / CLIP_CELL); gz <= Math.floor((maxZ + 0.05) / CLIP_CELL) && spans.length > 0; gz++) {
      const list = index.grid.get((gx + 128) * 512 + (gz + 128));
      if (!list) continue;
      for (let k = 0; k < list.length && spans.length > 0; k++) {
        const b = index.boxes[list[k]];
        if (b.cid === cid) continue;
        if (b.maxX <= minX || b.minX >= maxX || b.maxZ <= minZ || b.minZ >= maxZ) continue;
        const a0x = ax - b.x;
        const a0z = az - b.z;
        const spanAlong = linearSpan(b.tx * a0x + b.tz * a0z, b.tx * vx + b.tz * vz, -b.ext0, b.len + b.ext1);
        if (!spanAlong) continue;
        const spanPerp = linearSpan(b.rx * a0x + b.rz * a0z, b.rx * vx + b.rz * vz, -b.half, b.half);
        if (!spanPerp) continue;
        const lo = Math.max(spanAlong[0], spanPerp[0]);
        const hi = Math.min(spanAlong[1], spanPerp[1]);
        if (hi > lo) spans = removeInterval(spans, lo, hi);
      }
    }
  }
  return spans;
}

function openIntervals(cuts: Cut[], len: number, minLen = 1.0): Array<[number, number]> {
  const sorted = cuts
    .map((c) => ({ s0: Math.max(0, c.s0), s1: Math.min(len, c.s1) }))
    .filter((c) => c.s1 > c.s0)
    .sort((a, b) => a.s0 - b.s0);
  const out: Array<[number, number]> = [];
  let cur = 0;
  for (const c of sorted) {
    if (c.s0 - cur >= minLen) out.push([cur, c.s0]);
    cur = Math.max(cur, c.s1);
  }
  if (len - cur >= minLen) out.push([cur, len]);
  return out;
}

/* ------------------------------ Centre stations --------------------------- */

interface CentreStation {
  s: number;
  x: number;
  z: number;
  tx: number;
  tz: number;
}

/** Centre-line stations from s0 to s1, with a mitred tangent at each bend. */
function centreStations(road: RoadNetwork, cid: number, s0: number, s1: number): CentreStation[] {
  const c = road.corridors[cid];
  const out: CentreStation[] = [];
  const first = road.sample(cid, s0);
  out.push({ s: s0, x: first.x, z: first.z, tx: first.tx, tz: first.tz });
  for (let i = 1; i + 1 < c.pts.length; i++) {
    const cs = c.cum[i];
    if (cs <= s0 + 0.08 || cs >= s1 - 0.08) continue;
    const a = c.pts[i - 1];
    const b = c.pts[i];
    const d = c.pts[i + 1];
    const l1 = Math.hypot(b.x - a.x, b.z - a.z) || 1;
    const l2 = Math.hypot(d.x - b.x, d.z - b.z) || 1;
    let tx = (b.x - a.x) / l1 + (d.x - b.x) / l2;
    let tz = (b.z - a.z) / l1 + (d.z - b.z) / l2;
    const tl = Math.hypot(tx, tz) || 1;
    tx /= tl;
    tz /= tl;
    out.push({ s: cs, x: b.x, z: b.z, tx, tz });
  }
  const last = road.sample(cid, s1);
  out.push({ s: s1, x: last.x, z: last.z, tx: last.tx, tz: last.tz });
  return out;
}

/* ------------------------------ Sidewalk ribbon --------------------------- */

interface Station {
  s: number;
  tx: number;
  tz: number;
  nx: number;
  nz: number;
  w: number;
  /** Road edge (curb foot). */
  ex: number;
  ez: number;
  /** Curb stone inner edge. */
  kx: number;
  kz: number;
  /** Outer slab edge at the building line. */
  ox: number;
  oz: number;
  /** Gutter inner edge. */
  gx: number;
  gz: number;
}

/** Stations along the whole corridor: ends, bends and every crossing node. */
function corridorStations(road: RoadNetwork, c: Corridor, side: 1 | -1, widths: WidthTable): Station[] {
  const ss: number[] = [0, c.len];
  for (const ref of road.nodesByCorridor[c.id]) ss.push(ref.s);
  for (let i = 1; i + 1 < c.pts.length; i++) ss.push(c.cum[i]);
  ss.sort((a, b) => a - b);
  const hw = c.width * 0.5;
  // Unit tangent of every polyline segment, used to mitre the stations at bends.
  const segT: Array<{ tx: number; tz: number }> = [];
  for (let i = 0; i + 1 < c.pts.length; i++) {
    const dx = c.pts[i + 1].x - c.pts[i].x;
    const dz = c.pts[i + 1].z - c.pts[i].z;
    const l = Math.hypot(dx, dz) || 1;
    segT.push({ tx: dx / l, tz: dz / l });
  }
  const out: Station[] = [];
  let last = -Infinity;
  for (const raw of ss) {
    const s = clampNum(raw, 0, c.len);
    if (s - last < 0.02) continue;
    last = s;
    const q = road.sample(c.id, s);
    let tx = q.tx;
    let tz = q.tz;
    let miter = 1;
    // A station on an interior bend sits where the two adjacent offset lines
    // cross. Neighbouring bands then share that exact mitre corner: the
    // outside of a bend has no wedge gap, and the inside never cuts into the
    // roadway. Very sharp turns are capped so the corner stays sane.
    for (let i = 1; i + 1 < c.pts.length; i++) {
      if (Math.abs(s - c.cum[i]) > 0.02) continue;
      const a = segT[i - 1];
      const b = segT[i];
      const dot = clampNum(a.tx * b.tx + a.tz * b.tz, -1, 1);
      if (dot > 0.9998) break;
      const bx = a.tx + b.tx;
      const bz = a.tz + b.tz;
      const bl = Math.hypot(bx, bz) || 1;
      tx = bx / bl;
      tz = bz / bl;
      miter = Math.min(2.5, Math.sqrt(2 / (1 + dot)));
      break;
    }
    const nx = -tz * side;
    const nz = tx * side;
    const w = widthAt(widths, c.id, side, s);
    out.push({
      s,
      tx,
      tz,
      nx,
      nz,
      w,
      ex: q.x + nx * hw * miter,
      ez: q.z + nz * hw * miter,
      kx: q.x + nx * (hw + CURB_STONE_WIDTH) * miter,
      kz: q.z + nz * (hw + CURB_STONE_WIDTH) * miter,
      ox: q.x + nx * (hw + w) * miter,
      oz: q.z + nz * (hw + w) * miter,
      gx: q.x + nx * (hw - GUTTER_WIDTH) * miter,
      gz: q.z + nz * (hw - GUTTER_WIDTH) * miter,
    });
  }
  return out;
}

/** Triangulates convex pieces lying flat at height y, with world-space UVs. */
function emitTopPieces(acc: GeoAcc, pieces: number[][], scale: number, y: number): void {
  for (const poly of pieces) {
    const n = poly.length >> 1;
    if (n < 3) continue;
    const ids: number[] = [];
    for (let i = 0; i < n; i++) {
      ids.push(acc.add(poly[i * 2], y, poly[i * 2 + 1], 0, 1, 0, poly[i * 2] / scale, poly[i * 2 + 1] / scale));
    }
    const p = acc.pos;
    const ax = p[ids[0] * 3];
    const az = p[ids[0] * 3 + 2];
    for (let i = 1; i + 1 < n; i++) {
      const b = ids[i];
      const c = ids[i + 1];
      const bx = p[b * 3];
      const bz = p[b * 3 + 2];
      const cx = p[c * 3];
      const cz = p[c * 3 + 2];
      const crossY = (bz - az) * (cx - ax) - (bx - ax) * (cz - az);
      if (crossY >= 0) acc.idx.push(ids[0], b, c);
      else acc.idx.push(ids[0], c, b);
    }
  }
}

/** Vertical granite face from a to b, facing (nx, nz), spanning the curb height. */
function addCurbFace(acc: GeoAcc, ax: number, az: number, bx: number, bz: number, nx: number, nz: number, u0: number, u1: number): void {
  const a = acc.add(ax, -CURB_HEIGHT, az, nx, 0, nz, u0, 0);
  const b = acc.add(ax, 0, az, nx, 0, nz, u0, 1);
  const c = acc.add(bx, 0, bz, nx, 0, nz, u1, 1);
  const d = acc.add(bx, -CURB_HEIGHT, bz, nx, 0, nz, u1, 0);
  acc.quadFacing(a, b, c, d, nx, 0, nz);
}

/**
 * One side of a corridor: concrete flags, granite curb stone and vertical
 * curb face, plus the gutter on the asphalt. Every quad is clipped against
 * the crossing roadways, so slabs stop exactly on the cross-street curb line
 * and the sidewalk wraps corners without gaps, overlap steps or notches at
 * skewed crossings and T-junctions.
 */
function addSidewalkBand(
  road: RoadNetwork,
  widths: WidthTable,
  c: Corridor,
  side: 1 | -1,
  concrete: GeoAcc,
  granite: GeoAcc,
  gutter: GeoAcc,
  index: RoadClipIndex,
): number {
  const stations = corridorStations(road, c, side, widths);
  if (stations.length < 2) return 0;
  for (let i = 0; i + 1 < stations.length; i++) {
    const p = stations[i];
    const q = stations[i + 1];
    // Concrete flags: curb stone back to the building line. Slabs and curb
    // stones are cut by every roadway, including their own, so an inner bend
    // or a corridor that doubles back never leaves a sliver on the asphalt.
    emitTopPieces(concrete, clipByRoads([p.kx, p.kz, p.ox, p.oz, q.ox, q.oz, q.kx, q.kz], index, -1), CONCRETE_TILE, 0);
    // Pale granite curb stone.
    emitTopPieces(granite, clipByRoads([p.ex, p.ez, p.kx, p.kz, q.kx, q.kz, q.ex, q.ez], index, -1), 2.0, 0);
    // Dark gutter on the asphalt beside the curb (kept on its own roadway).
    emitTopPieces(gutter, clipByRoads([p.gx, p.gz, p.ex, p.ez, q.ex, q.ez, q.gx, q.gz], index, c.id), 3.0, -CURB_HEIGHT + 0.008);

    // Vertical curb face looking at the roadway, interrupted where a cross
    // street opens into the junction.
    const fx = -p.nx;
    const fz = -p.nz;
    const segLen = Math.hypot(q.ex - p.ex, q.ez - p.ez);
    for (const [t0, t1] of clipLineByRoads(p.ex, p.ez, q.ex, q.ez, index, c.id)) {
      if ((t1 - t0) * segLen < 0.02) continue;
      const sa = p.s + (q.s - p.s) * t0;
      const sb = p.s + (q.s - p.s) * t1;
      addCurbFace(
        granite,
        p.ex + (q.ex - p.ex) * t0,
        p.ez + (q.ez - p.ez) * t0,
        p.ex + (q.ex - p.ex) * t1,
        p.ez + (q.ez - p.ez) * t1,
        fx,
        fz,
        sa / 1.6,
        sb / 1.6,
      );
    }

    // End caps close the slab only where a corridor really ends in open space.
    const cap = (st: Station, dir: 1 | -1): void => {
      const cx = st.tx * dir;
      const cz = st.tz * dir;
      for (const [t0, t1] of clipLineByRoads(st.ex, st.ez, st.ox, st.oz, index, c.id)) {
        if ((t1 - t0) * st.w < 0.03) continue;
        addCurbFace(
          granite,
          st.ex + (st.ox - st.ex) * t0,
          st.ez + (st.oz - st.ez) * t0,
          st.ex + (st.ox - st.ex) * t1,
          st.ez + (st.oz - st.ez) * t1,
          cx,
          cz,
          (t0 * st.w) / 1.6,
          (t1 * st.w) / 1.6,
        );
      }
    };
    if (i === 0) cap(p, -1);
    if (i === stations.length - 2) cap(q, 1);
  }
  return stations.length;
}

/* --------------------------------- Painting ------------------------------- */

function addPaintStrip(
  acc: GeoAcc,
  road: RoadNetwork,
  cid: number,
  lat: number,
  s0: number,
  s1: number,
  halfW: number,
  y: number,
): void {
  const st = centreStations(road, cid, s0, s1);
  let prevLx = 0;
  let prevLz = 0;
  let prevRx = 0;
  let prevRz = 0;
  let prevS = 0;
  let has = false;
  for (const q of st) {
    const rx = -q.tz;
    const rz = q.tx;
    const cx = q.x + rx * lat;
    const cz = q.z + rz * lat;
    const lx = cx - rx * halfW;
    const lz = cz - rz * halfW;
    const rxp = cx + rx * halfW;
    const rzp = cz + rz * halfW;
    if (has) {
      const a = acc.add(prevLx, y, prevLz, 0, 1, 0, 0, prevS - s0);
      const b = acc.add(prevRx, y, prevRz, 0, 1, 0, 1, prevS - s0);
      const c = acc.add(rxp, y, rzp, 0, 1, 0, 1, q.s - s0);
      const d = acc.add(lx, y, lz, 0, 1, 0, 0, q.s - s0);
      acc.quadFacing(a, b, c, d, 0, 1, 0);
    }
    prevLx = lx;
    prevLz = lz;
    prevRx = rxp;
    prevRz = rzp;
    prevS = q.s;
    has = true;
  }
}

function laneIntervals(road: RoadNetwork, cid: number): Array<[number, number]> {
  const cuts: Cut[] = road.nodesByCorridor[cid].map((ref) => {
    const n = road.nodes[ref.node];
    const halfOther = n.a === cid ? n.halfB : n.halfA;
    return { s0: ref.s - (halfOther + PAINT_CLEAR), s1: ref.s + (halfOther + PAINT_CLEAR) };
  });
  return openIntervals(cuts, road.corridors[cid].len, 2.0);
}

function paintCorridor(road: RoadNetwork, c: Corridor, white: GeoAcc, yellow: GeoAcc): void {
  const offsets = c.laneOffsets.slice().sort((a, b) => a - b);
  if (offsets.length === 0) return;
  const intervals = laneIntervals(road, c.id);
  if (intervals.length === 0) return;

  if (c.oneWay === 0) {
    // Double yellow centre line on two-way streets.
    for (const [a, b] of intervals) {
      addPaintStrip(yellow, road, c.id, YELLOW_OFF, a + 0.4, b - 0.4, YELLOW_W / 2, PAINT_Y);
      addPaintStrip(yellow, road, c.id, -YELLOW_OFF, a + 0.4, b - 0.4, YELLOW_W / 2, PAINT_Y);
    }
  }

  // White dashed separators between lanes of the same direction.
  const boundaries: number[] = [];
  for (let i = 0; i + 1 < offsets.length; i++) {
    const mid = (offsets[i] + offsets[i + 1]) / 2;
    boundaries.push(mid);
    if (c.oneWay === 0) boundaries.push(-mid);
  }
  for (const lat of boundaries) {
    for (const [a, b] of intervals) {
      let s = a + 1.5;
      while (s + DASH_LEN <= b - 0.5) {
        addPaintStrip(white, road, c.id, lat, s, s + DASH_LEN, LANE_LINE_W / 2, PAINT_Y);
        s += DASH_LEN + DASH_GAP;
      }
    }
  }
}

/* --------------------------------- Factory -------------------------------- */

export function createStreetscape(
  road: RoadNetwork,
  buildings: BuildingData[],
  textures: TextureLibrary,
  options: StreetscapeOptions = {},
): Streetscape {
  const group = new THREE.Group();
  group.name = 'NYC_Streetscape';

  const glowTexture = buildGlowTexture(options.lamps ?? []);
  const glowTexUniform = { value: glowTexture as THREE.Texture };
  const glowLevelUniform = { value: 0 };
  const glowBoundsUniform = {
    value: new THREE.Vector4(
      WORLD_EXTENT.minX - STREET_GLOW_PAD,
      WORLD_EXTENT.minZ - STREET_GLOW_PAD,
      1 / (WORLD_EXTENT.maxX - WORLD_EXTENT.minX + STREET_GLOW_PAD * 2),
      1 / (WORLD_EXTENT.maxZ - WORLD_EXTENT.minZ + STREET_GLOW_PAD * 2),
    ),
  };

  /** Lights the standard material with the warm street-lamp pools at night. */
  const applyStreetGlow = (mat: THREE.MeshStandardMaterial): void => {
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.tGlow = glowTexUniform;
      shader.uniforms.uGlow = glowLevelUniform;
      shader.uniforms.uGlowBounds = glowBoundsUniform;
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vStreetGlowPos;')
        .replace(
          '#include <begin_vertex>',
          '#include <begin_vertex>\n  vStreetGlowPos = (modelMatrix * vec4(transformed, 1.0)).xyz;',
        );
      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <common>',
          '#include <common>\nuniform sampler2D tGlow;\nuniform float uGlow;\nuniform vec4 uGlowBounds;\nvarying vec3 vStreetGlowPos;',
        )
        .replace(
          '#include <opaque_fragment>',
          'vec2 streetGlowUv = clamp((vStreetGlowPos.xz - uGlowBounds.xy) * uGlowBounds.zw, 0.0, 1.0);\n' +
            '  vec3 streetLamp = texture2D(tGlow, streetGlowUv).rgb;\n' +
            '  outgoingLight += diffuseColor.rgb * (streetLamp * 2.05 + vec3(0.045, 0.062, 0.11)) * uGlow;\n' +
            '  #include <opaque_fragment>',
        );
    };
    mat.customProgramCacheKey = () => 'nyc-street-glow';
  };

  const inside = createBuildingProbe(buildings);
  const widths = measureWidths(road, inside);

  const concrete = new GeoAcc();
  const granite = new GeoAcc();
  const gutter = new GeoAcc();
  const white = new GeoAcc();
  const yellow = new GeoAcc();

  let sidewalks = 0;
  let minW = Infinity;
  let maxW = 0;
  const clipIndex = buildRoadClipIndex(road);
  for (const c of road.corridors) {
    for (const side of [-1, 1] as const) {
      // Park Ave carriageways: the side facing the planted mall has no sidewalk.
      // The malls are raised islands built in streetLife.ts instead.
      if (c.medianSide === side) continue;
      const n = addSidewalkBand(road, widths, c, side, concrete, granite, gutter, clipIndex);
      if (n > 0) {
        sidewalks += 1;
        for (let s = 0; s <= c.len; s += 4) {
          const w = widthAt(widths, c.id, side, s);
          if (w < minW) minW = w;
          if (w > maxW) maxW = w;
        }
      }
    }
    paintCorridor(road, c, white, yellow);
  }

  /* ------------------------------- Materials ------------------------------ */

  const concreteMat = new THREE.MeshStandardMaterial({
    name: 'NYC_SidewalkConcrete',
    map: textures.paver.map,
    normalMap: textures.paver.normalMap,
    roughnessMap: textures.paver.roughnessMap,
    aoMap: textures.paver.aoMap,
    aoMapIntensity: 0.6,
    normalScale: new THREE.Vector2(0.75, 0.75),
    roughness: 1.0,
    metalness: 0.0,
    envMapIntensity: 0.55,
    dithering: true,
  });
  const graniteDry = new THREE.Color('#9fa09b');
  const graniteWet = new THREE.Color('#6e7072');
  const graniteMat = new THREE.MeshStandardMaterial({
    name: 'NYC_Curbs',
    color: graniteDry.clone(),
    roughness: 0.82,
    metalness: 0.04,
    side: THREE.DoubleSide,
    envMapIntensity: 0.6,
    dithering: true,
  });
  const gutterDry = new THREE.Color('#2b2c2e');
  const gutterWet = new THREE.Color('#1a1b1d');
  const gutterMat = new THREE.MeshStandardMaterial({
    name: 'NYC_Gutters',
    color: gutterDry.clone(),
    roughness: 0.5,
    metalness: 0.0,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
    side: THREE.DoubleSide,
    dithering: true,
  });
  const whiteMat = new THREE.MeshStandardMaterial({
    name: 'NYC_LaneLines',
    color: new THREE.Color('#d8d5c7'),
    roughness: 0.62,
    metalness: 0.0,
    polygonOffset: true,
    polygonOffsetFactor: -3,
    polygonOffsetUnits: -3,
    side: THREE.DoubleSide,
    dithering: true,
  });
  const yellowMat = new THREE.MeshStandardMaterial({
    name: 'NYC_CenterLines',
    color: new THREE.Color('#cf9d1e'),
    roughness: 0.62,
    metalness: 0.0,
    polygonOffset: true,
    polygonOffsetFactor: -3,
    polygonOffsetUnits: -3,
    side: THREE.DoubleSide,
    dithering: true,
  });

  for (const mat of [concreteMat, graniteMat, gutterMat, whiteMat, yellowMat]) applyStreetGlow(mat);
  const materials: THREE.Material[] = [concreteMat, graniteMat, gutterMat, whiteMat, yellowMat];
  const geometries: THREE.BufferGeometry[] = [];
  const addMesh = (acc: GeoAcc, mat: THREE.Material, name: string, receiveShadow: boolean): void => {
    const geo = acc.geometry();
    if (!geo) return;
    geometries.push(geo);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.name = name;
    mesh.castShadow = false;
    mesh.receiveShadow = receiveShadow;
    mesh.matrixAutoUpdate = false;
    mesh.updateMatrix();
    group.add(mesh);
  };
  addMesh(concrete, concreteMat, 'NYC_SidewalkTops', true);
  addMesh(granite, graniteMat, 'NYC_Curbs', true);
  addMesh(gutter, gutterMat, 'NYC_Gutters', false);
  addMesh(white, whiteMat, 'NYC_LaneLines', false);
  addMesh(yellow, yellowMat, 'NYC_CenterLines', false);

  const stats: StreetscapeStats = {
    sidewalks,
    sidewalkWidthMin: Number((Number.isFinite(minW) ? minW : 0).toFixed(2)),
    sidewalkWidthMax: Number(maxW.toFixed(2)),
    sidewalkTriangles: concrete.triangles,
    curbTriangles: granite.triangles + gutter.triangles,
    paintTriangles: white.triangles + yellow.triangles,
  };

  return {
    group,
    glowTexture,
    stats,
    setAtmosphere(state: AtmosphereState): void {
      const wet = clampNum(Number.isFinite(state.wetness) ? state.wetness : 0, 0, 1);
      // Wet concrete darkens and takes a soft sheen; dry flags stay pale.
      concreteMat.color.setScalar(0.86 - 0.28 * wet);
      concreteMat.roughness = 1.0 - 0.36 * wet;
      graniteMat.color.copy(graniteDry).lerp(graniteWet, wet);
      graniteMat.roughness = 0.82 - 0.48 * wet;
      gutterMat.color.copy(gutterDry).lerp(gutterWet, wet);
      gutterMat.roughness = 0.56 - 0.26 * wet;
      whiteMat.roughness = 0.66 - 0.3 * wet;
      yellowMat.roughness = 0.66 - 0.3 * wet;
      // Street lamps come on with the city windows (dusk through dawn).
      glowLevelUniform.value = clampNum((state.windowGlow - 0.3) / 0.55, 0, 1);
    },
    dispose(): void {
      for (const g of geometries) g.dispose();
      for (const m of materials) m.dispose();
      glowTexture.dispose();
    },
  };
}
