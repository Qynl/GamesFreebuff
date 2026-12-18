import * as THREE from 'three';
import { CELL, WALL_T, adjacentCells } from '../levels/level0.js';
import { hash2 } from '../core/utils.js';
import {
  C2, T2, L2, faceYaw, facePoint2, wallFaceGeo2, edgeBoxGeo2, decalGeo, boxGeo, rodGeo,
  pipeGeo, sphereGeo, setGeoColor, localBox, torusGeo,
} from './l2Kit.js';
import {
  addPipe2, addValveFace, addGaugeFace, addWallVent2, addCableRun2, addWallCollar2, addHangingCable2,
} from './l2Pipes.js';

// Level 2 walls: chalky concrete and muddy brick, sealed steel doors, pipe
// runs hugging the wall faces, open steel/timber portal doors, threshold
// arches between zones, the sealed arrival door and the red Level 3 fire exit.

export function wallSideFor(kind, sign) {
  if (kind === 'v') return sign < 0 ? 1 : 3; // cell's east wall / west wall
  return sign < 0 ? 2 : 0;                    // cell's south wall / north wall
}

function facePos(kind, k, i, sign, along, y, out) {
  return facePoint2(kind, k, i, sign, along, y, out);
}

// Box lying flat against a wall face. `w` is the width along the wall.
function faceBox(bucket, kind, k, i, sign, along, y, w, h, out, thick, color) {
  const p = facePos(kind, k, i, sign, along, y, out);
  const g = new THREE.BoxGeometry(w, h, thick);
  g.rotateY(faceYaw(kind, sign));
  g.translate(p.x, p.y, p.z);
  bucket.push(setGeoColor(g, color));
}

// Painted number / name plate with no texture in the atlas: a small steel
// rectangle with a stamped bar.
function addPlate(buckets, kind, k, i, sign, along, y, w, h, color = [0.62, 0.58, 0.44]) {
  faceBox(buckets.metal, kind, k, i, sign, along, y, w, h, 0.012, 0.03, C2.steelDark);
  faceBox(buckets.detail, kind, k, i, sign, along, y, w - 0.05, h - 0.05, 0.022, 0.02, color);
}

// A steel door set into a wall (never opens — sealed rooms and void views).
export function addSealedDoor2(buckets, kind, k, i, sign, style, seed) {
  const along = (i + 0.5) * CELL;
  const r = hash2(k * 13 + 3, i * 7 + (sign > 0 ? 1 : 2), (seed ^ 0x714ac1) >>> 0);
  const leafCol = style === 'cream' ? C2.doorCream
    : style === 'grey' ? C2.doorGrey
      : style === 'wood' ? C2.woodDark
        : style === 'void' ? [0.19, 0.2, 0.21] : C2.doorGrey;
  const W = 1.14, H = 2.08, cy = H / 2 + 0.02;
  // Frame and recess.
  faceBox(buckets.metal, kind, k, i, sign, along, cy, W + 0.14, H + 0.1, 0.008, 0.05, C2.steelDark);
  faceBox(buckets.metal, kind, k, i, sign, along, cy, W, H, 0.026, 0.04, leafCol);
  // Door panels (embossed rectangles).
  const pcol = leafCol.map((v) => v * 0.84);
  const hcol = leafCol.map((v) => Math.min(1, v * 1.14));
  faceBox(buckets.detail, kind, k, i, sign, along, cy + 0.52, W - 0.26, 0.72, 0.048, 0.025, pcol);
  faceBox(buckets.detail, kind, k, i, sign, along, cy - 0.5, W - 0.26, 0.72, 0.048, 0.025, pcol);
  faceBox(buckets.detail, kind, k, i, sign, along, cy + 0.52, W - 0.42, 0.56, 0.052, 0.02, hcol);
  faceBox(buckets.detail, kind, k, i, sign, along, cy - 0.5, W - 0.42, 0.56, 0.052, 0.02, hcol);
  // Handle and hinges.
  faceBox(buckets.metal, kind, k, i, sign, along + 0.38, 1.02, 0.05, 0.2, 0.075, 0.05, C2.steelLight);
  faceBox(buckets.metal, kind, k, i, sign, along + 0.33, 1.04, 0.14, 0.045, 0.09, 0.045, C2.steelLight);
  for (const hy of [0.36, 1.04, 1.72]) {
    faceBox(buckets.metal, kind, k, i, sign, along - 0.55, hy, 0.06, 0.16, 0.05, 0.05, C2.steel);
  }
  // Kick plate.
  faceBox(buckets.metal, kind, k, i, sign, along, 0.22, W - 0.12, 0.24, 0.05, 0.02, C2.steel);
  if (style === 'void') {
    // A small wired window looking into nothing.
    faceBox(buckets.metal, kind, k, i, sign, along, 1.56, 0.5, 0.62, 0.06, 0.035, C2.steelDark);
    faceBox(buckets.detail, kind, k, i, sign, along, 1.56, 0.4, 0.52, 0.072, 0.02, [0.015, 0.016, 0.02]);
    faceBox(buckets.metal, kind, k, i, sign, along, 1.56, 0.025, 0.52, 0.08, 0.02, C2.steel);
    faceBox(buckets.metal, kind, k, i, sign, along, 1.56, 0.4, 0.025, 0.08, 0.02, C2.steel);
  } else if (style !== 'wood') {
    // Small wired-glass slit near the top.
    faceBox(buckets.metal, kind, k, i, sign, along, 1.62, 0.38, 0.22, 0.06, 0.03, C2.steelDark);
    faceBox(buckets.detail, kind, k, i, sign, along, 1.62, 0.3, 0.14, 0.07, 0.02, [0.04, 0.055, 0.055]);
  }
  // Number plate above the frame.
  faceBox(buckets.metal, kind, k, i, sign, along + (r - 0.5) * 0.2, 2.3, 0.3, 0.14, 0.05, 0.03, C2.steelDark);
  faceBox(buckets.detail, kind, k, i, sign, along + (r - 0.5) * 0.2, 2.3, 0.24, 0.08, 0.068, 0.015, [0.62, 0.58, 0.44]);
}

