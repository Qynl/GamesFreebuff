import * as THREE from 'three';
import { FLOOR_H } from './core.js';
import { signTexture, plainTextTexture, noiseTexture, liveScreen, posterTexture, carpetTexture } from './textures.js';

function sphere(root, r, mat, x, y, z, o = {}) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, o.seg || 12, o.seg ? Math.max(8, o.seg - 2) : 9), mat);
  m.position.set(x, y, z);
  if (o.sx || o.sy || o.sz) m.scale.set(o.sx || 1, o.sy || 1, o.sz || 1);
  m.castShadow = o.cast === true;
  m.receiveShadow = o.receive !== false;
  (o.parent || root).add(m);
  return m;
}

function buildRails(ctx) {
  const { MAT, box, plane, solid, zones, glowMat } = ctx;
  const B = FLOOR_H;
  const rails = [[-26, -20.2], [-15.8, 15.8], [20.2, 26]];
  for (const [a, b] of rails) {
    const w = b - a, cx = (a + b) / 2;
    box(w, 0.07, 0.09, MAT.brass, cx, B + 1.08, 11.7, { cast: false });
    box(w, 0.05, 0.08, MAT.darkMetal, cx, B + 0.05, 11.7, { cast: false });
    const g = plane(w, 0.98, MAT.glass, cx, B + 0.56, 11.7, { renderOrder: 2, receive: false });
    const n = Math.max(1, Math.round(w / 2.3));
    for (let i = 0; i <= n; i++) box(0.055, 1.08, 0.07, MAT.darkMetal, a + (w * i) / n, B + 0.54, 11.7, { cast: false });
    solid(a, b, 11.58, 11.82, { level: 1, y0: B, y1: B + 1.25, sight: false, tag: 'rail' });
  }
  // glass sides around the escalator notches
  for (const x of [-20.2, -15.8, 15.8, 20.2]) {
    const z1 = 11.7, z2 = 14.05, zc = (z1 + z2) / 2, len = z2 - z1;
    box(0.07, 0.06, len, MAT.brass, x, B + 1.08, zc, { cast: false });
    const g = plane(len, 0.98, MAT.glass, x, B + 0.56, zc, { ry: Math.PI / 2, renderOrder: 2, receive: false });
    box(0.055, 1.08, 0.07, MAT.darkMetal, x, B + 0.54, z1, { cast: false });
    box(0.055, 1.08, 0.07, MAT.darkMetal, x, B + 0.54, z2 - 0.03, { cast: false });
    solid(x - 0.075, x + 0.075, 11.62, 14.08, { level: 1, y0: B, y1: B + 1.25, sight: false, tag: 'rail' });
  }
  // thin warm LED strip under the top rail
  box(30.8, 0.022, 0.025, glowMat('atrium', '#ffd9a0', 2.0), 0, B + 1.03, 11.64, { cast: false });
}

