import * as THREE from 'three';
import { WALL_T, WALL_H } from '../levels/level0.js';
import { C, ownedBy, boxGeo, rodGeo, pipeGeo, decalGeo, setGeoColor } from './l1Kit.js';

// M.E.G. Base Alpha (the Aquila Sector safe house) and the service passage
// toward Level 2, where pipes, gauges and valve wheels keep thickening until
// the concrete gives way to the Abandoned Utility Halls.

function addCot(buckets, x, z) {
  const B = buckets.metal, D = buckets.detail;
  for (const sx of [-0.42, 0.42]) for (const sz of [-0.92, 0.92]) B.push(boxGeo(0.04, 0.5, 0.04, x + sx, 0.25, z + sz, C.steelDark));
  for (const sx of [-0.44, 0.44]) B.push(boxGeo(0.04, 0.055, 1.95, x + sx, 0.51, z, C.steelDark));
  B.push(boxGeo(0.9, 0.52, 0.04, x, 0.76, z - 0.98, C.steelDark));
  B.push(boxGeo(0.9, 0.36, 0.04, x, 0.68, z + 0.98, C.steelDark));
  D.push(boxGeo(0.86, 0.12, 1.9, x, 0.6, z, C.mattress));
  D.push(boxGeo(0.58, 0.09, 0.32, x, 0.705, z - 0.68, C.pillow));
  D.push(boxGeo(0.9, 0.05, 1.16, x, 0.685, z + 0.36, C.blanket));
  D.push(boxGeo(0.93, 0.085, 0.34, x, 0.675, z - 0.28, C.cloth));
}

function addTable(buckets, x, z, w, d) {
  buckets.detail.push(boxGeo(w, 0.05, d, x, 0.765, z, C.wood));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    buckets.metal.push(boxGeo(0.05, 0.74, 0.05, x + sx * (w / 2 - 0.07), 0.37, z + sz * (d / 2 - 0.07), C.steelDark));
  }
  buckets.metal.push(boxGeo(w - 0.14, 0.04, 0.04, x, 0.22, z - d / 2 + 0.07, C.steelDark));
  buckets.metal.push(boxGeo(w - 0.14, 0.04, 0.04, x, 0.22, z + d / 2 - 0.07, C.steelDark));
}

