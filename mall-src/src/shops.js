import * as THREE from 'three';
import { FLOOR_H } from './core.js';
import { signTexture, woodTexture, checkerTexture, liveScreen, rng } from './textures.js';

const TOY_COLORS = ['#e94b3c', '#f5b82e', '#2f9e8f', '#3d7bd9', '#e86aa6', '#8a5cd6', '#f28c28', '#58b947', '#f2e6cf'];
const MARKET_COLORS = ['#d94b3d', '#e6a23c', '#3c9e6a', '#3d6fc4', '#e8d9b8', '#8d4cb5', '#c93c7c', '#55b6c9', '#f0eee6', '#7a4a2a'];
const CLOTH_COLORS = ['#8e2f45', '#d7b98a', '#27364d', '#e9dfd2', '#55705d', '#3a2b2b', '#c98d6b', '#6c4e7d', '#b85c4a', '#d9d2c5'];

function sphere(root, r, mat, x, y, z, o = {}) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, o.seg || 12, o.seg ? Math.max(8, o.seg - 2) : 9), mat);
  m.position.set(x, y, z);
  if (o.sx || o.sy || o.sz) m.scale.set(o.sx || 1, o.sy || 1, o.sz || 1);
  m.castShadow = o.cast === true;
  m.receiveShadow = o.receive !== false;
  (o.parent || root).add(m);
  return m;
}

function mannequin(ctx, x, z, dressColor, skin = '#efe4d2') {
  const { root, MAT, cyl, box, std } = ctx;
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  root.add(g);
  cyl(0.32, 0.36, 0.06, 22, MAT.darkMetal, 0, 0.03, 0, { parent: g, cast: true });
  cyl(0.03, 0.03, 0.62, 10, MAT.brass, 0, 0.36, 0, { parent: g, cast: true });
  cyl(0.2, 0.27, 0.7, 16, std(dressColor, { roughness: 0.72 }), 0, 0.62, 0, { parent: g, cast: true });
  cyl(0.23, 0.2, 0.56, 16, std(skin, { roughness: 0.55 }), 0, 1.24, 0, { parent: g, cast: true });
  cyl(0.07, 0.09, 0.12, 12, std(skin, { roughness: 0.55 }), 0, 1.55, 0, { parent: g });
  sphere(root, 0.1, std(skin, { roughness: 0.55 }), 0, 1.63, 0, { parent: g });
  sphere(root, 0.115, std(dressColor, { roughness: 0.72 }), -0.25, 1.44, 0, { parent: g, cast: true });
  sphere(root, 0.115, std(dressColor, { roughness: 0.72 }), 0.25, 1.44, 0, { parent: g, cast: true });
  // gold necklace
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.016, 6, 18), MAT.brass);
  ring.rotation.x = Math.PI / 2;
  ring.position.set(0, 1.5, 0);
  g.add(ring);
  return g;
}