// Horizontal pipe run on a wall face.
function wallPipe(buckets, kind, k, i, sign, y, r, color, opts = {}) {
  const { out = 0.02, len = CELL - 0.24, ...rest } = opts;
  const p = facePos(kind, k, i, sign, (i + 0.5) * CELL, y, out + r + 0.02);
  const axis = kind === 'v' ? 'z' : 'x';
  addPipe2(buckets, axis, p.x, y, p.z, len, r, color, rest);
  // Wall clamps.
  for (const s of [-1.25, 1.25]) {
    const along = (i + 0.5) * CELL + s;
    const q = facePos(kind, k, i, sign, along, y, out + 0.02);
    const g = kind === 'v'
      ? boxGeo(0.07, r * 2.3 + 0.08, 0.09, q.x, y, q.z, C2.steelDark)
      : boxGeo(0.09, r * 2.3 + 0.08, 0.07, q.x, y, q.z, C2.steelDark);
    buckets.metal.push(g);
  }
}

// Room-name stencil and hazard paint for a wall face.
function dressWallFace2(buckets, world, kind, k, i, sign, s0, s1, type, seed) {
  const { layout } = world;
  const adj = adjacentCells(kind, k, i);
  const cell = sign < 0 ? adj[0] : adj[1];
  const side = wallSideFor(kind, sign);
  const machine = layout.machineOnWall ? layout.machineOnWall(cell.x, cell.z, side) : null;
  const mid = (s0 + s1) / 2;
  const yaw = faceYaw(kind, sign);
  const r = hash2(k * 7 + (kind === 'v' ? 1 : 3), i * 11 + (sign > 0 ? 5 : 2), (seed ^ 0x5bd1e995) >>> 0);
  const r2 = hash2(k * 13 + 2, i * 17 + (sign > 0 ? 3 : 4), (seed ^ 0x1b873593) >>> 0);
  const r3 = hash2(k * 5 + 9, i * 3 + 7, (seed ^ 0x27d4eb2f) >>> 0);

  // Sealed door (hand-placed hints win over the hashed roll).
  const hint = layout.lockedDoorHint ? layout.lockedDoorHint(kind, k, i, sign) : null;
  let sealed = false;
  if (hint && !machine) {
    addSealedDoor2(buckets, kind, k, i, sign, hint.style, seed);
    sealed = true;
  } else if (!machine && (type === 'tunnel' || type === 'brick' || type === 'brownout' || type === 'storage' || type === 'tram')
    && r < 0.075 && type !== 'arrival' && type !== 'exit3') {
    const style = r2 < 0.34 ? 'cream' : r2 < 0.62 ? 'grey' : r2 < 0.84 ? 'void' : 'wood';
    addSealedDoor2(buckets, kind, k, i, sign, style, seed);
    sealed = true;
  }

  // Grime / rust / damp patch low on the wall.
  if (r2 < 0.42 && !sealed) {
    const idx = r2 < 0.14 ? 10 : r2 < 0.3 ? 11 : 9;
    const p = facePoint2(kind, k, i, sign, mid + (r2 - 0.2) * 7, 0.95 + r * 0.4, 0.009);
    buckets.decals.push(decalGeo(idx, 1.6 + r * 0.8, 1.25 + r2 * 0.9, p.x, p.y, p.z, yaw, [1, 1, 1]));
  }

  // Top-of-wall cable tray on some faces.
  if ((type === 'brownout' || type === 'control' || type === 'tram') && r3 < 0.7 && !machine) {
    const p = facePoint2(kind, k, i, sign, mid, 2.38, 0.05);
    const axis = kind === 'v' ? 'z' : 'x';
    addCableRun2(buckets, axis, p.x, p.y, p.z, CELL - 0.3, r3, { count: 3 });
  }

  // Low-level pipes and wall conduit.
  const lowOK = !sealed && !machine;
  if (lowOK) {
    if (type === 'hot' || type === 'pump') {
      // Lagged steam main and a cold return line wrapping the corner.
      wallPipe(buckets, kind, k, i, sign, 0.5, 0.05, C2.pipeRust, { lag: r3 < 0.5 });
      if (r < 0.7) wallPipe(buckets, kind, k, i, sign, 1.16, 0.032, C2.pipeTeal);
    } else if (type === 'cool') {
      wallPipe(buckets, kind, k, i, sign, 0.42, 0.045, C2.pipeTeal, { lag: true });
    } else if (type === 'tunnel' || type === 'junction' || type === 'storage' || type === 'arrival' || type === 'exit3') {
      if (r < 0.62) wallPipe(buckets, kind, k, i, sign, 0.34, 0.034, r2 < 0.5 ? C2.pipeDark : C2.pipeRust);
    } else if (type === 'tram') {
      wallPipe(buckets, kind, k, i, sign, 0.4, 0.055, C2.pipeRust, { lag: true });
    } else if (type === 'brick') {
      if (r < 0.6) wallPipe(buckets, kind, k, i, sign, 0.38, 0.04, C2.pipeGreen);
    }
  }

  // High pipes (always, even above machinery — the ceiling is a nest of them).
  const ph = type === 'hot' || type === 'pump' ? 2.3 : type === 'cool' ? 2.42 : 2.34;
  if (type === 'hot' || type === 'pump') {
    wallPipe(buckets, kind, k, i, sign, ph, 0.075, C2.pipeRust, { lag: true, out: 0.05 });
    wallPipe(buckets, kind, k, i, sign, ph - 0.24, 0.045, C2.pipeYellow, { out: 0.04 });
  } else if (type === 'cool') {
    wallPipe(buckets, kind, k, i, sign, ph, 0.055, C2.pipeTeal, { out: 0.05 });
    wallPipe(buckets, kind, k, i, sign, ph - 0.2, 0.032, C2.pipeDark, { out: 0.04 });
  } else if (type === 'tram') {
    wallPipe(buckets, kind, k, i, sign, ph, 0.065, C2.pipeRust, { out: 0.05 });
    if (r < 0.7) wallPipe(buckets, kind, k, i, sign, ph - 0.22, 0.04, C2.pipeDark, { out: 0.04 });
  } else if (type !== 'camp' || r < 0.4) {
    wallPipe(buckets, kind, k, i, sign, ph, 0.048, r2 < 0.5 ? C2.pipeTeal : C2.pipeDark, { out: 0.045 });
    if (r < 0.55) wallPipe(buckets, kind, k, i, sign, ph - 0.2, 0.032, r2 < 0.5 ? C2.pipeRust : C2.pipeGreen, { out: 0.04 });
  }

  // Zone-specific fittings and stencils.
  const along = mid + (r - 0.5) * 1.1;
  if (type === 'hot' || type === 'pump') {
    if (lowOK) {
      // Valve wheel and pressure gauge clustered mid-wall.
      const vy = 1.28 + (r2 - 0.5) * 0.2;
      const vp = facePoint2(kind, k, i, sign, mid + (r - 0.5) * 1.6, vy, 0.02);
      addValveFace(buckets, vp.x - (kind === 'v' ? sign * 0.02 : 0), vy, vp.z - (kind === 'h' ? sign * 0.02 : 0), yaw, 0.19 + r3 * 0.06);
      // Feed pipe from the valve back into the wall.
      const gp = facePoint2(kind, k, i, sign, mid + (r - 0.5) * 1.6, vy, 0.02);
      if (kind === 'v') buckets.metal.push(rodGeo(gp.x, vy, gp.z, gp.x, vy, gp.z + 0.32, 0.04, C2.pipeRust, 7));
      else buckets.metal.push(rodGeo(gp.x, vy, gp.z, gp.x + 0.32, vy, gp.z, 0.04, C2.pipeRust, 7));
      const g2 = facePoint2(kind, k, i, sign, mid + (r2 - 0.5) * 2.1, 1.72, 0.025);
      addGaugeFace(buckets, g2.x, 1.72, g2.z, yaw, 0.1, (r3 - 0.5) * 2.6, { body: 0.05 });
    }
    if (r < 0.5) {
      const p = facePoint2(kind, k, i, sign, along, 1.66, 0.012);
      buckets.decals.push(decalGeo(2, 0.86, 0.86, p.x, p.y, p.z, yaw, [1, 1, 1]));
    }
    const hp = facePoint2(kind, k, i, sign, mid, 2.62, 0.012);
    if (r2 < 0.4) buckets.decals.push(decalGeo(4, 1.6, 0.2, hp.x, 2.6, hp.z, yaw, [1, 1, 1]));
  } else if (type === 'brownout') {
    // Dead junction box with hanging cables.
    if (lowOK && r < 0.75) {
      const jp = facePoint2(kind, k, i, sign, mid + (r2 - 0.5) * 1.4, 1.45, 0.06);
      const yw = faceYaw(kind, sign);
      const g = new THREE.BoxGeometry(0.5, 0.62, 0.12);
      g.rotateY(yw); g.translate(jp.x, 1.45, jp.z);
      buckets.metal.push(setGeoColor(g, C2.steelDark));
      const g2 = new THREE.BoxGeometry(0.38, 0.48, 0.05);
      g2.rotateY(yw); g2.translate(jp.x, 1.45, jp.z);
      buckets.detail.push(setGeoColor(g2, [0.2, 0.21, 0.22]));
      // conduit down to the floor.
      const cq = facePoint2(kind, k, i, sign, mid + (r2 - 0.5) * 1.4 - 0.1, 0.6, 0.07);
      buckets.metal.push(rodGeo(cq.x, 1.16, cq.z, cq.x, 0.06, cq.z, 0.022, C2.steelDark, 6));
      const hc = facePoint2(kind, k, i, sign, mid + (r2 - 0.5) * 1.4 + 0.5, 2.4, 0.2);
      addHangingCable2(buckets, hc.x, 2.7, hc.z, 0.75 + r3 * 0.5, r3 + k);
    }
  } else if (type === 'cool') {
    if (lowOK && r < 0.6) {
      addWallVent2(buckets, kind, k, i, sign, along, 0.62, 0.95, 0.52);
    }
    const p = facePoint2(kind, k, i, sign, along, 1.72, 0.012);
    if (r < 0.34) buckets.decals.push(decalGeo(5, 0.9, 0.5, p.x, p.y, p.z, yaw, [0.86, 0.96, 1.0]));
  } else if (type === 'control') {
    if (lowOK && r < 0.55) addWallVent2(buckets, kind, k, i, sign, along, 0.66, 0.85, 0.48);
    if (lowOK && r2 < 0.45) {
      // A dead wall monitor with a green standby screen.
      const p = facePos(kind, k, i, sign, mid + (r - 0.5) * 1.3, 1.52, 0.07);
      faceBox(buckets.metal, kind, k, i, sign, mid + (r - 0.5) * 1.3, 1.52, 0.64, 0.5, 0.06, 0.1, C2.steelDark);
      faceBox(buckets.detail, kind, k, i, sign, mid + (r - 0.5) * 1.3, 1.53, 0.5, 0.36, 0.115, 0.02, C2.screen);
      faceBox(buckets.glow, kind, k, i, sign, mid + (r - 0.5) * 1.3, 1.53, 0.04, 0.04, 0.13, 0.02, C2.screenGlow);
      void p;
    }
  } else if (type === 'camp') {
    if (lowOK && r < 0.4) {
      const p = facePoint2(kind, k, i, sign, along, 1.5, 0.012);
      buckets.decals.push(decalGeo(9, 1.3, 1.1, p.x, 1.0, p.z, yaw, [0.8, 0.74, 0.62]));
    }
  } else {
    // Generic tunnel stencils and hazard bands.
    if (lowOK && type === 'junction' && r < 0.6) {
      const p = facePoint2(kind, k, i, sign, along, 1.68, 0.012);
      buckets.decals.push(decalGeo(5, 0.9, 0.5, p.x, p.y, p.z, yaw, [0.86, 0.86, 0.82]));
      const hp = facePoint2(kind, k, i, sign, mid, 0.44, 0.012);
      buckets.decals.push(decalGeo(4, 1.9, 0.26, hp.x, 0.44, hp.z, yaw, [1, 1, 1]));
    } else if (lowOK && r < 0.2) {
      const idx = type === 'tram' ? 13 : type === 'storage' ? 14 : type === 'arrival' ? 0 : (r2 < 0.5 ? 7 : 0);
      const p = facePoint2(kind, k, i, sign, along, 1.7, 0.012);
      buckets.decals.push(decalGeo(idx, 1.0, 1.0, p.x, p.y, p.z, yaw, [0.86, 0.86, 0.8]));
    } else if (lowOK && r < 0.34 && type === 'tram') {
      const hp = facePoint2(kind, k, i, sign, mid, 0.5, 0.012);
      buckets.decals.push(decalGeo(4, 2.0, 0.26, hp.x, 0.5, hp.z, yaw, [1, 1, 1]));
    }
  }

  // Room name plates above door-height on the bigger rooms.
  if (!sealed && r3 < 0.3) {
    if (type === 'pump') {
      const p = facePoint2(kind, k, i, sign, along, 1.85, 0.014);
      buckets.decals.push(decalGeo(12, 1.0, 1.0, p.x, p.y, p.z, yaw, [0.9, 0.86, 0.76]));
    } else if (type === 'storage') {
      const p = facePoint2(kind, k, i, sign, along, 1.85, 0.014);
      buckets.decals.push(decalGeo(14, 1.0, 1.0, p.x, p.y, p.z, yaw, [0.9, 0.86, 0.76]));
    } else if (type === 'control') {
      const p = facePoint2(kind, k, i, sign, along, 1.9, 0.014);
      buckets.decals.push(decalGeo(15, 1.0, 1.0, p.x, p.y, p.z, yaw, [0.86, 0.9, 0.9]));
    } else if (type === 'tram') {
      const p = facePoint2(kind, k, i, sign, along, 1.9, 0.014);
      buckets.decals.push(decalGeo(13, 1.0, 1.0, p.x, p.y, p.z, yaw, [0.92, 0.86, 0.76]));
    }
  }
}

