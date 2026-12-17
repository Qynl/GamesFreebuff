import * as THREE from 'three';
import { WALL_T } from '../levels/level0.js';
import { C, ownedBy, boxGeo, rodGeo, sphereGeo, decalGeo, addChair, setGeoColor } from './l1Kit.js';

// Furniture for the five small rooms off the north corridor, plus the M.E.G.
// landmark banner in the south-west bay (the cloth icon by the spawn).

function paintingWithFrame(buckets, idx, x, y, z, yaw, w, h) {
  buckets.decals.push(decalGeo(idx, w, h, x, y, z, yaw, [1, 1, 1]));
  const c = Math.cos(yaw), s = Math.sin(yaw);
  const at = (lx, lz) => ({ x: x + lx * c + lz * s, z: z - lx * s + lz * c });
  const t = 0.05, d = 0.035;
  const parts = [
    [w + t * 2, t, 0, h / 2 + t / 2], [w + t * 2, t, 0, -h / 2 - t / 2],
    [t, h, -w / 2 - t / 2, 0], [t, h, w / 2 + t / 2, 0],
  ];
  for (const [pw, ph, lx, ly] of parts) {
    const p = at(lx, -0.02);
    const g = new THREE.BoxGeometry(pw, ph, d);
    g.rotateY(yaw);
    g.translate(p.x, y + ly, p.z);
    const n = g.attributes.position.count;
    const arr = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { arr[i * 3] = C.woodDark[0]; arr[i * 3 + 1] = C.woodDark[1]; arr[i * 3 + 2] = C.woodDark[2]; }
    g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
    buckets.detail.push(g);
  }
}

function buildOffice(buckets, c, cx, cz) {
  // Desk against the west wall.
  const dx = c.x - 2.45, dz = c.z - 0.25;
  if (ownedBy(dx, dz, cx, cz)) {
    const B = buckets.detail;
    B.push(boxGeo(0.8, 0.05, 1.74, dx, 0.755, dz, C.wood));
    B.push(boxGeo(0.7, 0.7, 0.05, dx, 0.37, dz - 0.82, C.woodDark));
    B.push(boxGeo(0.7, 0.7, 0.05, dx, 0.37, dz + 0.82, C.woodDark));
    B.push(boxGeo(0.66, 0.56, 0.42, dx + 0.02, 0.32, dz + 0.5, [0.27, 0.29, 0.28]));
    for (const y of [0.18, 0.32, 0.46]) B.push(boxGeo(0.03, 0.115, 0.36, dx + 0.36, y, dz + 0.5, [0.4, 0.42, 0.41]));
    // CRT computer facing east.
    B.push(boxGeo(0.44, 0.36, 0.42, dx - 0.04, 0.965, dz - 0.52, C.beige));
    B.push(boxGeo(0.2, 0.26, 0.34, dx - 0.32, 0.94, dz - 0.52, [0.45, 0.43, 0.35]));
    buckets.decals.push(decalGeo(11, 0.3, 0.24, dx + 0.185, 0.965, dz - 0.52, Math.PI / 2, [0.8, 1.0, 0.9]));
    B.push(boxGeo(0.06, 0.16, 0.3, dx - 0.02, 0.86, dz - 0.52, C.beige));
    B.push(boxGeo(0.17, 0.028, 0.42, dx + 0.44, 0.795, dz - 0.52, C.beige));
    B.push(boxGeo(0.1, 0.04, 0.12, dx + 0.42, 0.82, dz - 0.12, [0.2, 0.22, 0.22]));
    // Waste bin and a mug.
    buckets.metal.push(boxGeo(0.26, 0.32, 0.26, dx + 0.15, 0.16, dz - 0.98, [0.24, 0.26, 0.26]));
    buckets.detail.push(boxGeo(0.08, 0.09, 0.08, dx + 0.34, 0.83, dz + 0.12, C.yellowPaint));
  }
  if (ownedBy(c.x - 1.2, c.z - 0.45, cx, cz)) addChair(buckets, c.x - 1.2, c.z - 0.45, -Math.PI / 2, [0.17, 0.19, 0.18]);
  // Filing cabinet against the north wall.
  if (ownedBy(-12.85, -55.4, cx, cz)) {
    const B = buckets.metal;
    B.push(boxGeo(0.5, 1.32, 0.62, -12.85, 0.66, -55.42, [0.3, 0.34, 0.32]));
    for (const y of [0.24, 0.66, 1.08]) {
      B.push(boxGeo(0.025, 0.37, 0.54, -12.6, y, -55.42, [0.38, 0.42, 0.4]));
      B.push(boxGeo(0.04, 0.03, 0.16, -12.57, y + 0.04, -55.42, C.steelLight));
    }
    buckets.detail.push(boxGeo(0.34, 0.07, 0.26, -12.9, 1.36, -55.42, C.paper));
  }
  // Cardboard boxes in the corner.
  if (ownedBy(c.x - 3.2, c.z + 1.4, cx, cz)) {
    buckets.detail.push(boxGeo(0.52, 0.42, 0.5, c.x - 3.2, 0.21, c.z + 1.4, [0.42, 0.34, 0.22], 0.2));
    buckets.detail.push(boxGeo(0.4, 0.3, 0.38, c.x - 3.16, 0.57, c.z + 1.38, [0.38, 0.3, 0.2], -0.15));
  }
}

