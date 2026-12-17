import * as THREE from 'three';
import { hash2, mulberry32, TAU } from '../core/utils.js';
import {
  CELL, CHUNK, WALL_H, C, TINTS1, FLOOR_TINTS1, addCrate, boxGeo, rodGeo, pipeGeo, sphereGeo, decalGeo,
  puddleGeo, mistGeo, buildPanel1, facePoint,
} from './l1Kit.js';
import { addExitSignMesh } from './l1Walls.js';

// Floor & ceiling slabs, structural dressing, pipes, signs and strip lights.

export function buildFloor1(buckets, world, cx, cz) {
  const { layout } = world;
  const cellX0 = cx * 4, cellZ0 = cz * 4;
  for (let dz = 0; dz < 4; dz++) {
    for (let dx = 0; dx < 4; dx++) {
      const ccx = cellX0 + dx, ccz = cellZ0 + dz;
      const type = layout.cellType(ccx, ccz);
      if (type === 'void') continue;
      const x0 = ccx * CELL, z0 = ccz * CELL;
      const g = new THREE.PlaneGeometry(CELL, CELL, 3, 3);
      g.rotateX(-Math.PI / 2);
      g.translate(x0 + CELL / 2, 0, z0 + CELL / 2);
      const pos = g.attributes.position, uv = g.attributes.uv;
      const tint = FLOOR_TINTS1[type] || FLOOR_TINTS1.hall;
      const colors = new Float32Array(pos.count * 3);
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i), z = pos.getZ(i);
        uv.setXY(i, x / CELL, z / CELL);
        const ao = floorOcclusion1(layout, x, z);
        colors[i * 3] = tint[0] * ao;
        colors[i * 3 + 1] = tint[1] * ao;
        colors[i * 3 + 2] = tint[2] * ao;
      }
      g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      buckets.floor.push(g);
    }
  }
}

export function floorOcclusion1(layout, x, z) {
  const R = 1.25;
  let occ = 0;
  const kx0 = Math.floor(x / CELL), kz0 = Math.floor(z / CELL);
  for (let k = kx0; k <= kx0 + 1; k++) {
    const d = Math.abs(x - k * CELL);
    if (d >= R) continue;
    for (let i = kz0 - 1; i <= kz0 + 1; i++) {
      const a = layout.isOpenEdge('v', k, i);
      const b = layout.holeAt('v', k, i);
      if (a) continue;
      // Holes still darken the floor a little at their edges.
      const zc = Math.max(i * CELL, Math.min(z, (i + 1) * CELL));
      const dd = Math.hypot(d, z - zc);
      if (dd < R) occ = Math.max(occ, (b ? 0.5 : 1) * (1 - dd / R));
    }
  }
  for (let k = kz0; k <= kz0 + 1; k++) {
    const d = Math.abs(z - k * CELL);
    if (d >= R) continue;
    for (let i = kx0 - 1; i <= kx0 + 1; i++) {
      const a = layout.isOpenEdge('h', k, i);
      const b = layout.holeAt('h', k, i);
      if (a) continue;
      const xc = Math.max(i * CELL, Math.min(x, (i + 1) * CELL));
      const dd = Math.hypot(d, x - xc);
      if (dd < R) occ = Math.max(occ, (b ? 0.5 : 1) * (1 - dd / R));
    }
  }
  return 1 - 0.34 * Math.pow(occ, 1.5);
}

