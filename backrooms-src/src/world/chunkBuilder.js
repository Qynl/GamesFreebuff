import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import {
  CELL, CHUNK, CHUNK_CELLS, WALL_H, WALL_T, TILE, DIR_VEC,
  edgeFor, edgeGeometry, edgeChunk, cellKey, adjacentCells,
} from '../levels/level0.js';
import { hash2, hash3, clamp, lerp, smoothstep, TAU, mulberry32, mod } from '../core/utils.js';

const TEX_SCALE = 2.0;
const CARPET_SCALE = 1.35;
const ATLAS_PAD = 0.004;
// Slim recessed fluorescent troffer (outer frame / glowing diffuser).
const FIX_LONG = 0.65;
const FIX_SHORT = 0.29;
const PANEL_LONG = 0.61;
const PANEL_SHORT = 0.25;
const BASE_H = 0.18;

const hexToRgb = (hex) => {
  const c = new THREE.Color(hex);
  return [c.r, c.g, c.b];
};

const DETAIL_COLORS = {
  ivory: hexToRgb(0xd6cdb4),
  ivoryDirty: hexToRgb(0xb7ad91),
  socket: hexToRgb(0x1c1913),
  screw: hexToRgb(0x8f8a7c),
  cameraBody: hexToRgb(0xb9b09b),
  cameraDark: hexToRgb(0x24211c),
  cameraLens: hexToRgb(0x0a0d10),
  cable: hexToRgb(0x14120e),
  redLed: hexToRgb(0xff3b22),
  archTrim: hexToRgb(0xe2d9bd),
  brass: hexToRgb(0xb08d48),
  darkGap: hexToRgb(0x060504),
  rust: hexToRgb(0x4c3a25),
  paper: hexToRgb(0xd6ccb0),
  brownPlate: hexToRgb(0x7c5b36),
  ventFrame: hexToRgb(0xb8b19c),
  ventDark: hexToRgb(0x221e18),
};

const FLOOR_TINTS = {
  normal: [0.94, 0.895, 0.8],
  spawn: [0.94, 0.895, 0.8],
  lobby: [0.94, 0.895, 0.8],
  arch: [1.0, 0.97, 0.88],
  blackout: [0.56, 0.52, 0.45],
  manila: [1.06, 0.98, 0.84],
  red: [0.86, 0.43, 0.36],
  exit: [0.92, 0.9, 0.86],
  wet: [0.7, 0.76, 0.66],
  storage: [0.88, 0.84, 0.76],
  dark: [0.5, 0.48, 0.43],
};

const CEIL_TINTS = {
  normal: [1.0, 0.995, 0.965],
  spawn: [1.0, 0.995, 0.965],
  lobby: [1.0, 0.995, 0.965],
  arch: [1.04, 1.02, 0.95],
  blackout: [0.56, 0.52, 0.44],
  manila: [1.08, 0.99, 0.84],
  red: [0.82, 0.45, 0.37],
  exit: [0.98, 0.96, 0.92],
  wet: [0.8, 0.86, 0.78],
  storage: [0.86, 0.84, 0.78],
  dark: [0.5, 0.49, 0.44],
};

const WALL_TINTS = {
  normal: [1.0, 1.0, 0.985],
  spawn: [1.0, 1.0, 0.985],
  lobby: [1.0, 1.0, 0.985],
  arch: [1.0, 1.0, 1.0],
  blackout: [0.84, 0.82, 0.75],
  manila: [1.0, 1.0, 1.0],
  red: [1.0, 1.0, 1.0],
  exit: [0.97, 0.96, 0.93],
  wet: [0.84, 0.9, 0.82],
  storage: [0.9, 0.88, 0.8],
  dark: [0.6, 0.59, 0.52],
};

function wallBucket(type) {
  if (type === 'arch') return 'arch';
  if (type === 'red') return 'red';
  if (type === 'manila') return 'manila';
  return 'normal';
}

function makeBuckets() {
  return {
    walls: { normal: [], arch: [], red: [], manila: [] },
    floor: [],
    trim: [],
    grid: [],
    detail: [],
    decals: [],
    puddles: [],
    void: [],
    tiles: [],
    flaps: [],
  };
}

