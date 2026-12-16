/**
 * Pure procedural facility generator for LAST RETURN.
 * No DOM or Three.js imports, so the same module runs in the browser and in Vitest.
 */

import {
  type RNG,
  chance,
  hashString,
  int,
  mulberry32,
  pick,
  range,
  shuffle,
} from './rng';
import {
  ECHO_CONTENT,
  THEMES,
  THEME_NAMES,
  buildSiteMeta,
  noteContent,
  roomEventContent,
  type EchoContent,
  type NoteType,
  type RoomFeature,
  type SiteMeta,
  type Theme,
} from './lore';

/** Structural plan of a room floor: carved corners and notches cut into the rectangle. */
export type RoomShape = 'hall' | 'alcove' | 'l-wing' | 'clipped' | 'waist';
export const ROOM_SHAPES: RoomShape[] = ['hall', 'alcove', 'l-wing', 'clipped', 'waist'];
export const ROOM_FEATURES: RoomFeature[] = ['pillars', 'suspended', 'flooded', 'catwalk', 'stairwell', 'collapsed', 'deadend'];
export type { RoomFeature };

/** Number of themed prop kits per theme (prop order is shuffled per room). */
export const KIT_LENGTHS: Record<Theme, number> = { intake: 6, lab: 5, hydro: 4, dorm: 4, chapel: 4, utility: 5 };

export interface RoomPropPlan {
  /** Full shuffled kit order for this room. */
  kitIndices: number[];
  /** How many kits from the front of the order are built. */
  count: number;
}

export const GRID = 25;
export const TILE = 3.2;
export const ROOM_H = 3.45;
export const CORRIDOR_H = 3.05;
export const WALL_T = 0.24;

export enum Tile {
  Void = 0,
  Room = 1,
  Corridor = 2,
  ArchiveDoor = 3,
}

export interface Cell {
  x: number;
  z: number;
}

export interface DoorEdge extends Cell {
  /** Corridor cell on the other side of the opening. */
  nx: number;
  nz: number;
}

export interface Room {
  id: number;
  x: number;
  z: number;
  w: number;
  h: number;
  /** Center cell. */
  cx: number;
  cz: number;
  /** Center in world meters. */
  wx: number;
  wz: number;
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  theme: Theme;
  name: string;
  doors: DoorEdge[];
  /** Unique per room and per layout: seeds prop jitter, kit order and feature placement. */
  layoutSeed: number;
  shape: RoomShape;
  feature: RoomFeature;
  /** Floor-to-ceiling height in meters. */
  ceiling: number;
  /** Removed cells, stored as local offsets `dx,dz` from the room origin. */
  carved: string[];
  fogDensity: number;
  fogColor: number;
  /** Multiplicative RGB colour grade for this room. */
  grade: [number, number, number];
  lampScale: number;
  eventLine: string;
  eventCaption: string;
  /** Geometry signature: footprint, shape, ceiling, carve pattern and planned feature. */
  signature: string;
  /** Structural feature actually built at runtime; `null` until props are built. */
  builtFeature: RoomFeature | null;
  /** Declared feature that failed to build and was replaced, or `null` when it was built. */
  featureFallbackFrom: RoomFeature | null;
  /** Indices of the themed prop kits actually placed; `null` until props are built. */
  placedKits: number[] | null;
  /** Signature of the built geometry: footprint, shape, ceiling, carve pattern and built feature. */
  builtSignature: string | null;
}

export interface Spot {
  x: number;
  z: number;
  /** Rotation around Y so that local +Z points into the room / toward the player. */
  rot: number;
  roomId: number;
  cellX: number;
  cellZ: number;
}

export interface WallSpot extends Spot {
  side: 'n' | 'e' | 's' | 'w' | 'free';
}

export interface BeaconSpec extends Spot {
  index: number;
  label: string;
}

export interface EchoSpec extends Spot {
  id: string;
  theme: Theme;
  title: string;
  log: string;
  prompt: string;
}

export interface NoteSpec extends Spot {
  id: string;
  type: NoteType;
  title: string;
  kicker: string;
  body: string;
}

export interface CacheSpec extends Spot {
  id: string;
}

export interface LockerSpec extends WallSpot {
  id: string;
}

export interface ArchiveDoorSpec {
  /** Room cell replaced by the closed door. */
  cx: number;
  cz: number;
  nx: number;
  nz: number;
  /** Boundary point in world space. */
  x: number;
  z: number;
  /** Faces from the room into the corridor. */
  rot: number;
  keypadX: number;
  keypadZ: number;
}

export interface ArchiveSpec {
  roomId: number;
  doors: ArchiveDoorSpec[];
  code: string;
  core: Spot & { prompt: string };
  unlocked: boolean;
}

export interface Layout {
  seed: string;
  seedNum: number;
  meta: SiteMeta;
  grid: Uint8Array;
  rooms: Room[];
  startRoomId: number;
  breakerRoomId: number;
  beaconRoomIds: number[];
  archiveRoomId: number;
  spawn: { x: number; z: number; yaw: number };
  lift: WallSpot & { prompt: string };
  breaker: WallSpot & { prompt: string };
  beacons: BeaconSpec[];
  archive: ArchiveSpec;
  echoes: EchoSpec[];
  notes: NoteSpec[];
  caches: CacheSpec[];
  lockers: LockerSpec[];
  /// Cells used by interactables; decorative props must avoid these.
  reserved: string[];
  hash: string;
}

export function idx(x: number, z: number): number {
  return z * GRID + x;
}

/**
 * Cells kept clear around every doorway so no prop can narrow an entrance: the door cell
 * and the room cells directly beside it along the same wall. Interior room cells stay usable.
 */
export function doorClearanceCells(rooms: Array<Pick<Room, 'doors'>>): Set<string> {
  const out = new Set<string>();
  for (const r of rooms) {
    for (const d of r.doors) {
      out.add(`${d.x},${d.z}`);
      if (d.x !== d.nx) {
        out.add(`${d.x},${d.z - 1}`);
        out.add(`${d.x},${d.z + 1}`);
      } else {
        out.add(`${d.x - 1},${d.z}`);
        out.add(`${d.x + 1},${d.z}`);
      }
    }
  }
  return out;
}

export function inGrid(x: number, z: number): boolean {
  return x >= 0 && z >= 0 && x < GRID && z < GRID;
}

export function tileAt(grid: Uint8Array, x: number, z: number): Tile {
  if (!inGrid(x, z)) return Tile.Void;
  return grid[idx(x, z)] as Tile;
}

/** Walkable for the player when doors are in their normal state. */
export function isWalkableTile(t: Tile): boolean {
  return t === Tile.Room || t === Tile.Corridor;
}

/** Walkable including closed archive doors (used for BFS validation / unlock checks). */
export function isOpenWithDoors(t: Tile): boolean {
  return t === Tile.Room || t === Tile.Corridor || t === Tile.ArchiveDoor;
}

export function cellCenter(cx: number, cz: number): { x: number; z: number } {
  return { x: (cx + 0.5) * TILE, z: (cz + 0.5) * TILE };
}

export function roomCells(room: Room): Cell[] {
  const cells: Cell[] = [];
  for (let z = room.z; z < room.z + room.h; z++) {
    for (let x = room.x; x < room.x + room.w; x++) cells.push({ x, z });
  }
  return cells;
}

const BFS_INF = 65535;