function buildClothing(ctx) {
  const { root, MAT, box, rbox, cyl, plane, solid, std, addSign, zoneGlowBox, glowMat, zones } = ctx;
  const zone = 'clothing';
  const floorMat = ctx.phys({ map: woodTexture('#7a5136', '#3a2213', [4, 4]), roughness: 0.3, metalness: 0.05, clearcoat: 0.55, clearcoatRoughness: 0.2, envMapIntensity: 0.5 });
  plane(11.45, 12.4, floorMat, -25.67, 0.02, -17.25, { rx: -Math.PI / 2, receive: true });
  // wine-coloured back / side wall panels
  box(11.2, 4.0, 0.05, std('#40202f', { roughness: 0.8 }), -25.67, 2.15, -23.36, { cast: false });
  box(0.05, 4.0, 12.3, std('#341a28', { roughness: 0.82 }), -20.1, 2.15, -17.25, { cast: false });
  box(0.05, 4.0, 12.3, std('#341a28', { roughness: 0.82 }), -31.3, 2.15, -17.25, { cast: false });
  // ceiling cove
  box(11.2, 0.08, 0.1, glowMat(zone, '#ffb69a', 2.0), -25.67, 4.24, -12.2, { cast: false });
  box(11.2, 0.08, 0.1, glowMat(zone, '#ffb69a', 2.0), -25.67, 4.24, -22.2, { cast: false });
  // warm wood slat feature at the back
  for (let i = 0; i < 9; i++) box(0.09, 2.3, 0.07, MAT.brassDark, -24.6 + i * 0.22, 2.65, -23.33, { cast: false });
  addSign(zone, signTexture({ text: 'VELVET & VANE', sub: 'THE AUTUMN EDIT', w: 1024, h: 220, size: 118, italic: true, color: '#ffc4cf', glowColor: '#ff6f91', subColor: '#f4dcc6' }), 5.2, 1.1, -23.6, 3.1, -23.3, 0, { power: 1.3 });

  // fitting rooms (back-left)
  box(3.7, 2.55, 0.12, std('#2a1622', { roughness: 0.8 }), -29.45, 1.3, -21.06, { cast: true });
  for (const dx of [-1.22, 0, 1.22]) {
    box(0.09, 2.45, 0.2, MAT.woodDark, -29.45 + dx, 1.2, -20.99, { cast: true });
    box(0.92, 2.05, 0.05, std(dx < 0 ? '#b04a63' : dx > 0 ? '#c98a6b' : '#8f3f58', { roughness: 0.92 }), -29.45 + dx * 0.5 + 0.3, 1.28, -20.96, { cast: false });
    box(0.92, 0.08, 0.07, MAT.brass, -29.45 + dx * 0.5 + 0.3, 2.36, -20.94, { cast: false });
  }
  box(3.5, 0.07, 0.07, MAT.brass, -29.45, 2.48, -20.94, { cast: false });
  solid(-31.3, -27.55, -21.2, -20.86, { y0: 0, y1: 2.6, sight: true, tag: 'fitting' });
  box(0.5, 0.42, 0.42, std('#2a1622', { roughness: 0.8 }), -30.1, 0.21, -21.5, { cast: false });

  // clothes racks (every rack is its own stealable display)
  const clothMat = std('#ffffff', { roughness: 0.88, env: 0.15 });
  const clothGeo = new THREE.BoxGeometry(1, 1, 1);
  const rackMesh = (items) => (items.length ? ctx.instanced(clothGeo, clothMat, items) : null);
  const addRackRow = (x1, x2, z, id, label, value) => {
    cyl(0.025, 0.025, 1.74, 8, MAT.brass, x1, 0.87, z, { cast: true });
    cyl(0.025, 0.025, 1.74, 8, MAT.brass, x2, 0.87, z, { cast: true });
    box(x2 - x1, 0.035, 0.035, MAT.brass, (x1 + x2) / 2, 1.72, z, { cast: true });
    const items = [];
    for (let x = x1 + 0.24; x < x2 - 0.1; x += 0.36) {
      items.push({ x, y: 1.2, z: z + (Math.random() - 0.5) * 0.06, sx: 0.33, sy: 0.86 + Math.random() * 0.16, sz: 0.46, color: CLOTH_COLORS[Math.floor(Math.random() * CLOTH_COLORS.length)] });
    }
    solid(x1 - 0.08, x2 + 0.08, z - 0.34, z + 0.34, { y0: 0, y1: 1.82, sight: true, tag: 'rack' });
    ctx.addLootSpot({ id, zone, verb: 'Strip', label, x: (x1 + x2) / 2, z, r: 2.75, value, count: items.length, hide: [rackMesh(items)] });
  };
  addRackRow(-31.15, -26.95, -19.65, 'rackOne', 'rack one', 680);
  addRackRow(-31.15, -26.95, -17.75, 'rackTwo', 'rack two', 720);
  // rack along the east side
  const rz1 = -22.2, rz2 = -18.3, rx = -21.0;
  cyl(0.025, 0.025, 1.74, 8, MAT.brass, rx, 0.87, rz1, { cast: true });
  cyl(0.025, 0.025, 1.74, 8, MAT.brass, rx, 0.87, rz2, { cast: true });
  box(0.035, 0.035, rz2 - rz1, MAT.brass, rx, 1.72, (rz1 + rz2) / 2, { cast: true });
  const eastItems = [];
  for (let z = rz1 + 0.24; z < rz2 - 0.1; z += 0.36) {
    eastItems.push({ x: rx + (Math.random() - 0.5) * 0.06, y: 1.2, z, sx: 0.46, sy: 0.86 + Math.random() * 0.16, sz: 0.33, color: CLOTH_COLORS[Math.floor(Math.random() * CLOTH_COLORS.length)] });
  }
  solid(rx - 0.34, rx + 0.34, rz1 - 0.08, rz2 + 0.08, { y0: 0, y1: 1.82, sight: true, tag: 'rack' });
  ctx.addLootSpot({ id: 'rackWindow', zone, verb: 'Strip', label: 'the window rack', x: rx, z: (rz1 + rz2) / 2, r: 2.75, value: 760, count: eastItems.length, hide: [rackMesh(eastItems)] });

  // lockers on the west wall (hiding spot)
  for (let i = 0; i < 3; i++) {
    const lz = -16.32 + i * 0.62;
    box(0.52, 1.98, 0.58, std('#163c4c', { roughness: 0.45, metalness: 0.5, env: 0.7 }), -30.94, 0.99, lz, { cast: true });
    box(0.02, 0.06, 0.36, MAT.steel, -30.665, 1.55, lz, { cast: false });
    box(0.02, 0.06, 0.36, MAT.steel, -30.665, 1.45, lz, { cast: false });
    box(0.035, 0.1, 0.04, MAT.brass, -30.66, 1.0, lz + 0.18, { cast: false });
  }
  box(0.05, 0.1, 1.9, MAT.brass, -30.68, 2.0, -15.7, { cast: false });
  solid(-31.3, -30.62, -16.7, -14.7, { y0: 0, y1: 2.05, sight: true, tag: 'lockers' });
  ctx.addHideSpot({ id: 'lockerClothing', type: 'locker', x: -30.02, z: -15.7, level: 0, camX: -30.86, camY: 1.45, camZ: -15.7, camYaw: -Math.PI / 2, label: 'locker' });

  // central display table with folded knitwear
  rbox(2.2, 0.12, 1.1, 0.05, MAT.woodDark, -25.6, 0.82, -15.9, { cast: true });
  for (const sx of [-0.9, 0.9]) for (const sz of [-0.4, 0.4]) box(0.07, 0.78, 0.07, MAT.brass, -25.6 + sx, 0.4, -15.9 + sz, { cast: true });
  const knit = [];
  for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) knit.push({ x: -26.35 + i * 0.38, y: 0.92 + j * 0.085, z: -16.12 + j * 0.36, sx: 0.3, sy: 0.075, sz: 0.3, color: CLOTH_COLORS[(i * 3 + j) % CLOTH_COLORS.length] });
  const knitMesh = ctx.instanced(clothGeo, clothMat, knit);
  solid(-26.72, -24.48, -16.46, -15.34, { y0: 0, y1: 0.92, sight: true, tag: 'table' });
  ctx.addLootSpot({ id: 'knitTable', zone, verb: 'Clear', label: 'the folded knitwear table', x: -25.6, z: -15.9, r: 2.15, generous: true, value: 390, count: knit.length, hide: [knitMesh] });

  // mannequins in the windows (their outfits can be stolen)
  [['#c0465f', 'the burgundy window outfit'], ['#d8b37c', 'the gold slip dress'], ['#2e6f6a', 'the teal evening dress']].forEach(([col, label], i) => {
    const mx = [-29.8, -26.5, -21.35][i], mz = -13.35;
    const g = mannequin(ctx, mx, mz, col);
    const mc = solid(mx - 0.3, mx + 0.3, mz - 0.3, mz + 0.3, { y0: 0, y1: 1.9, sight: false, tag: 'mannequin' });
    ctx.addLootSpot({ id: 'mannequin' + i, zone, verb: 'Strip', label, x: mx, z: mz, ix: mx, iz: mz + 0.9, r: 1.75, generous: true, value: 450, count: 1, hide: [g], colliders: [mc] });
  });
  // window display pods
  for (const dx of [-28.15, -20.2]) rbox(3.0, 0.16, 1.2, 0.04, MAT.brassDark, dx, 0.08, -13.4, { cast: true });

  // checkout counter
  rbox(1.7, 1.0, 2.0, 0.06, MAT.woodDark, -21.25, 0.5, -14.2, { cast: true });
  rbox(1.82, 0.07, 2.12, 0.03, MAT.brass, -21.25, 1.03, -14.2, { cast: true });
  rbox(0.42, 0.3, 0.36, 0.04, MAT.darkMetal, -21.2, 1.24, -13.7, { cast: true });
  box(0.26, 0.2, 0.03, glowMat(zone, '#ffb69a', 2.0), -21.2, 1.28, -13.51, { cast: false });
  solid(-22.16, -20.34, -15.26, -13.14, { y0: 0, y1: 1.08, sight: true, tag: 'counter' });
  // pendant lamps
  for (const lx of [-28.6, -25.6, -22.6]) {
    cyl(0.012, 0.012, 0.9, 6, MAT.darkMetal, lx, 3.84, -15.2, { cast: false });
    const shade = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.28, 20, 1, true), std('#c99a55', { metalness: 0.8, roughness: 0.3, env: 1 }));
    shade.position.set(lx, 3.3, -15.2);
    shade.material.side = THREE.DoubleSide;
    root.add(shade);
    glowMat(zone, '#ffd9b8', 2.4);
    sphere(root, 0.11, ctx.glowMat(zone, '#ffd9b0', 2.6), lx, 3.24, -15.2, { receive: false });
  }
  ctx.zoneLight(zone, '#ffb58a', 44, 15, -25.4, 3.3, -17.2);
  ctx.zoneLight(zone, '#ff9aa8', 26, 12, -24.6, 2.8, -13.2);
}