function setGeoColor(geo, rgb) {
  const n = geo.attributes.position.count;
  const arr = new Float32Array(n * 3);
  const [r, g, b] = rgb;
  for (let i = 0; i < n; i++) {
    arr[i * 3] = r;
    arr[i * 3 + 1] = g;
    arr[i * 3 + 2] = b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  return geo;
}

function addMerged(group, geos, material, name) {
  if (!geos.length) return null;
  const merged = mergeGeometries(geos, false);
  if (!merged) {
    console.warn('merge failed', name);
    return null;
  }
  merged.computeBoundingSphere();
  const mesh = new THREE.Mesh(merged, material);
  mesh.name = name;
  group.add(mesh);
  return mesh;
}

function makeWorldBox(geoArgs, color, x, y, z, yaw = 0) {
  const geo = new THREE.BoxGeometry(geoArgs[0], geoArgs[1], geoArgs[2]);
  setGeoColor(geo, color);
  if (yaw) geo.rotateY(yaw);
  geo.translate(x, y, z);
  return geo;
}

// ---------------------------------------------------------------------------
// Floor & ceiling
// ---------------------------------------------------------------------------

function floorTintAt(layout, seed, x, z) {
  const fx = x / CELL - 0.5;
  const fz = z / CELL - 0.5;
  const ix = Math.floor(fx);
  const iz = Math.floor(fz);
  const tx = smoothstep(0, 1, fx - ix);
  const tz = smoothstep(0, 1, fz - iz);
  const t = (cx, cz) => FLOOR_TINTS[layout.cellType(cx, cz)] || FLOOR_TINTS.normal;
  const a = t(ix, iz), b = t(ix + 1, iz), c = t(ix, iz + 1), d = t(ix + 1, iz + 1);
  const r = lerp(lerp(a[0], b[0], tx), lerp(c[0], d[0], tx), tz);
  const g = lerp(lerp(a[1], b[1], tx), lerp(c[1], d[1], tx), tz);
  const bl = lerp(lerp(a[2], b[2], tx), lerp(c[2], d[2], tx), tz);
  // Gentle large-scale sheen variation so the loop carpet never reads as flat tiles.
  const m = 0.985 + 0.03 * Math.sin(x * 0.43 + 1.7 * Math.sin(z * 0.21)) * Math.cos(z * 0.37);
  return [r * m, g * m, bl * m];
}

// Soft contact darkening where the carpet meets a closed wall. Cheap vertex AO
// that makes furniture, skirting and corners sit on the floor instead of float.
function floorOcclusion(layout, x, z) {
  const R = 1.3;
  let occ = 0;
  const kx0 = Math.floor(x / CELL);
  const kz0 = Math.floor(z / CELL);
  for (let k = kx0; k <= kx0 + 1; k++) {
    const d = Math.abs(x - k * CELL);
    if (d >= R) continue;
    for (let i = kz0 - 1; i <= kz0 + 1; i++) {
      if (layout.isOpenEdge('v', k, i)) continue;
      const zc = clamp(z, i * CELL, (i + 1) * CELL);
      const dz = Math.abs(z - zc);
      const dd = Math.hypot(d, dz);
      if (dd < R) occ = Math.max(occ, 1 - dd / R);
    }
  }
  for (let k = kz0; k <= kz0 + 1; k++) {
    const d = Math.abs(z - k * CELL);
    if (d >= R) continue;
    for (let i = kx0 - 1; i <= kx0 + 1; i++) {
      if (layout.isOpenEdge('h', k, i)) continue;
      const xc = clamp(x, i * CELL, (i + 1) * CELL);
      const dx = Math.abs(x - xc);
      const dd = Math.hypot(d, dx);
      if (dd < R) occ = Math.max(occ, 1 - dd / R);
    }
  }
  return 1 - 0.36 * Math.pow(occ, 1.5);
}

function buildFloor(buckets, layout, seed, X0, Z0) {
  const SEG = 32;
  const geo = new THREE.PlaneGeometry(CHUNK, CHUNK, SEG, SEG);
  geo.rotateX(-Math.PI / 2);
  geo.translate(X0 + CHUNK / 2, 0, Z0 + CHUNK / 2);
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  const colors = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    uv.setXY(i, x / CARPET_SCALE, z / CARPET_SCALE);
    const c = floorTintAt(layout, seed, x, z);
    const ao = floorOcclusion(layout, x, z);
    colors[i * 3] = c[0] * ao;
    colors[i * 3 + 1] = c[1] * ao;
    colors[i * 3 + 2] = c[2] * ao;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  buckets.floor.push(geo);
}

function tileColorAt(layout, seed, tx, tz, gx, gz) {
  const cx = Math.floor(tx / CELL);
  const cz = Math.floor(tz / CELL);
  const type = layout.cellType(cx, cz);
  const base = CEIL_TINTS[type] || CEIL_TINTS.normal;
  const h = hash2(gx, gz, seed ^ 0x243f6a88);
  const v = 0.95 + h * 0.075;
  return [base[0] * v, base[1] * v, base[2] * v];
}

function buildTilesRaw(buckets, layout, seed, X0, Z0, cellX0, cellZ0, footprints, missingSet) {
  const positions = [];
  const normals = [];
  const uvs = [];
  const colors = [];
  const indices = [];
  const n = Math.round(CHUNK / TILE);
  let vCount = 0;

  for (let iz = 0; iz < n; iz++) {
    for (let ix = 0; ix < n; ix++) {
      const gx = (X0 / TILE) + ix;
      const gz = (Z0 / TILE) + iz;
      const x0 = X0 + ix * TILE;
      const z0 = Z0 + iz * TILE;
      const x1 = x0 + TILE;
      const z1 = z0 + TILE;
      const cx = x0 + TILE / 2;
      const cz = z0 + TILE / 2;
      if (missingSet.has(`${gx},${gz}`)) continue;
      let covered = false;
      for (const f of footprints) {
        if (cx > f.minX - 0.005 && cx < f.maxX + 0.005 && cz > f.minZ - 0.005 && cz < f.maxZ + 0.005) {
          covered = true;
          break;
        }
      }
      if (covered) continue;

      const variant = Math.floor(hash2(gx, gz, seed ^ 0x13198a2e) * 4) % 4;
      const col = variant % 2;
      const row = Math.floor(variant / 2);
      const u0 = col * 0.5 + ATLAS_PAD * 0.25;
      const v1 = 1 - row * 0.5 - ATLAS_PAD * 0.25;
      const u1 = u0 + 0.5 - ATLAS_PAD * 0.5;
      const v0 = v1 - 0.5 + ATLAS_PAD * 0.5;
      const flipU = hash2(gx, gz, seed ^ 0xa4093822) > 0.5;
      const flipV = hash2(gx, gz, seed ^ 0x299f31d0) > 0.5;
      const ua = flipU ? u1 : u0;
      const ub = flipU ? u0 : u1;
      const va = flipV ? v1 : v0;
      const vb = flipV ? v0 : v1;

      // Order gives a downward normal: (x0,z0) -> (x1,z0) -> (x1,z1) -> (x0,z1)
      const y = WALL_H;
      positions.push(x0, y, z0, x1, y, z0, x1, y, z1, x0, y, z1);
      normals.push(0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0);
      uvs.push(ua, va, ub, va, ub, vb, ua, vb);
      const tc = tileColorAt(layout, seed, cx, cz, gx, gz);
      const edge = 0.92 + 0.08 * hash2(gx, gz + 55, seed ^ 0x082efa98);
      const c0 = [tc[0] * edge * 0.96, tc[1] * edge * 0.96, tc[2] * edge * 0.96];
      const c1 = [tc[0] * edge, tc[1] * edge, tc[2] * edge];
      colors.push(...c0, ...c1, ...c0, ...c0);
      indices.push(vCount, vCount + 1, vCount + 2, vCount, vCount + 2, vCount + 3);
      vCount += 4;
    }
  }
  if (!vCount) return null;
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geo.setIndex(indices);
  buckets.tiles.push(geo);
}

function buildGrid(buckets, layout, seed, X0, Z0) {
  const n = Math.round(CHUNK / TILE);
  const baseCol = [0.6, 0.575, 0.485];
  const y = WALL_H - 0.006;
  for (let k = 1; k <= n; k++) {
    const x = X0 + k * TILE;
    const z = Z0 + k * TILE;
    const v = 0.94 + 0.1 * hash2(k, 4, seed ^ 0x452821e6);
    const col = [baseCol[0] * v, baseCol[1] * v, baseCol[2] * v];
    // Bars running along Z (fixed x), clipped to chunk.
    buckets.grid.push(makeWorldBox([0.022, 0.012, CHUNK], col, x, y, Z0 + CHUNK / 2));
    // Bars running along X (fixed z).
    buckets.grid.push(makeWorldBox([CHUNK, 0.012, 0.022], col, X0 + CHUNK / 2, y, z));
  }
}

function buildFixtureFrame(buckets, fx, fz, rot, colorMul = 1) {
  const hx = rot === 0 ? FIX_LONG : FIX_SHORT;
  const hz = rot === 0 ? FIX_SHORT : FIX_LONG;
  const col = [0.74 * colorMul, 0.72 * colorMul, 0.645 * colorMul];
  const y = WALL_H - 0.018;
  const railW = 0.045;
  const railH = 0.04;
  buckets.grid.push(makeWorldBox([hx * 2, railH, railW], col, fx, y, fz - hz + railW / 2));
  buckets.grid.push(makeWorldBox([hx * 2, railH, railW], col, fx, y, fz + hz - railW / 2));
  buckets.grid.push(makeWorldBox([railW, railH, hz * 2 - railW * 2], col, fx - hx + railW / 2, y, fz));
  buckets.grid.push(makeWorldBox([railW, railH, hz * 2 - railW * 2], col, fx + hx - railW / 2, y, fz));
  // Recessed inner lip around the diffuser.
  const lip = [0.48 * colorMul, 0.465 * colorMul, 0.41 * colorMul];
  buckets.grid.push(makeWorldBox([hx * 2 - railW * 2, 0.016, 0.02], lip, fx, y - 0.018, fz - hz + railW - 0.004));
  buckets.grid.push(makeWorldBox([hx * 2 - railW * 2, 0.016, 0.02], lip, fx, y - 0.018, fz + hz - railW + 0.004));
  buckets.grid.push(makeWorldBox([0.02, 0.016, hz * 2 - railW * 2], lip, fx - hx + railW - 0.004, y - 0.018, fz));
  buckets.grid.push(makeWorldBox([0.02, 0.016, hz * 2 - railW * 2], lip, fx + hx - railW + 0.004, y - 0.018, fz));
}

function buildPanelRaw(panels, fixtures) {
  const pos = [];
  const uv = [];
  const seeds = [];
  const modes = [];
  const rots = [];
  const idx = [];
  let v = 0;
  for (const f of fixtures) {
    const hx = f.rot === 0 ? PANEL_LONG : PANEL_SHORT;
    const hz = f.rot === 0 ? PANEL_SHORT : PANEL_LONG;
    const y = WALL_H - 0.031;
    const x0 = f.x - hx, x1 = f.x + hx;
    const z0 = f.z - hz, z1 = f.z + hz;
    pos.push(x0, y, z0, x1, y, z0, x1, y, z1, x0, y, z1);
    uv.push(0, 0, 1, 0, 1, 1, 0, 1);
    for (let k = 0; k < 4; k++) {
      seeds.push(f.seed);
      modes.push(f.mode);
      rots.push(f.rot);
    }
    idx.push(v, v + 1, v + 2, v, v + 2, v + 3);
    v += 4;
  }
  if (!v) return null;
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setAttribute('aSeed', new THREE.Float32BufferAttribute(seeds, 1));
  geo.setAttribute('aMode', new THREE.Float32BufferAttribute(modes, 1));
  geo.setAttribute('aRot', new THREE.Float32BufferAttribute(rots, 1));
  geo.setIndex(idx);
  panels.push(geo);
}

// ---------------------------------------------------------------------------
// Wall faces & dressing
// ---------------------------------------------------------------------------

function faceFrame(kind, k, i, sign) {
  const yaw = kind === 'v' ? (sign > 0 ? Math.PI / 2 : -Math.PI / 2) : (sign > 0 ? 0 : Math.PI);
  return {
    kind, k, i, sign, yaw,
    at(along, y, out = 0) {
      if (kind === 'v') return new THREE.Vector3(k * CELL + sign * (WALL_T / 2 + out), y, along);
      return new THREE.Vector3(along, y, k * CELL + sign * (WALL_T / 2 + out));
    },
  };
}

function buildWallFace(buckets, ctx, { kind, k, i, sign, cell, type, s0, s1, y0 = 0, y1 = WALL_H, seed }) {
  const L = s1 - s0;
  const H = y1 - y0;
  if (L <= 0.01 || H <= 0.01) return;
  const geo = new THREE.PlaneGeometry(L, H, Math.max(2, Math.min(10, Math.round(L * 2.5))), 3);
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  const uOff = hash2(k * 3 + (kind === 'v' ? 0 : 7), i * 5 + (sign > 0 ? 1 : 0), seed ^ 0x9e3779b9) * 2.4;
  const vOff = y0 / TEX_SCALE;
  for (let p = 0; p < pos.count; p++) {
    const lx = pos.getX(p);
    const ly = pos.getY(p);
    uv.setXY(p, uOff + (lx + L / 2) / TEX_SCALE, vOff + (ly + H / 2) / TEX_SCALE);
  }
  const colors = new Float32Array(pos.count * 3);
  const tint = WALL_TINTS[type] || WALL_TINTS.normal;
  const variation = 0.93 + 0.09 * hash2(k + (sign > 0 ? 31 : 17), i + 3, seed ^ 0x85ebca6b);
  for (let p = 0; p < pos.count; p++) {
    const lx = pos.getX(p) + L / 2;
    const ly = pos.getY(p) + H / 2;
    const nx = lx / L;
    const ny = clamp(ly / H, 0, 1);
    let ao = 1 - 0.11 * Math.pow(1 - ny, 2.2) - 0.12 * Math.pow(ny, 5);
    ao *= 1 - 0.075 * (Math.pow(1 - nx, 5) + Math.pow(nx, 5));
    const m = ao * variation;
    colors[p * 3] = tint[0] * m;
    colors[p * 3 + 1] = tint[1] * m;
    colors[p * 3 + 2] = tint[2] * m;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const yaw = kind === 'v' ? (sign > 0 ? Math.PI / 2 : -Math.PI / 2) : (sign > 0 ? 0 : Math.PI);
  geo.rotateY(yaw);
  const mid = (s0 + s1) / 2;
  if (kind === 'v') geo.translate(k * CELL + sign * (WALL_T / 2 + 0.004), (y0 + y1) / 2, mid);
  else geo.translate(mid, (y0 + y1) / 2, k * CELL + sign * (WALL_T / 2 + 0.004));
  buckets.walls[wallBucket(type)].push(geo);
}

function addEdgeBox(buckets, bucket, kind, k, alongCenter, length, lateral, yCenter, height, thick, color) {
  const geo = kind === 'v'
    ? new THREE.BoxGeometry(thick, height, length)
    : new THREE.BoxGeometry(length, height, thick);
  setGeoColor(geo, color);
  if (kind === 'v') geo.translate(k * CELL + lateral, yCenter, alongCenter);
  else geo.translate(alongCenter, yCenter, k * CELL + lateral);
  buckets[bucket].push(geo);
}

function trimColorFor(type) {
  if (type === 'red') return [0.52, 0.26, 0.2];
  if (type === 'manila') return [0.64, 0.49, 0.28];
  if (type === 'arch') return [0.8, 0.75, 0.6];
  return [0.54, 0.39, 0.21];
}

// Skirting board with a small top cap, matching the classic tan-brown trim.
function addBaseboard(buckets, kind, k, alongCenter, length, color) {
  addEdgeBox(buckets, 'trim', kind, k, alongCenter, length, 0, BASE_H / 2, BASE_H, WALL_T + 0.075, color);
  addEdgeBox(buckets, 'trim', kind, k, alongCenter, length + 0.004, 0, BASE_H + 0.014, 0.028, WALL_T + 0.108, [color[0] * 1.07, color[1] * 1.07, color[2] * 1.07]);
}

function coreColorFor(type) {
  if (type === 'red') return [0.28, 0.12, 0.1];
  if (type === 'manila') return [0.36, 0.28, 0.16];
  if (type === 'arch') return [0.46, 0.42, 0.32];
  return [0.3, 0.25, 0.14];
}

function buildWallCore(buckets, kind, k, alongCenter, length, s0, s1, y0, y1, type) {
  const h = y1 - y0;
  addEdgeBox(buckets, 'trim', kind, k, alongCenter, length, 0, (y0 + y1) / 2, h, WALL_T - 0.014, coreColorFor(type));
}

function addOrientedBox(buckets, size, anchor, yaw, color, opts = {}) {
  const { lx = 0, ly = 0, lz = 0, pitch = 0, bucket = 'detail' } = opts;
  const geo = new THREE.BoxGeometry(size[0], size[1], size[2]);
  setGeoColor(geo, color);
  const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(pitch, yaw, 0, 'YXZ'));
  const offset = new THREE.Vector3(lx, ly, lz).applyQuaternion(q);
  geo.applyQuaternion(q);
  geo.translate(anchor.x + offset.x, anchor.y + offset.y, anchor.z + offset.z);
  buckets[bucket].push(geo);
}

function addDecalQuad(buckets, atlasIdx, w, h, x, y, z, yaw, color = [1, 1, 1], floor = false, tilt = 0, flipX = false) {
  const geo = new THREE.PlaneGeometry(w, h);
  const col = atlasIdx % 4;
  const row = Math.floor(atlasIdx / 4);
  const u0 = col / 4 + ATLAS_PAD;
  const v0 = 1 - (row + 1) / 4 + ATLAS_PAD;
  const u1 = (col + 1) / 4 - ATLAS_PAD;
  const v1 = 1 - row / 4 - ATLAS_PAD;
  const uva = geo.attributes.uv;
  for (let p = 0; p < uva.count; p++) {
    const uu = uva.getX(p);
    const vv = uva.getY(p);
    uva.setXY(p, lerp(flipX ? u1 : u0, flipX ? u0 : u1, uu), lerp(v0, v1, vv));
  }
  setGeoColor(geo, color);
  if (floor) {
    geo.rotateX(-Math.PI / 2);
    if (yaw) geo.rotateY(yaw);
  } else {
    if (tilt) geo.rotateZ(tilt);
    if (yaw) geo.rotateY(yaw);
  }
  geo.translate(x, y, z);
  buckets.decals.push(geo);
}

function dressWallFace(buckets, ctx, frame, type, s0, s1, seed, baseType) {
  const rng = mulberry32((seed ^ 0x51ed270b) >>> 0);
  const mid = (s0 + s1) / 2;
  const alongMin = s0 + 0.55;
  const alongMax = s1 - 0.55;
  const pick = (a, b) => a + (b - a) * rng();
  const isSpecialPaper = type === 'red' || type === 'manila';
  const decalTint = type === 'red' ? [0.85, 0.62, 0.58] : type === 'manila' ? [0.95, 0.88, 0.74] : type === 'arch' ? [0.95, 0.93, 0.86] : type === 'blackout' ? [0.72, 0.7, 0.62] : [0.95, 0.93, 0.87];

  // Stains and mold: rare and small so the wallpaper stays mostly clean.
  if (!isSpecialPaper) {
    if (rng() < 0.085) {
      const along = pick(alongMin, alongMax);
      const size = pick(0.32, 0.66);
      const y = pick(0.5, 1.05);
      const idx = Math.floor(rng() * 4);
      const anchor = frame.at(along, y, 0.008);
      addDecalQuad(buckets, idx, size, size * pick(0.8, 1.1), anchor.x, y, anchor.z, frame.yaw, decalTint, false, (rng() - 0.5) * 0.5, rng() > 0.5);
    }
    if (rng() < 0.085) {
      const along = pick(alongMin, alongMax);
      const size = pick(0.5, 0.95);
      const y = pick(1.35, 2.35);
      const idx = 4 + Math.floor(rng() * 3);
      const anchor = frame.at(along, y, 0.009);
      addDecalQuad(buckets, idx, size, size * pick(0.9, 1.2), anchor.x, y, anchor.z, frame.yaw, decalTint, false, 0, rng() > 0.5);
    }
    if (rng() < 0.022) {
      const along = pick(alongMin, alongMax);
      const size = pick(0.45, 0.72);
      const y = pick(0.9, 1.85);
      const anchor = frame.at(along, y, 0.01);
      addDecalQuad(buckets, 10 + Math.floor(rng() * 2), size * 0.8, size, anchor.x, y, anchor.z, frame.yaw, decalTint, false, (rng() - 0.5) * 0.8, rng() > 0.5);
    }
    if (rng() < 0.02) {
      const along = pick(alongMin, alongMax);
      const y = pick(2.35, 2.65);
      const anchor = frame.at(along, y, 0.009);
      addDecalQuad(buckets, 12 + Math.floor(rng() * 2), 0.55, 0.42, anchor.x, y, anchor.z, frame.yaw, decalTint, false, 0, rng() > 0.5);
    }
  }

  // Outlets, switches, cameras.
  if (!isSpecialPaper || rng() < 0.5) {
    if (rng() < 0.26) {
      const along = pick(alongMin + 0.2, alongMax - 0.2);
      const anchor = frame.at(along, 0.32, 0.006);
      const plateRoll = rng();
      const plate = plateRoll < 0.45 ? DETAIL_COLORS.brownPlate : plateRoll < 0.75 ? DETAIL_COLORS.ivoryDirty : DETAIL_COLORS.ivory;
      addOrientedBox(buckets, [0.086, 0.126, 0.016], anchor, frame.yaw, plate, { lz: 0.006 });
      addOrientedBox(buckets, [0.034, 0.03, 0.008], anchor, frame.yaw, DETAIL_COLORS.socket, { lx: -0.016, ly: 0.024, lz: 0.015 });
      addOrientedBox(buckets, [0.034, 0.03, 0.008], anchor, frame.yaw, DETAIL_COLORS.socket, { lx: 0.016, ly: -0.018, lz: 0.015 });
      addOrientedBox(buckets, [0.012, 0.012, 0.008], anchor, frame.yaw, DETAIL_COLORS.screw, { ly: 0.002, lz: 0.016 });
    }
    if (rng() < 0.06) {
      const along = pick(alongMin + 0.2, alongMax - 0.2);
      const anchor = frame.at(along, 1.16, 0.006);
      addOrientedBox(buckets, [0.086, 0.126, 0.016], anchor, frame.yaw, DETAIL_COLORS.ivory, { lz: 0.006 });
      addOrientedBox(buckets, [0.028, 0.046, 0.03], anchor, frame.yaw, DETAIL_COLORS.ivoryDirty, { ly: 0.002, lz: 0.022 });
    }
    if (rng() < 0.05) {
      const along = rng() < 0.5 ? s0 + 0.32 : s1 - 0.32;
      const anchor = frame.at(along, 2.62, 0.0);
      // Mount plate, bracket, body and lens pointing into the room.
      addOrientedBox(buckets, [0.13, 0.14, 0.025], anchor, frame.yaw, DETAIL_COLORS.cameraDark, { lz: 0.014 });
      addOrientedBox(buckets, [0.06, 0.06, 0.16], anchor, frame.yaw, DETAIL_COLORS.cameraDark, { lz: 0.09, pitch: 0.12 });
      addOrientedBox(buckets, [0.135, 0.1, 0.26], anchor, frame.yaw, DETAIL_COLORS.cameraBody, { lz: 0.24, ly: -0.03, pitch: 0.28 });
      addOrientedBox(buckets, [0.07, 0.07, 0.06], anchor, frame.yaw, DETAIL_COLORS.cameraLens, { lz: 0.385, ly: -0.071, pitch: 0.28 });
      addOrientedBox(buckets, [0.018, 0.018, 0.012], anchor, frame.yaw, DETAIL_COLORS.redLed, { lx: 0.045, ly: -0.005, lz: 0.375, pitch: 0.28 });
      // Short conduit up into the ceiling.
      addOrientedBox(buckets, [0.03, 0.22, 0.03], anchor, frame.yaw, DETAIL_COLORS.cameraDark, { ly: 0.16, lz: 0.02 });
    }
  }

  // Raised blind arches in the pale arch passage.
  if (type === 'arch') {
    const archAnchor = frame.at(mid, 1.46, 0.03);
    const torus = new THREE.TorusGeometry(0.56, 0.035, 6, 18, Math.PI);
    setGeoColor(torus, DETAIL_COLORS.archTrim);
    torus.rotateY(frame.yaw);
    torus.translate(archAnchor.x, archAnchor.y, archAnchor.z);
    buckets.detail.push(torus);
    for (const side of [-1, 1]) {
      const a = frame.at(mid, 1.0, 0.03);
      addOrientedBox(buckets, [0.07, 0.92, 0.07], a, frame.yaw, DETAIL_COLORS.archTrim, { lx: side * 0.56 });
    }
    // Recessed inset using the wall texture directly so it stays on-palette.
    const inset = new THREE.PlaneGeometry(1.04, 1.66);
    const uvs = inset.attributes.uv;
    for (let p = 0; p < uvs.count; p++) uvs.setXY(p, uvs.getX(p) * 0.5 + 0.25, uvs.getY(p) * 0.8 + 0.2);
    setGeoColor(inset, [1.02, 1.01, 0.97]);
    inset.rotateY(frame.yaw);
    const ia = frame.at(mid, 1.05, 0.016);
    inset.translate(ia.x, ia.y, ia.z);
    buckets.walls.arch.push(inset);
  }
}

function addWallFaceDressingDecal(buckets, layout, seed, frame, type, s0, s1, kind, k, i) {
  const baseSeed = hash2(k * 5 + 3, i * 7 + (frame.sign > 0 ? 1 : 2), seed ^ 0x27d4eb2f);
  dressWallFace(buckets, null, frame, type, s0, s1, baseSeed, type);
}

function buildClosedWall(buckets, ctx, kind, k, i) {
  const { layout, seed } = ctx;
  const geo = edgeGeometry(kind, k, i);
  const [cellA, cellB] = geo.cells;
  const typeA = layout.cellType(cellA.x, cellA.z);
  const typeB = layout.cellType(cellB.x, cellB.z);
  const T = WALL_T;
  const s0 = i * CELL;
  const s1 = s0 + CELL;
  const a = s0 - T / 2;
  const b = s1 + T / 2;
  const mid = (s0 + s1) / 2;
  const frameA = faceFrame(kind, k, i, -1);
  const frameB = faceFrame(kind, k, i, +1);
  const eSeed = hash2(k * 11 + 5, i * 13 + (kind === 'v' ? 1 : 2), seed ^ 0x165667b1);

  buildWallFace(buckets, ctx, { kind, k, i, sign: -1, cell: cellA, type: typeA, s0: a, s1: b, seed: eSeed });
  buildWallFace(buckets, ctx, { kind, k, i, sign: +1, cell: cellB, type: typeB, s0: a, s1: b, seed: eSeed });
  buildWallCore(buckets, kind, k, mid, b - a, s0, s1, 0, WALL_H, typeA === 'normal' || typeA === 'spawn' || typeA === 'blackout' || typeA === 'exit' ? typeB : typeA);
  const trimType = (typeB === 'manila' || typeB === 'red' || typeB === 'arch') ? typeB : typeA;
  addBaseboard(buckets, kind, k, mid, b - a + 0.01, trimColorFor(trimType));

  addWallFaceDressingDecal(buckets, layout, seed, frameA, typeA, s0, s1, kind, k, i);
  addWallFaceDressingDecal(buckets, layout, seed, frameB, typeB, s0, s1, kind, k, i);
}

function buildPortal(buckets, ctx, kind, k, i, portal) {
  const { layout, seed } = ctx;
  const geo = edgeGeometry(kind, k, i);
  const [cellA, cellB] = geo.cells;
  const typeA = layout.cellType(cellA.x, cellA.z);
  const typeB = layout.cellType(cellB.x, cellB.z);
  const roomType = typeA === 'manila' || typeA === 'red' ? typeA : typeB;
  const insideSign = typeA === 'manila' || typeA === 'red' ? -1 : +1;
  const T = WALL_T;
  const s0 = i * CELL;
  const s1 = s0 + CELL;
  const a = s0 - T / 2;
  const b = s1 + T / 2;
  const c = (s0 + s1) / 2;
  const halfGap = portal.width / 2;
  const openH = portal.height;
  const eSeed = hash2(k * 11 + 5, i * 13 + (kind === 'v' ? 1 : 2), seed ^ 0x7feb352d);
  const frameA = faceFrame(kind, k, i, -1);
  const frameB = faceFrame(kind, k, i, +1);

  const segs = [
    [a, c - halfGap],
    [c + halfGap, b],
  ];
  for (const [sa, sb] of segs) {
    if (sb - sa < 0.05) continue;
    buildWallFace(buckets, ctx, { kind, k, i, sign: -1, cell: cellA, type: typeA, s0: sa, s1: sb, seed: eSeed });
    buildWallFace(buckets, ctx, { kind, k, i, sign: +1, cell: cellB, type: typeB, s0: sa, s1: sb, seed: eSeed });
    buildWallCore(buckets, kind, k, (sa + sb) / 2, sb - sa, sa, sb, 0, WALL_H, roomType);
    addBaseboard(buckets, kind, k, (sa + sb) / 2, sb - sa + 0.01, trimColorFor(roomType));
  }
  // Header wall above the door.
  buildWallFace(buckets, ctx, { kind, k, i, sign: -1, cell: cellA, type: typeA, s0: a, s1: b, y0: openH + 0.04, y1: WALL_H, seed: eSeed });
  buildWallFace(buckets, ctx, { kind, k, i, sign: +1, cell: cellB, type: typeB, s0: a, s1: b, y0: openH + 0.04, y1: WALL_H, seed: eSeed });
  buildWallCore(buckets, kind, k, c, b - a, s0, s1, openH + 0.04, WALL_H, roomType);

  // Dressing on the side segments only.
  const dressSeed = hash2(k * 7 + 1, i * 9 + 4, seed ^ 0x3c6ef372);
  for (const [sa, sb] of segs) {
    if (sb - sa < 1.1) continue;
    dressWallFace(buckets, null, frameA, typeA, sa, sb, dressSeed + 0.13, typeA);
    dressWallFace(buckets, null, frameB, typeB, sa, sb, dressSeed + 0.57, typeB);
  }

  // Door frame: posts + lintel.
  const wood = [0.64, 0.46, 0.25];
  const woodDark = [0.42, 0.29, 0.15];
  const frameOut = T + 0.065;
  for (const side of [-1, 1]) {
    const along = c + side * (halfGap + 0.035);
    addEdgeBox(buckets, 'trim', kind, k, along, 0.085, 0, (openH + 0.02) / 2, openH + 0.04, frameOut, wood);
    // jamb shadow strip
    addEdgeBox(buckets, 'trim', kind, k, along - side * 0.06, 0.02, 0, 1.1, openH, T + 0.085, woodDark);
  }
  addEdgeBox(buckets, 'trim', kind, k, c, portal.width + 0.26, 0, openH + 0.055, 0.12, frameOut + 0.02, wood);
  addEdgeBox(buckets, 'trim', kind, k, c, portal.width + 0.05, 0, openH + 0.005, 0.03, T + 0.06, woodDark);

  if (portal.type === 'open') return; // doorless casing: jambs and lintel only

  // Open door leaf folded back against the inside wall.
  const doorW = portal.width - 0.1;
  const doorH = openH - 0.06;
  const hingeAlong = c - halfGap + 0.045;
  const tangentX = kind === 'h' ? 1 : 0;
  const tangentZ = kind === 'v' ? 1 : 0;
  const nx = kind === 'v' ? insideSign : 0;
  const nz = kind === 'h' ? insideSign : 0;
  const ang = 2.62; // ~150 degrees open
  const dirX = Math.cos(ang) * tangentX + Math.sin(ang) * nx;
  const dirZ = Math.cos(ang) * tangentZ + Math.sin(ang) * nz;
  const hinge = kind === 'v'
    ? new THREE.Vector3(k * CELL + insideSign * (T / 2 + 0.035), 0, hingeAlong)
    : new THREE.Vector3(hingeAlong, 0, k * CELL + insideSign * (T / 2 + 0.035));
  const yaw = Math.atan2(-dirZ, dirX);
  const leaf = new THREE.BoxGeometry(doorW, doorH, 0.046);
  setGeoColor(leaf, wood);
  leaf.translate(doorW / 2, doorH / 2 + 0.015, 0);
  leaf.rotateY(yaw);
  leaf.translate(hinge.x, 0, hinge.z);
  buckets.trim.push(leaf);
  // Inset panels.
  for (const [py, ph] of [[0.5, 0.62], [1.42, 0.86]]) {
    const panel = new THREE.BoxGeometry(doorW * 0.68, ph, 0.016);
    setGeoColor(panel, woodDark);
    panel.translate(doorW / 2, py, 0.03);
    panel.rotateY(yaw);
    panel.translate(hinge.x, 0, hinge.z);
    buckets.trim.push(panel);
    const panelB = panel.clone();
    panelB.translate(-dirX * 0.01, 0, -dirZ * 0.01);
    buckets.trim.push(panelB);
  }
  // Knob on both faces.
  const knobR = 0.035;
  for (const off of [-0.05, 0.05]) {
    const kn = new THREE.SphereGeometry(knobR, 8, 6);
    setGeoColor(kn, DETAIL_COLORS.brass);
    const kx = hinge.x + dirX * (doorW - 0.14) - dirZ * off;
    const kz = hinge.z + dirZ * (doorW - 0.14) + dirX * off;
    kn.translate(kx, 1.02, kz);
    buckets.detail.push(kn);
  }
}

// ---------------------------------------------------------------------------
// Floor / wall decals and puddles
// ---------------------------------------------------------------------------

function addPuddle(buckets, pxc, pzc, rx, rz, phase, y = 0.012) {
  const geo = new THREE.CircleGeometry(1, 26);
  const pos = geo.attributes.position;
  for (let p = 0; p < pos.count; p++) {
    const px = pos.getX(p);
    const pz = pos.getZ(p);
    const rad = Math.hypot(px, pz);
    if (rad > 0.001) {
      const a = Math.atan2(pz, px);
      const wob = 1 + 0.16 * Math.sin(3 * a + phase) + 0.08 * Math.sin(5 * a + phase * 2.1);
      pos.setXY(p, px * wob, pz * wob);
    }
  }
  geo.rotateX(-Math.PI / 2);
  geo.scale(rx, 1, rz);
  geo.translate(pxc, y, pzc);
  buckets.puddles.push(geo);
}

function dressFloorCell(buckets, layout, seed, cx, cz) {
  const type = layout.cellType(cx, cz);
  if (type === 'manila') return;
  const r = mulberry32((hash2(cx, cz, (seed ^ 0x94d049bb) >>> 0) * 4294967295) >>> 0);
  const x0 = cx * CELL;
  const z0 = cz * CELL;
  const tintFloor = type === 'red' ? [0.7, 0.46, 0.42]
    : type === 'blackout' ? [0.66, 0.63, 0.56]
    : type === 'wet' ? [0.6, 0.7, 0.6]
    : type === 'dark' ? [0.6, 0.58, 0.5] : [1.0, 0.96, 0.88];
  const dampChance = type === 'blackout' ? 0.9 : type === 'red' ? 0.65 : type === 'wet' ? 1 : type === 'storage' ? 0.3 : 0.14;
  if (r() < dampChance) {
    const dz = type === 'blackout' || type === 'red' ? 2 : type === 'wet' ? 4 : 1;
    for (let k = 0; k < dz; k++) {
      const px = x0 + 0.8 + r() * 2.4;
      const pz = z0 + 0.8 + r() * 2.4;
      const size = 0.9 + r() * 1.15;
      addDecalQuad(buckets, 7 + Math.floor(r() * 3), size, size * (0.75 + r() * 0.5), px, 0.007, pz, r() * TAU, tintFloor, true, 0, r() > 0.5);
    }
  }
  if (r() < 0.05) {
    const px = x0 + 1.1 + r() * 1.8;
    const pz = z0 + 1.1 + r() * 1.8;
    addDecalQuad(buckets, 14, 1.0 + r() * 0.6, 0.9 + r() * 0.5, px, 0.0075, pz, r() * TAU, tintFloor, true, 0, r() > 0.5);
  }
  if (r() < 0.035) {
    const px = x0 + 1.0 + r() * 2.0;
    const pz = z0 + 1.0 + r() * 2.0;
    addDecalQuad(buckets, 13, 0.8, 0.5, px, 0.0078, pz, r() * TAU, tintFloor, true, 0, r() > 0.5);
  }

  // A rare floor tear: ragged carpet peeled back to show dark wet subfloor.
  const ridx = layout.routeAt(cx, cz);
  if (type === 'normal' && (ridx === undefined || ridx > 4) && hash2(cx * 3 + 1, cz * 5 + 7, (seed ^ 0x3f10a7) >>> 0) < 0.045) {
    const hx = x0 + 1.0 + hash2(cx, cz, 31) * 2.0;
    const hz = z0 + 1.0 + hash2(cx, cz, 47) * 2.0;
    const holeR = 0.24 + hash2(cx, cz, 59) * 0.2;
    const geo = new THREE.CircleGeometry(holeR, 20);
    const pos = geo.attributes.position;
    for (let p = 0; p < pos.count; p++) {
      const px = pos.getX(p);
      const py = pos.getY(p);
      const rad = Math.hypot(px, py);
      if (rad > 0.001) {
        const a = Math.atan2(py, px);
        const wob = 1 + 0.2 * Math.sin(3 * a + cx) + 0.12 * Math.sin(7 * a + cz * 1.7) + 0.08 * Math.sin(11 * a);
        pos.setXY(p, px * wob, py * wob);
      }
    }
    geo.rotateX(-Math.PI / 2);
    geo.translate(hx, 0.004, hz);
    buckets.void.push(geo);
    // Dark damp halo and a couple of peeled carpet curls around the tear.
    addDecalQuad(buckets, 7 + Math.floor(hash2(cx, cz, 61) * 3), holeR * 5.2, holeR * 4.6, hx, 0.006, hz, hash2(cx, cz, 67) * TAU, [0.62, 0.54, 0.4], true, 0, true);
    const rng2 = mulberry32((hash2(cx, cz, 71) * 4294967295) >>> 0);
    for (let n = 0; n < 5; n++) {
      const a = rng2() * TAU;
      const len = holeR * (0.55 + rng2() * 0.4);
      // Built around the hole centre in the XY plane, then laid flat on the floor
      // (the ribbon's Z bulge becomes height off the carpet).
      const g = flapRibbon({
        bx: Math.cos(a) * holeR * 0.9, by: Math.sin(a) * holeR * 0.9,
        tx: -Math.sin(a), ty: Math.cos(a), ix: Math.cos(a), iy: Math.sin(a),
        width: holeR * (0.45 + rng2() * 0.3), len, bend: 1.25 + rng2() * 0.9,
        texOff: rng2(), shade: 0.8 + rng2() * 0.14, segs: 5,
      });
      g.rotateX(-Math.PI / 2);
      g.translate(hx, 0.007, hz);
      buckets.flaps.push(g);
    }
  }

  // Wet pools catching light.
  const pChance = type === 'wet' ? 1 : type === 'blackout' ? 0.92 : type === 'red' ? 0.5 : type === 'exit' ? 0.45 : type === 'dark' ? 0.1 : 0.035;
  if (r() < pChance) {
    const count = type === 'wet' ? 5 : type === 'blackout' ? 2 : 1;
    for (let k = 0; k < count; k++) {
      const pxc = x0 + 0.8 + r() * 2.4;
      const pzc = z0 + 0.8 + r() * 2.4;
      const big = type === 'wet' ? 1.7 : 1;
      const rx = (0.34 + r() * 0.48) * big;
      const rz = rx * (0.55 + r() * 0.5);
      addPuddle(buckets, pxc, pzc, rx, rz, r() * TAU);
    }
  }
}

// ---------------------------------------------------------------------------
// Special exit breach geometry
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// Torn wallpaper ribbon geometry (shared by wall holes and the exit breach)
// ---------------------------------------------------------------------------

// A strip of wallpaper peeling away from a start point. (tx,ty) is the tangent
// across the strip, (ix,iy) the in-plane direction it peels toward, and the
// strip lifts out of the wall along +Z on an arc of total angle `bend`.
function flapRibbon({ bx, by, tx, ty, ix, iy, width, len, bend = 1.6, cup = 0.035, droop = 0, texOff = 0, shade = 1, segs = 7 }) {
  const R = len / Math.max(0.2, bend);
  const pos = [];
  const uv = [];
  const col = [];
  const idx = [];
  const COLS = [-0.5, 0, 0.5];
  let v = 0;
  for (let s = 0; s <= segs; s++) {
    const t = s / segs;
    const ang = bend * t;
    const along = R * Math.sin(ang);
    const z = R * (1 - Math.cos(ang));
    const cx = bx + ix * along;
    const cy = by + iy * along - droop * t * t;
    const w = width * (1 - 0.6 * Math.pow(t, 1.35));
    for (let cI = 0; cI < 3; cI++) {
      const u = COLS[cI];
      const nz = cup * Math.cos(u * Math.PI) * Math.sin(t * 7.0 + cI * 1.3);
      pos.push(cx + tx * u * w, cy + ty * u * w, z + nz);
      uv.push(texOff + (u * width + 0.5) / 2.0, texOff * 0.7 + (t * len) / 2.0);
      const f = (0.95 - 0.24 * t + 0.1 * (1 - Math.abs(u))) * shade;
      col.push(f, f * 0.985, f * 0.9);
    }
    if (s < segs) {
      for (let cI = 0; cI < 2; cI++) {
        const a0 = v + cI, b0 = a0 + 1, c0 = a0 + 3, d0 = a0 + 4;
        idx.push(a0, c0, b0, b0, c0, d0);
      }
    }
    v += 3;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

// Places local wall-plane geometry (X along the edge from its centre, Y up,
// Z out of the wall toward `sign`) onto an edge face.
function placeOnWallFace(geo, kind, k, i, sign, cAlong, out = 0.004) {
  const off = WALL_T / 2 + out;
  if (kind === 'v') {
    geo.rotateY(sign * Math.PI / 2);
    geo.translate(k * CELL + sign * off, 0, cAlong);
  } else {
    if (sign < 0) geo.rotateY(Math.PI);
    geo.translate(cAlong, 0, k * CELL + sign * off);
  }
  return geo;
}

// A passable hole smashed through a closed wall: wall stubs left and right, a
// header, exposed drywall core in the reveal, crumbled plaster edges and torn
// wallpaper strips curling back on both faces.
function buildHoleWall(buckets, ctx, kind, k, i, hole) {
  const { layout, seed } = ctx;
  const geo = edgeGeometry(kind, k, i);
  const [cellA, cellB] = geo.cells;
  const typeA = layout.cellType(cellA.x, cellA.z);
  const typeB = layout.cellType(cellB.x, cellB.z);
  const T = WALL_T;
  const s0 = i * CELL;
  const s1 = s0 + CELL;
  const a = s0 - T / 2;
  const b = s1 + T / 2;
  const c = (s0 + s1) / 2;
  const halfW = hole.width / 2;
  const holeH = hole.height;
  const eSeed = hash2(k * 11 + 5, i * 13 + (kind === 'v' ? 1 : 2), seed ^ 0x27d4eb2f);

  for (const [sa, sb] of [[a, c - halfW], [c + halfW, b]]) {
    buildWallFace(buckets, ctx, { kind, k, i, sign: -1, cell: cellA, type: typeA, s0: sa, s1: sb, seed: eSeed });
    buildWallFace(buckets, ctx, { kind, k, i, sign: +1, cell: cellB, type: typeB, s0: sa, s1: sb, seed: eSeed });
    buildWallCore(buckets, kind, k, (sa + sb) / 2, sb - sa, sa, sb, 0, WALL_H, 'normal');
    addBaseboard(buckets, kind, k, (sa + sb) / 2, sb - sa + 0.01, trimColorFor('normal'));
  }
  buildWallFace(buckets, ctx, { kind, k, i, sign: -1, cell: cellA, type: typeA, s0: a, s1: b, y0: holeH, y1: WALL_H, seed: eSeed });
  buildWallFace(buckets, ctx, { kind, k, i, sign: +1, cell: cellB, type: typeB, s0: a, s1: b, y0: holeH, y1: WALL_H, seed: eSeed });
  buildWallCore(buckets, kind, k, c, b - a, s0, s1, holeH, WALL_H, 'normal');

  // Exposed plaster core inside the reveal (jambs + header soffit).
  const core = [0.42, 0.37, 0.27];
  const coreDark = [0.3, 0.26, 0.19];
  for (const side of [-1, 1]) {
    addEdgeBox(buckets, 'detail', kind, k, c + side * halfW, 0.03, 0, holeH / 2, holeH, T + 0.012, coreDark);
  }
  const soffit = kind === 'v'
    ? new THREE.BoxGeometry(T + 0.01, 0.035, hole.width)
    : new THREE.BoxGeometry(hole.width, 0.035, T + 0.01);
  setGeoColor(soffit, core);
  if (kind === 'v') soffit.translate(k * CELL, holeH - 0.018, c);
  else soffit.translate(c, holeH - 0.018, k * CELL);
  buckets.detail.push(soffit);

  // Crumbled plaster chunks clinging to the opening rim.
  const rng = mulberry32((hash2(k * 3 + 1, i * 5 + 2, (seed ^ 0x4a17) >>> 0) * 4294967295) >>> 0);
  for (let n = 0; n < 22; n++) {
    const faceSign = rng() < 0.5 ? -1 : 1;
    const onHeader = n < 7;
    const onLeft = !onHeader && rng() < 0.5;
    const along = onHeader
      ? c + (rng() - 0.5) * hole.width * 0.94
      : (onLeft ? c - halfW : c + halfW) + (onLeft ? 1 : -1) * (rng() - 0.5) * 0.05;
    const y = onHeader ? holeH + (rng() - 0.35) * 0.11 : 0.12 + rng() * (holeH - 0.3);
    const w = 0.05 + rng() * 0.12;
    const h = 0.05 + rng() * 0.15;
    const col = rng() < 0.5 ? core : [0.34, 0.31, 0.23];
    const lat = (rng() - 0.5) * 0.07;
    let chunk;
    if (kind === 'v') {
      chunk = new THREE.BoxGeometry(0.05, h, w);
      setGeoColor(chunk, col);
      chunk.rotateX((rng() - 0.5) * 0.7);
      chunk.translate(k * CELL + faceSign * (T / 2 - 0.01 + rng() * 0.012) + lat * 0.2, y, along);
    } else {
      chunk = new THREE.BoxGeometry(w, h, 0.05);
      setGeoColor(chunk, col);
      chunk.rotateZ((rng() - 0.5) * 0.7);
      chunk.translate(along, y, k * CELL + faceSign * (T / 2 - 0.01 + rng() * 0.012) + lat * 0.2);
    }
    buckets.detail.push(chunk);
  }

  // Broken wall spurs biting into the opening: they break the straight line of
  // the jambs and header so the gap reads as smashed, not as a doorway.
  const wallCol = [0.34, 0.31, 0.23];
  for (let side = -1; side <= 1; side += 2) {
    for (let n = 0; n < 5; n++) {
      const yy = 0.13 + (n + rng() * 0.85) * ((holeH - 0.18) / 6);
      const hh = 0.1 + rng() * 0.2;
      const ww = 0.045 + rng() * 0.11;
      const sx = c + side * (halfW - ww / 2);
      let tooth;
      if (kind === 'v') {
        tooth = new THREE.BoxGeometry(T * 0.88, hh, ww);
        setGeoColor(tooth, wallCol);
        tooth.rotateX((rng() - 0.5) * 0.6);
        tooth.translate(k * CELL, yy, sx);
      } else {
        tooth = new THREE.BoxGeometry(ww, hh, T * 0.88);
        setGeoColor(tooth, wallCol);
        tooth.rotateZ((rng() - 0.5) * 0.6);
        tooth.translate(sx, yy, k * CELL);
      }
      buckets.detail.push(tooth);
    }
  }
  for (let n = 0; n < 8; n++) {
    const along = c + (rng() - 0.5) * hole.width * 0.92;
    const hh = 0.06 + rng() * 0.16;
    const ww = 0.06 + rng() * 0.15;
    let tooth;
    if (kind === 'v') {
      tooth = new THREE.BoxGeometry(T * 0.88, hh, ww);
      setGeoColor(tooth, n % 3 === 0 ? core : wallCol);
      tooth.rotateZ((rng() - 0.5) * 0.4);
      tooth.translate(k * CELL, holeH - hh / 2 + 0.012, along);
    } else {
      tooth = new THREE.BoxGeometry(ww, hh, T * 0.88);
      setGeoColor(tooth, n % 3 === 0 ? core : wallCol);
      tooth.rotateX((rng() - 0.5) * 0.4);
      tooth.translate(along, holeH - hh / 2 + 0.012, k * CELL);
    }
    buckets.detail.push(tooth);
  }

  // Torn wallpaper strips curling off both faces of the hole.
  for (const faceSign of [-1, 1]) {
    const off = hash2(k * 7 + (faceSign > 0 ? 3 : 1), i * 5 + 2, seed ^ 0x9a11) * 0.8;
    for (let n = 0; n < 7; n++) {
      const r = hash2(k * 5 + n, i * 7 + (faceSign > 0 ? 2 : 5), (seed ^ 0x71a9) >>> 0);
      let g;
      if (n < 2) {
        const bx = (r - 0.5) * hole.width * 0.82;
        g = flapRibbon({ bx, by: holeH - 0.008, tx: 1, ty: 0, ix: 0, iy: -1, width: 0.085 + r * 0.075, len: 0.15 + r * 0.22, bend: 0.4 + r * 0.5, texOff: off + n * 0.37, shade: 0.96, segs: 5 });
      } else if (n === 2) {
        const side = r < 0.5 ? -1 : 1;
        g = flapRibbon({ bx: side * (halfW - 0.015), by: holeH * (0.58 + r * 0.26), tx: 0, ty: 1, ix: -side, iy: 0.22, width: 0.1 + r * 0.08, len: 0.15 + r * 0.17, bend: 0.9 + r, texOff: off + 0.61, shade: 0.93, segs: 5 });
      } else {
        const side = r < 0.5 ? -1 : 1;
        g = flapRibbon({ bx: side * halfW, by: 0.28 + r * (holeH - 0.55), tx: 0, ty: 1, ix: -side * 0.92, iy: (r - 0.5) * 0.4, width: 0.075 + r * 0.06, len: 0.1 + r * 0.15, bend: 1.0 + r * 0.7, texOff: off + n * 0.29, shade: 0.92, segs: 5 });
      }
      placeOnWallFace(g, kind, k, i, faceSign, c, 0.004);
      buckets.flaps.push(g);
    }
  }

  // Plaster crumbs on the carpet at the foot of the hole.
  for (let n = 0; n < 9; n++) {
    const along = c + (rng() - 0.5) * (hole.width + 0.7);
    const lat = (rng() - 0.5) * (T + 0.75);
    const s = 0.035 + rng() * 0.07;
    const piece = new THREE.BoxGeometry(s, 0.012 + rng() * 0.014, s * (0.6 + rng() * 0.7));
    setGeoColor(piece, rng() < 0.6 ? [0.72, 0.67, 0.5] : coreDark);
    piece.rotateY(rng() * TAU);
    if (kind === 'v') piece.translate(k * CELL + lat, 0.012, along);
    else piece.translate(along, 0.012, k * CELL + lat);
    buckets.detail.push(piece);
  }
}

// ---------------------------------------------------------------------------
// Special exit breach: a real tear through the exit wall into a black void
// ---------------------------------------------------------------------------

function buildBreach(layout, materials, cx, cz, group) {
  const ex = layout.exit;
  const ecx = ex.cell.x;
  const ecz = ex.cell.z;
  if (Math.floor(ecx / CHUNK_CELLS) !== cx || Math.floor(ecz / CHUNK_CELLS) !== cz) return null;
  const b = ex.breach;
  const g = new THREE.Group();
  g.name = 'breach';
  g.position.set(b.x, 0, b.z);
  g.rotation.y = b.yaw ?? Math.atan2(-b.nx, -b.nz);

  // Deep cold dark space behind the wallpaper.
  const voidPlane = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 2.95), materials.breachVoid);
  voidPlane.position.set(0, 1.22, -0.012);
  voidPlane.name = 'breachVoid';
  g.add(voidPlane);

  // Exposed lath and broken studs inside the dark behind the tear.
  const woodGeos = [];
  const addWood = (w, h, d, x, y, z, col) => {
    const geo = new THREE.BoxGeometry(w, h, d);
    setGeoColor(geo, col);
    geo.translate(x, y, z);
    woodGeos.push(geo);
  };
  addWood(0.055, 2.5, 0.036, -0.52, 1.25, -0.035, [0.15, 0.11, 0.065]);
  addWood(0.055, 2.5, 0.036, 0.49, 1.25, -0.035, [0.14, 0.1, 0.06]);
  addWood(0.05, 2.5, 0.036, -0.04, 1.25, -0.04, [0.16, 0.115, 0.07]);
  addWood(1.15, 0.065, 0.036, 0, 1.02, -0.035, [0.14, 0.1, 0.06]);
  addWood(1.15, 0.065, 0.036, 0, 2.1, -0.035, [0.15, 0.11, 0.065]);
  addWood(0.06, 0.9, 0.03, -0.26, 1.55, -0.03, [0.13, 0.095, 0.055]);
  const timber = new THREE.Mesh(mergeGeometries(woodGeos, false), materials.detail);
  timber.name = 'breachTimber';
  g.add(timber);

  // Wallpaper shell with the hole cut out of it.
  const paper = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 3.0), materials.breach);
  paper.position.set(0, 1.451, 0.012);
  paper.renderOrder = 3;
  paper.name = 'breachPaper';
  g.add(paper);

  // Curled strips of the torn wallpaper around the rim, peeling into the room.
  const parts = [];
  const N = 15;
  for (let n = 0; n < N; n++) {
    const a = (n / N) * TAU + (hash2(n, 3, 91) - 0.5) * 0.3;
    const rx = 0.6 + hash2(n, 5, 13) * 0.07;
    const ry = 0.74 + hash2(n, 9, 23) * 0.09;
    const nx = Math.cos(a), ny = Math.sin(a);
    const r = hash2(n, 7, 41);
    const r2 = hash2(n, 11, 57);
    parts.push(flapRibbon({
      bx: nx * rx, by: ny * ry,
      tx: -ny, ty: nx,
      ix: -nx, iy: -ny,
      width: 0.15 + r * 0.16,
      len: 0.2 + r2 * 0.26,
      bend: 1.15 + r * 1.15,
      droop: ny > 0.15 ? 0.1 + r2 * 0.18 : 0,
      texOff: r * 0.9, shade: 0.92 + r2 * 0.1, segs: 7,
    }));
  }
  // Long strips hanging down across the top of the opening.
  const hang = [
    [-0.34, 0.64, 0.1, 0.62, 0.5], [-0.12, 0.72, 0.085, 0.8, 0.38],
    [0.14, 0.69, 0.115, 0.72, 0.46], [0.35, 0.6, 0.08, 0.52, 0.56],
  ];
  for (const [hx, hy, w, len, bend] of hang) {
    parts.push(flapRibbon({
      bx: hx, by: hy, tx: 1, ty: 0, ix: 0, iy: -1,
      width: w, len, bend, cup: 0.045, texOff: hx + 0.5, shade: 0.97, segs: 9,
    }));
  }
  const flapsGeo = mergeGeometries(parts, false);
  flapsGeo.translate(0, 1.22, 0);
  const flaps = new THREE.Mesh(flapsGeo, materials.breachFlap);
  flaps.name = 'breachFlaps';
  g.add(flaps);

  // Torn scraps and plaster crumbs on the carpet in front of the wall.
  const crumbs = [];
  const crumbCols = [[0.7, 0.66, 0.47], [0.56, 0.5, 0.36], [0.62, 0.57, 0.4], [0.48, 0.4, 0.26]];
  for (let n = 0; n < 22; n++) {
    const r = hash2(n, 4, 71);
    const r2 = hash2(n, 8, 37);
    const w = 0.05 + r * 0.15;
    const d = 0.04 + r2 * 0.12;
    const geo = new THREE.BoxGeometry(w, 0.01 + r2 * 0.012, d);
    setGeoColor(geo, crumbCols[n % crumbCols.length]);
    geo.rotateY(r * TAU);
    geo.translate((r2 - 0.5) * 1.9, 0.012, 0.03 + r * 0.75);
    crumbs.push(geo);
  }
  const crumbMesh = new THREE.Mesh(mergeGeometries(crumbs, false), materials.detail);
  crumbMesh.name = 'breachDebris';
  g.add(crumbMesh);

  group.add(g);
  return g;
}

