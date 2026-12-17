import * as THREE from 'three';
import { CELL, WALL_H, WALL_T, adjacentCells } from '../levels/level0.js';
import { hash2 } from '../core/utils.js';
import {
  C, TINTS1, wallFaceGeo, facePoint, edgeBoxGeo, decalGeo, boxGeo, rodGeo, localBox,
} from './l1Kit.js';

// Concrete walls, smashed wall openings (rebar), and the doors between the
// Halls and the Corridors with their green EXIT signs.

export function addExitSignMesh(buckets, x, y, z, axis) {
  // axis 'z': sign faces +-Z (door in an h-edge wall); 'x': faces +-X.
  const plane = (w, h, px, py, pz, yaw) => {
    const g = new THREE.PlaneGeometry(w, h);
    g.rotateY(yaw);
    g.translate(px, py, pz);
    return g;
  };
  if (axis === 'z') {
    buckets.metal.push(boxGeo(0.62, 0.3, 0.085, x, y, z, C.steelDark));
    buckets.exitSign.push(plane(0.56, 0.27, x, y, z + 0.0435, 0));
    buckets.exitSign.push(plane(0.56, 0.27, x, y, z - 0.0435, Math.PI));
  } else {
    buckets.metal.push(boxGeo(0.085, 0.3, 0.62, x, y, z, C.steelDark));
    buckets.exitSign.push(plane(0.56, 0.27, x + 0.0435, y, z, Math.PI / 2));
    buckets.exitSign.push(plane(0.56, 0.27, x - 0.0435, y, z, -Math.PI / 2));
  }
}

// Painted stencils, hazard stripes and damp stains on a concrete wall face.
export function dressWallFace1(buckets, layout, kind, k, i, sign, s0, s1, type, seed) {
  if (s1 - s0 < 3.2) return;
  const r = hash2(k * 7 + (kind === 'v' ? 1 : 3), i * 11 + (sign > 0 ? 5 : 2), (seed ^ 0x5bd1e995) >>> 0);
  const r2 = hash2(k * 13 + 2, i * 17 + (sign > 0 ? 3 : 4), (seed ^ 0x1b873593) >>> 0);
  const mid = (s0 + s1) / 2;
  const yaw = kind === 'v' ? (sign > 0 ? Math.PI / 2 : -Math.PI / 2) : (sign > 0 ? 0 : Math.PI);
  // Stain / grime below the stencil line.
  if (type === 'hall' || type === 'corridor' || type === 'exit2' || type === 'base') {
    if (r2 < 0.34) {
      const idx = r2 < 0.12 ? 10 : r2 < 0.24 ? 9 : 11;
      const p = facePoint(kind, k, i, sign, mid + (r2 - 0.17) * 9, 1.05, 0.008);
      buckets.decals.push(decalGeo(idx, 1.5 + r * 0.5, 1.2 + r2, p.x, p.y, p.z, yaw));
    }
  }
  // Stencils by zone.
  let idx = -1, w = 1.0, h = 1.0, y = 1.6, color = [0.78, 0.8, 0.76];
  if (type === 'corridor') {
    if (r < 0.20) { idx = [7, 5, 2, 0][Math.floor(r2 * 97) % 4]; w = idx === 4 ? 1.3 : 1.0; h = idx === 4 ? 0.5 : 1.0; }
  } else if (type === 'hall') {
    if (r < 0.085) { idx = [2, 7, 0, 4][Math.floor(r2 * 53) % 4]; w = idx === 4 ? 1.4 : 1.05; h = idx === 4 ? 0.55 : 1.05; y = idx === 4 ? 1.0 : 1.65; }
  } else if (type === 'base') {
    if (r < 0.3) { idx = r2 < 0.5 ? 2 : 3; w = 0.95; h = 0.95; y = 1.7; color = [0.85, 0.82, 0.6]; }
  } else if (type === 'exit2') {
    if (r < 0.4) { idx = r2 < 0.5 ? 4 : 5; w = 1.2; h = idx === 4 ? 0.5 : 0.8; y = 1.1; }
  } else if (type === 'office' || type === 'infirmary') {
    if (r < 0.22) { idx = 11; w = 1.3; h = 1.1; y = 1.3; }
  }
  if (idx >= 0) {
    const along = mid + (r2 - 0.5) * 1.3;
    const p = facePoint(kind, k, i, sign, along, y, 0.009);
    buckets.decals.push(decalGeo(idx, w, h, p.x, p.y, p.z, yaw, color));
  }
}

