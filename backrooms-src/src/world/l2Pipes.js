import * as THREE from 'three';
import { CELL, WALL_T } from '../levels/level0.js';
import { hash2 } from '../core/utils.js';
import {
  C2, L2, boxGeo, localBox, rodGeo, pipeGeo, sphereGeo, torusGeo, decalGeo, setGeoColor, faceYaw,
} from './l2Kit.js';

// Composite industrial parts for Level 2: lagged and bare pipe runs, valve
// wheels, pressure gauges, wall machines, oil drums, crates, ducts, vent
// grilles, floor grates and dangling cable bundles.

const UP = new THREE.Vector3(0, 1, 0);

// ---- pipes -----------------------------------------------------------------

// Straight pipe with flanges (and optionally lagging bands for steam lines).
export function addPipe2(buckets, axis, x, y, z, len, r, color, opts = {}) {
  const { flange = true, lag = false, seg = 7, bands = 0 } = opts;
  const M = buckets.metal;
  if (lag) {
    M.push(pipeGeo(axis, x, y, z, len - 0.06, r * 1.28, C2.lagging, 8));
    const n = Math.max(2, Math.round(len / 0.62));
    for (let k = 0; k < n; k++) {
      const off = -len / 2 + (k + 0.5) * (len / n);
      const px = axis === 'x' ? x + off : x;
      const py = axis === 'y' ? y + off : y;
      const pz = axis === 'z' ? z + off : z;
      if (axis === 'x') M.push(boxGeo(0.07, r * 2.62, r * 2.62, px, py, pz, C2.laggingBand));
      else if (axis === 'z') M.push(boxGeo(r * 2.62, r * 2.62, 0.07, px, py, pz, C2.laggingBand));
      else M.push(boxGeo(r * 2.62, 0.07, r * 2.62, px, py, pz, C2.laggingBand));
    }
  } else {
    M.push(pipeGeo(axis, x, y, z, len, r, color, seg));
  }
  if (flange) {
    const n = bands || Math.max(1, Math.round(len / 1.6));
    for (let k = 0; k <= n; k++) {
      const off = -len / 2 + 0.05 + (len - 0.1) * (k / n);
      const px = axis === 'x' ? x + off : x;
      const py = axis === 'y' ? y + off : y;
      const pz = axis === 'z' ? z + off : z;
      const fr = r * 1.55 + 0.018;
      if (axis === 'x') M.push(boxGeo(0.085, fr * 2, fr * 2, px, py, pz, C2.steelDark));
      else if (axis === 'z') M.push(boxGeo(fr * 2, fr * 2, 0.085, px, py, pz, C2.steelDark));
      else M.push(boxGeo(fr * 2, 0.085, fr * 2, px, py, pz, C2.steelDark));
    }
  }
}

// Ball-joint elbow so two runs at 90 degrees read as one pipe.
export function addElbow2(buckets, x, y, z, r, color) {
  buckets.metal.push(sphereGeo(r * 1.22, x, y, z, color, 8));
}

// Hanger bracket from the ceiling to a pipe.
export function addPipeHanger(buckets, x, z, y, pipeR = 0.06) {
  const M = buckets.metal;
  M.push(rodGeo(x, y, z, x, L2, z, 0.018, C2.steelDark, 5));
  M.push(boxGeo(pipeR * 2.7, 0.035, 0.05, x, y + pipeR + 0.015, z, C2.steelDark));
}

// ---- gauges and valves -----------------------------------------------------

