import * as THREE from 'three';
import { hash2 } from '../core/utils.js';
import { CELL } from '../levels/level0.js';
import {
  L2_PUMP, L2_STORAGE, L2_CAMP, L2_CONTROL, L2_FAN, L2_TRAM,
} from '../levels/level2.js';
import {
  C2, L2, boxGeo, rodGeo, pipeGeo, sphereGeo, torusGeo, coneGeo, decalGeo, setGeoColor, localBox, puddleGeo2,
} from './l2Kit.js';
import {
  addPipe2, addGaugeFace, addValveFace, addDrum2, addCrate2, addCardboard2, addPallet2, addFloorGrate2,
} from './l2Pipes.js';

// Level 2 set pieces: the Pump Room, Storage Bay, Aiding Stragglers Camp,
// Control Room, the big exhaust fan at the end of the vent passage and the
// B.N.T.G. tram terminus. Everything is built in world space; chunkBuilder2
// splits the geometry into chunks by each part's centre.

// ---- small local helpers ---------------------------------------------------

function cyl(axis, r1, r2, len, x, y, z, col, seg = 12) {
  const g = new THREE.CylinderGeometry(r1, r2, len, seg, 1);
  if (axis === 'x') g.rotateZ(Math.PI / 2);
  else if (axis === 'z') g.rotateX(Math.PI / 2);
  g.translate(x, y, z);
  return setGeoColor(g, col);
}

function ring(axis, r, tube, x, y, z, col, seg = 6, radial = 14) {
  return torusGeo(r, tube, x, y, z, col, axis, seg, radial);
}

function disc(axis, r, thick, x, y, z, col, seg = 12) {
  const g = new THREE.CylinderGeometry(r, r, thick, seg, 1);
  if (axis === 'x') g.rotateZ(Math.PI / 2);
  else if (axis === 'z') g.rotateX(Math.PI / 2);
  g.translate(x, y, z);
  return setGeoColor(g, col);
}

// Beige CRT terminal standing on a desk (yBase = desk top). Faces `yaw`.
function crt(buckets, x, yBase, z, yaw, lit = true, o = {}) {
  const D = buckets.detail, G = buckets.glow;
  const shell = o.shell || [0.47, 0.45, 0.37];
  localBox(D, 0.26, 0.05, 0.24, 0, yBase + 0.025, -0.03, x, z, yaw, [0.3, 0.29, 0.25]);
  localBox(D, 0.14, 0.07, 0.14, 0, yBase + 0.085, -0.04, x, z, yaw, [0.33, 0.32, 0.27]);
  localBox(D, 0.46, 0.36, 0.4, 0, yBase + 0.3, -0.04, x, z, yaw, shell);
  // Vent lines on the top and a rear hump.
  localBox(D, 0.3, 0.02, 0.02, 0, yBase + 0.47, -0.16, x, z, yaw, [0.3, 0.29, 0.24]);
  localBox(D, 0.24, 0.16, 0.16, 0, yBase + 0.28, -0.27, x, z, yaw, shell.map((v) => v * 0.86));
  // Front bezel + screen.
  localBox(D, 0.43, 0.33, 0.045, 0, yBase + 0.3, 0.165, x, z, yaw, [0.31, 0.3, 0.25]);
  localBox(lit ? G : D, 0.34, 0.25, 0.014, 0, yBase + 0.31, 0.193, x, z, yaw, lit ? [0.07, 0.2, 0.19] : [0.03, 0.05, 0.05]);
  if (lit) {
    const lines = [[0.22, 0.05, 0.18, 0.34], [0.16, -0.06, -0.05, 0.24], [0.1, -0.1, 0.14, 0.1]];
    for (const [ly, lw, lx, len] of lines) {
      localBox(G, len, 0.016, 0.012, lx, yBase + ly, 0.205, x, z, yaw, o.tint || [0.3, 0.66, 0.6]);
    }
    localBox(G, 0.03, 0.03, 0.012, 0.13, yBase + 0.195, 0.205, x, z, yaw, [0.85, 0.6, 0.2]);
  }
  // Power LED and a badge.
  localBox(G, 0.025, 0.025, 0.012, 0.17, yBase + 0.165, 0.195, x, z, yaw, lit ? C2.ledGreen : [0.3, 0.1, 0.08]);
  localBox(D, 0.1, 0.03, 0.012, -0.14, yBase + 0.16, 0.195, x, z, yaw, [0.6, 0.58, 0.5]);
  if (!o.noKeyboard) {
    localBox(D, 0.43, 0.03, 0.15, 0, yBase + 0.016, 0.3, x, z, yaw, [0.42, 0.4, 0.33]);
    localBox(D, 0.39, 0.012, 0.11, 0, yBase + 0.034, 0.3, x, z, yaw, [0.3, 0.29, 0.24]);
  }
}

// ---- Pump Room -------------------------------------------------------------

export function buildPumpRoom2(buckets, world) {
  const D = buckets.detail, M = buckets.metal, G = buckets.glow;
  const sk = L2_PUMP.skid;
  // Skid frame, rails and anchor pads.
  D.push(boxGeo(1.9, 0.16, 3.6, sk.cx, 0.08, sk.cz, C2.concreteDark));
  M.push(boxGeo(0.14, 0.14, 3.58, sk.minX + 0.13, 0.23, sk.cz, C2.steelDark));
  M.push(boxGeo(0.14, 0.14, 3.58, sk.maxX - 0.13, 0.23, sk.cz, C2.steelDark));
  for (const zz of [sk.minZ + 0.25, sk.cz, sk.maxZ - 0.25]) {
    M.push(boxGeo(1.72, 0.08, 0.1, sk.cx, 0.18, zz, C2.steelDark));
  }
  // Two lagged headers above the pumps.
  addPipe2(buckets, 'z', sk.cx, 2.46, sk.cz, 3.45, 0.105, C2.pipeRust, { lag: true, bands: 5 });
  addPipe2(buckets, 'z', sk.maxX - 0.17, 2.2, sk.cz, 3.45, 0.08, C2.pipeRust, { lag: true, bands: 5 });
  // Risers to the ceiling at both ends.
  for (const zz of [sk.minZ + 0.1, sk.maxZ - 0.1]) {
    M.push(pipeGeo('y', sk.cx, 2.58, zz, 0.36, 0.075, C2.pipeRust, 8));
    M.push(pipeGeo('y', sk.maxX - 0.17, 2.5, zz, 0.52, 0.06, C2.pipeTeal, 8));
  }
  // Four pump units along the skid.
  const pz = [15.92, 16.66, 17.4, 18.14];
  for (let i = 0; i < 4; i++) {
    const z = pz[i];
    const mx = -21.88, vx = -21.46;
    // Motor with cooling fins and terminal box.
    M.push(cyl('z', 0.24, 0.24, 0.62, mx, 0.58, z - 0.16, [0.13, 0.21, 0.23], 14));
    for (let k = 0; k < 5; k++) M.push(ring('z', 0.255, 0.018, mx, 0.58, z - 0.4 + k * 0.11, [0.1, 0.16, 0.18], 4, 12));
    D.push(boxGeo(0.2, 0.1, 0.18, mx, 0.86, z - 0.16, C2.steelDark));
    M.push(boxGeo(0.22, 0.2, 0.1, mx, 0.36, z - 0.16, C2.steelDark));
    // Coupling guard and adaptor.
    D.push(boxGeo(0.2, 0.16, 0.16, -21.66, 0.58, z + 0.05, C2.hazard.map((v) => v * 0.72)));
    M.push(cyl('z', 0.14, 0.14, 0.2, -21.65, 0.58, z + 0.06, C2.steelDark, 10));
    // Volute casing and hub.
    M.push(cyl('x', 0.34, 0.34, 0.24, vx, 0.6, z + 0.26, [0.28, 0.29, 0.2], 16));
    M.push(cyl('x', 0.13, 0.13, 0.32, vx, 0.6, z + 0.26, C2.steelDark, 12));
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2;
      M.push(boxGeo(0.05, 0.05, 0.05, vx + 0.28, 0.6 + Math.sin(a) * 0.27, z + 0.26 + Math.cos(a) * 0.27, C2.steelLight));
    }
    // Riser to the top header.
    M.push(pipeGeo('y', vx, 1.55, z + 0.26, 1.9, 0.075, C2.pipeTeal, 8));
    M.push(ring('y', 0.1, 0.026, vx, 1.02, z + 0.26, C2.steelDark, 5, 12));
    M.push(ring('y', 0.1, 0.026, vx, 2.2, z + 0.26, C2.steelDark, 5, 12));
    // Elbow into the top header.
    M.push(sphereGeo(0.1, vx, 2.46, z + 0.26, C2.pipeTeal, 8));
    // Discharge line across to the second header.
    M.push(rodGeo(vx, 0.62, z + 0.26, sk.maxX - 0.17, 0.62, z + 0.26, 0.06, C2.pipeRust, 8));
    M.push(rodGeo(sk.maxX - 0.17, 0.62, z + 0.26, sk.maxX - 0.17, 2.2, z + 0.26, 0.06, C2.pipeRust, 8));
    M.push(ring('y', 0.085, 0.024, sk.maxX - 0.17, 1.3, z + 0.26, C2.steelDark, 5, 12));
    // Gauges on the two end pumps.
    if (i === 0 || i === 2) {
      addGaugeFace(buckets, -21.32, 0.96, z + 0.48, Math.PI / 2, 0.085, (i === 0 ? -0.7 : 0.9), { body: 0.05 });
      M.push(rodGeo(vx + 0.12, 0.9, z + 0.26, -21.32, 0.9, z + 0.48, 0.02, C2.copper, 6));
    }
    if (i === 1 || i === 3) {
      addValveFace(buckets, sk.maxX - 0.17, 1.6, z + 0.26, 0, 0.15, C2.redPaint);
    }
  }
  // Oil stains under and around the skid.
  buckets.decals.push(decalGeo(10, 2.4, 1.7, -21.5, 0.012, 14.55, 0.3, [1, 1, 1], { floor: true }));
  buckets.decals.push(decalGeo(9, 1.6, 1.2, -20.9, 0.012, 19.2, 1.2, [0.85, 0.8, 0.72], { floor: true }));

  // Control cabinet on the south wall.
  const cb = L2_PUMP.cabinet;
  const cz = cb.z, cx = cb.x;
  D.push(boxGeo(cb.w + 0.06, 0.08, cb.d + 0.06, cx, 0.04, cz, C2.concreteDark));
  D.push(boxGeo(cb.w, cb.h - 0.1, cb.d, cx, 0.08 + (cb.h - 0.1) / 2, cz, [0.25, 0.3, 0.27]));
  D.push(boxGeo(cb.w + 0.05, 0.06, cb.d + 0.05, cx, cb.h, cz, C2.steelDark));
  const faceZ = cz - cb.d / 2;
  // Doors, seam, handles and hinges (front faces -Z, yaw = PI).
  localBox(D, 0.66, 1.56, 0.035, -0.37, 1.1, cb.d / 2 + 0.02, cx, cz, Math.PI, [0.28, 0.33, 0.29]);
  localBox(D, 0.66, 1.56, 0.035, 0.37, 1.1, cb.d / 2 + 0.02, cx, cz, Math.PI, [0.28, 0.33, 0.29]);
  localBox(M, 0.05, 1.62, 0.03, 0, 1.1, cb.d / 2 + 0.035, cx, cz, Math.PI, C2.steelDark);
  for (const s of [-1, 1]) {
    localBox(M, 0.045, 0.28, 0.05, s * 0.07, 1.12, cb.d / 2 + 0.06, cx, cz, Math.PI, C2.steelLight);
    for (const hy of [0.48, 1.1, 1.74]) localBox(M, 0.05, 0.14, 0.05, s * 0.69, hy, cb.d / 2 + 0.045, cx, cz, Math.PI, C2.steel);
  }
  // Gauges, lamps and stencil on the cabinet front.
  for (let k = 0; k < 3; k++) {
    addGaugeFace(buckets, cx - 0.44 + k * 0.33, 1.6, faceZ - 0.045, Math.PI, 0.1, (k - 1) * 1.15, { body: 0.05 });
  }
  for (let k = 0; k < 4; k++) {
    const lc = [C2.ledGreen, C2.ledAmber, [0.7, 0.16, 0.1], C2.ledGreen][k];
    localBox(G, 0.045, 0.045, 0.02, -0.3 + k * 0.14, 1.28, cb.d / 2 + 0.05, cx, cz, Math.PI, lc);
  }
  buckets.decals.push(decalGeo(12, 0.62, 0.62, cx, 0.66, faceZ - 0.042, Math.PI, [0.9, 0.86, 0.76]));
  buckets.decals.push(decalGeo(4, 0.7, 0.16, cx, 0.86, faceZ - 0.044, Math.PI, [1, 1, 1]));
  // Conduits from the cabinet top into the ceiling.
  for (const ox of [-0.52, -0.3, 0.44]) {
    M.push(rodGeo(cx + ox, cb.h, cz + 0.02, cx + ox, L2 - 0.02, cz + 0.02, 0.03, C2.steelDark, 6));
  }

  // Electrical panel on the north wall, facing +Z.
  const pn = L2_PUMP.panel;
  D.push(boxGeo(pn.w + 0.05, 0.08, pn.d + 0.05, pn.x, 0.04, pn.z, C2.concreteDark));
  D.push(boxGeo(pn.w, pn.h - 0.08, pn.d, pn.x, 0.08 + (pn.h - 0.08) / 2, pn.z, [0.19, 0.25, 0.2]));
  D.push(boxGeo(pn.w + 0.04, 0.05, pn.d + 0.04, pn.x, pn.h, pn.z, C2.steelDark));
  const pface = pn.z + pn.d / 2;
  D.push(boxGeo(pn.w - 0.14, 1.18, 0.03, pn.x, 1.02, pface + 0.012, [0.12, 0.15, 0.13]));
  addGaugeFace(buckets, pn.x - 0.3, 1.42, pface + 0.03, 0, 0.095, -0.9, { body: 0.04 });
  addGaugeFace(buckets, pn.x + 0.02, 1.42, pface + 0.03, 0, 0.095, 0.7, { body: 0.04 });
  // Dead status screen with two dim scan lines.
  D.push(boxGeo(0.46, 0.24, 0.02, pn.x + 0.12, 1.04, pface + 0.035, [0.035, 0.05, 0.05]));
  G.push(boxGeo(0.26, 0.018, 0.012, pn.x + 0.08, 1.07, pface + 0.05, [0.12, 0.28, 0.26]));
  G.push(boxGeo(0.16, 0.018, 0.012, pn.x + 0.14, 1.0, pface + 0.05, [0.1, 0.22, 0.2]));
  // Switch rows and a big red lever.
  for (let k = 0; k < 5; k++) {
    D.push(boxGeo(0.07, 0.11, 0.04, pn.x - 0.42 + k * 0.1, 0.86 + (k === 2 ? 0.04 : 0), pface + 0.04, k === 2 ? [0.55, 0.16, 0.1] : C2.steelLight));
  }
  D.push(boxGeo(0.08, 0.3, 0.07, pn.x - 0.36, 1.06, pface + 0.05, C2.steelLight, 0.5));
  buckets.decals.push(decalGeo(4, 0.9, 0.16, pn.x, 0.6, pface + 0.034, 0, [1, 1, 1]));
  for (const ox of [-0.44, 0, 0.44]) M.push(rodGeo(pn.x + ox, pn.h, pn.z, pn.x + ox, L2 - 0.02, pn.z, 0.032, C2.steelDark, 6));

  // Extra floor-to-ceiling lagged main in the west wall corner.
  M.push(pipeGeo('y', -23.55, L2 / 2, 12.55, L2, 0.1, C2.pipeRust, 10));
  for (let k = 0; k < 4; k++) M.push(boxGeo(0.28, 0.07, 0.28, -23.55, 0.22 + k * 0.72, 12.55, C2.laggingBand));
  buckets.decals.push(decalGeo(10, 1.8, 1.3, -23.0, 0.012, 19.3, 0.8, [1, 1, 1], { floor: true }));
  void G;
}

