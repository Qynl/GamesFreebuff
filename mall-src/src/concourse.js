import * as THREE from 'three';
import { FLOOR_H } from './core.js';
import { signTexture, plainTextTexture, liveScreen } from './textures.js';

function sphere(root, r, mat, x, y, z, o = {}) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, o.seg || 12, o.seg ? Math.max(8, o.seg - 2) : 9), mat);
  m.position.set(x, y, z);
  if (o.sx || o.sy || o.sz) m.scale.set(o.sx || 1, o.sy || 1, o.sz || 1);
  m.castShadow = o.cast === true;
  m.receiveShadow = o.receive !== false;
  (o.parent || root).add(m);
  return m;
}

function bench(ctx, cx, cz, ry = 0, length = 2.2) {
  const { root, MAT, box } = ctx;
  const g = new THREE.Group();
  g.position.set(cx, 0, cz);
  g.rotation.y = ry;
  root.add(g);
  ctx.rbox(length, 0.1, 0.52, 0.035, MAT.woodDark, 0, 0.48, 0, { parent: g, cast: true });
  ctx.rbox(length, 0.46, 0.08, 0.03, MAT.woodDark, 0, 0.82, 0.25, { parent: g, cast: true });
  box(length - 0.2, 0.04, 0.6, MAT.brass, 0, 0.55, 0.26, { parent: g, cast: false });
  for (const sx of [-length / 2 + 0.18, length / 2 - 0.18]) {
    box(0.09, 0.44, 0.46, MAT.darkMetal, sx, 0.22, 0.02, { parent: g, cast: true });
    box(0.06, 0.42, 0.06, MAT.brass, sx, 0.76, 0.25, { parent: g, cast: false });
  }
  const c = Math.abs(Math.cos(ry)), s = Math.abs(Math.sin(ry));
  const hx = c * length / 2 + s * 0.36, hz = s * length / 2 + c * 0.36;
  ctx.solid(cx - hx, cx + hx, cz - hz, cz + hz, { y0: 0, y1: 0.92, sight: false, tag: 'bench' });
}

function potPlant(ctx, x, z, s = 1) {
  const { root, MAT, cyl, std } = ctx;
  cyl(0.34 * s, 0.27 * s, 0.62 * s, 18, std('#3a4152', { roughness: 0.6 }), x, 0.31 * s, z, { cast: true });
  cyl(0.3 * s, 0.3 * s, 0.04, 18, std('#241a12', { roughness: 0.95 }), x, 0.62 * s, z, { cast: false });
  cyl(0.05 * s, 0.07 * s, 1.1 * s, 8, MAT.woodDark, x, 1.1 * s, z, { cast: true });
  const leafMat = std('#34664a', { roughness: 0.9, flat: true, env: 0.08 });
  const leaf2 = std('#274f3a', { roughness: 0.9, flat: true, env: 0.08 });
  sphere(root, 0.5 * s, leafMat, x, 2.0 * s, z, { seg: 7, sy: 0.85, cast: true });
  sphere(root, 0.38 * s, leaf2, x - 0.38 * s, 1.72 * s, z + 0.1 * s, { seg: 6, cast: true });
  sphere(root, 0.36 * s, leafMat, x + 0.34 * s, 1.78 * s, z - 0.16 * s, { seg: 6, cast: true });
  sphere(root, 0.32 * s, leaf2, x + 0.1 * s, 2.36 * s, z + 0.12 * s, { seg: 6, cast: true });
  ctx.solid(x - 0.36 * s, x + 0.36 * s, z - 0.36 * s, z + 0.36 * s, { y0: 0, y1: 2.3 * s, sight: false, tag: 'pottedPlant' });
}