function buildInfirmary(buckets, c, cx, cz) {
  if (!ownedBy(c.x, c.z, cx, cz)) return;
  const B = buckets.metal;
  // Bed along the west wall.
  const bx = c.x - 2.6, bz = c.z - 0.55;
  for (const sx of [-0.43, 0.43]) for (const sz of [-0.12, 0.9]) {
    B.push(boxGeo(0.04, 0.42, 0.04, bx + sx, 0.21, bz - 0.92 + sz, C.steelLight));
  }
  B.push(boxGeo(0.92, 0.05, 0.04, bx, 0.42, bz - 0.98, C.steelLight));
  B.push(boxGeo(0.92, 0.05, 0.04, bx, 0.42, bz + 0.98, C.steelLight));
  for (const sx of [-0.45, 0.45]) B.push(boxGeo(0.04, 0.05, 1.96, bx + sx, 0.48, bz, C.steelLight));
  B.push(boxGeo(0.9, 0.5, 0.035, bx, 0.72, bz - 0.985, C.steelLight));
  buckets.detail.push(boxGeo(0.88, 0.12, 1.9, bx, 0.57, bz, C.mattress));
  buckets.detail.push(boxGeo(0.62, 0.09, 0.34, bx, 0.67, bz - 0.68, C.pillow));
  buckets.detail.push(boxGeo(0.93, 0.055, 1.14, bx, 0.655, bz + 0.36, C.sheet));
  // Second bed along the east wall.
  const ex = c.x + 2.75, ez = c.z - 0.2;
  for (const sx of [-0.43, 0.43]) for (const sz of [-0.12, 0.9]) B.push(boxGeo(0.04, 0.42, 0.04, ex + sx, 0.21, ez - 0.92 + sz, C.steelLight));
  B.push(boxGeo(0.92, 0.05, 0.04, ex, 0.42, ez - 0.98, C.steelLight));
  B.push(boxGeo(0.92, 0.05, 0.04, ex, 0.42, ez + 0.98, C.steelLight));
  for (const sx of [-0.45, 0.45]) B.push(boxGeo(0.04, 0.05, 1.96, ex + sx, 0.48, ez, C.steelLight));
  buckets.detail.push(boxGeo(0.88, 0.12, 1.9, ex, 0.57, ez, C.mattress));
  buckets.detail.push(boxGeo(0.62, 0.09, 0.34, ex, 0.67, ez - 0.68, C.pillow));
  buckets.detail.push(boxGeo(0.93, 0.055, 0.9, ex, 0.655, ez + 0.5, C.cloth));
  // Side table between the beds, with the note and a bottle on top.
  const tx = c.x + 1.95, tz = c.z + 0.55;
  buckets.detail.push(boxGeo(0.64, 0.04, 0.64, tx, 0.72, tz, [0.52, 0.55, 0.53]));
  for (const sx of [-0.27, 0.27]) for (const sz of [-0.27, 0.27]) B.push(boxGeo(0.035, 0.7, 0.035, tx + sx, 0.35, tz + sz, C.steelLight));
  B.push(boxGeo(0.58, 0.025, 0.58, tx, 0.26, tz, C.steel));
  // IV stand by the first bed.
  const ix = c.x - 3.25, iz = c.z + 0.95;
  B.push(rodGeo(ix, 0.03, iz, ix, 1.9, iz, 0.016, C.steelLight, 6));
  B.push(boxGeo(0.3, 0.04, 0.3, ix, 0.03, iz, C.steel));
  B.push(boxGeo(0.34, 0.025, 0.025, ix, 1.86, iz, C.steelLight));
  buckets.detail.push(boxGeo(0.13, 0.2, 0.05, ix + 0.13, 1.68, iz, [0.66, 0.74, 0.72]));
  // Curtain rail and two hanging curtains.
  B.push(rodGeo(c.x - 3.1, 2.35, c.z + 1.05, c.x + 3.1, 2.35, c.z + 1.05, 0.018, C.steelLight, 6));
  for (const [px, w] of [[c.x - 1.45, 0.62], [c.x + 0.9, 0.55]]) {
    buckets.detail.push(boxGeo(w, 1.86, 0.035, px, 1.4, c.z + 1.05, C.cloth));
    buckets.detail.push(boxGeo(w + 0.02, 0.03, 0.06, px, 2.335, c.z + 1.05, C.steelLight));
  }
  // Wall cabinet with a red cross.
  B.push(boxGeo(0.44, 1.15, 0.56, c.x + 3.4, 0.6, c.z - 1.5, [0.66, 0.68, 0.64]));
  buckets.detail.push(boxGeo(0.03, 0.3, 0.09, c.x + 3.16, 0.85, c.z - 1.5, C.redPaint));
  buckets.detail.push(boxGeo(0.03, 0.09, 0.3, c.x + 3.16, 0.85, c.z - 1.5, C.redPaint));
}