export function bfsGrid(
  grid: Uint8Array,
  startX: number,
  startZ: number,
  allowArchiveDoor = false,
): Uint16Array {
  const dist = new Uint16Array(GRID * GRID);
  dist.fill(BFS_INF);
  if (!inGrid(startX, startZ)) return dist;
  const startTile = tileAt(grid, startX, startZ);
  const passable = (t: Tile) => (allowArchiveDoor ? isOpenWithDoors(t) : isWalkableTile(t));
  if (!passable(startTile)) return dist;
  const queue = new Int16Array(GRID * GRID);
  let head = 0;
  let tail = 0;
  const start = idx(startX, startZ);
  dist[start] = 0;
  queue[tail++] = start;
  const dirs = [1, 0, -1, 0, 0, 1, 0, -1];
  while (head < tail) {
    const cur = queue[head++];
    const cx = cur % GRID;
    const cz = (cur - cx) / GRID;
    for (let d = 0; d < 4; d++) {
      const nx = cx + dirs[d * 2];
      const nz = cz + dirs[d * 2 + 1];
      if (!inGrid(nx, nz)) continue;
      const ni = idx(nx, nz);
      if (dist[ni] !== BFS_INF) continue;
      if (!passable(tileAt(grid, nx, nz))) continue;
      dist[ni] = dist[cur] + 1;
      queue[tail++] = ni;
    }
  }
  return dist;
}

/** 2D line of sight on the tile grid via a dense DDA. Used by AI and interactions. */
export function hasLineOfSight(
  grid: Uint8Array,
  x0: number,
  z0: number,
  x1: number,
  z1: number,
  allowArchiveDoor = false,
): boolean {
  const dx = x1 - x0;
  const dz = z1 - z0;
  const dist = Math.hypot(dx, dz);
  if (dist < 0.001) return true;
  const steps = Math.ceil(dist / 0.16);
  for (let i = 1; i < steps; i++) {
    const t = i / steps;
    const x = Math.floor(x0 + dx * t);
    const z = Math.floor(z0 + dz * t);
    const tile = tileAt(grid, x, z);
    const ok = allowArchiveDoor ? isOpenWithDoors(tile) : isWalkableTile(tile);
    if (!ok) {
      // Allow grazing a room/archive-door tile right at start or end cells.
      const startCell = x === Math.floor(x0) && z === Math.floor(z0);
      const endCell = x === Math.floor(x1) && z === Math.floor(z1);
      if (!startCell && !endCell) return false;
    }
  }
  return true;
}

interface Leaf {
  x: number;
  z: number;
  w: number;
  h: number;
}

interface RoomDraft extends Room {}

interface CandidateArchive {
  roomId: number;
  grid: Uint8Array;
  doors: ArchiveDoorSpec[];
}

class GenerationError extends Error {}

function splitLeaves(rng: RNG): Leaf[] {
  const root: Leaf = { x: 1, z: 1, w: GRID - 2, h: GRID - 2 };
  const leaves: Leaf[] = [root];
  const target = int(rng, 9, 11);
  const minLeaf = 6;
  let guard = 0;
  while (leaves.length < target && guard++ < 80) {
    const splittable: number[] = [];
    for (let i = 0; i < leaves.length; i++) {
      if (leaves[i].w >= minLeaf * 2 || leaves[i].h >= minLeaf * 2) splittable.push(i);
    }
    if (splittable.length === 0) break;
    const li = pick(rng, splittable);
    const leaf = leaves[li];
    const canW = leaf.w >= minLeaf * 2;
    const canH = leaf.h >= minLeaf * 2;
    let vertical: boolean;
    if (canW && canH) {
      if (leaf.w > leaf.h + 2) vertical = true;
      else if (leaf.h > leaf.w + 2) vertical = false;
      else vertical = rng() < 0.5;
    } else {
      vertical = canW;
    }
    if (vertical) {
      const cut = int(rng, minLeaf, leaf.w - minLeaf);
      leaves.splice(li, 1, { x: leaf.x, z: leaf.z, w: cut, h: leaf.h }, { x: leaf.x + cut, z: leaf.z, w: leaf.w - cut, h: leaf.h });
    } else {
      const cut = int(rng, minLeaf, leaf.h - minLeaf);
      leaves.splice(li, 1, { x: leaf.x, z: leaf.z, w: leaf.w, h: cut }, { x: leaf.x, z: leaf.z + cut, w: leaf.w, h: leaf.h - cut });
    }
  }
  return leaves;
}

function makeRoomDraft(id: number, leaf: Leaf, rng: RNG): RoomDraft {
  const availW = leaf.w - 2;
  const availH = leaf.h - 2;
  let w = availW >= 8 ? int(rng, 6, 8) : availW;
  let h = availH >= 8 ? int(rng, 6, 8) : availH;
  // Occasionally shrink a large room for variety.
  if (w >= 7 && chance(rng, 0.3)) w -= 1;
  if (h >= 7 && chance(rng, 0.3)) h -= 1;
  w = Math.max(4, Math.min(8, w));
  h = Math.max(4, Math.min(8, h));
  const x = leaf.x + 1 + int(rng, 0, leaf.w - 2 - w);
  const z = leaf.z + 1 + int(rng, 0, leaf.h - 2 - h);
  const cx = x + Math.floor(w / 2);
  const cz = z + Math.floor(h / 2);
  return {
    id,
    x,
    z,
    w,
    h,
    cx,
    cz,
    wx: (x + w / 2) * TILE,
    wz: (z + h / 2) * TILE,
    minX: x * TILE,
    maxX: (x + w) * TILE,
    minZ: z * TILE,
    maxZ: (z + h) * TILE,
    theme: 'intake',
    name: '',
    doors: [],
    layoutSeed: 0,
    shape: 'hall',
    feature: 'pillars',
    ceiling: ROOM_H,
    carved: [],
    fogDensity: 0.032,
    fogColor: 0x04080b,
    grade: [1, 1, 1],
    lampScale: 1,
    eventLine: '',
    eventCaption: '',
    signature: '',
    builtFeature: null,
    featureFallbackFrom: null,
    placedKits: null,
    builtSignature: null,
  };
}

/** Shuffle-free prop plan derived only from the room theme and its unique layout seed. */
export function planRoomProps(room: Pick<Room, 'layoutSeed' | 'theme'>): RoomPropPlan {
  const n = KIT_LENGTHS[room.theme];
  const rng = mulberry32((room.layoutSeed ^ 0x51a7c0de) >>> 0);
  const kitIndices = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const t = kitIndices[i];
    kitIndices[i] = kitIndices[j];
    kitIndices[j] = t;
  }
  const count = Math.max(2, Math.min(n, 2 + Math.floor(rng() * (n - 1))));
  return { kitIndices, count };
}

export function propPlanKey(theme: Theme, plan: RoomPropPlan): string {
  const subset = plan.kitIndices.slice(0, plan.count).slice().sort((a, b) => a - b);
  return `${theme}:${plan.count}:${subset.join(',')}`;
}

function round3(v: number): number {
  return Math.round(v * 1000) / 1000;
}

function round2(v: number): number {
  return Math.round(v * 100) / 100;
}

function clampVal(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

const DIRS4: Array<[number, number]> = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
];

/** Check that all remaining Room cells in the rect are 4-connected to the center. */
function roomRemaining(grid: Uint8Array, room: Room, startX: number, startZ: number): { ok: boolean; count: number } {
  const seen = new Set<string>();
  const queue: Cell[] = [];
  if (tileAt(grid, startX, startZ) === Tile.Room) {
    seen.add(`${startX},${startZ}`);
    queue.push({ x: startX, z: startZ });
  }
  while (queue.length > 0) {
    const c = queue.pop() as Cell;
    for (const [dx, dz] of DIRS4) {
      const nx = c.x + dx;
      const nz = c.z + dz;
      if (nx < room.x || nx >= room.x + room.w || nz < room.z || nz >= room.z + room.h) continue;
      const key = `${nx},${nz}`;
      if (seen.has(key)) continue;
      if (tileAt(grid, nx, nz) !== Tile.Room) continue;
      seen.add(key);
      queue.push({ x: nx, z: nz });
    }
  }
  let total = 0;
  for (let z = room.z; z < room.z + room.h; z++) {
    for (let x = room.x; x < room.x + room.w; x++) {
      if (tileAt(grid, x, z) === Tile.Room) total++;
    }
  }
  return { ok: seen.size === total, count: total };
}