export function buildClosedWall1(buckets, world, kind, k, i) {
  const { layout, seed } = world;
  const adj = adjacentCells(kind, k, i);
  const tA = layout.cellType(adj[0].x, adj[0].z);
  const tB = layout.cellType(adj[1].x, adj[1].z);
  if (tA === 'void' && tB === 'void') return;
  const s0 = i * CELL, s1 = s0 + CELL;
  // Core.
  buckets.wall.push(edgeBoxGeo(kind, k, (s0 + s1) / 2, CELL, 0, WALL_H / 2, WALL_H, WALL_T - 0.012, C.core));
  for (const sign of [-1, 1]) {
    const type = sign < 0 ? tA : tB;
    if (type === 'void') continue;
    const tint = TINTS1[type] || TINTS1.hall;
    const uOff = hash2(k * 3 + (kind === 'v' ? 0 : 7), i * 5 + (sign > 0 ? 1 : 0), (seed ^ 0x9e3779b9) >>> 0) * 2.4;
    const geo = wallFaceGeo(kind, k, i, sign, s0, s1, 0, WALL_H, tint, uOff, seed);
    buckets[type === 'brick' ? 'brick' : 'wall'].push(geo);
    // Concrete plinth at the foot of the wall.
    const lat = sign * (WALL_T / 2 + 0.012);
    buckets.detail.push(edgeBoxGeo(kind, k, (s0 + s1) / 2, CELL, lat, 0.055, 0.11, 0.03, C.plinth));
    dressWallFace1(buckets, layout, kind, k, i, sign, s0, s1, type, seed);
  }
}

function addJaggedChunk(buckets, x, y, z, sx, sy, sz, rx, ry, rz) {
  const g = new THREE.BoxGeometry(sx, sy, sz);
  g.rotateX(rx);
  g.rotateY(ry);
  g.rotateZ(rz);
  g.translate(x, y, z);
  buckets.detail.push(g);
  const n = g.attributes.position.count;
  const arr = new Float32Array(n * 3);
  for (let p = 0; p < n; p++) {
    arr[p * 3] = 0.4; arr[p * 3 + 1] = 0.42; arr[p * 3 + 2] = 0.41;
  }
  g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
}