function buildDeckDressing(ctx) {
  const { MAT, box, rbox, solid, std } = ctx;
  const B = FLOOR_H;
  // planters near the rail
  for (const cx of [-11.0, 11.0]) {
    rbox(3.3, 0.72, 0.7, 0.05, std('#2b3242', { roughness: 0.6 }), cx, B + 0.36, 12.38, { cast: true });
    rbox(3.34, 0.06, 0.74, 0.03, MAT.brass, cx, B + 0.72, 12.38, { cast: false });
    box(3.0, 0.06, 0.46, std('#241a12', { roughness: 0.95 }), cx, B + 0.75, 12.38, { cast: false });
    const shrubs = [];
    for (let i = 0; i < 13; i++) shrubs.push({ x: cx - 1.35 + i * 0.225, y: B + 0.95 + (i % 3) * 0.06, z: 12.38 + ((i % 2) - 0.5) * 0.12, sx: 1 + (i % 3) * 0.12, sy: 0.85, sz: 1 });
    ctx.instanced(new THREE.SphereGeometry(0.21, 8, 6), std('#ffffff', { roughness: 0.9, flat: true, env: 0.06 }), shrubs.map((s, i) => ({ ...s, color: i % 2 ? '#2f6043' : '#234a36' })));
    solid(cx - 1.68, cx + 1.68, 12.0, 12.76, { level: 1, y0: B, y1: B + 0.95, sight: false, tag: 'deckPlanter' });
  }
  // benches against the cinema wall
  for (const cx of [-13.2, 11.2]) {
    const g = new THREE.Group();
    g.position.set(cx, B, 17.08);
    ctx.root.add(g);
    rbox(2.2, 0.1, 0.52, 0.035, MAT.woodDark, 0, 0.48, 0, { parent: g, cast: true });
    rbox(2.2, 0.46, 0.08, 0.03, MAT.woodDark, 0, 0.82, 0.25, { parent: g, cast: true });
    for (const sx of [-0.92, 0.92]) box(0.09, 0.44, 0.46, MAT.darkMetal, sx, 0.22, 0.02, { parent: g, cast: true });
    box(2.0, 0.04, 0.6, MAT.brass, 0, 0.55, 0.26, { parent: g, cast: false });
    solid(cx - 1.12, cx + 1.12, 16.72, 17.44, { level: 1, y0: B, y1: B + 0.92, sight: false, tag: 'deckBench' });
  }
  ctx.addPickup({ id: 'deckCan', type: 'can', x: -12.85, y: B + 0.69, z: 17.08, level: 1, color: '#7dffb6' });
  // a potted tree in the east corner
  ctx.cyl(0.36, 0.3, 0.64, 16, std('#3a4152', { roughness: 0.6 }), 14.9, B + 0.32, 16.6, { cast: true });
  ctx.cyl(0.055, 0.075, 1.2, 8, MAT.woodDark, 14.9, B + 1.15, 16.6, { cast: true });
  sphere(ctx.root, 0.52, std('#34664a', { roughness: 0.9, flat: true, env: 0.08 }), 14.9, B + 2.05, 16.6, { seg: 7, cast: true });
  sphere(ctx.root, 0.36, std('#274f3a', { roughness: 0.9, flat: true, env: 0.08 }), 15.3, B + 1.78, 16.5, { seg: 6, cast: true });
  solid(14.52, 15.28, 16.22, 16.98, { level: 1, y0: B, y1: B + 2.4, sight: false, tag: 'deckPlant' });
}

