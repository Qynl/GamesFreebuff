/** Static architecture and themed prop kits. Adds merged geometry plus simple AABB colliders. */

import * as THREE from 'three';
import {
  type ArchiveDoorSpec,
  type BeaconSpec,
  type CacheSpec,
  type EchoSpec,
  type Layout,
  type LockerSpec,
  type NoteSpec,
  type Room,
  type RoomFeature,
  type Spot,
  Tile,
  type WallSpot,
  CORRIDOR_H,
  FEATURE_PREFS,
  GRID,
  ROOM_FEATURES,
  ROOM_H,
  TILE,
  WALL_T,
  cellCenter,
  doorClearanceCells,
  planRoomProps,
  roomCells,
  tileAt,
} from './generator';
import { FEATURE_LABEL, THEME_LABEL, type Theme } from './lore';
import { type BucketKey, WorldBuilder, makeLabelPlane } from './geometry';
import { makeLabelTexture } from './textures';
import { chance, mulberry32, pick, range, type RNG } from './rng';

const PI = Math.PI;
const HALF = PI / 2;

// ---------------------------------------------------------------------------
// Local-space helpers
// ---------------------------------------------------------------------------

function localXZ(spot: Spot, lx: number, lz: number): [number, number] {
  const c = Math.cos(spot.rot);
  const s = Math.sin(spot.rot);
  return [spot.x + lx * c + lz * s, spot.z - lx * s + lz * c];
}

function lb(
  b: WorldBuilder,
  key: BucketKey,
  spot: Spot,
  w: number,
  h: number,
  d: number,
  lx: number,
  ly: number,
  lz: number,
  opts: { ry?: number; uv?: number; collide?: boolean; tag?: string } = {},
): [number, number] {
  const [x, z] = localXZ(spot, lx, lz);
  b.addBox(key, w, h, d, x, ly, z, { uv: opts.uv ?? 0.55, ry: spot.rot + (opts.ry ?? 0), collide: opts.collide, tag: opts.tag });
  return [x, z];
}

function lcyl(
  b: WorldBuilder,
  key: BucketKey,
  spot: Spot,
  rTop: number,
  rBot: number,
  h: number,
  radial: number,
  lx: number,
  ly: number,
  lz: number,
  opts: { rx?: number; rz?: number; ry?: number; uv?: number; collide?: boolean; open?: boolean } = {},
): [number, number] {
  const [x, z] = localXZ(spot, lx, lz);
  b.addCylinder(key, rTop, rBot, h, radial, x, ly, z, {
    rx: opts.rx,
    rz: opts.rz,
    ry: spot.rot + (opts.ry ?? 0),
    uv: opts.uv ?? 0.6,
    collide: opts.collide,
    open: opts.open,
  });
  return [x, z];
}

function lbeam(
  b: WorldBuilder,
  key: BucketKey,
  spot: Spot,
  r: number,
  lx1: number,
  ly1: number,
  lz1: number,
  lx2: number,
  ly2: number,
  lz2: number,
  radial = 6,
): void {
  const [x1, z1] = localXZ(spot, lx1, lz1);
  const [x2, z2] = localXZ(spot, lx2, lz2);
  b.addBeam(key, r, x1, ly1, z1, x2, ly2, z2, radial);
}

function colliderAt(b: WorldBuilder, spot: Spot, w: number, d: number, lx = 0, lz = 0, y0 = 0, y1 = 2, tag = ''): void {
  const [x, z] = localXZ(spot, lx, lz);
  const c = Math.abs(Math.cos(spot.rot));
  const s = Math.abs(Math.sin(spot.rot));
  const hx = (c * w + s * d) / 2;
  const hz = (s * w + c * d) / 2;
  b.colliders.push({ minX: x - hx, maxX: x + hx, minZ: z - hz, maxZ: z + hz, minY: y0, maxY: y1, tag });
}

function wallSpotFromCell(room: Room, cell: { x: number; z: number }, side: 'n' | 'e' | 's' | 'w', inset: number): WallSpot {
  const p = cellCenter(cell.x, cell.z);
  if (side === 'w') return { x: room.minX + inset, z: p.z, rot: HALF, side, roomId: room.id, cellX: cell.x, cellZ: cell.z };
  if (side === 'e') return { x: room.maxX - inset, z: p.z, rot: -HALF, side, roomId: room.id, cellX: cell.x, cellZ: cell.z };
  if (side === 'n') return { x: p.x, z: room.minZ + inset, rot: 0, side, roomId: room.id, cellX: cell.x, cellZ: cell.z };
  return { x: p.x, z: room.maxZ - inset, rot: PI, side, roomId: room.id, cellX: cell.x, cellZ: cell.z };
}

// ---------------------------------------------------------------------------
// Architecture: floors, ceilings, walls, pipes, door frames
// ---------------------------------------------------------------------------

const THEME_WALL: Record<Theme, BucketKey> = {
  intake: 'plaster',
  lab: 'plasterLab',
  hydro: 'plasterHydro',
  dorm: 'plasterDorm',
  chapel: 'plasterChapel',
  utility: 'plasterUtility',
};

export function buildArchitecture(b: WorldBuilder, layout: Layout): void {
  const grid = layout.grid;
  const dirs: Array<[number, number]> = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ];
  // Upper walls and ceiling height are per room: every room has its own volume and finish.
  const wallBucket = new Array<BucketKey>(GRID * GRID).fill('plaster');
  const ceilOf = new Float32Array(GRID * GRID).fill(ROOM_H);
  for (const room of layout.rooms) {
    for (let z = room.z; z < room.z + room.h; z++) {
      for (let x = room.x; x < room.x + room.w; x++) {
        if (x >= 0 && z >= 0 && x < GRID && z < GRID) {
          wallBucket[z * GRID + x] = THEME_WALL[room.theme];
          ceilOf[z * GRID + x] = room.ceiling;
        }
      }
    }
  }
  for (let z = 0; z < GRID; z++) {
    for (let x = 0; x < GRID; x++) {
      const t = tileAt(grid, x, z);
      if (t === 0) continue;
      const h = t === 2 ? CORRIDOR_H : ceilOf[z * GRID + x];
      const upperKey: BucketKey = t === 2 ? 'plaster' : wallBucket[z * GRID + x];
      const { x: wx, z: wz } = cellCenter(x, z);
      b.addBox('floor', TILE, 0.08, TILE, wx, -0.04, wz, { uv: 0.29 });
      b.addBox('ceiling', TILE, 0.12, TILE, wx, h + 0.06, wz, { uv: 0.22 });

      // Corridor ribs every second tile.
      if (t === 2 && ((x + z) & 1) === 0) {
        const alongX = tileAt(grid, x + 1, z) === 2 || tileAt(grid, x - 1, z) === 2;
        if (alongX) b.addBox('darkMetal', 0.18, 0.24, TILE - 0.3, wx, h - 0.14, wz, { uv: 0.6 });
        else b.addBox('darkMetal', TILE - 0.3, 0.24, 0.18, wx, h - 0.14, wz, { uv: 0.6 });
      }

      for (const [dx, dz] of dirs) {
        const n = tileAt(grid, x + dx, z + dz);
        if (n !== 0) continue;
        const lowerH = 1.18;
        const upperH = h - lowerH;
        if (dx !== 0) {
          const bx = wx + dx * (TILE / 2);
          const cx = bx + dx * (WALL_T / 2);
          b.addBox('concrete', WALL_T, lowerH, TILE + 0.02, cx, lowerH / 2, wz, { uv: 0.3 });
          b.addBox(upperKey, WALL_T, upperH, TILE + 0.02, cx, lowerH + upperH / 2, wz, { uv: 0.3 });
          const fx = bx - dx * 0.03;
          b.addBox('trimMetal', 0.06, 0.09, TILE, fx, lowerH, wz, { uv: 0.6 });
          b.addBox('darkMetal', 0.075, 0.24, TILE, fx, 0.12, wz, { uv: 0.6 });
          if (t === 2) {
            const px = bx - dx * 0.16;
            b.addCylinder('rust', 0.056, 0.056, TILE + 0.04, 7, px, 2.57, wz, { rx: HALF, uv: 0.6 });
            b.addCylinder('trimMetal', 0.035, 0.035, TILE + 0.04, 6, bx - dx * 0.11, 2.75, wz, { rx: HALF, uv: 0.6 });
            // Pipe collars
            b.addCylinder('darkMetal', 0.075, 0.075, 0.05, 8, px, 2.57, wz - 1.2, { rx: HALF, uv: 0.8 });
            b.addCylinder('darkMetal', 0.075, 0.075, 0.05, 8, px, 2.57, wz + 1.2, { rx: HALF, uv: 0.8 });
          } else {
            // Vertical conduit in rooms.
            b.addCylinder('rust', 0.045, 0.045, h - 0.1, 6, bx - dx * 0.1, h / 2, wz + (Math.random() < -1 ? 0 : 0), { uv: 0.6 });
          }
        } else {
          const bz = wz + dz * (TILE / 2);
          const cz = bz + dz * (WALL_T / 2);
          b.addBox('concrete', TILE + 0.02, lowerH, WALL_T, wx, lowerH / 2, cz, { uv: 0.3 });
          b.addBox(upperKey, TILE + 0.02, upperH, WALL_T, wx, lowerH + upperH / 2, cz, { uv: 0.3 });
          const fz = bz - dz * 0.03;
          b.addBox('trimMetal', TILE, 0.09, 0.06, wx, lowerH, fz, { uv: 0.6 });
          b.addBox('darkMetal', TILE, 0.24, 0.075, wx, 0.12, fz, { uv: 0.6 });
          if (t === 2) {
            const pz = bz - dz * 0.16;
            b.addCylinder('rust', 0.056, 0.056, TILE + 0.04, 7, wx, 2.57, pz, { rz: HALF, uv: 0.6 });
            b.addCylinder('trimMetal', 0.035, 0.035, TILE + 0.04, 6, wx, 2.75, bz - dz * 0.11, { rz: HALF, uv: 0.6 });
            b.addCylinder('darkMetal', 0.075, 0.075, 0.05, 8, wx - 1.2, 2.57, pz, { rz: HALF, uv: 0.8 });
            b.addCylinder('darkMetal', 0.075, 0.075, 0.05, 8, wx + 1.2, 2.57, pz, { rz: HALF, uv: 0.8 });
          }
        }
      }
    }
  }

  // Door frames, lintels and hazard thresholds. Lintels fill up to the room's own ceiling.
  for (const room of layout.rooms) {
    const lintelH = Math.max(0.1, room.ceiling - 2.86);
    const lintelKey: BucketKey = THEME_WALL[room.theme];
    for (const d of room.doors) {
      if (tileAt(grid, d.x, d.z) === 3) continue; // archive gets its own frame
      const dx = Math.sign(d.nx - d.x);
      const dz = Math.sign(d.nz - d.z);
      const bx = ((d.x + d.nx) / 2 + 0.5) * TILE;
      const bz = ((d.z + d.nz) / 2 + 0.5) * TILE;
      if (dx !== 0) {
        for (const sz of [-1, 1]) b.addBox('darkMetal', 0.44, 2.62, 0.3, bx, 1.31, bz + sz * (TILE / 2 - 0.14), { uv: 0.6 });
        b.addBox('hazard', 0.46, 0.18, TILE - 0.5, bx, 2.68, bz, { uv: 0.9 });
        b.addBox(lintelKey, 0.28, lintelH, TILE, bx, 2.86 + lintelH / 2, bz, { uv: 0.4 });
        b.addBox('hazard', 0.56, 0.025, TILE - 0.34, bx, 0.025, bz, { uv: 0.8 });
      } else {
        for (const sx of [-1, 1]) b.addBox('darkMetal', 0.3, 2.62, 0.44, bx + sx * (TILE / 2 - 0.14), 1.31, bz, { uv: 0.6 });
        b.addBox('hazard', TILE - 0.5, 0.18, 0.46, bx, 2.68, bz, { uv: 0.9 });
        b.addBox(lintelKey, TILE, lintelH, 0.28, bx, 2.86 + lintelH / 2, bz, { uv: 0.4 });
        b.addBox('hazard', TILE - 0.34, 0.025, 0.56, bx, 0.025, bz, { uv: 0.8 });
      }
    }
  }
}

// ---------------------------------------------------------------------------
// Interactive anchor props
// ---------------------------------------------------------------------------

/** Where the world should put the dynamic beacon lamp. */
export function beaconLampPosition(spot: BeaconSpec): [number, number, number] {
  const [x, z] = localXZ(spot, 0.08, 0.08);
  return [x, 1.56, z];
}