// ---------------------------------------------------------------------------
// Manila Room furniture
// ---------------------------------------------------------------------------

function buildManilaFurniture(buckets, layout, cx, cz) {
  const m = layout.manila;
  if (!m) return;
  if (Math.floor(m.cell.x / CHUNK_CELLS) !== cx || Math.floor(m.cell.z / CHUNK_CELLS) !== cz) return;
  const { table } = m;
  const wood = [0.54, 0.38, 0.21];
  const woodDark = [0.37, 0.25, 0.13];
  const topY = table.h - 0.025;
  buckets.trim.push(makeWorldBox([table.w, 0.05, table.d], wood, table.x, topY, table.z));
  const legH = table.h - 0.05;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const lx = table.x + sx * (table.w / 2 - 0.07);
      const lz = table.z + sz * (table.d / 2 - 0.07);
      buckets.trim.push(makeWorldBox([0.065, legH, 0.065], woodDark, lx, legH / 2, lz));
    }
  }
  // Apron rails under the top.
  buckets.trim.push(makeWorldBox([table.w - 0.12, 0.09, 0.03], woodDark, table.x, topY - 0.07, table.z - table.d / 2 + 0.07));
  buckets.trim.push(makeWorldBox([table.w - 0.12, 0.09, 0.03], woodDark, table.x, topY - 0.07, table.z + table.d / 2 - 0.07));
  // A plain wooden chair tucked beside the table, visual only, near the wall.
  const chairX = table.x + (table.w > table.d ? table.w / 2 + 0.42 : 0.0);
  const chairZ = table.z + (table.w > table.d ? 0.0 : table.d / 2 + 0.42);
  buckets.trim.push(makeWorldBox([0.44, 0.045, 0.44], wood, chairX, 0.46, chairZ));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      buckets.trim.push(makeWorldBox([0.045, 0.46, 0.045], woodDark, chairX + sx * 0.18, 0.23, chairZ + sz * 0.18));
    }
  }
  buckets.trim.push(makeWorldBox([0.44, 0.5, 0.045], wood, chairX, 0.72, chairZ + 0.2));
  buckets.trim.push(makeWorldBox([0.36, 0.34, 0.02], woodDark, chairX, 0.72, chairZ + 0.175));
  // Two old cardboard boxes stacked in a corner.
  const bx = table.x - (table.w > table.d ? table.w / 2 + 0.18 : 0.25);
  const bz = table.z + (table.w > table.d ? 0.1 : table.d / 2 + 0.18);
  buckets.detail.push(makeWorldBox([0.52, 0.36, 0.42], [0.36, 0.27, 0.16], bx, 0.18, bz, 0.2));
  buckets.detail.push(makeWorldBox([0.38, 0.26, 0.32], [0.41, 0.31, 0.19], bx + 0.04, 0.49, bz - 0.02, -0.28));
}