// Wall-mounted pressure gauge. `yaw` = the direction the dial faces.
export function addGaugeFace(buckets, x, y, z, yaw, r, angle, opts = {}) {
  const { body = 0.07 } = opts;
  const nx = Math.sin(yaw), nz = Math.cos(yaw);
  const M = buckets.metal, D = buckets.detail;
  const bodyGeo = new THREE.CylinderGeometry(r * 1.1, r * 1.1, body, 12);
  bodyGeo.rotateX(Math.PI / 2);
  bodyGeo.rotateY(yaw);
  bodyGeo.translate(x + nx * body * 0.4, y, z + nz * body * 0.4);
  M.push(setGeoColor(bodyGeo, C2.steel));
  M.push(torusGeo(r, 0.022, x + nx * (body + 0.005), y, z + nz * (body + 0.005), C2.steelLight, 'z', 6, 14));
  // Face disc with its own vertex colour.
  const face = new THREE.CircleGeometry(r * 0.88, 14);
  face.rotateY(yaw);
  face.translate(x + nx * (body + 0.004), y, z + nz * (body + 0.004));
  D.push(setGeoColor(face, C2.gauge));
  // Needle.
  const needle = new THREE.BoxGeometry(0.016, r * 1.05, 0.02);
  needle.translate(0, r * 0.36, 0);
  needle.rotateZ(angle);
  needle.rotateY(yaw);
  needle.translate(x + nx * (body + 0.014), y, z + nz * (body + 0.014));
  D.push(setGeoColor(needle, C2.redPaint));
  // Centre hub.
  const hub = new THREE.CylinderGeometry(0.026, 0.026, 0.03, 8);
  hub.rotateX(Math.PI / 2);
  hub.rotateY(yaw);
  hub.translate(x + nx * (body + 0.02), y, z + nz * (body + 0.02));
  M.push(setGeoColor(hub, C2.steelDark));
}

// Red valve handwheel facing `yaw`, on a short stem.
export function addValveFace(buckets, x, y, z, yaw, r, color = C2.redPaint) {
  const nx = Math.sin(yaw), nz = Math.cos(yaw);
  const M = buckets.metal;
  const cx = x + nx * 0.1, cz = z + nz * 0.1;
  M.push(torusGeo(r, 0.03, cx, y, cz, color, 'z', 6, 14));
  // Spokes: a flattened box rotated by yaw around Y.
  const g1 = new THREE.BoxGeometry(0.03, r * 2, 0.035);
  g1.rotateY(yaw);
  g1.translate(cx, y, cz);
  M.push(setGeoColor(g1, color));
  const g2 = new THREE.BoxGeometry(r * 2, 0.035, 0.03);
  g2.rotateY(yaw);
  g2.translate(cx, y, cz);
  M.push(setGeoColor(g2, color));
  const stem = new THREE.CylinderGeometry(0.038, 0.038, 0.12, 8);
  stem.rotateX(Math.PI / 2);
  stem.rotateY(yaw);
  stem.translate(x + nx * 0.04, y, z + nz * 0.04);
  M.push(setGeoColor(stem, C2.steelDark));
}

// ---- machines --------------------------------------------------------------

function machineAxes(side) {
  if (side === 0) return { nx: 0, nz: 1, ax: 1, az: 0 };  // backs on north wall, faces +Z
  if (side === 1) return { nx: -1, nz: 0, ax: 0, az: 1 }; // backs on east wall, faces -X
  if (side === 2) return { nx: 0, nz: -1, ax: 1, az: 0 }; // backs on south wall, faces -Z
  return { nx: 1, nz: 0, ax: 0, az: 1 };                    // backs on west wall, faces +X
}

// Box on the machine's front face: `along` across the front, `out` outward.
function frontBox(buckets, m, A, along, y, fw, fh, out, color, th = 0.04, bucket = buckets.detail) {
  const px = m.x + A.ax * along + A.nx * out;
  const pz = m.z + A.az * along + A.nz * out;
  const g = A.ax ? new THREE.BoxGeometry(fw, fh, th) : new THREE.BoxGeometry(th, fh, fw);
  g.translate(px, y, pz);
  bucket.push(setGeoColor(g, color));
}

function machineDecal(buckets, m, A, idx, along, y, w, h, color = [1, 1, 1]) {
  const yaw = Math.atan2(A.nx, A.nz);
  const px = m.x + A.ax * along + A.nx * (frontDepth(m, A) / 2 + 0.026);
  const pz = m.z + A.az * along + A.nz * (frontDepth(m, A) / 2 + 0.026);
  buckets.decals.push(decalGeo(idx, w, h, px, y, pz, yaw, color));
}