// Closed concrete wall with a hole smashed through it. Rusty rebar juts out of
// the broken edges and concrete rubble lies at the foot.
export function buildHoleWall1(buckets, world, kind, k, i, hole) {
  const { layout, seed } = world;
  const adj = adjacentCells(kind, k, i);
  const s0 = i * CELL, c = s0 + CELL / 2, half = hole.width / 2, H = hole.height;
  for (const sign of [-1, 1]) {
    const cell = sign < 0 ? adj[0] : adj[1];
    const type = layout.cellType(cell.x, cell.z);
    if (type === 'void') continue;
    const tint = TINTS1[type] || TINTS1.hall;
    const uOff = hash2(k * 3 + (kind === 'v' ? 0 : 7), i * 5 + (sign > 0 ? 1 : 0), (seed ^ 0x9e3779b9) >>> 0) * 2.4;
    buckets.wall.push(wallFaceGeo(kind, k, i, sign, s0, c - half, 0, WALL_H, tint, uOff, seed));
    buckets.wall.push(wallFaceGeo(kind, k, i, sign, c + half, s0 + CELL, 0, WALL_H, tint, uOff, seed));
    buckets.wall.push(wallFaceGeo(kind, k, i, sign, c - half, c + half, H, WALL_H, tint, uOff, seed));
  }
  buckets.wall.push(edgeBoxGeo(kind, k, (s0 + c - half) / 2, c - half - s0, 0, WALL_H / 2, WALL_H, WALL_T - 0.012, C.core));
  buckets.wall.push(edgeBoxGeo(kind, k, (c + half + s0 + CELL) / 2, s0 + CELL - c - half, 0, WALL_H / 2, WALL_H, WALL_T - 0.012, C.core));
  buckets.wall.push(edgeBoxGeo(kind, k, c, hole.width, 0, (H + WALL_H) / 2, WALL_H - H, WALL_T - 0.012, C.core));

  const h1 = hash2(k * 3 + 5, i * 7 + 1, (seed ^ 0x2545f491) >>> 0);
  const h2 = hash2(k * 11 + 9, i * 5 + 2, (seed ^ 0x2545f491) >>> 0);
  // Jagged broken edges: tilted concrete chunks around the opening on both faces.
  const chunkAt = (along, y, out, sx, sy, sz, rx, ry, rz) => {
    const px = kind === 'v' ? k * CELL + out : along;
    const pz = kind === 'v' ? along : k * CELL + out;
    addJaggedChunk(buckets, px, y, pz, sx, sy, sz, rx, ry, rz);
  };
  chunkAt(c - half + 0.06, 0.35 + h1 * 0.5, 0, 0.2, 0.42, 0.24, 0.2, 0, 0.25);
  chunkAt(c + half - 0.05, 1.2 + h2 * 0.5, 0, 0.22, 0.36, 0.26, -0.2, 0, -0.3);
  chunkAt(c - half + 0.03, H - 0.18, 0, 0.3, 0.28, 0.22, 0.3, 0.2, 0.35);
  chunkAt(c + half - 0.04, H - 0.3, 0, 0.26, 0.3, 0.24, -0.25, -0.2, -0.2);
  // Rebar: bent rods reaching out of both jambs and the lintel.
  const rods = 7;
  for (let n = 0; n < rods; n++) {
    const left = n % 2 === 0;
    const edge = left ? c - half : c + half;
    const inward = left ? 1 : -1;
    const y0 = 0.45 + ((n * 0.37 + h1) % 1) * (H - 0.7);
    const out = (n % 3 - 1) * 0.07;
    const len = 0.4 + ((n * 0.61 + h2) % 1) * 0.5;
    const bend = (n % 2 ? 1 : -1) * (0.1 + h2 * 0.22);
    const a = kind === 'v' ? { x: k * CELL + out, z: edge - inward * 0.06 } : { x: edge - inward * 0.06, z: k * CELL + out };
    const b = kind === 'v' ? { x: k * CELL + out * 1.6, z: edge + inward * len } : { x: edge + inward * len, z: k * CELL + out * 1.6 };
    const mid = { x: (a.x + b.x) / 2, y: y0 + bend * 0.25, z: (a.z + b.z) / 2 };
    buckets.metal.push(rodGeo(a.x, y0, a.z, mid.x, mid.y, mid.z, 0.015, C.rebar, 6));
    buckets.metal.push(rodGeo(mid.x, mid.y, mid.z, b.x, b.y ? y0 + bend * 0.9 : y0 + bend, b.z, 0.014, C.rust, 6));
  }
  // Rubble on the floor on both sides of the wall.
  const rubble = [
    [c - half - 0.25, 0.1, 0.26, 0.2, 0.3, 0.3], [c + half + 0.3, 0.07, 0.2, 0.14, 0.24, 0.5],
    [c - half - 0.7, 0.06, 0.16, 0.12, 0.2, 0.8], [c + half + 0.75, 0.08, 0.22, 0.16, 0.26, 1.1],
    [c + 0.2, 0.05, 0.14, 0.1, 0.18, 0.3],
  ];
  for (const [al, y, sx, sy, sz, ang] of rubble) {
    for (const side of [-0.55, 0.55]) {
      const px = kind === 'v' ? k * CELL + side : al;
      const pz = kind === 'v' ? al : k * CELL + side;
      addJaggedChunk(buckets, px, y, pz, sx, sy, sz, ang * 0.2, ang, ang * 0.35);
    }
  }
  // Dust / grime decal at the opening foot.
  const dp = kind === 'v' ? { x: k * CELL, z: c } : { x: c, z: k * CELL };
  buckets.decals.push(decalGeo(11, 2.6, 2.2, dp.x, 0.016, dp.z, 0, [0.8, 0.8, 0.8], { floor: true }));
}