export function buildBaseAlpha1(buckets, world, cx, cz) {
  const D = buckets.detail, M = buckets.metal;

  // Banner on the north wall.
  if (ownedBy(52.0, -7.9, cx, cz)) {
    const zf = -8 + WALL_T / 2 + 0.035;
    const g = new THREE.PlaneGeometry(3.2, 2.0);
    g.translate(52.0, 2.0, zf);
    buckets.flag.push(g);
    M.push(rodGeo(50.26, 0.86, zf + 0.02, 50.26, 2.99, zf + 0.02, 0.03, C.steelDark, 6));
    M.push(rodGeo(53.74, 0.86, zf + 0.02, 53.74, 2.99, zf + 0.02, 0.03, C.steelDark, 6));
    M.push(rodGeo(50.2, 2.975, zf + 0.02, 53.8, 2.975, zf + 0.02, 0.028, C.steelDark, 6));
    M.push(rodGeo(50.2, 1.0, zf + 0.02, 53.8, 1.0, zf + 0.02, 0.022, C.steelDark, 6));
    for (const sx of [-1.25, -0.45, 0.45, 1.25]) M.push(boxGeo(0.05, 0.08, 0.12, 52.0 + sx, 2.975, zf + 0.06, C.steel));
  }

  // Five cots along the east wall.
  for (const z of [-6.0, -3.0, 0.0, 3.0, 6.0]) {
    if (ownedBy(54.7, z, cx, cz)) addCot(buckets, 54.7, z);
  }

  // Supply table A (north-west) with the lantern, bottle and radio.
  if (ownedBy(49.35, -5.45, cx, cz)) {
    addTable(buckets, 49.35, -5.45, 0.9, 1.9);
    M.push(boxGeo(0.3, 0.17, 0.17, 49.15, 0.875, -4.85, [0.24, 0.26, 0.25], 0.15));
    D.push(boxGeo(0.2, 0.07, 0.02, 49.15, 0.89, -4.75, C.steelLight, 0.15));
    M.push(rodGeo(49.2, 0.96, -4.9, 49.55, 1.3, -4.95, 0.008, C.steelLight, 5));
    for (const [oz, col] of [[-0.12, [0.5, 0.5, 0.45]], [0.05, [0.42, 0.3, 0.16]], [0.26, [0.48, 0.48, 0.46]]]) {
      const g = new THREE.CylinderGeometry(0.042, 0.042, 0.11, 8);
      g.translate(49.62, 0.845, -6.15 + oz);
      const n = g.attributes.position.count;
      const arr = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) { arr[i * 3] = col[0]; arr[i * 3 + 1] = col[1]; arr[i * 3 + 2] = col[2]; }
      g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
      D.push(g);
    }
    D.push(boxGeo(0.26, 0.02, 0.34, 49.45, 0.8, -5.1, C.paper, 0.3));
  }

  // Supply table B (south-west).
  if (ownedBy(49.35, 6.0, cx, cz)) {
    addTable(buckets, 49.35, 6.0, 0.9, 1.6);
    D.push(boxGeo(0.3, 0.22, 0.4, 49.5, 0.9, 5.55, [0.36, 0.3, 0.2], 0.1));
    D.push(boxGeo(0.24, 0.05, 0.32, 49.4, 0.815, 6.3, [0.3, 0.2, 0.16], -0.2));
    D.push(boxGeo(0.22, 0.04, 0.3, 49.42, 0.86, 6.31, [0.22, 0.3, 0.36], -0.1));
    const g = new THREE.CylinderGeometry(0.045, 0.045, 0.2, 8);
    g.translate(49.62, 0.89, 6.0);
    buckets.bulb.push(setGeoColor(g, [1, 1, 1]));
  }

  // Shelf above the cots with a few boxes.
  for (const z of [-4.4, 1.4]) {
    if (ownedBy(55.7, z, cx, cz)) {
      M.push(boxGeo(0.26, 0.035, 1.3, 55.72, 1.62, z, C.woodDark));
      for (const sz of [-0.5, 0.5]) M.push(boxGeo(0.22, 0.035, 0.035, 55.7, 1.48, z + sz, C.steelDark));
      D.push(boxGeo(0.18, 0.2, 0.3, 55.72, 1.74, z - 0.3, [0.4, 0.34, 0.22]));
      D.push(boxGeo(0.16, 0.16, 0.24, 55.72, 1.72, z + 0.25, [0.26, 0.32, 0.3]));
      if (z < 0) buckets.metal.push(boxGeo(0.1, 0.14, 0.3, 55.72, 1.71, z + 0.02, [0.34, 0.4, 0.34]));
    }
  }

  // Floor markings at the door: a yellow welcome line and an M.E.G. stencil.
  if (ownedBy(49.3, 2.0, cx, cz)) {
    M.push(boxGeo(0.9, 0.014, 0.1, 49.3, 0.012, 2.0, C.yellow));
    M.push(boxGeo(0.1, 0.014, 1.5, 49.72, 0.012, 2.0, C.yellow));
    buckets.decals.push(decalGeo(3, 0.95, 0.95, 50.9, 0.016, 2.0, 0, [0.95, 0.9, 0.55], { floor: true }));
  }
  // A few water cans / a lantern crate by the wall between the tables.
  if (ownedBy(49.2, -1.2, cx, cz)) {
    D.push(boxGeo(0.5, 0.36, 0.72, 49.2, 0.18, -1.2, C.wood, 0.04));
    D.push(boxGeo(0.46, 0.03, 0.68, 49.2, 0.37, -1.2, C.woodBatten, 0.04));
  }
  void WALL_H;
}