function buildLift(b: WorldBuilder, s: WallSpot): void {
  // Frame and header.
  lb(b, 'darkMetal', s, 2.95, 0.26, 0.38, 0, 2.36, 0.02);
  lb(b, 'trimMetal', s, 2.78, 0.06, 0.06, 0, 2.2, 0.2);
  lb(b, 'darkMetal', s, 0.28, 2.44, 0.38, -1.28, 1.22, 0.02);
  lb(b, 'hazard', s, 0.3, 2.44, 0.385, -1.28, 1.22, 0.022);
  lb(b, 'darkMetal', s, 0.28, 2.44, 0.38, 1.28, 1.22, 0.02);
  lb(b, 'hazard', s, 0.3, 2.44, 0.385, 1.28, 1.22, 0.022);
  // Sliding panels.
  lb(b, 'greenMetal', s, 1.12, 2.14, 0.1, -0.56, 1.09, 0.06);
  lb(b, 'greenMetal', s, 1.12, 2.14, 0.1, 0.56, 1.09, 0.06);
  lb(b, 'trimMetal', s, 0.045, 2.14, 0.13, 0, 1.09, 0.07);
  lb(b, 'hazard', s, 2.12, 0.16, 0.02, 0, 0.22, 0.12);
  lb(b, 'trimMetal', s, 1.9, 0.05, 0.05, 0, 1.7, 0.12);
  // Call button column.
  lb(b, 'plastic', s, 0.24, 0.46, 0.08, 1.58, 1.32, 0.1);
  lcyl(b, 'trimMetal', s, 0.055, 0.055, 0.04, 12, 1.58, 1.44, 0.15, { rx: HALF });
  lcyl(b, 'darkMetal', s, 0.055, 0.055, 0.04, 12, 1.58, 1.22, 0.15, { rx: HALF });
  colliderAt(b, s, 2.8, 0.34, 0, 0.02, 0, 2.6, 'lift');
}

export function liftInteractPos(s: WallSpot): [number, number] {
  const [x, z] = localXZ(s, 0, 0.62);
  return [x, z];
}

function buildBreaker(b: WorldBuilder, s: WallSpot, layout: Layout, labels: THREE.Object3D[]): void {
  // Cabinet body pushed back against the wall (anchor is 0.34 m inside).
  lb(b, 'trimMetal', s, 1.26, 1.68, 0.08, 0, 1.48, -0.11);
  lb(b, 'greenMetal', s, 1.12, 1.54, 0.22, 0, 1.48, -0.2);
  lb(b, 'trimMetal', s, 0.53, 1.46, 0.035, -0.28, 1.48, -0.075);
  lb(b, 'trimMetal', s, 0.53, 1.46, 0.035, 0.28, 1.48, -0.075);
  lb(b, 'darkMetal', s, 0.05, 0.26, 0.06, 0.06, 1.48, -0.045);
  lb(b, 'hazard', s, 0.34, 0.14, 0.025, 0, 0.94, -0.05);
  lb(b, 'plastic', s, 0.26, 0.16, 0.04, 0, 1.97, -0.06);
  lb(b, 'paper', s, 0.3, 0.22, 0.015, -0.3, 1.86, -0.055);
  // Conduits to ceiling.
  lcyl(b, 'rust', s, 0.045, 0.045, 1.5, 6, -0.38, 3.05, -0.22);
  lcyl(b, 'rust', s, 0.035, 0.035, 1.5, 6, -0.25, 3.05, -0.22);
  lcyl(b, 'darkMetal', s, 0.06, 0.06, 0.08, 8, 0.36, 2.48, -0.18);
  lb(b, 'plastic', s, 0.38, 0.3, 0.04, 0.36, 2.12, -0.079);
  // Small identifying plate.
  const tex = makeLabelTexture(['BUS 01 · 440V', 'DISTRIBUTION'], {
    width: 512,
    height: 192,
    sub: `${layout.meta.siteCode} · MERIDIAN SURVEY`,
    accent: '#ffa34d',
  });
  const [px, pz] = localXZ(s, 0, -0.015);
  labels.push(makeLabelPlane(tex, 1.25, 0.47, px, 2.48, pz, s.rot));
  colliderAt(b, s, 1.3, 0.36, 0, -0.13, 0, 2.2, 'breaker');
}

export function breakerInteractPos(s: WallSpot): [number, number] {
  const [x, z] = localXZ(s, 0, 0.55);
  return [x, z];
}

function buildBeacon(b: WorldBuilder, s: BeaconSpec): void {
  const legPhase = 0.55;
  for (let i = 0; i < 3; i++) {
    const a = legPhase + (i * PI * 2) / 3;
    const fx = Math.cos(a) * 0.5;
    const fz = Math.sin(a) * 0.5;
    lbeam(b, 'rust', s, 0.03, Math.cos(a) * 0.05, 1.02, Math.sin(a) * 0.05, fx, 0.045, fz, 6);
    lcyl(b, 'rubber', s, 0.085, 0.1, 0.05, 10, fx, 0.025, fz);
    lcyl(b, 'trimMetal', s, 0.04, 0.04, 0.08, 8, Math.cos(a) * 0.2, 0.58, Math.sin(a) * 0.2, { rz: HALF, ry: -a });
  }
  lcyl(b, 'darkMetal', s, 0.075, 0.095, 0.36, 10, 0, 0.98, 0);
  lcyl(b, 'trimMetal', s, 0.11, 0.11, 0.07, 12, 0, 1.16, 0);
  lb(b, 'greenMetal', s, 0.46, 0.34, 0.32, 0, 1.36, 0);
  lb(b, 'hazard', s, 0.47, 0.075, 0.33, 0, 1.235, 0);
  lcyl(b, 'trimMetal', s, 0.11, 0.11, 0.09, 14, 0, 1.37, 0.17, { rx: HALF });
  lcyl(b, 'darkMetal', s, 0.075, 0.075, 0.02, 14, 0, 1.37, 0.225, { rx: HALF });
  lb(b, 'trimMetal', s, 0.52, 0.045, 0.05, 0, 1.56, -0.08);
  lcyl(b, 'darkMetal', s, 0.014, 0.014, 0.62, 6, -0.17, 1.86, -0.1);
  lcyl(b, 'rust', s, 0.03, 0.03, 0.1, 8, -0.17, 2.17, -0.1);
  lb(b, 'plastic', s, 0.2, 0.2, 0.04, 0.27, 1.37, 0.01);
  colliderAt(b, s, 0.78, 0.78, 0, 0, 0, 1.7, 'beacon');
}

export function beaconInteractPos(s: BeaconSpec): [number, number] {
  return [s.x, s.z];
}

function buildLocker(b: WorldBuilder, s: WallSpot): void {
  lb(b, 'greenMetal', s, 0.88, 2.04, 0.46, 0, 1.02, 0.02, { collide: true, tag: 'locker' });
  lb(b, 'trimMetal', s, 0.78, 1.88, 0.035, 0, 1.04, 0.262);
  lb(b, 'darkMetal', s, 0.04, 0.24, 0.05, 0.27, 1.06, 0.295);
  lb(b, 'darkMetal', s, 0.24, 0.035, 0.05, 0.14, 1.06, 0.295);
  for (let i = 0; i < 4; i++) lb(b, 'darkMetal', s, 0.42, 0.028, 0.025, 0, 1.62 + i * 0.065, 0.287);
  lb(b, 'paper', s, 0.22, 0.11, 0.012, -0.16, 1.86, 0.284);
  lb(b, 'trimMetal', s, 0.04, 0.07, 0.04, -0.41, 0.36, 0.255);
  lb(b, 'trimMetal', s, 0.04, 0.07, 0.04, -0.41, 1.72, 0.255);
}

export function lockerDoorPos(s: WallSpot): [number, number] {
  const [x, z] = localXZ(s, 0, 0.55);
  return [x, z];
}

function buildCache(b: WorldBuilder, s: CacheSpec): void {
  lb(b, 'greenMetal', s, 0.86, 0.56, 0.6, 0, 0.28, 0, { collide: true, tag: 'cache' });
  lb(b, 'greenMetal', s, 0.92, 0.065, 0.66, 0, 0.592, 0, { ry: 0.03 });
  lb(b, 'trimMetal', s, 0.07, 0.59, 0.63, -0.3, 0.3, 0);
  lb(b, 'trimMetal', s, 0.07, 0.59, 0.63, 0.3, 0.3, 0);
  lb(b, 'darkMetal', s, 0.13, 0.11, 0.05, 0, 0.5, 0.33);
  lb(b, 'hazard', s, 0.5, 0.085, 0.02, 0, 0.3, 0.307);
  lb(b, 'plastic', s, 0.14, 0.14, 0.02, -0.2, 0.14, 0.305);
}

export function cacheInteractPos(s: CacheSpec): [number, number] {
  const [x, z] = localXZ(s, 0, 0.5);
  return [x, z];
}

function buildNoteTable(b: WorldBuilder, s: NoteSpec): void {
  const woodKey: BucketKey = chance(mulberryish(s.x, s.z), 0.5) ? 'wood' : 'trimMetal';
  lb(b, woodKey, s, 1.38, 0.075, 0.7, 0, 0.765, 0, { collide: true, tag: 'note-table' });
  lb(b, 'darkMetal', s, 1.25, 0.07, 0.05, 0, 0.69, 0.29);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      lb(b, 'darkMetal', s, 0.055, 0.73, 0.055, sx * 0.6, 0.365, sz * 0.25);
    }
  }
  lb(b, 'darkMetal', s, 0.54, 0.16, 0.5, 0.32, 0.6, 0);
  lb(b, 'trimMetal', s, 0.2, 0.025, 0.03, 0.32, 0.6, 0.26);
  // Papers and a small evidence marker.
  lb(b, 'paper', s, 0.31, 0.012, 0.23, -0.2, 0.81, 0.04, { ry: 0.22 });
  lb(b, 'paper', s, 0.29, 0.014, 0.22, -0.13, 0.826, -0.02, { ry: -0.14 });
  lb(b, 'paper', s, 0.27, 0.012, 0.21, 0.25, 0.81, 0.02, { ry: 0.08 });
  lcyl(b, 'trimMetal', s, 0.028, 0.028, 0.035, 10, -0.05, 0.825, -0.02);
  lcyl(b, 'plastic', s, 0.025, 0.025, 0.14, 8, 0.5, 0.79, 0.05, { rz: 0.12, ry: 0.3 });
  colliderAt(b, s, 1.38, 0.7, 0, 0, 0, 0.82, 'note');
}

export function noteInteractPos(s: NoteSpec): [number, number, number] {
  const [x, z] = localXZ(s, 0, 0.04);
  return [x, 0.84, z];
}

function buildEchoAnchor(b: WorldBuilder, s: EchoSpec): void {
  switch (s.theme) {
    case 'intake': {
      // Dead intercom kiosk.
      lb(b, 'darkMetal', s, 0.5, 0.95, 0.28, 0, 0.475, 0, { collide: true, tag: 'echo' });
      lb(b, 'trimMetal', s, 0.74, 0.46, 0.34, 0, 1.12, 0.02);
      lb(b, 'darkMetal', s, 0.42, 0.26, 0.03, -0.08, 1.14, 0.2);
      lb(b, 'greenMetal', s, 0.15, 0.3, 0.08, 0.26, 1.1, 0.18);
      lbeam(b, 'rust', s, 0.028, 0.22, 1.32, 0.1, 0.28, 1.16, 0.25, 6);
      lcyl(b, 'plastic', s, 0.025, 0.025, 0.06, 8, -0.08, 0.92, 0.2, { rx: HALF });
      break;
    }
    case 'lab': {
      // Small specimen canister.
      lcyl(b, 'darkMetal', s, 0.42, 0.46, 0.26, 14, 0, 0.13, 0);
      lcyl(b, 'glass', s, 0.32, 0.32, 1.15, 14, 0, 0.83, 0);
      lcyl(b, 'greenMetal', s, 0.24, 0.26, 0.86, 12, 0, 0.72, 0);
      lcyl(b, 'darkMetal', s, 0.36, 0.36, 0.14, 14, 0, 1.48, 0);
      lcyl(b, 'trimMetal', s, 0.345, 0.345, 0.05, 14, 0, 1.06, 0);
      lb(b, 'hazard', s, 0.26, 0.1, 0.025, 0, 0.2, 0.43);
      colliderAt(b, s, 0.85, 0.85, 0, 0, 0, 1.6, 'echo');
      break;
    }
    case 'hydro': {
      // Overgrown planter with a dead survey marker.
      lb(b, 'wood', s, 1.25, 0.55, 0.72, 0, 0.275, 0, { collide: true, tag: 'echo' });
      lb(b, 'rubber', s, 1.12, 0.05, 0.6, 0, 0.57, 0);
      for (let i = 0; i < 9; i++) {
        const r = mulberryish(s.x + i * 3.7, s.z - i * 2.1);
        const lx = (r() - 0.5) * 0.9;
        const lz = (r() - 0.5) * 0.42;
        const hgt = 0.25 + r() * 0.55;
        lcyl(b, 'foliage', s, 0.012, 0.025, hgt, 5, lx, 0.6 + hgt / 2, lz, { rz: (r() - 0.5) * 0.7, rx: (r() - 0.5) * 0.5 });
        lb(b, 'foliage', s, 0.16 + r() * 0.1, 0.02, 0.09, lx + 0.05, 0.6 + hgt, lz, { ry: r() * 2 });
      }
      lcyl(b, 'trimMetal', s, 0.035, 0.035, 1.25, 8, 0.36, 1.05, -0.1);
      lb(b, 'plastic', s, 0.2, 0.12, 0.08, 0.36, 1.72, -0.1);
      break;
    }
    case 'dorm': {
      // Small cot with a music box.
      lb(b, 'darkMetal', s, 1.1, 0.28, 1.95, 0, 0.24, 0, { collide: true, tag: 'echo' });
      lb(b, 'fabric', s, 1.0, 0.17, 1.84, 0, 0.44, 0);
      lb(b, 'fabric', s, 0.78, 0.13, 0.42, 0, 0.59, -0.6);
      lb(b, 'wood', s, 0.3, 0.16, 0.22, 0.1, 0.63, 0.35, { ry: 0.25 });
      lcyl(b, 'trimMetal', s, 0.035, 0.035, 0.07, 8, 0.31, 0.65, 0.39, { rz: HALF });
      lb(b, 'darkMetal', s, 1.06, 0.42, 0.06, 0, 0.47, -0.95);
      break;
    }
    case 'chapel': {
      // Stone altar with tall cold candles.
      lb(b, 'concrete', s, 1.6, 0.92, 0.72, 0, 0.46, 0, { collide: true, tag: 'echo' });
      lb(b, 'trimMetal', s, 1.68, 0.06, 0.8, 0, 0.95, 0);
      lb(b, 'fabric', s, 1.2, 0.02, 0.55, 0, 0.995, 0.02, { ry: 0.04 });
      for (let i = 0; i < 5; i++) {
        const lx = -0.55 + i * 0.27;
        const h = 0.24 + mulberryish(i, s.x)() * 0.3;
        lcyl(b, 'ceramic', s, 0.045, 0.055, h, 9, lx, 1.01 + h / 2, -0.16 + (i % 2) * 0.08);
        lcyl(b, 'trimMetal', s, 0.07, 0.08, 0.025, 10, lx, 1.02, -0.16 + (i % 2) * 0.08);
      }
      break;
    }
    default: {
      // Utility: dead radio on a steel stand.
      lb(b, 'darkMetal', s, 0.95, 0.84, 0.52, 0, 0.42, 0, { collide: true, tag: 'echo' });
      lb(b, 'trimMetal', s, 1.0, 0.06, 0.58, 0, 0.87, 0);
      lb(b, 'greenMetal', s, 0.56, 0.32, 0.24, -0.08, 1.07, 0.02, { ry: 0.12 });
      lcyl(b, 'darkMetal', s, 0.075, 0.075, 0.04, 12, -0.2, 1.09, 0.155, { rx: HALF, ry: 0.12 });
      lcyl(b, 'darkMetal', s, 0.05, 0.05, 0.04, 12, 0.0, 1.09, 0.13, { rx: HALF, ry: 0.12 });
      lb(b, 'plastic', s, 0.2, 0.12, 0.02, 0.08, 1.16, 0.15, { ry: 0.12 });
      lcyl(b, 'darkMetal', s, 0.012, 0.012, 0.72, 6, 0.25, 1.3, -0.12);
      lb(b, 'plastic', s, 0.22, 0.26, 0.18, 0.3, 1.04, 0.02);
      lcyl(b, 'darkMetal', s, 0.055, 0.055, 0.05, 12, 0.3, 1.19, 0.1, { rx: HALF });
      break;
    }
  }
}

