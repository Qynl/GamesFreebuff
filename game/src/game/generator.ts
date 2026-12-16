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
  type EchoContent,
  type NoteType,
  type SiteMeta,
  type Theme,
} from './lore';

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
  };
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
        if (tileAt(grid, x, z) !== Tile.Room) continue;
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
    const hosts = rooms.filter((r) => r.theme === theme && r.id !== startRoomId && r.id !== archiveRoomId);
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
    const eligible = noteRooms.filter((r) => (noteCounts.get(r.id) ?? 0) < 2);
    return pick(rng, eligible.length > 0 ? eligible : noteRooms);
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
    rooms.filter((r) => r.id !== archiveRoomId && r.id !== startRoomId),
  );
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
    const spot = placer.wallSpot(room, rng, true);
    lockers.push({ ...spot, id: `locker-${lockers.length}` });
  }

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

class Placer {
  readonly reserved = new Set<string>();
  private readonly blocked = new Set<string>();
  private readonly roomMap: Map<number, Room>;
  /** Extra 'reserved while searching' key for the open wallSpot call. */
  private openFloorKey: string | null = null;

  constructor(private readonly grid: Uint8Array, rooms: Room[]) {
    this.roomMap = new Map(rooms.map((r) => [r.id, r]));
    // Doorways and their neighbours stay clear so no prop ever blocks a route.
    for (const r of rooms) {
      for (const door of r.doors) {
        for (let dz = -1; dz <= 1; dz++) {
          for (let dx = -1; dx <= 1; dx++) {
            this.blocked.add(`${door.x + dx},${door.z + dz}`);
          }
        }
      }
    }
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