function buildSecurity(ctx) {
  const { root, MAT, box, rbox, cyl, plane, solid, std, addSign, glowMat, zones } = ctx;
  const B = FLOOR_H;
  const H = B + 3.15;
  // walls
  ctx.wall(-26.0, -22.2, 14.15, 14.3, B, H, MAT.wallSoft, { level: 1, tag: 'secWall' });
  ctx.wall(-26.0, -22.2, 17.8, 17.95, B, H, MAT.wallSoft, { level: 1, tag: 'secWall' });
  ctx.wall(-22.31, -22.18, 14.3, 15.4, B, H, MAT.wallSoft, { level: 1, tag: 'secWall' });
  ctx.wall(-22.31, -22.18, 16.6, 17.8, B, H, MAT.wallSoft, { level: 1, tag: 'secWall' });
  ctx.wall(-22.32, -22.17, 15.4, 16.6, B + 2.35, H, MAT.wallSoft, { level: 1, tag: 'secWall' });
  box(3.86, 0.12, 3.82, MAT.ceiling, -24.1, H, 16.05, { cast: false });
  // dark blue rug
  plane(3.46, 3.38, std('#14243a', { roughness: 0.92, env: 0.08 }), -24.12, B + 0.012, 16.05, { rx: -Math.PI / 2, receive: true });
  box(2.6, 0.04, 0.13, glowMat('security', '#c6e9ff', 1.9), -24.1, H - 0.085, 16.05, { cast: false });
  // desk
  rbox(1.2, 0.08, 2.35, 0.03, MAT.woodDark, -24.75, B + 0.76, 16.0, { cast: true });
  rbox(0.72, 0.72, 0.5, 0.03, MAT.woodDark, -24.8, B + 0.36, 15.15, { cast: true });
  rbox(0.72, 0.72, 0.5, 0.03, MAT.woodDark, -24.8, B + 0.36, 16.85, { cast: true });
  solid(-25.38, -24.12, 14.78, 17.22, { level: 1, y0: B, y1: B + 0.82, sight: true, tag: 'secDesk' });
  // CCTV monitor wall (3 x 2 screens on the west wall)
  const staticTex = noiseTexture();
  const cols = [15.05, 16.0, 16.95], rows = [B + 1.68, B + 2.3];
  let mi = 0;
  for (const ry of rows) for (const rz of cols) {
    box(0.06, 0.58, 0.94, MAT.black, -25.92, ry, rz, { cast: false });
    const mat = new THREE.MeshBasicMaterial({ map: staticTex, color: new THREE.Color(1.15, 1.25, 1.2), toneMapped: true });
    plane(0.82, 0.46, mat, -25.88, ry, rz, { ry: Math.PI / 2, renderOrder: 1 });
    ctx.monitors.push({ mat, index: mi, z: rz, y: ry });
    mi++;
  }
  box(0.16, 0.045, 3.05, MAT.darkMetal, -25.76, B + 1.34, 16.0, { cast: false });
  box(0.03, 0.025, 2.9, glowMat('security', '#7fe6ff', 1.6), -25.7, B + 1.37, 16.0, { cast: false });
  addSign('security', plainTextTexture({ text: 'CCTV · NORTHGATE SECURITY', w: 1024, h: 96, size: 40, color: '#d9f0ff', bg: 'rgba(6,10,18,0.9)', letterSpacing: 5 }), 2.9, 0.29, -25.86, B + 2.72, 16.0, Math.PI / 2, { power: 1.1 });
  // keyboard + console
  rbox(0.17, 0.04, 0.46, 0.02, MAT.black, -24.34, B + 0.84, 15.86, { cast: false });
  box(0.13, 0.02, 0.38, glowMat('security', '#5fe9ff', 1.4), -24.34, B + 0.865, 15.86, { cast: false });
  const dvr = rbox(0.24, 0.055, 0.36, 0.02, MAT.steelDark, -24.5, B + 0.85, 16.76, { cast: true });
  const consoleLed = new THREE.MeshBasicMaterial({ color: new THREE.Color('#5cffb0'), toneMapped: true });
  box(0.02, 0.03, 0.27, consoleLed, -24.37, B + 0.885, 16.76, { cast: false });
  ctx.consoleLedMats = [consoleLed];
  ctx.addLootSpot({ id: 'securityDvr', zone: 'security', level: 1, verb: 'Take', label: 'the CCTV recorder', x: -24.05, z: 15.25, r: 1.45, generous: false, value: 950, count: 1, hide: [dvr], effect: 'dvr', noiseR: 1.6 });
  for (let i = 0; i < 3; i++) box(0.035, 0.03, 0.035, ctx.basicMat(i === 0 ? '#ff4d5e' : i === 1 ? '#ffd166' : '#57e6ff', 1.5), -24.46, B + 0.895, 16.68 + i * 0.07, { cast: false });
  // stool
  cyl(0.22, 0.24, 0.08, 18, std('#27364d', { roughness: 0.7 }), -23.88, B + 0.52, 16.55, { cast: true });
  cyl(0.035, 0.035, 0.48, 8, MAT.steel, -23.88, B + 0.26, 16.55, { cast: true });
  cyl(0.24, 0.24, 0.04, 18, MAT.darkMetal, -23.88, B + 0.02, 16.55, { cast: false });
  // sign over the door
  addSign(null, signTexture({ text: 'SECURITY', w: 512, h: 110, size: 72, family: 'ui', weight: 800, color: '#e6f3ff', glowColor: '#57e6ff' }), 1.8, 0.38, -22.15, B + 2.68, 16.0, Math.PI / 2, { power: 1.2 });
  // door
  const d = ctx.addDoor({ hingeX: -22.24, hingeZ: 15.4, width: 1.2, height: 2.35, level: 1, closedYaw: -Math.PI / 2, delta: -1.5, style: 'steel' });
  ctx.registerDoorGroup('securityDoor', [d], { x: -21.88, z: 16.0, y: B + 1.25, level: 1 }, 'security door', 1, 'door');
  ctx.securityConsole = { x: -24.5, z: 16.74, y: B + 0.95, level: 1, radius: 2.35, interactX: -23.2, interactZ: 16.2 };
  ctx.zoneLight('security', '#9bd8ff', 16, 9, -24.0, B + 2.7, 16.0);
}