function frontDepth(m, A) {
  return A.ax ? m.d : m.w;
}

function frontWidth(m, A) {
  return A.ax ? m.w : m.d;
}

export function addMachine2(buckets, m, seed = 1) {
  const A = machineAxes(m.side);
  const D = buckets.detail, M = buckets.metal, G = buckets.glow;
  const fw = frontWidth(m, A), fd = frontDepth(m, A), H = m.h;
  const r = hash2(Math.round(m.x * 7), Math.round(m.z * 5), seed);
  const bodyCol = {
    electrical: [0.27, 0.31, 0.3],
    cabinet: [0.3, 0.32, 0.3],
    boiler: [0.31, 0.26, 0.2],
    transformer: [0.22, 0.26, 0.28],
    valvebank: [0.26, 0.27, 0.25],
  }[m.kind] || C2.steel;

  // Plinth and main body.
  D.push(boxGeo(fw + 0.06, 0.14, fd + 0.06, m.x, 0.07, m.z, C2.concreteDark));
  D.push(boxGeo(fw, H - 0.22, fd, m.x, 0.14 + (H - 0.22) / 2, m.z, bodyCol));
  D.push(boxGeo(fw + 0.04, 0.07, fd + 0.04, m.x, H - 0.04, m.z, C2.steelDark));

  if (m.kind === 'electrical') {
    // Louvred side vents and a row of indicator lamps.
    for (let k = 0; k < 5; k++) frontBox(buckets, m, A, -fw * 0.22, 0.75 + k * 0.11, fw * 0.36, 0.045, fd / 2 + 0.006, C2.steelDark, 0.03, M);
    frontBox(buckets, m, A, fw * 0.22, 1.62, fw * 0.32, 0.5, fd / 2 + 0.012, C2.steel, 0.03, M);
    frontBox(buckets, m, A, fw * 0.22, 1.62, fw * 0.24, 0.4, fd / 2 + 0.024, [0.1, 0.13, 0.13], 0.02, M);
    const leds = [C2.ledGreen, C2.ledAmber, [0.7, 0.16, 0.1]];
    for (let k = 0; k < 3; k++) {
      frontBox(buckets, m, A, fw * 0.22 - 0.2 + k * 0.13, 1.86, 0.05, 0.05, fd / 2 + 0.04, leds[(k + Math.floor(r * 3)) % 3], 0.02, G);
    }
    frontBox(buckets, m, A, -fw * 0.18, 1.3, 0.16, 0.06, fd / 2 + 0.06, C2.steelLight, 0.05, M);
    machineDecal(buckets, m, A, 4, fw * 0.14, 0.52, 0.42, 0.14);
    M.push(rodGeo(m.x - A.ax * fw * 0.3, H, m.z - A.az * fw * 0.3, m.x - A.ax * fw * 0.3 + A.nx * 0.05, 0.3, m.z - A.az * fw * 0.3 + A.nz * 0.05, 0.028, C2.cable, 6));
  } else if (m.kind === 'cabinet') {
    // Two doors, handles, a gauge and a stencil.
    const seamCol = C2.steelDark;
    frontBox(buckets, m, A, 0, 1.12, 0.035, H - 0.55, fd / 2 + 0.012, seamCol, 0.025, M);
    frontBox(buckets, m, A, 0, 0.52, fw * 0.86, 0.035, fd / 2 + 0.014, C2.steel, 0.03, M);
    for (const s of [-1, 1]) {
      frontBox(buckets, m, A, s * 0.11, 1.0, 0.04, 0.26, fd / 2 + 0.05, C2.steelLight, 0.045, M);
      frontBox(buckets, m, A, s * fw * 0.24, 1.62, fw * 0.3, 0.3, fd / 2 + 0.018, bodyCol.map((v) => v * 0.86), 0.025);
    }
    // Gauge cluster near the top.
    const gy = Math.min(H - 0.34, 1.95);
    const gx = m.x + A.ax * fw * 0.2 + A.nx * (fd / 2 + 0.012);
    const gz = m.z + A.az * fw * 0.2 + A.nz * (fd / 2 + 0.012);
    addGaugeFace(buckets, gx, gy, gz, Math.atan2(A.nx, A.nz), 0.1, (r - 0.5) * 2.4, { body: 0.04 });
    const gx2 = m.x - A.ax * fw * 0.12 + A.nx * (fd / 2 + 0.012);
    const gz2 = m.z - A.az * fw * 0.12 + A.nz * (fd / 2 + 0.012);
    addGaugeFace(buckets, gx2, gy - 0.02, gz2, Math.atan2(A.nx, A.nz), 0.075, (r - 0.2) * 2.2, { body: 0.04 });
    machineDecal(buckets, m, A, 0, -fw * 0.2, 0.86, 0.34, 0.12);
    M.push(rodGeo(m.x + A.ax * fw * 0.32, H, m.z + A.az * fw * 0.32, m.x + A.ax * fw * 0.32, 0.14, m.z + A.az * fw * 0.32, 0.03, C2.cable, 6));
  } else if (m.kind === 'boiler') {
    // Lagged horizontal tank bolted to the cabinet back, bands, a gauge and a
    // flue rising to the ceiling.
    const ty = 1.32, tr = Math.min(0.46, fd * 0.44);
    const tank = new THREE.CylinderGeometry(tr, tr, fw * 0.8, 14);
    tank.rotateZ(Math.PI / 2);
    tank.translate(m.x + A.nx * 0.04, ty, m.z + A.nz * 0.04);
    D.push(setGeoColor(tank, C2.lagging));
    for (const s of [-0.32, -0.1, 0.12, 0.34]) {
      const bx = m.x + A.ax * fw * s + A.nx * 0.04, bz = m.z + A.az * fw * s + A.nz * 0.04;
      const band = A.ax ? boxGeo(0.075, tr * 2.12, tr * 2.12, bx, ty, bz, C2.laggingBand) : boxGeo(tr * 2.12, tr * 2.12, 0.075, bx, ty, bz, C2.laggingBand);
      D.push(band);
    }
    for (const s of [-0.3, 0.3]) M.push(rodGeo(m.x + A.ax * fw * s, 0.14, m.z + A.az * fw * s, m.x + A.ax * fw * s, ty - tr, m.z + A.az * fw * s, 0.04, C2.steelDark, 6));
    const gy = ty + tr * 0.5;
    const gx = m.x + A.ax * fw * 0.3 + A.nx * (tr + 0.16);
    const gz = m.z + A.az * fw * 0.3 + A.nz * (tr + 0.16);
    M.push(rodGeo(m.x + A.ax * fw * 0.3, gy, m.z + A.az * fw * 0.3, gx, gy, gz, 0.022, C2.copper, 6));
    addGaugeFace(buckets, gx, gy + 0.04, gz, Math.atan2(A.nx, A.nz), 0.11, (r - 0.3) * 2.4, { body: 0.05 });
    // Flue and a valve on top.
    M.push(rodGeo(m.x - A.ax * fw * 0.28, ty + tr * 0.7, m.z - A.az * fw * 0.28, m.x - A.ax * fw * 0.28, H, m.z - A.az * fw * 0.28, 0.11, C2.pipeDark, 8));
    addValveFace(buckets, m.x + A.ax * fw * 0.16, ty + tr + 0.08, m.z + A.az * fw * 0.16, Math.atan2(A.nx, A.nz), 0.17);
    machineDecal(buckets, m, A, 2, -fw * 0.18, 0.52, 0.5, 0.5, [1, 1, 1]);
    machineDecal(buckets, m, A, 4, fw * 0.22, 0.24, 0.5, 0.16);
  } else if (m.kind === 'transformer') {
    // Cooling fins on the front, insulators and cables on top.
    for (let k = -3; k <= 3; k++) {
      frontBox(buckets, m, A, k * (fw * 0.11), 1.25, 0.06, 1.0, fd / 2 + 0.05, C2.steelDark, 0.09, M);
    }
    frontBox(buckets, m, A, 0, 0.55, fw * 0.82, 0.36, fd / 2 + 0.03, [0.14, 0.16, 0.17], 0.04, M);
    machineDecal(buckets, m, A, 4, 0, 0.55, 0.6, 0.18);
    machineDecal(buckets, m, A, 6, fw * 0.26, 1.95, 0.34, 0.34);
    for (let k = 0; k < 3; k++) {
      const off = (k - 1) * fw * 0.24;
      const ix = m.x + A.ax * off - A.nx * 0.05, iz = m.z + A.az * off - A.nz * 0.05;
      M.push(rodGeo(ix, H - 0.01, iz, ix, H + 0.0, iz, 0.002, C2.steel, 4));
      const stack = new THREE.CylinderGeometry(0.055, 0.075, 0.22, 8);
      stack.translate(ix, H + 0.08, iz);
      D.push(setGeoColor(stack, C2.cream));
      M.push(rodGeo(ix, H + 0.18, iz, ix + (r - 0.5) * 0.2, H - 0.25, iz + (r - 0.5) * 0.2, 0.022, C2.cable, 6));
    }
  } else if (m.kind === 'valvebank') {
    // Two vertical risers on a low manifold with red handwheels.
    D.push(boxGeo(fw * 0.86, 0.55, fd * 0.66, m.x, 0.42, m.z, [0.22, 0.23, 0.22]));
    for (const s of [-0.26, 0.26]) {
      const px = m.x + A.ax * fw * s + A.nx * (fd / 2 + 0.03);
      const pz = m.z + A.az * fw * s + A.nz * (fd / 2 + 0.03);
      M.push(rodGeo(px, 0.1, pz, px, H - 0.05, pz, 0.075, s < 0 ? C2.pipeTeal : C2.pipeRust, 8));
      const yaw = Math.atan2(A.nx, A.nz);
      addValveFace(buckets, px, 1.35 + (s > 0 ? 0.22 : 0), pz, yaw, 0.19);
      addGaugeFace(buckets, px, 1.82 - (s > 0 ? 0.1 : 0), pz, yaw, 0.085, (r - 0.5) * 2.6, { body: 0.04 });
    }
    frontBox(buckets, m, A, 0, 0.7, fw * 0.6, 0.1, fd / 2 + 0.05, C2.steel, 0.03, M);
    machineDecal(buckets, m, A, 4, 0, 1.0, 0.6, 0.18);
  }

  // Optional stencil on the cabinet flank for a little extra sign of life.
  if (m.kind === 'cabinet' || m.kind === 'electrical') {
    machineDecal(buckets, m, A, r < 0.5 ? 5 : 4, fw * 0.3, 0.3, 0.36, 0.2);
  }
}