// ---------------------------------------------------------------------------
// Ceiling vents & square pillars
// ---------------------------------------------------------------------------

function addCeilingVent(buckets, px, pz, rot) {
  const y = WALL_H - 0.034;
  const fw = rot === 0 ? 0.58 : 0.38;
  const fd = rot === 0 ? 0.38 : 0.58;
  buckets.grid.push(makeWorldBox([fw, 0.022, fd], DETAIL_COLORS.ventFrame, px, y, pz));
  buckets.grid.push(makeWorldBox([fw - 0.09, 0.012, fd - 0.09], DETAIL_COLORS.ventDark, px, y - 0.014, pz));
  for (let i = 0; i < 5; i++) {
    const t = (i + 0.5) / 5 - 0.5;
    if (rot === 0) buckets.grid.push(makeWorldBox([fw - 0.11, 0.012, 0.024], DETAIL_COLORS.ventFrame, px, y - 0.023, pz + t * (fd - 0.12)));
    else buckets.grid.push(makeWorldBox([0.024, 0.012, fd - 0.11], DETAIL_COLORS.ventFrame, px + t * (fw - 0.12), y - 0.023, pz));
  }
}

// ---------------------------------------------------------------------------
// Extra room dressing: crate store, flooded room
// ---------------------------------------------------------------------------