// ---- Storage Bay -----------------------------------------------------------

function bin2(buckets, x, y, z, w, h, d, col, yaw = 0) {
  const D = buckets.detail;
  localBox(D, w, h, d, 0, y + h / 2, 0, x, z, yaw, col);
  localBox(D, w + 0.03, 0.035, d + 0.03, 0, y + h, 0, x, z, yaw, col.map((v) => Math.min(1, v * 1.25)));
  localBox(D, w * 0.3, 0.02, 0.02, 0, y + h * 0.82, d / 2 + 0.012, x, z, yaw, C2.steelDark);
}

function paintCan(buckets, x, y, z, col) {
  buckets.metal.push(disc('y', 0.075, 0.17, x, y + 0.085, z, col, 10));
  buckets.metal.push(ring('y', 0.07, 0.012, x, y + 0.172, z, C2.steelLight, 4, 12));
}

export function buildStorageBay2(buckets, world) {
  const D = buckets.detail, M = buckets.metal, G = buckets.glow, B = buckets.board;
  const st = L2_STORAGE;
  const sh = st.shelf;
  // Uprights and beams of the pallet rack.
  const bays = [sh.x0, (sh.x0 + sh.x1) / 2, sh.x1];
  const zF = sh.z + sh.depth - 0.03, zB = sh.z + 0.03;
  for (const bx of [sh.x0 + 0.03, (sh.x0 + sh.x1) / 2, sh.x1 - 0.03]) {
    for (const bz of [zF, zB]) {
      M.push(boxGeo(0.07, sh.h, 0.07, bx, sh.h / 2, bz, [0.2, 0.26, 0.32]));
    }
    // Diagonal brace on the back frame.
    const g = new THREE.BoxGeometry(0.04, 2.0, 0.035);
    g.rotateZ(0.0);
    g.rotateY(Math.PI / 2);
    void g;
  }
  for (let k = 0; k < 2; k++) {
    const xa = bays[k] + 0.05, xb = bays[k + 1] - 0.05;
    const xm = (xa + xb) / 2, bw = xb - xa;
    for (const ly of [0.28, 0.92, 1.56, 1.98]) {
      D.push(boxGeo(bw, 0.07, 0.06, xm, ly, zF, [0.42, 0.27, 0.11]));
      D.push(boxGeo(bw, 0.07, 0.06, xm, ly, zB, [0.42, 0.27, 0.11]));
    }
    for (const [ly, base] of [[0.32, 0.335], [0.96, 0.975], [1.6, 1.615]]) {
      void ly;
      D.push(boxGeo(bw, 0.03, sh.depth - 0.08, xm, base - 0.015, zB + (sh.depth - 0.08) / 2, C2.woodDark));
      // Slats.
      for (let s = 0; s < 5; s++) {
        D.push(boxGeo(bw, 0.012, 0.07, xm, base + 0.004, zB + 0.1 + s * 0.1, C2.wood.map((v) => v * 0.8)));
      }
    }
  }
  D.push(boxGeo(sh.x1 - sh.x0, 0.035, sh.depth, (sh.x0 + sh.x1) / 2, sh.h + 0.02, sh.z + sh.depth / 2, C2.woodDark));
  // Back cross-ties.
  for (const ly of [0.62, 1.28, 1.82]) {
    D.push(boxGeo(sh.x1 - sh.x0 - 0.1, 0.05, 0.035, (sh.x0 + sh.x1) / 2, ly, zB, [0.2, 0.26, 0.32]));
  }

  // Stock on the shelves (base heights are the deck tops).
  const y0 = 0.335, y1 = 0.975, y2 = 1.615;
  const zc = sh.z + sh.depth / 2;
  // Bay 0 (17.0..19.7).
  addCrate2(buckets, 17.5, y0, zc, 0.62, 0.36, 0.46, 0.04, 0.9);
  addCardboard2(buckets, 18.25, y0, zc + 0.02, 0.5, 0.34, 0.42, -0.06, 0.95);
  addCardboard2(buckets, 18.95, y0, zc, 0.4, 0.28, 0.4, 0.1, 0.86);
  addCardboard2(buckets, 17.95, y1, zc, 0.56, 0.38, 0.46, 0.03, 0.9);
  addCrate2(buckets, 18.78, y1, zc, 0.5, 0.3, 0.42, -0.05, 0.82, false);
  paintCan(buckets, 17.42, y2, zc - 0.05, [0.32, 0.3, 0.22]);
  paintCan(buckets, 17.62, y2, zc + 0.04, [0.18, 0.27, 0.34]);
  paintCan(buckets, 17.8, y2, zc - 0.02, [0.4, 0.2, 0.12]);
  addCardboard2(buckets, 18.55, y2, zc, 0.52, 0.34, 0.44, -0.04, 0.82);

  // Bay 1 (19.7..22.4).
  addCrate2(buckets, 18.72 + 0.55, y0, zc, 0.64, 0.4, 0.48, 0.02, 1.0);
  addCardboard2(buckets, 19.5 + 0.38, y0, zc, 0.46, 0.3, 0.4, 0.08, 0.92);
  bin2(buckets, 20.42, y1, zc, 0.5, 0.26, 0.46, [0.12, 0.21, 0.32], 0.03);
  bin2(buckets, 20.05, y1, zc, 0.44, 0.26, 0.44, [0.2, 0.22, 0.24], -0.05);
  addCardboard2(buckets, 20.05, y1 + 0.3, zc, 0.36, 0.2, 0.34, 0.12, 0.86);
  addCardboard2(buckets, 19.6 + 0.35, y2, zc, 0.66, 0.34, 0.46, 0.0, 0.88);
  addCardboard2(buckets, 20.28, y2 + 0.37, zc, 0.34, 0.2, 0.3, 0.15, 0.96);

  // Bay 2 (20.6..22.4).
  M.push(ring('y', 0.17, 0.06, 21.0, y0 + 0.07, zc, C2.cable, 6, 14));
  M.push(ring('y', 0.15, 0.055, 21.05, y0 + 0.18, zc + 0.02, [0.2, 0.14, 0.08], 6, 14));
  addCrate2(buckets, 21.72, y0, zc, 0.5, 0.36, 0.44, -0.05, 0.86, false);
  M.push(disc('y', 0.16, 0.44, 21.0, y1 + 0.22, zc, C2.barrelOlive, 12));
  M.push(ring('y', 0.165, 0.018, 21.0, y1 + 0.2, zc, C2.steelDark, 4, 14));
  M.push(disc('y', 0.15, 0.4, 21.45, y1 + 0.2, zc + 0.04, C2.steel, 12));
  addCardboard2(buckets, 21.98, y1, zc, 0.46, 0.34, 0.42, 0.06, 0.82);
  // Pipe fittings and a wide box on the top shelf.
  M.push(cyl('x', 0.11, 0.11, 0.24, 21.0, y2 + 0.12, zc, C2.pipeRust, 10));
  M.push(cyl('x', 0.09, 0.09, 0.2, 21.28, y2 + 0.1, zc + 0.05, C2.pipeTeal, 10));
  M.push(ring('z', 0.12, 0.025, 21.0, y2 + 0.12, zc + 0.16, C2.steelDark, 5, 12));
  addCardboard2(buckets, 21.85, y2, zc, 0.56, 0.32, 0.44, -0.02, 0.86);

  // Flatbed trolleys.
  for (let i = 0; i < st.trolleys.length; i++) {
    const t = st.trolleys[i];
    const x = t.x, z = t.z, yaw = t.yaw;
    // Deck planks and steel frame.
    for (let k = 0; k < 4; k++) {
      localBox(D, 0.42, 0.03, 0.84, -0.63 + k * 0.42, 0.405, 0, x, z, yaw, C2.wood.map((v) => v * (0.84 + (k % 2) * 0.12)));
    }
    localBox(M, 1.9, 0.07, 0.88, 0, 0.355, 0, x, z, yaw, [0.22, 0.28, 0.34]);
    localBox(M, 1.9, 0.07, 0.07, 0, 0.27, 0.4, x, z, yaw, C2.steelDark);
    localBox(M, 1.9, 0.07, 0.07, 0, 0.27, -0.4, x, z, yaw, C2.steelDark);
    for (const lx of [-0.7, 0, 0.7]) localBox(M, 0.07, 0.07, 0.82, lx, 0.27, 0, x, z, yaw, C2.steelDark);
    // Castors.
    for (const lx of [-0.64, 0.64]) for (const lz of [-0.4, 0.4]) {
      localBox(M, 0.09, 0.1, 0.14, lx, 0.2, lz, x, z, yaw, C2.steelDark);
      localBox(M, 0.075, 0.3, 0.3, lx, 0.15, lz, x, z, yaw, [0.055, 0.055, 0.06]);
      localBox(M, 0.09, 0.1, 0.1, lx, 0.15, lz, x, z, yaw, C2.steelLight);
    }
    // Push handle at +X end.
    localBox(M, 0.05, 0.68, 0.05, 0.93, 0.74, 0.34, x, z, yaw, [0.24, 0.3, 0.36]);
    localBox(M, 0.05, 0.68, 0.05, 0.93, 0.74, -0.34, x, z, yaw, [0.24, 0.3, 0.36]);
    localBox(M, 0.055, 0.055, 0.78, 0.93, 1.07, 0, x, z, yaw, [0.24, 0.3, 0.36]);
    localBox(D, 0.04, 0.04, 0.7, 0.93, 0.76, 0, x, z, yaw, C2.steelDark);
    if (i === 0) {
      addCardboard2(buckets, x - 0.56, 0.42, z + 0.14, 0.36, 0.26, 0.34, 0.1, 0.9);
      // Folded blanket roll.
      localBox(D, 0.34, 0.12, 0.3, -0.5, 0.48, -0.16, x, z, 0.15, C2.cloth);
    } else {
      addCardboard2(buckets, x + 0.5, 0.42, z - 0.08, 0.4, 0.3, 0.4, -0.08, 0.86);
      localBox(D, 0.3, 0.1, 0.26, x - 0.42, 0.47, z + 0.12, 0, 0, 0.3, C2.tarp);
    }
  }

  // Pallet with a stack of boxes in the south-east corner.
  const pl = st.pallet;
  addPallet2(buckets, pl.x, pl.z, 0.06, 0.015);
  addCrate2(buckets, pl.x, 0.14, pl.z, 1.02, 0.42, 0.54, 0.06, 0.94);
  addCardboard2(buckets, pl.x, 0.56, pl.z, 0.86, 0.34, 0.48, 0.02, 0.9);
  addCardboard2(buckets, pl.x + 0.1, 0.9, pl.z - 0.02, 0.42, 0.15, 0.36, -0.2, 0.96);
  // Oil drums.
  const drumCols = [C2.barrelBlue, C2.barrelOlive, C2.barrelRed];
  st.drums.forEach((d, i) => addDrum2(buckets, d.x, d.z, drumCols[i % 3], 3 + i));
  // A wall lean-to board on the east wall? Keep the bay readable: floor bay
  // markings only (added by the cell dresser).
  // Spare pallet leaning on the wall by the drums.
  const lp = new THREE.BoxGeometry(0.08, 1.0, 0.95);
  lp.rotateZ(0.22);
  lp.translate(23.72, 0.52, 13.78);
  D.push(setGeoColor(lp, C2.woodBatten));
  for (let k = 0; k < 4; k++) {
    const sl = new THREE.BoxGeometry(0.04, 0.9, 0.09);
    sl.rotateZ(0.22);
    sl.translate(23.67 + k * 0.0 + 0.006 * k, 0.52 + (k - 1.5) * 0.0, 13.4 + k * 0.24);
    void sl;
  }
  void B; void G;
}