export function buildCeiling1(buckets, world, cx, cz) {
  const { layout } = world;
  const cellX0 = cx * 4, cellZ0 = cz * 4;
  for (let dz = 0; dz < 4; dz++) {
    for (let dx = 0; dx < 4; dx++) {
      const ccx = cellX0 + dx, ccz = cellZ0 + dz;
      const type = layout.cellType(ccx, ccz);
      if (type === 'void') continue;
      const x0 = ccx * CELL, z0 = ccz * CELL;
      const g = new THREE.PlaneGeometry(CELL, CELL, 1, 1);
      g.rotateX(Math.PI / 2);
      g.translate(x0 + CELL / 2, WALL_H, z0 + CELL / 2);
      const pos = g.attributes.position, uv = g.attributes.uv;
      const tint = TINTS1[type] || TINTS1.hall;
      const m = 0.78;
      const colors = new Float32Array(pos.count * 3);
      for (let i = 0; i < pos.count; i++) {
        uv.setXY(i, pos.getX(i) / 3.0, pos.getZ(i) / 3.0);
        const edge = 1 - 0.1 * (Math.abs(pos.getX(i) - (x0 + 2)) > 1.9 || Math.abs(pos.getZ(i) - (z0 + 2)) > 1.9 ? 1 : 0);
        colors[i * 3] = tint[0] * m * edge;
        colors[i * 3 + 1] = tint[1] * m * edge;
        colors[i * 3 + 2] = tint[2] * m * edge;
      }
      g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      buckets.ceil.push(g);
    }
  }
}

export function buildPillars1(buckets, world, cx, cz) {
  const { layout, seed } = world;
  for (const p of layout.pillars || []) {
    if (Math.floor(p.x / CHUNK) !== cx || Math.floor(p.z / CHUNK) !== cz) continue;
    const half = p.half, H = WALL_H;
    const tint = TINTS1.hall;
    const faces = [
      { nx: 0, nz: 1, yaw: 0 }, { nx: 0, nz: -1, yaw: Math.PI },
      { nx: 1, nz: 0, yaw: Math.PI / 2 }, { nx: -1, nz: 0, yaw: -Math.PI / 2 },
    ];
    faces.forEach((f, fi) => {
      const g = new THREE.PlaneGeometry(half * 2, H, 2, 3);
      const pos = g.attributes.position, uv = g.attributes.uv;
      const uOff = hash2(fi + 3, Math.round(p.x) + fi, (seed ^ 0x51f15e) >>> 0) * 2.0;
      const colors = new Float32Array(pos.count * 3);
      for (let i = 0; i < pos.count; i++) {
        uv.setXY(i, uOff + (pos.getX(i) + half) / 2.0, (pos.getY(i) + H / 2) / 2.0);
        const lx = pos.getX(i) / (half * 2) + 0.5;
        const ny = Math.max(0, Math.min(1, pos.getY(i) / H + 0.5));
        const ao = (1 - 0.16 * Math.pow(1 - ny, 2.4) - 0.14 * Math.pow(ny, 6)) * (1 - 0.07 * (Math.pow(1 - lx, 4) + Math.pow(lx, 4)));
        colors[i * 3] = tint[0] * ao; colors[i * 3 + 1] = tint[1] * ao; colors[i * 3 + 2] = tint[2] * ao;
      }
      g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      g.rotateY(f.yaw);
      g.translate(p.x + f.nx * (half + 0.002), H / 2, p.z + f.nz * (half + 0.002));
      buckets.wall.push(g);
      // Hazard stripes painted around the pillar at waist height.
      if (fi < 4) {
        const dx = f.nx * (half + 0.006), dz = f.nz * (half + 0.006);
        buckets.decals.push(decalGeo(4, half * 1.84, 0.24, p.x + dx, 0.98, p.z + dz, f.yaw, [1, 1, 1]));
        buckets.decals.push(decalGeo(11, half * 1.9, 1.3, p.x + dx, 2.0, p.z + dz, f.yaw));
      }
    });
    buckets.detail.push(boxGeo(half * 2 + 0.08, 0.14, half * 2 + 0.08, p.x, 0.07, p.z, C.plinth));
    buckets.detail.push(boxGeo(half * 2 + 0.07, 0.1, half * 2 + 0.07, p.x, WALL_H - 0.05, p.z, C.concreteDark));
    // A couple of bent starter bars at the foot of some pillars.
    const r = hash2(Math.round(p.x), Math.round(p.z), (seed ^ 0x77d1) >>> 0);
    if (r < 0.5) {
      buckets.metal.push(rodGeo(p.x + half + 0.02, 0.0, p.z + 0.3, p.x + half + 0.22, 0.34, p.z + 0.36, 0.013, C.rebar, 6));
      buckets.metal.push(rodGeo(p.x - half - 0.02, 0.0, p.z - 0.2, p.x - half - 0.18, 0.28, p.z - 0.3, 0.012, C.rust, 6));
    }
  }
}