function buildVolt(ctx) {
  const { root, MAT, box, rbox, cyl, plane, solid, std, addSign, glowMat, zones, basicMat } = ctx;
  const zone = 'volt';
  const floorMat = ctx.phys({ color: '#0b0f18', roughness: 0.16, metalness: 0.35, clearcoat: 1.0, clearcoatRoughness: 0.08, envMapIntensity: 0.85 });
  plane(11.65, 12.4, floorMat, -14.0, 0.02, -17.25, { rx: -Math.PI / 2, receive: true });
  box(11.9, 4.0, 0.05, std('#0c1526', { roughness: 0.75 }), -14.0, 2.15, -23.36, { cast: false });
  // edge neon
  for (const ex of [-19.72, -8.38]) box(0.05, 3.9, 0.07, glowMat(zone, '#2fd7ff', 2.2), ex, 2.1, -23.3, { cast: false });
  box(9.0, 0.05, 0.1, glowMat(zone, '#2fd7ff', 2.0), -14.0, 4.2, -22.6, { cast: false });
  box(9.0, 0.05, 0.1, glowMat(zone, '#2fd7ff', 2.0), -14.0, 4.2, -12.2, { cast: false });

  // TV wall
  box(10.6, 0.62, 0.6, std('#151b28', { roughness: 0.5, metalness: 0.4, env: 0.5 }), -14.2, 0.31, -23.08, { cast: true });
  solid(-19.6, -8.5, -23.4, -22.76, { y0: 0, y1: 0.68, sight: true, tag: 'tvConsole' });
  const screenDefs = [
    { x: -17.4, y: 3.0, w: 2.1, h: 1.12, kind: 'voltA' },
    { x: -17.4, y: 1.65, w: 2.1, h: 1.12, kind: 'voltC' },
    { x: -14.0, y: 2.45, w: 3.8, h: 1.9, kind: 'voltB' },
    { x: -10.6, y: 3.0, w: 2.1, h: 1.12, kind: 'voltC' },
    { x: -10.6, y: 1.65, w: 2.1, h: 1.12, kind: 'voltA' },
  ];
  const tvStacks = [new THREE.Group(), new THREE.Group(), new THREE.Group()];
  tvStacks.forEach((g) => root.add(g));
  const tvStackFor = (x) => (x < -15.5 ? tvStacks[0] : x > -12.5 ? tvStacks[2] : tvStacks[1]);
  screenDefs.forEach((sd, i) => {
    box(sd.w + 0.14, sd.h + 0.14, 0.08, MAT.black, sd.x, sd.y, -23.34, { cast: false });
    const live = liveScreen(sd.kind);
    const onC = new THREE.Color(1.45, 1.45, 1.45), offC = new THREE.Color(0.045, 0.045, 0.05);
    const mat = new THREE.MeshBasicMaterial({ map: live.texture, color: onC.clone(), toneMapped: true });
    plane(sd.w, sd.h, mat, sd.x, sd.y, -23.295, { renderOrder: 1, parent: tvStackFor(sd.x) });
    zones.volt.mats.push({ mat, on: onC, off: offC });
    ctx.screens.push({ draw: live.draw, acc: i * 0.07, kind: sd.kind });
  });
  ctx.addLootSpot({ id: 'voltTvL', zone, verb: 'Unhook', label: 'the left TV stack', x: -17.4, z: -22.55, r: 2.35, generous: true, value: 560, count: 2, hide: [tvStacks[0]], noiseR: 2.6 });
  ctx.addLootSpot({ id: 'voltTvC', zone, verb: 'Unhook', label: 'the 85-inch centre TV', x: -14.0, z: -22.55, r: 2.35, generous: true, value: 980, count: 1, hide: [tvStacks[1]], noiseR: 2.6 });
  ctx.addLootSpot({ id: 'voltTvR', zone, verb: 'Unhook', label: 'the right TV stack', x: -10.6, z: -22.55, r: 2.35, generous: true, value: 560, count: 2, hide: [tvStacks[2]], noiseR: 2.6 });
  addSign(zone, signTexture({ text: 'VOLT', w: 512, h: 160, size: 126, family: 'ui', weight: 800, italic: true, color: '#5fe9ff', glowColor: '#19b8ff' }), 2.4, 0.75, -14.0, 4.18, -23.25, 0, { power: 1.4 });

  // side shelves (each half is its own stealable display)
  const shelfColors = ['#5fe9ff', '#ff5fa2', '#ffd166', '#b388ff', '#7dffb6', '#f4f4f4'];
  const shelfMat = std('#ffffff', { roughness: 0.45, metalness: 0.2 });
  const shelfGeo = new THREE.BoxGeometry(1, 1, 1);
  for (const side of [-1, 1]) {
    const shelfX = side < 0 ? -19.5 : -8.5;
    const inner = side < 0 ? 1 : -1;
    const sideName = side < 0 ? 'west' : 'east';
    box(0.52, 0.14, 8.0, MAT.darkMetal, shelfX, 0.09, -17.6, { cast: true });
    box(0.5, 0.06, 8.0, MAT.steelDark, shelfX, 2.34, -17.6, { cast: true });
    for (const sy of [0.62, 1.16, 1.7]) box(0.46, 0.04, 8.0, MAT.steelDark, shelfX, sy, -17.6, { cast: false });
    box(0.03, 3.2, 8.0, std('#0e1626', { roughness: 0.6 }), shelfX - inner * 0.27, 1.65, -17.6, { cast: false });
    solid(shelfX - 0.3, shelfX + 0.3, -21.7, -13.5, { y0: 0, y1: 2.38, sight: true, tag: 'shelf' });
    for (const [hi, zLo, zHi] of [[0, -21.32, -17.62], [1, -17.5, -13.8]]) {
      const items = [];
      for (const sy of [0.62, 1.16, 1.7]) {
        for (let z = zLo; z < zHi; z += 0.44) {
          items.push({ x: shelfX + inner * 0.08, y: sy + 0.19, z, sx: 0.26, sy: 0.3, sz: 0.32, color: shelfColors[Math.floor(Math.random() * shelfColors.length)] });
        }
      }
      const mesh = ctx.instanced(shelfGeo, shelfMat, items);
      ctx.addLootSpot({
        id: `voltShelf${side < 0 ? 'W' : 'E'}${hi}`, zone, verb: 'Clear', label: `the ${sideName} shelf (${hi ? 'front' : 'back'} half)`,
        x: shelfX + inner * 0.6, z: (zLo + zHi) / 2, r: 2.55, generous: true,
        value: hi ? (side < 0 ? 360 : 460) : (side < 0 ? 420 : 540), count: items.length, hide: [mesh],
      });
    }
  }

  // demo tables
  const demoMat = std('#ffffff', { roughness: 0.3, metalness: 0.5, env: 0.9 });
  const demoGeo = new THREE.BoxGeometry(1, 1, 1);
  [['the tablet display', -17.2, 560], ['the phone display', -10.8, 520]].forEach(([label, tx, value], ti) => {
    rbox(2.2, 0.1, 1.0, 0.04, std('#123049', { roughness: 0.25, metalness: 0.4, env: 0.8 }), tx, 0.88, -18.6, { cast: true });
    for (const sx of [-0.9, 0.9]) box(0.16, 0.82, 0.74, MAT.darkMetal, tx + sx, 0.42, -18.6, { cast: true });
    box(2.1, 0.035, 0.05, glowMat(zone, '#37dcff', 2.2), tx, 0.94, -18.11, { cast: false });
    const items = [];
    for (let k = 0; k < 4; k++) {
      items.push({ x: tx - 0.78 + k * 0.52, y: 1.04, z: -18.72, sx: 0.34, sy: 0.035, sz: 0.5, color: k % 2 ? '#dfe9f5' : '#1b2333' });
      items.push({ x: tx - 0.78 + k * 0.52, y: 0.985, z: -18.72, sx: 0.28, sy: 0.05, sz: 0.4, color: '#0b1322' });
    }
    solid(tx - 1.12, tx + 1.12, -19.12, -18.08, { y0: 0, y1: 0.95, sight: true, tag: 'demoTable' });
    const mesh = ctx.instanced(demoGeo, demoMat, items);
    ctx.addLootSpot({ id: 'voltDemo' + ti, zone, verb: 'Grab', label, x: tx, z: -18.4, r: 2.0, generous: true, value, count: 4, hide: [mesh] });
  });

  // pedestal for the first Star Drop
  rbox(0.82, 0.95, 0.82, 0.05, std('#111827', { roughness: 0.22, metalness: 0.55, env: 0.9 }), -14.0, 0.48, -21.3, { cast: true });
  box(0.9, 0.035, 0.9, MAT.brass, -14.0, 0.965, -21.3, { cast: true });
  box(0.72, 0.025, 0.72, glowMat(zone, '#5fe9ff', 2.2), -14.0, 0.992, -21.3, { cast: false });
  solid(-14.45, -13.55, -21.75, -20.85, { y0: 0, y1: 1.0, sight: true, tag: 'pedestal' });
  ctx.addDrop({ id: 'dropVolt', name: 'Aurora handheld', shop: 'VOLT', x: -14.0, z: -21.3, baseY: 1.78, interactY: 1.78, level: 0, pedestalTop: 1.0 });

  // checkout counter
  rbox(2.6, 1.0, 1.4, 0.06, std('#111a2b', { roughness: 0.4, metalness: 0.4, env: 0.6 }), -10.5, 0.5, -12.8, { cast: true });
  rbox(2.72, 0.07, 1.52, 0.03, MAT.steelDark, -10.5, 1.03, -12.8, { cast: true });
  box(2.2, 0.035, 1.2, glowMat(zone, '#37dcff', 2.0), -10.5, 1.075, -12.8, { cast: false });
  rbox(0.42, 0.34, 0.12, 0.03, MAT.black, -9.9, 1.25, -12.5, { cast: true });
  solid(-11.86, -9.14, -13.56, -12.04, { y0: 0, y1: 1.1, sight: true, tag: 'counter' });
  ctx.addLootSpot({ id: 'voltTill', zone, verb: 'Rob', label: 'the VOLT register', x: -10.5, z: -11.95, r: 1.35, generous: true, value: 480, count: 1, sound: 'cash' });

  // breakable glass display cabinet
  rbox(1.34, 0.56, 0.62, 0.04, std('#151c2b', { roughness: 0.35, metalness: 0.5, env: 0.7 }), -17.1, 0.28, -14.6, { cast: true });
  solid(-17.8, -16.4, -14.95, -14.25, { y0: 0, y1: 0.6, sight: true, tag: 'cabinetBase' });
  const glassG = new THREE.Group();
  root.add(glassG);
  const gY = 1.0, gh = 0.88;
  plane(1.28, gh, MAT.glassBright, -17.1, gY, -14.29, { parent: glassG, renderOrder: 2 });
  plane(1.28, gh, MAT.glassBright, -17.1, gY, -14.91, { parent: glassG, renderOrder: 2 });
  plane(0.6, gh, MAT.glassBright, -17.75, gY, -14.6, { parent: glassG, ry: Math.PI / 2, renderOrder: 2 });
  plane(0.6, gh, MAT.glassBright, -16.45, gY, -14.6, { parent: glassG, ry: Math.PI / 2, renderOrder: 2 });
  plane(1.28, 0.6, MAT.glassBright, -17.1, 1.45, -14.6, { parent: glassG, rx: -Math.PI / 2, renderOrder: 2 });
  const edgeMat = ctx.glowMat(zone, '#37dcff', 2.4);
  for (const xx of [-17.75, -16.45]) for (const zz of [-14.9, -14.3]) box(0.025, 0.92, 0.025, edgeMat, xx, 1.0, zz, { parent: glassG, cast: false });
  for (const yy of [0.57, 1.45]) { box(1.32, 0.025, 0.025, edgeMat, -17.1, yy, -14.28, { parent: glassG, cast: false }); box(1.32, 0.025, 0.025, edgeMat, -17.1, yy, -14.92, { parent: glassG, cast: false }); }
  rbox(0.5, 0.34, 0.4, 0.04, std('#dfe7f2', { roughness: 0.3, metalness: 0.4 }), -17.1, 0.79, -14.6, { parent: glassG, cast: false });
  box(0.44, 0.26, 0.03, basicMat('#4fe8ff', 1.4), -17.1, 0.82, -14.385, { parent: glassG, cast: false });
  ctx.addBreakable({ id: 'voltGlass', kind: 'glassCase', x: -17.1, z: -14.6, y0: 0.56, y1: 1.46, radius: 0.95, level: 0, group: glassG, shardColor: '#aeeaff' });

  ctx.zoneLight(zone, '#35d8ff', 48, 16, -14.0, 3.25, -17.2);
  ctx.zoneLight(zone, '#ff4fa3', 24, 11, -14.0, 2.5, -21.4);
}