function buildRubberRoom(buckets, c, cx, cz) {
  if (!ownedBy(c.x, c.z, cx, cz)) return;
  addChair(buckets, c.x + 0.05, c.z - 0.25, 0.22, C.chair);
  // Padded rubber panels on the walls.
  const B = buckets.detail;
  const minX = 0 + WALL_T / 2 + 0.02, maxX = 8 - WALL_T / 2 - 0.02;
  const minZ = c.z - 2 + WALL_T / 2 + 0.02, maxZ = c.z + 2 - WALL_T / 2 - 0.02;
  for (const y of [0.75, 1.65, 2.45]) {
    for (const zz of [c.z - 1.45, c.z - 0.5, c.z + 0.5, c.z + 1.45]) {
      B.push(boxGeo(0.045, 0.78, 0.86, minX, y, zz, C.rubber));
      if (zz > c.z - 1.2 && zz < c.z + 0.8) B.push(boxGeo(0.045, 0.78, 0.86, maxX, y, zz, C.rubber));
    }
    // North wall and the open stretches of the south wall. The doorway on the
    // south wall sits at x 1.25–2.75, so no pad may cross that span.
    for (const xx of [0.5, 4.2, 5.4, 6.8]) {
      B.push(boxGeo(0.86, 0.78, 0.045, xx, y, minZ, C.rubber));
      B.push(boxGeo(0.86, 0.78, 0.045, xx, y, maxZ, C.rubber));
    }
  }
}