// ---- closed wall -----------------------------------------------------------

export function buildL2ClosedWall(buckets, world, kind, k, i) {
  const { layout, seed } = world;
  const adj = adjacentCells(kind, k, i);
  const tA = layout.cellType(adj[0].x, adj[0].z);
  const tB = layout.cellType(adj[1].x, adj[1].z);
  if (tA === 'void' && tB === 'void') return;
  const s0 = i * CELL, s1 = s0 + CELL, c = s0 + CELL / 2;

  // Sealed arrival door on the north wall of the arrival stub.
  const isArrivalDoor = kind === 'h' && k === -1 && i === 0 && tB === 'arrival';

  // Wear layer: some faces have lost their wall face to rough exposed block.
  buckets.wall.push(edgeBoxGeo2(kind, k, c, CELL, 0, L2 / 2, L2, WALL_T - 0.012, C2.core));
  for (const sign of [-1, 1]) {
    const cell = sign < 0 ? adj[0] : adj[1];
    const type = layout.cellType(cell.x, cell.z);
    if (type === 'void') continue;
    const tint = T2[type] || T2.tunnel;
    const uOff = hash2(k * 3 + (kind === 'v' ? 0 : 7), i * 5 + (sign > 0 ? 1 : 0), (seed ^ 0x9e3779b9) >>> 0) * 2.4;
    const gf = wallFaceGeo2(kind, k, i, sign, s0, s1, 0, L2, tint, uOff, seed);
    if (gf) buckets[type === 'brick' ? 'brick' : 'wall'].push(gf);
    // Skirting.
    const lat = sign * (WALL_T / 2 + 0.014);
    buckets.detail.push(edgeBoxGeo2(kind, k, c, CELL, lat, 0.05, 0.1, 0.032, C2.plinth));
    if (isArrivalDoor && sign > 0) {
      addArrivalDoor2(buckets, kind, k, i, sign);
      continue;
    }
    // The Level 3 fire exit wall face is left bare for the red door assembly.
    const exE = layout.exit && layout.exit.edge;
    if (exE && exE.kind === kind && exE.k === k && exE.i === i && type === 'exit3') continue;
    dressWallFace2(buckets, world, kind, k, i, sign, s0, s1, type, seed);
  }
  const exE2 = layout.exit && layout.exit.edge;
  if (exE2 && exE2.kind === kind && exE2.k === k && exE2.i === i) buildL2ExitDoor2(buckets, world);
}

