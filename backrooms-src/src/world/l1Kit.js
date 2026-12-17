import * as THREE from 'three';
import { CELL, CHUNK, WALL_H, WALL_T } from '../levels/level0.js';
import { hash2 } from '../core/utils.js';

// Shared palette, geometry helpers and small procedural parts for Level 1.
// Every colour is linear RGB multiplied into vertex colours (or used directly
// by the vertex-coloured detail / metal materials).

export const C = {
  core: [0.34, 0.355, 0.35],
  plinth: [0.27, 0.29, 0.285],
  steel: [0.4, 0.43, 0.44],
  steelDark: [0.19, 0.215, 0.225],
  steelLight: [0.58, 0.61, 0.61],
  pipe: [0.33, 0.37, 0.38],
  pipeRust: [0.38, 0.24, 0.14],
  pipeGreen: [0.24, 0.36, 0.31],
  pipeTeal: [0.2, 0.38, 0.4],
  rust: [0.42, 0.23, 0.12],
  rebar: [0.37, 0.2, 0.11],
  door: [0.15, 0.235, 0.205],
  doorBar: [0.6, 0.62, 0.6],
  yellow: [0.7, 0.55, 0.11],
  black: [0.055, 0.06, 0.06],
  white: [0.78, 0.79, 0.76],
  wood: [0.46, 0.33, 0.18],
  woodDark: [0.31, 0.215, 0.115],
  woodBatten: [0.38, 0.27, 0.14],
  concrete: [0.47, 0.49, 0.48],
  concreteDark: [0.3, 0.32, 0.315],
  mattress: [0.73, 0.74, 0.68],
  pillow: [0.82, 0.82, 0.77],
  blanket: [0.29, 0.33, 0.24],
  sheet: [0.62, 0.68, 0.68],
  rubber: [0.16, 0.23, 0.185],
  chair: [0.115, 0.14, 0.12],
  beige: [0.55, 0.53, 0.43],
  screen: [0.1, 0.25, 0.17],
  paper: [0.78, 0.76, 0.67],
  redPaint: [0.5, 0.14, 0.1],
  bluePaint: [0.13, 0.24, 0.46],
  yellowPaint: [0.62, 0.48, 0.1],
  cloth: [0.6, 0.64, 0.6],
  olive: [0.33, 0.36, 0.24],
  amber: [0.9, 0.62, 0.34],
  gaugeFace: [0.76, 0.77, 0.7],
  tealPipe: [0.22, 0.42, 0.43],
};

export const TINTS1 = {
  hall: [0.95, 0.97, 0.965],
  corridor: [0.76, 0.8, 0.79],
  base: [1.0, 0.965, 0.9],
  office: [0.95, 0.95, 0.88],
  rubber: [0.76, 0.85, 0.79],
  brick: [0.95, 0.93, 0.9],
  infirmary: [1.0, 1.02, 1.0],
  art: [0.93, 0.93, 0.93],
  exit2: [0.74, 0.86, 0.88],
  void: [0.85, 0.85, 0.85],
};

export const FLOOR_TINTS1 = {
  hall: [0.93, 0.955, 0.955],
  corridor: [0.7, 0.76, 0.75],
  base: [0.96, 0.93, 0.87],
  office: [0.86, 0.86, 0.8],
  rubber: [0.66, 0.77, 0.69],
  brick: [0.86, 0.82, 0.78],
  infirmary: [0.95, 0.97, 0.95],
  art: [0.86, 0.86, 0.86],
  exit2: [0.68, 0.8, 0.82],
  void: [0.7, 0.7, 0.7],
};

export function makeBuckets1() {
  return {
    floor: [], ceil: [], wall: [], brick: [], detail: [], metal: [],
    decals: [], puddles: [], mist: [], exitSign: [], flag: [], bulb: [],
  };
}

export function chunkOf(x, z) {
  return { cx: Math.floor(x / CHUNK), cz: Math.floor(z / CHUNK) };
}

export function ownedBy(x, z, cx, cz) {
  return Math.floor(x / CHUNK) === cx && Math.floor(z / CHUNK) === cz;
}

export function setGeoColor(geo, rgb) {
  const n = geo.attributes.position.count;
  const arr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    arr[i * 3] = rgb[0];
    arr[i * 3 + 1] = rgb[1];
    arr[i * 3 + 2] = rgb[2];
  }
  geo.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  return geo;
}

// Box with optional yaw, translated to (x, y, z) where y is the box centre.
export function boxGeo(w, h, d, x, y, z, color, yaw = 0) {
  const g = new THREE.BoxGeometry(w, h, d);
  if (yaw) g.rotateY(yaw);
  g.translate(x, y, z);
  return setGeoColor(g, color);
}

// Box whose position is given in a local frame (yaw around the origin).
export function localBox(bucket, w, h, d, lx, ly, lz, x, z, yaw, color) {
  const g = new THREE.BoxGeometry(w, h, d);
  if (yaw) {
    const c = Math.cos(yaw), s = Math.sin(yaw);
    const wx = lx * c + lz * s;
    const wz = -lx * s + lz * c;
    g.rotateY(yaw);
    g.translate(x + wx, ly, z + wz);
  } else {
    g.translate(x + lx, ly, z + lz);
  }
  bucket.push(setGeoColor(g, color));
}