function buildBrickRoom(buckets, c, cx, cz) {
  if (!ownedBy(c.x, c.z, cx, cz)) return;
  // Fuse box and conduit on the west wall.
  const B = buckets.metal;
  B.push(boxGeo(0.1, 0.52, 0.38, 12 + WALL_T / 2 + 0.07, 1.5, c.z - 0.5, [0.3, 0.34, 0.32]));
  B.push(boxGeo(0.03, 0.42, 0.3, 12 + WALL_T / 2 + 0.13, 1.5, c.z - 0.5, [0.4, 0.44, 0.42]));
  B.push(boxGeo(0.05, 0.03, 0.05, 12 + WALL_T / 2 + 0.15, 1.5, c.z - 0.5, C.steelLight));
  B.push(rodGeo(12 + WALL_T / 2 + 0.06, 1.76, c.z - 0.5, 12 + WALL_T / 2 + 0.06, 2.9, c.z - 0.5, 0.022, C.steelDark, 6));
  B.push(rodGeo(12 + WALL_T / 2 + 0.06, 1.24, c.z - 0.5, 12 + WALL_T / 2 + 0.06, 0.02, c.z - 0.5, 0.018, C.steelDark, 6));
  // Pallet leaning against the east wall.
  for (let k = 0; k < 4; k++) {
    const g = new THREE.BoxGeometry(0.07, 1.05, 0.14);
    g.rotateZ(0.2);
    g.translate(15.75 - k * 0.005, 0.54, c.z + 0.2 - k * 0.19);
    B.push(setGeoColor(g, C.woodBatten));
  }
  buckets.detail.push(boxGeo(0.12, 0.07, 0.86, 15.88, 0.24, c.z - 0.09, C.woodBatten));
  buckets.detail.push(boxGeo(0.12, 0.07, 0.86, 15.83, 0.7, c.z - 0.09, C.woodBatten));
  // Drain with a rusty grate.
  buckets.metal.push(boxGeo(0.44, 0.015, 0.44, c.x + 0.4, 0.014, c.z + 0.8, [0.16, 0.17, 0.17]));
  for (let k = -1; k <= 1; k++) buckets.metal.push(boxGeo(0.38, 0.02, 0.04, c.x + 0.4, 0.018, c.z + 0.8 + k * 0.11, C.rust));
}

function buildArtRoom(buckets, c, cx, cz) {
  if (!ownedBy(c.x, c.z, cx, cz)) return;
  const wallOut = WALL_T / 2 + 0.022;
  const zN = -56 + wallOut, zS = -52 - wallOut;
  const xW = 36 + wallOut, xE = 44 - wallOut;
  // North wall (faces +Z).
  paintingWithFrame(buckets, 12, c.x - 1.1, 1.62, zN, 0, 1.2, 0.9);
  paintingWithFrame(buckets, 14, c.x + 1.5, 1.55, zN, 0, 0.92, 1.12);
  // East wall (faces -X).
  paintingWithFrame(buckets, 13, xE, 1.62, c.z - 0.7, -Math.PI / 2, 1.02, 0.8);
  // West wall (faces +X).
  paintingWithFrame(buckets, 15, xW, 1.62, c.z - 0.85, Math.PI / 2, 0.9, 1.1);
  // South wall right of the door (faces -Z).
  paintingWithFrame(buckets, 12, c.x + 2.1, 1.6, zS, Math.PI, 0.95, 0.82);
  // The painting on the floor, right before the door to the corridor.
  const fx = c.x - 2.25, fz = c.z + 0.72;
  const yaw = 0.42;
  buckets.detail.push(boxGeo(1.28, 0.035, 1.0, fx, 0.018, fz, C.woodDark, yaw));
  buckets.decals.push(decalGeo(14, 1.17, 0.9, fx, 0.04, fz, yaw, [1, 1, 1], { floor: true }));
  buckets.detail.push(boxGeo(0.3, 0.2, 0.05, fx - 0.75, 0.1, fz - 0.3, C.woodDark, yaw));
  // Easel and paint pots in the far corner.
  const ex = c.x + 2.95, ez = c.z - 1.62;
  buckets.detail.push(rodGeo(ex, 0.0, ez, ex, 1.75, ez - 0.18, 0.03, C.wood, 6));
  buckets.detail.push(rodGeo(ex, 0.0, ez, ex - 0.42, 1.45, ez + 0.12, 0.028, C.wood, 6));
  buckets.detail.push(rodGeo(ex, 0.0, ez, ex + 0.42, 1.45, ez + 0.12, 0.028, C.wood, 6));
  buckets.decals.push(decalGeo(12, 0.72, 0.58, ex, 1.28, ez + 0.28, 0.1, [1, 1, 1]));
  buckets.detail.push(boxGeo(0.78, 0.64, 0.03, ex, 1.28, ez + 0.25, C.woodDark, 0.1));
  for (const [px, pz, col] of [[ex - 0.8, ez + 0.55, C.redPaint], [ex - 1.02, ez + 0.4, C.bluePaint], [ex - 0.62, ez + 0.42, C.yellowPaint]]) {
    buckets.metal.push(boxGeo(0.11, 0.14, 0.11, px, 0.07, pz, col));
  }
  // A couple of crumpled paper balls.
  buckets.detail.push(sphereGeo(0.06, c.x + 1.3, 0.06, c.z + 1.2, C.paper, 6));
  buckets.detail.push(sphereGeo(0.05, c.x + 1.55, 0.05, c.z + 1.05, C.paper, 6));
}