// ---- portal doors ----------------------------------------------------------

const PORTAL_DECALS = {
  'pump-west': 12, 'pump-north': 12,
  'storage-west': 14, 'storage-east': 14,
  control: 15, camp: -1,
};

export function buildL2Portal(buckets, world, kind, k, i, portal) {
  const { layout, seed } = world;
  const adj = adjacentCells(kind, k, i);
  const s0 = i * CELL, s1 = s0 + CELL, c = (s0 + s1) / 2;
  const half = portal.width / 2, H = portal.height;
  for (const sign of [-1, 1]) {
    const cell = sign < 0 ? adj[0] : adj[1];
    const t = layout.cellType(cell.x, cell.z);
    if (t === 'void') continue;
    const tint = T2[t] || T2.tunnel;
    const uOff = hash2(k * 3 + (kind === 'v' ? 0 : 7), i * 5 + (sign > 0 ? 1 : 0), (seed ^ 0x9e3779b9) >>> 0) * 2.4;
    buckets.wall.push(wallFaceGeo2(kind, k, i, sign, s0, c - half, 0, L2, tint, uOff, seed));
    buckets.wall.push(wallFaceGeo2(kind, k, i, sign, c + half, s1, 0, L2, tint, uOff, seed));
    buckets.wall.push(wallFaceGeo2(kind, k, i, sign, c - half, c + half, H, L2, tint, uOff, seed));
    const lat = sign * (WALL_T / 2 + 0.014);
    buckets.detail.push(edgeBoxGeo2(kind, k, (s0 + c - half) / 2, c - half - s0, lat, 0.05, 0.1, 0.03, C2.plinth));
    buckets.detail.push(edgeBoxGeo2(kind, k, (c + half + s1) / 2, s1 - c - half, lat, 0.05, 0.1, 0.03, C2.plinth));
  }
  // Core stubs and header.
  buckets.wall.push(edgeBoxGeo2(kind, k, (s0 + c - half) / 2, c - half - s0, 0, L2 / 2, L2, WALL_T - 0.012, C2.core));
  buckets.wall.push(edgeBoxGeo2(kind, k, (c + half + s1) / 2, s1 - c - half, 0, L2 / 2, L2, WALL_T - 0.012, C2.core));
  buckets.wall.push(edgeBoxGeo2(kind, k, c, portal.width, 0, (H + L2) / 2, L2 - H, WALL_T - 0.012, C2.core));
  // Steel frame: jambs + lintel + threshold.
  const frameCol = portal.type === 'timber' ? C2.woodDark : C2.steelDark;
  buckets.metal.push(edgeBoxGeo2(kind, k, c - half - 0.04, 0.08, 0, H / 2, H, WALL_T + 0.07, frameCol));
  buckets.metal.push(edgeBoxGeo2(kind, k, c + half + 0.04, 0.08, 0, H / 2, H, WALL_T + 0.07, frameCol));
  buckets.metal.push(edgeBoxGeo2(kind, k, c, portal.width + 0.16, 0, H + 0.04, 0.08, WALL_T + 0.07, frameCol));
  buckets.metal.push(edgeBoxGeo2(kind, k, c, portal.width, 0, 0.008, 0.016, WALL_T + 0.18, [0.2, 0.21, 0.21]));

  // Open door leaf, swung into the room/corridor on one side.
  const leafCol = portal.leaf === 'cream' ? C2.doorCream : portal.leaf === 'wood' ? C2.wood : C2.doorGrey;
  const swing = (portal.id.split('').reduce((a, ch) => a + ch.charCodeAt(0), 0) % 2) ? 1 : -1;
  const hingeAlong = c - half - 0.02;
  const L = portal.width - 0.1, Hd = H - 0.1;
  const hx = kind === 'v' ? k * CELL : hingeAlong;
  const hz = kind === 'v' ? hingeAlong : k * CELL;
  // The closed leaf would lie along the wall; an open door swings roughly
  // perpendicular into one of the two cells.
  const yaw = kind === 'h'
    ? -swing * (Math.PI / 2 + 0.22)
    : (swing > 0 ? -0.22 : Math.PI - 0.22);
  localBox(buckets.metal, L, Hd, 0.055, L / 2, Hd / 2 + 0.025, 0, hx, hz, yaw, leafCol);
  // Kick plate, push bar and wired glass slit.
  localBox(buckets.metal, L - 0.04, 0.24, 0.065, L / 2, 0.19, 0, hx, hz, yaw, leafCol.map((v) => v * 0.8));
  localBox(buckets.metal, L * 0.68, 0.055, 0.075, L * 0.5, 1.02, 0, hx, hz, yaw, C2.steelLight);
  localBox(buckets.metal, 0.3, 0.2, 0.07, L * 0.52, Hd - 0.34, 0, hx, hz, yaw, C2.steelDark);
  localBox(buckets.detail, 0.22, 0.12, 0.08, L * 0.52, Hd - 0.34, 0, hx, hz, yaw, [0.04, 0.06, 0.06]);
  if (portal.type === 'timber') {
    // Timber brace bands.
    for (const yy of [0.32, 1.42, 1.9]) {
      localBox(buckets.metal, L + 0.02, 0.06, 0.07, L / 2, yy, 0, hx, hz, yaw, C2.steelDark);
    }
  }

  // Pipes crossing above the door on both faces.
  for (const sign of [-1, 1]) {
    const cell = sign < 0 ? adj[0] : adj[1];
    if (layout.cellType(cell.x, cell.z) === 'void') continue;
    for (const [py, pr, pc] of [[2.42, 0.045, C2.pipeTeal], [2.58, 0.034, C2.pipeRust]]) {
      const lat = sign * (WALL_T / 2 + pr + 0.035);
      const g = kind === 'v'
        ? pipeGeo('z', k * CELL + lat, py, c, portal.width + 0.4, pr, pc, 7)
        : pipeGeo('x', c, py, k * CELL + lat, portal.width + 0.4, pr, pc, 7);
      buckets.metal.push(g);
    }
    if (portal.type === 'timber') {
      // Warm lamp over the camp door (both faces).
      const lp = facePoint2(kind, k, i, sign, c, H + 0.28, 0.08);
      if (kind === 'v') buckets.metal.push(boxGeo(0.08, 0.12, 0.24, lp.x, lp.y, lp.z, C2.steelDark));
      else buckets.metal.push(boxGeo(0.24, 0.12, 0.08, lp.x, lp.y, lp.z, C2.steelDark));
      const yw = faceYaw(kind, sign);
      const gg = new THREE.BoxGeometry(0.06, 0.09, 0.16);
      gg.rotateY(yw); gg.translate(lp.x + (kind === 'v' ? sign * 0.05 : 0), lp.y - 0.01, lp.z + (kind === 'h' ? sign * 0.05 : 0));
      buckets.glow.push(setGeoColor(gg, C2.lampWarm));
    }
    const dec = PORTAL_DECALS[portal.id];
    if (dec !== undefined && dec >= 0) {
      const p = facePoint2(kind, k, i, sign, c, H + 0.26, 0.014);
      buckets.decals.push(decalGeo(dec, 0.84, 0.84, p.x, p.y, p.z, faceYaw(kind, sign), [0.9, 0.86, 0.76]));
    } else if (portal.type === 'timber') {
      const p = facePoint2(kind, k, i, sign, c, H + 0.62, 0.014);
      buckets.decals.push(decalGeo(7, 0.8, 0.8, p.x, p.y, p.z, faceYaw(kind, sign), [0.86, 0.8, 0.66]));
    }
  }
}