// ---- Level 2 service passage (exit2 cells at x 44..48, z 32..40) ----------

function addGauge(buckets, x, y, z, faceSign, r, angle) {
  const M = buckets.metal, D = buckets.detail;
  const bx = x + faceSign * 0.04;
  const body = new THREE.CylinderGeometry(r * 1.12, r * 1.12, 0.08, 14);
  body.rotateZ(Math.PI / 2);
  body.translate(bx, y, z);
  buckets.metal.push(setGeoColor(body, C.steel));
  const bezel = new THREE.TorusGeometry(r, 0.02, 6, 16);
  bezel.rotateY(Math.PI / 2);
  bezel.translate(x + faceSign * 0.085, y, z);
  M.push(setGeoColor(bezel, C.steelLight));
  const face = new THREE.CircleGeometry(r * 0.9, 16);
  face.rotateY(faceSign > 0 ? Math.PI / 2 : -Math.PI / 2);
  face.translate(x + faceSign * 0.083, y, z);
  const n = face.attributes.position.count;
  const arr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { arr[i * 3] = C.gaugeFace[0]; arr[i * 3 + 1] = C.gaugeFace[1]; arr[i * 3 + 2] = C.gaugeFace[2]; }
  face.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  D.push(face);
  // Needle and hub.
  const needle = new THREE.BoxGeometry(0.016, r * 1.12, 0.026);
  needle.translate(0, r * 0.38, 0);
  needle.rotateX(angle);
  needle.translate(x + faceSign * 0.094, y, z);
  const nn = needle.attributes.position.count;
  const na = new Float32Array(nn * 3);
  for (let i = 0; i < nn; i++) { na[i * 3] = C.redPaint[0]; na[i * 3 + 1] = C.redPaint[1]; na[i * 3 + 2] = C.redPaint[2]; }
  needle.setAttribute('color', new THREE.BufferAttribute(na, 3));
  D.push(needle);
  M.push(rodGeo(x + faceSign * 0.075, y, z, x + faceSign * 0.1, y, z, 0.026, C.steelDark, 6));
}

function addValve(buckets, x, y, z, faceSign, r) {
  const M = buckets.metal;
  const red = [0.42, 0.12, 0.085];
  const wheel = new THREE.TorusGeometry(r, 0.03, 6, 16);
  wheel.rotateY(Math.PI / 2);
  wheel.translate(x + faceSign * 0.1, y, z);
  M.push(setGeoColor(wheel, red));
  for (const [w, h, d] of [[0.028, r * 2, 0.034], [0.028, 0.034, r * 2]]) {
    const g = new THREE.BoxGeometry(w, h, d);
    g.translate(x + faceSign * 0.1, y, z);
    M.push(setGeoColor(g, red));
  }
  const hub = new THREE.CylinderGeometry(0.045, 0.045, 0.09, 10);
  hub.rotateZ(Math.PI / 2);
  hub.translate(x + faceSign * 0.065, y, z);
  M.push(setGeoColor(hub, C.steelDark));
  M.push(rodGeo(x, y, z, x + faceSign * 0.07, y, z, 0.035, C.steelDark, 6));
}