// ---- drums, crates, boxes --------------------------------------------------

export function addDrum2(buckets, x, z, color = C2.barrelBlue, seed = 1, y0 = 0) {
  const M = buckets.metal;
  const D = buckets.detail;
  const g = new THREE.CylinderGeometry(0.29, 0.29, 0.88, 14);
  g.translate(x, y0 + 0.44, z);
  M.push(setGeoColor(g, color));
  for (const y of [0.3, 0.6]) M.push(torusGeo(0.295, 0.022, x, y0 + y, z, color.map((v) => v * 0.8), 'y', 6, 16));
  M.push(torusGeo(0.285, 0.02, x, y0 + 0.885, z, C2.steelDark, 'y', 6, 16));
  M.push(torusGeo(0.285, 0.024, x, y0 + 0.02, z, C2.steelDark, 'y', 6, 16));
  // Bung and a little rust band.
  D.push(boxGeo(0.09, 0.03, 0.09, x + 0.14, y0 + 0.9, z - 0.1, C2.steelLight, 0.4));
  const r = hash2(Math.round(x * 11), Math.round(z * 7), seed);
  D.push(boxGeo(0.44, 0.2, 0.02, x + 0.02, y0 + 0.48 + (r - 0.5) * 0.2, z + 0.29, C2.rust, 0.15));
}