/** Carve a shape into the room rectangle. Never touches doors, corridors or the center cell. */
function tryCarveShape(grid: Uint8Array, room: Room, shape: RoomShape): boolean {
  if (shape === 'hall') return true;
  const w = room.w;
  const h = room.h;
  const abs = (dx: number, dz: number): Cell => ({ x: room.x + dx, z: room.z + dz });
  const canCarve = (c: Cell): boolean => {
    if (c.x === room.cx && c.z === room.cz) return false;
    if (tileAt(grid, c.x, c.z) !== Tile.Room) return false;
    for (const [dx, dz] of DIRS4) {
      const t = tileAt(grid, c.x + dx, c.z + dz);
      if (t === Tile.Corridor || t === Tile.ArchiveDoor) return false;
    }
    return true;
  };
  const carveSet = (cells: Cell[]): boolean => {
    const uniq: Cell[] = [];
    const keys = new Set<string>();
    for (const c of cells) {
      const k = `${c.x},${c.z}`;
      if (keys.has(k) || !canCarve(c)) continue;
      keys.add(k);
      uniq.push(c);
    }
    if (uniq.length === 0) return false;
    for (const c of uniq) grid[idx(c.x, c.z)] = Tile.Void;
    const rem = roomRemaining(grid, room, room.cx, room.cz);
    if (!rem.ok || rem.count < 10 || rem.count < w * h * 0.55) {
      for (const c of uniq) grid[idx(c.x, c.z)] = Tile.Room;
      return false;
    }
    for (const c of uniq) room.carved.push(`${c.x - room.x},${c.z - room.z}`);
    return true;
  };
  const variants: Cell[][] = [];
  if (shape === 'clipped') {
    variants.push([abs(0, 0), abs(w - 1, h - 1)]);
    variants.push([abs(w - 1, 0), abs(0, h - 1)]);
  } else if (shape === 'l-wing') {
    if (w >= 4 && h >= 4) {
      variants.push([abs(0, 0), abs(1, 0), abs(0, 1), abs(1, 1)]);
      variants.push([abs(w - 1, 0), abs(w - 2, 0), abs(w - 1, 1), abs(w - 2, 1)]);
      variants.push([abs(0, h - 1), abs(1, h - 1), abs(0, h - 2), abs(1, h - 2)]);
      variants.push([abs(w - 1, h - 1), abs(w - 2, h - 1), abs(w - 1, h - 2), abs(w - 2, h - 2)]);
    }
  } else if (shape === 'alcove') {
    if (w >= 4) {
      const ax = Math.floor((w - 2) / 2);
      variants.push([abs(ax, 0), abs(ax + 1, 0), abs(ax, 1), abs(ax + 1, 1)]);
      variants.push([abs(ax, h - 1), abs(ax + 1, h - 1), abs(ax, h - 2), abs(ax + 1, h - 2)]);
    }
    if (h >= 4) {
      const az = Math.floor((h - 2) / 2);
      variants.push([abs(0, az), abs(0, az + 1), abs(1, az), abs(1, az + 1)]);
      variants.push([abs(w - 1, az), abs(w - 1, az + 1), abs(w - 2, az), abs(w - 2, az + 1)]);
    }
  } else if (shape === 'waist') {
    if (w >= 6 && h >= 4) {
      const mx = Math.floor(w / 2) - 1;
      variants.push([abs(mx, 0), abs(mx + 1, 0), abs(mx, h - 1), abs(mx + 1, h - 1)]);
    }
    if (h >= 6 && w >= 4) {
      const mz = Math.floor(h / 2) - 1;
      variants.push([abs(0, mz), abs(0, mz + 1), abs(w - 1, mz), abs(w - 1, mz + 1)]);
    }
  }
  for (const v of variants) {
    if (carveSet(v)) return true;
  }
  return false;
}

function assignShapes(grid: Uint8Array, rooms: Room[], rng: RNG): void {
  const order = shuffle(rng, ROOM_SHAPES);
  const ids = shuffle(rng, rooms.map((r) => r.id));
  const used = new Set<RoomShape>();
  for (let k = 0; k < ids.length; k++) {
    const room = rooms[ids[k]];
    const want = order[k % order.length];
    let got: RoomShape = 'hall';
    if (tryCarveShape(grid, room, want)) got = want;
    else {
      for (const alt of shuffle(rng, ROOM_SHAPES)) {
        if (alt === 'hall') continue;
        if (tryCarveShape(grid, room, alt)) {
          got = alt;
          break;
        }
      }
    }
    room.shape = got;
    used.add(got);
  }
  // Guarantee at least four distinct shapes when the rooms allow it.
  for (const missing of shuffle(rng, ROOM_SHAPES)) {
    if (used.size >= 4) break;
    if (missing === 'hall' || used.has(missing)) continue;
    for (const room of shuffle(rng, rooms.slice())) {
      if (room.shape !== 'hall') continue;
      if (tryCarveShape(grid, room, missing)) {
        room.shape = missing;
        used.add(missing);
        break;
      }
    }
  }
  computeDoors(grid, rooms);
}

export const FEATURE_PREFS: Record<Theme, RoomFeature[]> = {
  hydro: ['flooded', 'suspended', 'pillars', 'stairwell', 'collapsed', 'catwalk', 'deadend'],
  utility: ['catwalk', 'pillars', 'stairwell', 'collapsed', 'suspended', 'flooded', 'deadend'],
  lab: ['suspended', 'pillars', 'deadend', 'flooded', 'collapsed', 'catwalk', 'stairwell'],
  dorm: ['deadend', 'suspended', 'flooded', 'pillars', 'collapsed', 'catwalk', 'stairwell'],
  chapel: ['stairwell', 'collapsed', 'pillars', 'catwalk', 'suspended', 'deadend', 'flooded'],
  intake: ['pillars', 'catwalk', 'suspended', 'deadend', 'flooded', 'collapsed', 'stairwell'],
};

const FEATURE_CEIL: Record<RoomFeature, [number, number]> = {
  pillars: [4.15, 4.75],
  suspended: [3.25, 3.65],
  flooded: [3.05, 3.4],
  catwalk: [4.4, 4.9],
  stairwell: [4.2, 4.8],
  collapsed: [3.45, 4.05],
  deadend: [3.05, 3.5],
};

const THEME_FOG_COLOR: Record<Theme, number> = {
  intake: 0x060a0c,
  lab: 0x050b11,
  hydro: 0x04110d,
  dorm: 0x0c0806,
  chapel: 0x0e0705,
  utility: 0x0b0906,
};

const FEATURE_FOG: Record<RoomFeature, number> = {
  pillars: 0.03,
  suspended: 0.036,
  flooded: 0.048,
  catwalk: 0.034,
  stairwell: 0.055,
  collapsed: 0.044,
  deadend: 0.027,
};

const THEME_FOG_MOD: Record<Theme, number> = {
  intake: 0.0,
  lab: -0.004,
  hydro: 0.006,
  dorm: 0.002,
  chapel: 0.008,
  utility: 0.004,
};

const FEATURE_FOG_TINT: Record<RoomFeature, [number, number, number]> = {
  pillars: [1, 1, 1],
  suspended: [0.88, 0.96, 1.08],
  flooded: [0.78, 1.06, 1.0],
  catwalk: [0.9, 1.0, 1.08],
  stairwell: [0.8, 0.88, 1.12],
  collapsed: [1.16, 0.96, 0.84],
  deadend: [1.04, 0.94, 0.9],
};

const THEME_GRADE: Record<Theme, [number, number, number]> = {
  intake: [1.0, 1.0, 1.03],
  lab: [0.9, 0.99, 1.09],
  hydro: [0.9, 1.06, 0.98],
  dorm: [1.08, 1.0, 0.9],
  chapel: [1.1, 0.98, 0.88],
  utility: [1.03, 1.0, 0.92],
};

const FEATURE_GRADE: Record<RoomFeature, [number, number, number]> = {
  pillars: [1, 1, 1],
  suspended: [0.96, 0.99, 1.04],
  flooded: [0.88, 1.02, 1.07],
  catwalk: [0.95, 1.0, 1.04],
  stairwell: [0.88, 0.94, 1.08],
  collapsed: [1.07, 0.97, 0.9],
  deadend: [1.03, 0.97, 0.94],
};