function buildToys(ctx) {
  const { root, MAT, box, rbox, cyl, plane, solid, std, addSign, glowMat, zones } = ctx;
  const zone = 'toys';
  const floorMat = ctx.phys({ map: checkerTexture('#f3e2c1', '#e6c78c', [3, 4], 2), roughness: 0.5, metalness: 0.02, clearcoat: 0.25, envMapIntensity: 0.3 });
  plane(11.3, 12.4, floorMat, 13.95, 0.02, -17.25, { rx: -Math.PI / 2, receive: true });
  box(11.3, 4.0, 0.05, std('#e6c78e', { roughness: 0.85 }), 13.95, 2.15, -23.36, { cast: false });
  box(0.05, 4.0, 12.3, std('#f0d8a6', { roughness: 0.85 }), 8.36, 2.15, -17.25, { cast: false });
  box(0.05, 4.0, 12.3, std('#f0d8a6', { roughness: 0.85 }), 19.58, 2.15, -17.25, { cast: false });
  // painted rainbow band along the back wall
  ['#e94b3c', '#f5b82e', '#2f9e8f', '#3d7bd9', '#e86aa6'].forEach((c, i) => box(11.0, 0.16, 0.07, std(c, { roughness: 0.7 }), 13.95, 3.72 - i * 0.17, -23.31, { cast: false }));
  box(9.2, 0.07, 0.1, glowMat(zone, '#ffd166', 2.2), 14.0, 4.22, -22.2, { cast: false });
  box(9.2, 0.07, 0.1, glowMat(zone, '#ffd166', 2.2), 14.0, 4.22, -12.4, { cast: false });

  // toy shelves (double-sided gondolas, each one is a stealable display)
  const toyBoxGeo = new THREE.BoxGeometry(1, 1, 1), toyBallGeo = new THREE.SphereGeometry(0.155, 12, 9);
  const toyBoxMat = std('#ffffff', { roughness: 0.62, env: 0.2 }), toyBallMat = std('#ffffff', { roughness: 0.85, env: 0.1 });
  const buildGondola = (cx, z1, z2, seed, id, label, value) => {
    const r = rng(seed);
    const len = z2 - z1, zc = (z1 + z2) / 2;
    box(0.08, 2.08, len, MAT.cream, cx, 1.04, zc, { cast: true });
    box(0.86, 0.05, len + 0.06, std('#e94b3c', { roughness: 0.6 }), cx, 2.09, zc, { cast: true });
    const boxes = [], balls = [];
    for (const sy of [0.38, 0.9, 1.42, 1.88]) {
      box(0.8, 0.045, len, MAT.cream, cx, sy, zc, { cast: true });
      for (let z = z1 + 0.2; z < z2 - 0.1; z += 0.34) {
        for (const side of [-1, 1]) {
          const kind = r();
          const color = TOY_COLORS[Math.floor(r() * TOY_COLORS.length)];
          if (kind > 0.68) balls.push({ x: cx + side * 0.19, y: sy + 0.18, z, sx: 1, sy: 1, sz: 1, color });
          else boxes.push({ x: cx + side * 0.2, y: sy + 0.19, z, sx: 0.26, sy: 0.28, sz: 0.26, ry: (r() - 0.5) * 0.3, color });
        }
      }
    }
    const hide = [];
    if (boxes.length) hide.push(ctx.instanced(toyBoxGeo, toyBoxMat, boxes));
    if (balls.length) hide.push(ctx.instanced(toyBallGeo, toyBallMat, balls));
    solid(cx - 0.44, cx + 0.44, z1 - 0.06, z2 + 0.06, { y0: 0, y1: 2.12, sight: true, tag: 'toyShelf' });
    ctx.addLootSpot({ id, zone, verb: 'Sweep', label, x: cx, z: zc, r: 2.85, generous: true, value, count: boxes.length + balls.length, hide });
  };
  buildGondola(9.75, -19.8, -15.4, 12, 'toyGondolaW', 'the west toy shelves', 580);
  buildGondola(17.38, -19.8, -15.4, 19, 'toyGondolaE', 'the east toy shelves', 620);

  // back shelf, left of the prize corner
  box(4.8, 2.1, 0.48, MAT.cream, 13.6, 1.05, -23.08, { cast: true });
  solid(11.15, 16.05, -23.4, -22.8, { y0: 0, y1: 2.15, sight: true, tag: 'backShelf' });
  const backBoxes = [], backBalls = [];
  const rb = rng(77);
  for (const sy of [0.42, 0.95, 1.48, 1.96]) {
    box(4.7, 0.045, 0.52, MAT.cream, 13.6, sy, -22.78, { cast: true });
    for (let x = 11.45; x < 15.95; x += 0.36) {
      const c = TOY_COLORS[Math.floor(rb() * TOY_COLORS.length)];
      if (rb() > 0.6) backBalls.push({ x, y: sy + 0.18, z: -22.76, sx: 1, sy: 1, sz: 1, color: c });
      else backBoxes.push({ x, y: sy + 0.2, z: -22.76, sx: 0.28, sy: 0.3, sz: 0.26, color: c });
    }
  }
  const backMeshB = ctx.instanced(toyBoxGeo, toyBoxMat, backBoxes);
  const backMeshS = ctx.instanced(toyBallGeo, toyBallMat, backBalls);
  ctx.addLootSpot({ id: 'toyBackShelf', zone, verb: 'Clear', label: 'the back shelves', x: 13.6, z: -22.45, r: 2.5, generous: true, value: 520, count: backBoxes.length + backBalls.length, hide: [backMeshB, backMeshS] });

  // giant teddy bear in the back-left corner (a whole group, so the player can carry it off)
  const bearG = new THREE.Group();
  root.add(bearG);
  const bearMat = std('#8b5a36', { roughness: 0.95, env: 0.08 });
  const bellyMat = std('#d8b48b', { roughness: 0.95, env: 0.08 });
  sphere(root, 0.72, bearMat, 10.2, 0.86, -21.55, { cast: true, sy: 1.12, parent: bearG });
  sphere(root, 0.44, bellyMat, 10.2, 0.84, -20.92, { sx: 1, sy: 1.15, sz: 0.5, cast: false, parent: bearG });
  sphere(root, 0.5, bearMat, 10.2, 2.02, -21.5, { cast: true, parent: bearG });
  sphere(root, 0.17, bearMat, 9.85, 2.5, -21.42, { cast: true, parent: bearG });
  sphere(root, 0.17, bearMat, 10.55, 2.5, -21.42, { cast: true, parent: bearG });
  sphere(root, 0.22, bellyMat, 10.2, 1.9, -21.03, { sx: 1, sy: 0.85, sz: 0.65, cast: false, parent: bearG });
  sphere(root, 0.07, ctx.basicMat('#22140c', 0.8), 10.02, 2.12, -21.05, { receive: false, parent: bearG });
  sphere(root, 0.07, ctx.basicMat('#22140c', 0.8), 10.38, 2.12, -21.05, { receive: false, parent: bearG });
  sphere(root, 0.095, ctx.basicMat('#2a160d', 0.8), 10.2, 1.94, -20.84, { receive: false, parent: bearG });
  sphere(root, 0.32, bearMat, 9.45, 1.12, -21.0, { sx: 1, sy: 0.9, cast: true, parent: bearG });
  sphere(root, 0.32, bearMat, 10.95, 1.12, -21.0, { sx: 1, sy: 0.9, cast: true, parent: bearG });
  sphere(root, 0.36, bearMat, 9.62, 0.34, -20.55, { sx: 1.3, sy: 0.8, cast: true, parent: bearG });
  sphere(root, 0.36, bearMat, 10.78, 0.34, -20.55, { sx: 1.3, sy: 0.8, cast: true, parent: bearG });
  const bearCol = solid(9.2, 11.2, -22.6, -20.35, { y0: 0, y1: 2.6, sight: true, tag: 'bear' });
  // big bow
  box(0.26, 0.2, 0.1, std('#e94b3c', { roughness: 0.7 }), 9.85, 1.55, -20.76, { rz: 0.3, cast: false, parent: bearG });
  box(0.26, 0.2, 0.1, std('#e94b3c', { roughness: 0.7 }), 10.55, 1.55, -20.76, { rz: -0.3, cast: false, parent: bearG });
  ctx.addLootSpot({ id: 'toyBear', zone, verb: 'Take', label: 'the giant teddy bear', x: 10.2, z: -20.0, r: 1.9, generous: true, value: 450, count: 1, hide: [bearG], colliders: [bearCol] });

  // toy train table
  rbox(2.2, 0.1, 1.26, 0.05, std('#2f8f7f', { roughness: 0.6 }), 12.95, 0.78, -19.3, { cast: true });
  for (const sx of [-0.95, 0.95]) for (const sz of [-0.48, 0.48]) box(0.08, 0.74, 0.08, MAT.woodLight, 12.95 + sx, 0.37, -19.3 + sz, { cast: true });
  solid(11.8, 14.1, -19.98, -18.62, { y0: 0, y1: 0.86, sight: true, tag: 'trainTable' });
  // wooden track loop + little train (the whole set can be lifted)
  const trainG = new THREE.Group();
  root.add(trainG);
  const trackMat = std('#d9b06a', { roughness: 0.6 });
  for (const [tx, tz, sx, sz] of [[12.95, -19.75, 1.9, 0.07], [12.95, -18.85, 1.9, 0.07], [12.03, -19.3, 0.07, 0.9], [13.87, -19.3, 0.07, 0.9]]) box(sx, 0.035, sz, trackMat, tx, 0.845, tz, { cast: false, parent: trainG });
  box(0.34, 0.16, 0.2, std('#e94b3c', { roughness: 0.5 }), 12.5, 0.94, -19.75, { cast: false, parent: trainG });
  box(0.18, 0.12, 0.16, std('#f5b82e', { roughness: 0.5 }), 12.86, 0.93, -19.75, { cast: false, parent: trainG });
  for (const wx of [12.36, 12.62, 12.86, 13.0]) cyl(0.055, 0.055, 0.05, 10, MAT.black, wx, 0.9, -19.64, { rx: Math.PI / 2, cast: false, parent: trainG });
  ctx.addLootSpot({ id: 'toyTrain', zone, verb: 'Take', label: 'the model train set', x: 12.95, z: -18.35, r: 1.9, generous: true, value: 360, count: 1, hide: [trainG] });
  // loose giant blocks
  for (const [bx, by, bz, c, ry] of [[14.7, 0.24, -17.9, '#3d7bd9', 0.3], [15.15, 0.24, -17.7, '#f5b82e', 0.8], [14.9, 0.65, -17.82, '#e94b3c', 0.15]]) {
    box(0.46, 0.46, 0.46, std(c, { roughness: 0.55 }), bx, by, bz, { ry, cast: true });
  }
  solid(14.4, 15.45, -18.15, -17.4, { y0: 0, y1: 0.9, sight: false, tag: 'blocks' });

  // ball pit on the right side
  const pitX = 17.75, pitZ = -13.9, pitW = 2.7, pitD = 2.5, rimH = 0.48;
  const pitCols = ['#e94b3c', '#f5b82e', '#2f9e8f', '#3d7bd9'];
  box(pitW, rimH, 0.14, std(pitCols[0], { roughness: 0.55 }), pitX, rimH / 2, pitZ - pitD / 2);
  box(pitW, rimH, 0.14, std(pitCols[1], { roughness: 0.55 }), pitX, rimH / 2, pitZ + pitD / 2);
  box(0.14, rimH, pitD, std(pitCols[2], { roughness: 0.55 }), pitX - pitW / 2, rimH / 2, pitZ);
  box(0.14, rimH, pitD, std(pitCols[3], { roughness: 0.55 }), pitX + pitW / 2, rimH / 2, pitZ);
  box(pitW - 0.2, 0.12, pitD - 0.2, std('#2c7f95', { roughness: 0.6 }), pitX, 0.08, pitZ, { cast: false });
  solid(pitX - pitW / 2 - 0.05, pitX + pitW / 2 + 0.05, pitZ - pitD / 2 - 0.05, pitZ + pitD / 2 + 0.05, { y0: 0, y1: rimH, sight: false, tag: 'ballPit' });
  const balls = [];
  const rp = rng(31);
  for (let i = 0; i < 170; i++) {
    const bx = (rp() - 0.5) * (pitW - 0.45), bz = (rp() - 0.5) * (pitD - 0.45);
    balls.push({ x: pitX + bx, y: 0.3 + rp() * 0.24, z: pitZ + bz, sx: 1, sy: 1, sz: 1, color: TOY_COLORS[Math.floor(rp() * 6)] });
  }
  ctx.instanced(new THREE.SphereGeometry(0.13, 10, 8), std('#ffffff', { roughness: 0.35, env: 0.4 }), balls);
  ctx.addPickup({ id: 'toyBall', type: 'ball', x: 16.47, y: 0.63, z: -13.05, level: 0, color: '#ffd23f' });
  ctx.addLootSpot({ id: 'toyBallPit', zone, verb: 'Grab', label: 'balls from the ball pit', x: pitX, z: pitZ + 1.6, r: 1.7, generous: true, value: 15, count: 2, uses: 3, ammo: 2, noiseR: 1.5 });

  // breakable claw machine (left window bay)
  const clawX = 10.35, clawZ = -13.55;
  rbox(1.24, 0.9, 1.2, 0.05, std('#e94b3c', { roughness: 0.5 }), clawX, 0.45, clawZ, { cast: true });
  box(1.0, 0.25, 0.04, std('#1a1424', { roughness: 0.5 }), clawX, 0.48, clawZ + 0.6, { cast: false });
  box(0.2, 0.08, 0.04, MAT.brass, clawX + 0.34, 0.76, clawZ + 0.605, { cast: false });
  solid(clawX - 0.65, clawX + 0.65, clawZ - 0.63, clawZ + 0.63, { y0: 0, y1: 0.93, sight: true, tag: 'clawBase' });
  const clawG = new THREE.Group();
  root.add(clawG);
  plane(1.06, 1.1, MAT.glassBright, clawX, 1.47, clawZ + 0.57, { parent: clawG, renderOrder: 2 });
  plane(1.06, 1.1, MAT.glassBright, clawX, 1.47, clawZ - 0.57, { parent: clawG, renderOrder: 2 });
  plane(1.1, 1.1, MAT.glassBright, clawX - 0.57, 1.47, clawZ, { parent: clawG, ry: Math.PI / 2, renderOrder: 2 });
  plane(1.1, 1.1, MAT.glassBright, clawX + 0.57, 1.47, clawZ, { parent: clawG, ry: Math.PI / 2, renderOrder: 2 });
  plane(1.06, 1.06, MAT.glassBright, clawX, 2.02, clawZ, { parent: clawG, rx: -Math.PI / 2, renderOrder: 2 });
  rbox(1.2, 0.12, 1.14, 0.04, std('#ffd23f', { roughness: 0.5 }), clawX, 2.08, clawZ, { parent: clawG, cast: false });
  const clawEdge = ctx.glowMat(zone, '#ff7bd0', 2.4);
  for (const xx of [clawX - 0.58, clawX + 0.58]) for (const zz of [clawZ - 0.57, clawZ + 0.57]) box(0.03, 1.14, 0.03, clawEdge, xx, 1.47, zz, { parent: clawG, cast: false });
  for (const yy of [0.92, 2.04]) { box(1.2, 0.03, 0.03, clawEdge, clawX, yy, clawZ + 0.58, { parent: clawG, cast: false }); }
  for (let i = 0; i < 9; i++) sphere(root, 0.15, std(TOY_COLORS[i % TOY_COLORS.length], { roughness: 0.9, env: 0.1 }), clawX - 0.32 + (i % 3) * 0.32, 1.05 + Math.floor(i / 6) * 0.22, clawZ - 0.2 + (Math.floor(i / 3) % 2) * 0.36, { parent: clawG, cast: false });
  cyl(0.012, 0.012, 0.42, 6, MAT.steel, clawX, 1.72, clawZ, { parent: clawG, cast: false });
  for (let i = 0; i < 3; i++) box(0.03, 0.2, 0.03, MAT.steel, clawX + Math.cos(i * 2.1) * 0.08, 1.46, clawZ + Math.sin(i * 2.1) * 0.08, { parent: clawG, rz: Math.cos(i * 2.1) * 0.5, rx: Math.sin(i * 2.1) * 0.5, cast: false });
  ctx.addBreakable({ id: 'toyGlass', kind: 'glassCase', x: clawX, z: clawZ, y0: 0.92, y1: 2.04, radius: 0.98, level: 0, group: clawG, shardColor: '#ffd8f2' });

  // prize counter with the Star Drop
  rbox(2.7, 1.02, 1.0, 0.06, std('#203a5c', { roughness: 0.5 }), 17.75, 0.51, -21.8, { cast: true });
  rbox(2.82, 0.07, 1.1, 0.03, std('#ffd23f', { roughness: 0.45 }), 17.75, 1.055, -21.8, { cast: true });
  box(2.4, 0.04, 0.05, glowMat(zone, '#ff7bd0', 2.2), 17.75, 0.82, -21.28, { cast: false });
  solid(16.32, 19.18, -22.34, -21.26, { y0: 0, y1: 1.1, sight: true, tag: 'prizeCounter' });
  addSign(zone, signTexture({ text: 'PRIZES', w: 512, h: 130, size: 94, family: 'ui', weight: 800, color: '#ffd23f', glowColor: '#ff7a3d' }), 2.4, 0.6, 17.7, 3.55, -23.28, 0, { power: 1.45 });
  ctx.addDrop({ id: 'dropToy', name: 'Golden Robot', shop: 'PLAYHOUSE', x: 17.75, z: -21.8, baseY: 1.72, interactY: 1.72, level: 0 });

  ctx.zoneLight(zone, '#ffd27a', 46, 16, 13.7, 3.25, -17.2);
  ctx.zoneLight(zone, '#ffb347', 28, 12, 16.0, 2.8, -21.2);
}