// ---- Aiding Stragglers Camp ------------------------------------------------

function lantern2(buckets, x, y, z) {
  const D = buckets.detail, M = buckets.metal, G = buckets.glow;
  M.push(disc('y', 0.085, 0.035, x, y + 0.018, z, C2.steelDark, 10));
  M.push(disc('y', 0.06, 0.04, x, y + 0.055, z, C2.brass, 10));
  G.push(cyl('y', 0.05, 0.05, 0.12, x, y + 0.135, z, C2.lampWarm, 10));
  M.push(cyl('y', 0.062, 0.075, 0.06, x, y + 0.225, z, C2.steelDark, 10));
  M.push(ring('y', 0.07, 0.01, x, y + 0.18, z, C2.steelDark, 4, 10));
  M.push(ring('x', 0.06, 0.008, x, y + 0.29, z, C2.steelDark, 4, 10));
  // Thin side guards.
  for (const s of [-1, 1]) M.push(rodGeo(x + s * 0.058, y + 0.06, z, x + s * 0.058, y + 0.21, z, 0.006, C2.steelDark, 4));
}

function mug2(buckets, x, y, z, col) {
  buckets.detail.push(disc('y', 0.042, 0.09, x, y + 0.045, z, col, 10));
  buckets.detail.push(ring('y', 0.036, 0.007, x, y + 0.09, z, col.map((v) => v * 1.2), 4, 10));
}