function buildStorageProps(buckets, layout, cx, cz, seed) {
  const room = layout.storage;
  if (!room || !room.boxes) return;
  const tape = [0.6, 0.49, 0.31];
  for (const b of room.boxes) {
    if (Math.floor(b.x / CHUNK) !== cx || Math.floor(b.z / CHUNK) !== cz) continue;
    const h = hash2(Math.round(b.x * 10), Math.round(b.z * 10), seed ^ 0x57a9);
    const card = [0.4 + h * 0.07, 0.29 + h * 0.05, 0.165 + h * 0.03];
    const cardDark = [card[0] * 0.76, card[1] * 0.76, card[2] * 0.76];
    const w = b.w, d = b.d, bh = b.h;
    buckets.detail.push(makeWorldBox([w * 0.94, bh, d * 0.94], card, b.x, bh / 2, b.z, b.yaw));
    // Slightly proud lid and packing tape seam.
    buckets.detail.push(makeWorldBox([w, 0.028, d], cardDark, b.x, bh - 0.014, b.z, b.yaw));
    buckets.detail.push(makeWorldBox([w * 0.96, 0.006, 0.085], tape, b.x, bh + 0.004, b.z, b.yaw + 0.02));
    // Flap gaps on the visible faces.
    buckets.detail.push(makeWorldBox([w * 0.94 + 0.006, bh * 0.62, 0.012], cardDark, b.x, bh * 0.55, b.z + d * 0.47, b.yaw));
  }
}