export function addCrate2(buckets, x, y, z, w, h, d, yaw = 0, tint = 1, straps = true) {
  const B = buckets.detail, M = buckets.metal;
  const wd = C2.wood.map((v) => v * tint);
  const bt = C2.woodBatten.map((v) => v * tint);
  const c = Math.cos(yaw), s = Math.sin(yaw);
  localBox(B, w, h, d, 0, y + h / 2, 0, x, z, yaw, wd);
  // Frame battens on four vertical corners and top/bottom edges.
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    localBox(B, 0.075, h + 0.015, 0.075, sx * (w / 2 - 0.025), y + h / 2, sz * (d / 2 - 0.025), x, z, yaw, bt);
  }
  for (const yy of [0.035, h - 0.035]) {
    localBox(B, w + 0.025, 0.06, 0.032, 0, y + yy, d / 2 + 0.012, x, z, yaw, bt);
    localBox(B, w + 0.025, 0.06, 0.032, 0, y + yy, -d / 2 - 0.012, x, z, yaw, bt);
    localBox(B, 0.032, 0.06, d + 0.025, w / 2 + 0.012, y + yy, 0, x, z, yaw, bt);
    localBox(B, 0.032, 0.06, d + 0.025, -w / 2 - 0.012, y + yy, 0, x, z, yaw, bt);
  }
  // Diagonal brace on the front and back faces.
  for (const sz of [-1, 1]) {
    const g = new THREE.BoxGeometry(Math.hypot(w - 0.18, h - 0.18), 0.065, 0.028);
    g.rotateZ(sz > 0 ? 0.68 : -0.68);
    const lx = 0, lz = sz * (d / 2 + 0.016);
    g.rotateY(yaw);
    g.translate(x + lx * c + lz * s, y + h / 2, z - lx * s + lz * c);
    // rotateZ happened before rotateY, which is what we want for a leaning brace.
    B.push(setGeoColor(g, bt));
  }
  if (straps) {
    // Dark metal straps around the crate.
    for (const off of [-w * 0.27, w * 0.27]) {
      localBox(M, 0.05, h + 0.03, d + 0.045, off, y + h / 2, 0, x, z, yaw, C2.steelDark);
    }
    localBox(B, w + 0.014, 0.02, d + 0.014, 0, y + h - 0.016, 0, x, z, yaw, C2.woodDark);
  }
}