function mulberryish(x: number, z: number): RNG {
  let a = (Math.floor(x * 97 + z * 131) ^ 0x51f15e) >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function echoInteractPos(s: EchoSpec): [number, number, number] {
  const [x, z] = localXZ(s, 0, 0.7);
  const y = s.theme === 'dorm' ? 1.05 : s.theme === 'chapel' ? 1.22 : 1.15;
  return [x, y, z];
}

function buildCorePedestal(b: WorldBuilder, s: Spot): void {
  lcyl(b, 'concrete', s, 0.62, 0.72, 0.22, 8, 0, 0.11, 0);
  lcyl(b, 'darkMetal', s, 0.42, 0.52, 0.78, 8, 0, 0.61, 0);
  lcyl(b, 'trimMetal', s, 0.5, 0.5, 0.07, 12, 0, 1.035, 0);
  lcyl(b, 'darkMetal', s, 0.2, 0.28, 0.1, 12, 0, 1.12, 0);
  for (let i = 0; i < 4; i++) {
    const a = i * (PI / 2) + PI / 4;
    const lx = Math.cos(a) * 0.44;
    const lz = Math.sin(a) * 0.44;
    lcyl(b, 'trimMetal', s, 0.025, 0.03, 0.72, 6, lx, 1.42, lz);
    lcyl(b, 'glass', s, 0.1, 0.1, 0.12, 8, lx, 1.8, lz);
  }
  lb(b, 'hazard', s, 0.42, 0.08, 0.03, 0, 0.53, 0.485);
  colliderAt(b, s, 1.25, 1.25, 0, 0, 0, 1.6, 'core');
}

export function coreInteractPos(s: Spot): [number, number, number] {
  const [x, z] = localXZ(s, 0, 0.85);
  return [x, 1.25, z];
}

function buildArchiveFrame(b: WorldBuilder, layout: Layout, labels: THREE.Object3D[]): void {
  const archiveRoom = layout.rooms[layout.archiveRoomId];
  const lintelH = Math.max(0.1, archiveRoom.ceiling - 2.86);
  const lintelKey: BucketKey = THEME_WALL[archiveRoom.theme];
  for (const d of layout.archive.doors) {
    const dx = Math.sign(d.nx - d.cx);
    const dz = Math.sign(d.nz - d.cz);
    const { x: bx, z: bz } = d;
    if (dx !== 0) {
      for (const sz of [-1, 1]) {
        b.addBox('darkMetal', 0.45, 2.67, 0.34, bx, 1.335, bz + sz * (TILE / 2 - 0.13), { uv: 0.6 });
        b.addBox('rust', 0.5, 0.42, 0.36, bx - dx * 0.02, 0.21, bz + sz * (TILE / 2 - 0.13), { uv: 0.8 });
      }
      b.addBox('hazard', 0.46, 0.2, TILE - 0.46, bx, 2.77, bz, { uv: 0.9 });
      b.addBox(lintelKey, 0.28, lintelH, TILE, bx, 2.86 + lintelH / 2, bz, { uv: 0.4 });
      b.addBox('hazard', 0.62, 0.025, TILE - 0.34, bx, 0.028, bz, { uv: 0.8 });
    } else {
      for (const sx of [-1, 1]) {
        b.addBox('darkMetal', 0.34, 2.67, 0.45, bx + sx * (TILE / 2 - 0.13), 1.335, bz, { uv: 0.6 });
        b.addBox('rust', 0.36, 0.42, 0.5, bx + sx * (TILE / 2 - 0.13), 0.21, bz - dz * 0.02, { uv: 0.8 });
      }
      b.addBox('hazard', TILE - 0.46, 0.2, 0.46, bx, 2.77, bz, { uv: 0.9 });
      b.addBox(lintelKey, TILE, lintelH, 0.28, bx, 2.86 + lintelH / 2, bz, { uv: 0.4 });
      b.addBox('hazard', TILE - 0.34, 0.025, 0.62, bx, 0.028, bz, { uv: 0.8 });
    }
    // Black/yellow bulkhead base panels flanking the door.
    for (const side of [-1, 1]) {
      if (dx !== 0) {
        const z = bz + side * (TILE / 2 - 0.13);
        b.addBox('hazard', 0.48, 0.6, 0.36, bx, 0.3, z, { uv: 1.1 });
      } else {
        const x = bx + side * (TILE / 2 - 0.13);
        b.addBox('hazard', 0.36, 0.6, 0.48, x, 0.3, bz, { uv: 1.1 });
      }
    }
  }
  const first = layout.archive.doors[0];
  if (first) {
    const fx = Math.sin(first.rot);
    const fz = Math.cos(first.rot);
    const tex = makeLabelTexture(['RESTRICTED ACCESS', 'SEALED ARCHIVE'], {
      width: 512,
      height: 192,
      sub: `KEYPAD REQUIRED · ${layout.meta.siteCode}`,
      accent: '#ff5145',
    });
    labels.push(makeLabelPlane(tex, 1.9, 0.62, first.x + fx * 0.24, 2.95, first.z + fz * 0.24, first.rot));
  }
}

// ---------------------------------------------------------------------------
// Structural room features: one per room, built before the themed kits
// ---------------------------------------------------------------------------

interface FeatureCtx {
  b: WorldBuilder;
  room: Room;
  layout: Layout;
  labels: THREE.Object3D[];
  rng: RNG;
  grid: Uint8Array;
  /** True when the cell is a real room floor cell that is free, not by a door and not the center. */
  free: (x: number, z: number) => boolean;
  claim: (x: number, z: number) => void;
}

function shuffled<T>(rng: RNG, arr: T[]): T[] {
  const out = arr.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const t = out[i];
    out[i] = out[j];
    out[j] = t;
  }
  return out;
}

/** Pillars: a colonnade at the four inset quadrants of the room. */
function featPillars(ctx: FeatureCtx): boolean {
  const { b, room, rng } = ctx;
  const gx = Math.floor(room.wx / TILE);
  const gz = Math.floor(room.wz / TILE);
  const offX = room.w >= 7 ? 2 : 1;
  const offZ = room.h >= 6 ? 2 : 1;
  const cells: Array<{ x: number; z: number }> = [];
  for (const dx of [-offX, offX]) {
    for (const dz of [-offZ, offZ]) {
      if (ctx.free(gx + dx, gz + dz)) cells.push({ x: gx + dx, z: gz + dz });
    }
  }
  if (cells.length < 2) {
    cells.length = 0;
    for (const dx of [-1, 1]) {
      for (const dz of [-1, 0, 1]) {
        if (ctx.free(gx + dx, gz + dz)) {
          cells.push({ x: gx + dx, z: gz + dz });
          break;
        }
      }
    }
  }
  if (cells.length === 0) return false;
  const h = room.ceiling;
  for (const c of cells) {
    const p = cellCenter(c.x, c.z);
    const tilt = (rng() - 0.5) * 0.05;
    ctx.claim(c.x, c.z);
    b.addBox('concrete', 0.84, 0.22, 0.84, p.x, 0.11, p.z, { uv: 0.4, ry: tilt });
    b.addBox('concrete', 0.58, h - 0.52, 0.58, p.x, 0.22 + (h - 0.52) / 2, p.z, { uv: 0.34, ry: tilt });
    b.addBox('darkMetal', 0.66, 0.14, 0.66, p.x, 1.0, p.z, { uv: 0.6 });
    b.addBox('hazard', 0.665, 0.24, 0.665, p.x, 1.21, p.z, { uv: 0.9 });
    b.addBox('trimMetal', 0.72, 0.16, 0.72, p.x, h - 0.38, p.z, { uv: 0.6 });
    b.addBox('concrete', 0.9, 0.28, 0.9, p.x, h - 0.14, p.z, { uv: 0.4 });
    if (rng() < 0.6) b.addCylinder('rust', 0.035, 0.035, h, 6, p.x + 0.32, h / 2, p.z - 0.12, { uv: 0.6 });
    b.colliders.push({ minX: p.x - 0.36, maxX: p.x + 0.36, minZ: p.z - 0.36, maxZ: p.z + 0.36, minY: 0, maxY: h, tag: 'pillar' });
  }
  return true;
}

/** Suspended ceiling: a dropped tile grid below the real slab with missing and sagging panels. */
function featSuspended(ctx: FeatureCtx): boolean {
  const { b, room, grid, rng } = ctx;
  const yDrop = room.ceiling - 0.62;
  const step = 1.6;
  const roomW = room.w * TILE;
  const roomD = room.h * TILE;
  const nx = Math.max(1, Math.floor((roomW - 0.2) / step));
  const nz = Math.max(1, Math.floor((roomD - 0.2) / step));
  const mx = (roomW - nx * step) / 2;
  const mz = (roomD - nz * step) / 2;
  const x0 = room.minX + mx;
  const z0 = room.minZ + mz;
  const holeX = Math.floor(rng() * nx);
  const holeZ = Math.floor(rng() * nz);
  const panelKey: BucketKey = THEME_WALL[room.theme];
  const cellHas = (wx: number, wz: number): boolean => tileAt(grid, Math.floor(wx / TILE), Math.floor(wz / TILE)) === Tile.Room;
  // Main runners (T-bars).
  for (let ix = 0; ix <= nx; ix++) b.addBox('trimMetal', 0.055, 0.07, nz * step, x0 + ix * step, yDrop, z0 + (nz * step) / 2, { uv: 0.7 });
  for (let iz = 0; iz <= nz; iz++) b.addBox('trimMetal', nx * step, 0.06, 0.055, x0 + (nx * step) / 2, yDrop - 0.03, z0 + iz * step, { uv: 0.7 });
  let panels = 0;
  for (let ix = 0; ix < nx; ix++) {
    for (let iz = 0; iz < nz; iz++) {
      const px = x0 + (ix + 0.5) * step;
      const pz = z0 + (iz + 0.5) * step;
      if (!cellHas(px, pz)) continue;
      const roll = rng();
      if ((ix === holeX && iz === holeZ) || roll < 0.18) continue;
      const droop = roll > 0.88 ? 0.18 + rng() * 0.34 : 0;
      b.addBox(panelKey, step - 0.1, 0.045, step - 0.1, px, yDrop - 0.07 - droop, pz, { uv: 0.3 });
      panels++;
      if (droop > 0) {
        b.addCylinder('darkMetal', 0.012, 0.012, 0.55, 5, px - 0.5, yDrop - 0.1, pz + 0.3, { uv: 0.6 });
        b.addCylinder('darkMetal', 0.012, 0.012, 0.4, 5, px + 0.52, yDrop - 0.06, pz - 0.35, { uv: 0.6 });
      }
    }
  }
  if (panels === 0) return false;
  // Open dark cavity above the missing tile, plus a loose hanging fixture.
  const hx = x0 + (Math.min(holeX, nx - 1) + 0.5) * step;
  const hz = z0 + (Math.min(holeZ, nz - 1) + 0.5) * step;
  b.addBox('rubber', step - 0.06, yDrop + 0.5 - 0.1, step - 0.06, hx, (yDrop + room.ceiling) / 2 + 0.08, hz, { uv: 0.4 });
  b.addCylinder('rust', 0.03, 0.03, 1.25, 6, hx + 0.4, yDrop - 0.5, hz - 0.3, { uv: 0.6, rz: 0.22 });
  b.addBox('darkMetal', 0.5, 0.1, 0.14, hx + 0.52, yDrop - 1.14, hz - 0.42, { uv: 0.6, ry: 0.4 });
  // Loose wires from the slab to the grid.
  for (let i = 0; i < 3; i++) {
    const wx = room.minX + 0.6 + rng() * (roomW - 1.2);
    const wz = room.minZ + 0.6 + rng() * (roomD - 1.2);
    if (!cellHas(wx, wz)) continue;
    b.addCylinder('rubber', 0.014, 0.014, 0.64, 5, wx, yDrop + 0.32, wz, { uv: 0.6 });
  }
  return true;
}