export function buildDecorCrates1(buckets, world, cx, cz) {
  for (const c of world.layout.decorCrates || []) {
    if (Math.floor(c.x / CHUNK) !== cx || Math.floor(c.z / CHUNK) !== cz) continue;
    addCrate(buckets, c.x, c.y, c.z, c.w, c.h, c.d, 0.94 + 0.1 * hash2(Math.round(c.x * 3), Math.round(c.z * 5), 17));
  }
}

export function buildHallDressing1(buckets, world, cx, cz) {
  const { layout, seed } = world;
  const cellX0 = cx * 4, cellZ0 = cz * 4;
  for (let dz = 0; dz < 4; dz++) {
    for (let dx = 0; dx < 4; dx++) {
      const ccx = cellX0 + dx, ccz = cellZ0 + dz;
      if (layout.cellType(ccx, ccz) !== 'hall') continue;
      const x0 = ccx * CELL, z0 = ccz * CELL, mx = x0 + 2, mz = z0 + 2;
      // Main concrete ceiling beam on the cell's north boundary line.
      buckets.detail.push(boxGeo(CELL, 0.22, 0.26, mx, WALL_H - 0.11, z0, C.concreteDark));
      buckets.detail.push(boxGeo(0.2, 0.14, CELL, x0 + ((ccx + ccz) & 1 ? 2.0 : 1.0), WALL_H - 0.07, mz, C.concreteDark.map((v) => v * 0.9)));
      // Long service conduits running east-west, row by row.
      const rowR = hash2(0, ccz, (seed ^ 0x3d1f2a) >>> 0);
      if (rowR < 0.5) buckets.metal.push(pipeGeo('x', mx, WALL_H - 0.3, mz + 1.15, CELL, 0.034, C.pipe, 6));
      if (rowR > 0.78) buckets.metal.push(pipeGeo('x', mx, WALL_H - 0.27, mz - 1.2, CELL, 0.03, [0.36, 0.14, 0.1], 6));
      // Starter bars poking up from the slab here and there.
      const r = hash2(ccx, ccz, (seed ^ 0x5c1e) >>> 0);
      if (r < 0.15) {
        const px = x0 + 0.8 + r * 2.4, pz = z0 + 1.0 + ((r * 7.13) % 1) * 2.0;
        buckets.metal.push(rodGeo(px, 0.0, pz, px + 0.08, 0.3 + r * 0.25, pz + 0.05, 0.013, C.rebar, 6));
        buckets.metal.push(rodGeo(px + 0.14, 0.0, pz - 0.05, px + 0.16, 0.22 + r * 0.2, pz - 0.14, 0.011, C.rust, 6));
      }
    }
  }
}