export function buildPortal1(buckets, world, kind, k, i, portal) {
  const { layout, seed } = world;
  const adj = adjacentCells(kind, k, i);
  const s0 = i * CELL, s1 = s0 + CELL, c = (s0 + s1) / 2;
  const half = portal.width / 2, H = portal.height;
  const type = portal.type;
  for (const sign of [-1, 1]) {
    const cell = sign < 0 ? adj[0] : adj[1];
    const t = layout.cellType(cell.x, cell.z);
    if (t === 'void') continue;
    const tint = TINTS1[t] || TINTS1.hall;
    const uOff = hash2(k * 3 + (kind === 'v' ? 0 : 7), i * 5 + (sign > 0 ? 1 : 0), (seed ^ 0x9e3779b9) >>> 0) * 2.4;
    buckets.wall.push(wallFaceGeo(kind, k, i, sign, s0, c - half, 0, WALL_H, tint, uOff, seed));
    buckets.wall.push(wallFaceGeo(kind, k, i, sign, c + half, s1, 0, WALL_H, tint, uOff, seed));
    buckets.wall.push(wallFaceGeo(kind, k, i, sign, c - half, c + half, H, WALL_H, tint, uOff, seed));
    const lat = sign * (WALL_T / 2 + 0.012);
    buckets.detail.push(edgeBoxGeo(kind, k, (s0 + c - half) / 2, c - half - s0, lat, 0.055, 0.11, 0.03, C.plinth));
    buckets.detail.push(edgeBoxGeo(kind, k, (c + half + s1) / 2, s1 - c - half, lat, 0.055, 0.11, 0.03, C.plinth));
  }
  // Core stubs and header.
  buckets.wall.push(edgeBoxGeo(kind, k, (s0 + c - half) / 2, c - half - s0, 0, WALL_H / 2, WALL_H, WALL_T - 0.012, C.core));
  buckets.wall.push(edgeBoxGeo(kind, k, (c + half + s1) / 2, s1 - c - half, 0, WALL_H / 2, WALL_H, WALL_T - 0.012, C.core));
  buckets.wall.push(edgeBoxGeo(kind, k, c, portal.width, 0, (H + WALL_H) / 2, WALL_H - H, WALL_T - 0.012, C.core));
  // Steel frame: jambs + lintel.
  const frameCol = type === 'door' ? C.steelDark : type === 'base' ? [0.36, 0.35, 0.2] : C.steel;
  buckets.metal.push(edgeBoxGeo(kind, k, c - half - 0.035, 0.07, 0, H / 2, H, WALL_T + 0.055, frameCol));
  buckets.metal.push(edgeBoxGeo(kind, k, c + half + 0.035, 0.07, 0, H / 2, H, WALL_T + 0.055, frameCol));
  buckets.metal.push(edgeBoxGeo(kind, k, c, portal.width + 0.14, 0, H + 0.035, 0.07, WALL_T + 0.055, frameCol));
  // Threshold plate on the floor.
  buckets.metal.push(edgeBoxGeo(kind, k, c, portal.width, 0, 0.008, 0.016, WALL_T + 0.16, [0.28, 0.3, 0.3]));

  // Which side is the corridor? (+1 = positive cell side / +X / +Z.)
  const corrSide = layout.cellType(adj[0].x, adj[0].z) === 'corridor' || layout.cellType(adj[0].x, adj[0].z) === 'exit2' ? -1 : 1;

  if (type === 'door') {
    // Two steel push doors, shoved open into the corridor.
    const ang = 1.72;
    for (const dir of [1, -1]) {
      const L = half - 0.06, Hd = H - 0.1;
      const hingeAlong = c + dir * (half + 0.015);
      const hx = kind === 'v' ? k * CELL : hingeAlong;
      const hz = kind === 'v' ? hingeAlong : k * CELL;
      const yawClosed = kind === 'h' ? (dir > 0 ? 0 : Math.PI) : (dir > 0 ? -Math.PI / 2 : Math.PI / 2);
      const yaw = kind === 'h' ? yawClosed - dir * corrSide * ang : yawClosed + dir * corrSide * ang;
      localBox(buckets.metal, L, Hd, 0.05, dir * L / 2, Hd / 2 + 0.03, 0, hx, hz, yaw, C.door);
      localBox(buckets.metal, L * 0.98, 0.2, 0.056, dir * L / 2, 0.17, 0, hx, hz, yaw, [0.1, 0.14, 0.125]);
      for (const bz of [0.045, -0.045]) {
        localBox(buckets.metal, L * 0.68, 0.055, 0.036, dir * L * 0.52, 1.04, bz, hx, hz, yaw, C.doorBar);
      }
      // Small wired-glass slit near the top.
      localBox(buckets.detail, L * 0.34, 0.16, 0.056, dir * L * 0.5, Hd - 0.32, 0, hx, hz, yaw, [0.05, 0.07, 0.07]);
    }
    // Green EXIT signs above the door on both faces.
    const signY = H + 0.37;
    if (kind === 'h') {
      for (const sign of [-1, 1]) addExitSignMesh(buckets, c, signY, k * CELL + sign * (WALL_T / 2 + 0.06), 'z');
    } else {
      for (const sign of [-1, 1]) addExitSignMesh(buckets, k * CELL + sign * (WALL_T / 2 + 0.06), signY, c, 'x');
    }
    // Hazard strip on the hall-side lintel just under the sign.
    const haz = kind === 'h' ? { x: c, z: k * CELL - corrSide * (WALL_T / 2 + 0.008) } : { x: k * CELL - corrSide * (WALL_T / 2 + 0.008), z: c };
    const hyaw = kind === 'h' ? (corrSide > 0 ? Math.PI : 0) : (corrSide > 0 ? -Math.PI / 2 : Math.PI / 2);
    buckets.decals.push(decalGeo(4, 1.7, 0.26, haz.x, H + 0.1, haz.z, hyaw, [1, 1, 1]));
  } else if (type === 'base') {
    // Yellow paint bands on the jambs and a small M.E.G. mark on the corridor side.
    for (const s of [-1, 1]) {
      buckets.metal.push(edgeBoxGeo(kind, k, c + s * (half + 0.035), 0.09, 0, 0.95, 0.35, WALL_T + 0.075, C.yellow));
    }
    for (const sign of [-1, 1]) {
      const p = facePoint(kind, k, i, sign, c, H + 0.42, 0.01);
      const yaw = kind === 'v' ? (sign > 0 ? Math.PI / 2 : -Math.PI / 2) : (sign > 0 ? 0 : Math.PI);
      buckets.decals.push(decalGeo(3, 0.95, 0.95, p.x, p.y, p.z, yaw, [1, 0.95, 0.55]));
    }
  } else if (type === 'room') {
    // A plain timber door, swung open into the room.
    const L = half - 0.04, Hd = H - 0.08;
    const hingeAlong = c + half + 0.01;
    const hx = kind === 'v' ? k * CELL : hingeAlong;
    const hz = kind === 'v' ? hingeAlong : k * CELL;
    const yawClosed = kind === 'h' ? Math.PI : Math.PI / 2;
    const ang = 1.8;
    const yaw = kind === 'h' ? yawClosed + corrSide * ang : yawClosed - corrSide * ang;
    localBox(buckets.detail, L, Hd, 0.045, L / 2, Hd / 2 + 0.02, 0, hx, hz, yaw, C.woodDark);
    localBox(buckets.metal, 0.05, 0.14, 0.06, L - 0.09, 1.02, 0, hx, hz, yaw, C.steel);
    localBox(buckets.metal, 0.05, 0.14, 0.06, L - 0.09, 1.02, 0.045, hx, hz, yaw, C.steel);
    localBox(buckets.metal, 0.05, 0.14, 0.06, L - 0.09, 1.02, -0.045, hx, hz, yaw, C.steel);
  }
}