function tintHex(hex: number, tint: [number, number, number]): number {
  const r = clampVal(Math.round(((hex >> 16) & 255) * tint[0]), 0, 255);
  const g = clampVal(Math.round(((hex >> 8) & 255) * tint[1]), 0, 255);
  const b = clampVal(Math.round((hex & 255) * tint[2]), 0, 255);
  return (r << 16) | (g << 8) | b;
}

/** Give every room its own shape, feature, height, atmosphere, event text, seed and prop plan. */
function applyRoomIdentity(grid: Uint8Array, rooms: Room[], seedNum: number, rng: RNG): void {
  assignShapes(grid, rooms, rng);

  const featureUse = new Map<RoomFeature, number>();
  for (const room of rooms) {
    const prefs = FEATURE_PREFS[room.theme];
    const rot = int(rng, 0, prefs.length - 1);
    let chosen: RoomFeature | null = null;
    for (const strict of [true, false]) {
      for (let k = 0; k < prefs.length; k++) {
        const f = prefs[(k + rot) % prefs.length];
        if (strict && (featureUse.get(f) ?? 0) > 0) continue;
        chosen = f;
        break;
      }
      if (chosen) break;
    }
    room.feature = chosen ?? 'deadend';
    featureUse.set(room.feature, (featureUse.get(room.feature) ?? 0) + 1);
  }
  // Guarantee at least six distinct features across the site.
  const usedFeatures = new Set(rooms.map((r) => r.feature));
  for (const feat of ROOM_FEATURES) {
    if (usedFeatures.size >= 6) break;
    if (usedFeatures.has(feat)) continue;
    const dupes = rooms
      .filter((r) => (featureUse.get(r.feature) ?? 0) > 1)
      .sort((a, b) => (featureUse.get(b.feature) ?? 0) - (featureUse.get(a.feature) ?? 0));
    if (dupes.length === 0) break;
    const host = dupes[0];
    featureUse.set(host.feature, (featureUse.get(host.feature) ?? 0) - 1);
    host.feature = feat;
    featureUse.set(feat, (featureUse.get(feat) ?? 0) + 1);
    usedFeatures.add(feat);
  }

  deriveRoomIdentity(rooms, seedNum, rng);
}

/**
 * Derive every identity field that follows from a room's theme, shape and feature:
 * height, atmosphere, event line, layout seed, signatures and prop plan.
 * The base shell signature (footprint, shape, carve pattern and ceiling) is unique on
 * its own, so no feature fallback can ever make two rooms build the same geometry.
 */
function deriveRoomIdentity(rooms: Room[], seedNum: number, rng: RNG): void {
  for (const room of rooms) {
    const [lo, hi] = FEATURE_CEIL[room.feature];
    room.ceiling = round2(lo + rng() * (hi - lo));
    room.fogColor = tintHex(THEME_FOG_COLOR[room.theme], FEATURE_FOG_TINT[room.feature]);
    room.fogDensity = round3(clampVal(FEATURE_FOG[room.feature] + THEME_FOG_MOD[room.theme] + (rng() - 0.5) * 0.005, 0.022, 0.066));
    const tg = THEME_GRADE[room.theme];
    const fg = FEATURE_GRADE[room.feature];
    room.grade = [
      round2(tg[0] * fg[0] + (rng() - 0.5) * 0.04),
      round2(tg[1] * fg[1] + (rng() - 0.5) * 0.04),
      round2(tg[2] * fg[2] + (rng() - 0.5) * 0.04),
    ];
    room.lampScale = round2(clampVal(1.22 - room.fogDensity * 6 + (rng() - 0.5) * 0.08, 0.78, 1.3));
  }

  const usedLines = new Set<string>();
  const usedSeeds = new Set<number>();
  const usedSigs = new Set<string>();
  const usedBases = new Set<string>();
  const usedPlans = new Set<string>();
  for (const room of rooms) {
    let ev = roomEventContent(room.theme, room.feature, 0);
    for (let k = 0; k < 24 && usedLines.has(ev.line); k++) {
      ev = roomEventContent(room.theme, room.feature, k + 1);
    }
    if (usedLines.has(ev.line)) ev = { line: `${ev.line} [${room.name.toUpperCase()}]`, caption: ev.caption };
    usedLines.add(ev.line);
    room.eventLine = ev.line;
    room.eventCaption = ev.caption;

    let assigned = false;
    for (let tries = 0; tries < 96 && !assigned; tries++) {
      const localCarved = room.carved.slice().sort().join(';');
      const base = `${room.w}x${room.h}:${room.shape}:${room.ceiling.toFixed(2)}:${localCarved}`;
      const sig = `${base}:${room.feature}`;
      let seed = (hashString(`ROOM::${seedNum}::${room.id}::${tries}`) ^ Math.floor(rng() * 0xffffffff)) >>> 0;
      if (seed === 0) seed = 1;
      if (usedSeeds.has(seed)) continue;
      if (usedSigs.has(sig) || usedBases.has(base)) {
        room.ceiling = round2(clampVal(room.ceiling + (tries % 2 === 0 ? 0.05 : -0.1), 3.0, 4.95));
        continue;
      }
      const plan = planRoomProps({ layoutSeed: seed, theme: room.theme });
      const pk = propPlanKey(room.theme, plan);
      if (usedPlans.has(pk)) continue;
      room.layoutSeed = seed;
      room.signature = sig;
      usedSeeds.add(seed);
      usedSigs.add(sig);
      usedBases.add(base);
      usedPlans.add(pk);
      assigned = true;
    }
    if (!assigned) throw new GenerationError(`room identity collision in room ${room.id}`);
  }
}

/**
 * Mirror of a feature builder's early checks and floor-cell claims against the final
 * reserved cells and door clearances. Returns how many cells the builder will claim, or
 * null when it cannot build this feature. Mirrors the builders in props.ts.
 */