// Cylinder between two points.
export function rodGeo(ax, ay, az, bx, by, bz, r, color, seg = 7, r2 = r) {
  const dx = bx - ax, dy = by - ay, dz = bz - az;
  const len = Math.hypot(dx, dy, dz) || 0.001;
  const g = new THREE.CylinderGeometry(r2, r, len, seg, 1);
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(dx / len, dy / len, dz / len));
  g.applyQuaternion(q);
  g.translate((ax + bx) / 2, (ay + by) / 2, (az + bz) / 2);
  return setGeoColor(g, color);
}

// Pipe along X or Z at height y.
export function pipeGeo(axis, x, y, z, len, r, color, seg = 8) {
  const g = new THREE.CylinderGeometry(r, r, len, seg, 1);
  if (axis === 'x') g.rotateZ(Math.PI / 2);
  else if (axis === 'z') g.rotateX(Math.PI / 2);
  g.translate(x, y, z);
  return setGeoColor(g, color);
}

export function sphereGeo(r, x, y, z, color, seg = 8) {
  const g = new THREE.SphereGeometry(r, seg, Math.max(4, seg - 2));
  g.translate(x, y, z);
  return setGeoColor(g, color);
}

export function planeGeo(w, h, x, y, z, yaw, color, pitch = 0) {
  const g = new THREE.PlaneGeometry(w, h);
  if (pitch) g.rotateX(pitch);
  if (yaw) g.rotateY(yaw);
  g.translate(x, y, z);
  return setGeoColor(g, color);
}

// Decal quad (stencils, stains, paintings) from the 4x4 signs atlas.
export function decalGeo(idx, w, h, x, y, z, yaw, color = [1, 1, 1], opts = {}) {
  const { floor = false, tilt = 0, pad = 0.004 } = opts;
  const g = new THREE.PlaneGeometry(w, h);
  const col = idx % 4, row = Math.floor(idx / 4);
  const u0 = col / 4 + pad, u1 = (col + 1) / 4 - pad;
  const v0 = 1 - (row + 1) / 4 + pad, v1 = 1 - row / 4 - pad;
  const uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, u0 + uv.getX(i) * (u1 - u0), v0 + uv.getY(i) * (v1 - v0));
  if (floor) g.rotateX(-Math.PI / 2);
  if (tilt) g.rotateX(tilt);
  if (yaw) g.rotateY(yaw);
  g.translate(x, y, z);
  return setGeoColor(g, color);
}

// ---- walls ---------------------------------------------------------------

export function faceFrame(kind, sign) {
  const yaw = kind === 'v' ? (sign > 0 ? Math.PI / 2 : -Math.PI / 2) : (sign > 0 ? 0 : Math.PI);
  return { yaw };
}

export function facePoint(kind, k, i, sign, along, y, out = 0.006) {
  if (kind === 'v') return { x: k * CELL + sign * (WALL_T / 2 + out), y, z: along };
  return { x: along, y, z: k * CELL + sign * (WALL_T / 2 + out) };
}

export function wallFaceGeo(kind, k, i, sign, s0, s1, y0, y1, tint, uOff, seed = 1, mul = 1) {
  const L = s1 - s0, H = y1 - y0;
  if (L <= 0.012 || H <= 0.012) return null;
  const g = new THREE.PlaneGeometry(L, H, Math.max(1, Math.round(L * 2)), 2);
  const pos = g.attributes.position;
  const uv = g.attributes.uv;
  for (let p = 0; p < pos.count; p++) {
    uv.setXY(p, uOff + (pos.getX(p) + L / 2) / 2.0, (pos.getY(p) + H / 2 + y0) / 2.0);
  }
  const variation = (0.93 + 0.09 * hash2(k * 5 + (sign > 0 ? 31 : 17), i * 3 + 1, seed)) * mul;
  const colors = new Float32Array(pos.count * 3);
  for (let p = 0; p < pos.count; p++) {
    const lx = pos.getX(p) + L / 2;
    const worldY = pos.getY(p) + H / 2 + y0;
    const nx = lx / L;
    const ny = Math.max(0, Math.min(1, worldY / WALL_H));
    let ao = 1 - 0.15 * Math.pow(1 - ny, 2.4) - 0.13 * Math.pow(ny, 6);
    ao *= 1 - 0.08 * (Math.pow(1 - nx, 5) + Math.pow(nx, 5));
    const m = ao * variation;
    colors[p * 3] = tint[0] * m;
    colors[p * 3 + 1] = tint[1] * m;
    colors[p * 3 + 2] = tint[2] * m;
  }
  g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  g.rotateY(faceFrame(kind, sign).yaw);
  if (kind === 'v') g.translate(k * CELL + sign * (WALL_T / 2 + 0.004), (y0 + y1) / 2, (s0 + s1) / 2);
  else g.translate((s0 + s1) / 2, (y0 + y1) / 2, k * CELL + sign * (WALL_T / 2 + 0.004));
  return g;
}