function buildWetProps(buckets, layout, cx, cz, seed, missingSet) {
  const room = layout.wet;
  if (!room) return;
  const { center, awayX, awayZ, px, pz } = room;
  const cellCx = Math.floor(center.x / CELL);
  const cellCz = Math.floor(center.z / CELL);
  if (Math.floor(cellCx / CHUNK_CELLS) !== cx || Math.floor(cellCz / CHUNK_CELLS) !== cz) return;
  const hx = center.x + awayX * 1.12 + px * 1.12;
  const hz = center.z + awayZ * 1.12 + pz * 1.12;
  // Knock out a 2x2 block of ceiling tiles centred on the leak.
  const g0x = Math.round(hx / TILE) - 1;
  const g0z = Math.round(hz / TILE) - 1;
  for (let ox = 0; ox < 2; ox++) for (let oz = 0; oz < 2; oz++) missingSet.add(`${g0x + ox},${g0z + oz}`);
  const cxW = (g0x + 1) * TILE;
  const czW = (g0z + 1) * TILE;
  // Dark plenum above the gap.
  const plenum = new THREE.PlaneGeometry(TILE * 2.0, TILE * 2.0);
  plenum.rotateX(Math.PI / 2);
  plenum.translate(cxW, WALL_H + 0.46, czW);
  buckets.void.push(plenum);
  // Plenum side walls (rough dark box interior) so the gap has visible depth.
  for (const s of [-1, 1]) {
    buckets.detail.push(makeWorldBox([TILE * 2.0, 0.46, 0.02], [0.07, 0.06, 0.05], cxW, WALL_H + 0.23, czW + s * TILE));
    buckets.detail.push(makeWorldBox([0.02, 0.46, TILE * 2.0], [0.07, 0.06, 0.05], cxW + s * TILE, WALL_H + 0.23, czW));
  }
  // Bent pipe and a dripping cable coming down through the leak.
  const pipe = new THREE.CylinderGeometry(0.045, 0.045, 0.62, 10);
  setGeoColor(pipe, [0.2, 0.17, 0.13]);
  pipe.rotateZ(0.26);
  pipe.translate(cxW - 0.12, WALL_H - 0.1, czW + 0.08);
  buckets.detail.push(pipe);
  const cable = new THREE.BoxGeometry(0.028, 0.52, 0.028);
  setGeoColor(cable, DETAIL_COLORS.cable);
  cable.rotateZ(-0.2);
  cable.rotateX(0.15);
  cable.translate(cxW + 0.16, WALL_H - 0.06, czW - 0.1);
  buckets.detail.push(cable);
  // Broken tile lips hanging around the gap.
  const rng = mulberry32((hash2(cx * 3 + 2, cz * 5 + 4, (seed ^ 0x77e7) >>> 0) * 4294967295) >>> 0);
  for (let n = 0; n < 5; n++) {
    const side = n % 4;
    const along = (rng() - 0.5) * TILE * 1.5;
    const wTile = 0.22 + rng() * 0.26;
    const droop = 0.16 + rng() * 0.42;
    let lip;
    if (side === 0 || side === 2) {
      lip = new THREE.BoxGeometry(wTile, 0.02, 0.24 + rng() * 0.14);
      setGeoColor(lip, [0.8, 0.775, 0.68]);
      lip.rotateX((side === 0 ? 1 : -1) * droop * 0.45);
      lip.translate(cxW + along, WALL_H - 0.025 - Math.sin(droop) * 0.09, czW + (side === 0 ? -1 : 1) * (TILE - 0.05));
    } else {
      lip = new THREE.BoxGeometry(0.24 + rng() * 0.14, 0.02, wTile);
      setGeoColor(lip, [0.78, 0.755, 0.66]);
      lip.rotateZ((side === 1 ? 1 : -1) * droop * 0.45);
      lip.translate(cxW + (side === 1 ? 1 : -1) * (TILE - 0.05), WALL_H - 0.025 - Math.sin(droop) * 0.09, czW + along);
    }
    buckets.detail.push(lip);
  }
  // Fallen ceiling panel lying in the water below, a little tilted.
  const fallen = new THREE.BoxGeometry(0.64, 0.024, 0.62);
  setGeoColor(fallen, [0.79, 0.765, 0.655]);
  fallen.rotateY(0.5);
  fallen.rotateZ(0.055);
  fallen.translate(cxW - 0.18, 0.075, czW - 0.1);
  buckets.detail.push(fallen);
  // A big pool under the drip.
  addPuddle(buckets, cxW, czW, 0.95, 0.82, 1.3, 0.0125);
}