export function buildCorridorDressing1(buckets, world, cx, cz) {
  const { layout, seed } = world;
  const cellX0 = cx * 4, cellZ0 = cz * 4;
  for (let dz = 0; dz < 4; dz++) {
    for (let dx = 0; dx < 4; dx++) {
      const ccx = cellX0 + dx, ccz = cellZ0 + dz;
      const type = layout.cellType(ccx, ccz);
      if (type !== 'corridor' && type !== 'exit2') continue;
      const x0 = ccx * CELL, z0 = ccz * CELL, mx = x0 + 2, mz = z0 + 2;
      const alongX = layout.isOpenEdge('v', ccx, ccz) || layout.isOpenEdge('v', ccx + 1, ccz);
      const isExit2 = type === 'exit2';
      const dens = isExit2 ? 1 : (ccz >= 5 && ccx === 11 ? 0.6 : 0);
      const r = hash2(ccx, ccz, (seed ^ 0x6a09e667) >>> 0);
      // Ceiling pipe runs along the corridor axis.
      const pipes = isExit2
        ? [
            { off: -1.15, y: WALL_H - 0.24, r: 0.07, col: C.pipeTeal },
            { off: -0.93, y: WALL_H - 0.4, r: 0.04, col: C.pipeRust },
            { off: 0.35, y: WALL_H - 0.2, r: 0.06, col: C.pipe },
            { off: 0.58, y: WALL_H - 0.34, r: 0.034, col: C.steelLight },
            { off: 1.22, y: WALL_H - 0.23, r: 0.05, col: C.pipe },
          ]
        : r < dens
          ? [{ off: -1.1, y: WALL_H - 0.22, r: 0.05, col: C.pipe }, { off: 0.72, y: WALL_H - 0.17, r: 0.038, col: C.pipeRust }, { off: 0.9, y: WALL_H - 0.28, r: 0.045, col: C.pipeTeal }]
          : [{ off: -1.12, y: WALL_H - 0.22, r: 0.05, col: C.pipe }, { off: 0.76, y: WALL_H - 0.17, r: 0.038, col: C.pipeRust }];
      for (const p of pipes) {
        if (alongX) buckets.metal.push(pipeGeo('x', mx, p.y, mz + p.off, CELL, p.r, p.col, 6));
        else buckets.metal.push(pipeGeo('z', mx + p.off, p.y, mz, CELL, p.r, p.col, 6));
      }
      // Ceiling brackets holding the pipes.
      const bOff = alongX ? -0.9 : -0.9;
      if (alongX) buckets.metal.push(boxGeo(0.06, 0.05, 2.5, x0 + 0.35, WALL_H - 0.1, mz + bOff + 0.2, C.steelDark));
      else buckets.metal.push(boxGeo(2.5, 0.05, 0.06, mx + bOff + 0.2, WALL_H - 0.1, z0 + 0.35, C.steelDark));
      // A smaller pipe hugging one wall at hip height, with two clamps.
      const side = r < 0.5 ? -1 : 1;
      const wallOut = 1.83;
      const pcol = r < 0.3 ? C.pipeGreen : C.pipeRust;
      if (alongX) {
        buckets.metal.push(pipeGeo('x', mx, 1.86, mz + side * wallOut, CELL, 0.032, pcol, 6));
        for (const sx of [-1.3, 1.3]) buckets.metal.push(boxGeo(0.06, 0.1, 0.08, mx + sx, 1.86, mz + side * (wallOut + 0.05), C.steelDark));
      } else {
        buckets.metal.push(pipeGeo('z', mx + side * wallOut, 1.86, mz, CELL, 0.032, pcol, 6));
        for (const sz of [-1.3, 1.3]) buckets.metal.push(boxGeo(0.08, 0.1, 0.06, mx + side * (wallOut + 0.05), 1.86, mz + sz, C.steelDark));
      }
      // Hanging green signs at fixed corridor cells (also the green pool lights).
      const hangRow = !alongX ? false : [10, 5, -1, -6].includes(ccx);
      const hangCol = alongX ? false : [-2, 3, 7].includes(ccz);
      if (hangRow || hangCol) {
        const y = 2.72;
        addExitSignMesh(buckets, mx, y, mz, alongX ? 'x' : 'z');
        for (const s of [-0.25, 0.25]) {
          if (alongX) buckets.metal.push(rodGeo(mx + s, y + 0.15, mz, mx + s, WALL_H, mz, 0.012, C.steelDark, 5));
          else buckets.metal.push(rodGeo(mx, y + 0.15, mz + s, mx, WALL_H, mz + s, 0.012, C.steelDark, 5));
        }
      }
    }
  }
}