export function buildExit2(buckets, world, cx, cz) {
  const { layout } = world;
  if (!ownedBy(46, 35, cx, cz) && layout.cellType(11, 8) !== 'exit2') return;
  if (cx !== 2 || cz !== 2) return;
  const M = buckets.metal, D = buckets.detail;
  const xw = 44 + WALL_T / 2 + 0.01; // west wall face (+X)
  const xe = 48 - WALL_T / 2 - 0.01; // east wall face (-X)
  // Gauges along the west wall.
  const gauges = [
    [33.1, 1.42, 0.14, 0.5], [34.6, 1.72, 0.1, -0.8], [36.2, 1.38, 0.16, 1.9],
    [37.5, 1.74, 0.11, -1.2], [38.8, 1.44, 0.13, 0.2], [35.4, 1.25, 0.085, 2.4],
  ];
  for (const [z, y, r, ang] of gauges) addGauge(buckets, xw, y, z, 1, r, ang);
  // Gauge cluster box on the west wall.
  M.push(boxGeo(0.09, 0.62, 0.5, xw + 0.035, 1.5, 36.95, [0.24, 0.27, 0.27]));
  // Valve wheels on the east wall.
  for (const [z, y, r] of [[33.6, 1.55, 0.22], [36.0, 1.25, 0.17], [38.4, 1.62, 0.25]]) {
    addValve(buckets, xe, y, z, -1, r);
    // The pipe the valve sits on.
    M.push(pipeGeo('z', xe - 0.12, y, z + 0.01, 0.9, 0.075, C.pipeTeal, 8));
  }
  // Vertical riser pipes on both walls.
  for (const [x, z, r, col] of [
    [xw + 0.08, 33.9, 0.06, C.pipeTeal], [xw + 0.08, 35.9, 0.045, C.pipeRust], [xw + 0.08, 38.0, 0.07, C.pipe],
    [xe - 0.08, 34.6, 0.05, C.pipe], [xe - 0.08, 37.1, 0.065, C.pipeTeal], [xe - 0.08, 39.4, 0.04, C.pipeRust],
  ]) {
    M.push(rodGeo(x, 0, z, x, WALL_H - 0.16, z, r, col, 8));
    // Flange collars.
    for (const y of [0.5, 1.9]) {
      const g = new THREE.CylinderGeometry(r * 1.6, r * 1.6, 0.05, 10);
      g.translate(x, y, z);
      M.push(setGeoColor(g, C.steel));
    }
  }
  // Horizontal wall pipes growing denser toward the threshold.
  for (const [x, y, z0, len, r, col] of [
    [xw + 0.05, 2.12, 36.0, 8.0, 0.045, C.pipeTeal], [xw + 0.05, 2.36, 36.0, 8.0, 0.06, C.pipe],
    [xe - 0.05, 2.2, 36.0, 8.0, 0.05, C.pipeRust], [xe - 0.05, 1.92, 36.2, 7.6, 0.035, C.pipeTeal],
  ]) M.push(pipeGeo('z', x, y, z0, len, r, col, 8));
  // Valve handwheel lying in the ceiling pipes near the threshold.
  const topWheel = new THREE.TorusGeometry(0.2, 0.028, 6, 16);
  topWheel.rotateX(Math.PI / 2);
  topWheel.translate(46.5, WALL_H - 0.55, 39.05);
  M.push(setGeoColor(topWheel, [0.42, 0.12, 0.085]));
  M.push(rodGeo(46.5, WALL_H - 0.2, 39.05, 46.5, WALL_H - 0.55, 39.05, 0.03, C.steelDark, 6));
  // Floor drain grate and hazard marks before the threshold.
  M.push(boxGeo(0.62, 0.016, 0.62, 46.0, 0.014, 38.9, [0.15, 0.16, 0.16]));
  for (let k = -2; k <= 2; k++) M.push(boxGeo(0.56, 0.022, 0.045, 46.0, 0.02, 38.9 + k * 0.11, C.rust));
  buckets.decals.push(decalGeo(4, 2.0, 0.36, 46.0, 0.018, 39.45, 0, [1, 1, 1], { floor: true }));
  buckets.decals.push(decalGeo(5, 0.85, 0.48, 46.0, 0.018, 37.4, Math.PI / 2, [0.78, 0.9, 0.9], { floor: true }));
  buckets.decals.push(decalGeo(4, 1.6, 0.3, 46.0, 2.55, 35.9, 0, [1, 1, 1]));
  void D;
}