function buildPillars(buckets, layout, cx, cz) {
  const pillars = layout.pillars;
  if (!pillars || !pillars.length) return;
  const tint = WALL_TINTS.normal;
  const H = WALL_H;
  for (const p of pillars) {
    // Single owner: the chunk whose 16 m tile contains the pillar centre.
    if (Math.floor(p.x / CHUNK) !== cx || Math.floor(p.z / CHUNK) !== cz) continue;
    const half = p.half;
    const faces = [
      { nx: 0, nz: 1, yaw: 0 },
      { nx: 0, nz: -1, yaw: Math.PI },
      { nx: 1, nz: 0, yaw: Math.PI / 2 },
      { nx: -1, nz: 0, yaw: -Math.PI / 2 },
    ];
    faces.forEach((f, fi) => {
      const geo = new THREE.PlaneGeometry(half * 2, H, 2, 3);
      const pos = geo.attributes.position;
      const uv = geo.attributes.uv;
      const uOff = hash2(p.gx * 3 + fi, p.gz * 5 + 2, (layout.seed ^ 0x51f15e) >>> 0) * 2.0;
      for (let i = 0; i < pos.count; i++) {
        uv.setXY(i, uOff + (pos.getX(i) + half) / TEX_SCALE, pos.getY(i) / TEX_SCALE);
      }
      const colors = new Float32Array(pos.count * 3);
      for (let i = 0; i < pos.count; i++) {
        const lx = pos.getX(i) / (half * 2) + 0.5;
        const ny = clamp(pos.getY(i) / H + 0.5, 0, 1);
        const ao = (1 - 0.13 * Math.pow(1 - ny, 2.4) - 0.14 * Math.pow(ny, 6)) * (1 - 0.06 * (Math.pow(1 - lx, 4) + Math.pow(lx, 4)));
        colors[i * 3] = tint[0] * ao;
        colors[i * 3 + 1] = tint[1] * ao;
        colors[i * 3 + 2] = tint[2] * ao;
      }
      geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      geo.rotateY(f.yaw);
      geo.translate(p.x + f.nx * (half + 0.002), H / 2, p.z + f.nz * (half + 0.002));
      buckets.walls.normal.push(geo);
    });
    const col = trimColorFor('normal');
    buckets.trim.push(makeWorldBox([half * 2 + 0.09, BASE_H, half * 2 + 0.09], col, p.x, BASE_H / 2, p.z));
    buckets.trim.push(makeWorldBox([half * 2 + 0.125, 0.028, half * 2 + 0.125], [col[0] * 1.07, col[1] * 1.07, col[2] * 1.07], p.x, BASE_H + 0.014, p.z));
    // Plain cream cap where the pillar meets the ceiling grid.
    buckets.trim.push(makeWorldBox([half * 2 + 0.05, 0.07, half * 2 + 0.05], [0.66, 0.63, 0.53], p.x, WALL_H - 0.035, p.z));
  }
}

// ---------------------------------------------------------------------------
// Chunk assembly
// ---------------------------------------------------------------------------