export function buildCamp2(buckets, world) {
  const D = buckets.detail, M = buckets.metal, G = buckets.glow;
  const cp = L2_CAMP;
  // Cots along the west wall.
  const blanketCols = [[0.32, 0.32, 0.24], [0.3, 0.2, 0.16], [0.2, 0.28, 0.26], [0.36, 0.3, 0.2], [0.28, 0.26, 0.3]];
  cp.cots.forEach((c, i) => {
    const x = c.x, z = c.z;
    const mat = C2.mattress.map((v) => v * (0.9 + (i % 2) * 0.08));
    // Steel frame.
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      M.push(boxGeo(0.045, 0.4, 0.045, x + sx * 0.4, 0.2, z + sz * 0.94, C2.steelDark));
    }
    for (const sx of [-1, 1]) M.push(boxGeo(0.04, 0.05, 1.92, x + sx * 0.42, 0.39, z, C2.steelDark));
    for (const sz of [-1, 1]) {
      M.push(boxGeo(0.84, 0.05, 0.04, x, 0.42, z + sz * 0.96, C2.steelDark));
      M.push(boxGeo(0.84, 0.035, 0.035, x, 0.24, z + sz * 0.96, C2.steelDark));
    }
    // Mattress, blanket, folded sheet and pillow.
    D.push(boxGeo(0.8, 0.16, 1.86, x, 0.49, z, mat, 0));
    D.push(boxGeo(0.82, 0.055, 1.05, x, 0.6, z + 0.36, blanketCols[i % blanketCols.length], 0.015 * (i % 2 ? 1 : -1)));
    D.push(boxGeo(0.76, 0.05, 0.16, x, 0.61, z + 0.84, blanketCols[i % blanketCols.length].map((v) => v * 1.16)));
    localBox(D, 0.52, 0.1, 0.3, 0, 0.62, -0.72, x, z, 0.08 * (i - 1.5), C2.pillow.map((v) => v * (0.86 + (i % 3) * 0.06)));
    if (i % 2 === 0) {
      // Footlocker under the cot.
      D.push(boxGeo(0.52, 0.24, 0.42, x, 0.12, z + 0.35, i === 0 ? C2.wood : C2.steelDark));
      M.push(boxGeo(0.54, 0.03, 0.44, x, 0.245, z + 0.35, C2.steel));
      M.push(boxGeo(0.06, 0.07, 0.03, x, 0.2, z + 0.57, C2.brass));
    } else {
      // Boots beside the cot.
      for (const s of [-0.12, 0.08]) {
        D.push(boxGeo(0.1, 0.2, 0.13, x + 0.58, 0.1, z - 0.6 + s, [0.13, 0.11, 0.09]));
        D.push(boxGeo(0.105, 0.07, 0.24, x + 0.58, 0.035, z - 0.56 + s, [0.09, 0.08, 0.07]));
      }
    }
  });

  // Main table with pots, plates and mugs. Top surface y = 0.80.
  const tb = cp.table;
  const topY = 0.8;
  D.push(boxGeo(tb.w, 0.07, tb.d, tb.x, topY - 0.035, tb.z, C2.wood.map((v) => v * 1.05)));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    D.push(boxGeo(0.075, topY - 0.07, 0.075, tb.x + sx * (tb.w / 2 - 0.09), (topY - 0.07) / 2, tb.z + sz * (tb.d / 2 - 0.08), C2.woodDark));
  }
  for (const sz of [-1, 1]) D.push(boxGeo(tb.w - 0.24, 0.06, 0.04, tb.x, topY - 0.1, tb.z + sz * (tb.d / 2 - 0.09), C2.woodDark));
  for (const sx of [-1, 1]) D.push(boxGeo(0.04, 0.06, tb.d - 0.2, tb.x + sx * (tb.w / 2 - 0.09), topY - 0.1, tb.z, C2.woodDark));
  // Cooking pot with lid and a wooden spoon.
  M.push(cyl('y', 0.15, 0.14, 0.17, tb.x - 0.72, topY + 0.085, tb.z + 0.14, C2.steelDark, 14));
  M.push(ring('y', 0.15, 0.014, tb.x - 0.72, topY + 0.17, tb.z + 0.14, C2.steelLight, 4, 14));
  M.push(cyl('y', 0.15, 0.04, 0.035, tb.x - 0.72, topY + 0.19, tb.z + 0.14, C2.steel, 14));
  D.push(boxGeo(0.04, 0.03, 0.09, tb.x - 0.72, topY + 0.225, tb.z + 0.14, C2.woodDark));
  for (const s of [-1, 1]) M.push(boxGeo(0.09, 0.035, 0.035, tb.x - 0.72 + s * 0.18, topY + 0.12, tb.z + 0.14, C2.steelDark));
  D.push(rodGeo(tb.x - 0.5, topY + 0.05, tb.z + 0.3, tb.x - 0.34, topY + 0.3, tb.z + 0.36, 0.013, C2.woodDark, 5));
  // Bowls, plates and mugs (kept clear of the note and bottle spots).
  for (const [bx, bz] of [[tb.x + 0.28, tb.z - 0.2], [tb.x - 0.2, tb.z + 0.24], [tb.x + 0.7, tb.z + 0.18]]) {
    D.push(cyl('y', 0.11, 0.085, 0.018, bx, topY + 0.01, bz, [0.66, 0.64, 0.56], 12));
  }
  D.push(cyl('y', 0.1, 0.065, 0.06, tb.x - 0.2, topY + 0.05, tb.z + 0.24, [0.5, 0.32, 0.2], 12));
  D.push(cyl('y', 0.1, 0.065, 0.06, tb.x + 0.28, topY + 0.05, tb.z - 0.2, [0.56, 0.34, 0.2], 12));
  mug2(buckets, tb.x + 0.86, topY, tb.z - 0.2, [0.42, 0.44, 0.46]);
  mug2(buckets, tb.x - 0.06, topY, tb.z - 0.26, [0.58, 0.52, 0.4]);
  mug2(buckets, tb.x - 0.95, topY, tb.z - 0.18, [0.34, 0.4, 0.38]);
  // Tin can and a bread board.
  D.push(cyl('y', 0.05, 0.05, 0.11, tb.x + 0.44, topY + 0.055, tb.z + 0.26, [0.5, 0.48, 0.42], 10));
  D.push(boxGeo(0.42, 0.025, 0.26, tb.x - 0.9, topY + 0.012, tb.z + 0.2, C2.wood, 0.1));
  // A kerosene lantern on the table corner.
  lantern2(buckets, tb.x + 0.84, topY, tb.z + 0.24);
  // Bench either side of the table.
  for (const s of [-1, 1]) {
    const bx = tb.x + s * 0.92, bz = tb.z + tb.d / 2 + 0.26;
    D.push(boxGeo(1.1, 0.055, 0.3, bx, 0.44, bz, C2.wood));
    for (const lx of [-0.46, 0.46]) D.push(boxGeo(0.06, 0.42, 0.26, bx + lx, 0.21, bz, C2.woodDark));
  }

  // Lantern table. Top surface y = 0.80.
  const lt = cp.lanternTable;
  D.push(boxGeo(lt.w, 0.06, lt.d, lt.x, topY - 0.03, lt.z, C2.wood.map((v) => v * 0.94)));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    D.push(boxGeo(0.065, topY - 0.06, 0.065, lt.x + sx * (lt.w / 2 - 0.07), (topY - 0.06) / 2, lt.z + sz * (lt.d / 2 - 0.09), C2.woodDark));
  }
  D.push(boxGeo(lt.w - 0.12, 0.05, lt.d - 0.18, lt.x, 0.24, lt.z, C2.woodDark));
  lantern2(buckets, lt.x - 0.02, topY, lt.z - 0.36);
  lantern2(buckets, lt.x + 0.06, topY, lt.z + 0.06);
  mug2(buckets, lt.x - 0.2, topY, lt.z + 0.44, [0.5, 0.46, 0.36]);
  mug2(buckets, lt.x + 0.2, topY, lt.z + 0.3, [0.36, 0.4, 0.44]);
  D.push(boxGeo(0.26, 0.05, 0.2, lt.x - 0.16, topY + 0.025, lt.z + 0.26, [0.42, 0.34, 0.24], 0.2));
  // Small crate under the lantern table.
  addCardboard2(buckets, lt.x, 0.03, lt.z - 0.3, 0.46, 0.26, 0.4, 0.05, 0.84);

  // Noticeboard on the south wall.
  const bd = cp.board;
  const bz = bd.z - 0.05;
  const bcol = C2.wood.map((v) => v * 0.72);
  D.push(boxGeo(bd.w, bd.h, 0.045, bd.x, bd.y, bz + 0.035, [0.2, 0.17, 0.12]));
  D.push(boxGeo(bd.w + 0.04, 0.11, 0.075, bd.x, bd.y + bd.h / 2, bz, bcol));
  D.push(boxGeo(bd.w + 0.04, 0.11, 0.075, bd.x, bd.y - bd.h / 2, bz, bcol));
  D.push(boxGeo(0.11, bd.h, 0.075, bd.x - bd.w / 2, bd.y, bz, bcol));
  D.push(boxGeo(0.11, bd.h, 0.075, bd.x + bd.w / 2, bd.y, bz, bcol));
  // Painted heading plank across the top of the frame.
  D.push(boxGeo(bd.w * 0.78, 0.2, 0.05, bd.x, bd.y + bd.h / 2 + 0.16, bz - 0.01, [0.3, 0.22, 0.12]));
  buckets.decals.push(decalGeo(7, 0.62, 0.62, bd.x, bd.y + bd.h / 2 + 0.16, bz - 0.04, Math.PI, [0.92, 0.82, 0.62]));
  // Cork board face (own texture from texture library; UV 0..1).
  const bg = new THREE.PlaneGeometry(bd.w - 0.16, bd.h - 0.16);
  bg.rotateY(Math.PI); // face -Z, into the camp
  bg.translate(bd.x, bd.y, bz + 0.008);
  buckets.board.push(bg);
  // Pinned papers, photos and a string of tags.
  const papers = [
    [-1.15, 0.42, 0.24, 0.32, 0.06, 0.95], [-0.82, 0.34, 0.2, 0.27, -0.09, 0.86], [-0.42, 0.46, 0.26, 0.34, 0.04, 0.98],
    [-0.05, 0.3, 0.22, 0.3, -0.05, 0.9], [0.36, 0.44, 0.24, 0.32, 0.08, 0.92], [0.74, 0.36, 0.21, 0.28, -0.06, 0.84],
    [1.12, 0.46, 0.25, 0.33, 0.05, 0.96], [-1.05, -0.24, 0.27, 0.22, -0.04, 0.8], [-0.6, -0.3, 0.3, 0.24, 0.05, 0.74],
    [-0.14, -0.14, 0.24, 0.3, 0.02, 0.9], [0.3, -0.3, 0.28, 0.23, -0.07, 0.78], [0.7, -0.12, 0.22, 0.28, 0.06, 0.92],
    [1.1, -0.28, 0.26, 0.3, -0.03, 0.86], [-0.82, -0.52, 0.34, 0.14, 0.02, 0.88], [0.18, -0.54, 0.3, 0.13, -0.04, 0.82],
  ];
  papers.forEach(([lx, ly, w, h, rot, shade], i) => {
    const px = bd.x + lx, py = bd.y + ly, pz = bz + 0.002;
    const g = new THREE.BoxGeometry(w, h, 0.007);
    g.rotateZ(rot);
    g.rotateY(Math.PI);
    g.translate(px, py, pz);
    D.push(setGeoColor(g, C2.paper.map((v) => v * shade)));
    // Pin.
    M.push(boxGeo(0.024, 0.024, 0.014, px, py + h / 2 - 0.03, pz - 0.008, i % 3 === 0 ? C2.redPaint : C2.hazard));
    // A couple of faint lines on some sheets.
    if (i % 2 === 0) {
      for (let l = 0; l < 3; l++) {
        const g2 = new THREE.BoxGeometry(w * 0.62, 0.014, 0.004);
        g2.rotateZ(rot);
        g2.translate(px - w * 0.08, py + 0.07 - l * 0.06, pz - 0.004);
        D.push(setGeoColor(g2, [0.24, 0.23, 0.2]));
      }
    }
  });
  // Strings with tags across the top.
  for (const sy of [bd.y + 0.58, bd.y - 0.44]) {
    D.push(boxGeo(bd.w - 0.34, 0.012, 0.012, bd.x, sy, bz - 0.01, [0.62, 0.56, 0.42]));
    for (let k = -2; k <= 2; k++) {
      const g = new THREE.BoxGeometry(0.1, 0.13, 0.006);
      g.rotateZ((k * 0.17) % 0.4);
      g.translate(bd.x + k * 0.42, sy - 0.075, bz - 0.008);
      D.push(setGeoColor(g, C2.paper.map((v) => v * 0.86)));
    }
  }
  // Two warm wall brackets beside the board.
  for (const s of [-1, 1]) {
    const lx = bd.x + s * (bd.w / 2 + 0.42), ly = bd.y + 0.36;
    M.push(boxGeo(0.07, 0.16, 0.16, lx, ly, bd.z - 0.1, C2.steelDark));
    G.push(boxGeo(0.07, 0.1, 0.1, lx, ly - 0.01, bd.z - 0.2, C2.lampWarm));
  }
  // A wall map of the tunnels left of the board.
  const mg = new THREE.BoxGeometry(0.7, 0.5, 0.012);
  mg.rotateZ(0.02);
  mg.translate(bd.x - bd.w / 2 - 0.62, bd.y + 0.25, bz + 0.006);
  D.push(setGeoColor(mg, [0.62, 0.58, 0.46]));
  for (let k = 0; k < 3; k++) {
    D.push(boxGeo(0.5 - k * 0.1, 0.015, 0.008, bd.x - bd.w / 2 - 0.62 + k * 0.03, bd.y + 0.36 - k * 0.1, bz - 0.004, [0.3, 0.22, 0.16]));
  }

  // Locker by the east wall (front faces -X, yaw = -PI/2).
  const lk = cp.locker;
  const lyaw = -Math.PI / 2;
  D.push(boxGeo(lk.w + 0.04, 0.06, lk.d + 0.04, lk.x, 0.03, lk.z, C2.concreteDark));
  D.push(boxGeo(lk.w, lk.h - 0.06, lk.d, lk.x, 0.06 + (lk.h - 0.06) / 2, lk.z, [0.22, 0.29, 0.24]));
  D.push(boxGeo(lk.w + 0.03, 0.05, lk.d + 0.03, lk.x, lk.h, lk.z, C2.steelDark));
  for (const s of [-1, 1]) {
    localBox(D, 0.4, lk.h - 0.24, 0.03, s * 0.22, 0.06 + (lk.h - 0.06) / 2, lk.d / 2 + 0.015, lk.x, lk.z, lyaw, [0.25, 0.32, 0.26]);
    for (let k = 0; k < 4; k++) localBox(M, 0.24, 0.022, 0.02, s * 0.22, lk.h - 0.32 - k * 0.055, lk.d / 2 + 0.034, lk.x, lk.z, lyaw, C2.steelDark);
    localBox(M, 0.04, 0.16, 0.04, s * 0.06, 1.0, lk.d / 2 + 0.045, lk.x, lk.z, lyaw, C2.steelLight);
    for (const hy of [0.3, 1.0, 1.7]) localBox(M, 0.045, 0.11, 0.04, s * 0.42, hy, lk.d / 2 + 0.035, lk.x, lk.z, lyaw, C2.steelDark);
  }
  localBox(M, 0.035, lk.h - 0.2, 0.03, 0, 0.06 + (lk.h - 0.06) / 2, lk.d / 2 + 0.03, lk.x, lk.z, lyaw, C2.steelDark);
  addCardboard2(buckets, lk.x, lk.h + 0.02, lk.z - 0.02, 0.5, 0.28, 0.42, 0.08, 0.88);
  D.push(boxGeo(0.34, 0.1, 0.44, lk.x + 0.04, lk.h + 0.09, lk.z + 0.0, C2.cloth, 0.1));

  // Water barrel in the south-west corner.
  addDrum2(buckets, -7.42, 27.32, C2.barrelBlue, 11);
  M.push(disc('y', 0.3, 0.03, -7.42, 0.9, 27.32, [0.16, 0.24, 0.3], 14));
  D.push(rodGeo(-7.42, 0.9, 27.32, -7.25, 1.06, 27.2, 0.02, C2.wood, 5));
  // A tin basin and washboard hanging near it? Keep to the wall shelf.
  D.push(boxGeo(0.6, 0.04, 0.24, -7.6, 1.55, 27.78, C2.woodDark));
  D.push(cyl('y', 0.07, 0.065, 0.12, -7.75, 1.63, 27.78, C2.steelLight, 10));
  D.push(boxGeo(0.12, 0.16, 0.12, -7.48, 1.65, 27.78, [0.5, 0.46, 0.36], 0.2));

  // String of warm fairy lights across the camp.
  const lx0 = -7.75, lx1 = -0.35, sy = 2.48, sz = 26.2;
  for (let k = 0; k < 4; k++) {
    const xa = lx0 + ((lx1 - lx0) * k) / 4, xb = lx0 + ((lx1 - lx0) * (k + 1)) / 4;
    const xm = (xa + xb) / 2;
    M.push(rodGeo(xa, sy, sz, xm, sy - 0.1, sz, 0.012, C2.cable, 4));
    M.push(rodGeo(xm, sy - 0.1, sz, xb, sy, sz, 0.012, C2.cable, 4));
  }
  for (let k = 0; k < 9; k++) {
    const t = (k + 0.5) / 9;
    const lx = lx0 + (lx1 - lx0) * t;
    const s = Math.abs(Math.sin(t * Math.PI * 4));
    const by = sy - 0.1 * s - 0.055;
    G.push(sphereGeo(0.032, lx, by, sz, k % 3 === 1 ? [1.0, 0.84, 0.56] : C2.lampWarm, 7));
    M.push(boxGeo(0.03, 0.04, 0.03, lx, by + 0.045, sz, C2.steelDark));
  }
  for (const ex of [lx0, lx1]) M.push(rodGeo(ex, L2, sz, ex, sy, sz, 0.01, C2.cable, 4));
}