export function addCardboard2(buckets, x, y, z, w, h, d, yaw = 0, tint = 1) {
  const B = buckets.detail;
  const col = C2.card.map((v) => v * tint);
  localBox(B, w, h, d, 0, y + h / 2, 0, x, z, yaw, col);
  localBox(B, w + 0.012, 0.02, d * 0.24, 0, y + h + 0.006, 0, x, z, yaw, [0.5, 0.44, 0.3]);
  localBox(B, w * 0.24, 0.014, d + 0.012, 0, y + h + 0.012, 0, x, z, yaw, [0.48, 0.42, 0.28]);
  localBox(B, w + 0.006, 0.05, d + 0.006, 0, y + 0.03, 0, x, z, yaw, col.map((v) => v * 0.82));
}

export function addPallet2(buckets, x, z, yaw = 0, y = 0.02) {
  const B = buckets.detail;
  const wd = C2.woodBatten, dk = C2.woodDark;
  for (let k = -1; k <= 1; k++) {
    localBox(B, 1.02, 0.09, 0.11, 0, y + 0.045, k * 0.36, x, z, yaw, dk);
  }
  for (let k = -2; k <= 2; k++) {
    localBox(B, 0.13, 0.03, 0.92, k * 0.21, y + 0.105, 0, x, z, yaw, wd);
  }
}

