import * as THREE from 'three';
import { CELL, CHUNK, CHUNK_CELLS, WALL_H, WALL_T, adjacentCells } from '../levels/level0.js';
import { hash2 } from '../core/utils.js';
import { L2_H } from '../levels/level2.js';

// Level 2's own palette, geometry helpers and small parts. Nothing here is
// shared with Level 1: Level 2 is built from its own kit, its own textures and
// its own chunk builder (chunkBuilder2.js).

export const L2 = L2_H;
export const L2_T = WALL_T;

export const C2 = {
  core: [0.17, 0.17, 0.165],
  plinth: [0.12, 0.12, 0.115],
  steel: [0.34, 0.36, 0.38],
  steelDark: [0.12, 0.13, 0.14],
  steelLight: [0.5, 0.52, 0.53],
  iron: [0.2, 0.205, 0.21],
  pipeRust: [0.4, 0.22, 0.1],
  pipeTeal: [0.12, 0.34, 0.34],
  pipeYellow: [0.6, 0.46, 0.1],
  pipeGreen: [0.18, 0.32, 0.19],
  pipeRed: [0.44, 0.13, 0.09],
  pipeCopper: [0.44, 0.26, 0.13],
  pipeDark: [0.15, 0.16, 0.17],
  lagging: [0.55, 0.51, 0.42],
  laggingBand: [0.3, 0.27, 0.22],
  rust: [0.42, 0.22, 0.1],
  rustDark: [0.24, 0.13, 0.075],
  concrete: [0.33, 0.32, 0.3],
  concreteDark: [0.18, 0.18, 0.175],
  wood: [0.4, 0.29, 0.16],
  woodDark: [0.23, 0.16, 0.085],
  woodBatten: [0.32, 0.23, 0.12],
  card: [0.42, 0.33, 0.2],
  paper: [0.72, 0.7, 0.62],
  glass: [0.6, 0.74, 0.8],
  hazard: [0.72, 0.56, 0.1],
  cream: [0.6, 0.56, 0.46],
  doorGrey: [0.36, 0.38, 0.38],
  doorCream: [0.58, 0.55, 0.45],
  doorRed: [0.46, 0.11, 0.08],
  green: [0.16, 0.28, 0.2],
  redPaint: [0.5, 0.12, 0.08],
  black: [0.045, 0.045, 0.05],
  brass: [0.55, 0.4, 0.14],
  copper: [0.5, 0.3, 0.14],
  gauge: [0.74, 0.73, 0.62],
  white: [0.7, 0.7, 0.66],
  cloth: [0.38, 0.34, 0.26],
  blanket: [0.29, 0.29, 0.23],
  mattress: [0.56, 0.54, 0.46],
  pillow: [0.68, 0.66, 0.58],
  barrelBlue: [0.11, 0.21, 0.31],
  barrelRed: [0.36, 0.12, 0.09],
  barrelOlive: [0.25, 0.27, 0.17],
  locoRed: [0.34, 0.12, 0.09],
  locoYellow: [0.55, 0.42, 0.12],
  cable: [0.07, 0.07, 0.08],
  cableOrange: [0.45, 0.22, 0.08],
  duct: [0.3, 0.32, 0.33],
  ductDark: [0.16, 0.17, 0.18],
  lampWarm: [1.0, 0.72, 0.38],
  lampCold: [0.82, 0.92, 0.9],
  lampCool: [0.62, 0.8, 0.98],
  lampViolet: [0.62, 0.42, 1.0],
  lampRed: [1.0, 0.36, 0.18],
  screen: [0.15, 0.34, 0.32],
  screenGlow: [0.3, 0.62, 0.58],
  ledGreen: [0.25, 0.8, 0.4],
  ledAmber: [0.9, 0.55, 0.15],
  tarp: [0.24, 0.3, 0.24],
  chalk: [0.76, 0.74, 0.67],
};