// ---- Control Room ----------------------------------------------------------

export function buildControlRoom2(buckets, world) {
  const D = buckets.detail, M = buckets.metal, G = buckets.glow;
  const ct = L2_CONTROL;
  const dk = ct.desk;
  const topY = dk.top;
  const dz = dk.z;
  // Desk top, frame, modesty panel, pedestals.
  D.push(boxGeo(dk.w, 0.06, dk.d, dk.x, topY - 0.03, dz, [0.34, 0.31, 0.25]));
  D.push(boxGeo(dk.w + 0.04, 0.025, dk.d + 0.04, dk.x, topY - 0.065, dz, C2.steelDark));
  D.push(boxGeo(dk.w - 0.16, 0.52, 0.035, dk.x, 0.45, dz + dk.d / 2 - 0.05, [0.2, 0.22, 0.23]));
  for (const sx of [-1, 1]) D.push(boxGeo(0.06, topY - 0.06, dk.d - 0.06, dk.x + sx * (dk.w / 2 - 0.05), (topY - 0.06) / 2, dz, [0.24, 0.26, 0.27]));
  for (const [px, pw] of [[dk.x - 2.1, 0.52], [dk.x + 0.05, 0.56], [dk.x + 2.25, 0.5]]) {
    D.push(boxGeo(pw, 0.62, 0.66, px, 0.39, dz + 0.02, [0.23, 0.26, 0.27]));
    for (let k = 0; k < 3; k++) {
      const dy = 0.56 - k * 0.19;
      D.push(boxGeo(pw - 0.06, 0.155, 0.025, px, dy, dz + 0.36, [0.27, 0.3, 0.31]));
      D.push(boxGeo(pw * 0.4, 0.03, 0.035, px, dy + 0.01, dz + 0.385, C2.steelLight));
    }
  }
  // Monitors, keyboards, tower, lamp and clutter.
  crt(buckets, dk.x - 2.15, topY, dz + 0.02, 0, true);
  crt(buckets, dk.x + 0.05, topY, dz + 0.02, 0, true, { shell: [0.44, 0.44, 0.38] });
  crt(buckets, dk.x + 1.8, topY, dz + 0.02, 0, false);
  // Tower unit on the desk.
  localBox(D, 0.2, 0.44, 0.42, 0, topY + 0.22, 0, dk.x + 2.56, dz, 0, [0.4, 0.39, 0.33]);
  localBox(D, 0.14, 0.03, 0.05, 0, topY + 0.38, 0.21, dk.x + 2.56, dz, 0, [0.3, 0.29, 0.25]);
  localBox(D, 0.14, 0.02, 0.05, 0, topY + 0.33, 0.21, dk.x + 2.56, dz, 0, [0.3, 0.29, 0.25]);
  localBox(G, 0.03, 0.03, 0.015, 0.05, topY + 0.24, 0.215, dk.x + 2.56, dz, 0, C2.ledGreen);
  localBox(G, 0.03, 0.03, 0.015, 0.05, topY + 0.19, 0.215, dk.x + 2.56, dz, 0, C2.ledAmber);
  // Desk lamp.
  M.push(disc('y', 0.085, 0.025, dk.x - 2.72, topY + 0.012, dz + 0.16, C2.steelDark, 12));
  M.push(rodGeo(dk.x - 2.72, topY + 0.02, dz + 0.16, dk.x - 2.64, topY + 0.36, dz + 0.06, 0.016, C2.steelDark, 6));
  M.push(rodGeo(dk.x - 2.64, topY + 0.36, dz + 0.06, dk.x - 2.42, topY + 0.42, dz - 0.04, 0.016, C2.steelDark, 6));
  G.push(coneGeo(0.085, 0.11, dk.x - 2.4, topY + 0.385, dz - 0.06, C2.lampWarm, 10));
  // Papers, mugs and tapes.
  for (const [ox, oz, rot, sh] of [[-1.55, -0.14, 0.3, 0.95], [-0.3, -0.18, -0.2, 0.86], [1.1, -0.16, 0.15, 0.9], [0.75, 0.14, -0.5, 0.82]]) {
    D.push(boxGeo(0.21, 0.008, 0.3, dk.x + ox, topY + 0.006, dz + oz, C2.paper.map((v) => v * sh), rot));
  }
  mug2(buckets, dk.x + 0.95, topY, dz - 0.26, [0.36, 0.4, 0.42]);
  mug2(buckets, dk.x - 1.5, topY, dz + 0.24, [0.5, 0.46, 0.36]);
  D.push(boxGeo(0.32, 0.12, 0.24, dk.x + 2.0, topY + 0.06, dz + 0.2, [0.24, 0.26, 0.28], 0.12));
  // Under-desk cable bundle.
  M.push(rodGeo(dk.x - 2.2, 0.07, dz + 0.38, dk.x - 0.4, 0.07, dz + 0.42, 0.025, C2.cable, 5));
  M.push(rodGeo(dk.x - 0.4, 0.07, dz + 0.42, dk.x + 2.2, 0.07, dz + 0.36, 0.025, C2.cable, 5));

  // Server racks on the east wall, fronts facing -X.
  ct.racks.forEach((rk, ri) => {
    const rx = rk.x, rz = rk.z;
    D.push(boxGeo(0.6, 2.02, 1.08, rx, 1.03, rz, [0.1, 0.11, 0.13]));
    D.push(boxGeo(0.64, 0.06, 1.1, rx, 0.03, rz, C2.concreteDark));
    D.push(boxGeo(0.62, 0.05, 1.1, rx, 2.06, rz, C2.steelDark));
    // Front door panel facing -X.
    D.push(boxGeo(0.03, 1.86, 0.94, rx - 0.31, 1.06, rz, [0.14, 0.155, 0.17]));
    D.push(boxGeo(0.02, 1.86, 0.05, rx - 0.325, 1.06, rz - 0.44, C2.steelDark));
    for (let k = 0; k < 8; k++) {
      D.push(boxGeo(0.025, 0.03, 0.7, rx - 0.33, 1.66 + k * 0.035, rz, [0.05, 0.055, 0.06]));
    }
    // Drive bays and LEDs.
    for (let k = 0; k < 5; k++) {
      const zz = rz - 0.3 + (k % 2) * 0.18, yy = 1.36 - Math.floor(k / 2) * 0.11;
      D.push(boxGeo(0.03, 0.075, 0.14, rx - 0.33, yy, zz, [0.2, 0.21, 0.23]));
      const lc = [C2.ledGreen, C2.ledAmber, [0.75, 0.16, 0.1], C2.ledGreen][(k + ri) % 4];
      G.push(boxGeo(0.02, 0.022, 0.022, rx - 0.348, yy + 0.012, zz - 0.045, lc));
      G.push(boxGeo(0.02, 0.022, 0.022, rx - 0.348, yy - 0.015, zz + 0.04, C2.ledGreen));
    }
    // Lower vents and handle.
    for (let k = 0; k < 7; k++) D.push(boxGeo(0.025, 0.035, 0.72, rx - 0.33, 0.34 + k * 0.06, rz, [0.04, 0.045, 0.05]));
    D.push(boxGeo(0.045, 0.24, 0.05, rx - 0.35, 1.08, rz + 0.4, C2.steelLight));
    // Cables rising into the ceiling.
    for (const [oz, col] of [[-0.3, C2.cable], [0.05, C2.cableOrange], [0.32, C2.cable]]) {
      D.push(rodGeo(rx - 0.1, 2.08, rz + oz, rx - 0.04, L2 - 0.02, rz + oz * 1.2, 0.028, col, 6));
    }
    // Small painted index plate.
    D.push(boxGeo(0.025, 0.075, 0.16, rx - 0.33, 1.86, rz - 0.3, [0.52, 0.48, 0.36]));
  });
  // Cable trunk between the racks and the wall.
  D.push(boxGeo(0.05, 0.26, 3.7, 19.86, 0.36, 36.4, C2.steelDark));
  for (let k = 0; k < 3; k++) D.push(boxGeo(0.06, 0.04, 3.6, 19.84, 0.28 + k * 0.07, 36.4, [0.18 + k * 0.04, 0.16, 0.1]));

  // Free-standing control console in the middle of the room.
  const cn = ct.console;
  const cx = cn.x, cz = cn.z, ctY = cn.top;
  D.push(boxGeo(cn.w + 0.06, 0.08, cn.d + 0.06, cx, 0.04, cz, C2.concreteDark));
  D.push(boxGeo(cn.w, ctY - 0.08, cn.d - 0.06, cx, 0.08 + (ctY - 0.08) / 2, cz, [0.21, 0.25, 0.23]));
  D.push(boxGeo(cn.w + 0.05, 0.055, cn.d, cx, ctY + 0.01, cz, [0.28, 0.32, 0.3]));
  // Button decks on the top (two rows of coloured buttons).
  const btnCols = [C2.ledGreen, C2.ledAmber, [0.7, 0.16, 0.1], [0.25, 0.26, 0.27]];
  for (let row = 0; row < 2; row++) {
    for (let k = 0; k < 14; k++) {
      const bc = btnCols[(k * 3 + row * 5 + (k % 4 === 0 ? 2 : 0)) % 4];
      const isLed = bc !== btnCols[3] && (k + row) % 3 !== 0;
      const g = boxGeo(0.075, 0.03, 0.075, cx - 0.98 + k * 0.15, ctY + 0.052, cz - 0.2 + row * 0.16, bc);
      (isLed ? G : D).push(g);
      D.push(boxGeo(0.095, 0.012, 0.095, cx - 0.98 + k * 0.15, ctY + 0.038, cz - 0.2 + row * 0.16, C2.steelDark));
    }
  }
  // Emergency stop.
  G.push(cyl('y', 0.05, 0.05, 0.05, cx + 1.0, ctY + 0.065, cz + 0.2, [0.72, 0.12, 0.08], 12));
  D.push(cyl('y', 0.07, 0.07, 0.02, cx + 1.0, ctY + 0.045, cz + 0.2, C2.steelDark, 12));
  // Upright instrument panel at the back (north half, facing +Z south).
  D.push(boxGeo(cn.w, 0.56, 0.06, cx, ctY + 0.32, cz + 0.3, [0.17, 0.2, 0.19]));
  D.push(boxGeo(cn.w + 0.04, 0.05, 0.1, cx, ctY + 0.62, cz + 0.3, C2.steelDark));
  for (const [ox, lit] of [[-0.7, true], [-0.2, true], [0.36, false]]) {
    D.push(boxGeo(0.4, 0.32, 0.03, cx + ox, ctY + 0.36, cz + 0.33, [0.05, 0.07, 0.07]));
    if (lit) {
      G.push(boxGeo(0.3, 0.018, 0.012, cx + ox - 0.02, ctY + 0.42, cz + 0.35, [0.3, 0.62, 0.58]));
      G.push(boxGeo(0.2, 0.018, 0.012, cx + ox + 0.03, ctY + 0.36, cz + 0.35, [0.24, 0.52, 0.5]));
      G.push(boxGeo(0.12, 0.018, 0.012, cx + ox - 0.06, ctY + 0.3, cz + 0.35, [0.82, 0.56, 0.18]));
    } else {
      G.push(boxGeo(0.05, 0.03, 0.012, cx + ox, ctY + 0.33, cz + 0.35, [0.3, 0.12, 0.08]));
    }
  }
  for (const ox of [0.78, 1.0]) {
    addGaugeFace(buckets, cx + ox, ctY + 0.4, cz + 0.34, 0, 0.075, (ox - 0.88) * 9, { body: 0.035 });
  }
  for (let k = 0; k < 5; k++) {
    G.push(boxGeo(0.035, 0.035, 0.02, cx + 0.72 + k * 0.1, ctY + 0.24, cz + 0.34, k % 2 ? C2.ledGreen : C2.ledAmber));
  }
  // Rear access hatch (north face).
  D.push(boxGeo(cn.w - 0.3, ctY - 0.24, 0.03, cx, 0.46, cz - cn.d / 2 + 0.01, [0.14, 0.17, 0.16]));
  for (let k = 0; k < 5; k++) D.push(boxGeo(cn.w - 0.5, 0.03, 0.02, cx, 0.28 + k * 0.08, cz - cn.d / 2 - 0.006, C2.steelDark));
  // A cable dropping from the console to the floor and across to the east wall.
  M.push(rodGeo(cx + 1.12, 0.06, cz - 0.3, cx + 0.6, 0.06, cz - 1.0, 0.03, C2.cable, 5));
  M.push(rodGeo(cx + 0.6, 0.06, cz - 1.0, 19.1, 0.06, cz - 1.5, 0.03, C2.cable, 5));
  void G;
}