/** Flooded floor: a shallow water sheet with silt, ripples, a sump pump and floating debris. */
function featFlooded(ctx: FeatureCtx): boolean {
  const { b, room, grid, rng } = ctx;
  let wet = 0;
  for (let z = room.z; z < room.z + room.h; z++) {
    for (let x = room.x; x < room.x + room.w; x++) {
      if (tileAt(grid, x, z) !== Tile.Room) continue;
      const p = cellCenter(x, z);
      b.addBox('glass', TILE - 0.04, 0.03, TILE - 0.04, p.x, 0.075, p.z, { uv: 0.3 });
      wet++;
    }
  }
  if (wet === 0) return false;
  for (let i = 0; i < 14; i++) {
    const wx = room.minX + 0.4 + rng() * (room.w * TILE - 0.8);
    const wz = room.minZ + 0.4 + rng() * (room.h * TILE - 0.8);
    if (tileAt(grid, Math.floor(wx / TILE), Math.floor(wz / TILE)) !== Tile.Room) continue;
    const k: BucketKey = rng() < 0.5 ? 'rubber' : 'trimMetal';
    b.addBox(k, 0.35 + rng() * 0.9, 0.012, 0.25 + rng() * 0.5, wx, 0.096, wz, { ry: rng() * PI, uv: 0.4 });
  }
  // Sump pump on a claimed floor cell.
  const gx = Math.floor(room.wx / TILE);
  const gz = Math.floor(room.wz / TILE);
  let pump: { x: number; z: number } | null = null;
  for (const dx of [1, -1, 2, -2]) {
    for (const dz of [1, -1, 0, 2, -2]) {
      if (ctx.free(gx + dx, gz + dz)) {
        pump = { x: gx + dx, z: gz + dz };
        break;
      }
    }
    if (pump) break;
  }
  if (pump) {
    ctx.claim(pump.x, pump.z);
    const p = cellCenter(pump.x, pump.z);
    const h = room.ceiling;
    b.addBox('greenMetal', 0.62, 0.72, 0.56, p.x, 0.42, p.z, { uv: 0.5 });
    b.addBox('rust', 0.5, 0.06, 0.46, p.x, 0.8, p.z, { uv: 0.7 });
    b.addCylinder('rust', 0.075, 0.075, h - 0.5, 8, p.x + 0.1, 0.8 + (h - 0.5) / 2, p.z - 0.14, { uv: 0.6 });
    b.addCylinder('darkMetal', 0.11, 0.11, 0.09, 10, p.x + 0.1, 1.35, p.z - 0.14, { uv: 0.7 });
    b.addBox('hazard', 0.36, 0.16, 0.02, p.x - 0.05, 0.5, p.z + 0.29, { uv: 0.9 });
    b.colliders.push({ minX: p.x - 0.36, maxX: p.x + 0.36, minZ: p.z - 0.33, maxZ: p.z + 0.33, minY: 0, maxY: 0.9, tag: 'pump' });
  }
  // Floating pallets slowly turning in the water.
  for (let i = 0; i < 2; i++) {
    const p = roomCells(room).filter((c) => tileAt(grid, c.x, c.z) === Tile.Room && Math.floor(rng() * 5) === 0)[0];
    if (!p) continue;
    const w = cellCenter(p.x, p.z);
    const ry = rng() * PI;
    for (let k = 0; k < 5; k++) {
      b.addBox('wood', 1.15, 0.035, 0.16, w.x, 0.12, w.z + (k - 2) * 0.22, { ry, uv: 0.5 });
    }
    for (let k = 0; k < 3; k++) b.addBox('wood', 0.12, 0.05, 1.02, w.x + (k - 1) * 0.45, 0.16, w.z, { ry, uv: 0.5 });
  }
  return true;
}

/** Catwalk: an overhead steel walkway with railings, hangers and a ladder. */
function featCatwalk(ctx: FeatureCtx): boolean {
  const { b, room, rng } = ctx;
  const y = room.ceiling - 1.42;
  if (y < 2.6) return false;
  const ax = room.w >= room.h;
  const a0 = ax ? room.wx : room.wz;
  const cBase = (ax ? room.wz : room.wx) + (rng() - 0.5) * 1.1;
  const span = ((ax ? room.w : room.h) * TILE) - 0.7;
  const deckW = 1.25;
  const put = (key: BucketKey, len: number, h: number, wid: number, a: number, yc: number, c: number, opts: { uv?: number } = {}): void => {
    if (ax) b.addBox(key, len, h, wid, a, yc, c, { uv: opts.uv ?? 0.6 });
    else b.addBox(key, wid, h, len, c, yc, a, { uv: opts.uv ?? 0.6 });
  };
  const beamA = (key: BucketKey, r: number, a1: number, y1: number, c1: number, a2: number, y2: number, c2: number): void => {
    if (ax) b.addBeam(key, r, a1, y1, c1, a2, y2, c2, 6);
    else b.addBeam(key, r, c1, y1, a1, c2, y2, a2, 6);
  };
  // Girders and tread plate.
  put('darkMetal', span, 0.18, 0.1, a0, y, cBase - deckW / 2, { uv: 0.6 });
  put('darkMetal', span, 0.18, 0.1, a0, y, cBase + deckW / 2, { uv: 0.6 });
  put('trimMetal', span, 0.07, deckW, a0, y + 0.11, cBase, { uv: 0.45 });
  for (let i = -4; i <= 4; i++) put('darkMetal', 0.055, 0.03, deckW - 0.1, a0 + (i / 4.4) * (span / 2), y + 0.16, cBase, { uv: 0.7 });
  put('hazard', span, 0.05, 0.12, a0, y + 0.13, cBase - deckW / 2 + 0.06, { uv: 1 });
  put('hazard', span, 0.05, 0.12, a0, y + 0.13, cBase + deckW / 2 - 0.06, { uv: 1 });
  // Railings.
  for (const sz of [-1, 1]) {
    const c = cBase + sz * (deckW / 2 - 0.02);
    put('trimMetal', span, 0.055, 0.055, a0, y + 1.16, c, { uv: 0.6 });
    put('trimMetal', span, 0.045, 0.045, a0, y + 0.64, c, { uv: 0.6 });
    for (let i = 0; i <= 6; i++) put('trimMetal', 0.055, 1.06, 0.055, a0 - span / 2 + (i / 6) * span, y + 0.64, c, { uv: 0.6 });
  }
  // Hangers to the ceiling.
  for (const fa of [-0.36, 0.36]) {
    for (const sz of [-1, 1]) {
      const len = room.ceiling - y - 0.12;
      const c = cBase + sz * deckW / 2;
      if (ax) b.addCylinder('rust', 0.022, 0.022, len, 5, a0 + fa * span, y + 0.14 + len / 2, c, { uv: 0.6 });
      else b.addCylinder('rust', 0.022, 0.022, len, 5, c, y + 0.14 + len / 2, a0 + fa * span, { uv: 0.6 });
    }
  }
  // Ladder at one end, down to the floor.
  const la = a0 + span / 2 - 0.35;
  const lc = cBase + deckW / 2 - 0.12;
  const ladderH = y + 0.1;
  for (const o of [-0.22, 0.22]) {
    if (ax) b.addCylinder('rust', 0.026, 0.026, ladderH, 6, la, ladderH / 2 + 0.06, lc + o, { uv: 0.6 });
    else b.addCylinder('rust', 0.026, 0.026, ladderH, 6, lc + o, ladderH / 2 + 0.06, la, { uv: 0.6 });
  }
  for (let yy = 0.36; yy < ladderH - 0.1; yy += 0.32) put('trimMetal', 0.04, 0.035, 0.44, la, yy, lc, { uv: 0.7 });
  beamA('hazard', 0.018, a0 - span / 2, y + 0.2, cBase, a0 - span / 2, y + 0.2, cBase + deckW / 2);
  return true;
}

/** Stairwell: a steel staircase climbing to a ceiling hatch landing, with railings and fence. */
function featStairwell(ctx: FeatureCtx): boolean {
  const { b, room, rng } = ctx;
  const ax = room.w >= room.h;
  const L = (ax ? room.w : room.h) * TILE;
  const W = (ax ? room.h : room.w) * TILE;
  const run = Math.min(4.3, L - 1.7);
  if (run < 2.4) return false;
  const stripW = 1.16;
  const aCenter = ax ? room.wx : room.wz;
  const cCenter = ax ? room.wz : room.wx;
  const lanes = W >= 3 * TILE - 0.2 ? [-1.02, 1.02] : [0, -0.85, 0.85];
  let chosen: { start: number; lane: number; dir: 1 | -1 } | null = null;
  for (const dir of shuffled<1 | -1>(rng, [1, -1])) {
    for (const lane of lanes) {
      const startEdge = dir > 0 ? aCenter - L / 2 + 0.4 : aCenter + L / 2 - 0.4;
      const cs: Array<{ x: number; z: number }> = [];
      let ok = true;
      const n = Math.ceil((run + 0.4) / TILE) + 1;
      for (let k = 0; k <= n; k++) {
        const along = startEdge + dir * Math.min(run, k * TILE + 0.4);
        const wx = ax ? along : cCenter + lane;
        const wz = ax ? cCenter + lane : along;
        const gx = Math.floor(wx / TILE);
        const gz = Math.floor(wz / TILE);
        if (!ctx.free(gx, gz)) {
          ok = false;
          break;
        }
        cs.push({ x: gx, z: gz });
      }
      if (ok) {
        chosen = { start: startEdge, lane, dir };
        for (const c of cs) ctx.claim(c.x, c.z);
        break;
      }
    }
    if (chosen) break;
  }
  if (!chosen) return false;
  const { start, lane, dir } = chosen;
  const cMid = cCenter + lane;
  const put = (key: BucketKey, len: number, h: number, wid: number, a: number, yc: number, c: number, opts: { uv?: number } = {}): void => {
    if (ax) b.addBox(key, len, h, wid, a, yc, c, { uv: opts.uv ?? 0.6 });
    else b.addBox(key, wid, h, len, c, yc, a, { uv: opts.uv ?? 0.6 });
  };
  const steps = 11;
  const tread = run / steps;
  const rise = 2.55 / steps;
  const yTop = 2.55;
  for (const off of [-stripW / 2 - 0.03, stripW / 2 + 0.03]) {
    const c = cMid + off;
    const a1 = start, a2 = start + dir * run;
    if (ax) b.addBeam('darkMetal', 0.075, a1, 0.08, c, a2, yTop + 0.05, c, 6);
    else b.addBeam('darkMetal', 0.075, c, 0.08, a1, c, yTop + 0.05, a2, 6);
  }
  for (let i = 0; i < steps; i++) {
    const a = start + dir * (i + 0.5) * tread;
    const y = (i + 1) * rise;
    put('trimMetal', tread + 0.05, 0.05, stripW, a, y, cMid, { uv: 0.5 });
    put(i % 2 === 0 ? 'hazard' : 'darkMetal', 0.04, 0.04, stripW, a + dir * (tread / 2 - 0.03), y - 0.045, cMid, { uv: 0.9 });
    if (i % 2 === 0) {
      for (const off of [-stripW / 2 + 0.05, stripW / 2 - 0.05]) put('darkMetal', 0.06, 0.98, 0.06, a, y + 0.5, cMid + off, { uv: 0.6 });
    }
  }
  // Handrails and newel posts at the base.
  for (const off of [-stripW / 2 + 0.05, stripW / 2 - 0.05]) {
    const c = cMid + off;
    const aBase = start + dir * 0.16;
    const aEnd = start + dir * run;
    put('trimMetal', 0.075, 1.12, 0.075, aBase, 0.6, c, { uv: 0.6 });
    for (const ry of [0.98, 0.52]) {
      if (ax) b.addBeam('trimMetal', 0.032, aBase, 1.16 + ry - 0.5, c, aEnd, yTop + ry, c, 6);
      else b.addBeam('trimMetal', 0.032, c, 1.16 + ry - 0.5, aBase, c, yTop + ry, aEnd, 6);
    }
  }
  put('hazard', 0.1, 0.05, stripW, start + dir * 0.12, 0.06, cMid, { uv: 1 });
  // Top landing.
  const landLen = 1.55;
  const landA = start + dir * (run + landLen / 2 - 0.06);
  const landEnd = start + dir * (run + landLen);
  put('trimMetal', landLen, 0.07, stripW + 0.12, landA, yTop, cMid, { uv: 0.45 });
  put('hazard', landLen, 0.06, stripW + 0.16, landA, yTop - 0.055, cMid, { uv: 0.9 });
  for (const da of [-landLen / 2 + 0.1, landLen / 2 - 0.1]) {
    for (const off of [-stripW / 2, stripW / 2]) put('rust', 0.07, yTop, 0.07, landA + dir * da, yTop / 2, cMid + off, { uv: 0.6 });
  }
  for (const off of [-stripW / 2 + 0.02, stripW / 2 - 0.02]) {
    const c = cMid + off;
    const a1 = start + dir * run;
    for (const ry of [0.5, 1.0]) {
      if (ax) b.addBeam('trimMetal', 0.03, a1, yTop + ry, c, landEnd, yTop + ry, c, 6);
      else b.addBeam('trimMetal', 0.03, c, yTop + ry, a1, c, yTop + ry, landEnd, 6);
    }
    put('trimMetal', 0.06, 1.05, 0.06, landEnd - dir * 0.04, yTop + 0.52, c, { uv: 0.6 });
    put('trimMetal', 0.06, 1.05, 0.06, landA, yTop + 0.52, c, { uv: 0.6 });
  }
  for (const ry of [0.5, 1.0]) put('trimMetal', 0.055, 0.055, stripW + 0.06, landEnd, yTop + ry, cMid, { uv: 0.6 });
  // Ceiling hatch above the landing with a short ladder.
  const ceilY = room.ceiling;
  put('rubber', 1.15, 0.06, 0.95, landA, ceilY - 0.05, cMid, { uv: 0.4 });
  for (const sc of [-1, 1]) put('trimMetal', 1.3, 0.14, 0.09, landA, ceilY - 0.12, cMid + sc * 0.52, { uv: 0.6 });
  for (const sa of [-1, 1]) put('trimMetal', 0.09, 0.14, 1.1, landA + sa * 0.62, ceilY - 0.12, cMid, { uv: 0.6 });
  const ladderTop = ceilY - 0.2;
  const ladderH = ladderTop - yTop;
  for (const off of [-0.21, 0.21]) put('trimMetal', 0.035, ladderH, 0.035, landA - dir * 0.36, yTop + ladderH / 2 + 0.03, cMid + off, { uv: 0.6 });
  for (let yy = yTop + 0.36; yy < ladderTop - 0.08; yy += 0.32) put('trimMetal', 0.04, 0.035, 0.46, landA - dir * 0.36, yy, cMid, { uv: 0.7 });
  // Floor collider under the run so the player cannot walk through the staircase.
  const aMin = Math.min(start, landEnd) - 0.15;
  const aMax = Math.max(start, landEnd) + 0.15;
  const cMin = cMid - stripW / 2 - 0.08;
  const cMax = cMid + stripW / 2 + 0.08;
  if (ax) b.colliders.push({ minX: aMin, maxX: aMax, minZ: cMin, maxZ: cMax, minY: 0, maxY: 1.2, tag: 'stairwell' });
  else b.colliders.push({ minX: cMin, maxX: cMax, minZ: aMin, maxZ: aMax, minY: 0, maxY: 1.2, tag: 'stairwell' });
  return true;
}