export function featureClaimCount(
  grid: Uint8Array,
  room: Room,
  feature: RoomFeature,
  occupied: Set<string>,
  blocked: Set<string>,
): number | null {
  const free = (x: number, z: number): boolean => {
    if (x < 0 || z < 0 || x >= GRID || z >= GRID) return false;
    if (tileAt(grid, x, z) !== Tile.Room) return false;
    if (x === room.cx && z === room.cz) return false;
    const key = `${x},${z}`;
    return !occupied.has(key) && !blocked.has(key);
  };
  const hasFloor = (): boolean => {
    for (let z = room.z; z < room.z + room.h; z++) {
      for (let x = room.x; x < room.x + room.w; x++) if (tileAt(grid, x, z) === Tile.Room) return true;
    }
    return false;
  };
  const gx = Math.floor(room.wx / TILE);
  const gz = Math.floor(room.wz / TILE);
  switch (feature) {
    case 'pillars': {
      const offX = room.w >= 7 ? 2 : 1;
      const offZ = room.h >= 6 ? 2 : 1;
      let n = 0;
      for (const dx of [-offX, offX]) for (const dz of [-offZ, offZ]) if (free(gx + dx, gz + dz)) n++;
      if (n >= 2) return n;
      let fallback = 0;
      for (const dx of [-1, 1]) {
        for (const dz of [-1, 0, 1]) {
          if (free(gx + dx, gz + dz)) {
            fallback++;
            break;
          }
        }
      }
      return fallback > 0 ? fallback : null;
    }
    case 'suspended':
      return hasFloor() ? 0 : null;
    case 'flooded': {
      if (!hasFloor()) return null;
      // The sump pump claims the first free cell of its scan, if any.
      for (const dx of [1, -1, 2, -2]) {
        for (const dz of [1, -1, 0, 2, -2]) {
          if (free(gx + dx, gz + dz)) return 1;
        }
      }
      return 0;
    }
    case 'catwalk':
      return room.ceiling - 1.42 >= 2.6 ? 0 : null;
    case 'stairwell': {
      const ax = room.w >= room.h;
      const L = (ax ? room.w : room.h) * TILE;
      const W = (ax ? room.h : room.w) * TILE;
      const run = Math.min(4.3, L - 1.7);
      if (run < 2.4) return null;
      const aCenter = ax ? room.wx : room.wz;
      const cCenter = ax ? room.wz : room.wx;
      const lanes = W >= 3 * TILE - 0.2 ? [-1.02, 1.02] : [0, -0.85, 0.85];
      const n = Math.ceil((run + 0.4) / TILE) + 1;
      for (const dir of [1, -1] as const) {
        for (const lane of lanes) {
          const startEdge = dir > 0 ? aCenter - L / 2 + 0.4 : aCenter + L / 2 - 0.4;
          const cells = new Set<string>();
          let ok = true;
          for (let k = 0; k <= n; k++) {
            const along = startEdge + dir * Math.min(run, k * TILE + 0.4);
            const wx = ax ? along : cCenter + lane;
            const wz = ax ? cCenter + lane : along;
            const cx = Math.floor(wx / TILE);
            const cz = Math.floor(wz / TILE);
            if (!free(cx, cz)) {
              ok = false;
              break;
            }
            cells.add(`${cx},${cz}`);
          }
          if (ok) return cells.size;
        }
      }
      return null;
    }
    case 'collapsed': {
      for (const sx of [-1, 1] as const) {
        for (const sz of [-1, 1] as const) {
          for (const inset of [0, 1]) {
            const cx = sx < 0 ? room.x + inset : room.x + room.w - 1 - inset;
            const cz = sz < 0 ? room.z + inset : room.z + room.h - 1 - inset;
            if (free(cx, cz)) return 1;
          }
        }
      }
      return null;
    }
    case 'deadend': {
      for (let z = room.z; z < room.z + room.h; z++) {
        for (let x = room.x; x < room.x + room.w; x++) {
          if (!free(x, z)) continue;
          if (
            tileAt(grid, x + 1, z) === Tile.Void ||
            tileAt(grid, x - 1, z) === Tile.Void ||
            tileAt(grid, x, z + 1) === Tile.Void ||
            tileAt(grid, x, z - 1) === Tile.Void
          ) {
            return 1;
          }
        }
      }
      return null;
    }
  }
}

/** Whether a room's structural feature can be built with the final reserved cells and door clearances. */
export function featureFeasible(
  grid: Uint8Array,
  room: Room,
  feature: RoomFeature,
  occupied: Set<string>,
  blocked: Set<string>,
): boolean {
  return featureClaimCount(grid, room, feature, occupied, blocked) !== null;
}

/**
 * Confirm every room's feature can be built against the final reserved cells.
 * When a planned feature cannot be built, pick another feasible feature in theme
 * preference order, keep at least six distinct features, and re-derive the identity
 * fields. props.ts still records any fallback that might happen at build time.
 */
function resolveRoomFeatures(
  grid: Uint8Array,
  rooms: Room[],
  reserved: Set<string>,
  seedNum: number,
  rng: RNG,
): void {
  const blocked = doorClearanceCells(rooms);
  const openIn = (room: Room): number => {
    let n = 0;
    for (let z = room.z; z < room.z + room.h; z++) {
      for (let x = room.x; x < room.x + room.w; x++) {
        if (tileAt(grid, x, z) !== Tile.Room) continue;
        if (x === room.cx && z === room.cz) continue;
        const key = `${x},${z}`;
        if (reserved.has(key) || blocked.has(key)) continue;
        n++;
      }
    }
    return n;
  };
  // A feature fits when it can be built and leaves at least one floor cell for a prop kit.
  const fits = (room: Room, feature: RoomFeature): boolean => {
    const claims = featureClaimCount(grid, room, feature, reserved, blocked);
    return claims !== null && openIn(room) - claims >= 1;
  };
  const counts = new Map<RoomFeature, number>();
  for (const r of rooms) counts.set(r.feature, (counts.get(r.feature) ?? 0) + 1);
  let changed = false;
  for (const room of rooms) {
    if (fits(room, room.feature)) continue;
    const prefs = FEATURE_PREFS[room.theme];
    const alternatives = [
      ...prefs.filter((f) => f !== room.feature),
      ...ROOM_FEATURES.filter((f) => f !== room.feature && !prefs.includes(f)),
    ];
    const sole = (counts.get(room.feature) ?? 0) <= 1;
    let best: RoomFeature | null = null;
    let bestScore = -Infinity;
    for (let i = 0; i < alternatives.length; i++) {
      const f = alternatives[i];
      if (!fits(room, f)) continue;
      const use = counts.get(f) ?? 0;
      let score = -use * 10 + (prefs.includes(f) ? 1 : 0) - i * 0.01;
      // Do not drop a feature only this room uses while the target is already in use.
      if (sole && use > 0) score -= 100;
      if (score > bestScore) {
        bestScore = score;
        best = f;
      }
    }
    if (!best) {
      // No alternative leaves kit space: take the buildable feature that claims the fewest cells.
      const buildable = alternatives
        .map((f) => ({ f, claims: featureClaimCount(grid, room, f, reserved, blocked) }))
        .filter((e): e is { f: RoomFeature; claims: number } => e.claims !== null)
        .sort((a, b) => a.claims - b.claims);
      best = buildable[0]?.f ?? null;
    }
    if (!best) continue;
    counts.set(room.feature, (counts.get(room.feature) ?? 1) - 1);
    room.feature = best;
    counts.set(best, (counts.get(best) ?? 0) + 1);
    changed = true;
  }
  // Restore feature diversity after substitutions: move duplicate rooms onto any missing
  // feature they can build, as long as their current feature stays represented.
  const distinct = new Set(rooms.map((r) => r.feature));
  for (let pass = 0; pass < ROOM_FEATURES.length; pass++) {
    let moved = false;
    for (const missing of ROOM_FEATURES) {
      if (distinct.has(missing)) continue;
      const hosts = rooms
        .filter((r) => (counts.get(r.feature) ?? 0) > 1 && fits(r, missing))
        .sort((a, b) => {
          // Prefer a host whose theme lists the missing feature earlier (keeps features on-theme).
          const pa = FEATURE_PREFS[a.theme].indexOf(missing);
          const pb = FEATURE_PREFS[b.theme].indexOf(missing);
          return pa - pb || (counts.get(b.feature) ?? 0) - (counts.get(a.feature) ?? 0);
        });
      if (hosts.length === 0) continue;
      const host = hosts[0];
      counts.set(host.feature, (counts.get(host.feature) ?? 1) - 1);
      host.feature = missing;
      counts.set(missing, (counts.get(missing) ?? 0) + 1);
      distinct.add(missing);
      changed = true;
      moved = true;
    }
    if (!moved) break;
  }
  if (changed) deriveRoomIdentity(rooms, seedNum, rng);
}

function carveCorridorBetween(grid: Uint8Array, rooms: RoomDraft[], a: number, b: number, rng: RNG, avoidRooms = false): boolean {
  const ra = rooms[a];
  const rb = rooms[b];
  const startX = ra.cx;
  const startZ = ra.cz;
  const endX = rb.cx;
  const endZ = rb.cz;
  const hFirst = rng() < 0.5;
  const path: Cell[] = [];
  let x = startX;
  let z = startZ;
  const pushPath = () => path.push({ x, z });
  if (hFirst) {
    while (x !== endX) {
      x += Math.sign(endX - x);
      pushPath();
    }
    while (z !== endZ) {
      z += Math.sign(endZ - z);
      pushPath();
    }
  } else {
    while (z !== endZ) {
      z += Math.sign(endZ - z);
      pushPath();
    }
    while (x !== endX) {
      x += Math.sign(endX - x);
      pushPath();
    }
  }
  if (avoidRooms) {
    for (const c of path) {
      if (tileAt(grid, c.x, c.z) === Tile.Room) {
        // Allow stepping out of the endpoints' own starting cell only.
        const isEndpointCell = (c.x === startX && c.z === startZ) || (c.x === endX && c.z === endZ);
        if (!isEndpointCell) return false;
      }
    }
  }
  for (const c of path) {
    if (!inGrid(c.x, c.z)) return false;
    if (tileAt(grid, c.x, c.z) === Tile.Void) grid[idx(c.x, c.z)] = Tile.Corridor;
  }
  return true;
}