export function edgeBoxGeo(kind, k, alongCenter, length, lateral, yCenter, height, thick, color) {
  const g = kind === 'v'
    ? new THREE.BoxGeometry(thick, height, length)
    : new THREE.BoxGeometry(length, height, thick);
  if (kind === 'v') g.translate(k * CELL + lateral, yCenter, alongCenter);
  else g.translate(alongCenter, yCenter, k * CELL + lateral);
  return setGeoColor(g, color);
}

// ---- floor, puddles, mist, crates, chairs --------------------------------

export function puddleGeo(x, z, rx, rz, rot, seed) {
  const g = new THREE.CircleGeometry(1, 14);
  const pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const a = Math.atan2(pos.getY(i), pos.getX(i));
    const k = 1 + 0.2 * Math.sin(a * 3 + seed * 19) + 0.12 * Math.sin(a * 5 + seed * 41);
    pos.setXY(i, pos.getX(i) * k, pos.getY(i) * k);
  }
  g.scale(rx, rz, 1);
  g.rotateX(-Math.PI / 2);
  g.rotateY(rot);
  g.translate(x, 0.012, z);
  return g;
}

export function mistGeo(x, z, w, h, yaw) {
  const g = new THREE.PlaneGeometry(w, h);
  g.translate(0, h * 0.46, 0);
  g.rotateY(yaw);
  g.translate(x, 0, z);
  return g;
}

// Wooden crate in the vertex-coloured detail bucket (decor stacks).
export function addCrate(buckets, x, y, z, w, h, d, tint = 1) {
  const B = buckets.detail;
  const wd = C.wood.map((v) => v * tint);
  const bt = C.woodBatten.map((v) => v * tint);
  const dk = C.woodDark.map((v) => v * tint);
  B.push(boxGeo(w, h, d, x, y + h / 2, z, wd));
  const t = 0.055;
  const lat = Math.min(0.065, w * 0.09);
  // Corner battens and edge frames on all four sides.
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    B.push(boxGeo(0.07, h + 0.01, 0.07, x + sx * (w / 2 - 0.02), y + h / 2, z + sz * (d / 2 - 0.02), bt));
  }
  for (const sy of [0, 1]) {
    const yy = y + (sy ? h - t / 2 : t / 2);
    B.push(boxGeo(w + 0.02, t, 0.03, x, yy, z + d / 2 + 0.012, bt));
    B.push(boxGeo(w + 0.02, t, 0.03, x, yy, z - d / 2 - 0.012, bt));
    B.push(boxGeo(0.03, t, d + 0.02, x + w / 2 + 0.012, yy, z, bt));
    B.push(boxGeo(0.03, t, d + 0.02, x - w / 2 - 0.012, yy, z, bt));
  }
  // Diagonal brace on the two long faces.
  for (const sz of [-1, 1]) {
    const len = Math.hypot(w - 0.16, h - 0.16);
    const g = new THREE.BoxGeometry(len, 0.06, 0.026);
    g.rotateZ(sz > 0 ? 0.66 : -0.66);
    g.translate(x, y + h / 2, z + sz * (d / 2 + 0.014));
    B.push(setGeoColor(g, bt));
  }
  // Dark gap between lid and base.
  B.push(boxGeo(w + 0.012, 0.02, d + 0.012, x, y + h - 0.012, z, dk));
  void lat;
}

export function addChair(buckets, x, z, yaw, color = C.chair, y = 0) {
  const B = buckets.metal;
  localBox(B, 0.44, 0.05, 0.44, 0, y + 0.46, 0, x, z, yaw, color);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    localBox(B, 0.035, 0.46, 0.035, sx * 0.19, y + 0.23, sz * 0.19, x, z, yaw, color);
  }
  localBox(B, 0.42, 0.46, 0.045, 0, y + 0.72, -0.2, x, z, yaw, color);
  localBox(B, 0.035, 0.26, 0.035, -0.18, y + 0.59, -0.2, x, z, yaw, color);
  localBox(B, 0.035, 0.26, 0.035, 0.18, y + 0.59, -0.2, x, z, yaw, color);
}

// Strip light panel quad for the Level 1 shader (same attributes as Level 0).
export function buildPanel1(panels, f, halfLong = 0.94, halfShort = 0.085) {
  const hx = f.rot === 0 ? halfLong : halfShort;
  const hz = f.rot === 0 ? halfShort : halfLong;
  const y = f.y;
  const x0 = f.x - hx, x1 = f.x + hx, z0 = f.z - hz, z1 = f.z + hz;
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute([x0, y, z0, x1, y, z0, x1, y, z1, x0, y, z1], 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1], 2));
  g.setAttribute('aSeed', new THREE.Float32BufferAttribute([f.seed, f.seed, f.seed, f.seed], 1));
  g.setAttribute('aMode', new THREE.Float32BufferAttribute([f.mode, f.mode, f.mode, f.mode], 1));
  g.setAttribute('aRot', new THREE.Float32BufferAttribute([f.rot, f.rot, f.rot, f.rot], 1));
  g.setIndex([0, 1, 2, 0, 2, 3]);
  panels.push(g);
}

export { CELL, CHUNK, WALL_H, WALL_T };