/* Atrium dressing: tree planter, benches, kiosk, vent, alarm and vending machines. */
export function buildConcourse(ctx) {
  const { root, MAT, box, rbox, cyl, plane, solid, std, addSign, glowMat, zones } = ctx;

  // central planter with the indoor tree under the skylight
  const tx = 0, tz = -3.2;
  cyl(2.1, 2.16, 0.52, 36, std('#2b3242', { roughness: 0.55, metalness: 0.1 }), tx, 0.26, tz, { cast: true });
  const rim = new THREE.Mesh(new THREE.TorusGeometry(2.12, 0.035, 8, 56), MAT.brass);
  rim.rotation.x = Math.PI / 2; rim.position.set(tx, 0.53, tz); root.add(rim);
  cyl(1.72, 1.72, 0.56, 28, std('#2a1c12', { roughness: 0.96, env: 0.05 }), tx, 0.3, tz);
  // a ring of warm floor wash under the bench
  const ringGlow = plane(5.6, 5.6, new THREE.MeshBasicMaterial({ map: ctx.glowTex, color: 0xffc987, transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false }), tx, 0.035, tz, { rx: -Math.PI / 2, renderOrder: 1 });
  ringGlow.layers.set(1);
  solid(tx - 2.16, tx + 2.16, tz - 2.16, tz + 2.16, { y0: 0, y1: 0.95, sight: true, tag: 'treePlanter' });
  // trunk + branches
  cyl(0.24, 0.4, 4.3, 12, MAT.woodDark, tx, 2.75, tz, { cast: true });
  const branchMat = MAT.woodDark;
  for (const [bx, by, bz, rz, rx, len] of [[-0.9, 4.9, -0.2, 0.9, 0.1, 2.2], [0.9, 5.0, 0.2, -0.95, 0.1, 2.2], [0.1, 5.2, -0.8, 0.15, -0.85, 2.0], [-0.1, 5.3, 0.8, -0.1, 0.8, 1.9]]) {
    cyl(0.06, 0.12, len, 8, branchMat, tx + bx, by, tz + bz, { rz, rx, cast: true });
  }
  const leafA = std('#2f5c40', { roughness: 0.92, flat: true, env: 0.06 });
  const leafB = std('#234a35', { roughness: 0.92, flat: true, env: 0.06 });
  const leafC = std('#3d7050', { roughness: 0.9, flat: true, env: 0.08 });
  const canopy = [[0, 5.7, -3.2, 1.55, leafA], [-1.5, 5.2, -3.5, 1.2, leafB], [1.55, 5.25, -3.0, 1.25, leafB], [-0.8, 6.55, -3.6, 1.05, leafC], [0.95, 6.7, -2.8, 1.15, leafC], [0.05, 4.95, -4.5, 0.95, leafA], [0.25, 5.25, -1.75, 1.05, leafA], [-1.25, 4.95, -2.15, 0.9, leafC], [1.3, 5.05, -4.15, 0.9, leafB]];
  for (const [cx, cy, cz, r, m] of canopy) sphere(root, r, m, tx + cx, cy, tz + cz, { seg: 8, sy: 0.82, cast: true });
  // fairy lights in the branches
  const dots = [];
  for (let i = 0; i < 46; i++) {
    const a = i * 2.399, rr = 0.9 + (i % 7) * 0.28;
    dots.push({ x: tx + Math.cos(a) * rr, y: 4.75 + ((i * 37) % 17) * 0.075, z: tz + Math.sin(a) * rr * 0.9 });
  }
  ctx.instanced(new THREE.SphereGeometry(0.035, 6, 5), ctx.glowMat('atrium', '#ffdca8', 3.0), dots);

  // benches
  bench(ctx, -9.2, 9.05, 0);
  bench(ctx, 9.2, 9.05, 0);
  bench(ctx, -10.2, -9.9, 0);
  bench(ctx, 10.6, -9.9, 0);
  ctx.addPickup({ id: 'atriumBall', type: 'ball', x: 9.62, y: 0.66, z: 9.05, level: 0, color: '#ff5fa2' });

  // potted plants
  potPlant(ctx, -30.25, 10.75, 1.0);
  potPlant(ctx, 30.25, 10.75, 1.0);
  potPlant(ctx, -21.45, 8.7, 0.95);
  potPlant(ctx, 21.45, 8.7, 0.95);

  // trash bin + directory kiosk on the centre wall
  cyl(0.27, 0.3, 0.92, 18, MAT.darkMetal, -6.9, 0.46, -10.05, { cast: true });
  cyl(0.3, 0.3, 0.05, 18, MAT.brass, -6.9, 0.94, -10.05, { cast: false });
  solid(-7.22, -6.58, -10.37, -9.73, { y0: 0, y1: 0.98, sight: false, tag: 'bin' });

  const kx = 4.6, kz = -10.02;
  rbox(0.52, 0.14, 0.58, 0.03, MAT.darkMetal, kx, 0.07, kz, { cast: true });
  rbox(1.0, 1.92, 0.16, 0.06, std('#101827', { roughness: 0.35, metalness: 0.45, env: 0.7 }), kx, 1.12, kz, { cast: true });
  box(0.7, 0.07, 0.1, glowMat('atrium', '#69e6ff', 2.0), kx, 2.11, kz + 0.09, { cast: false });
  const live = liveScreen('kiosk');
  const kOn = new THREE.Color(1.4, 1.4, 1.4), kOff = new THREE.Color(0.04, 0.05, 0.06);
  const kMat = new THREE.MeshBasicMaterial({ map: live.texture, toneMapped: true, color: kOn.clone() });
  plane(0.84, 1.46, kMat, kx, 1.26, kz + 0.083, { renderOrder: 1 });
  zones.atrium.mats.push({ mat: kMat, on: kOn, off: kOff });
  solid(kx - 0.54, kx + 0.54, kz - 0.22, kz + 0.22, { y0: 0, y1: 2.12, sight: true, tag: 'kiosk' });

  // service vent in the centre wall (hiding spot)
  const vx = -1.4, vz = -10.94;
  box(2.12, 1.42, 0.06, MAT.steelDark, vx, 0.8, vz, { cast: false });
  box(1.94, 1.24, 0.065, ctx.basicMat('#05070c', 0.6), vx, 0.8, vz + 0.012, { cast: false });
  for (const [sy, sw] of [[1.3, 1.92], [1.13, 1.92], [0.96, 1.92]]) box(sw, 0.055, 0.035, MAT.steel, vx, sy, vz + 0.05, { cast: false });
  box(1.9, 0.05, 0.035, MAT.steel, vx, 0.67, vz + 0.1, { rx: 0.75, ry: 0, rz: 0.04, cast: false });
  ctx.addHideSpot({ id: 'ventConcourse', type: 'vent', x: vx, z: -10.3, level: 0, camX: vx, camY: 1.02, camZ: -10.86, camYaw: Math.PI, label: 'service vent' });

  // vending machines
  ctx.addVending({ id: 'vendingConcourse', x: 6.75, z: -10.2, level: 0, rotY: 0, title: 'NIGHT FUEL', accent: '#ff4055' });
  ctx.addVending({ id: 'vendingFood', x: -30.55, z: 6.5, level: 0, rotY: Math.PI / 2, title: 'COLD BREW', accent: '#57e6ff' });
}

/* The centre wall itself lives in world.js; these helpers give props their light ring texture. */
export function giveCore(ctx) {
  ctx.glowTex = ctx.glowTex || null;
  return ctx;
}