// ---- threshold arch between zones -----------------------------------------

export function buildL2Arch(buckets, world, kind, k, i) {
  const adj = adjacentCells(kind, k, i);
  if (world.layout.cellType(adj[0].x, adj[0].z) === 'void' || world.layout.cellType(adj[1].x, adj[1].z) === 'void') return;
  const c = (i + 0.5) * CELL;
  const half = CELL / 2 - 0.08;
  // Steel portal rib sitting just inside the edge on both faces.
  for (const sign of [-1, 1]) {
    const lat = sign * 0.13;
    if (kind === 'v') {
      buckets.metal.push(boxGeo(0.14, L2, 0.14, k * CELL + lat, L2 / 2, i * CELL + 0.12, C2.steelDark));
      buckets.metal.push(boxGeo(0.14, L2, 0.14, k * CELL + lat, L2 / 2, (i + 1) * CELL - 0.12, C2.steelDark));
      buckets.metal.push(boxGeo(0.16, 0.16, CELL - 0.1, k * CELL + lat, L2 - 0.12, c, C2.steel));
    } else {
      buckets.metal.push(boxGeo(0.14, L2, 0.14, i * CELL + 0.12, L2 / 2, k * CELL + lat, C2.steelDark));
      buckets.metal.push(boxGeo(0.14, L2, 0.14, (i + 1) * CELL - 0.12, L2 / 2, k * CELL + lat, C2.steelDark));
      buckets.metal.push(boxGeo(CELL - 0.1, 0.16, 0.16, c, L2 - 0.12, k * CELL + lat, C2.steel));
    }
  }
  const yaw = kind === 'h' ? 0 : Math.PI / 2;
  buckets.decals.push(decalGeo(4, CELL - 0.34, 0.2, kind === 'v' ? k * CELL : c, 0.018, kind === 'v' ? c : k * CELL, yaw, [1, 1, 1], { floor: true }));
  void half;
}