/** Collapsed wall: a dark breach in a corner, broken blocks and a rubble mound with rebar. */
function featCollapsed(ctx: FeatureCtx): boolean {
  const { b, room, rng } = ctx;
  const gx = Math.floor(room.wx / TILE);
  const gz = Math.floor(room.wz / TILE);
  let corner: { x: number; z: number; sx: 1 | -1; sz: 1 | -1 } | null = null;
  for (const [sx, sz] of shuffled<[1 | -1, 1 | -1]>(rng, [[-1, -1], [1, -1], [-1, 1], [1, 1]])) {
    for (const inset of [0, 1]) {
      const cx = (sx < 0 ? room.x + inset : room.x + room.w - 1 - inset);
      const cz = (sz < 0 ? room.z + inset : room.z + room.h - 1 - inset);
      if (ctx.free(cx, cz)) {
        corner = { x: cx, z: cz, sx, sz };
        break;
      }
    }
    if (corner) break;
  }
  if (!corner) return false;
  ctx.claim(corner.x, corner.z);
  const p = cellCenter(corner.x, corner.z);
  const ox = corner.sx < 0 ? 1 : -1;
  const oz = corner.sz < 0 ? 1 : -1;
  const wallX = corner.sx < 0 ? room.minX : room.maxX;
  const wallZ = corner.sz < 0 ? room.minZ : room.maxZ;
  const bx = p.x + ox * 0.62;
  const bz = p.z + oz * 0.62;
  // Dark breach on the boundary wall behind the rubble.
  b.addBox('rubber', 0.22, 2.55, 2.5, wallX - corner.sx * 0.02, 1.32, p.z + oz * 0.2, { uv: 0.3 });
  b.addBox('rubber', 2.3, 2.35, 0.22, p.x + ox * 0.2, 1.42, wallZ - corner.sz * 0.02, { uv: 0.3 });
  // Jagged broken blocks framing the breach.
  for (let i = 0; i < 9; i++) {
    const along = (rng() - 0.5) * 2.5;
    const y = 0.3 + rng() * 2.7;
    const onX = rng() < 0.5;
    if (onX) b.addBox(rng() < 0.5 ? 'concrete' : 'plaster', 0.34, 0.28 + rng() * 0.3, 0.34, wallX - corner.sx * 0.12, y, p.z + oz * 0.2 + along, { ry: rng() * 0.8, uv: 0.4 });
    else b.addBox(rng() < 0.5 ? 'concrete' : 'plaster', 0.3 + rng() * 0.34, 0.3 + rng() * 0.26, 0.34, p.x + ox * 0.2 + along, y, wallZ - corner.sz * 0.12, { ry: rng() * 0.8, uv: 0.4 });
  }
  // Dust drift on the floor.
  b.addBox('plaster', 2.5, 0.016, 2.0, bx, 0.018, bz, { ry: 0.3, uv: 0.35 });
  b.addBox('plaster', 1.3, 0.014, 1.6, p.x - ox * 0.5, 0.02, p.z - oz * 0.35, { ry: -0.5, uv: 0.35 });
  // Rubble mound: stacked, rotated concrete chunks.
  for (let i = 0; i < 18; i++) {
    const layer = i < 11 ? 0 : 1;
    const s = 0.28 + rng() * 0.46;
    const rx = (rng() - 0.5) * 1.9 * (layer ? 0.62 : 1);
    const rz = (rng() - 0.5) * 1.7 * (layer ? 0.62 : 1);
    const key: BucketKey = i % 4 === 0 ? 'rust' : i % 5 === 0 ? 'plaster' : 'concrete';
    b.addBox(key, s * 1.3, s * 0.7, s, bx + rx, s * 0.34 + layer * 0.42, bz + rz, { ry: rng() * PI, uv: 0.45 });
  }
  // A fallen slab leaning on the heap, and bent rebar.
  b.addBox('concrete', 1.5, 0.12, 0.95, bx - ox * 0.25, 0.72, bz - oz * 0.2, { ry: 0.55, uv: 0.4 });
  b.addBox('concrete', 1.1, 0.1, 0.7, bx + ox * 0.15, 0.98, bz - oz * 0.1, { ry: 1.15, uv: 0.4 });
  for (let i = 0; i < 6; i++) {
    const sx = bx + (rng() - 0.5) * 1.2;
    const sz = bz + (rng() - 0.5) * 1.1;
    const dirX = ox * (0.35 + rng() * 0.55) + (rng() - 0.5) * 0.4;
    const dirZ = oz * (0.35 + rng() * 0.55) + (rng() - 0.5) * 0.4;
    b.addBeam('rust', 0.022, sx, 0.45 + rng() * 0.5, sz, sx + dirX, 1.2 + rng() * 0.9, sz + dirZ, 5);
  }
  // Exposed rebar curling out of the broken wall.
  for (let i = 0; i < 4; i++) {
    const y = 1.2 + rng() * 1.4;
    if (i % 2 === 0) b.addBeam('rust', 0.02, wallX, y, p.z + oz * 0.2 + (rng() - 0.5) * 1.4, wallX - corner.sx * (0.6 + rng() * 0.5), y + (rng() - 0.3) * 0.7, p.z + oz * 0.2 + (rng() - 0.5) * 1.6, 5);
    else b.addBeam('rust', 0.02, p.x + ox * 0.2 + (rng() - 0.5) * 1.4, y, wallZ, p.x + ox * 0.2 + (rng() - 0.5) * 1.6, y + (rng() - 0.3) * 0.7, wallZ - corner.sz * (0.6 + rng() * 0.5), 5);
  }
  b.colliders.push({ minX: bx - 1.05, maxX: bx + 1.05, minZ: bz - 1.0, maxZ: bz + 1.0, minY: 0, maxY: 1.05, tag: 'rubble' });
  return true;
}

/** Dead end: a doorway bricked shut with missing bricks, crooked boards and a warning sign. */
function featDeadend(ctx: FeatureCtx): boolean {
  const { b, room, grid, rng, labels } = ctx;
  const dirs: Array<{ dx: number; dz: number; side: 'n' | 'e' | 's' | 'w' }> = [
    { dx: 0, dz: -1, side: 'n' },
    { dx: 1, dz: 0, side: 'e' },
    { dx: 0, dz: 1, side: 's' },
    { dx: -1, dz: 0, side: 'w' },
  ];
  const options: Array<{ x: number; z: number; side: 'n' | 'e' | 's' | 'w' }> = [];
  for (let z = room.z; z < room.z + room.h; z++) {
    for (let x = room.x; x < room.x + room.w; x++) {
      if (!ctx.free(x, z)) continue;
      for (const d of dirs) {
        if (tileAt(grid, x + d.dx, z + d.dz) === Tile.Void) options.push({ x, z, side: d.side });
      }
    }
  }
  if (options.length === 0) return false;
  const c = pick(rng, options);
  ctx.claim(c.x, c.z);
  const s = wallSpotFromCell(room, c, c.side, 0.14);
  // Black recess behind the brickwork.
  lb(b, 'rubber', s, 1.62, 2.62, 0.05, 0, 1.31, 0.015, { uv: 0.3 });
  // Steel frame.
  for (const sx of [-1, 1]) lb(b, 'darkMetal', s, 0.17, 2.66, 0.3, sx * 0.9, 1.33, 0.08, { uv: 0.6 });
  lb(b, 'darkMetal', s, 2.0, 0.19, 0.3, 0, 2.72, 0.08, { uv: 0.6 });
  lb(b, 'rust', s, 1.86, 0.3, 0.1, 0, 0.17, 0.1, { uv: 0.8 });
  // Brick infill with a ragged missing patch.
  const holeX = 0.05 + (rng() - 0.5) * 0.35;
  const holeY = 1.1 + rng() * 0.55;
  const rowH = 0.155;
  for (let row = 0; row < 14; row++) {
    const y = 0.36 + row * rowH;
    const cols = 5;
    for (let col = 0; col < cols; col++) {
      const lx = -0.68 + col * 0.34 + (row % 2 === 0 ? -0.06 : 0.08);
      if (lx < -0.8 || lx > 0.8) continue;
      const d2 = ((lx - holeX) / 0.46) ** 2 + ((y - holeY) / 0.62) ** 2;
      if (d2 < 1 && rng() < 0.82) continue;
      if (rng() < 0.06) continue;
      const key: BucketKey = rng() < 0.7 ? 'rust' : rng() < 0.5 ? 'concrete' : 'wood';
      lb(b, key, s, 0.315, rowH - 0.022, 0.15, lx + (rng() - 0.5) * 0.025, y, 0.1 + rng() * 0.04, { ry: (rng() - 0.5) * 0.04, uv: 0.7 });
    }
  }
  // Broken bricks and mortar dust on the floor.
  for (let i = 0; i < 6; i++) {
    const lx = (rng() - 0.5) * 1.5;
    const lz = 0.35 + rng() * 0.55;
    lb(b, i % 2 === 0 ? 'rust' : 'concrete', s, 0.16, 0.09, 0.14, lx, 0.055, lz, { ry: rng() * PI, uv: 0.6 });
  }
  lb(b, 'plaster', s, 1.7, 0.012, 0.7, 0, 0.03, 0.42, { uv: 0.35 });
  // Crooked planks nailed across the frame.
  lb(b, 'wood', s, 2.05, 0.2, 0.055, 0.02, 1.0, 0.24, { ry: 0.09, uv: 0.55 });
  lb(b, 'wood', s, 2.0, 0.18, 0.05, -0.03, 1.36, 0.25, { ry: -0.14, uv: 0.55 });
  lb(b, 'wood', s, 1.7, 0.17, 0.05, 0.04, 0.68, 0.24, { ry: 0.2, uv: 0.55 });
  lb(b, 'hazard', s, 1.9, 0.12, 0.02, 0, 1.88, 0.2, { ry: -0.07, uv: 1 });
  // Warning plate above the frame.
  const tex = makeLabelTexture(['NO EXIT', 'SEALED 1998'], {
    width: 512,
    height: 192,
    sub: `STRUCTURAL FAILURE · ${FEATURE_LABEL.deadend}`,
    accent: '#ff5145',
  });
  const [px, pz] = localXZ(s, 0, 0.22);
  labels.push(makeLabelPlane(tex, 1.25, 0.47, px, 2.52 + 0.03, pz, s.rot));
  return true;
}