function computeDoors(grid: Uint8Array, rooms: RoomDraft[]): void {
  for (const r of rooms) {
    r.doors = [];
    for (let z = r.z; z < r.z + r.h; z++) {
      for (let x = r.x; x < r.x + r.w; x++) {
        const t = tileAt(grid, x, z);
        // Archive door tiles still count as the archive's doorway after sealing.
        if (t !== Tile.Room && t !== Tile.ArchiveDoor) continue;
        const neighbours: Cell[] = [
          { x: x + 1, z },
          { x: x - 1, z },
          { x, z: z + 1 },
          { x, z: z - 1 },
        ];
        for (const n of neighbours) {
          if (tileAt(grid, n.x, n.z) === Tile.Corridor) {
            r.doors.push({ x, z, nx: n.x, nz: n.z });
          }
        }
      }
    }
  }
}

function allRoomsReachable(grid: Uint8Array, rooms: Room[], startId: number, skipId: number, allowArchiveDoor: boolean): boolean {
  const start = rooms[startId];
  const dist = bfsGrid(grid, start.cx, start.cz, allowArchiveDoor);
  for (const r of rooms) {
    if (r.id === skipId) continue;
    if (dist[idx(r.cx, r.cz)] === BFS_INF) return false;
  }
  return true;
}