export function buildChunkGroup(world, cx, cz) {
  const { layout, materials, seed } = world;
  const buckets = makeBuckets();
  const X0 = cx * CHUNK;
  const Z0 = cz * CHUNK;
  const cellX0 = cx * CHUNK_CELLS;
  const cellZ0 = cz * CHUNK_CELLS;
  const group = new THREE.Group();
  group.name = `chunk:${cx},${cz}`;
  group.matrixAutoUpdate = false;

  // 1. Collect fixtures and footprints.
  const fixtures = [];
  const footprints = [];
  for (let dz = 0; dz < CHUNK_CELLS; dz++) {
    for (let dx = 0; dx < CHUNK_CELLS; dx++) {
      const cellFixtures = layout.fixturesForCell(cellX0 + dx, cellZ0 + dz);
      for (const f of cellFixtures) {
        fixtures.push(f);
        const hx = (f.rot === 0 ? FIX_LONG : FIX_SHORT) + 0.05;
        const hz = (f.rot === 0 ? FIX_SHORT : FIX_LONG) + 0.05;
        footprints.push({ minX: f.x - hx, maxX: f.x + hx, minZ: f.z - hz, maxZ: f.z + hz });
      }
    }
  }

  // 2. Broken ceiling tiles: a single missing panel or a torn 2x2 gap, rarely
  // and away from the opening corridor. Includes dark plenum, dangling cable,
  // a bent grid runner and one sagging tile lip.
  const missingSet = new Set();
  const nTiles = Math.round(CHUNK / TILE);
  const holeSeed = hash2(cx, cz, (seed ^ 0x6c8e9cf5) >>> 0);
  if (holeSeed < 0.2) {
    const ix = 2 + Math.floor(hash2(cx * 3, cz * 5 + 1, seed ^ 0xa54ff53a) * (nTiles - 5));
    const iz = 2 + Math.floor(hash2(cx * 7 + 2, cz * 3, seed ^ 0x510e527f) * (nTiles - 5));
    const tx = X0 + ix * TILE + TILE / 2;
    const tz = Z0 + iz * TILE + TILE / 2;
    const ccx = Math.floor(tx / CELL);
    const ccz = Math.floor(tz / CELL);
    const idx = layout.routeAt(ccx, ccz);
    const type = layout.cellType(ccx, ccz);
    const allowed = type === 'normal' || type === 'spawn' || type === 'lobby';
    if (allowed && (idx === undefined || idx >= 6)) {
      let blocked = false;
      for (const f of footprints) {
        if (tx > f.minX - 0.65 && tx < f.maxX + 0.65 && tz > f.minZ - 0.65 && tz < f.maxZ + 0.65) blocked = true;
      }
      if (!blocked) {
        const shape = Math.floor(hash2(ix, iz, seed ^ 0x1f83d9ab) * 4);
        const cells = [[0, 0]];
        if (shape === 1) cells.push([1, 0], [0, 1]);
        else if (shape === 2) cells.push([1, 0], [0, 1], [1, 1]);
        else if (shape === 3) cells.push([hash2(ix, iz, 77) > 0.5 ? 1 : 0, hash2(ix, iz, 78) > 0.5 ? 1 : 0]);
        const uniq = new Set();
        for (const [ox, oz] of cells) uniq.add(`${X0 / TILE + ix + ox},${Z0 / TILE + iz + oz}`);
        for (const k of uniq) missingSet.add(k);
        let minOx = 0, maxOx = 0, minOz = 0, maxOz = 0;
        for (const [ox, oz] of cells) { minOx = Math.min(minOx, ox); maxOx = Math.max(maxOx, ox); minOz = Math.min(minOz, oz); maxOz = Math.max(maxOz, oz); }
        const gw = (maxOx - minOx + 1) * TILE;
        const gd = (maxOz - minOz + 1) * TILE;
        const gx = tx + (minOx + maxOx) * TILE / 2;
        const gz = tz + (minOz + maxOz) * TILE / 2;
        const vg = new THREE.PlaneGeometry(gw + 0.02, gd + 0.02);
        vg.rotateX(Math.PI / 2);
        vg.translate(gx, WALL_H + 0.34, gz);
        buckets.void.push(vg);
        // Plenum side walls give the dark gap some depth.
        for (const s of [-1, 1]) {
          buckets.detail.push(makeWorldBox([gw, 0.34, 0.018], [0.06, 0.055, 0.045], gx, WALL_H + 0.17, gz + s * gd / 2));
          buckets.detail.push(makeWorldBox([0.018, 0.34, gd], [0.06, 0.055, 0.045], gx + s * gw / 2, WALL_H + 0.17, gz));
        }
        const len = 0.5 + hash2(ix, iz, 7) * 0.45;
        const cable = new THREE.BoxGeometry(0.035, len, 0.035);
        setGeoColor(cable, DETAIL_COLORS.cable);
        cable.rotateZ(0.18 + hash2(ix, iz, 9) * 0.25);
        cable.translate(gx + 0.06, WALL_H - len / 2 + 0.16, gz + 0.08);
        buckets.detail.push(cable);
        const runner = new THREE.BoxGeometry(0.03, 0.55, 0.03);
        setGeoColor(runner, [0.66, 0.63, 0.54]);
        runner.rotateX(0.6);
        runner.translate(gx - gw * 0.25, WALL_H - 0.2, gz);
        buckets.detail.push(runner);
        const lipSide = hash2(ix, iz, 13) < 0.5 ? 1 : -1;
        const lip = new THREE.BoxGeometry(TILE * 0.9, 0.022, TILE * 0.8);
        setGeoColor(lip, [0.79, 0.765, 0.66]);
        lip.rotateX(lipSide * 0.5);
        lip.translate(gx - gw * 0.25, WALL_H - 0.075, gz + lipSide * (gd * 0.5 + 0.06));
        buckets.detail.push(lip);
      }
    }
  }

  // 2b. Ceiling return-air vents in open rooms.
  for (let dz = 0; dz < CHUNK_CELLS; dz++) {
    for (let dx = 0; dx < CHUNK_CELLS; dx++) {
      const cx = cellX0 + dx;
      const cz = cellZ0 + dz;
      const type = layout.cellType(cx, cz);
      if (type !== 'normal' && type !== 'spawn' && type !== 'lobby' && type !== 'arch' && type !== 'exit') continue;
      const vr = hash2(cx * 5 + 1, cz * 7 + 3, (seed ^ 0x51f15e) >>> 0);
      if (vr > 0.24) continue;
      const corner = Math.floor(hash2(cx * 3 + 2, cz * 3 + 5, (seed ^ 0x1b03) >>> 0) * 4) % 4;
      const px = cx * CELL + ((corner & 1) ? 3.0 : 1.0);
      const pz = cz * CELL + ((corner & 2) ? 3.0 : 1.0);
      if (missingSet.has(`${Math.floor(px / TILE)},${Math.floor(pz / TILE)}`)) continue;
      const rot = hash2(cx + 7, cz + 11, (seed ^ 0x7a11) >>> 0) < 0.5 ? 0 : 1;
      addCeilingVent(buckets, px, pz, rot);
    }
  }

  // 2c. Flooded room: a 2x2 ceiling leak with pipe, cable, broken lips and a
  // fallen panel. Adds its tiles to missingSet before the ceiling is built.
  buildWetProps(buckets, layout, cx, cz, seed, missingSet);

  // 3. Floor & ceiling shell.
  buildFloor(buckets, layout, seed, X0, Z0);
  buildTilesRaw(buckets, layout, seed, X0, Z0, cellX0, cellZ0, footprints, missingSet);
  buildGrid(buckets, layout, seed, X0, Z0);

  // 4. Fixtures: frames + diffusers.
  const panelGeos = [];
  for (const f of fixtures) {
    const redTint = f.mode === 3 ? 0.72 : f.mode === 4 ? 0.9 : 1;
    buildFixtureFrame(buckets, f.x, f.z, f.rot, redTint);
  }
  buildPanelRaw(panelGeos, fixtures);

  // 5. Floor dressing.
  for (let dz = 0; dz < CHUNK_CELLS; dz++) {
    for (let dx = 0; dx < CHUNK_CELLS; dx++) {
      dressFloorCell(buckets, layout, seed, cellX0 + dx, cellZ0 + dz);
    }
  }

  // 6. Walls. Each edge is owned by the chunk containing its midpoint.
  for (let k = cx * CHUNK_CELLS; k < cx * CHUNK_CELLS + CHUNK_CELLS; k++) {
    for (let i = cz * CHUNK_CELLS; i < cz * CHUNK_CELLS + CHUNK_CELLS; i++) {
      const portal = layout.portalAt('v', k, i);
      const open = layout.isOpenEdge('v', k, i);
      const hole = open && !portal ? layout.holeAt('v', k, i) : null;
      if (!open && !portal) buildClosedWall(buckets, world, 'v', k, i);
      else if (portal && open) buildPortal(buckets, world, 'v', k, i, portal);
      else if (hole) buildHoleWall(buckets, world, 'v', k, i, hole);
    }
  }
  for (let k = cz * CHUNK_CELLS; k < cz * CHUNK_CELLS + CHUNK_CELLS; k++) {
    for (let i = cx * CHUNK_CELLS; i < cx * CHUNK_CELLS + CHUNK_CELLS; i++) {
      const portal = layout.portalAt('h', k, i);
      const open = layout.isOpenEdge('h', k, i);
      const hole = open && !portal ? layout.holeAt('h', k, i) : null;
      if (!open && !portal) buildClosedWall(buckets, world, 'h', k, i);
      else if (portal && open) buildPortal(buckets, world, 'h', k, i, portal);
      else if (hole) buildHoleWall(buckets, world, 'h', k, i, hole);
    }
  }

  buildManilaFurniture(buckets, layout, cx, cz);
  buildStorageProps(buckets, layout, cx, cz, seed);
  buildPillars(buckets, layout, cx, cz);

  // 7. Merge buckets into meshes.
  const meshRefs = [];
  const add = (geos, material, name) => {
    const mesh = addMerged(group, geos, material, name);
    if (mesh) meshRefs.push(mesh);
  };
  add(buckets.floor, materials.floor, 'floor');
  add(buckets.tiles, materials.ceiling, 'ceiling');
  add(buckets.grid, materials.grid, 'grid');
  add(buckets.trim, materials.trim, 'trim');
  add(buckets.detail, materials.detail, 'detail');
  for (const key of ['normal', 'arch', 'red', 'manila']) {
    add(buckets.walls[key], materials.walls[key], `walls:${key}`);
  }
  add(buckets.decals, materials.decals, 'decals');
  add(buckets.puddles, materials.puddle, 'puddles');
  add(buckets.void, materials.void, 'void');
  add(buckets.flaps, materials.breachFlap, 'flaps');

  if (panelGeos.length) {
    const mergedPanels = mergeGeometries(panelGeos, false);
    if (mergedPanels) {
      const panelMesh = new THREE.Mesh(mergedPanels, materials.panels);
      panelMesh.name = 'panels';
      panelMesh.frustumCulled = true;
      panelMesh.renderOrder = 1;
      group.add(panelMesh);
      meshRefs.push(panelMesh);
    }
    for (const pg of panelGeos) pg.dispose();
  }

  const breach = buildBreach(layout, materials, cx, cz, group);

  // Order transparent surfaces after opaque geometry.
  for (const mesh of meshRefs) {
    if (mesh.name === 'decals') mesh.renderOrder = 3;
    if (mesh.name === 'puddles') mesh.renderOrder = 4;
  }

  return {
    cx, cz,
    group,
    fixtures,
    breach,
    disposables: meshRefs.map((m) => m.geometry),
  };
}