const FEATURE_BUILDERS: Record<RoomFeature, (ctx: FeatureCtx) => boolean> = {
  pillars: featPillars,
  suspended: featSuspended,
  flooded: featFlooded,
  catwalk: featCatwalk,
  stairwell: featStairwell,
  collapsed: featCollapsed,
  deadend: featDeadend,
};

// ---------------------------------------------------------------------------
// Decorative themed kits
// ---------------------------------------------------------------------------

type KitFn = (b: WorldBuilder, s: WallSpot, rng: RNG, ceiling: number) => void;

const chair = (b: WorldBuilder, s: WallSpot, rng: RNG, lx = 0, lz = 0, collide = true): void => {
  const seatKey: BucketKey = rng() < 0.35 ? 'fabric' : 'plastic';
  lb(b, seatKey, s, 0.52, 0.07, 0.5, lx, 0.47, lz);
  lb(b, seatKey, s, 0.52, 0.56, 0.065, lx, 0.77, lz - 0.225);
  lb(b, 'darkMetal', s, 0.07, 0.46, 0.07, lx - 0.21, 0.23, lz - 0.2);
  lb(b, 'darkMetal', s, 0.07, 0.46, 0.07, lx + 0.21, 0.23, lz - 0.2);
  lb(b, 'darkMetal', s, 0.07, 0.46, 0.07, lx - 0.21, 0.23, lz + 0.2);
  lb(b, 'darkMetal', s, 0.07, 0.46, 0.07, lx + 0.21, 0.23, lz + 0.2);
  if (collide) colliderAt(b, s, 0.58, 0.56, lx, lz, 0, 1, 'chair');
};

const kitIntake: KitFn[] = [
  (b, s) => {
    // Waiting row.
    for (let i = -1; i <= 1; i++) chair(b, s, mulberryish(s.x + i, s.z), i * 0.64, 0, false);
    lb(b, 'trimMetal', s, 2.0, 0.06, 0.08, 0, 0.39, -0.2);
    colliderAt(b, s, 2.0, 0.62, 0, 0, 0, 0.95, 'chairs');
  },
  (b, s) => {
    // Reception counter with a dead CRT.
    lb(b, 'wood', s, 2.15, 0.98, 0.68, 0, 0.49, 0, { collide: true, tag: 'desk' });
    lb(b, 'trimMetal', s, 2.25, 0.07, 0.78, 0, 1.0, 0);
    lb(b, 'plastic', s, 0.48, 0.4, 0.42, -0.52, 1.235, -0.02, { ry: 0.08 });
    lb(b, 'darkMetal', s, 0.36, 0.28, 0.025, -0.52, 1.235, 0.2, { ry: 0.08 });
    lb(b, 'paper', s, 0.32, 0.02, 0.24, 0.24, 1.045, 0.05, { ry: -0.2 });
    lb(b, 'plastic', s, 0.5, 0.03, 0.19, 0.42, 1.045, -0.15, { ry: 0.08 });
    lb(b, 'greenMetal', s, 0.18, 0.26, 0.12, 0.86, 1.16, 0.06);
    lcyl(b, 'ceramic', s, 0.045, 0.05, 0.1, 10, 0.22, 1.1, 0.19);
  },
  (b, s) => {
    // Filing cabinets.
    for (let i = 0; i < 2; i++) {
      const lx = (i - 0.5) * 0.64;
      lb(b, 'greenMetal', s, 0.58, 1.38, 0.56, lx, 0.69, 0, { collide: i === 0, tag: 'cabinet' });
      for (let d = 0; d < 3; d++) {
        lb(b, 'trimMetal', s, 0.5, 0.39, 0.025, lx, 0.27 + d * 0.44, 0.292);
        lb(b, 'darkMetal', s, 0.18, 0.035, 0.04, lx, 0.36 + d * 0.44, 0.315);
      }
      lb(b, 'paper', s, 0.2, 0.1, 0.012, lx + 0.08, 1.08, 0.312);
    }
    colliderAt(b, s, 1.24, 0.58, 0, 0, 0, 1.45, 'cabinets');
  },
  (b, s, rng) => {
    // Dead plant.
    lcyl(b, 'ceramic', s, 0.25, 0.19, 0.44, 10, 0, 0.22, 0, { collide: true });
    lcyl(b, 'rubber', s, 0.21, 0.2, 0.04, 10, 0, 0.44, 0);
    for (let i = 0; i < 6; i++) {
      const a = i * 1.2 + rng();
      const len = 0.5 + rng() * 0.5;
      lbeam(b, 'wood', s, 0.018, 0, 0.44, 0, Math.cos(a) * 0.12, 0.5 + len * 0.5, Math.sin(a) * 0.12, 5);
      lb(b, 'foliage', s, 0.11, 0.02, 0.26, Math.cos(a) * 0.2, 0.5 + len * 0.85, Math.sin(a) * 0.2, { ry: a });
    }
  },
  (b, s, rng) => {
    // Abandoned chairs and scattered papers.
    chair(b, s, rng, -0.42, 0.08, false);
    chair(b, s, rng, 0.44, -0.06, false);
    lb(b, 'paper', s, 0.3, 0.012, 0.22, 0.02, 0.03, 0.22, { ry: 0.4 });
    lb(b, 'paper', s, 0.28, 0.012, 0.2, -0.15, 0.03, 0.55, { ry: -0.3 });
  },
  (b, s) => {
    // Water cooler.
    lb(b, 'plastic', s, 0.44, 0.9, 0.42, 0, 0.45, 0, { collide: true });
    lcyl(b, 'glass', s, 0.21, 0.22, 0.5, 12, 0, 1.16, 0);
    lcyl(b, 'darkMetal', s, 0.16, 0.16, 0.06, 10, 0, 0.92, 0);
    lb(b, 'plastic', s, 0.28, 0.1, 0.06, 0, 0.84, 0.23);
  },
];

const kitLab: KitFn[] = [
  (b, s) => {
    // Gurney.
    lb(b, 'trimMetal', s, 2.0, 0.07, 0.72, 0, 0.56, 0);
    lb(b, 'fabric', s, 1.9, 0.14, 0.66, 0, 0.67, 0);
    lb(b, 'fabric', s, 0.5, 0.11, 0.42, -0.6, 0.8, 0, { ry: 0.1 });
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        lb(b, 'darkMetal', s, 0.055, 0.5, 0.055, sx * 0.82, 0.27, sz * 0.25);
        lcyl(b, 'rubber', s, 0.075, 0.075, 0.05, 10, sx * 0.82, 0.075, sz * 0.25, { rz: HALF });
      }
      lb(b, 'trimMetal', s, 0.035, 0.04, 0.66, sx * 0.5, 0.84, 0);
      lb(b, 'trimMetal', s, 0.045, 0.24, 0.045, sx * 0.94, 0.68, 0);
    }
    lb(b, 'hazard', s, 2.02, 0.12, 0.03, 0, 0.56, 0.37);
    colliderAt(b, s, 2.02, 0.76, 0, 0, 0, 0.9, 'gurney');
  },
  (b, s, rng) => {
    // Tall specimen tank.
    lcyl(b, 'darkMetal', s, 0.5, 0.56, 0.34, 16, 0, 0.17, 0);
    lcyl(b, 'trimMetal', s, 0.45, 0.45, 0.08, 16, 0, 0.4, 0);
    lcyl(b, 'glass', s, 0.4, 0.4, 1.36, 16, 0, 1.12, 0);
    lcyl(b, 'greenMetal', s, 0.33, 0.35, 1.08, 12, 0, 1.0, 0);
    lcyl(b, 'darkMetal', s, 0.46, 0.46, 0.17, 16, 0, 1.86, 0);
    lcyl(b, 'hazard', s, 0.415, 0.415, 0.07, 16, 0, 2.0, 0);
    for (let i = 0; i < 3; i++) {
      const y = 0.72 + i * 0.4;
      lb(b, 'trimMetal', s, 0.94, 0.035, 0.045, 0, y, 0);
      lb(b, 'trimMetal', s, 0.045, 0.035, 0.94, 0, y, 0);
    }
    for (let i = 0; i < 5; i++) {
      lcyl(b, 'glass', s, 0.02 + rng() * 0.02, 0.02, 0.03, 6, (rng() - 0.5) * 0.36, 0.65 + rng() * 0.9, (rng() - 0.5) * 0.36);
    }
    lb(b, 'hazard', s, 0.3, 0.13, 0.025, 0, 0.19, 0.52);
    colliderAt(b, s, 1.0, 1.0, 0, 0, 0, 2.05, 'tank');
  },
  (b, s) => {
    // Lab bench with glassware.
    lb(b, 'trimMetal', s, 2.1, 0.08, 0.72, 0, 0.9, 0);
    lb(b, 'ceramic', s, 2.0, 0.035, 0.65, 0, 0.955, 0);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) lb(b, 'darkMetal', s, 0.06, 0.88, 0.06, sx * 0.93, 0.44, sz * 0.27);
    }
    lb(b, 'greenMetal', s, 0.85, 0.5, 0.52, -0.38, 0.62, 0, { collide: true, tag: 'bench' });
    for (let i = 0; i < 4; i++) {
      const lx = -0.2 + i * 0.26;
      lcyl(b, 'glass', s, 0.055, 0.065, 0.24 + (i % 2) * 0.1, 9, lx, 1.09 + (i % 2) * 0.05, -0.08);
      lcyl(b, 'greenMetal', s, 0.045, 0.055, 0.06, 9, lx, 0.995, -0.08);
    }
    lcyl(b, 'trimMetal', s, 0.03, 0.03, 0.6, 6, 0.8, 1.25, 0.2);
    lb(b, 'plastic', s, 0.44, 0.28, 0.34, 0.55, 1.1, -0.05, { ry: -0.12 });
    lb(b, 'paper', s, 0.32, 0.012, 0.24, 0.25, 0.98, 0.17, { ry: 0.2 });
    colliderAt(b, s, 2.12, 0.75, 0, 0, 0, 1.05, 'bench');
  },
  (b, s) => {
    // Hanging plastic quarantine curtain.
    for (const sx of [-1, 1]) lb(b, 'trimMetal', s, 0.07, 2.55, 0.07, sx * 1.0, 1.275, 0);
    lb(b, 'trimMetal', s, 2.08, 0.07, 0.07, 0, 2.52, 0);
    for (let i = 0; i < 7; i++) {
      const lx = -0.84 + i * 0.28;
      const len = 1.9 + ((i * 37) % 5) * 0.07;
      lb(b, 'fabric', s, 0.25, len, 0.035, lx, 2.47 - len / 2, 0, { ry: ((i % 3) - 1) * 0.08 });
    }
    colliderAt(b, s, 2.1, 0.24, 0, 0, 0, 2.5, 'curtain');
  },
  (b, s) => {
    // IV stand and hazard bin.
    lcyl(b, 'trimMetal', s, 0.02, 0.02, 1.8, 6, -0.2, 0.96, 0);
    for (let i = 0; i < 4; i++) {
      const a = (i * PI) / 2;
      lbeam(b, 'trimMetal', s, 0.018, -0.2, 0.1, 0, -0.2 + Math.cos(a) * 0.28, 0.04, Math.sin(a) * 0.28, 5);
    }
    lb(b, 'glass', s, 0.15, 0.28, 0.1, -0.05, 1.72, 0.04, { ry: 0.2 });
    lbeam(b, 'plastic', s, 0.008, -0.2, 1.85, 0, -0.05, 1.5, 0.04, 5);
    lbeam(b, 'plastic', s, 0.008, -0.05, 1.5, 0, -0.3, 1.02, 0.05, 5);
    lcyl(b, 'hazard', s, 0.24, 0.2, 0.62, 12, 0.3, 0.31, 0.02, { collide: true });
    lcyl(b, 'darkMetal', s, 0.27, 0.27, 0.06, 12, 0.3, 0.64, 0.02);
    colliderAt(b, s, 0.7, 0.56, 0.12, 0, 0, 1, 'iv');
  },
];