// Per-zone multipliers for the wall / brick / floor / ceiling textures.
export const T2 = {
  arrival: [0.82, 0.86, 0.86],
  tunnel: [0.76, 0.8, 0.78],
  junction: [0.82, 0.84, 0.8],
  brick: [0.9, 0.86, 0.8],
  hot: [0.98, 0.7, 0.5],
  pump: [0.94, 0.72, 0.54],
  cool: [0.64, 0.8, 0.9],
  brownout: [0.42, 0.4, 0.58],
  storage: [0.88, 0.84, 0.76],
  control: [0.72, 0.84, 0.88],
  camp: [0.98, 0.86, 0.66],
  tram: [0.72, 0.66, 0.6],
  exit3: [0.98, 0.64, 0.48],
  void: [0.5, 0.5, 0.5],
};

export const F2 = {
  arrival: [0.8, 0.84, 0.84],
  tunnel: [0.72, 0.75, 0.74],
  junction: [0.78, 0.8, 0.78],
  brick: [0.82, 0.76, 0.68],
  hot: [0.96, 0.68, 0.5],
  pump: [0.9, 0.7, 0.54],
  cool: [0.62, 0.78, 0.9],
  brownout: [0.36, 0.36, 0.56],
  storage: [0.86, 0.8, 0.7],
  control: [0.68, 0.8, 0.86],
  camp: [0.96, 0.82, 0.64],
  tram: [0.68, 0.62, 0.56],
  exit3: [0.98, 0.62, 0.46],
  void: [0.4, 0.4, 0.4],
};

export const G2 = {
  arrival: [0.86, 0.9, 0.9],
  tunnel: [0.82, 0.85, 0.84],
  junction: [0.84, 0.86, 0.84],
  brick: [0.86, 0.84, 0.8],
  hot: [0.95, 0.78, 0.62],
  pump: [0.93, 0.78, 0.64],
  cool: [0.74, 0.86, 0.94],
  brownout: [0.5, 0.48, 0.64],
  storage: [0.9, 0.86, 0.78],
  control: [0.78, 0.88, 0.9],
  camp: [0.96, 0.88, 0.74],
  tram: [0.78, 0.72, 0.66],
  exit3: [0.96, 0.7, 0.56],
  void: [0.6, 0.6, 0.6],
};

export function makeBuckets2() {
  return {
    floor: [], ceil: [], wall: [], brick: [], detail: [], metal: [],
    decals: [], puddles: [], steam: [], exitSign: [], glow: [], board: [],
  };
}