function buildCinema(ctx) {
  const { root, MAT, box, rbox, cyl, plane, solid, std, addSign, glowMat, zones } = ctx;
  const B = FLOOR_H, H = B + 5.2;
  // shell
  ctx.wall(-9.74, -9.6, 18.0, 27.4, B, H, MAT.wall, { level: 1, tag: 'cinemaWall' });
  ctx.wall(9.6, 9.74, 18.0, 27.4, B, H, MAT.wall, { level: 1, tag: 'cinemaWall' });
  ctx.wall(-9.74, 9.74, 27.4, 27.54, B, H, MAT.wall, { level: 1, tag: 'cinemaWall' });
  box(19.5, 0.2, 9.5, MAT.ceiling, 0, H + 0.1, 22.7, { cast: false });
  const carpetMat = new THREE.MeshStandardMaterial({ map: carpetTexture('#56101e', '#d9a85a', [6, 3]), roughness: 0.95, envMap: ctx.envMap, envMapIntensity: 0.1 });
  plane(19.2, 9.4, carpetMat, 0, B + 0.012, 22.7, { rx: -Math.PI / 2, receive: true });
  // acoustic side walls + sconces
  for (const sx of [-9.57, 9.57]) {
    box(0.05, 4.6, 8.9, std('#37131e', { roughness: 0.88 }), sx, B + 2.5, 22.75, { cast: false });
    for (let z = 18.7; z < 27.2; z += 0.95) box(0.07, 4.5, 0.09, MAT.brassDark, sx + (sx < 0 ? 0.035 : -0.035), B + 2.5, z, { cast: false });
    for (const z of [20.0, 22.0, 24.0, 26.0]) {
      box(0.14, 0.34, 0.18, MAT.brass, sx + (sx < 0 ? 0.1 : -0.1), B + 3.0, z, { cast: false });
      sphere(root, 0.14, glowMat('cinema', '#ffd7a0', 2.5), sx + (sx < 0 ? 0.19 : -0.19), B + 3.0, z, { receive: false });
    }
  }
  // ceiling cove + soft pendant strips
  box(14.0, 0.05, 0.14, glowMat('cinema', '#ffcf8a', 2.0), 0, H - 0.08, 20.6, { cast: false });
  box(11.0, 0.05, 0.14, glowMat('cinema', '#ffcf8a', 1.6), 0, H - 0.08, 23.2, { cast: false });

  // screen with a living aurora film
  box(14.2, 3.9, 0.28, MAT.black, 0, B + 2.92, 27.46, { cast: false });
  const live = liveScreen('cinema');
  const sMat = new THREE.MeshBasicMaterial({ map: live.texture, toneMapped: true, color: new THREE.Color(1.5, 1.5, 1.5) });
  plane(13.3, 3.1, sMat, 0, B + 2.92, 27.3, { ry: Math.PI, renderOrder: 1 });
  ctx.screens.push({ draw: live.draw, acc: 0.1, kind: 'cinema' });
  // stage
  rbox(14.8, 0.5, 1.4, 0.06, std('#1b1318', { roughness: 0.6 }), 0, B + 0.25, 26.68, { cast: true });
  box(14.6, 0.05, 0.08, glowMat('cinema', '#ffcf8a', 2.0), 0, B + 0.53, 25.99, { cast: false });
  solid(-7.4, 7.4, 26.0, 27.4, { level: 1, y0: B, y1: B + 0.52, sight: false, tag: 'stage' });

  // seats (instanced): 6 rows, 7 seats each side of the centre aisle
  const rows = [21.9, 22.65, 23.4, 24.15, 24.9, 25.65];
  const seatItems = [], backItems = [];
  for (const rz of rows) for (const side of [-1, 1]) for (let i = 0; i < 7; i++) {
    const sx = side * (1.92 + i * 0.78);
    seatItems.push({ x: sx, y: B + 0.42, z: rz });
    backItems.push({ x: sx, y: B + 0.76, z: rz - 0.25 });
  }
  const fabric = std('#ffffff', { roughness: 0.96, env: 0.06 });
  ctx.instanced(new THREE.BoxGeometry(0.56, 0.12, 0.52), fabric, seatItems.map((s) => ({ ...s, color: '#8e1c2a' })), { cast: true });
  ctx.instanced(new THREE.BoxGeometry(0.56, 0.62, 0.11), fabric, backItems.map((s) => ({ ...s, color: '#7b1623' })), { cast: true });
  // arm rests as one long dark bar per side block
  for (const side of [-1, 1]) for (const rz of rows) box(5.55, 0.06, 0.08, std('#20161a', { roughness: 0.6 }), side * 4.28, B + 0.56, rz, { cast: false });
  solid(-7.02, -1.48, 21.5, 25.98, { level: 1, y0: B, y1: B + 1.15, sight: true, tag: 'cinemaSeats' });
  solid(1.48, 7.02, 21.5, 25.98, { level: 1, y0: B, y1: B + 1.15, sight: true, tag: 'cinemaSeats' });
  // aisle step lights
  for (let z = 21.5; z <= 26.0; z += 1.1) for (const sx of [-1.18, 1.18]) box(0.22, 0.035, 0.1, ctx.basicMat('#ffbe6a', 1.7), sx, B + 0.03, z, { cast: false });

  // posters on the inside of the front wall
  for (const [i, px] of [[0, -6.6], [1, -4.9], [2, 4.9], [3, 6.6]]) {
    const pm = new THREE.MeshBasicMaterial({ map: posterTexture(i), toneMapped: true, color: new THREE.Color(1.08, 1.08, 1.08) });
    plane(1.22, 1.84, pm, px, B + 2.35, 18.17, { renderOrder: 1 });
    box(1.4, 2.02, 0.06, MAT.black, px, B + 2.35, 18.14, { cast: false });
  }

  // projection booth in the rear-right corner
  ctx.wall(6.72, 9.6, 20.92, 21.04, B, B + 1.25, MAT.wallSoft, { level: 1, tag: 'booth' });
  const glass = box(2.84, 1.2, 0.045, MAT.glass, 8.16, B + 1.88, 20.98, { cast: false, receive: false });
  glass.renderOrder = 2;
  solid(6.72, 9.6, 20.94, 21.02, { level: 1, y0: B + 1.25, y1: B + 2.5, sight: false, tag: 'boothGlass' });
  box(2.9, 0.06, 0.1, MAT.brass, 8.16, B + 2.5, 20.98, { cast: false });
  ctx.wall(6.62, 6.74, 18.15, 19.05, B, B + 2.5, MAT.wallSoft, { level: 1, tag: 'booth' });
  ctx.wall(6.62, 6.74, 20.35, 21.0, B, B + 2.5, MAT.wallSoft, { level: 1, tag: 'booth' });
  box(3.0, 0.1, 2.9, MAT.ceiling, 8.1, B + 2.55, 19.58, { cast: false });
  // pedestal with the third Star Drop
  rbox(0.58, 0.95, 0.58, 0.04, std('#111827', { roughness: 0.22, metalness: 0.55, env: 0.9 }), 8.05, B + 0.475, 20.2, { cast: true });
  box(0.66, 0.035, 0.66, MAT.brass, 8.05, B + 0.965, 20.2, { cast: true });
  box(0.5, 0.025, 0.5, glowMat('cinema', '#ffd27a', 2.2), 8.05, B + 0.99, 20.2, { cast: false });
  solid(7.74, 8.36, 19.89, 20.51, { level: 1, y0: B, y1: B + 1.0, sight: true, tag: 'boothPedestal' });
  ctx.addDrop({ id: 'dropCinema', name: 'Reel Seven', shop: 'LUMIÈRE', x: 8.05, z: 20.2, baseY: B + 1.76, interactY: B + 1.76, level: 1, pedestalTop: B + 1.0 });
  // projector on its stand (the whole rig can be stolen)
  const projG = new THREE.Group();
  root.add(projG);
  box(0.24, 0.92, 0.24, MAT.darkMetal, 8.62, B + 0.46, 19.22, { cast: true, parent: projG });
  rbox(0.46, 0.24, 0.52, 0.04, std('#1a2231', { roughness: 0.4, metalness: 0.6, env: 0.8 }), 8.62, B + 1.03, 19.22, { cast: true, parent: projG });
  cyl(0.085, 0.1, 0.18, 14, MAT.black, 8.62, B + 1.05, 19.52, { rx: Math.PI / 2, cast: false, parent: projG });
  cyl(0.065, 0.065, 0.02, 14, ctx.basicMat('#8fe6ff', 2.0), 8.62, B + 1.05, 19.62, { rx: Math.PI / 2, cast: false, parent: projG });
  box(0.06, 0.03, 0.04, ctx.basicMat('#5cffb0', 2.0), 8.45, B + 1.14, 18.95, { cast: false, parent: projG });
  ctx.addLootSpot({ id: 'cinemaProjector', zone: 'cinema', level: 1, verb: 'Take', label: 'the film projector', x: 8.62, z: 19.22, r: 1.65, generous: true, value: 1400, count: 1, hide: [projG], noiseR: 2.4 });
  // projection sign over the doorway (faces west)
  addSign(null, plainTextTexture({ text: 'PROJECTION', w: 512, h: 100, size: 52, color: '#ffe2ad', bg: 'rgba(10,8,12,0.86)', letterSpacing: 4 }), 1.1, 0.22, 6.6, B + 2.22, 19.7, -Math.PI / 2, { power: 1.05 });

  // lockers in the rear-left corner (hiding spot)
  ctx.wall(-9.6, -9.0, 18.2, 20.05, B, B + 2.05, std('#183c4c', { roughness: 0.45, metalness: 0.5, env: 0.7 }), { level: 1, tag: 'cinemaLockers' });
  for (let i = 0; i < 3; i++) {
    const lz = 18.52 + i * 0.6;
    box(0.03, 0.06, 0.34, MAT.steel, -8.985, B + 1.58, lz, { cast: false });
    box(0.03, 0.06, 0.34, MAT.steel, -8.985, B + 1.46, lz, { cast: false });
    box(0.04, 0.11, 0.045, MAT.brass, -8.975, B + 1.0, lz + 0.17, { cast: false });
    box(0.012, 1.95, 0.02, MAT.black, -8.978, B + 1.02, lz - 0.3, { cast: false });
  }
  ctx.addHideSpot({ id: 'lockerCinema', type: 'locker', x: -8.35, z: 19.15, level: 1, camX: -9.25, camY: 1.45, camZ: 19.15, camYaw: -Math.PI / 2, label: 'locker' });

  ctx.zoneLight('cinema', '#ffcf8a', 26, 15, 0, B + 4.2, 20.4);
  ctx.zoneLight(null, '#59d8ff', 30, 19, 0, B + 3.7, 26.2);
}