export function buildRoomsFurniture1(buckets, world, cx, cz) {
  const rooms = world.layout.rooms;
  for (const room of rooms) {
    const c = room.center;
    if (room.type === 'office') buildOffice(buckets, c, cx, cz);
    else if (room.type === 'infirmary') buildInfirmary(buckets, c, cx, cz);
    else if (room.type === 'rubber') buildRubberRoom(buckets, c, cx, cz);
    else if (room.type === 'brick') buildBrickRoom(buckets, c, cx, cz);
    else if (room.type === 'art') buildArtRoom(buckets, c, cx, cz);
  }
}

// M.E.G. landmark: a lime-yellow cloth banner on the bay wall near the spawn.
export function buildLandmark1(buckets, world, cx, cz) {
  const lm = world.layout.landmark;
  const { x, z } = lm;
  if (!ownedBy(x, z, cx, cz)) return;
  const zf = z + WALL_T / 2 + 0.03;
  // Banner cloth (lit material, double-sided flag material).
  const g = new THREE.PlaneGeometry(2.8, 1.75);
  g.translate(x, 1.98, zf);
  buckets.flag.push(g);
  // Poles, rod and ties.
  const B = buckets.metal;
  for (const sx of [-1.46, 1.46]) B.push(rodGeo(x + sx, 0.82, zf + 0.02, x + sx, 2.96, zf + 0.02, 0.028, C.steelDark, 6));
  B.push(rodGeo(x - 1.5, 2.9, zf + 0.02, x + 1.5, 2.9, zf + 0.02, 0.026, C.steelDark, 6));
  B.push(rodGeo(x - 1.5, 1.06, zf + 0.02, x + 1.5, 1.06, zf + 0.02, 0.02, C.steelDark, 6));
  for (const sx of [-1, 1]) {
    B.push(boxGeo(0.06, 0.07, 0.14, x + sx * 1.1, 2.9, zf + 0.06, C.steel));
    B.push(boxGeo(0.06, 0.07, 0.14, x + sx * 1.1, 1.06, zf + 0.06, C.steel));
  }
  // A strip of lime cloth tied around the nearest pillar is skipped (there is
  // no pillar right here); instead add a small hazard marker on the floor.
  buckets.decals.push(decalGeo(4, 1.5, 0.3, x, 0.017, z - 0.45, 0, [1, 1, 1], { floor: true }));
}