function buildMarket(ctx) {
  const { root, MAT, box, rbox, cyl, plane, solid, std, addSign, glowMat, zones, basicMat } = ctx;
  const zone = 'market';
  const floorMat = ctx.phys({ map: checkerTexture('#e6ebe5', '#1f4d3f', [4, 4], 2), roughness: 0.34, metalness: 0.05, clearcoat: 0.45, envMapIntensity: 0.45 });
  plane(11.55, 12.4, floorMat, 25.58, 0.02, -17.25, { rx: -Math.PI / 2, receive: true });
  box(11.55, 4.0, 0.05, std('#dfe9df', { roughness: 0.85 }), 25.58, 2.15, -23.36, { cast: false });
  box(0.05, 4.0, 12.3, std('#cfe0d2', { roughness: 0.85 }), 19.84, 2.15, -17.25, { cast: false });
  box(0.05, 4.0, 12.3, std('#cfe0d2', { roughness: 0.85 }), 31.3, 2.15, -17.25, { cast: false });
  // green back-wall stripe + neon
  box(11.2, 0.2, 0.07, std('#2a8a5c', { roughness: 0.7 }), 25.58, 3.55, -23.31, { cast: false });
  box(9.4, 0.07, 0.1, glowMat(zone, '#eafff2', 2.0), 25.6, 4.22, -21.6, { cast: false });
  box(9.4, 0.07, 0.1, glowMat(zone, '#eafff2', 2.0), 25.6, 4.22, -12.6, { cast: false });

  // produce bins near the entrance (left)
  const produceCols = ['#d63a34', '#f08a2c', '#f4c83f', '#62b23f', '#3c9a5e', '#8a4cb0', '#e85a8a'];
  const px = 21.9, pz = -13.5;
  rbox(2.7, 0.62, 2.3, 0.07, std('#5d7a52', { roughness: 0.7 }), px, 0.31, pz, { cast: true });
  box(2.78, 0.06, 2.38, MAT.woodLight, px, 0.68, pz, { cast: true });
  box(2.78, 0.1, 2.38, MAT.woodDark, px, 0.12, pz, { cast: false });
  solid(px - 1.38, px + 1.38, pz - 1.18, pz + 1.18, { y0: 0, y1: 0.82, sight: true, tag: 'produce' });
  const produce = [];
  const rq = rng(53);
  for (let ix = 0; ix < 4; ix++) for (let iz = 0; iz < 4; iz++) {
    const bx = px - 0.96 + ix * 0.64, bz = pz - 0.84 + iz * 0.56;
    box(0.58, 0.2, 0.5, MAT.woodDark, bx, 0.79, bz, { cast: false });
    const col = produceCols[(ix + iz * 2) % produceCols.length];
    for (let k = 0; k < 14; k++) {
      produce.push({ x: bx + (rq() - 0.5) * 0.44, y: 0.95 + rq() * 0.13, z: bz + (rq() - 0.5) * 0.36, sx: 1, sy: 1, sz: 1, color: col });
    }
  }
  const produceMesh = ctx.instanced(new THREE.SphereGeometry(0.085, 10, 8), std('#ffffff', { roughness: 0.55, env: 0.25 }), produce);
  ctx.addLootSpot({ id: 'marketProduce', zone, verb: 'Bag', label: 'the fresh produce crates', x: 21.9, z: -12.05, r: 2.2, generous: true, value: 240, count: 16, hide: [produceMesh] });
  addSign(zone, signTexture({ text: 'FRESH PICKS', w: 512, h: 120, size: 66, family: 'ui', weight: 800, color: '#f6ffd8', glowColor: '#59c46a' }), 1.8, 0.42, px, 3.1, -14.35, 0, { power: 1.25 });

  // aisle gondolas (each aisle is a stealable display)
  const mBoxGeo = new THREE.BoxGeometry(1, 1, 1), mBoxMat = std('#ffffff', { roughness: 0.5, env: 0.25 });
  const buildGondola = (cx, seed, id, label, value) => {
    const z1 = -22.2, z2 = -16.2, len = z2 - z1, zc = (z1 + z2) / 2;
    const r = rng(seed);
    box(0.08, 1.98, len, std('#e9ece6', { roughness: 0.6 }), cx, 0.99, zc, { cast: true });
    box(0.88, 0.07, len + 0.06, std('#2a8a5c', { roughness: 0.55 }), cx, 2.01, zc, { cast: true });
    const boxes = [];
    for (const sy of [0.24, 0.66, 1.08, 1.5, 1.86]) {
      box(0.82, 0.04, len, std('#eef1ec', { roughness: 0.55 }), cx, sy, zc, { cast: true });
      for (let z = z1 + 0.18; z < z2 - 0.1; z += 0.3) {
        for (const side of [-1, 1]) {
          const c = MARKET_COLORS[Math.floor(r() * MARKET_COLORS.length)];
          const h = 0.22 + r() * 0.12;
          boxes.push({ x: cx + side * 0.2, y: sy + 0.03 + h / 2, z, sx: 0.25, sy: h, sz: 0.22, color: c, ry: (r() - 0.5) * 0.15 });
        }
      }
    }
    const mesh = ctx.instanced(mBoxGeo, mBoxMat, boxes);
    solid(cx - 0.45, cx + 0.45, z1 - 0.06, z2 + 0.06, { y0: 0, y1: 2.06, sight: true, tag: 'marketShelf' });
    // end-cap promo
    box(0.86, 0.58, 0.5, std('#2a8a5c', { roughness: 0.6 }), cx, 0.3, z2 + 0.32, { cast: true });
    for (let k = 0; k < 4; k++) box(0.16, 0.26, 0.16, std(MARKET_COLORS[(seed + k) % MARKET_COLORS.length], { roughness: 0.5 }), cx - 0.3 + k * 0.2, 0.72, z2 + 0.32, { cast: true });
    solid(cx - 0.47, cx + 0.47, z2 + 0.05, z2 + 0.6, { y0: 0, y1: 0.86, sight: false, tag: 'endcap' });
    ctx.addLootSpot({ id, zone, verb: 'Empty', label, x: cx, z: zc, r: 3.35, generous: true, value, count: boxes.length, hide: [mesh] });
  };
  buildGondola(21.6, 5, 'marketAisle1', 'aisle one', 540);
  buildGondola(24.4, 11, 'marketAisle2', 'aisle two', 580);
  buildGondola(27.2, 17, 'marketAisle3', 'aisle three', 620);
  buildGondola(30.0, 23, 'marketAisle4', 'aisle four', 560);

  // checkout counter
  rbox(2.6, 1.0, 1.0, 0.05, std('#e9ece6', { roughness: 0.55 }), 29.7, 0.5, -14.4, { cast: true });
  rbox(2.72, 0.07, 1.1, 0.03, std('#2a8a5c', { roughness: 0.4 }), 29.7, 1.035, -14.4, { cast: true });
  box(1.5, 0.03, 0.42, MAT.black, 29.6, 1.075, -14.42, { cast: false });
  rbox(0.42, 0.34, 0.14, 0.03, MAT.black, 30.25, 1.25, -14.55, { cast: true });
  box(0.3, 0.2, 0.025, glowMat(zone, '#7dffb6', 2.2), 30.25, 1.28, -14.47, { cast: false });
  solid(28.32, 31.08, -14.98, -13.82, { y0: 0, y1: 1.1, sight: true, tag: 'checkout' });
  ctx.addPickup({ id: 'marketCan', type: 'can', x: 29.1, y: 1.19, z: -14.2, level: 0, color: '#ff4d5e' });
  ctx.addLootSpot({ id: 'marketTill', zone, verb: 'Rob', label: 'the FRESH checkout till', x: 29.7, z: -13.45, r: 1.6, generous: true, value: 520, count: 1, sound: 'cash' });
  addSign(zone, signTexture({ text: 'FRESH', w: 512, h: 150, size: 110, family: 'ui', weight: 800, color: '#7dffb6', glowColor: '#19d67a' }), 2.0, 0.6, 30.2, 3.2, -13.0, Math.PI, { power: 1.2 });

  // breakable bottle crate
  const crateX = 29.6, crateZ = -15.75;
  rbox(0.94, 0.44, 0.58, 0.04, MAT.woodDark, crateX, 0.22, crateZ, { cast: true });
  box(0.8, 0.06, 0.2, basicMat('#f1e3bf', 0.85), crateX, 0.46, crateZ + 0.28, { cast: false });
  solid(crateX - 0.5, crateX + 0.5, crateZ - 0.32, crateZ + 0.32, { y0: 0, y1: 0.5, sight: false, tag: 'crate' });
  const bottles = new THREE.Group();
  root.add(bottles);
  const bottleMats = [ctx.phys({ color: '#3f8a5c', roughness: 0.08, metalness: 0.05, transparent: true, opacity: 0.62, envMapIntensity: 1.4 }), ctx.phys({ color: '#a8642c', roughness: 0.08, metalness: 0.05, transparent: true, opacity: 0.62, envMapIntensity: 1.4 })];
  for (let row = 0; row < 2; row++) for (let k = 0; k < 4; k++) {
    const bx = crateX - 0.31 + k * 0.2, bz = crateZ - 0.12 + row * 0.24, mat = bottleMats[(k + row) % 2];
    cyl(0.05, 0.06, 0.32, 10, mat, bx, 0.64, bz, { parent: bottles, cast: true });
    cyl(0.022, 0.05, 0.17, 10, mat, bx, 0.88, bz, { parent: bottles, cast: false });
    cyl(0.026, 0.026, 0.05, 8, ctx.basicMat('#e8c777', 1.0), bx, 0.985, bz, { parent: bottles, cast: false });
  }
  ctx.addBreakable({ id: 'marketBottles', kind: 'bottles', x: crateX, z: crateZ, y0: 0.46, y1: 1.02, radius: 0.8, level: 0, group: bottles, shardColor: '#9be8c8' });

  ctx.zoneLight(zone, '#eafff2', 52, 16, 24.0, 3.25, -18.4);
  ctx.zoneLight(zone, '#d9ffe6', 36, 14, 28.6, 3.25, -14.6);
}

