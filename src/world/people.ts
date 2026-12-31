import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { LANDMARKS, latLonToWorld } from '../config';
import { classifyBuilding, type BuildingPurpose } from './classify';
import type { DoorAnchor } from './doors';
import {
  GROUP_A,
  GROUP_B,
  isHeroCorridor,
  mulberry32,
  SIGNAL_CYCLE,
  type PedEdge,
  type RoadNetwork,
  type SidewalkSnap,
} from './roads';
import type { BuildingData, ParkData } from './types';
import { buildRoadClipIndex, CURB_HEIGHT, roadBlockDepth } from './streetscape';

/**
 * Persistent residents of Midtown.
 *
 * Every person is a simulated New Yorker with three real addresses: a home, a
 * workplace and a favourite shop (malls are strongly preferred). They move
 * through a daily loop home -> work -> shop -> home. Each leg is an A* route on
 * the real sidewalk graph from roads.ts: they leave the home doorway, walk the
 * sidewalk, stop at the curb when the walk light is red, cross on green when
 * there is enough time left, enter the shop door and stay inside for a while.
 * On the way home from a shop they carry a shopping bag.
 *
 * Nobody is streamed around the player and nobody is recycled: the whole
 * population lives in the world for the whole session. A resident who is
 * inside a building is simply not drawn until the door opens again.
 */

export interface PeopleOptions {
  count?: number;
  seed?: number;
  focusX?: number;
  focusZ?: number;
  /** World hour at the moment the session starts; at night most residents begin at home. */
  startHour?: number;
}

export interface PeopleState {
  focusX: number;
  focusZ: number;
  precip: number;
  /** World hour (0-24), used for how long residents stay home. */
  hour?: number;
  /** World rectangle of the interior the player is in; pedestrians inside it are hidden. */
  hide?: { x: number; z: number; nx: number; nz: number; halfWidth: number; depth: number };
  /**
   * Optional draw radius in metres around the focus (eye-level walking uses
   * this): residents beyond it keep walking in the simulation but are not
   * drawn until the player comes closer. 0 or undefined draws everyone.
   */
  cullRadius?: number;
}

export interface PeopleDebug {
  residents: number;
  idlers: number;
  homeBuildings: number;
  workBuildings: number;
  shopBuildings: number;
  mallShoppers: number;
  walking: number;
  waiting: number;
  outside: number;
  umbrellas: number;
  sample: Array<{ state: string; target: string; x: number; z: number; home: string; work: string; shop: string }>;
}

export interface PeopleSystem {
  group: THREE.Group;
  stats: {
    people: number;
    umbrellas: number;
    routes: number;
    batches: number;
    instances: number;
    homes: number;
    shops: number;
    malls: number;
    idlers: number;
    plazaZones: number;
  };
  update(dt: number, elapsed: number, state: PeopleState): void;
  /** Residents on the street within `radius` of a world point. */
  countNear(x: number, z: number, radius: number): number;
  debug(): PeopleDebug;
  dispose(): void;
}

type Place = 'home' | 'work' | 'shop';

interface Dest {
  b: number;
  name: string;
  purpose: BuildingPurpose;
  /** Standing spot just outside the door. */
  wx: number;
  wz: number;
  yaw: number;
  snap: SidewalkSnap;
}

interface Trip {
  n: number;
  x: Float32Array;
  z: Float32Array;
  len: Float32Array;
  /** Per point: signal node when the edge ending at this point crosses a roadway, else -1. */
  crossNode: Int16Array;
  /** Per point: corridor whose traffic must be stopped while crossing, else -1. */
  crossCor: Int16Array;
}

interface Resident {
  id: number;
  home: Dest;
  work: Dest | null;
  shop: Dest;
  hasWork: boolean;
  at: Place | 'walk';
  target: Place;
  timer: number;
  hasBag: boolean;
  hasUmbrella: boolean;
  umbScale: number;
  bagColor: THREE.Color;
  vis: number;
  drawn: boolean;
  trip: Trip | null;
  seg: number;
  segDist: number;
  speed: number;
  phase: number;
  blend: number;
  height: number;
  build: number;
  nightOwl: boolean;
  rand: number;
  x: number;
  z: number;
  /** Ground height under the feet: 0 on sidewalks, stepping down in crossings. */
  y: number;
  yaw: number;
  moving: boolean;
}

/** A visitor who stays in one plaza, mall or the Times Square bowtie. */
interface Idler {
  zone: number;
  x: number;
  z: number;
  tx: number;
  tz: number;
  moving: boolean;
  timer: number;
  speed: number;
  yaw: number;
  /** Heading the visitor turns to while standing still. */
  lookYaw: number;
  phase: number;
  blend: number;
  height: number;
  build: number;
  vis: number;
  drawn: boolean;
  hasUmbrella: boolean;
  umbScale: number;
  hasBag: boolean;
  rand: number;
}

/** An open pedestrian area: a plaza, park, mall or the bowtie between two avenues. */
interface PedZone {
  ring: number[];
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  area: number;
  density: number;
}
const HEART = { minX: -260, maxX: 780, minZ: -520, maxZ: 1000 };

const HOTSPOTS: ReadonlyArray<readonly [number, number]> = [
  latLonToWorld(LANDMARKS.timesSquare.lat, LANDMARKS.timesSquare.lon),
  latLonToWorld(LANDMARKS.bryantPark.lat, LANDMARKS.bryantPark.lon),
  latLonToWorld(LANDMARKS.grandCentral.lat, LANDMARKS.grandCentral.lon),
  latLonToWorld(LANDMARKS.publicLibrary.lat, LANDMARKS.publicLibrary.lon),
  latLonToWorld(LANDMARKS.empireState.lat, LANDMARKS.empireState.lon),
  latLonToWorld(LANDMARKS.rockefeller.lat, LANDMARKS.rockefeller.lon),
  latLonToWorld(LANDMARKS.stPatricks.lat, LANDMARKS.stPatricks.lon),
  latLonToWorld(40.7497, -73.9881), // Herald Square
  latLonToWorld(40.7681, -73.9819), // Columbus Circle
  latLonToWorld(40.7411, -73.9897), // Flatiron
  latLonToWorld(LANDMARKS.oneTimesSquare.lat, LANDMARKS.oneTimesSquare.lon),
  latLonToWorld(LANDMARKS.oneVanderbilt.lat, LANDMARKS.oneVanderbilt.lon),
  latLonToWorld(40.7506, -73.9935), // Penn Station
  latLonToWorld(40.7573, -73.99), // Port Authority
  latLonToWorld(40.7489, -73.968), // United Nations
  latLonToWorld(40.7725, -73.9835), // Lincoln Center
];

const HOME_WEIGHT: Partial<Record<BuildingPurpose, number>> = {
  residential: 3.6,
  hotel: 2.4,
  office: 1.25,
  retail: 0.9,
  hospital: 0.6,
  school: 0.5,
  station: 0.5,
  mall: 0.2,
  museum: 0.3,
};

const WORK_WEIGHT: Partial<Record<BuildingPurpose, number>> = {
  office: 3.4,
  hotel: 2.6,
  bank: 2.4,
  retail: 2.4,
  dining: 2.2,
  hospital: 2.2,
  school: 2.2,
  station: 2.2,
  museum: 1.8,
  government: 1.8,
  mall: 2.0,
  theatre: 1.6,
  post: 1.4,
  library: 1.0,
  church: 0.8,
  residential: 0.15,
};

const SHOP_WEIGHT: Partial<Record<BuildingPurpose, number>> = {
  mall: 16,
  retail: 6.5,
  dining: 5.5,
  hotel: 1.7,
  museum: 1.5,
  bank: 1.3,
  theatre: 1.1,
  office: 1.0,
  station: 0.9,
  post: 0.7,
  library: 0.7,
  government: 0.5,
  school: 0.35,
  hospital: 0.35,
  church: 0.35,
  residential: 0.12,
};

const GRID = 128;
const MAX_HOME_SNAP = 28;
/** New Yorkers cross the roadway briskly: walking speed multiplier on crosswalks. */
const CROSS_HURRY = 1.3;

function clamp(v: number, lo: number, hi: number): number {
  return Math.min(hi, Math.max(lo, v));
}

/** Small per-resident deterministic generator so behaviour never depends on frame timing. */
function nextRand(r: { rand: number }): number {
  r.rand = (Math.imul(r.rand, 1664525) + 1013904223) >>> 0;
  return r.rand / 4294967296;
}

/** Distance from (x, z) to a corridor polyline. */
function distToCorridor(pts: ReadonlyArray<{ x: number; z: number }>, x: number, z: number): number {
  let best = Infinity;
  for (let i = 0; i + 1 < pts.length; i += 1) {
    const a = pts[i];
    const b = pts[i + 1];
    const dx = b.x - a.x;
    const dz = b.z - a.z;
    const l2 = dx * dx + dz * dz || 1;
    const t = clamp(((x - a.x) * dx + (z - a.z) * dz) / l2, 0, 1);
    const ex = a.x + dx * t - x;
    const ez = a.z + dz * t - z;
    const d = ex * ex + ez * ez;
    if (d < best) best = d;
  }
  return Math.sqrt(best);
}

/**
 * Ring of the open wedge between two diverging avenues (7th Avenue and
 * Broadway below their crossing). Each avenue contributes the road edge that
 * faces the other, and both edges are stitched into one closed polygon.
 */
function wedgeRing(roads: RoadNetwork, keyA: string, keyB: string, zMin: number, zMax: number): number[] | null {
  const longest = (key: string): RoadNetwork['corridors'][number] | null => {
    let best: RoadNetwork['corridors'][number] | null = null;
    for (const c of roads.corridors) {
      if (c.key === key && (!best || c.len > best.len)) best = c;
    }
    return best;
  };
  const A = longest(keyA);
  const B = longest(keyB);
  if (!A || !B) return null;
  const edge = (c: RoadNetwork['corridors'][number], other: RoadNetwork['corridors'][number]): number[] => {
    const out: number[] = [];
    const hw = c.width * 0.5;
    for (let s = 1; s < c.len; s += 4) {
      let i = 0;
      while (i + 2 < c.cum.length && c.cum[i + 1] < s) i += 1;
      const p = c.pts[i];
      const q = c.pts[i + 1];
      const seg = c.cum[i + 1] - c.cum[i] || 1;
      const t = clamp((s - c.cum[i]) / seg, 0, 1);
      const x = p.x + (q.x - p.x) * t;
      const z = p.z + (q.z - p.z) * t;
      if (z < zMin || z > zMax) continue;
      const nx = -(q.z - p.z) / seg;
      const nz = (q.x - p.x) / seg;
      const x1 = x + nx * hw;
      const z1 = z + nz * hw;
      const x2 = x - nx * hw;
      const z2 = z - nz * hw;
      if (distToCorridor(other.pts, x1, z1) <= distToCorridor(other.pts, x2, z2)) out.push(x1, z1);
      else out.push(x2, z2);
    }
    return out;
  };
  const a = edge(A, B);
  const b = edge(B, A);
  if (a.length < 8 || b.length < 8) return null;
  // Walk B's edge backwards so the polygon closes cleanly.
  const ring = a.slice();
  for (let i = b.length - 2; i >= 0; i -= 2) ring.push(b[i], b[i + 1]);
  return ring;
}