export function ownedBy2(x, z, cx, cz) {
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

// Box (y = centre) with optional yaw.
export function boxGeo(w, h, d, x, y, z, color, yaw = 0) {
  const g = new THREE.BoxGeometry(w, h, d);
  if (yaw) g.rotateY(yaw);
  g.translate(x, y, z);
  return setGeoColor(g, color);
}

// Box positioned in a yawed local frame around (x, z).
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

// Cylinder rod between two points.
export function rodGeo(ax, ay, az, bx, by, bz, r, color, seg = 7, r2 = r) {
  const dx = bx - ax, dy = by - ay, dz = bz - az;
  const len = Math.hypot(dx, dy, dz) || 0.001;
  const g = new THREE.CylinderGeometry(r2, r, len, seg, 1);
  const q = new THREE.Quaternion().setFromUnitVectors(
    new THREE.Vector3(0, 1, 0), new THREE.Vector3(dx / len, dy / len, dz / len));
  g.applyQuaternion(q);
  g.translate((ax + bx) / 2, (ay + by) / 2, (az + bz) / 2);
  return setGeoColor(g, color);
}

// Pipe along X, Y or Z at a fixed point.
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

export function torusGeo(r, tube, x, y, z, color, axis = 'y', seg = 8, radial = 14) {
  const g = new THREE.TorusGeometry(r, tube, seg, radial);
  if (axis === 'y') g.rotateX(Math.PI / 2);
  else if (axis === 'x') g.rotateY(Math.PI / 2);
  g.translate(x, y, z);
  return setGeoColor(g, color);
}

export function coneGeo(r, h, x, y, z, color, seg = 10) {
  const g = new THREE.ConeGeometry(r, h, seg, 1);
  g.translate(x, y, z);
  return setGeoColor(g, color);
}

// Decal quad from Level 2's own 4x4 signs atlas.
export function decalGeo(idx, w, h, x, y, z, yaw, color = [1, 1, 1], opts = {}) {
  const { floor = false, pad = 0.004, tilt = 0 } = opts;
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

// ---- wall faces -----------------------------------------------------------

export function faceYaw(kind, sign) {
  return kind === 'v' ? (sign > 0 ? Math.PI / 2 : -Math.PI / 2) : (sign > 0 ? 0 : Math.PI);
}

export function facePoint2(kind, k, i, sign, along, y, out = 0.008) {
  if (kind === 'v') return { x: k * CELL + sign * (WALL_T / 2 + out), y, z: along };
  return { x: along, y, z: k * CELL + sign * (WALL_T / 2 + out) };
}

export function wallFaceGeo2(kind, k, i, sign, s0, s1, y0, y1, tint, uOff, seed, mul = 1) {
  const L = s1 - s0, H = y1 - y0;
  if (L <= 0.012 || H <= 0.012) return null;
  const g = new THREE.PlaneGeometry(L, H, Math.max(1, Math.round(L * 2)), 2);
  const pos = g.attributes.position;
  const uv = g.attributes.uv;
  for (let p = 0; p < pos.count; p++) {
    uv.setXY(p, uOff + (pos.getX(p) + L / 2) / 2.0, (pos.getY(p) + H / 2 + y0) / 2.0);
  }
  const variation = (0.9 + 0.14 * hash2(k * 5 + (sign > 0 ? 31 : 17), i * 3 + 1, seed)) * mul;
  const colors = new Float32Array(pos.count * 3);
  for (let p = 0; p < pos.count; p++) {
    const lx = pos.getX(p) + L / 2;
    const worldY = pos.getY(p) + H / 2 + y0;
    const nx = lx / L;
    const ny = Math.max(0, Math.min(1, worldY / L2_H));
    let ao = 1 - 0.2 * Math.pow(1 - ny, 2.6) - 0.18 * Math.pow(ny, 7);
    ao *= 1 - 0.09 * (Math.pow(1 - nx, 5) + Math.pow(nx, 5));
    const m = ao * variation;
    colors[p * 3] = tint[0] * m;
    colors[p * 3 + 1] = tint[1] * m;
    colors[p * 3 + 2] = tint[2] * m;
  }
  g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  g.rotateY(faceYaw(kind, sign));
  if (kind === 'v') g.translate(k * CELL + sign * (WALL_T / 2 + 0.004), (y0 + y1) / 2, (s0 + s1) / 2);
  else g.translate((s0 + s1) / 2, (y0 + y1) / 2, k * CELL + sign * (WALL_T / 2 + 0.004));
  return g;
}

export function edgeBoxGeo2(kind, k, alongCenter, length, lateral, yCenter, height, thick, color) {
  const g = kind === 'v'
    ? new THREE.BoxGeometry(thick, height, length)
    : new THREE.BoxGeometry(length, height, thick);
  if (kind === 'v') g.translate(k * CELL + lateral, yCenter, alongCenter);
  else g.translate(alongCenter, yCenter, k * CELL + lateral);
  return setGeoColor(g, color);
}

// ---- floor puddles, panels ------------------------------------------------

export function puddleGeo2(x, z, rx, rz, rot, seed, y = 0.013) {
  const g = new THREE.CircleGeometry(1, 14);
  const pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const a = Math.atan2(pos.getY(i), pos.getX(i));
    const k = 1 + 0.22 * Math.sin(a * 3 + seed * 19) + 0.13 * Math.sin(a * 5 + seed * 41) + 0.06 * Math.sin(a * 7 + seed * 7);
    pos.setXY(i, pos.getX(i) * k, pos.getY(i) * k);
  }
  g.scale(rx, rz, 1);
  g.rotateX(-Math.PI / 2);
  g.rotateY(rot);
  g.translate(x, y, z);
  return g;
}

// Fixture quad for Level 2's panel shader (own attributes: seed, mode, rot).
export function buildPanel2(panels, f, halfLong = 0.72, halfShort = 0.08) {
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
  const hang = f.hang ? 1 : 0;
  g.setAttribute('aHang', new THREE.Float32BufferAttribute([hang, hang, hang, hang], 1));
  g.setIndex([0, 1, 2, 0, 2, 3]);
  panels.push(g);
}

export { CELL, CHUNK, CHUNK_CELLS, WALL_H, WALL_T, adjacentCells };