// ---- sealed arrival door (back to Level 1) --------------------------------

export function addArrivalDoor2(buckets, kind, k, i, sign) {
  const c = (i + 0.5) * CELL;
  const yaw = faceYaw(kind, sign);
  const out = 0.02;
  faceBox(buckets.metal, kind, k, i, sign, c, 1.14, 1.78, 2.2, out, 0.07, C2.steelDark);
  // Two heavy green steel leaves.
  for (const s of [-1, 1]) {
    const along = c + s * 0.415;
    faceBox(buckets.metal, kind, k, i, sign, along, 1.13, 0.78, 2.08, out + 0.045, 0.06, [0.13, 0.2, 0.16]);
    faceBox(buckets.detail, kind, k, i, sign, along, 0.55, 0.62, 0.52, out + 0.078, 0.022, [0.1, 0.16, 0.13]);
    faceBox(buckets.detail, kind, k, i, sign, along, 1.62, 0.62, 0.52, out + 0.078, 0.022, [0.1, 0.16, 0.13]);
    // Rivet bands.
    for (const ry of [0.28, 1.98]) faceBox(buckets.metal, kind, k, i, sign, along, ry, 0.78, 0.07, out + 0.085, 0.025, C2.steel);
    // Push bar.
    faceBox(buckets.metal, kind, k, i, sign, c + s * 0.3, 1.02, 0.5, 0.055, out + 0.14, 0.04, C2.steelLight);
  }
  // Centre seam, warning plate and a red "sealed" lamp.
  faceBox(buckets.metal, kind, k, i, sign, c, 1.14, 0.05, 2.1, out + 0.088, 0.03, C2.steelDark);
  const p = facePoint2(kind, k, i, sign, c, 2.32, 0.09);
  buckets.decals.push(decalGeo(4, 1.5, 0.24, p.x, p.y, p.z, yaw, [1, 1, 1]));
  const lp = facePoint2(kind, k, i, sign, c + 0.98, 2.2, 0.07);
  if (kind === 'v') buckets.metal.push(boxGeo(0.1, 0.16, 0.14, lp.x, lp.y, lp.z, C2.steelDark));
  else buckets.metal.push(boxGeo(0.14, 0.16, 0.1, lp.x, lp.y, lp.z, C2.steelDark));
  const gg = new THREE.BoxGeometry(0.05, 0.1, 0.1);
  gg.rotateY(yaw);
  gg.translate(lp.x + (kind === 'v' ? sign * 0.06 : 0), lp.y, lp.z + (kind === 'h' ? sign * 0.06 : 0));
  buckets.glow.push(setGeoColor(gg, [0.8, 0.2, 0.12]));
  // Pipework framing the sealed door.
  for (const s of [-1, 1]) {
    const px = facePoint2(kind, k, i, sign, c + s * 1.12, 1.3, 0.13);
    buckets.metal.push(rodGeo(px.x, 0.05, px.z, px.x, 2.5, px.z, 0.055, s > 0 ? C2.pipeRust : C2.pipeTeal, 7));
    void px;
  }
}