export function buildUpper(ctx) {
  const { MAT, box, addSign } = ctx;
  const B = FLOOR_H;
  buildRails(ctx);
  buildDeckDressing(ctx);
  // wall between the deck and the cinema, with the entrance gap
  ctx.wall(-26.0, -3.2, 17.95, 18.15, B, 8.7, MAT.facade, { level: 1, tag: 'cinemaFront' });
  ctx.wall(3.2, 26.0, 17.95, 18.15, B, 8.7, MAT.facade, { level: 1, tag: 'cinemaFront' });
  box(6.4, 1.55, 0.2, MAT.facade, 0, B + 3.725, 18.05, { cast: false });
  box(52.0, 0.08, 0.26, MAT.brass, 0, B + 0.05, 17.9, { cast: false });
  box(52.0, 0.06, 0.22, MAT.brass, 0, 7.15, 17.92, { cast: false });
  // LUMIÈRE neon above the doors + sconces
  addSign('cinema', signTexture({ text: 'LUMIÈRE', sub: 'CINEMA · SIX SCREENS · DOLBY ATMOS', w: 1024, h: 260, size: 168, italic: true, color: '#ffd79a', glowColor: '#ffae4a', subColor: '#ffe9cc', subSize: 30 }), 8.8, 2.1, 0, 7.76, 17.93, Math.PI, { power: 1.55 });
  for (const sx of [-4.6, 4.6]) {
    box(0.14, 0.42, 0.16, MAT.brass, sx, 6.55, 17.86, { cast: false });
    sphere(ctx.root, 0.13, ctx.glowMat('cinema', '#ffd7a0', 2.5), sx, 6.55, 17.78, { receive: false });
  }
  // film posters flanking the cinema doors
  for (const [i, px] of [[2, -6.8], [3, 6.8], [0, -10.4], [1, 10.4]]) {
    box(1.42, 2.06, 0.07, MAT.black, px, B + 1.62, 17.92, { cast: false });
    addSign('atrium', posterTexture(i), 1.24, 1.86, px, B + 1.62, 17.88, Math.PI, { power: 1.15 });
  }
  // cinema double doors (swing into the cinema)
  const dl = ctx.addDoor({ hingeX: -3.2, hingeZ: 17.97, width: 3.2, height: 2.95, level: 1, closedYaw: 0, delta: -1.4, style: 'wood' });
  const dr = ctx.addDoor({ hingeX: 3.2, hingeZ: 17.97, width: 3.2, height: 2.95, level: 1, closedYaw: Math.PI, delta: 1.4, style: 'wood' });
  ctx.registerDoorGroup('cinemaDoors', [dl, dr], { x: 0, z: 17.55, y: B + 1.4, level: 1 }, 'cinema doors', 1, 'door');
  buildSecurity(ctx);
  buildCinema(ctx);
}