function generateAttempt(seedNum: number, rng: RNG): Omit<Layout, 'seed' | 'meta' | 'hash'> {
  // 1. BSP leaves and rooms.
  const leaves = splitLeaves(rng);
  if (leaves.length < 8) throw new GenerationError('not enough leaves');
  const rooms: RoomDraft[] = leaves.map((leaf, i) => makeRoomDraft(i, leaf, rng));
  const grid = new Uint8Array(GRID * GRID);
  for (const r of rooms) {
    for (let z = r.z; z < r.z + r.h; z++) {
      for (let x = r.x; x < r.x + r.w; x++) grid[idx(x, z)] = Tile.Room;
    }
  }

  // 2. BSP tree corridors.
  const connectTrees = (indices: number[]): void => {
    if (indices.length <= 1) return;
    const mid = Math.floor(indices.length / 2);
    const left = indices.slice(0, mid);
    const right = indices.slice(mid);
    connectTrees(left);
    connectTrees(right);
    const a = pick(rng, left);
    const b = pick(rng, right);
    carveCorridorBetween(grid, rooms, a, b, rng);
  };
  const order = shuffle(rng, rooms.map((r) => r.id));
  connectTrees(order);

  // 3. Extra loops that do not cross unrelated rooms.
  let loops = 0;
  const wantedLoops = int(rng, 2, 3);
  for (let attempt = 0; attempt < 40 && loops < wantedLoops; attempt++) {
    const a = int(rng, 0, rooms.length - 1);
    const b = int(rng, 0, rooms.length - 1);
    if (a === b) continue;
    const ra = rooms[a];
    const rb = rooms[b];
    const d = Math.hypot(ra.cx - rb.cx, ra.cz - rb.cz);
    if (d < 5 || d > 12) continue;
    // Copy grid so a rejected loop changes nothing.
    const copy = grid.slice();
    if (carveCorridorBetween(copy, rooms, a, b, rng, true)) {
      grid.set(copy);
      loops++;
    }
  }

  // 4. Doors and first connectivity check.
  computeDoors(grid, rooms);
  let startRoom = rooms[0];
  const bottomRooms = rooms.slice().sort((a, b) => b.cz - a.cz);
  const startPool = bottomRooms.slice(0, Math.min(3, bottomRooms.length));
  startRoom = pick(rng, startPool);
  const startRoomId = startRoom.id;
  const startDist = bfsGrid(grid, startRoom.cx, startRoom.cz, false);
  for (const r of rooms) {
    if (startDist[idx(r.cx, r.cz)] === BFS_INF) throw new GenerationError('base layout disconnected');
  }

  // 5. Farthest-point objectives: breaker then 3 beacons.
  const roomDist = (id: number): number => startDist[idx(rooms[id].cx, rooms[id].cz)];
  const others = rooms.filter((r) => r.id !== startRoomId);
  const sortedByDist = others.slice().sort((a, b) => roomDist(b.id) - roomDist(a.id));
  const breakerRoom = pick(rng, sortedByDist.slice(0, Math.min(3, sortedByDist.length)));
  if (breakerRoom.doors.length < 1) throw new GenerationError('breaker room has no door');

  const gridDist = (ax: number, az: number, bx: number, bz: number): number => {
    // Use a BFS restricted only for speed: approximate with corridor-aware path through startDist grid fallback.
    const d = bfsGrid(grid, ax, az, false);
    return d[idx(bx, bz)] === BFS_INF ? 9999 : d[idx(bx, bz)];
  };
  const beaconRooms: RoomDraft[] = [];
  const beaconCandidates = others.filter((r) => r.id !== breakerRoom.id);
  const firstBeacon = pick(
    rng,
    beaconCandidates
      .slice()
      .sort((a, b) => roomDist(b.id) - roomDist(a.id))
      .slice(0, Math.min(3, beaconCandidates.length)),
  );
  beaconRooms.push(firstBeacon);
  while (beaconRooms.length < 3) {
    let bestScore = -1;
    let best: RoomDraft[] = [];
    for (const r of beaconCandidates) {
      if (beaconRooms.some((b) => b.id === r.id)) continue;
      let minD = roomDist(r.id);
      for (const b of beaconRooms) minD = Math.min(minD, gridDist(r.cx, r.cz, b.cx, b.cz));
      if (minD > bestScore) {
        bestScore = minD;
        best = [r];
      } else if (minD === bestScore) {
        best.push(r);
      }
    }
    if (best.length === 0) throw new GenerationError('not enough beacon rooms');
    beaconRooms.push(pick(rng, best));
  }
  const beaconRoomIds = beaconRooms.map((r) => r.id);
  if (new Set([startRoomId, breakerRoom.id, ...beaconRoomIds]).size !== 5) {
    throw new GenerationError('objective rooms not distinct');
  }

  // 6. Archive candidate: seal all its doorways and prove other rooms stay connected.
  const excluded = new Set<number>([startRoomId, breakerRoom.id, ...beaconRoomIds]);
  const archivePool = rooms
    .filter((r) => !excluded.has(r.id) && r.doors.length >= 1)
    .sort((a, b) => a.doors.length - b.doors.length || b.wz - a.wz);
  let chosenArchive: CandidateArchive | null = null;
  for (const cand of archivePool) {
    const sealed = grid.slice();
    const doorSpecs: ArchiveDoorSpec[] = [];
    let valid = true;
    for (const door of cand.doors) {
      sealed[idx(door.x, door.z)] = Tile.ArchiveDoor;
      const bx = ((door.x + door.nx) / 2 + 0.5) * TILE;
      const bz = ((door.z + door.nz) / 2 + 0.5) * TILE;
      const fx = Math.sign(door.nx - door.x);
      const fz = Math.sign(door.nz - door.z);
      doorSpecs.push({
        cx: door.x,
        cz: door.z,
        nx: door.nx,
        nz: door.nz,
        x: bx,
        z: bz,
        rot: Math.atan2(fx, fz),
        keypadX: bx + fx * 0.42,
        keypadZ: bz + fz * 0.42,
      });
    }
    // All other rooms must remain reachable without entering the archive.
    if (!allRoomsReachable(sealed, rooms, startRoomId, cand.id, false)) valid = false;
    // Corridor in front of every archive door must be reachable.
    if (valid) {
      const d = bfsGrid(sealed, startRoom.cx, startRoom.cz, false);
      for (const door of cand.doors) {
        if (d[idx(door.nx, door.nz)] === BFS_INF) valid = false;
      }
    }
    // With archive doors unlocked, the archive must be reachable.
    if (valid) {
      const dOpen = bfsGrid(sealed, startRoom.cx, startRoom.cz, true);
      if (dOpen[idx(cand.cx, cand.cz)] === BFS_INF) valid = false;
    }
    if (valid) {
      chosenArchive = { roomId: cand.id, grid: sealed, doors: doorSpecs };
      break;
    }
  }
  if (!chosenArchive) throw new GenerationError('no valid archive room');
  grid.set(chosenArchive.grid);
  const archiveRoomId = chosenArchive.roomId;
  const archiveRoom = rooms[archiveRoomId];

  // 7. Themes: key rooms first, extras guarantee every theme and usually a second intake room.
  const beaconThemeOrder: Theme[] = ['lab', 'hydro', 'dorm'];
  startRoom.theme = 'intake';
  breakerRoom.theme = 'utility';
  beaconRooms.forEach((r, i) => {
    r.theme = beaconThemeOrder[i];
  });
  archiveRoom.theme = 'chapel';
  const extras = rooms.filter((r) => !excluded.has(r.id) && r.id !== archiveRoomId);
  const extraThemes: Theme[] = ['chapel'];
  if (extras.length >= 2) extraThemes.push(chance(rng, 0.55) ? 'intake' : pick(rng, THEMES));
  while (extraThemes.length < extras.length) extraThemes.push(pick(rng, THEMES));
  extras.forEach((r, i) => {
    r.theme = extraThemes[i];
  });

  // 8. Names.
  const usedNames: Record<Theme, Set<string>> = {
    intake: new Set(),
    lab: new Set(),
    hydro: new Set(),
    dorm: new Set(),
    chapel: new Set(),
    utility: new Set(),
  };
  for (const r of rooms) {
    if (r.id === startRoomId) r.name = 'Intake · Lift';
    else if (r.id === breakerRoom.id) r.name = 'Power & Bus';
    else if (r.id === archiveRoomId) r.name = 'Sealed Archive';
    else {
      const names = THEME_NAMES[r.theme];
      const available = names.filter((n) => !usedNames[r.theme].has(n));
      const name = available.length > 0 ? pick(rng, available) : `${names[0]} ${r.id}`;
      usedNames[r.theme].add(name);
      r.name = name;
    }
  }

  // 8b. Per-room identity: shape, feature, height, atmosphere, event text, seed, prop plan.
  applyRoomIdentity(grid, rooms, seedNum, rng);

  // 9. Placement.
  const placer = new Placer(grid, rooms);
  // Spawn cell (center of start room) stays free.
  const spawnX = startRoom.cx;
  const spawnZ = startRoom.cz;
  placer.reserve(spawnX, spawnZ);
  const spawnWorld = cellCenter(spawnX, spawnZ);

  const liftSpot = placer.wallSpot(startRoom, rng);
  const breakerSpot = placer.wallSpot(breakerRoom, rng);
  const liftDirX = Math.sin(liftSpot.rot);
  const liftDirZ = Math.cos(liftSpot.rot);
  const startYaw = Math.atan2(-(spawnWorld.x - liftSpot.x), -(spawnWorld.z - liftSpot.z));

  const beacons: BeaconSpec[] = beaconRooms.map((r, i) => {
    const s = placer.floorSpot(r, rng);
    return { ...s, index: i, label: `BEACON 0${i + 1}` };
  });

  const archiveCoreSpot = placer.floorSpot(archiveRoom, rng);

  const echoes: EchoSpec[] = [];
  const echoThemes: Theme[] = THEMES.filter((theme) => {
    if (theme === 'intake' && archiveRoom.theme === 'intake') return false;
    return rooms.some((r) => r.theme === theme && r.id !== startRoomId && r.id !== archiveRoomId);
  });
  for (const theme of echoThemes) {
    const themeHosts = rooms.filter((r) => r.theme === theme && r.id !== startRoomId && r.id !== archiveRoomId);
    const openHosts = themeHosts.filter((r) => placer.canFit(r));
    const hosts = openHosts.length > 0 ? openHosts : themeHosts;
    if (hosts.length === 0) continue;
    const host = pick(rng, hosts);
    const spot = placer.floorSpot(host, rng);
    const content: EchoContent = ECHO_CONTENT[theme];
    echoes.push({
      ...spot,
      id: `echo-${theme}`,
      theme,
      title: content.title,
      log: content.log,
      prompt: content.prompt,
    });
  }

  // 10. Notes.
  const code = String(int(rng, 1000, 9999));
  const noteCounts = new Map<number, number>();
  const addNote = (type: NoteType, room: Room): NoteSpec => {
    const spot = placer.floorSpot(room, rng);
    const content = noteContent(type, code);
    noteCounts.set(room.id, (noteCounts.get(room.id) ?? 0) + 1);
    return {
      ...spot,
      id: `note-${type}`,
      type,
      title: content.title,
      kicker: content.kicker,
      body: content.body,
    };
  };
  const noteRooms = rooms.filter((r) => r.id !== archiveRoomId);
  const pickNoteRoom = (): Room => {
    const open = noteRooms.filter((r) => placer.canFit(r));
    const pool = open.length > 0 ? open : noteRooms;
    const eligible = pool.filter((r) => (noteCounts.get(r.id) ?? 0) < 2);
    return pick(rng, eligible.length > 0 ? eligible : pool);
  };
  const notes: NoteSpec[] = [];
  notes.push(addNote('protocol', startRoom));
  notes.push(addNote('archive_core', archiveRoom));
  notes.push(addNote('incident', breakerRoom));
  notes.push(addNote('archive_code', pickNoteRoom()));
  notes.push(addNote('history', pickNoteRoom()));
  notes.push(addNote('still', pickNoteRoom()));
  notes.push(addNote('survive', pickNoteRoom()));
  if (chance(rng, 0.78)) notes.push(addNote('handwritten', pickNoteRoom()));

  // 11. Caches.
  const cacheCount = int(rng, 3, 4);
  const caches: CacheSpec[] = [];
  const cacheSpot = placer.floorSpot(startRoom, rng);
  caches.push({ ...cacheSpot, id: 'cache-0' });
  const cacheRooms = shuffle(
    rng,
    rooms.filter((r) => r.id !== archiveRoomId && r.id !== startRoomId && placer.canFit(r)),
  );
  if (cacheRooms.length === 0) {
    cacheRooms.push(...rooms.filter((r) => r.id !== archiveRoomId && r.id !== startRoomId));
  }
  for (let i = 0; i < cacheCount - 1; i++) {
    const room = cacheRooms[i % cacheRooms.length];
    const spot = placer.floorSpot(room, rng);
    caches.push({ ...spot, id: `cache-${i + 1}` });
  }

  // 12. Lockers.
  const lockerWanted = int(rng, 5, 8);
  const lockers: LockerSpec[] = [];
  const lockerRoomOrder = shuffle(
    rng,
    rooms.filter((r) => r.id !== archiveRoomId).flatMap((r) => [r, r, r]),
  );
  for (const room of lockerRoomOrder) {
    if (lockers.length >= lockerWanted) break;
    const inRoom = lockers.filter((l) => l.roomId === room.id).length;
    if (inRoom >= 2) continue;
    if (!placer.canFit(room)) continue;
    const spot = placer.wallSpot(room, rng, true);
    lockers.push({ ...spot, id: `locker-${lockers.length}` });
  }

  // 13. Feature feasibility against the final reserved cells, so every declared feature builds.
  resolveRoomFeatures(grid, rooms, placer.reserved, seedNum, rng);

  return {
    seedNum,
    grid,
    rooms: rooms as Room[],
    startRoomId,
    breakerRoomId: breakerRoom.id,
    beaconRoomIds,
    archiveRoomId,
    spawn: { x: spawnWorld.x, z: spawnWorld.z, yaw: startYaw },
    lift: { ...liftSpot, prompt: 'Extraction lift' },
    breaker: { ...breakerSpot, prompt: 'Distribution board' },
    beacons,
    archive: {
      roomId: archiveRoomId,
      doors: chosenArchive.doors,
      code,
      core: { ...archiveCoreSpot, prompt: 'Anomaly core' },
      unlocked: false,
    },
    echoes,
    notes,
    caches,
    lockers,
    reserved: Array.from(placer.reserved),
  };
}