// ---- ducts, vents, grates, cables -----------------------------------------

// Rectangular galvanised air duct with flanged seams and louvre grilles.
export function addDuct2(buckets, axis, x, y, z, len, w, h, opts = {}) {
  const { grilles = true, grilleAt = 0 } = opts;
  const M = buckets.metal;
  const g = axis === 'x' ? new THREE.BoxGeometry(len, h, w) : new THREE.BoxGeometry(w, h, len);
  g.translate(x, y, z);
  M.push(setGeoColor(g, C2.duct));
  const n = Math.max(1, Math.round(len / 1.3));
  for (let k = 0; k <= n; k++) {
    const off = -len / 2 + (len * k) / n;
    const px = axis === 'x' ? x + off : x;
    const pz = axis === 'z' ? z + off : z;
    const seam = axis === 'x' ? boxGeo(0.085, h + 0.07, w + 0.07, px, y, pz, C2.steel) : boxGeo(w + 0.07, h + 0.07, 0.085, px, y, pz, C2.steel);
    M.push(seam);
  }
  if (grilles) {
    // Louvre grille facing down.
    const items = Array.isArray(grilleAt) ? grilleAt : [grilleAt];
    for (const off of items) {
      const px = axis === 'x' ? x + off : x;
      const pz = axis === 'z' ? z + off : z;
      const gw = w * 0.62, gl = Math.min(0.7, len * 0.3);
      const frame = axis === 'x' ? boxGeo(gl + 0.08, 0.035, gw + 0.08, px, y - h / 2 - 0.02, pz, C2.steelDark) : boxGeo(gw + 0.08, 0.035, gl + 0.08, px, y - h / 2 - 0.02, pz, C2.steelDark);
      M.push(frame);
      for (let k = -3; k <= 3; k++) {
        const sl = axis === 'x' ? boxGeo(gl, 0.035, 0.035, px, y - h / 2 - 0.045, pz + k * (gw / 8), C2.steel) : boxGeo(0.035, 0.035, gl, px + k * (gw / 8), y - h / 2 - 0.045, pz, C2.steel);
        M.push(sl);
      }
    }
  }
}

// Wall-face louvre grille (vent or extractor).
export function addWallVent2(buckets, kind, k, i, sign, along, y, w, h, opts = {}) {
  const { out = 0.02 } = opts;
  const M = buckets.metal;
  const yaw = faceYaw(kind, sign);
  const nx = kind === 'v' ? sign : 0, nz = kind === 'v' ? 0 : sign;
  const cx = kind === 'v' ? k * CELL + sign * (WALL_T / 2 + out) : along;
  const cz = kind === 'v' ? along : k * CELL + sign * (WALL_T / 2 + out);
  // Frame.
  const fg = new THREE.BoxGeometry(w + 0.12, h + 0.12, 0.05);
  fg.rotateY(yaw);
  fg.translate(cx + nx * 0.025, y, cz + nz * 0.025);
  M.push(setGeoColor(fg, C2.steelDark));
  // Dark recess.
  const rg = new THREE.BoxGeometry(w, h, 0.02);
  rg.rotateY(yaw);
  rg.translate(cx + nx * 0.052, y, cz + nz * 0.052);
  M.push(setGeoColor(rg, C2.black));
  // Slats.
  const slats = Math.max(3, Math.round(h / 0.11));
  for (let s = 0; s < slats; s++) {
    const sy = y - h / 2 + (s + 0.5) * (h / slats);
    const sg = new THREE.BoxGeometry(w - 0.06, 0.035, 0.05);
    sg.rotateX(0.5);
    sg.rotateY(yaw);
    sg.translate(cx + nx * 0.07, sy, cz + nz * 0.07);
    M.push(setGeoColor(sg, C2.steel));
  }
}