// ---- the big exhaust fan ---------------------------------------------------

export function buildFan2(buckets, world) {
  const D = buckets.detail, M = buckets.metal, G = buckets.glow;
  const f = L2_FAN;
  const wallZ = 44;
  // Square mounting frame on the south wall, round shroud and back plate.
  const fz = wallZ - 0.08;
  D.push(boxGeo(2.6, 2.6, 0.1, f.x, f.y, fz, C2.steelDark));
  // Dark bore behind the blades.
  D.push(disc('z', 1.03, 0.03, f.x, f.y, fz - 0.05, [0.025, 0.03, 0.035], 24));
  // Open-ended drum shroud around the blades.
  const shroud = new THREE.CylinderGeometry(1.13, 1.13, 0.34, 24, 1, true);
  shroud.rotateX(Math.PI / 2);
  shroud.translate(f.x, f.y, fz - 0.22);
  M.push(setGeoColor(shroud, [0.2, 0.22, 0.23]));
  M.push(ring('z', 1.12, 0.06, f.x, f.y, fz - 0.39, C2.steel, 8, 28));
  M.push(ring('z', 1.0, 0.03, f.x, f.y, fz - 0.4, C2.steelDark, 6, 24));
  // Hub and eight pitched blades.
  M.push(sphereGeo(0.2, f.x, f.y, fz - 0.3, C2.steelLight, 12));
  D.push(cyl('z', 0.13, 0.19, 0.3, f.x, f.y, fz - 0.24, C2.steelDark, 14));
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * Math.PI * 2 + 0.2;
    const g = new THREE.BoxGeometry(0.32, 0.68, 0.035);
    g.translate(0, 0.56, 0);
    g.rotateY(0.62); // pitch
    g.rotateZ(a);
    g.translate(f.x, f.y, fz - 0.24);
    D.push(setGeoColor(g, k % 2 ? [0.44, 0.46, 0.47] : [0.36, 0.38, 0.39]));
    // Yellow safety tip.
    const tip = new THREE.BoxGeometry(0.12, 0.08, 0.045);
    tip.translate(0, 0.86, 0);
    tip.rotateY(0.62);
    tip.rotateZ(a);
    tip.translate(f.x, f.y, fz - 0.24);
    D.push(setGeoColor(tip, [0.62, 0.5, 0.12]));
  }
  // Wire guard on the room side.
  const gz = fz - 0.44;
  for (const r of [0.36, 0.64, 0.92]) M.push(ring('z', r, 0.028, f.x, f.y, gz, C2.steelDark, 6, 24));
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * Math.PI * 2;
    M.push(rodGeo(f.x + Math.cos(a) * 0.2, f.y + Math.sin(a) * 0.2, gz, f.x + Math.cos(a) * 1.0, f.y + Math.sin(a) * 1.0, gz, 0.018, C2.steelDark, 5));
  }
  M.push(boxGeo(2.16, 0.05, 0.05, f.x, f.y, gz - 0.02, C2.steelDark));
  // Hazard stripe over the frame and two dim warning lamps.
  buckets.decals.push(decalGeo(4, 2.0, 0.24, f.x, f.y + 1.38, wallZ - 0.09, Math.PI, [1, 1, 1]));
  for (const s of [-1, 1]) {
    D.push(boxGeo(0.14, 0.1, 0.1, f.x + s * 1.0, f.y + 1.12, wallZ - 0.14, C2.steelDark));
    G.push(boxGeo(0.1, 0.06, 0.04, f.x + s * 1.0, f.y + 1.12, wallZ - 0.2, [0.9, 0.56, 0.16]));
  }
  // Local isolator switch on the wall beside the fan.
  D.push(boxGeo(0.24, 0.34, 0.12, f.x + 1.5, 1.5, wallZ - 0.15, [0.32, 0.34, 0.3]));
  D.push(boxGeo(0.06, 0.16, 0.06, f.x + 1.5, 1.52, wallZ - 0.23, C2.hazard.map((v) => v * 0.72)));
  D.push(rodGeo(f.x + 1.5, 1.66, wallZ - 0.14, f.x + 1.5, L2 - 0.05, wallZ - 0.14, 0.028, C2.steelDark, 6));
  // Scuffed floor zone in front of the fan.
  buckets.puddles.push(puddleGeo2(f.x - 0.2, 42.55, 0.75, 0.55, 0.4, 3.1, 0.012));
  void D;
}

// ---- B.N.T.G. tram terminus -----------------------------------------------

function railSegment(buckets, x0, x1, z) {
  const M = buckets.metal, D = buckets.detail;
  const len = x1 - x0, xm = (x0 + x1) / 2;
  // Ballast bed, sleeper and rail.
  D.push(boxGeo(len, 0.05, 2.35, xm, 0.025, z, [0.17, 0.16, 0.15]));
  D.push(boxGeo(len, 0.045, 0.075, xm, 0.1, z, C2.steel));
  D.push(boxGeo(len, 0.035, 0.03, xm, 0.125, z, C2.steelLight));
  // Sleeper at the segment centre.
  D.push(boxGeo(0.24, 0.065, 1.78, xm, 0.075, z, C2.woodDark));
}