// ---- the red Level 3 fire exit --------------------------------------------

export function buildL2ExitDoor2(buckets, world) {
  const ex = world.layout.exit;
  if (!ex || !ex.edge) return;
  const { kind, k, i } = ex.edge;
  const sign = -1; // inside face (exit3 cell is on the -X side of the edge)
  const c = (i + 0.5) * CELL;
  const yaw = faceYaw(kind, sign);
  const out = 0.02;
  // Opening trim and red frame.
  faceBox(buckets.metal, kind, k, i, sign, c, 1.14, 1.92, 2.28, out, 0.1, C2.steelDark);
  faceBox(buckets.metal, kind, k, i, sign, c, 1.12, 1.66, 2.14, out + 0.035, 0.05, C2.doorRed);
  // Two red leaves with push bars and wired glass.
  for (const s of [-1, 1]) {
    const along = c + s * 0.4;
    faceBox(buckets.metal, kind, k, i, sign, along, 1.1, 0.75, 2.04, out + 0.07, 0.055, [0.52, 0.13, 0.09]);
    faceBox(buckets.detail, kind, k, i, sign, along, 0.46, 0.6, 0.56, out + 0.1, 0.022, [0.42, 0.1, 0.07]);
    faceBox(buckets.detail, kind, k, i, sign, along, 1.72, 0.6, 0.46, out + 0.1, 0.022, [0.42, 0.1, 0.07]);
    // Wired glass pane.
    faceBox(buckets.metal, kind, k, i, sign, along, 1.66, 0.44, 0.3, out + 0.112, 0.02, C2.steelDark);
    faceBox(buckets.detail, kind, k, i, sign, along, 1.66, 0.36, 0.22, out + 0.124, 0.018, [0.1, 0.13, 0.14]);
    // Push bar and kick plate.
    faceBox(buckets.metal, kind, k, i, sign, along, 1.04, 0.56, 0.07, out + 0.17, 0.055, C2.steelLight);
    faceBox(buckets.metal, kind, k, i, sign, along, 0.26, 0.7, 0.26, out + 0.106, 0.025, C2.steel);
    // Hinges.
    for (const hy of [0.34, 1.06, 1.8]) faceBox(buckets.metal, kind, k, i, sign, c + s * 0.745, hy, 0.055, 0.16, out + 0.09, 0.06, C2.steelDark);
  }
  // Centre seam and a small handle bar.
  faceBox(buckets.metal, kind, k, i, sign, c, 1.1, 0.045, 2.06, out + 0.1, 0.035, C2.steelDark);
  // Hazard band across the bottom and a "LEVEL 3" stencil.
  const hp = facePoint2(kind, k, i, sign, c, 0.34, 0.135);
  buckets.decals.push(decalGeo(4, 1.6, 0.24, hp.x, hp.y, hp.z, yaw, [1, 1, 1]));
  const lp = facePoint2(kind, k, i, sign, c, 2.44, 0.07);
  // Lightbox above the door.
  faceBox(buckets.metal, kind, k, i, sign, c, 2.42, 1.36, 0.42, out + 0.05, 0.09, C2.steelDark);
  const sg = new THREE.PlaneGeometry(1.2, 0.32);
  sg.rotateY(yaw);
  sg.translate(lp.x + (kind === 'v' ? sign * 0.05 : 0), 2.42, lp.z + (kind === 'h' ? sign * 0.05 : 0));
  buckets.exitSign.push(sg);
  // Red lamp bar over the sign.
  const bar = new THREE.BoxGeometry(0.08, 0.06, 1.2);
  bar.rotateY(yaw);
  bar.translate(lp.x + (kind === 'v' ? sign * 0.07 : 0), 2.67, lp.z + (kind === 'h' ? sign * 0.07 : 0));
  buckets.glow.push(setGeoColor(bar, C2.lampRed));
  // Floor threshold and a painted red keep-clear box.
  buckets.metal.push(edgeBoxGeo2(kind, k, c, 1.7, 0, 0.009, 0.018, WALL_T + 0.3, [0.22, 0.1, 0.08]));
  const fp = kind === 'v' ? { x: k * CELL - 0.9, z: c } : { x: c, z: k * CELL - 0.9 };
  buckets.decals.push(decalGeo(5, 0.9, 0.5, fp.x, 0.02, fp.z, kind === 'v' ? -Math.PI / 2 : Math.PI, [1, 0.8, 0.66], { floor: true }));
  void lp;
}