// Round pipe collar / flange on a wall (for wall pipe penetrations).
export function addWallCollar2(buckets, kind, k, i, sign, along, y, r, color = C2.steelDark) {
  const nx = kind === 'v' ? sign : 0, nz = kind === 'v' ? 0 : sign;
  const cx = kind === 'v' ? k * CELL + sign * (WALL_T / 2) : along;
  const cz = kind === 'v' ? along : k * CELL + sign * (WALL_T / 2);
  const yaw = faceYaw(kind, sign);
  const g = new THREE.CylinderGeometry(r, r, 0.09, 10);
  g.rotateX(Math.PI / 2);
  g.rotateY(yaw);
  g.translate(cx + nx * 0.03, y, cz + nz * 0.03);
  buckets.metal.push(setGeoColor(g, color));
}

// Square floor drain / steam grate with bars.
export function addFloorGrate2(buckets, x, z, size = 0.62, y = 0.016, hot = false) {
  const M = buckets.metal;
  M.push(boxGeo(size, 0.022, size, x, y, z, hot ? [0.15, 0.11, 0.08] : [0.11, 0.12, 0.12]));
  const n = 5;
  for (let k = 0; k < n; k++) {
    const off = -size / 2 + (k + 0.5) * (size / n);
    M.push(boxGeo(size * 0.9, 0.028, 0.045, x, y + 0.012, z + off, hot ? C2.rust : C2.rustDark));
  }
  M.push(boxGeo(size + 0.1, 0.018, 0.07, x, y + 0.004, z - size / 2 - 0.02, C2.steelDark));
  M.push(boxGeo(size + 0.1, 0.018, 0.07, x, y + 0.004, z + size / 2 + 0.02, C2.steelDark));
}

// Bundle of cables pinned along a ceiling or a wall, with a gentle sag.
export function addCableRun2(buckets, axis, x, y, z, len, seed, opts = {}) {
  const { count = 3, sag = 0.06, colors = [C2.cable, C2.cableOrange, C2.cable] } = opts;
  const M = buckets.metal;
  for (let c = 0; c < count; c++) {
    const off = (c - (count - 1) / 2) * 0.07;
    const col = colors[c % colors.length];
    const r = 0.018 + (c % 2) * 0.006;
    const dy = ((seed + c * 0.37) % 1 - 0.5) * sag;
    if (axis === 'x') {
      const px = x, pz = z + off;
      M.push(rodGeo(px - len / 2, y, pz, px, y - 0.05 + dy, pz, r, col, 5));
      M.push(rodGeo(px, y - 0.05 + dy, pz, px + len / 2, y, pz, r, col, 5));
    } else {
      const px = x + off, pz = z;
      M.push(rodGeo(px, y, pz - len / 2, px, y - 0.05 + dy, pz, r, col, 5));
      M.push(rodGeo(px, y - 0.05 + dy, pz, px, y, pz + len / 2, r, col, 5));
    }
  }
}

// Single dangling cable loop from the ceiling.
export function addHangingCable2(buckets, x, yTop, z, drop, seed = 1) {
  const M = buckets.metal;
  const r = 0.018;
  const dx = ((seed * 7.3) % 1 - 0.5) * 0.34;
  const dz = ((seed * 3.7) % 1 - 0.5) * 0.34;
  M.push(rodGeo(x, yTop, z, x + dx * 0.6, yTop - drop * 0.55, z + dz * 0.6, r, C2.cable, 5));
  M.push(rodGeo(x + dx * 0.6, yTop - drop * 0.55, z + dz * 0.6, x + dx, yTop - drop, z + dz, r, C2.cable, 5));
  M.push(rodGeo(x + dx, yTop - drop, z + dz, x + dx * 0.7, yTop - drop * 0.6, z + dz * 0.7, r, C2.cable, 5));
  // Exposed copper tips.
  M.push(boxGeo(0.045, 0.09, 0.045, x + dx, yTop - drop - 0.03, z + dz, C2.copper));
}

export { UP };