function mergeParts(parts: THREE.BufferGeometry[], label: string): THREE.BufferGeometry {
  const merged = mergeGeometries(parts, false);
  if (!merged) throw new Error(`people: failed to merge geometry for ${label}`);
  for (const p of parts) p.dispose();
  merged.computeBoundingSphere();
  return merged;
}

/**
 * Body parts are authored in metres with the feet at y = 0 and facing +Z.
 * Limbs hang down from a pivot at their top so they can swing. Segment counts
 * are kept low because every resident in the city is drawn in the same batches.
 */
function makeGeometries(): {
  torso: THREE.BufferGeometry;
  head: THREE.BufferGeometry;
  hair: THREE.BufferGeometry;
  leg: THREE.BufferGeometry;
  arm: THREE.BufferGeometry;
  umbrella: THREE.BufferGeometry;
  bag: THREE.BufferGeometry;
} {
  // Open-ended sleeves and jackets: the caps are never seen at street level,
  // and every triangle saved here is drawn 11,500 times in both render passes.
  const hips = new THREE.CylinderGeometry(0.185, 0.165, 0.34, 5, 1, true);
  hips.scale(1.18, 1, 0.72);
  hips.translate(0, 0.95, 0);
  const chest = new THREE.CylinderGeometry(0.215, 0.185, 0.42, 5, 1, true);
  chest.scale(1.16, 1, 0.7);
  chest.translate(0, 1.3, 0);
  const shoulders = new THREE.CylinderGeometry(0.1, 0.16, 0.14, 5, 1, true);
  shoulders.scale(2.3, 1, 0.7);
  shoulders.translate(0, 1.5, 0);
  const torso = mergeParts([hips, chest, shoulders], 'torso');

  const neck = new THREE.CylinderGeometry(0.055, 0.065, 0.1, 4, 1, true);
  neck.translate(0, 1.58, 0.01);
  const skull = new THREE.SphereGeometry(0.115, 6, 3);
  skull.scale(0.94, 1.12, 1.0);
  skull.translate(0, 1.7, 0.01);
  const head = mergeParts([neck, skull], 'head');

  const crown = new THREE.SphereGeometry(0.122, 6, 2, 0, Math.PI * 2, 0, Math.PI * 0.62);
  crown.scale(0.97, 1.16, 1.02);
  crown.translate(0, 1.71, 0.0);
  const back = new THREE.BoxGeometry(0.2, 0.2, 0.1);
  back.translate(0, 1.65, -0.075);
  const hair = mergeParts([crown, back], 'hair');

  // Legs and arms swing rigidly from the hip and shoulder, so one tapered
  // sleeve per limb matches the silhouette with half the triangles.
  const legSleeve = new THREE.CylinderGeometry(0.085, 0.055, 0.88, 4, 1, true);
  legSleeve.scale(1, 1, 1.1);
  legSleeve.translate(0, -0.44, 0);
  const shoe = new THREE.BoxGeometry(0.105, 0.075, 0.25);
  shoe.translate(0, -0.86, 0.055);
  const leg = mergeParts([legSleeve, shoe], 'leg');

  const armSleeve = new THREE.CylinderGeometry(0.058, 0.042, 0.57, 4, 1, true);
  armSleeve.translate(0, -0.285, 0);
  const hand = new THREE.BoxGeometry(0.07, 0.09, 0.07);
  hand.translate(0, -0.6, 0);
  const arm = mergeParts([armSleeve, hand], 'arm');

  const canopy = new THREE.ConeGeometry(0.62, 0.2, 6, 1, true);
  canopy.translate(0, 0.02, 0);
  const shaft = new THREE.CylinderGeometry(0.012, 0.012, 0.66, 3, 1, true);
  shaft.translate(0, -0.4, 0);
  const umbrella = mergeParts([canopy, shaft], 'umbrella');

  // Shopping bag: authored hanging from a pivot at the top of the handles.
  const bagBody = new THREE.BoxGeometry(0.3, 0.34, 0.13);
  bagBody.translate(0, -0.27, 0);
  const bagHandle = new THREE.BoxGeometry(0.13, 0.11, 0.03);
  bagHandle.translate(0, -0.06, 0);
  const bag = mergeParts([bagBody, bagHandle], 'bag');

  return { torso, head, hair, leg, arm, umbrella, bag };
}

/* -------------------------------------------------------------------------- */
/* High-poly pedestrians                                                      */
/* -------------------------------------------------------------------------- */

/**
 * Nearby residents use these sculpted bodies instead of the cheap tubes. All
 * parts keep the same pivots as the cheap body (hip pivots at y = 0.90,
 * shoulder pivots at y = 1.45, feet at y = 0) so one pose function drives both.
 */
function hpXf<T extends THREE.BufferGeometry>(g: T, sx: number, sy: number, sz: number, x: number, y: number, z: number): T {
  g.scale(sx, sy, sz);
  g.translate(x, y, z);
  return g;
}