function tramWheels(buckets, cx, cz, half, wheelR, axles) {
  const M = buckets.metal, D = buckets.detail;
  for (const ax of axles) {
    for (const s of [-1, 1]) {
      const wz = cz + s * 0.5;
      M.push(cyl('z', wheelR, wheelR, 0.11, cx + ax, wheelR + 0.115, wz, [0.07, 0.07, 0.075], 16));
      M.push(cyl('z', wheelR * 0.42, wheelR * 0.42, 0.16, cx + ax, wheelR + 0.115, wz, C2.steel, 10));
      D.push(boxGeo(0.12, 0.035, 0.035, cx + ax, wheelR + 0.115 + wheelR * 0.5, wz + s * 0.03, C2.steelDark));
    }
    M.push(rodGeo(cx + ax, wheelR + 0.115, cz - 0.5, cx + ax, wheelR + 0.115, cz + 0.5, 0.045, C2.steelDark, 8));
  }
  void half;
}

export function buildTram2(buckets, world) {
  const D = buckets.detail, M = buckets.metal, G = buckets.glow;
  const tr = L2_TRAM;
  // Rails, sleepers and ballast, split into short pieces so chunk routing works.
  for (let x = tr.railX0; x < tr.railX1 - 0.01; x += 1.0) {
    const xb = Math.min(tr.railX1, x + 1.0);
    for (const rz of tr.railZ) railSegment(buckets, x, xb, rz);
  }
  // Buffer stop at the east end.
  const st = tr.stop;
  const sx = (st.minX + st.maxX) / 2, sz = (st.minZ + st.maxZ) / 2;
  D.push(boxGeo(0.6, 0.42, 1.9, sx, 0.21, sz, C2.concreteDark));
  for (const s of [-1, 1]) {
    const bz = sz + s * 0.75;
    M.push(boxGeo(0.14, 1.15, 0.14, sx - 0.12, 0.62, bz, C2.steelDark));
    const brace = new THREE.BoxGeometry(0.12, 1.35, 0.12);
    brace.rotateZ(-0.62);
    brace.translate(sx + 0.14, 0.7, bz);
    D.push(setGeoColor(brace, C2.steelDark));
    M.push(boxGeo(0.34, 0.34, 0.34, sx - 0.06, 0.2, bz, C2.steel));
  }
  M.push(boxGeo(0.24, 0.3, 1.86, sx - 0.2, 1.08, sz, [0.44, 0.13, 0.09]));
  buckets.decals.push(decalGeo(4, 1.5, 0.22, st.minX - 0.005, 1.08, sz, -Math.PI / 2, [1, 1, 1]));
  D.push(cyl('y', 0.07, 0.07, 0.12, sx - 0.2, 1.29, sz - 0.6, C2.steelDark, 10));
  G.push(sphereGeo(0.06, sx - 0.2, 1.37, sz - 0.6, [0.9, 0.3, 0.16], 8));
  G.push(sphereGeo(0.06, sx - 0.2, 1.37, sz + 0.6, [0.9, 0.3, 0.16], 8));

  // ---- Locomotive ----
  const lo = tr.loco;
  const lcz = lo.cz, lcx = lo.cx;
  tramWheels(buckets, lcx, lcz, 2, 0.28, [-1.75, -0.7, 0.7, 1.75]);
  // Frame and buffer beams.
  M.push(boxGeo(4.3, 0.24, 1.74, lcx, 0.68, lcz, C2.steelDark));
  for (const s of [-1, 1]) {
    M.push(boxGeo(0.16, 0.34, 1.98, lcx + s * 2.12, 0.64, lcz, [0.4, 0.13, 0.09]));
    M.push(boxGeo(0.22, 0.12, 0.3, lcx + s * 2.24, 0.62, lcz, C2.steel));
    M.push(boxGeo(0.2, 0.05, 0.7, lcx + s * 2.14, 0.85, lcz, C2.steel));
    // Foot boards along both flanks.
    for (const fz of [-1, 1]) M.push(boxGeo(4.0, 0.045, 0.24, lcx - 0.05, 0.82, lcz + fz * 0.95, C2.steelDark));
  }
  // Long hood (front), faces -X: spans x 32.2..34.95.
  const hoodX = 33.56, hoodLen = 2.74;
  D.push(boxGeo(hoodLen, 1.08, 1.56, hoodX, 1.34, lcz, [0.35, 0.14, 0.1]));
  D.push(boxGeo(hoodLen + 0.04, 0.1, 1.6, hoodX, 1.88, lcz, [0.4, 0.17, 0.12]));
  // Front radiator grille (faces -X).
  D.push(boxGeo(0.05, 0.86, 1.26, 32.185, 1.32, lcz, C2.steelDark));
  for (let k = 0; k < 7; k++) D.push(boxGeo(0.035, 0.8, 0.035, 32.155, 1.32, lcz - 0.48 + k * 0.16, C2.steel));
  // Side louvres, hatches, handrails.
  for (const s of [-1, 1]) {
    const zf = lcz + s * 0.785;
    for (let k = 0; k < 6; k++) D.push(boxGeo(0.2, 0.56, 0.03, hoodX - 0.85 + k * 0.28, 1.42, zf, [0.2, 0.09, 0.07]));
    D.push(boxGeo(0.62, 0.62, 0.035, hoodX + 0.72, 1.4, zf, [0.3, 0.12, 0.09]));
    D.push(boxGeo(0.05, 0.2, 0.05, hoodX + 0.98, 1.4, zf + s * 0.02, C2.steelLight));
    for (let k = 0; k < 3; k++) D.push(boxGeo(0.12, 0.03, 0.04, hoodX + 0.62 + k * 0.09, 1.6 + k * 0.03, zf + s * 0.02, C2.steelDark));
    // Handrail rods.
    M.push(rodGeo(32.3, 1.62, zf + s * 0.02, 34.9, 1.62, zf + s * 0.02, 0.02, C2.brass, 6));
    for (const rx of [32.45, 33.55, 34.72]) M.push(rodGeo(rx, 1.62, zf + s * 0.02, rx, 1.42, zf + s * 0.02, 0.014, C2.brass, 5));
    // B.N.T.G. stencils on the hood flank.
    buckets.decals.push(decalGeo(13, 0.78, 0.78, hoodX - 0.05, 1.32, zf + s * 0.008, s > 0 ? 0 : Math.PI, [0.9, 0.84, 0.72]));
  }
  // Exhaust stack and roof vent.
  M.push(cyl('y', 0.085, 0.1, 0.42, 33.0, 2.17, lcz, C2.steelDark, 10));
  D.push(cyl('y', 0.13, 0.13, 0.05, 33.0, 2.4, lcz, C2.steelDark, 10));
  D.push(boxGeo(0.7, 0.1, 0.9, 33.95, 1.95, lcz, [0.29, 0.12, 0.085]));
  // Headlamp at the front.
  D.push(cyl('x', 0.13, 0.13, 0.14, 32.08, 1.78, lcz, C2.steelDark, 12));
  G.push(cyl('x', 0.1, 0.1, 0.05, 32.0, 1.78, lcz, [0.95, 0.86, 0.62], 12));
  // Number plate and hazard stripe on the front beam.
  buckets.decals.push(decalGeo(13, 0.34, 0.34, 32.035, 0.64, lcz + 0.62, -Math.PI / 2, [0.9, 0.84, 0.72]));
  buckets.decals.push(decalGeo(4, 1.4, 0.15, 32.035, 0.64, lcz - 0.3, -Math.PI / 2, [1, 1, 1]));
  // Cab (rear, east end): x 34.9..36.12.
  const cabX = 35.5, cabLen = 1.22;
  D.push(boxGeo(cabLen, 1.4, 1.7, cabX, 1.66, lcz, [0.33, 0.13, 0.1]));
  D.push(boxGeo(cabLen + 0.14, 0.07, 1.84, cabX, 2.38, lcz, [0.18, 0.17, 0.16]));
  // Roof rain strip and a rusty patch.
  D.push(boxGeo(cabLen + 0.02, 0.03, 1.5, cabX, 2.42, lcz, [0.22, 0.12, 0.08]));
  // Cab front windows (facing -X toward the hood) and side windows.
  for (const wz of [lcz - 0.42, lcz + 0.42]) {
    D.push(boxGeo(0.03, 0.46, 0.4, 34.885, 2.0, wz, C2.steelDark));
    D.push(boxGeo(0.02, 0.38, 0.32, 34.865, 2.0, wz, [0.05, 0.07, 0.08]));
  }
  for (const s of [-1, 1]) {
    const zf = lcz + s * 0.855;
    D.push(boxGeo(0.62, 0.46, 0.03, cabX - 0.1, 2.0, zf, C2.steelDark));
    D.push(boxGeo(0.54, 0.38, 0.02, cabX - 0.1, 2.0, zf + s * 0.012, [0.05, 0.07, 0.08]));
    // Cab door outline, handle, grab rails and steps.
    D.push(boxGeo(0.05, 1.2, 0.035, cabX - 0.56, 1.5, zf, [0.22, 0.09, 0.07]));
    D.push(boxGeo(0.05, 1.2, 0.035, cabX + 0.06, 1.5, zf, [0.22, 0.09, 0.07]));
    D.push(boxGeo(0.14, 0.045, 0.05, cabX - 0.4, 1.46, zf + s * 0.025, C2.steelLight));
    M.push(rodGeo(cabX - 0.62, 1.32, zf + s * 0.05, cabX - 0.62, 2.08, zf + s * 0.05, 0.018, C2.brass, 5));
    M.push(rodGeo(cabX + 0.14, 1.32, zf + s * 0.05, cabX + 0.14, 2.08, zf + s * 0.05, 0.018, C2.brass, 5));
    for (const [sy, sxx] of [[0.72, -0.05], [0.48, 0.0]]) D.push(boxGeo(0.34, 0.045, 0.26, cabX + sxx, sy, lcz + s * 0.99, C2.steelDark));
    // Small side number plate.
    buckets.decals.push(decalGeo(13, 0.36, 0.36, cabX - 0.25, 1.12, zf + s * 0.012, s > 0 ? 0 : Math.PI, [0.9, 0.84, 0.72]));
  }
  // Rear cab door (east end) with a small window.
  D.push(boxGeo(0.03, 1.16, 0.62, 36.125, 1.5, lcz, [0.2, 0.09, 0.07]));
  D.push(boxGeo(0.025, 0.34, 0.36, 36.14, 1.92, lcz, C2.steelDark));
  D.push(boxGeo(0.02, 0.26, 0.28, 36.15, 1.92, lcz, [0.05, 0.07, 0.08]));
  D.push(boxGeo(0.05, 0.04, 0.14, 36.15, 1.44, lcz + 0.2, C2.steelLight));
  // Rear coupling and tail lamp.
  M.push(boxGeo(0.26, 0.1, 0.26, 36.26, 0.62, lcz, C2.steelDark));
  D.push(cyl('x', 0.075, 0.075, 0.1, 36.14, 0.62, lcz + 0.66, C2.steelDark, 10));
  G.push(cyl('x', 0.055, 0.055, 0.04, 36.2, 0.62, lcz + 0.66, [0.75, 0.16, 0.1], 10));
  // Cab roof horn / whistle.
  M.push(rodGeo(cabX + 0.2, 2.4, lcz - 0.3, cabX + 0.2, 2.56, lcz - 0.3, 0.03, C2.brass, 6));

  // ---- Wagons ----
  tr.wagons.forEach((w, wi) => {
    const wcz = w.cz, wcx = w.cx, wlen = w.maxX - w.minX;
    tramWheels(buckets, wcx, wcz, 2, 0.26, [-1.3, 1.3]);
    M.push(boxGeo(wlen - 0.16, 0.22, 1.66, wcx, 0.66, wcz, C2.steelDark));
    // Deck (planks).
    D.push(boxGeo(wlen - 0.2, 0.085, 1.84, wcx, 0.81, wcz, C2.wood.map((v) => v * 0.88)));
    for (let k = 1; k < 8; k++) {
      D.push(boxGeo(wlen - 0.24, 0.02, 0.02, wcx, 0.856, w.minZ + 0.1 + k * 0.22, C2.woodDark));
    }
    // Side sills, stake posts and top rails.
    for (const s of [-1, 1]) {
      const zf = wcz + s * 0.93;
      D.push(boxGeo(wlen - 0.2, 0.075, 0.07, wcx, 1.22, zf, [0.24, 0.2, 0.15]));
      D.push(boxGeo(wlen - 0.3, 0.06, 0.09, wcx, 0.74, wcz + s * 0.88, C2.steelDark));
      for (const px of [-wlen / 2 + 0.18, -wlen / 4, 0, wlen / 4, wlen / 2 - 0.18]) {
        D.push(boxGeo(0.07, 0.46, 0.07, wcx + px, 1.0, zf, C2.steelDark));
      }
      buckets.decals.push(decalGeo(13, 0.56, 0.56, wcx, 0.98, zf + s * 0.038, s > 0 ? 0 : Math.PI, [0.86, 0.8, 0.68]));
    }
    // End boards and couplers.
    for (const s of [-1, 1]) {
      const ex = wcx + s * (wlen / 2 - 0.07);
      D.push(boxGeo(0.08, 0.34, 1.78, ex, 1.05, wcz, [0.2, 0.17, 0.13]));
      M.push(boxGeo(0.28, 0.1, 0.26, wcx + s * (wlen / 2 + 0.05), 0.62, wcz, C2.steelDark));
      D.push(boxGeo(0.07, 0.3, 1.84, ex, 0.66, wcz, [0.36, 0.12, 0.085]));
    }
    if (wi === 0) {
      // Crate load, some of it stacked and leaning.
      addCrate2(buckets, wcx - 1.25, 0.85, wcz, 0.9, 0.56, 0.86, 0.04, 0.96);
      addCrate2(buckets, wcx - 0.28, 0.85, wcz + 0.02, 0.82, 0.46, 0.8, -0.05, 0.86);
      addCrate2(buckets, wcx - 0.3, 1.31, wcz - 0.04, 0.6, 0.4, 0.62, 0.16, 1.04);
      addCrate2(buckets, wcx + 0.72, 0.85, wcz, 0.88, 0.52, 0.84, 0.03, 0.9);
      addCardboard2(buckets, wcx + 1.55, 0.85, wcz - 0.08, 0.56, 0.4, 0.6, 0.1, 0.9);
      addCardboard2(buckets, wcx + 1.5, 1.25, wcz - 0.05, 0.42, 0.28, 0.44, -0.14, 0.96);
      // Rope coil.
      M.push(ring('y', 0.16, 0.05, wcx + 1.55, 0.92, wcz + 0.32, [0.42, 0.35, 0.22], 6, 12));
      // Lashing strap over the crates.
      D.push(boxGeo(0.08, 0.03, 1.86, wcx - 0.3, 1.72, wcz, [0.14, 0.13, 0.11]));
    } else {
      // Pipe load: bundles of pipe, stacked, plus drums and a toolbox.
      const cols = [C2.pipeRust, C2.pipeTeal, C2.pipeDark, [0.44, 0.3, 0.14], C2.pipeRust, C2.pipeDark];
      for (let k = 0; k < 6; k++) {
        const lz = wcz - 0.55 + (k % 3) * 0.24 + (k > 2 ? 0.12 : 0);
        const ly = 0.95 + (k > 2 ? 0.2 : 0);
        const plen = 2.7 - (k % 2) * 0.3;
        M.push(cyl('x', 0.105, 0.105, plen, wcx - 0.45 + (k % 2) * 0.12, ly, lz, cols[k], 12));
        // Dark bore at the open end.
        M.push(cyl('x', 0.07, 0.07, 0.03, wcx - 0.45 + (k % 2) * 0.12 + plen / 2 + 0.005, ly, lz, [0.02, 0.02, 0.02], 10));
      }
      // End stakes holding the pipes.
      for (const px of [-1.25, 0.45]) {
        for (const s of [-1, 1]) M.push(rodGeo(wcx + px, 0.86, wcz + s * 0.86, wcx + px, 1.42, wcz + s * 0.86, 0.035, C2.steelDark, 6));
        M.push(rodGeo(wcx + px, 1.4, wcz - 0.86, wcx + px, 1.4, wcz + 0.86, 0.035, C2.steelDark, 6));
      }
      addDrum2(buckets, wcx + 1.55, wcz - 0.3, C2.barrelBlue, 21, 0.85);
      addDrum2(buckets, wcx + 1.62, wcz + 0.32, C2.barrelOlive, 22, 0.85);
      addCardboard2(buckets, wcx + 0.95, 0.85, wcz + 0.42, 0.44, 0.28, 0.34, -0.1, 0.9);
    }
  });

  // ---- Columns ----
  for (const c of tr.columns) {
    D.push(boxGeo(0.44, 0.34, 0.44, c.x, 0.17, c.z, C2.concreteDark));
    D.push(boxGeo(0.2, L2 - 0.34, 0.2, c.x, 0.34 + (L2 - 0.34) / 2, c.z, [0.24, 0.26, 0.27]));
    M.push(boxGeo(0.34, 0.04, 0.34, c.x, 0.36, c.z, C2.steelDark));
    M.push(boxGeo(0.34, 0.04, 0.34, c.x, L2 - 0.35, c.z, C2.steelDark));
    for (const [sx, sz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const fx = c.x + sx * 0.1, fz = c.z + sz * 0.1;
      M.push(boxGeo(sx ? 0.035 : 0.2, L2 - 0.4, sz ? 0.035 : 0.2, fx, 0.34 + (L2 - 0.34) / 2, fz, [0.28, 0.3, 0.31]));
    }
    buckets.decals.push(decalGeo(4, 0.5, 0.22, c.x, 0.85, c.z - 0.105, Math.PI, [1, 1, 1]));
    // Conduit running up the column.
    M.push(rodGeo(c.x + 0.13, 0.36, c.z + 0.13, c.x + 0.13, L2 - 0.2, c.z + 0.13, 0.022, C2.steelDark, 5));
  }

  // ---- Overhead catenary and feeder wires ----
  const wireY = 2.4;
  for (let x = tr.bounds.minX + 0.2; x < tr.bounds.maxX - 0.1; x += 2.0) {
    const xb = Math.min(tr.bounds.maxX - 0.05, x + 2.0);
    const xm = (x + xb) / 2, len = xb - x;
    const sag = 0.06;
    M.push(rodGeo(x, wireY, lcz, xm, wireY - sag, lcz, 0.014, C2.pipeCopper, 4));
    M.push(rodGeo(xm, wireY - sag, lcz, xb, wireY, lcz, 0.014, C2.pipeCopper, 4));
    M.push(boxGeo(len, 0.02, 0.02, xm, 2.56, lcz - 0.62, C2.cable));
    M.push(boxGeo(len, 0.02, 0.02, xm, 2.56, lcz + 0.62, C2.cable));
  }
  for (let x = 27; x < 47; x += 4) {
    M.push(rodGeo(x, wireY - 0.06, lcz, x, L2 - 0.1, lcz, 0.016, C2.steelDark, 5));
    M.push(boxGeo(0.05, 0.05, 0.75, x, wireY - 0.05, lcz, C2.steelDark));
    M.push(rodGeo(x, 2.56, lcz - 0.62, x, L2 - 0.1, lcz - 0.62, 0.012, C2.steelDark, 4));
    M.push(rodGeo(x, 2.56, lcz + 0.62, x, L2 - 0.1, lcz + 0.62, 0.012, C2.steelDark, 4));
    D.push(boxGeo(0.16, 0.12, 0.1, x, L2 - 0.12, lcz, C2.steelDark));
  }
  // Platform edge paint along the loading side and small stencils.
  for (let x = 25.2; x < 46.8; x += 4.0) {
    if (x + 1.8 < 46.8) buckets.decals.push(decalGeo(4, 3.0, 0.2, x + 1.6, 0.012, 24.05, 0, [0.92, 0.86, 0.74], { floor: true }));
  }
  // Spare rail stack and sleeper pile in the north-west corner of the hall.
  for (let k = 0; k < 3; k++) M.push(cyl('x', 0.05, 0.05, 2.6, 25.4, 0.12 + k * 0.09, 17.9 + (k - 1) * 0.11, k % 2 ? C2.rust : C2.steel, 8));
  for (let k = 0; k < 4; k++) D.push(boxGeo(0.24, 0.07, 1.5, 25.3, 0.07 + k * 0.075, 18.8 + (k % 2) * 0.05, C2.woodDark, (k - 1.5) * 0.03));
  // Old crate and a barrel near the columns on the south side.
  addCrate2(buckets, 30.6, 0, 26.9, 0.8, 0.62, 0.7, 0.2, 0.86);
  addDrum2(buckets, 29.7, 27.1, C2.barrelRed, 31);
  void G;
}

// Which chunks each set piece touches, so chunkBuilder2 can skip the rest.
export const L2_ROOM_PIECES = [
  { chunks: ['-2,0', '-2,1'], build: buildPumpRoom2 },
  { chunks: ['1,0'], build: buildStorageBay2 },
  { chunks: ['-1,1'], build: buildCamp2 },
  { chunks: ['0,2', '1,2'], build: buildControlRoom2 },
  { chunks: ['0,2'], build: buildFan2 },
  { chunks: ['1,1', '2,1'], build: buildTram2 },
];

export { CELL, hash2, addPipe2, addValveFace, addFloorGrate2 };