// Puddles, floor stains/stencils, low mist and loose rebar per cell.
export function buildCellDressing1(buckets, world, cx, cz) {
  const { layout, seed } = world;
  const cellX0 = cx * 4, cellZ0 = cz * 4;
  const puddleChance = { hall: 0.46, corridor: 0.34, exit2: 0.5, base: 0.1, office: 0.24, infirmary: 0.18, rubber: 0.12, brick: 0.24, art: 0.18 };
  const mistChance = { hall: 0.44, corridor: 0.15, exit2: 0.4, base: 0.05, office: 0.06, infirmary: 0.08, rubber: 0.1, brick: 0.1, art: 0.06 };
  for (let dz = 0; dz < 4; dz++) {
    for (let dx = 0; dx < 4; dx++) {
      const ccx = cellX0 + dx, ccz = cellZ0 + dz;
      const type = layout.cellType(ccx, ccz);
      if (type === 'void') continue;
      const rng = mulberry32((hash2(ccx, ccz, (seed ^ 0x94d049bb) >>> 0) * 4294967295) >>> 0);
      const x0 = ccx * CELL, z0 = ccz * CELL, mx = x0 + 2, mz = z0 + 2;
      // Puddles (condensation that never dries).
      if (rng() < (puddleChance[type] ?? 0.25)) {
        const n = type === 'hall' ? 1 + (rng() < 0.4 ? 1 : 0) : 1;
        for (let k = 0; k < n; k++) {
          const px = x0 + 0.95 + rng() * 2.1, pz = z0 + 0.95 + rng() * 2.1;
          const rx = type === 'hall' ? 0.45 + rng() * 0.8 : 0.28 + rng() * 0.36;
          buckets.puddles.push(puddleGeo(px, pz, rx, rx * (0.5 + rng() * 0.55), rng() * TAU, rng() * 10));
        }
      }
      // Floor stains.
      const stainChance = type === 'hall' ? 0.5 : type === 'corridor' ? 0.34 : type === 'exit2' ? 0.3 : 0.16;
      if (rng() < stainChance) {
        const idx = rng() < 0.4 ? 10 : rng() < 0.6 ? 9 : 11;
        const px = x0 + 1.0 + rng() * 2.0, pz = z0 + 1.0 + rng() * 2.0;
        buckets.decals.push(decalGeo(idx, 1.5 + rng() * 1.0, 1.2 + rng() * 0.8, px, 0.014, pz, rng() * TAU, [1, 1, 1], { floor: true }));
      }
      // Painted floor marks.
      if (type === 'hall' && rng() < 0.12) {
        const pick = Math.floor(rng() * 4);
        const idx = [5, 4, 0, 6][pick];
        const w = idx === 4 ? 1.5 : idx === 6 ? 1.1 : 1.0;
        const hgt = idx === 4 ? 0.5 : idx === 6 ? 0.6 : idx === 0 ? 0.62 : 0.8;
        const yaw = Math.round(rng() * 4) * Math.PI / 2;
        buckets.decals.push(decalGeo(idx, w, hgt, mx + (rng() - 0.5) * 1.4, 0.017, mz + (rng() - 0.5) * 1.4, yaw, idx === 0 || idx === 6 ? [0.85, 0.82, 0.72] : [1, 1, 1], { floor: true }));
      } else if (type === 'corridor' && rng() < 0.13) {
        const idx = rng() < 0.5 ? 5 : 1;
        buckets.decals.push(decalGeo(idx, idx === 5 ? 0.8 : 0.95, idx === 5 ? 0.45 : 0.48, mx, 0.017, mz, Math.round(rng() * 4) * Math.PI / 2, idx === 1 ? [0.8, 1.0, 0.85] : [0.85, 0.86, 0.82], { floor: true }));
      } else if (type === 'exit2' && rng() < 0.6) {
        buckets.decals.push(decalGeo(5, 0.9, 0.5, mx, 0.017, mz, Math.PI / 2, [0.8, 0.95, 0.95], { floor: true }));
      }
      // Low-lying mist cards: two crossed soft quads hovering just above the floor.
      if (rng() < (mistChance[type] ?? 0.1)) {
        const px = mx + (rng() - 0.5) * 1.4, pz = mz + (rng() - 0.5) * 1.4;
        const w = 4.2 + rng() * 2.2, h = 1.35 + rng() * 0.65;
        const a = rng() * Math.PI;
        buckets.mist.push(mistGeo(px, pz, w, h, a), mistGeo(px, pz, w, h, a + Math.PI / 2));
      }
    }
  }
}