/* Builds the four north shops, their storefronts and signs. */
export function buildNorthShops(ctx) {
  const { box, plane, solid, MAT, addSign, glowMat } = ctx;
  const fronts = [
    { zone: 'clothing', xL: -31.42, x1: -27.6, x2: -23.4, xR: -19.95, tex: signTexture({ text: 'VELVET & VANE', sub: 'FINE APPAREL · EST. 1998', w: 1024, h: 280, size: 156, italic: true, color: '#ffb4c2', glowColor: '#ff6f91', subColor: '#f4dcc6' }), under: '#ff6f91' },
    { zone: 'volt', xL: -19.95, x1: -15.6, x2: -12.4, xR: -8.25, tex: signTexture({ text: 'VOLT', sub: 'ELECTRONICS · GAMING · AUDIO', w: 1024, h: 280, size: 205, family: 'ui', weight: 800, italic: true, color: '#5fe9ff', glowColor: '#19b8ff', subColor: '#aeefff' }), under: '#19b8ff' },
    { zone: 'toys', xL: 8.25, x1: 12.4, x2: 15.6, xR: 19.7, tex: signTexture({ text: 'PLAYHOUSE', sub: 'TOYS & WONDERS', w: 1024, h: 280, size: 168, weight: 900, color: '#ffd23f', glowColor: '#ff7a3d', subColor: '#ffe0b0' }), under: '#ffb23d' },
    { zone: 'market', xL: 19.7, x1: 24.4, x2: 28.0, xR: 31.42, tex: signTexture({ text: 'FRESH MARKET', sub: 'GROCERIES · DELI · FLOWERS', w: 1024, h: 280, size: 148, family: 'ui', weight: 800, color: '#7dffb6', glowColor: '#19d67a', subColor: '#d9ffe8' }), under: '#19d67a' },
  ];
  for (const f of fronts) {
    const { xL, x1, x2, xR, zone } = f;
    const mid = (xL + xR) / 2;
    // header above the entrance
    box(x2 - x1, 0.96, 0.22, MAT.facade, (x1 + x2) / 2, 3.78, -11.05);
    box(x2 - x1, 0.06, 0.26, MAT.brass, (x1 + x2) / 2, 3.32, -11.01, { cast: false });
    // window bays and their glass
    for (const [a, b] of [[xL, x1], [x2, xR]]) {
      const w = b - a, cx = (a + b) / 2;
      box(w, 0.46, 0.18, MAT.facade, cx, 0.23, -11.03);
      box(w, 0.1, 0.14, MAT.darkMetal, cx, 3.27, -11.03);
      const g = plane(w, 2.62, MAT.glass, cx, 1.86, -11.02, { renderOrder: 2 });
      g.receiveShadow = false;
      const n = Math.max(2, Math.round(w / 1.35));
      for (let i = 0; i <= n; i++) box(0.07, 2.86, 0.13, MAT.darkMetal, a + (w * i) / n, 1.88, -11.02);
      solid(a, b, -11.14, -10.92, { y0: 0, y1: 3.4, sight: false, tag: 'window' });
    }
    // upper facade and sign
    box(xR - xL, 3.95, 0.2, MAT.facade, mid, 6.275, -11.05, { cast: false });
    box(xR - xL, 0.075, 0.26, MAT.brass, mid, 4.36, -11.0, { cast: false });
    addSign(zone, f.tex, 8.0, 2.05, mid, 5.98, -10.92, 0, { power: 1.55 });
    box(4.8, 0.035, 0.04, glowMat(zone, f.under, 2.3), mid, 4.68, -10.88, { cast: false });
  }
  buildClothing(ctx);
  buildVolt(ctx);
  buildToys(ctx);
  buildMarket(ctx);

  // store-specific entrances
  const dL = ctx.addDoor({ hingeX: -27.6, hingeZ: -11.02, width: 2.1, height: 3.24, closedYaw: 0, delta: 1.45, style: 'glass' });
  const dR = ctx.addDoor({ hingeX: -23.4, hingeZ: -11.02, width: 2.1, height: 3.24, closedYaw: Math.PI, delta: -1.45, style: 'glass' });
  ctx.registerDoorGroup('clothingDoors', [dL, dR], { x: -25.5, z: -10.55, y: 1.4, level: 0 }, 'glass doors', 0);

  ctx.addShutter({ id: 'voltShutter', zone: 'volt', x1: -15.66, x2: -12.34, z: -11.04, height: 3.22, topY: 3.3, openAtStart: false, panel: { x: -11.95, y: 1.35, z: -10.86, ry: 0 }, level: 0 });
  ctx.addShutter({ id: 'toyShutter', zone: 'toys', x1: 12.34, x2: 15.66, z: -11.04, height: 3.22, topY: 3.3, openAtStart: true, panel: { x: 11.95, y: 1.35, z: -10.86, ry: 0 }, level: 0 });
  ctx.addAutoDoor({ id: 'marketDoor', x1: 24.4, x2: 28.0, z: -11.04, height: 3.42, topY: 3.42, level: 0 });
}