/** Smooth superellipse loft around the Y axis (rows from bottom to top). */
function hpLoftY(
  rows: ReadonlyArray<{ y: number; rx: number; rz: number; n?: number; z?: number }>,
  segs: number,
  caps = true,
): THREE.BufferGeometry {
  const pos: number[] = [];
  const idx: number[] = [];
  for (const row of rows) {
    const z0 = row.z ?? 0;
    const ex = 2 / (row.n ?? 2.6);
    for (let i = 0; i < segs; i += 1) {
      const t = (i / segs) * Math.PI * 2;
      const c = Math.cos(t);
      const s = Math.sin(t);
      pos.push(row.rx * Math.sign(c) * Math.pow(Math.abs(c), ex), row.y, z0 + row.rz * Math.sign(s) * Math.pow(Math.abs(s), ex));
    }
  }
  for (let a = 0; a < rows.length - 1; a += 1) {
    for (let i = 0; i < segs; i += 1) {
      const j = (i + 1) % segs;
      const a0 = a * segs + i;
      const a1 = a * segs + j;
      const b0 = (a + 1) * segs + i;
      const b1 = (a + 1) * segs + j;
      idx.push(a0, b0, b1, a0, b1, a1);
    }
  }
  if (caps) {
    const first = rows[0];
    const bc = pos.length / 3;
    pos.push(0, first.y, first.z ?? 0);
    for (let i = 0; i < segs; i += 1) idx.push(bc, (i + 1) % segs, i);
    const last = rows[rows.length - 1];
    const off = (rows.length - 1) * segs;
    const fc = pos.length / 3;
    pos.push(0, last.y, last.z ?? 0);
    for (let i = 0; i < segs; i += 1) idx.push(fc, off + i, off + ((i + 1) % segs));
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array((pos.length / 3) * 2), 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/** Smooth superellipse loft along +Z (used for rounded soles and bag bodies). */
function hpLoftZ(
  stations: ReadonlyArray<{ z: number; hw: number; yb: number; yt: number; n?: number }>,
  segs: number,
): THREE.BufferGeometry {
  const pos: number[] = [];
  const idx: number[] = [];
  for (const st of stations) {
    const yc = (st.yb + st.yt) / 2;
    const hh = (st.yt - st.yb) / 2;
    const ex = 2 / (st.n ?? 4);
    for (let i = 0; i < segs; i += 1) {
      const t = (i / segs) * Math.PI * 2;
      const c = Math.cos(t);
      const s = Math.sin(t);
      pos.push(st.hw * Math.sign(c) * Math.pow(Math.abs(c), ex), yc + hh * Math.sign(s) * Math.pow(Math.abs(s), ex), st.z);
    }
  }
  for (let a = 0; a < stations.length - 1; a += 1) {
    for (let i = 0; i < segs; i += 1) {
      const j = (i + 1) % segs;
      const a0 = a * segs + i;
      const a1 = a * segs + j;
      const b0 = (a + 1) * segs + i;
      const b1 = (a + 1) * segs + j;
      idx.push(a0, a1, b1, a0, b1, b0);
    }
  }
  const first = stations[0];
  const bc = pos.length / 3;
  pos.push(0, (first.yb + first.yt) / 2, first.z);
  for (let i = 0; i < segs; i += 1) idx.push(bc, (i + 1) % segs, i);
  const last = stations[stations.length - 1];
  const off = (stations.length - 1) * segs;
  const fc = pos.length / 3;
  pos.push(0, (last.yb + last.yt) / 2, last.z);
  for (let i = 0; i < segs; i += 1) idx.push(fc, off + i, off + ((i + 1) % segs));
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array((pos.length / 3) * 2), 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

export function makeHighGeometries(): {
  torso: THREE.BufferGeometry;
  head: THREE.BufferGeometry;
  hairShort: THREE.BufferGeometry;
  hairLong: THREE.BufferGeometry;
  leg: THREE.BufferGeometry;
  shoe: THREE.BufferGeometry;
  sleeve: THREE.BufferGeometry;
  hand: THREE.BufferGeometry;
  umbrella: THREE.BufferGeometry;
  bag: THREE.BufferGeometry;
} {
  const sphere = (r: number, w: number, h: number): THREE.SphereGeometry => new THREE.SphereGeometry(r, w, h);

  /* Jacket torso: hips -> waist -> chest -> shoulders -> neck, raised collar, back roll. */
  const torso = mergeParts(
    [
      hpLoftY([
        { y: 0.80, rx: 0.15, rz: 0.102, n: 2.4 },
        { y: 0.90, rx: 0.176, rz: 0.124, n: 2.6 },
        { y: 1.06, rx: 0.15, rz: 0.108, n: 2.6 },
        { y: 1.2, rx: 0.174, rz: 0.122, n: 2.8 },
        { y: 1.34, rx: 0.194, rz: 0.13, n: 2.9 },
        { y: 1.43, rx: 0.198, rz: 0.12, n: 2.8 },
        { y: 1.49, rx: 0.186, rz: 0.098, n: 2.6 },
        { y: 1.535, rx: 0.09, rz: 0.074, n: 2.2 },
      ], 16),
      hpLoftY([
        { y: 1.495, rx: 0.094, rz: 0.08, n: 2.3 },
        { y: 1.548, rx: 0.104, rz: 0.09, n: 2.3 },
        { y: 1.585, rx: 0.094, rz: 0.082, n: 2.3 },
      ], 14, false),
      hpXf(sphere(0.075, 12, 6), 1.75, 0.72, 0.62, 0, 1.5, -0.088),
    ],
    'high torso',
  );

  /* Head: neck, skull, jaw, brow, nose, lips and ears. */
  const headParts: THREE.BufferGeometry[] = [
    hpXf(new THREE.CylinderGeometry(0.052, 0.064, 0.15, 14, 1, false), 1, 1, 1, 0, 1.605, 0),
    hpXf(sphere(0.112, 16, 12), 0.93, 1.14, 1.0, 0, 1.737, 0.006),
    hpXf(sphere(0.075, 12, 8), 0.84, 0.86, 0.9, 0, 1.668, 0.022),
    hpXf(sphere(0.04, 10, 6), 1.95, 0.42, 0.62, 0, 1.778, 0.088),
    hpXf(sphere(0.03, 8, 6), 0.72, 1.3, 1.0, 0, 1.712, 0.118),
    hpXf(sphere(0.03, 8, 5), 1.15, 0.3, 0.55, 0, 1.648, 0.104),
  ];
  for (const s of [-1, 1]) headParts.push(hpXf(sphere(0.03, 8, 6), 0.42, 1.05, 0.72, s * 0.104, 1.718, 0));
  const head = mergeParts(headParts, 'high head');

  /* Hair: sculpted crown, back hair, swept fringe, sideburns, brows and eyes. */
  const hairBase = (): THREE.BufferGeometry[] => {
    const parts: THREE.BufferGeometry[] = [];
    const cap = new THREE.SphereGeometry(0.123, 16, 7, 0, Math.PI * 2, 0, Math.PI * 0.46);
    cap.scale(0.97, 1.15, 1.03);
    cap.rotateX(-0.1);
    cap.translate(0, 1.742, 0.004);
    parts.push(cap);
    parts.push(hpXf(sphere(0.092, 12, 7), 1.1, 1.08, 0.66, 0, 1.698, -0.058));
    parts.push(hpXf(sphere(0.055, 12, 5), 1.45, 0.42, 0.62, 0.02, 1.816, 0.06));
    for (const s of [-1, 1]) {
      parts.push(hpXf(sphere(0.03, 8, 5), 0.42, 1.7, 0.65, s * 0.099, 1.705, 0.012));
      const brow = new THREE.BoxGeometry(0.036, 0.008, 0.012);
      brow.rotateZ(s * 0.14);
      brow.translate(s * 0.043, 1.777, 0.11);
      parts.push(brow);
      parts.push(hpXf(sphere(0.011, 6, 4), 1.15, 0.8, 0.5, s * 0.043, 1.748, 0.11));
    }
    return parts;
  };
  const hairShort = mergeParts(hairBase(), 'high short hair');
  const hairLong = mergeParts(
    [
      ...hairBase(),
      hpLoftY([
        { y: 1.84, rx: 0.075, rz: 0.045, z: -0.02, n: 2.2 },
        { y: 1.75, rx: 0.118, rz: 0.07, z: -0.035, n: 2.3 },
        { y: 1.62, rx: 0.124, rz: 0.072, z: -0.055, n: 2.3 },
        { y: 1.48, rx: 0.112, rz: 0.062, z: -0.075, n: 2.3 },
        { y: 1.38, rx: 0.086, rz: 0.048, z: -0.085, n: 2.2 },
      ], 14),
      hpXf(sphere(0.045, 8, 6), 0.5, 2.0, 0.72, 0.104, 1.635, 0.018),
      hpXf(sphere(0.045, 8, 6), 0.5, 2.0, 0.72, -0.104, 1.635, 0.018),
    ],
    'high long hair',
  );

  /* Trouser leg hanging from the hip pivot. */
  const leg = hpLoftY(
    [
      { y: 0.03, rx: 0.086, rz: 0.094, n: 2.3 },
      { y: -0.08, rx: 0.084, rz: 0.096, n: 2.4 },
      { y: -0.28, rx: 0.072, rz: 0.08, n: 2.4 },
      { y: -0.44, rx: 0.062, rz: 0.068, n: 2.4 },
      { y: -0.6, rx: 0.064, rz: 0.073, n: 2.4 },
      { y: -0.76, rx: 0.05, rz: 0.056, n: 2.4 },
      { y: -0.86, rx: 0.045, rz: 0.052, n: 2.4 },
    ],
    12,
  );

  /* Shoe: rounded sole, upper, heel cup. Origin under the ankle. */
  const shoe = mergeParts(
    [
      hpLoftZ([
        { z: -0.105, hw: 0.042, yb: -0.02, yt: 0.004, n: 3.2 },
        { z: -0.06, hw: 0.054, yb: -0.022, yt: 0.006, n: 4 },
        { z: 0.06, hw: 0.056, yb: -0.022, yt: 0.006, n: 4 },
        { z: 0.13, hw: 0.05, yb: -0.02, yt: 0.002, n: 3.6 },
        { z: 0.165, hw: 0.032, yb: -0.014, yt: 0.0, n: 3 },
      ], 12),
      hpXf(sphere(0.056, 12, 8), 0.96, 0.85, 2.45, 0, 0.028, 0.035),
      hpXf(sphere(0.05, 10, 6), 1.0, 1.15, 1.0, 0, 0.03, -0.052),
    ],
    'high shoe',
  );

  /* Jacket sleeve hanging from the shoulder pivot. */
  const sleeve = hpLoftY(
    [
      { y: 0.045, rx: 0.058, rz: 0.066, n: 2.2 },
      { y: 0.0, rx: 0.064, rz: 0.072, n: 2.3 },
      { y: -0.07, rx: 0.06, rz: 0.065, n: 2.3 },
      { y: -0.22, rx: 0.051, rz: 0.055, n: 2.3 },
      { y: -0.4, rx: 0.045, rz: 0.048, n: 2.3 },
      { y: -0.52, rx: 0.047, rz: 0.05, n: 2.3 },
    ],
    12,
  );

  /* Hand: wrist, palm, fingers and thumb. Origin at the wrist. */
  const hand = mergeParts(
    [
      hpXf(new THREE.CylinderGeometry(0.03, 0.033, 0.05, 8, 1, false), 1, 1, 1, 0, -0.006, 0),
      hpXf(sphere(0.042, 10, 7), 0.82, 1.08, 0.64, 0, -0.045, 0),
      hpXf(sphere(0.03, 8, 6), 0.88, 0.95, 0.92, 0, -0.105, 0.006),
      hpXf(sphere(0.021, 6, 5), 0.85, 1.45, 0.9, 0, -0.052, 0.044),
    ],
    'high hand',
  );

  /* Umbrella: lathed dome, eight ribs, shaft, finial and hooked handle. */
  const canopyProfile = [
    new THREE.Vector2(0.001, 0.145),
    new THREE.Vector2(0.14, 0.135),
    new THREE.Vector2(0.3, 0.105),
    new THREE.Vector2(0.46, 0.05),
    new THREE.Vector2(0.6, -0.02),
    new THREE.Vector2(0.625, -0.06),
  ];
  const umbParts: THREE.BufferGeometry[] = [new THREE.LatheGeometry(canopyProfile, 16)];
  for (let k = 0; k < 8; k += 1) {
    const rib = new THREE.BoxGeometry(0.012, 0.629, 0.01);
    rib.translate(0, 0.315, 0);
    rib.rotateZ(-1.877);
    rib.translate(0.02, 0.14, 0);
    rib.rotateY((k / 8) * Math.PI * 2);
    umbParts.push(rib);
  }
  umbParts.push(hpXf(new THREE.CylinderGeometry(0.012, 0.012, 1.48, 8, 1, false), 1, 1, 1, 0, -0.59, 0));
  umbParts.push(hpXf(new THREE.CylinderGeometry(0.008, 0.02, 0.08, 8, 1, false), 1, 1, 1, 0, 0.18, 0));
  const hook = new THREE.TorusGeometry(0.045, 0.014, 6, 10, Math.PI);
  hook.translate(0.045, -1.33, 0);
  umbParts.push(hook);
  const umbrella = mergeParts(umbParts, 'high umbrella');

  /* Shopping bag hanging from its handles. */
  const bagParts: THREE.BufferGeometry[] = [
    hpLoftZ([
      { z: -0.065, hw: 0.132, yb: -0.405, yt: -0.115, n: 4.5 },
      { z: -0.045, hw: 0.152, yb: -0.42, yt: -0.1, n: 5 },
      { z: 0.045, hw: 0.152, yb: -0.42, yt: -0.1, n: 5 },
      { z: 0.065, hw: 0.132, yb: -0.405, yt: -0.115, n: 4.5 },
    ], 12),
  ];
  for (const z of [-0.042, 0.042]) {
    const handle = new THREE.TorusGeometry(0.07, 0.012, 4, 10, Math.PI);
    handle.translate(0, -0.1, z);
    bagParts.push(handle);
  }
  const bag = mergeParts(bagParts, 'high bag');

  return { torso, head, hairShort, hairLong, leg, shoe, sleeve, hand, umbrella, bag };
}

export function buildPeople(
  input: { buildings: BuildingData[]; anchors: DoorAnchor[]; roads: RoadNetwork; parks?: ParkData[] },
  options: PeopleOptions = {},
): PeopleSystem {
  const { buildings, anchors, roads } = input;
  const count = Math.max(0, Math.min(12000, Math.floor(options.count ?? 7000)));
  const seed = (Number.isFinite(options.seed) ? Number(options.seed) : 20261228) >>> 0;
  const rng = mulberry32(seed ^ 0x51ed270b);
  const startX = Number.isFinite(options.focusX) ? Number(options.focusX) : 204.4;
  const startZ = Number.isFinite(options.focusZ) ? Number(options.focusZ) : -431.3;

  /* --------------------------- Real addresses ---------------------------- */

  const dests: Array<Dest | null> = new Array(buildings.length).fill(null);
  const valid: Dest[] = [];
  for (let b = 0; b < buildings.length; b += 1) {
    const a = anchors[b];
    if (!a) continue;
    const snap = roads.snapDoor(a.x, a.z, a.streetName);
    if (!snap || snap.dist > MAX_HOME_SNAP) continue;
    const d: Dest = {
      b,
      name: buildings[b].name || `${classifyBuilding(buildings[b], b).label} (${a.streetName || 'Midtown'})`,
      purpose: classifyBuilding(buildings[b], b).purpose,
      wx: a.x + a.nx * 0.45,
      wz: a.z + a.nz * 0.45,
      yaw: a.yaw,
      snap,
    };
    dests[b] = d;
    valid.push(d);
  }

  const inHeart = (d: Dest): boolean =>
    d.wx >= HEART.minX && d.wx <= HEART.maxX && d.wz >= HEART.minZ && d.wz <= HEART.maxZ;

  // New Yorkers live on the avenues and the busy cross streets, not hidden in
  // the middle of a superblock: doors on hero corridors get the most residents.
  const corridorBoost = (x: number, z: number): number => {
    const near = roads.nearestCorridor(x, z);
    if (!near) return 1;
    const c = roads.corridors[near.corridor];
    if (!c) return 1;
    if (isHeroCorridor(c)) return 2.6;
    if (c.avenue) return 2.4;
    if (c.core) return 1.9;
    return 1.6;
  };

  const homeWeights = new Float64Array(valid.length);
  let homeTotal = 0;
  for (let i = 0; i < valid.length; i += 1) {
    const d = valid[i];
    let w = HOME_WEIGHT[d.purpose] ?? 1;
    if (inHeart(d)) w *= 1.5;
    w *= corridorBoost(d.wx, d.wz);
    for (let h = 0; h < HOTSPOTS.length; h += 1) {
      const dist = Math.hypot(d.wx - HOTSPOTS[h][0], d.wz - HOTSPOTS[h][1]);
      if (dist < 240) w *= 1 + 3.4 * (1 - dist / 240);
    }
    // Keep the opening block of 7th Avenue busy without starving the rest of Midtown.
    if (Math.hypot(d.wx - startX, d.wz - startZ) < 190) w *= 2.9;
    homeTotal += w;
    homeWeights[i] = homeTotal;
  }

  const pickHome = (x: number): Dest => {
    const target = x * homeTotal;
    let lo = 0;
    let hi = valid.length - 1;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (homeWeights[mid] < target) lo = mid + 1;
      else hi = mid;
    }
    return valid[lo];
  };

  // Spatial index of destinations, used for nearby work and shop choices.
  const cellMap = new Map<number, Dest[]>();
  const cellKey = (ix: number, iz: number): number => (ix + 512) * 1024 + (iz + 512);
  for (const d of valid) {
    const key = cellKey(Math.floor(d.wx / GRID), Math.floor(d.wz / GRID));
    const cell = cellMap.get(key);
    if (cell) cell.push(d);
    else cellMap.set(key, [d]);
  }

  const pickDestination = (
    home: Dest,
    kind: 'work' | 'shop',
    excludeA: number,
    excludeB: number,
    rnd: () => number,
  ): Dest | null => {
    const table = kind === 'work' ? WORK_WEIGHT : SHOP_WEIGHT;
    const fallback = kind === 'work' ? 1.5 : 0.8;
    const radii = kind === 'work' ? [340, 640, 1100] : [260, 520, 900];
    for (const radius of radii) {
      const cand: Dest[] = [];
      const wts: number[] = [];
      let total = 0;
      const ix0 = Math.floor((home.wx - radius) / GRID);
      const ix1 = Math.floor((home.wx + radius) / GRID);
      const iz0 = Math.floor((home.wz - radius) / GRID);
      const iz1 = Math.floor((home.wz + radius) / GRID);
      for (let ix = ix0; ix <= ix1; ix += 1) {
        for (let iz = iz0; iz <= iz1; iz += 1) {
          const cell = cellMap.get(cellKey(ix, iz));
          if (!cell) continue;
          for (const d of cell) {
            if (d.b === excludeA || d.b === excludeB) continue;
            const dist = Math.hypot(d.wx - home.wx, d.wz - home.wz);
            if (dist < 18 || dist > radius) continue;
            const base = table[d.purpose] ?? fallback;
            const wt = base / (1 + dist / 140);
            if (wt <= 0.02) continue;
            cand.push(d);
            wts.push(wt);
            total += wt;
          }
        }
      }
      if (cand.length > 0 && total > 0) {
        let x = rnd() * total;
        for (let k = 0; k < cand.length; k += 1) {
          x -= wts[k];
          if (x <= 0) return cand[k];
        }
        return cand[cand.length - 1];
      }
    }
    return null;
  };

  /* ------------------------------ Walking trips --------------------------- */

  const tripCache = new Map<string, Trip>();

  const buildTrip = (from: Dest, to: Dest): Trip => {
    const xs: number[] = [];
    const zs: number[] = [];
    const cn: number[] = [];
    const cc: number[] = [];
    const push = (x: number, z: number, node = -1, cor = -1): void => {
      const last = xs.length - 1;
      if (last >= 0 && Math.hypot(xs[last] - x, zs[last] - z) < 0.08) return;
      xs.push(x);
      zs.push(z);
      cn.push(node);
      cc.push(cor);
    };
    push(from.wx, from.wz);
    push(from.snap.x, from.snap.z);
    const path = roads.ped.shortestPath(from.snap.v, to.snap.v);
    if (path && path.length >= 2) {
      for (let i = 0; i < path.length; i += 1) {
        const v = roads.ped.verts[path[i]];
        let node = -1;
        let cor = -1;
        if (i > 0) {
          const prev = path[i - 1];
          let best: PedEdge | null = null;
          for (const e of roads.ped.adj[prev]) {
            if (e.to !== path[i]) continue;
            if (!best || (e.kind === 2 && best.kind !== 2)) best = e;
          }
          if (best && best.kind === 2) {
            node = best.node;
            cor = best.cross;
          }
        }
        push(v.x, v.z, node, cor);
      }
    } else if (path === null) {
      // Snapped vertex has no sidewalk edges (rare, unsignalized stub corridor):
      // fall back to a direct hop between the two sidewalk points.
      push(to.snap.x, to.snap.z);
    }
    push(to.snap.x, to.snap.z);
    push(to.wx, to.wz);
    const n = xs.length;
    const len = new Float32Array(Math.max(0, n - 1));
    for (let i = 0; i + 1 < n; i += 1) len[i] = Math.hypot(xs[i + 1] - xs[i], zs[i + 1] - zs[i]);
    return {
      n,
      x: Float32Array.from(xs),
      z: Float32Array.from(zs),
      len,
      crossNode: Int16Array.from(cn),
      crossCor: Int16Array.from(cc),
    };
  };

  const getTrip = (from: Dest, to: Dest): Trip => {
    const key = `${from.b}>${to.b}`;
    let trip = tripCache.get(key);
    if (!trip) {
      trip = buildTrip(from, to);
      tripCache.set(key, trip);
    }
    return trip;
  };

  /**
   * May a resident start crossing now and still reach the far curb before the
   * crossed corridor turns green? Returns the seconds left before that happens,
   * or -1 while the walk signal is off. Crossing the avenue group (a) opens
   * with the cross-street green and closes when the avenues turn green again;
   * crossing the street group (b) opens with the avenue green and closes when
   * the cross streets turn green.
   */
  const crossWindow = (nodeId: number, crossed: number, time: number): number => {
    const nd = roads.nodes[nodeId];
    if (!nd || !nd.signal) return 99;
    let t = (time + nd.offset) % SIGNAL_CYCLE;
    if (t < 0) t += SIGNAL_CYCLE;
    if (crossed === nd.a) {
      if (t >= GROUP_B.greenStart && t < GROUP_B.yellowEnd) return SIGNAL_CYCLE - t;
      return -1;
    }
    if (crossed === nd.b) {
      if (t < GROUP_A.yellowEnd) return GROUP_B.greenStart - t;
      return -1;
    }
    return 99;
  };

  const crossAllowed = (nodeId: number, crossed: number, time: number, need: number): boolean => {
    const avail = crossWindow(nodeId, crossed, time);
    return avail >= 0 && avail + 0.3 >= need;
  };

  /* ------------------------------- Residents ------------------------------ */

  const residents: Resident[] = [];
  const bagPalette = ['#c8a165', '#e8e2d4', '#b2302c', '#1d1f24', '#2c5c8f', '#2f6b4a', '#d77aa0', '#e6b93c'];

  const launch = (r: Resident, target: Place): void => {
    const fromPlace = r.at as Place;
    const tgt: Place = target === 'work' && !r.hasWork ? 'shop' : target;
    const fromDest = fromPlace === 'home' ? r.home : fromPlace === 'work' ? (r.work ?? r.home) : r.shop;
    const toDest = tgt === 'home' ? r.home : tgt === 'work' ? (r.work ?? r.home) : r.shop;
    r.trip = getTrip(fromDest, toDest);
    r.target = tgt;
    r.seg = 0;
    r.segDist = 0;
    r.at = 'walk';
    if (fromPlace === 'shop' && tgt === 'home') r.hasBag = true;
  };

  const dwell = (r: Resident, place: Place, hour: number): number => {
    const lateNight = hour >= 23 || hour < 5.5;
    if (place === 'home') {
      let t = 18 + nextRand(r) * 34;
      if (hour >= 18 || hour < 9) t *= 1.25;
      else t *= 0.85;
      return t;
    }
    if (place === 'work') return (36 + nextRand(r) * 54) * (lateNight ? 0.4 : 1);
    return (14 + nextRand(r) * 22) * (lateNight ? 0.35 : 1);
  };

  const placeInside = (r: Resident, place: Place, timer: number): void => {
    const d = place === 'home' ? r.home : place === 'work' ? (r.work ?? r.home) : r.shop;
    r.at = place;
    r.timer = timer;
    r.x = d.wx;
    r.z = d.wz;
    r.yaw = d.yaw;
    r.vis = 0;
    r.moving = false;
    r.trip = null;
    r.seg = 0;
    r.segDist = 0;
  };

  const mallDests = valid.filter((d) => d.purpose === 'mall');
  const startHour = Number.isFinite(options.startHour) ? Number(options.startHour) : 12;
  const startNight = startHour >= 23 || startHour < 5.5;
  // At night most residents start the session at home instead of mid-trip.
  const homeStart = startNight ? 0.52 : 0.07;
  const workStart = homeStart + (startNight ? 0.05 : 0.08);
  const shopStart = workStart + (startNight ? 0.05 : 0.06);
  if (valid.length > 0) {
    for (let i = 0; i < count; i += 1) {
      const home = pickHome(rng());
      const assign = mulberry32((seed ^ Math.imul(i + 1, 2654435761)) >>> 0);
      const work = pickDestination(home, 'work', home.b, -1, assign);
      // Real malls are anchors for the whole district: many nearby residents
      // do their shopping trip there instead of at a corner store.
      let shopRaw: Dest | null = null;
      if (mallDests.length > 0 && assign() < 0.16) {
        let bestDist = 950;
        for (const m of mallDests) {
          if (work && m.b === work.b) continue;
          const dist = Math.hypot(m.wx - home.wx, m.wz - home.wz);
          if (dist < bestDist) {
            bestDist = dist;
            shopRaw = m;
          }
        }
      }
      if (!shopRaw) shopRaw = pickDestination(home, 'shop', home.b, work ? work.b : -1, assign);
      const shop = shopRaw ?? pickDestination(home, 'shop', home.b, -1, assign);
      if (!shop) continue;
      const hasWork = work !== null && assign() < 0.82;

      const r: Resident = {
        id: residents.length,
        home,
        work,
        shop,
        hasWork,
        at: 'home',
        target: 'home',
        timer: 0,
        hasBag: false,
        hasUmbrella: rng() < 0.72,
        umbScale: 0,
        bagColor: new THREE.Color(bagPalette[Math.floor(rng() * bagPalette.length) % bagPalette.length]),
        vis: 0,
        drawn: false,
        trip: null,
        seg: 0,
        segDist: 0,
        speed: 1.26 + rng() * 0.36,
        phase: rng() * Math.PI * 2,
        blend: 0,
        height: 0.9 + rng() * 0.18,
        build: 0.88 + rng() * 0.22,
        nightOwl: rng() < 0.16,
        rand: (Math.floor(rng() * 0xffffffff) ^ 0x9e3779b9) >>> 0,
        x: home.wx,
        z: home.wz,
        y: 0,
        yaw: home.yaw,
        moving: false,
      };

      const roll = nextRand(r);
      if (roll < homeStart) {
        placeInside(r, 'home', (2 + nextRand(r) * 20) * (startNight ? 3.2 : 1));
      } else if (roll < workStart && r.hasWork) {
        placeInside(r, 'work', 3 + nextRand(r) * 26);
      } else if (roll < shopStart) {
        placeInside(r, 'shop', 2 + nextRand(r) * 10);
        r.hasBag = true;
      } else {
        // Start the session already on a real trip.
        const legRoll = nextRand(r);
        let from: Place;
        let target: Place;
        if (legRoll < 0.34) {
          from = 'home';
          target = r.hasWork ? 'work' : 'shop';
        } else if (legRoll < 0.64) {
          from = r.hasWork ? 'work' : 'home';
          target = 'shop';
        } else {
          from = 'shop';
          target = 'home';
        }
        r.at = from;
        launch(r, target);
        r.hasBag = target === 'home';
        const T = r.trip!;
        let total = 0;
        for (let k = 0; k + 1 < T.n; k += 1) total += T.len[k];
        let s = total * (0.06 + nextRand(r) * 0.86);
        let seg = 0;
        while (seg < T.n - 2 && s > T.len[seg]) {
          s -= T.len[seg];
          seg += 1;
        }
        r.seg = seg;
        r.segDist = clamp(s, 0, T.len[seg]);
        const dx = T.x[seg + 1] - T.x[seg];
        const dz = T.z[seg + 1] - T.z[seg];
        const t = T.len[seg] > 0.001 ? r.segDist / T.len[seg] : 0;
        r.x = T.x[seg] + dx * t;
        r.z = T.z[seg] + dz * t;
        r.yaw = Math.atan2(dx, dz);
        r.vis = 1;
      }
      residents.push(r);
    }
  }

  /* --------------------- Plazas, malls and the bowtie --------------------- */

  const pointInRing = (ring: number[], x: number, z: number): boolean => {
    let inside = false;
    const n = ring.length >> 1;
    for (let i = 0, j = n - 1; i < n; j = i++) {
      const xi = ring[i * 2];
      const zi = ring[i * 2 + 1];
      const xj = ring[j * 2];
      const zj = ring[j * 2 + 1];
      if (zi > z !== zj > z && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) inside = !inside;
    }
    return inside;
  };

  // Building footprints, so visitors never stand inside a wall.
  const B_CELL = 64;
  const bGrid = new Map<number, number[]>();
  const bBox = new Float32Array(buildings.length * 4);
  for (let i = 0; i < buildings.length; i += 1) {
    const pts = buildings[i].pts;
    let x0 = Infinity;
    let x1 = -Infinity;
    let z0 = Infinity;
    let z1 = -Infinity;
    for (let k = 0; k + 1 < pts.length; k += 2) {
      if (pts[k] < x0) x0 = pts[k];
      if (pts[k] > x1) x1 = pts[k];
      if (pts[k + 1] < z0) z0 = pts[k + 1];
      if (pts[k + 1] > z1) z1 = pts[k + 1];
    }
    bBox[i * 4] = x0;
    bBox[i * 4 + 1] = x1;
    bBox[i * 4 + 2] = z0;
    bBox[i * 4 + 3] = z1;
    for (let ix = Math.floor(x0 / B_CELL); ix <= Math.floor(x1 / B_CELL); ix += 1) {
      for (let iz = Math.floor(z0 / B_CELL); iz <= Math.floor(z1 / B_CELL); iz += 1) {
        const key = (ix + 512) * 1024 + (iz + 512);
        const list = bGrid.get(key);
        if (list) list.push(i);
        else bGrid.set(key, [i]);
      }
    }
  }
  const insideBuilding = (x: number, z: number): boolean => {
    const cell = bGrid.get((Math.floor(x / B_CELL) + 512) * 1024 + (Math.floor(z / B_CELL) + 512));
    if (!cell) return false;
    for (let c = 0; c < cell.length; c += 1) {
      const i = cell[c];
      if (x < bBox[i * 4] || x > bBox[i * 4 + 1] || z < bBox[i * 4 + 2] || z > bBox[i * 4 + 3]) continue;
      if (pointInRing(buildings[i].pts, x, z)) return true;
    }
    return false;
  };

  const roadClip = buildRoadClipIndex(roads);
  const offRoad = (x: number, z: number): boolean => roadBlockDepth(roadClip, x, z, 0.45) <= 0;

  /** Inside the ring, `inset` metres clear of its edge, off the roadway and outside buildings. */
  const zoneOk = (zone: PedZone, x: number, z: number, inset: number): boolean => {
    if (x < zone.minX || x > zone.maxX || z < zone.minZ || z > zone.maxZ) return false;
    if (!pointInRing(zone.ring, x, z)) return false;
    if (
      !pointInRing(zone.ring, x + inset, z) ||
      !pointInRing(zone.ring, x - inset, z) ||
      !pointInRing(zone.ring, x, z + inset) ||
      !pointInRing(zone.ring, x, z - inset)
    ) {
      return false;
    }
    if (insideBuilding(x, z)) return false;
    return offRoad(x, z);
  };

  /** Sends a visitor to a new nearby spot in the same open space, clear of walls and roads. */
  const pickTarget = (d: Idler, zone: PedZone): void => {
    for (let attempt = 0; attempt < 30; attempt += 1) {
      const x = zone.minX + nextRand(d) * (zone.maxX - zone.minX);
      const z = zone.minZ + nextRand(d) * (zone.maxZ - zone.minZ);
      const dist = Math.hypot(x - d.x, z - d.z);
      if (dist < 2.5 || dist > 34) continue;
      if (!zoneOk(zone, x, z, 1.15)) continue;
      let clear = true;
      for (let s = 1; s <= 3 && clear; s += 1) {
        const px = d.x + (x - d.x) * (s / 4);
        const pz = d.z + (z - d.z) * (s / 4);
        if (!pointInRing(zone.ring, px, pz) || insideBuilding(px, pz) || !offRoad(px, pz)) clear = false;
      }
      if (!clear) continue;
      d.tx = x;
      d.tz = z;
      d.moving = true;
      d.timer = 0;
      return;
    }
    d.timer = 1.5 + nextRand(d) * 4;
  };

  // Visitors per square metre: Times Square is packed, malls and parks are calm.
  const zoneDensity = (name: string, kind: string): number => {
    if (name === 'Father Duffy Square') return 0.17;
    if (name === 'Times Square Bowtie') return 0.075;
    if (name === 'Herald Square') return 0.12;
    if (name === 'Greeley Square Park') return 0.11;
    if (name === 'Park Avenue Malls') return 0.05;
    if (name === 'Broadway Malls') return 0.05;
    if (name === 'Bryant Park') return 0.011;
    if (kind === 'plaza') return 0.035;
    return 0.012;
  };

  const zones: PedZone[] = [];
  const addZone = (name: string, kind: string, ring: number[]): void => {
    const n = ring.length >> 1;
    if (n < 3) return;
    let minX = Infinity;
    let maxX = -Infinity;
    let minZ = Infinity;
    let maxZ = -Infinity;
    let area2 = 0;
    for (let i = 0; i < n; i += 1) {
      const x = ring[i * 2];
      const z = ring[i * 2 + 1];
      if (!Number.isFinite(x) || !Number.isFinite(z)) return;
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (z < minZ) minZ = z;
      if (z > maxZ) maxZ = z;
      const nx = (i + 1) % n;
      area2 += x * ring[nx * 2 + 1] - ring[nx * 2] * z;
    }
    const area = Math.abs(area2) * 0.5;
    if (area < 60) return;
    // Only open spaces in and around the busy heart of Midtown are filled in.
    const cx = (minX + maxX) * 0.5;
    const cz = (minZ + maxZ) * 0.5;
    if (cx < -300 || cx > 1100 || cz < -700 || cz > 1000) return;
    zones.push({ ring, minX, maxX, minZ, maxZ, area, density: zoneDensity(name, kind) });
  };
  for (const park of input.parks ?? []) {
    if (park.kind !== 'plaza' && park.kind !== 'park' && park.kind !== 'garden' && park.kind !== 'green') continue;
    for (const ring of park.rings) addZone(park.name, park.kind, ring);
  }
  // The bowtie plaza between 7th Avenue and Broadway (42nd–44th Streets) is not
  // mapped as a park, so its walkable ring is taken from the two roadways.
  const bowtie = wedgeRing(roads, '7th Avenue', 'Broadway', -22, 140);
  if (bowtie) addZone('Times Square Bowtie', 'plaza', bowtie);

  const idlers: Idler[] = [];
  const idlerBudget = Math.round(count * 0.09);
  let weightedZones = 0;
  for (const zone of zones) weightedZones += zone.area * zone.density;
  if (weightedZones > 0 && idlerBudget > 0) {
    const addIdler = (zoneIndex: number): boolean => {
      const zone = zones[zoneIndex];
      for (let attempt = 0; attempt < 48; attempt += 1) {
        const x = zone.minX + rng() * (zone.maxX - zone.minX);
        const z = zone.minZ + rng() * (zone.maxZ - zone.minZ);
        if (!zoneOk(zone, x, z, 1.15)) continue;
        const yaw = rng() * Math.PI * 2;
        const d: Idler = {
          zone: zoneIndex,
          x,
          z,
          tx: x,
          tz: z,
          moving: false,
          timer: 0.4 + rng() * 5,
          speed: 0.55 + rng() * 0.5,
          yaw,
          lookYaw: yaw,
          phase: rng() * Math.PI * 2,
          blend: 0,
          height: 0.9 + rng() * 0.18,
          build: 0.88 + rng() * 0.22,
          vis: 1,
          drawn: false,
          hasUmbrella: rng() < 0.7,
          umbScale: 0,
          hasBag: rng() < 0.24,
          rand: (Math.floor(rng() * 0xffffffff) ^ 0x85ebca6b) >>> 0,
        };
        if (nextRand(d) < 0.72) pickTarget(d, zone);
        idlers.push(d);
        return true;
      }
      return false;
    };
    let created = 0;
    // Two passes: a space that cannot take its share (e.g. a plaza ring mostly
    // covered by buildings) hands the remaining visitors to the other spaces.
    for (let pass = 0; pass < 2 && created < idlerBudget; pass += 1) {
      for (let zi = 0; zi < zones.length && created < idlerBudget; zi += 1) {
        const zone = zones[zi];
        const want = Math.round((zone.area * zone.density * idlerBudget) / weightedZones);
        let have = 0;
        for (const d of idlers) if (d.zone === zi) have += 1;
        const need = pass === 0 ? want - have : Math.max(1, Math.round(want * 0.25));
        for (let k = 0; k < need && created < idlerBudget; k += 1) {
          if (addIdler(zi)) created += 1;
        }
      }
    }
  }

  /* ------------------------------- Geometry ------------------------------- */

  const total = count + idlers.length;
  const group = new THREE.Group();
  group.name = 'NYC_Residents';
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const batches: THREE.InstancedMesh[] = [];
  const geo = makeGeometries();
  geometries.push(geo.torso, geo.head, geo.hair, geo.leg, geo.arm, geo.umbrella, geo.bag);
  const hgeo = makeHighGeometries();
  geometries.push(hgeo.torso, hgeo.head, hgeo.hairShort, hgeo.hairLong, hgeo.leg, hgeo.shoe, hgeo.sleeve, hgeo.hand, hgeo.umbrella, hgeo.bag);

  const mat = (name: string, roughness: number): THREE.MeshStandardMaterial => {
    const m = new THREE.MeshStandardMaterial({ name, color: '#ffffff', roughness, metalness: 0.03, envMapIntensity: 0.55 });
    materials.push(m);
    return m;
  };
  const clothMat = mat('NYCPedCloth', 0.86);
  const clothHiMat = mat('NYCPedClothHi', 0.8);
  clothHiMat.envMapIntensity = 0.6;
  const skinMat = mat('NYCPedSkin', 0.72);
  const skinHiMat = mat('NYCPedSkinHi', 0.6);
  skinHiMat.envMapIntensity = 0.65;
  const hairMat = mat('NYCPedHair', 0.9);
  const hairHiMat = mat('NYCPedHairHi', 0.78);
  const umbrellaMat = mat('NYCPedUmbrella', 0.62);
  umbrellaMat.side = THREE.DoubleSide;
  const bagMat = mat('NYCPedBag', 0.8);
  const shoeMat = mat('NYCPedShoe', 0.62);

  const makeBatch = (g: THREE.BufferGeometry, m: THREE.Material, amount: number, name: string): THREE.InstancedMesh => {
    const mesh = new THREE.InstancedMesh(g, m, Math.max(1, amount));
    mesh.name = name;
    mesh.castShadow = false;
    mesh.receiveShadow = false;
    mesh.frustumCulled = false;
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    if (amount === 0) mesh.count = 0;
    group.add(mesh);
    batches.push(mesh);
    return mesh;
  };

  /* Cheap far-away body (drawn beyond the high-detail radius). */
  const torsos = makeBatch(geo.torso, clothMat, total, 'peds-torsos');
  const heads = makeBatch(geo.head, skinMat, total, 'peds-heads');
  const hairs = makeBatch(geo.hair, hairMat, total, 'peds-hair');
  const legs = makeBatch(geo.leg, clothMat, total * 2, 'peds-legs');
  const arms = makeBatch(geo.arm, clothMat, total * 2, 'peds-arms');
  const umbrellas = makeBatch(geo.umbrella, umbrellaMat, total, 'peds-umbrellas');
  const bags = makeBatch(geo.bag, bagMat, total, 'peds-bags');

  /* High-poly body, drawn in dense slots for people near the camera target. */
  const HI_CAP = Math.max(1, total);
  const hiTorso = makeBatch(hgeo.torso, clothHiMat, HI_CAP, 'peds-hi-torsos');
  const hiHead = makeBatch(hgeo.head, skinHiMat, HI_CAP, 'peds-hi-heads');
  const hiHairShort = makeBatch(hgeo.hairShort, hairHiMat, HI_CAP, 'peds-hi-hair-short');
  const hiHairLong = makeBatch(hgeo.hairLong, hairHiMat, HI_CAP, 'peds-hi-hair-long');
  const hiLeg = makeBatch(hgeo.leg, clothHiMat, HI_CAP * 2, 'peds-hi-legs');
  const hiShoe = makeBatch(hgeo.shoe, shoeMat, HI_CAP * 2, 'peds-hi-shoes');
  const hiSleeve = makeBatch(hgeo.sleeve, clothHiMat, HI_CAP * 2, 'peds-hi-sleeves');
  const hiHand = makeBatch(hgeo.hand, skinHiMat, HI_CAP * 2, 'peds-hi-hands');
  const hiUmbrella = makeBatch(hgeo.umbrella, umbrellaMat, HI_CAP, 'peds-hi-umbrellas');
  const hiBag = makeBatch(hgeo.bag, bagMat, HI_CAP, 'peds-hi-bags');
  const hiBatches = [hiTorso, hiHead, hiHairShort, hiHairLong, hiLeg, hiShoe, hiSleeve, hiHand, hiUmbrella, hiBag];
  for (const b of hiBatches) b.count = 0;

  const coats = ['#15171c', '#22252c', '#2c3850', '#46382c', '#857660', '#6a2f30', '#39493b', '#b6b0a4', '#a63a2e', '#d3ad3a', '#2c6572', '#565b66', '#74395c', '#e4dfd2', '#1f2a3a', '#7c5a3a'];
  const pants = ['#14161b', '#1c2132', '#383a41', '#564d3f', '#293242', '#666666', '#22262e'];
  const skins = ['#e7b88e', '#c88e62', '#8c593a', '#efcaa7', '#6a4128', '#d8a379', '#f0c9a2'];
  const hairsPal = ['#141210', '#291c13', '#49311f', '#8a6a3a', '#b5ada1', '#5b2d1b', '#1c1c22', '#93613a'];
  const umbCols = ['#15171c', '#1e2634', '#3b2a2e', '#274235', '#a8322e', '#d4b23c', '#e6e1d6', '#2f4f66', '#5a2f5c'];
  const shoeCols = ['#16161a', '#1c1b20', '#3a2a1e', '#e8e4da', '#262a30', '#5a3a28', '#12141a'];
  const roll = (): number => Math.floor(rng() * 1e6);

  const hidden = new THREE.Matrix4().makeScale(0, 0, 0);
  const pCoat: THREE.Color[] = new Array(total);
  const pPants: THREE.Color[] = new Array(total);
  const pSkin: THREE.Color[] = new Array(total);
  const pHair: THREE.Color[] = new Array(total);
  const pUmb: THREE.Color[] = new Array(total);
  const pBag: THREE.Color[] = new Array(total);
  const pShoe: THREE.Color[] = new Array(total);
  const pHairLong = new Uint8Array(total);
  for (let i = 0; i < total; i += 1) {
    const coat = new THREE.Color(coats[roll() % coats.length]);
    pCoat[i] = coat;
    torsos.setColorAt(i, coat);
    arms.setColorAt(i * 2, coat);
    arms.setColorAt(i * 2 + 1, coat);
    const pant = new THREE.Color(pants[roll() % pants.length]);
    pPants[i] = pant;
    legs.setColorAt(i * 2, pant);
    legs.setColorAt(i * 2 + 1, pant);
    const skin = new THREE.Color(skins[roll() % skins.length]);
    pSkin[i] = skin;
    heads.setColorAt(i, skin);
    const hair = new THREE.Color(hairsPal[roll() % hairsPal.length]);
    pHair[i] = hair;
    hairs.setColorAt(i, hair);
    pHairLong[i] = roll() % 100 < 45 ? 1 : 0;
    const umb = new THREE.Color(umbCols[roll() % umbCols.length]);
    pUmb[i] = umb;
    umbrellas.setColorAt(i, umb);
    const bag = residents[i] ? residents[i].bagColor.clone() : new THREE.Color('#c8a165');
    pBag[i] = bag;
    bags.setColorAt(i, bag);
    pShoe[i] = new THREE.Color(shoeCols[roll() % shoeCols.length]);
  }
  for (const batch of batches) {
    if (batch.instanceColor) batch.instanceColor.needsUpdate = true;
    for (let k = 0; k < batch.count; k += 1) batch.setMatrixAt(k, hidden);
    batch.instanceMatrix.needsUpdate = true;
  }

  /* ------------------------------- Per frame ------------------------------ */

  const base = new THREE.Matrix4();
  const part = new THREE.Matrix4();
  const umb = new THREE.Matrix4();
  const limb = new THREE.Matrix4();
  const quat = new THREE.Quaternion();
  const euler = new THREE.Euler();
  const pos = new THREE.Vector3();
  const scl = new THREE.Vector3();
  const UP = new THREE.Vector3(0, 1, 0);

  // High-poly body pivots (see makeHighGeometries): shoes hang below the ankles,
  // hands below the wrists, so they inherit the swing of their leg or arm.
  const shoeLocal = new THREE.Matrix4().makeTranslation(0, -0.88, 0.035);
  const handLocal = new THREE.Matrix4().makeTranslation(0, -0.49, 0);
  const hiSlotOf = new Int32Array(total).fill(-1);
  const hiHairSlotOf = new Int32Array(total).fill(-1);
  let hiCount = 0;
  let hiHairShortN = 0;
  let hiHairLongN = 0;
  /** People closer than this to the camera target use the high-poly body. */
  const HI_R2 = 28 * 28;

  let frame = 0;
  let umbrellaCount = 0;
  let walkingCount = 0;
  let waitingCount = 0;
  let outsideCount = 0;

  /** Hide the cheap body of person `i` in its stable low-detail slots. */
  const hideLow = (i: number): void => {
    torsos.setMatrixAt(i, hidden);
    heads.setMatrixAt(i, hidden);
    hairs.setMatrixAt(i, hidden);
    legs.setMatrixAt(i * 2, hidden);
    legs.setMatrixAt(i * 2 + 1, hidden);
    arms.setMatrixAt(i * 2, hidden);
    arms.setMatrixAt(i * 2 + 1, hidden);
    umbrellas.setMatrixAt(i, hidden);
    bags.setMatrixAt(i, hidden);
  };

  /** A resident that left the street (or the draw radius) is hidden in both tiers. */
  const hideResident = (i: number): void => {
    hideLow(i);
    // High-detail slots are packed dense every frame, so releasing the mapping
    // is enough: next frame's writers overwrite every slot that is drawn.
    hiSlotOf[i] = -1;
    hiHairSlotOf[i] = -1;
  };

  /** Writes the full body of one person (resident or plaza visitor) into batch slot `slot`. */
  const writePose = (
    slot: number,
    x: number,
    y: number,
    z: number,
    yaw: number,
    vis: number,
    build: number,
    height: number,
    phase: number,
    blend: number,
    umbScale: number,
    hasBag: boolean,
    seed: number,
    hiEligible: boolean,
  ): void => {
    const swing = Math.sin(phase) * 0.56 * blend;
    quat.setFromAxisAngle(UP, yaw);
    pos.set(x, y, z);
    scl.set(build * vis, height * vis, build * vis);
    base.compose(pos, quat, scl);

    if (hiEligible && hiCount < total) {
      /* ------------------------- High-poly body ------------------------- */
      const hs = hiCount;
      hiCount += 1;
      hiSlotOf[slot] = hs;
      hideLow(slot);

      hiTorso.setMatrixAt(hs, base);
      hiTorso.setColorAt(hs, pCoat[slot]);
      hiHead.setMatrixAt(hs, base);
      hiHead.setColorAt(hs, pSkin[slot]);
      const long = pHairLong[slot] === 1;
      const hh = long ? hiHairLongN : hiHairShortN;
      if (long) hiHairLongN += 1;
      else hiHairShortN += 1;
      hiHairSlotOf[slot] = hh;
      const hairMesh = long ? hiHairLong : hiHairShort;
      hairMesh.setMatrixAt(hh, base);
      hairMesh.setColorAt(hh, pHair[slot]);

      for (let k = 0; k < 2; k += 1) {
        const side = k === 0 ? 1 : -1;
        const pair = hs * 2 + k;
        // Legs swing from the hips; shoes follow the leg.
        euler.set(side * swing, 0, 0, 'XYZ');
        part.makeRotationFromEuler(euler);
        part.setPosition(side * 0.098, 0.9, 0);
        part.premultiply(base);
        hiLeg.setMatrixAt(pair, part);
        hiLeg.setColorAt(pair, pPants[slot]);
        limb.multiplyMatrices(part, shoeLocal);
        hiShoe.setMatrixAt(pair, limb);
        hiShoe.setColorAt(pair, pShoe[slot]);
        // Sleeves counter-swing with a slight outward hang; hands follow the arm.
        euler.set(-side * swing * 0.72, 0, side * 0.085, 'XYZ');
        part.makeRotationFromEuler(euler);
        part.setPosition(side * 0.205, 1.45, 0);
        part.premultiply(base);
        hiSleeve.setMatrixAt(pair, part);
        hiSleeve.setColorAt(pair, pCoat[slot]);
        limb.multiplyMatrices(part, handLocal);
        hiHand.setMatrixAt(pair, limb);
        hiHand.setColorAt(pair, pSkin[slot]);
      }

      if (umbScale > 0.02) {
        euler.set(0.05 * Math.sin(phase * 0.5 + seed), 0, 0.07 * Math.sin(phase * 0.5 + seed * 1.7), 'YXZ');
        umb.makeRotationFromEuler(euler);
        umb.setPosition(0.16, 2.06, 0.06);
        umb.premultiply(base);
        umb.scale(scl.set(umbScale, umbScale, umbScale));
        hiUmbrella.setMatrixAt(hs, umb);
        hiUmbrella.setColorAt(hs, pUmb[slot]);
      } else {
        hiUmbrella.setMatrixAt(hs, hidden);
      }

      if (hasBag) {
        euler.set(0.1 * Math.sin(phase + 0.6) * blend, 0, 0.05, 'YXZ');
        limb.makeRotationFromEuler(euler);
        limb.setPosition(0.3, 0.8, 0.04);
        limb.premultiply(base);
        hiBag.setMatrixAt(hs, limb);
        hiBag.setColorAt(hs, pBag[slot]);
      } else {
        hiBag.setMatrixAt(hs, hidden);
      }
      return;
    }

    hiSlotOf[slot] = -1;
    torsos.setMatrixAt(slot, base);
    heads.setMatrixAt(slot, base);
    hairs.setMatrixAt(slot, base);

    for (let k = 0; k < 2; k += 1) {
      const side = k === 0 ? 1 : -1;
      euler.set(side * swing, 0, 0, 'XYZ');
      part.makeRotationFromEuler(euler);
      part.setPosition(side * 0.105, 0.92, 0);
      part.premultiply(base);
      legs.setMatrixAt(slot * 2 + k, part);
      // Arms counter-swing with a slight outward hang.
      euler.set(-side * swing * 0.72, 0, side * 0.08, 'XYZ');
      part.makeRotationFromEuler(euler);
      part.setPosition(side * 0.285, 1.47, 0);
      part.premultiply(base);
      arms.setMatrixAt(slot * 2 + k, part);
    }

    // Umbrella in rain.
    if (umbScale > 0.02) {
      euler.set(0.05 * Math.sin(phase * 0.5 + seed), 0, 0.07 * Math.sin(phase * 0.5 + seed * 1.7), 'YXZ');
      umb.makeRotationFromEuler(euler);
      umb.setPosition(0.16, 2.06, 0.06);
      umb.premultiply(base);
      umb.scale(scl.set(umbScale, umbScale, umbScale));
      umbrellas.setMatrixAt(slot, umb);
    } else {
      umbrellas.setMatrixAt(slot, hidden);
    }

    // Shopping bag after a shop visit, swinging gently from the right hand.
    if (hasBag) {
      euler.set(0.1 * Math.sin(phase + 0.6) * blend, 0, 0.05, 'YXZ');
      part.makeRotationFromEuler(euler);
      part.setPosition(0.36, 0.6, 0.04);
      part.premultiply(base);
      bags.setMatrixAt(slot, part);
    } else {
      bags.setMatrixAt(slot, hidden);
    }
  };

  const update = (dt: number, elapsed: number, state: PeopleState): void => {
    if (count === 0 || residents.length === 0) return;
    const step = clamp(Number.isFinite(dt) ? dt : 0, 0, 0.1);
    const time = Number.isFinite(elapsed) ? elapsed : 0;
    const hour = Number.isFinite(state.hour) ? Number(state.hour) : 12;
    const hide = state.hide ?? null;
    const fx = Number.isFinite(state.focusX) ? state.focusX : startX;
    const fz = Number.isFinite(state.focusZ) ? state.focusZ : startZ;
    const rain = clamp((state.precip - 0.05) / 0.35, 0, 1);
    let walking = 0;
    let waitingNow = 0;
    let outside = 0;
    let umbrellasOut = 0;
    frame += 1;
    hiCount = 0;
    hiHairShortN = 0;
    hiHairLongN = 0;
    const farR2 = 150 * 150;
    const cullR = Number.isFinite(state.cullRadius) ? Math.max(0, state.cullRadius as number) : 0;
    const cullR2 = cullR * cullR;

    for (let i = 0; i < residents.length; i += 1) {
      const r = residents[i];

      if (r.at !== 'walk') {
        r.timer -= step;
        if (r.timer <= 0) {
          if (r.at === 'home') {
            // Deep night: most people sleep at home; only night owls head back out.
            const lateNight = hour >= 23 || hour < 5.5;
            if (lateNight && !r.nightOwl) r.timer = 30 + nextRand(r) * 45;
            else launch(r, r.hasWork ? 'work' : 'shop');
          } else if (r.at === 'work') {
            launch(r, 'shop');
          } else {
            launch(r, 'home');
          }
        }
      }

      if (r.at === 'walk') {
        const T = r.trip!;
        let moved = false;
        let waiting = false;
        const segSpeed = (seg: number): number => (T.crossNode[seg + 1] >= 0 ? r.speed * CROSS_HURRY : r.speed);
        let budget = segSpeed(r.seg) * step;

        // Curb gate: do not step onto the roadway until the walk light allows it.
        if (r.segDist <= 1e-4 && r.seg < T.n - 1 && T.crossNode[r.seg + 1] >= 0) {
          const nodeId = T.crossNode[r.seg + 1];
          const need = T.len[r.seg] / (r.speed * CROSS_HURRY);
          if (!crossAllowed(nodeId, T.crossCor[r.seg + 1], time, need)) {
            budget = 0;
            waiting = true;
          }
        }
        while (budget > 1e-6 && r.seg < T.n - 1) {
          const remainLen = T.len[r.seg] - r.segDist;
          if (budget >= remainLen) {
            budget -= remainLen;
            r.seg += 1;
            r.segDist = 0;
            moved = true;
            if (r.seg >= T.n - 1) break;
            if (T.crossNode[r.seg + 1] >= 0) {
              if (!crossAllowed(T.crossNode[r.seg + 1], T.crossCor[r.seg + 1], time, T.len[r.seg] / (r.speed * CROSS_HURRY))) {
                waiting = true;
                break;
              }
            }
            budget = Math.min(budget, segSpeed(r.seg) * step);
          } else {
            r.segDist += budget;
            budget = 0;
            moved = true;
          }
        }

        if (r.seg >= T.n - 1) {
          // Reached the door: step inside for a while.
          const arrived = r.target;
          r.at = arrived;
          r.trip = null;
          r.timer = dwell(r, arrived, hour);
          if (arrived === 'home') r.hasBag = false;
          r.moving = false;
          r.seg = 0;
          r.segDist = 0;
        } else {
          const i0 = r.seg;
          const i1 = i0 + 1;
          const dx = T.x[i1] - T.x[i0];
          const dz = T.z[i1] - T.z[i0];
          const L = T.len[i0] > 0.001 ? T.len[i0] : 1;
          const t = clamp(r.segDist / L, 0, 1);
          r.x = T.x[i0] + dx * t;
          r.z = T.z[i0] + dz * t;
          // Step down the curb while on a roadway crossing and back up after.
          const roadY = T.crossNode[i1] >= 0 && r.segDist > 0.05 ? -CURB_HEIGHT : 0;
          r.y += (roadY - r.y) * Math.min(1, step * 14);
          r.yaw = Math.atan2(dx, dz);
          r.moving = moved;
          if (moved) r.phase += step * r.speed * 3.85;
          if (waiting) waitingNow += 1;
        }
      } else {
        r.moving = false;
        r.y = 0;
      }

      const isWalk = r.at === 'walk';
      const wantVis = isWalk ? 1 : 0;
      r.vis += (wantVis - r.vis) * Math.min(1, step * 7);
      if (step === 0 && isWalk) r.vis = 1;
      if (r.vis < 0.02 && !isWalk) {
        if (r.drawn) {
          hideResident(i);
          r.drawn = false;
        }
        continue;
      }

      if (isWalk) walking += 1;
      if (r.vis > 0.5) outside += 1;
      const wantUmb = r.hasUmbrella && rain > 0.08 ? 1 : 0;
      r.umbScale += (wantUmb - r.umbScale) * Math.min(1, step * 5);
      if (r.umbScale > 0.02) umbrellasOut += 1;

      // Eye-level drawing skips residents beyond the draw radius; they keep
      // walking in the simulation and reappear when the player walks closer.
      const ddx = r.x - fx;
      const ddz = r.z - fz;
      const d2 = ddx * ddx + ddz * ddz;
      if (cullR2 > 0 && d2 > cullR2) {
        if (r.drawn) {
          hideResident(i);
          r.drawn = false;
        }
        continue;
      }
      // Residents far from the player only refresh their limb matrices every
      // few frames (staggered); at that distance nobody sees a one-frame lag.
      const far = d2 > farR2;
      if (far && r.drawn && !hide && (frame + i) % 8 !== 0) continue;

      // While the player is inside a building, residents crossing its footprint
      // are hidden so nobody walks through the room.
      if (hide) {
        const rx = r.x - hide.x;
        const rz = r.z - hide.z;
        const depthIn = -(rx * hide.nx + rz * hide.nz);
        const lateral = rx * hide.nz - rz * hide.nx;
        if (depthIn > 0.1 && depthIn < hide.depth + 0.5 && Math.abs(lateral) < hide.halfWidth + 0.45) {
          if (r.drawn) {
            hideResident(i);
            r.drawn = false;
          }
          continue;
        }
      }
      r.drawn = true;

      const moveTarget = r.moving ? 1 : 0;
      r.blend += (moveTarget - r.blend) * Math.min(1, step * 8);
      if (step === 0 && r.moving) r.blend = 1;
      writePose(i, r.x, r.y, r.z, r.yaw, r.vis, r.build, r.height, r.phase, r.blend, r.umbScale, r.hasBag, i, d2 <= HI_R2);
    }

    // Visitors strolling and standing around the plazas, malls and the bowtie.
    let idlersWalking = 0;
    for (let k = 0; k < idlers.length; k += 1) {
      const d = idlers[k];
      const slot = count + k;
      if (d.moving) {
        const dx = d.tx - d.x;
        const dz = d.tz - d.z;
        const dist = Math.hypot(dx, dz);
        const stepLen = d.speed * step;
        if (dist <= Math.max(stepLen, 0.1)) {
          d.x = d.tx;
          d.z = d.tz;
          d.moving = false;
          d.timer = 1.5 + nextRand(d) * 7.5;
          d.yaw = Math.atan2(dx, dz);
          d.lookYaw = d.yaw + (nextRand(d) - 0.5) * 2.4;
        } else {
          d.x += (dx / dist) * stepLen;
          d.z += (dz / dist) * stepLen;
          d.yaw = Math.atan2(dx, dz);
          if (step > 0) d.phase += step * d.speed * 4.8;
          idlersWalking += 1;
        }
      } else {
        d.timer -= step;
        let dy = d.lookYaw - d.yaw;
        while (dy > Math.PI) dy -= 2 * Math.PI;
        while (dy < -Math.PI) dy += 2 * Math.PI;
        d.yaw += dy * Math.min(1, step * 3.5);
        if (d.timer <= 0) pickTarget(d, zones[d.zone]);
      }
      const wantMove = d.moving ? 1 : 0;
      d.blend += (wantMove - d.blend) * Math.min(1, step * 8);
      if (step === 0 && d.moving) d.blend = 1;
      const wantUmb = d.hasUmbrella && rain > 0.08 ? 1 : 0;
      d.umbScale += (wantUmb - d.umbScale) * Math.min(1, step * 5);
      if (d.umbScale > 0.02) umbrellasOut += 1;
      outside += 1;

      const ddx = d.x - fx;
      const ddz = d.z - fz;
      const d2 = ddx * ddx + ddz * ddz;
      if (cullR2 > 0 && d2 > cullR2) {
        if (d.drawn) {
          hideResident(slot);
          d.drawn = false;
        }
        continue;
      }
      const far = d2 > farR2;
      if (far && d.drawn && !hide && (frame + slot) % 8 !== 0) continue;
      if (hide) {
        const rx = d.x - hide.x;
        const rz = d.z - hide.z;
        const depthIn = -(rx * hide.nx + rz * hide.nz);
        const lateral = rx * hide.nz - rz * hide.nx;
        if (depthIn > 0.1 && depthIn < hide.depth + 0.5 && Math.abs(lateral) < hide.halfWidth + 0.45) {
          if (d.drawn) {
            hideResident(slot);
            d.drawn = false;
          }
          continue;
        }
      }
      d.drawn = true;
      writePose(slot, d.x, 0, d.z, d.yaw, d.vis, d.build, d.height, d.phase, d.blend, d.umbScale, d.hasBag, k, d2 <= HI_R2);
    }
    walking += idlersWalking;

    hiTorso.count = hiCount;
    hiHead.count = hiCount;
    hiHairShort.count = hiHairShortN;
    hiHairLong.count = hiHairLongN;
    hiLeg.count = hiCount * 2;
    hiShoe.count = hiCount * 2;
    hiSleeve.count = hiCount * 2;
    hiHand.count = hiCount * 2;
    hiUmbrella.count = hiCount;
    hiBag.count = hiCount;
    for (const batch of batches) batch.instanceMatrix.needsUpdate = true;
    for (const batch of hiBatches) if (batch.instanceColor) batch.instanceColor.needsUpdate = true;
    umbrellaCount = umbrellasOut;
    walkingCount = walking;
    waitingCount = waitingNow;
    outsideCount = outside;
    stats.umbrellas = umbrellaCount;
  };

  // Prime transforms so the first rendered frame is already populated.
  const homeSet = new Set<number>();
  const workSet = new Set<number>();
  const shopSet = new Set<number>();
  let mallShoppers = 0;
  for (const r of residents) {
    homeSet.add(r.home.b);
    if (r.work) workSet.add(r.work.b);
    shopSet.add(r.shop.b);
    if (r.shop.purpose === 'mall') mallShoppers += 1;
  }
  const stats = {
    people: residents.length + idlers.length,
    umbrellas: 0,
    routes: tripCache.size,
    batches: batches.length,
    instances: total * 22,
    homes: homeSet.size,
    shops: shopSet.size,
    malls: mallShoppers,
    idlers: idlers.length,
    plazaZones: zones.length,
  };

  update(0, 0, { focusX: startX, focusZ: startZ, precip: 0, hour: 12 });

  const countNear = (x: number, z: number, radius: number): number => {
    const r2 = radius * radius;
    let n = 0;
    for (const r of residents) {
      if (r.at !== 'walk' || r.vis < 0.5) continue;
      const dx = r.x - x;
      const dz = r.z - z;
      if (dx * dx + dz * dz <= r2) n += 1;
    }
    return n;
  };

  const debug = (): PeopleDebug => {
    const sample: PeopleDebug['sample'] = [];
    for (const r of residents) {
      if (r.at !== 'walk' || sample.length >= 8) continue;
      sample.push({
        state: r.at,
        target: r.target,
        x: Number(r.x.toFixed(1)),
        z: Number(r.z.toFixed(1)),
        home: r.home.name,
        work: r.work ? r.work.name : '',
        shop: r.shop.name,
      });
    }
    return {
      residents: residents.length,
      idlers: idlers.length,
      homeBuildings: homeSet.size,
      workBuildings: workSet.size,
      shopBuildings: shopSet.size,
      mallShoppers,
      walking: walkingCount,
      waiting: waitingCount,
      outside: outsideCount,
      umbrellas: umbrellaCount,
      sample,
    };
  };

  return {
    group,
    stats,
    update,
    countNear,
    debug,
    dispose(): void {
      for (const mesh of batches) {
        mesh.dispose();
        if (mesh.parent) mesh.parent.remove(mesh);
      }
      batches.length = 0;
      for (const g of geometries) g.dispose();
      for (const m of materials) m.dispose();
      group.clear();
    },
  };
}