// ---- fixtures: strip lights, lamps, green signs --------------------------

function addHangingBulb(buckets, x, y, z) {
  buckets.metal.push(rodGeo(x, WALL_H, z, x, y + 0.2, z, 0.011, [0.06, 0.06, 0.06], 5));
  buckets.metal.push(boxGeo(0.075, 0.075, 0.075, x, y + 0.17, z, C.steelDark));
  const shade = new THREE.CylinderGeometry(0.055, 0.19, 0.11, 12, 1, true);
  shade.translate(x, y + 0.12, z);
  buckets.metal.push(shade);
  const n = shade.attributes.position.count;
  const arr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { arr[i * 3] = 0.24; arr[i * 3 + 1] = 0.26; arr[i * 3 + 2] = 0.26; }
  shade.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  buckets.bulb.push(sphereGeo(0.07, x, y - 0.015, z, [1, 1, 1], 10));
}

function addTableLantern(buckets, x, z, baseY = 0.79) {
  const b = baseY;
  buckets.metal.push(boxGeo(0.18, 0.03, 0.18, x, b + 0.015, z, C.steelDark));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    buckets.metal.push(boxGeo(0.02, 0.19, 0.02, x + sx * 0.07, b + 0.115, z + sz * 0.07, C.steelDark));
  }
  buckets.bulb.push(boxGeo(0.11, 0.15, 0.11, x, b + 0.115, z, [1, 1, 1]));
  buckets.metal.push(boxGeo(0.2, 0.03, 0.2, x, b + 0.225, z, C.steelDark));
  buckets.metal.push(boxGeo(0.14, 0.025, 0.025, x, b + 0.265, z, C.steel));
  for (const sx of [-1, 1]) buckets.metal.push(boxGeo(0.02, 0.04, 0.02, x + sx * 0.07, b + 0.25, z, C.steel));
}

export function buildFixtureMeshes1(buckets, panels, world, fixtures) {
  for (const f of fixtures) {
    if (f.sign) {
      if (f.mode === 5) {
        if (f.y <= 2.05) addTableLantern(buckets, f.x, f.z);
        else addHangingBulb(buckets, f.x, f.y, f.z);
      }
      continue; // green exit signs are built with their doors / corridor cells
    }
    buildPanel1(panels, f);
    const alongX = f.rot === 0;
    const len = 2.06, wid = 0.31;
    buckets.metal.push(boxGeo(alongX ? len : wid, 0.055, alongX ? wid : len, f.x, f.y + 0.04, f.z, C.steelDark));
    for (const s of [-1, 1]) {
      buckets.metal.push(boxGeo(alongX ? 0.05 : wid + 0.025, 0.085, alongX ? wid + 0.025 : 0.05,
        f.x + (alongX ? s * len / 2 : 0), f.y + 0.04, f.z + (alongX ? 0 : s * len / 2), C.steel));
    }
    // Hanger rods to the slab.
    for (const s of [-0.64, 0.64]) {
      const px = f.x + (alongX ? s : 0), pz = f.z + (alongX ? 0 : s);
      buckets.metal.push(rodGeo(px, f.y + 0.07, pz, px, WALL_H, pz, 0.012, C.steelDark, 5));
    }
  }
}

// Green light strips / sign face helpers used by furniture (base, exit2).
export function faceQuadsAround(buckets, kind, k, i, sign, idx, w, h, along, y, color) {
  const p = facePoint(kind, k, i, sign, along, y, 0.012);
  const yaw = kind === 'v' ? (sign > 0 ? Math.PI / 2 : -Math.PI / 2) : (sign > 0 ? 0 : Math.PI);
  buckets.decals.push(decalGeo(idx, w, h, p.x, p.y, p.z, yaw, color));
}