/** Room cells an anchor placement must leave free for the structural feature and a prop kit. */
const PROPS_KEEP_OPEN = 5;

class Placer {
  readonly reserved = new Set<string>();
  private readonly blocked = new Set<string>();
  private readonly roomMap: Map<number, Room>;
  /** Extra 'reserved while searching' key for the open wallSpot call. */
  private openFloorKey: string | null = null;

  constructor(private readonly grid: Uint8Array, rooms: Room[]) {
    this.roomMap = new Map(rooms.map((r) => [r.id, r]));
    // Doorways and their wall neighbours stay clear so no prop ever blocks a route.
    for (const key of doorClearanceCells(rooms)) this.blocked.add(key);
  }

  reserve(cx: number, cz: number): boolean {
    const key = `${cx},${cz}`;
    if (this.reserved.has(key)) return false;
    this.reserved.add(key);
    return true;
  }

  private room(id: number): Room {
    const r = this.roomMap.get(id);
    if (!r) throw new GenerationError(`unknown room ${id}`);
    return r;
  }

  private isRoomCell(r: Room, x: number, z: number): boolean {
    return x >= r.x && x < r.x + r.w && z >= r.z && z < r.z + r.h && tileAt(this.grid, x, z) === Tile.Room;
  }

  /** Room floor cells that are free, not door-cleared and not the center: space left for props and kits. */
  private openCount(r: Room): number {
    let n = 0;
    for (let z = r.z; z < r.z + r.h; z++) {
      for (let x = r.x; x < r.x + r.w; x++) {
        if (!this.isRoomCell(r, x, z)) continue;
        if (x === r.cx && z === r.cz) continue;
        const key = `${x},${z}`;
        if (this.reserved.has(key) || this.blocked.has(key)) continue;
        n++;
      }
    }
    return n;
  }

  /** True when the room can host one more anchor and still keep PROPS_KEEP_OPEN cells free. */
  canFit(roomOrId: Room | number): boolean {
    const r = typeof roomOrId === 'number' ? this.room(roomOrId) : roomOrId;
    return this.openCount(r) > PROPS_KEEP_OPEN;
  }

  private usable(r: Room, allowBlocked = false): Cell[] {
    const out: Cell[] = [];
    for (let z = r.z; z < r.z + r.h; z++) {
      for (let x = r.x; x < r.x + r.w; x++) {
        if (!this.isRoomCell(r, x, z)) continue;
        const key = `${x},${z}`;
        if (this.reserved.has(key)) continue;
        if (!allowBlocked && this.blocked.has(key)) continue;
        out.push({ x, z });
      }
    }
    // Anchors must leave room for the structural feature and at least one prop kit.
    if (!allowBlocked && out.length > 0 && !this.canFit(r)) return [];
    return out;
  }

  floorSpot(roomOrId: Room | number, rng: RNG, rot?: number): Spot {
    const r = typeof roomOrId === 'number' ? this.room(roomOrId) : roomOrId;
    let cells = this.usable(r);
    if (cells.length === 0) cells = this.usable(r, true);
    if (cells.length === 0) {
      throw new GenerationError(`room ${r.id} (${r.name}) has no free cell for a floor spot`);
    }
    const c = pick(rng, cells);
    this.reserve(c.x, c.z);
    const p = cellCenter(c.x, c.z);
    const jx = range(rng, -0.16, 0.16);
    const jz = range(rng, -0.16, 0.16);
    let rotY: number;
    if (rot !== undefined) rotY = rot;
    else {
      // Face the room center so props read from the main approach.
      rotY = Math.atan2(r.wx - (p.x + jx), r.wz - (p.z + jz));
    }
    return { x: p.x + jx, z: p.z + jz, rot: rotY, roomId: r.id, cellX: c.x, cellZ: c.z };
  }

  wallSpot(roomOrId: Room | number, rng: RNG, quiet = false): WallSpot {
    const r = typeof roomOrId === 'number' ? this.room(roomOrId) : roomOrId;
    const candidates: { x: number; z: number; sides: ('n' | 'e' | 's' | 'w')[] }[] = [];
    for (let z = r.z; z < r.z + r.h; z++) {
      for (let x = r.x; x < r.x + r.w; x++) {
        if (!this.isRoomCell(r, x, z)) continue;
        const key = `${x},${z}`;
        if (this.reserved.has(key) || this.blocked.has(key)) continue;
        const sides: ('n' | 'e' | 's' | 'w')[] = [];
        if (x === r.x) sides.push('w');
        if (x === r.x + r.w - 1) sides.push('e');
        if (z === r.z) sides.push('n');
        if (z === r.z + r.h - 1) sides.push('s');
        if (sides.length > 0) candidates.push({ x, z, sides });
      }
    }
    if (candidates.length === 0) {
      // Extremely small rooms: fall back to a free cell facing the center.
      const s = this.floorSpot(r, rng);
      return { ...s, side: 'free' };
    }
    const c = pick(rng, candidates);
    const side = pick(rng, c.sides);
    this.reserve(c.x, c.z);
    const p = cellCenter(c.x, c.z);
    const inset = 0.34;
    let x = p.x;
    let z = p.z;
    let rot = 0;
    if (side === 'w') {
      x = r.minX + inset;
      rot = Math.PI / 2;
    } else if (side === 'e') {
      x = r.maxX - inset;
      rot = -Math.PI / 2;
    } else if (side === 'n') {
      z = r.minZ + inset;
      rot = 0;
    } else {
      z = r.maxZ - inset;
      rot = Math.PI;
    }
    // Quiet lockers and fixed wall props never jitter.
    const jitter = quiet ? 0 : range(rng, -0.18, 0.18);
    if (side === 'w' || side === 'e') z += jitter;
    else x += jitter;
    return { x, z, rot, side, roomId: r.id, cellX: c.x, cellZ: c.z };
  }
}

function layoutHash(grid: Uint8Array, spots: Array<{ x: number; z: number }>): string {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < grid.length; i++) {
    h ^= grid[i];
    h = Math.imul(h, 16777619);
  }
  for (const s of spots) {
    const v = Math.round(s.x * 100) + Math.round(s.z * 100) * 100000;
    h ^= v;
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(16).padStart(8, '0');
}

export function generateLayout(seedInput: string): Layout {
  const seed = seedInput.trim().toUpperCase() || 'BLACKWATER';
  const baseNum = hashString(`LAST-RETURN::${seed}`);
  const metaRng = mulberry32(hashString(`META::${seed}`));
  const meta = buildSiteMeta(metaRng);
  let lastError: unknown = null;
  // Retry with deterministic sub-seeds if a layout hits a geometric corner case.
  for (let attempt = 0; attempt < 24; attempt++) {
    const seedNum = (baseNum + Math.imul(attempt, 0x9e3779b1)) >>> 0;
    const rng = mulberry32(seedNum);
    try {
      const partial = generateAttempt(seedNum, rng);
      const spots = [
        partial.spawn,
        partial.lift,
        partial.breaker,
        ...partial.beacons,
        partial.archive.core,
        ...partial.echoes,
        ...partial.notes,
        ...partial.caches,
        ...partial.lockers,
      ];
      const hash = layoutHash(partial.grid, spots);
      return { ...partial, seed, seedNum, meta, hash };
    } catch (err) {
      lastError = err;
    }
  }
  throw new Error(`Could not generate a valid site for seed ${seed}: ${String(lastError)}`);
}