const kitHydro: KitFn[] = [
  (b, s, rng) => {
    // Long hydroponic bed.
    lb(b, 'wood', s, 2.25, 0.5, 0.82, 0, 0.25, 0, { collide: true, tag: 'planter' });
    lb(b, 'rubber', s, 2.08, 0.05, 0.68, 0, 0.525, 0);
    for (const sx of [-0.95, 0.95]) lb(b, 'trimMetal', s, 0.07, 0.56, 0.88, sx, 0.28, 0);
    for (let i = 0; i < 11; i++) {
      const lx = -0.92 + i * 0.185 + (rng() - 0.5) * 0.06;
      const lz = (rng() - 0.5) * 0.44;
      const hgt = 0.28 + rng() * 0.62;
      lcyl(b, 'foliage', s, 0.01, 0.022, hgt, 5, lx, 0.55 + hgt / 2, lz, { rz: (rng() - 0.5) * 0.75, rx: (rng() - 0.5) * 0.5 });
      lb(b, 'foliage', s, 0.18 + rng() * 0.14, 0.022, 0.1 + rng() * 0.08, lx + (rng() - 0.5) * 0.1, 0.55 + hgt, lz, { ry: rng() * 2.4 });
      if (i % 3 === 0) lb(b, 'foliage', s, 0.16, 0.02, 0.11, lx - 0.08, 0.72 + hgt * 0.55, lz + 0.06, { ry: rng() * 3 });
    }
    lcyl(b, 'rust', s, 0.035, 0.035, 2.1, 6, 0, 0.64, -0.44, { rz: HALF });
    colliderAt(b, s, 2.3, 0.88, 0, 0, 0, 1.3, 'bed');
  },
  (b, s) => {
    // Water trough with pipework.
    lb(b, 'rust', s, 1.7, 0.52, 0.72, 0, 0.26, 0, { collide: true, tag: 'trough' });
    lb(b, 'glass', s, 1.55, 0.02, 0.58, 0, 0.522, 0);
    lb(b, 'trimMetal', s, 1.78, 0.06, 0.8, 0, 0.55, 0);
    lcyl(b, 'rust', s, 0.06, 0.06, 0.95, 8, 0.78, 0.98, -0.24);
    lcyl(b, 'trimMetal', s, 0.075, 0.075, 0.1, 8, 0.78, 0.62, -0.24);
    lcyl(b, 'trimMetal', s, 0.07, 0.07, 0.06, 12, 0.78, 1.2, -0.24, { rx: HALF });
    for (let i = 0; i < 4; i++) lb(b, 'foliage', s, 0.2, 0.02, 0.12, -0.6 + i * 0.4, 0.6, 0.34, { ry: i * 0.7 });
  },
  (b, s, rng, ceiling) => {
    // Hanging vines from this room's own ceiling (non-solid, adds depth).
    for (let i = 0; i < 7; i++) {
      const lx = (rng() - 0.5) * 1.8;
      const lz = (rng() - 0.5) * 0.5;
      const len = 0.8 + rng() * Math.max(0.8, ceiling - 1.6);
      lbeam(b, 'foliage', s, 0.022, lx, ceiling - 0.05, lz - 0.2, lx + (rng() - 0.5) * 0.4, ceiling - len, lz + (rng() - 0.5) * 0.3, 5);
      lb(b, 'foliage', s, 0.14, 0.02, 0.2, lx * 0.9, ceiling - len, lz, { ry: rng() * 3 });
    }
    lb(b, 'rust', s, 1.7, 0.06, 0.08, 0, ceiling - 0.28, -0.22);
  },
  (b, s) => {
    // Wheelbarrow / cart with soil sacks.
    lb(b, 'trimMetal', s, 1.05, 0.42, 0.62, 0, 0.35, 0, { collide: true, tag: 'cart' });
    lb(b, 'fabric', s, 0.45, 0.28, 0.45, -0.2, 0.7, 0, { ry: 0.1 });
    lb(b, 'fabric', s, 0.4, 0.24, 0.42, 0.24, 0.68, 0.04, { ry: -0.2 });
    lcyl(b, 'rubber', s, 0.24, 0.24, 0.1, 12, 0, 0.24, 0.3, { rz: HALF });
    lbeam(b, 'trimMetal', s, 0.025, -0.35, 0.5, -0.1, 0.72, 0.92, 0.18, 5);
    lbeam(b, 'trimMetal', s, 0.025, 0.3, 0.5, -0.1, 0.72, 0.92, 0.18, 5);
  },
];

const kitDorm: KitFn[] = [
  (b, s) => {
    // Bunk bed.
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) lb(b, 'darkMetal', s, 0.07, 1.9, 0.07, sx * 1.0, 0.95, sz * 0.44);
      lb(b, 'darkMetal', s, 0.06, 0.06, 0.94, sx * 1.0, 1.72, 0);
      lb(b, 'darkMetal', s, 0.06, 0.06, 0.94, sx * 1.0, 0.36, 0);
    }
    for (const y of [0.42, 1.32]) {
      lb(b, 'darkMetal', s, 2.04, 0.07, 0.92, 0, y - 0.12, 0);
      lb(b, 'fabric', s, 1.92, 0.16, 0.82, 0, y, 0);
      lb(b, 'fabric', s, 0.48, 0.13, 0.55, -0.66, y + 0.12, 0.02, { ry: 0.12 });
      lb(b, 'fabric', s, 1.15, 0.05, 0.8, 0.35, y + 0.1, 0.02, { ry: -0.04 });
    }
    for (let i = 0; i < 4; i++) lb(b, 'trimMetal', s, 0.045, 0.04, 0.7, 1.08, 0.55 + i * 0.28, 0);
    colliderAt(b, s, 2.15, 1.0, 0, 0, 0, 1.95, 'bunk');
  },
  (b, s) => {
    // Footlockers at the wall.
    for (let i = 0; i < 2; i++) {
      const lx = (i - 0.5) * 0.96;
      lb(b, 'wood', s, 0.9, 0.46, 0.52, lx, 0.23, 0, { collide: i === 0, tag: 'locker' });
      lb(b, 'wood', s, 0.94, 0.06, 0.56, lx, 0.48, 0, { ry: 0.02 });
      lb(b, 'darkMetal', s, 0.08, 0.5, 0.56, lx - 0.28, 0.26, 0);
      lb(b, 'darkMetal', s, 0.08, 0.5, 0.56, lx + 0.28, 0.26, 0);
      lb(b, 'trimMetal', s, 0.12, 0.11, 0.04, lx, 0.42, 0.3);
    }
    colliderAt(b, s, 1.9, 0.56, 0, 0, 0, 0.7, 'footlockers');
  },
  (b, s, rng) => {
    // Side table with possessions.
    lb(b, 'wood', s, 0.8, 0.06, 0.62, 0, 0.58, 0, { collide: true, tag: 'desk' });
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) lb(b, 'darkMetal', s, 0.055, 0.56, 0.055, sx * 0.33, 0.28, sz * 0.24);
    lb(b, 'plastic', s, 0.28, 0.18, 0.24, -0.14, 0.7, 0.02, { ry: 0.1 });
    lcyl(b, 'ceramic', s, 0.06, 0.05, 0.12, 9, 0.22, 0.67, 0.1);
    lb(b, 'paper', s, 0.26, 0.012, 0.2, 0.14, 0.612, -0.14, { ry: 0.2 });
    if (chance(rng, 0.7)) chair(b, s, rng, 0, 0.62, true);
  },
  (b, s) => {
    // Hanging sheet divider.
    lb(b, 'trimMetal', s, 0.05, 2.6, 0.05, -0.9, 1.3, 0);
    lb(b, 'trimMetal', s, 0.05, 2.6, 0.05, 0.9, 1.3, 0);
    lb(b, 'trimMetal', s, 1.86, 0.05, 0.05, 0, 2.58, 0);
    lb(b, 'fabric', s, 1.15, 1.8, 0.025, -0.3, 1.67, 0, { ry: 0.03 });
    lb(b, 'fabric', s, 0.54, 1.6, 0.025, 0.56, 1.77, 0, { ry: -0.06 });
    colliderAt(b, s, 1.85, 0.18, 0, 0, 0, 2.5, 'sheet');
  },
];

const kitChapel: KitFn[] = [
  (b, s) => {
    // Two pews.
    for (let i = 0; i < 2; i++) {
      const lz = i === 0 ? 0 : 1.15;
      lb(b, 'wood', s, 2.15, 0.08, 0.44, 0, 0.46, lz, { collide: i === 0, tag: 'pew' });
      lb(b, 'wood', s, 2.15, 0.62, 0.07, 0, 0.82, lz - 0.24);
      for (const sx of [-0.95, 0.95]) lb(b, 'wood', s, 0.09, 1.06, 0.5, sx, 0.53, lz - 0.02);
      lb(b, 'wood', s, 2.12, 0.08, 0.14, 0, 0.3, lz + 0.2);
    }
    colliderAt(b, s, 2.2, 1.72, 0, 0.55, 0, 1.15, 'pews');
  },
  (b, s) => {
    // Bookcase with decaying volumes.
    lb(b, 'wood', s, 1.5, 2.1, 0.38, 0, 1.05, 0, { collide: true, tag: 'bookcase' });
    lb(b, 'darkMetal', s, 1.38, 1.96, 0.04, 0, 1.05, 0.18);
    for (let row = 0; row < 5; row++) {
      const y = 0.28 + row * 0.38;
      lb(b, 'wood', s, 1.46, 0.045, 0.42, 0, y, 0.01);
      for (let i = 0; i < 8; i++) {
        const lx = -0.56 + i * 0.16 + ((row * 3 + i) % 2) * 0.02;
        const h = 0.2 + ((row * 7 + i * 5) % 4) * 0.035;
        lb(b, (row + i) % 3 === 0 ? 'paper' : (row + i) % 3 === 1 ? 'fabric' : 'wood', s, 0.1, h, 0.22, lx, y + 0.03 + h / 2, 0.04);
      }
    }
  },
  (b, s) => {
    // Candle rack.
    lb(b, 'darkMetal', s, 0.9, 0.08, 0.42, 0, 0.62, 0, { collide: true, tag: 'rack' });
    for (const sx of [-0.36, 0.36]) lb(b, 'darkMetal', s, 0.06, 0.6, 0.3, sx, 0.3, 0);
    for (let i = 0; i < 6; i++) {
      const lx = -0.34 + i * 0.135;
      const h = 0.12 + ((i * 5) % 3) * 0.08;
      lcyl(b, 'ceramic', s, 0.03, 0.038, h, 8, lx, 0.68 + h / 2, (i % 2) * 0.08 - 0.04);
      lcyl(b, 'trimMetal', s, 0.05, 0.055, 0.02, 8, lx, 0.665, (i % 2) * 0.08 - 0.04);
    }
  },
  (b, s, rng) => {
    // Kneeler bench.
    lb(b, 'wood', s, 1.8, 0.12, 0.34, 0, 0.24, 0, { collide: true, tag: 'kneeler' });
    for (const sx of [-0.75, 0.75]) lb(b, 'wood', s, 0.1, 0.55, 0.38, sx, 0.28, 0);
    lb(b, 'fabric', s, 1.6, 0.06, 0.3, 0, 0.33, 0);
    if (chance(rng, 0.5)) lb(b, 'fabric', s, 1.2, 0.02, 0.9, 0.2, 0.03, 0.65, { ry: 0.1 });
  },
];

const kitUtility: KitFn[] = [
  (b, s) => {
    // Generator set.
    lb(b, 'darkMetal', s, 1.85, 0.26, 0.86, 0, 0.13, 0, { collide: true, tag: 'generator' });
    lb(b, 'greenMetal', s, 1.75, 0.94, 0.78, 0, 0.73, 0);
    lb(b, 'darkMetal', s, 1.85, 0.08, 0.88, 0, 1.24, 0);
    lb(b, 'hazard', s, 1.76, 0.14, 0.8, 0, 0.32, 0);
    for (let i = 0; i < 4; i++) lb(b, 'trimMetal', s, 0.05, 0.55, 0.03, -0.6 + i * 0.4, 0.82, 0.4);
    lcyl(b, 'plastic', s, 0.2, 0.2, 0.06, 12, 0.62, 0.84, 0.42, { rx: HALF });
    lcyl(b, 'darkMetal', s, 0.08, 0.08, 0.03, 10, 0.62, 0.84, 0.46, { rx: HALF });
    lcyl(b, 'rust', s, 0.075, 0.075, 0.9, 8, -0.65, 1.6, -0.12);
    lcyl(b, 'rust', s, 0.075, 0.075, 0.3, 8, -0.82, 2.15, -0.12, { rz: HALF });
    colliderAt(b, s, 1.9, 0.9, 0, 0, 0, 1.3, 'generator');
  },
  (b, s) => {
    // Barrels.
    for (let i = 0; i < 2; i++) {
      const lx = (i - 0.5) * 0.74;
      const k: BucketKey = i === 0 ? 'rust' : 'greenMetal';
      lcyl(b, k, s, 0.34, 0.34, 0.96, 14, lx, 0.48, 0, { collide: i === 0 });
      for (const y of [0.26, 0.72]) lcyl(b, 'darkMetal', s, 0.355, 0.355, 0.055, 14, lx, y, 0);
      lcyl(b, 'hazard', s, 0.345, 0.345, 0.13, 14, lx, 0.5, 0);
    }
    colliderAt(b, s, 1.45, 0.74, 0, 0, 0, 1.0, 'barrels');
  },
  (b, s) => {
    // Boiler / pump housing with a valve wheel.
    lb(b, 'trimMetal', s, 1.3, 1.75, 0.8, 0, 0.875, 0, { collide: true, tag: 'pump' });
    lcyl(b, 'rust', s, 0.3, 0.3, 0.2, 12, 0, 1.86, 0);
    lcyl(b, 'rust', s, 0.09, 0.09, 0.9, 8, -0.4, 2.32, -0.1);
    lcyl(b, 'rust', s, 0.09, 0.09, 0.5, 8, -0.2, 2.64, -0.1, { rz: HALF });
    lb(b, 'hazard', s, 0.42, 0.3, 0.025, 0.36, 1.34, 0.415);
    const tg = new THREE.TorusGeometry(0.25, 0.045, 8, 18);
    const [vx, vz] = localXZ(s, -0.26, 0.46);
    b.addGeometry('rust', tg, vx, 0.95, vz, s.rot);
    lcyl(b, 'darkMetal', s, 0.06, 0.06, 0.14, 8, -0.26, 0.95, 0.42, { rx: HALF });
    colliderAt(b, s, 1.36, 0.86, 0, 0, 0, 1.9, 'pump');
  },
  (b, s) => {
    // Electrical switchgear and cable tray.
    for (let i = 0; i < 2; i++) {
      const lx = (i - 0.5) * 0.72;
      lb(b, 'greenMetal', s, 0.66, 1.7, 0.46, lx, 1.05, 0, { collide: i === 0, tag: 'switchgear' });
      lb(b, 'trimMetal', s, 0.55, 1.5, 0.03, lx, 1.05, 0.24);
      lb(b, 'hazard', s, 0.3, 0.22, 0.025, lx, 1.55, 0.262);
      lcyl(b, 'plastic', s, 0.055, 0.055, 0.05, 10, lx, 1.1, 0.27, { rx: HALF });
      lcyl(b, 'rust', s, 0.05, 0.05, 0.7, 6, lx + 0.16, 2.22, -0.06);
    }
    lb(b, 'rust', s, 2.2, 0.07, 0.22, 0, 2.6, -0.1);
    colliderAt(b, s, 1.45, 0.5, 0, 0, 0, 1.95, 'switchgear');
  },
  (b, s) => {
    // Stacked crates and pipes.
    lb(b, 'wood', s, 0.9, 0.6, 0.7, -0.32, 0.3, 0, { collide: true, tag: 'crates' });
    lb(b, 'wood', s, 0.74, 0.5, 0.62, 0.5, 0.25, 0.02, { ry: 0.12 });
    lb(b, 'wood', s, 0.68, 0.46, 0.58, -0.3, 0.84, 0.02, { ry: -0.1 });
    lb(b, 'hazard', s, 0.92, 0.1, 0.72, -0.32, 0.42, 0);
    colliderAt(b, s, 1.65, 0.76, 0.08, 0, 0, 1.15, 'crates');
  },
];

const KITS: Record<Theme, KitFn[]> = {
  intake: kitIntake,
  lab: kitLab,
  hydro: kitHydro,
  dorm: kitDorm,
  chapel: kitChapel,
  utility: kitUtility,
};

const POSTERS: Record<Theme, { lines: string[]; sub: string; accent: string }> = {
  intake: { lines: ['NOTICE', 'SURVEY TEAM ONLY'], sub: 'AUTHORISED PERSONNEL · MERIDIAN', accent: '#ffa34d' },
  lab: { lines: ['BIOHAZARD', 'CONTAINMENT 3'], sub: 'REPORT EVERY RETURN', accent: '#8cf3ff' },
  hydro: { lines: ['HYDROPONICS', 'KEEP DOORS SEALED'], sub: 'NUTRIENT CYCLE · NIGHT', accent: '#ffa34d' },
  dorm: { lines: ['QUIET HOURS', '22:00 — 06:00'], sub: 'DO NOT ANSWER THE INTERCOM', accent: '#ece6d6' },
  chapel: { lines: ['REMEMBER', 'THE ONES WHO RETURNED'], sub: 'ANNEX FELLOWSHIP', accent: '#ffa34d' },
  utility: { lines: ['DANGER', 'HIGH VOLTAGE'], sub: 'BUS 01 · 440V · LOCKOUT FIRST', accent: '#ff5145' },
};

function buildWallPoster(b: WorldBuilder, s: WallSpot, theme: Theme, labels: THREE.Object3D[], inset = 0.065): void {
  const p = POSTERS[theme];
  const tex = makeLabelTexture(p.lines, {
    width: 512,
    height: 384,
    sub: p.sub,
    accent: p.accent,
    bg: theme === 'chapel' ? '#1b130d' : '#0e1514',
  });
  const px = s.x + Math.sin(s.rot) * inset;
  const pz = s.z + Math.cos(s.rot) * inset;
  labels.push(makeLabelPlane(tex, 1.12, 0.84, px, 2.22, pz, s.rot));
}

// ---------------------------------------------------------------------------
// Main props entry point
// ---------------------------------------------------------------------------

export function buildProps(b: WorldBuilder, layout: Layout, seed: number, labels: THREE.Object3D[]): void {
  void seed;
  const grid = layout.grid;
  const occupied = new Set(layout.reserved);
  // Same doorway clearance as the generator: door cells and their wall neighbours stay clear.
  const blocked = doorClearanceCells(layout.rooms);
  // Keep a little clearance in the corridor in front of archive doors.
  for (const d of layout.archive.doors) {
    occupied.add(`${d.nx},${d.nz}`);
  }

  // Fixed interactive anchors.
  buildLift(b, layout.lift);
  buildBreaker(b, layout.breaker, layout, labels);
  for (const beacon of layout.beacons) buildBeacon(b, beacon);
  for (const locker of layout.lockers) buildLocker(b, locker);
  for (const cache of layout.caches) buildCache(b, cache);
  for (const note of layout.notes) buildNoteTable(b, note);
  for (const echo of layout.echoes) buildEchoAnchor(b, echo);
  buildCorePedestal(b, layout.archive.core);
  buildArchiveFrame(b, layout, labels);

  const takeCell = (rng: RNG, room: Room, wallOnly: boolean, allowWallInset = 0.42): WallSpot | null => {
    const candidates: Array<{ x: number; z: number; sides: Array<'n' | 'e' | 's' | 'w'> }> = [];
    for (const c of roomCells(room)) {
      const key = `${c.x},${c.z}`;
      if (occupied.has(key) || blocked.has(key)) continue;
      if (tileAt(grid, c.x, c.z) !== 1) continue;
      const sides: Array<'n' | 'e' | 's' | 'w'> = [];
      if (c.x === room.x) sides.push('w');
      if (c.x === room.x + room.w - 1) sides.push('e');
      if (c.z === room.z) sides.push('n');
      if (c.z === room.z + room.h - 1) sides.push('s');
      if (wallOnly && sides.length === 0) continue;
      candidates.push({ x: c.x, z: c.z, sides });
    }
    if (candidates.length === 0) return null;
    const c = pick(rng, candidates);
    occupied.add(`${c.x},${c.z}`);
    if (c.sides.length > 0) {
      const side = pick(rng, c.sides);
      const inset = allowWallInset + range(rng, -0.08, 0.16);
      return wallSpotFromCell(room, c, side, Math.max(0.06, inset));
    }
    const p = cellCenter(c.x, c.z);
    const spot: WallSpot = { x: p.x + range(rng, -0.14, 0.14), z: p.z + range(rng, -0.14, 0.14), rot: rng() * PI * 2, side: 'free', roomId: room.id, cellX: c.x, cellZ: c.z };
    return spot;
  };

  // Each room is dressed from its own seed: structural feature, poster, then its planned prop kits.
  for (const room of layout.rooms) {
    const rng = mulberry32((room.layoutSeed ^ 0x9e3779b9) >>> 0);
    if (room.id !== layout.archiveRoomId) addRoomSign(labels, room, layout);

    const freeCell = (x: number, z: number): boolean => {
      if (x < 0 || z < 0 || x >= GRID || z >= GRID) return false;
      if (tileAt(grid, x, z) !== Tile.Room) return false;
      if (x === room.cx && z === room.cz) return false;
      const key = `${x},${z}`;
      return !occupied.has(key) && !blocked.has(key);
    };
    const claimCell = (x: number, z: number): void => {
      occupied.add(`${x},${z}`);
    };
    const ctx: FeatureCtx = { b, room, layout, labels, rng, grid, free: freeCell, claim: claimCell };
    let built = FEATURE_BUILDERS[room.feature](ctx);
    let builtFeature: RoomFeature | null = room.feature;
    let fallbackFrom: RoomFeature | null = null;
    if (!built) {
      // Declared feature cannot be built from the planned cells: try feasible alternatives
      // in theme preference order and record the substitution instead of hiding it.
      fallbackFrom = room.feature;
      const prefs = FEATURE_PREFS[room.theme];
      const alternatives = [
        ...prefs.filter((f) => f !== room.feature),
        ...ROOM_FEATURES.filter((f) => f !== room.feature && !prefs.includes(f)),
      ];
      for (const f of alternatives) {
        if (FEATURE_BUILDERS[f](ctx)) {
          built = true;
          builtFeature = f;
          break;
        }
      }
      if (!built) {
        builtFeature = 'pillars';
        built = FEATURE_BUILDERS.pillars(ctx);
        // Generator feasibility should prevent this; never claim a feature that was not built.
        if (!built) builtFeature = null;
      }
    }
    room.builtFeature = builtFeature;
    room.featureFallbackFrom = fallbackFrom;

    // Kits are placed right after the structural feature, so every room has floor space for its
    // planned props before the optional poster and archive shelf take what is left.
    const kit = KITS[room.theme];
    const plan = planRoomProps(room);
    const freeCount = roomCells(room).filter((c) => tileAt(grid, c.x, c.z) === Tile.Room && !occupied.has(`${c.x},${c.z}`) && !blocked.has(`${c.x},${c.z}`)).length;
    const cap = room.id === layout.archiveRoomId ? 2 : plan.count;
    const wanted = Math.max(1, Math.min(cap, Math.floor(freeCount / 3.4) + 1));
    let placed = 0;
    const placedKits: number[] = [];
    for (let k = 0; k < plan.kitIndices.length && placed < wanted; k++) {
      const fn = kit[plan.kitIndices[k]];
      if (!fn) continue;
      const spot = takeCell(rng, room, true, 0.46) ?? takeCell(rng, room, false, 0.42);
      if (!spot) break;
      fn(b, spot, rng, room.ceiling);
      placedKits.push(plan.kitIndices[k]);
      placed++;
    }
    room.placedKits = placedKits;
    const carvedKey = room.carved.slice().sort().join(';');
    room.builtSignature = `${room.w}x${room.h}:${room.shape}:${room.ceiling.toFixed(2)}:${carvedKey}:${builtFeature ?? 'none'}`;

    const posterSpot = takeCell(rng, room, true, 0.07);
    if (posterSpot) buildWallPoster(b, posterSpot, room.theme, labels);

    // The sealed archive also gets a shelving unit alongside its feature and kit.
    if (room.id === layout.archiveRoomId) {
      const spot = takeCell(rng, room, true, 0.46);
      if (spot) {
        lb(b, 'wood', spot, 1.2, 1.9, 0.36, 0, 0.95, 0, { collide: true, tag: 'archive-shelf' });
        for (let r = 0; r < 4; r++) lb(b, 'darkMetal', spot, 1.08, 0.035, 0.04, 0, 0.3 + r * 0.4, 0.18);
        for (let i = 0; i < 6; i++) lb(b, 'paper', spot, 0.13 + (i % 2) * 0.04, 0.25, 0.2, -0.42 + (i % 3) * 0.36, 0.5 + Math.floor(i / 3) * 0.4, 0.06);
      }
    }
  }
}

function addRoomSign(labels: THREE.Object3D[], room: Room, layout: Layout): void {
  const d = room.doors[0];
  if (!d) return;
  const dx = Math.sign(d.x - d.nx);
  const dz = Math.sign(d.z - d.nz);
  const bx = ((d.x + d.nx) / 2 + 0.5) * TILE;
  const bz = ((d.z + d.nz) / 2 + 0.5) * TILE;
  const px = bx + dx * 0.28;
  const pz = bz + dz * 0.28;
  const tex = makeLabelTexture([`${layout.meta.siteCode} / ${THEME_LABEL[room.theme]}`, room.name.toUpperCase()], {
    width: 640,
    height: 144,
    sub: `${layout.meta.siteName.toUpperCase()} · MERIDIAN SURVEY`,
    accent: '#ffa34d',
  });
  labels.push(makeLabelPlane(tex, 2.0, 0.45, px, 2.98, pz, Math.atan2(dx, dz)));
}

/** Returns the world-space position of an archive door keypad so World can mount an LED. */
export function archiveKeypadLed(d: ArchiveDoorSpec): { x: number; y: number; z: number; rot: number } {
  const fx = Math.sin(d.rot);
  const fz = Math.cos(d.rot);
  return { x: d.keypadX + fx * 0.08, y: 1.48, z: d.keypadZ + fz * 0.08, rot: d.rot };
}

/** Static wall label geometry helper for any custom plane. */
export function makeSign(tex: THREE.Texture, w: number, h: number, x: number, y: number, z: number, ry: number): THREE.Mesh {
  return makeLabelPlane(tex, w, h, x, y, z, ry);
}

export type { Tile };
