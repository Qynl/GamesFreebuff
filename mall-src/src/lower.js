import * as THREE from 'three';
import { FLOOR_H } from './core.js';
import { signTexture, menuBoardTexture, cityWindowTexture, terrazzoTexture, parkingFloorTexture, plainTextTexture } from './textures.js';

function stalledSign(ctx, zone, tex, w, h, x, y, z, ry, power = 1.45) {
  return ctx.addSign(zone, tex, w, h, x, y, z, ry, { power });
}

function buildStall(ctx, cx, def, key) {
  const { MAT, box, rbox, plane, solid, std, glowMat, zones } = ctx;
  const w = 4.3, zFront = 21.45, zBack = 23.36, h = 2.95;
  const wallCol = std(def.wall, { roughness: 0.75 });
  // side panels, canopy and back
  for (const sx of [-w / 2 + 0.05, w / 2 - 0.05]) box(0.1, h, zBack - zFront, wallCol, cx + sx, h / 2, (zFront + zBack) / 2);
  box(w, 0.16, zBack - zFront + 0.08, std('#141822', { roughness: 0.6 }), cx, h + 0.08, (zFront + zBack) / 2 + 0.02);
  rbox(w - 0.08, 1.02, 0.5, 0.04, std(def.counter, { roughness: 0.5 }), cx, 0.51, zFront + 0.27, { cast: true });
  rbox(w - 0.02, 0.07, 0.62, 0.03, MAT.brass, cx, 1.055, zFront + 0.27, { cast: true });
  box(w - 0.2, 0.045, 0.06, glowMat('food', def.accent, 2.2), cx, 0.95, zFront + 0.53, { cast: false });
  // backsplash + equipment
  box(w - 0.2, 1.3, 0.08, std('#1a1f2c', { roughness: 0.55 }), cx, 1.7, zBack - 0.1);
  rbox(1.2, 0.5, 0.5, 0.05, MAT.steelDark, cx - 1.0, 1.35, zBack - 0.42, { cast: true });
  rbox(0.8, 0.62, 0.48, 0.05, std('#e8e2d8', { roughness: 0.4 }), cx + 1.05, 1.4, zBack - 0.42, { cast: true });
  box(0.5, 0.3, 0.04, glowMat('food', def.accent, 2.0), cx + 1.05, 1.45, zBack - 0.67, { cast: false });
  const counterG = new THREE.Group();
  ctx.root.add(counterG);
  for (let i = 0; i < 3; i++) rbox(0.24, 0.2, 0.24, 0.04, std(def.accent, { roughness: 0.5 }), cx - 0.5 + i * 0.32, 1.18, zFront + 0.28, { cast: false, parent: counterG });
  rbox(0.28, 0.22, 0.24, 0.03, MAT.darkMetal, cx + 0.74, 1.2, zFront + 0.28, { cast: false, parent: counterG });
  ctx.addLootSpot({ id: 'stall' + key, zone: 'food', verb: 'Rob', label: `the ${def.name} counter`, x: cx, z: zFront - 0.32, r: 2.0, generous: true, value: def.loot, count: 4, hide: [counterG], sound: 'cash' });
  // lights under the canopy and menu boards at the back
  box(w - 0.5, 0.05, 0.12, glowMat('food', '#ffe1b0', 2.2), cx, h - 0.02, zFront + 0.55, { cast: false });
  const mOn = new THREE.Color(1.35, 1.35, 1.35), mOff = new THREE.Color(0.05, 0.05, 0.05);
  const mMat = new THREE.MeshBasicMaterial({ map: menuBoardTexture(def.menuTitle, def.items, def.accent, '#0b0f18'), toneMapped: true, color: mOn.clone() });
  plane(3.3, 0.88, mMat, cx, 2.38, zBack - 0.16, { ry: Math.PI, renderOrder: 1 });
  zones.food.mats.push({ mat: mMat, on: mOn, off: mOff });
  // sign on the canopy edge (faces north)
  stalledSign(ctx, 'food', def.tex, 3.85, 0.7, cx, 2.55, zFront - 0.075, Math.PI, 1.5);
  // awning stripe
  box(w, 0.05, 0.3, std(def.accent, { roughness: 0.55 }), cx, 2.02, zFront + 0.06, { rz: -0.18, cast: false });
  solid(cx - w / 2 - 0.03, cx + w / 2 + 0.03, zFront - 0.02, zBack, { y0: 0, y1: h + 0.15, sight: true, tag: 'stall' });
}

export function buildFoodCourt(ctx) {
  const { root, MAT, box, rbox, cyl, plane, solid, std, addSign, glowMat, zones, envMap, quality } = ctx;
  const floorMat = new THREE.MeshStandardMaterial({ map: terrazzoTexture([5, 2.4]), roughness: 0.36, metalness: 0.05, envMap, envMapIntensity: 0.45 });
  plane(46.04, 11.3, floorMat, -8.4, 0.022, 17.75, { rx: -Math.PI / 2, receive: true });

  // support columns along the balcony edge
  for (const cx of [-13.0, -4.5, 4.5, 13.0]) {
    box(0.5, 4.0, 0.5, MAT.facade, cx, 2.0, 11.9);
    box(0.56, 0.14, 0.56, MAT.brass, cx, 0.07, 11.9, { cast: false });
    box(0.56, 0.1, 0.56, MAT.brass, cx, 3.6, 11.9, { cast: false });
    solid(cx - 0.27, cx + 0.27, 11.62, 12.18, { y0: 0, y1: 4.0, sight: true, tag: 'column' });
  }
  // balcony fascia + hanging food-court sign
  box(46.04, 0.28, 0.12, MAT.slab, -8.4, 3.86, 11.6, { cast: false });
  box(44.0, 0.045, 0.05, glowMat('food', '#ffb066', 2.0), -8.4, 3.76, 11.52, { cast: false });
  addSign('food', signTexture({ text: 'SKY COURT', sub: 'FIVE KITCHENS · OPEN LATE', w: 1024, h: 160, size: 104, italic: true, color: '#ffd7a4', glowColor: '#ff9f4a', subColor: '#ffe8cc' }), 5.6, 0.86, -10.4, 3.38, 11.42, Math.PI, { power: 1.45 });

  // ceiling light strips under the deck / cinema
  for (const [sx, sz, sw] of [[-21.0, 14.1, 16.0], [-21.0, 16.9, 16.0], [-1.0, 13.6, 9.0], [-14.0, 20.2, 9.0], [-24.0, 20.4, 9.0]]) {
    box(sw, 0.06, 0.16, MAT.darkMetal, sx, 3.99, sz, { cast: false });
    box(sw - 0.2, 0.045, 0.11, glowMat('food', '#ffe0b8', 2.1), sx, 3.955, sz, { cast: false });
  }

  // stalls
  const stallDefs = [
    { name: 'SLICE SOCIETY', sub: 'WOOD-FIRED PIZZA', color: '#ff8a4c', accent: '#ffcf66', wall: '#3a1712', counter: '#7a2c1f', family: 'display', italic: false, weight: 800, loot: 340, menuTitle: 'SLICE SOCIETY', items: [['Margherita slice', '$4.50'], ['Truffle mushroom', '$6.00'], ['Pepperoni classic', '$5.00'], ['Garlic knots (6)', '$4.00']] },
    { name: 'NOODLE BAR', sub: 'RAMEN · DUMPLINGS · TEA', color: '#ff6fb5', accent: '#ffd7ec', wall: '#2a1026', counter: '#6a2354', family: 'ui', italic: true, weight: 800, loot: 390, menuTitle: 'NOODLE BAR', items: [['Tonkotsu ramen', '$13.00'], ['Spicy miso ramen', '$13.50'], ['Pork dumplings (8)', '$8.00'], ['Jasmine iced tea', '$3.50']] },
    { name: 'TACO LOCO', sub: 'STREET TACOS · BURRITOS', color: '#c4f24a', accent: '#fff09a', wall: '#1b2a14', counter: '#3f5d1f', family: 'display', italic: true, weight: 900, loot: 320, menuTitle: 'TACO LOCO', items: [['Carne asada taco', '$4.00'], ['Al pastor taco', '$4.00'], ['Loaded burrito', '$11.00'], ['Street corn', '$5.00']] },
    { name: 'BREW & BLOOM', sub: 'COFFEE · PASTRY · FLOWERS', color: '#ffcf8a', accent: '#ff9f5a', wall: '#2c1c12', counter: '#5a3a25', family: 'display', italic: false, weight: 700, loot: 360, menuTitle: 'BREW & BLOOM', items: [['Midnight espresso', '$3.50'], ['Oat latte', '$5.00'], ['Almond croissant', '$4.50'], ['Cold brew', '$4.75']] },
    { name: 'SWEET SWIRL', sub: 'GELATO · SHAKES · WAFFLES', color: '#ff9bd5', accent: '#8feaff', wall: '#241633', counter: '#5a3277', family: 'display', italic: true, weight: 900, loot: 410, menuTitle: 'SWEET SWIRL', items: [['Pistachio gelato', '$4.50'], ['Strawberry swirl', '$4.50'], ['Salted caramel shake', '$6.50'], ['Belgian waffle', '$7.00']] },
  ];
  [-27.3, -22.35, -17.4, -12.45, -7.5].forEach((cx, i) => {
    const d = stallDefs[i];
    d.tex = signTexture({ text: d.name, sub: d.sub, w: 1024, h: 190, size: 96, family: d.family, weight: d.weight, italic: d.italic, color: d.color, glowColor: d.accent, subColor: '#f6ebdd', subSize: 28, glowSize: 0.85 });
    buildStall(ctx, cx, d, i);
  });

  // big window to the night city (right of the stalls)
  const winMat = new THREE.MeshBasicMaterial({ map: cityWindowTexture(), toneMapped: true, color: new THREE.Color(1.2, 1.2, 1.2) });
  plane(18.0, 3.7, winMat, 4.8, 2.0, 23.33, { ry: Math.PI });
  zones.food.mats.push({ mat: winMat, on: new THREE.Color(1.2, 1.2, 1.2), off: new THREE.Color(0.05, 0.06, 0.09) });
  for (const mx of [-4.2, 0.3, 4.8, 9.3, 13.8]) box(0.1, 3.86, 0.16, MAT.darkMetal, mx, 2.0, 23.3, { cast: false });
  for (const my of [0.14, 1.95, 3.86]) box(18.1, 0.1, 0.16, MAT.darkMetal, 4.8, my, 23.3, { cast: false });
  box(18.2, 0.16, 0.34, MAT.woodDark, 4.8, 0.08, 23.22, { cast: false });

  // tables and chairs (instanced furniture)
  const sets = [[-28.2, 14.3], [-23.2, 14.3], [-18.2, 14.3], [-13.2, 14.3], [-8.2, 14.3], [-25.7, 16.65], [-20.7, 16.65], [-15.7, 16.65], [-10.7, 16.65], [-27.4, 19.9], [-22.0, 19.9], [-16.6, 19.9], [-11.2, 19.9], [-3.0, 19.9], [3.0, 19.9], [8.6, 19.9]];
  const tops = [], bases = [], seats = [], poles = [], backs = [];
  for (const [sx, sz] of sets) {
    tops.push({ x: sx, y: 0.8, z: sz });
    bases.push({ x: sx, y: 0.39, z: sz });
    solid(sx - 0.62, sx + 0.62, sz - 0.62, sz + 0.62, { y0: 0, y1: 0.86, sight: false, tag: 'diningTable' });
    for (const [dx, dz, br] of [[-0.82, 0, Math.PI / 2], [0.82, 0, -Math.PI / 2], [0, -0.82, 0], [0, 0.82, Math.PI]]) {
      const px = sx + dx, pz = sz + dz;
      seats.push({ x: px, y: 0.47, z: pz, ry: br });
      poles.push({ x: px, y: 0.23, z: pz });
      backs.push({ x: px + (dx / 0.82) * 0.2, y: 0.76, z: pz + (dz / 0.82) * 0.2, ry: br });
    }
  }
  const seatMat = std('#263a52', { roughness: 0.7 });
  const tableMat = std('#c7a274', { roughness: 0.45, env: 0.45 });
  ctx.instanced(new THREE.BoxGeometry(1.05, 0.06, 1.05), tableMat, tops, { cast: true });
  ctx.instanced(new THREE.CylinderGeometry(0.07, 0.07, 0.74, 10), MAT.darkMetal, bases);
  ctx.instanced(new THREE.CylinderGeometry(0.3, 0.34, 0.05, 16), MAT.darkMetal, bases.map((b) => ({ ...b, y: 0.025, sx: 1, sy: 1, sz: 1 })));
  ctx.instanced(new THREE.BoxGeometry(0.44, 0.07, 0.44), seatMat, seats, { cast: true });
  ctx.instanced(new THREE.CylinderGeometry(0.035, 0.05, 0.45, 8), MAT.darkMetal, poles);
  ctx.instanced(new THREE.BoxGeometry(0.44, 0.42, 0.06), seatMat, backs, { cast: true });

  ctx.addPickup({ id: 'foodCan', type: 'can', x: -13.05, y: 0.95, z: 14.32, level: 0, color: '#57e6ff' });
  ctx.zoneLight('food', '#ffb066', 38, 16, -24.5, 3.05, 20.5);
  ctx.zoneLight('food', '#ff8a66', 38, 16, -13.8, 3.05, 20.5);
  ctx.zoneLight('food', '#ffd08a', 30, 15, -3.0, 2.9, 20.4);
  ctx.zoneLight('food', '#ffd9b0', 26, 15, -19.0, 2.7, 14.6);
}

export function buildParking(ctx) {
  const { root, MAT, box, rbox, cyl, plane, solid, std, addSign, glowMat, zones, envMap } = ctx;
  ctx.wall(14.62, 14.88, 13.3, 23.4, 0, 4.0, MAT.wall, { tag: 'divider' });
  const floorMat = new THREE.MeshStandardMaterial({ map: parkingFloorTexture(), roughness: 0.52, metalness: 0.08, envMap, envMapIntensity: 0.5 });
  plane(16.42, 11.3, floorMat, 23.21, 0.024, 17.75, { rx: -Math.PI / 2, receive: true });
  // hanging P2 sign at the parking entrance
  addSign('parking', signTexture({ text: 'P2 PARKING', sub: 'NORTHGATE GARAGE · LEVEL P2', w: 1024, h: 150, size: 100, family: 'ui', weight: 800, color: '#a9c2ff', glowColor: '#5f8dff', subColor: '#d6e2ff' }), 6.4, 0.78, 22.6, 3.5, 12.02, Math.PI, { power: 1.45 });
  for (const cxx of [20.3, 24.9]) box(0.03, 0.32, 0.03, MAT.steelDark, cxx, 3.86, 12.02, { cast: false });

  // columns with hazard paint
  for (const [px, pz] of [[17.0, 14.2], [17.0, 20.6], [29.4, 14.6], [29.4, 20.6]]) {
    box(0.56, 4.0, 0.56, MAT.concrete, px, 2.0, pz, { cast: true });
    for (let k = 0; k < 4; k++) box(0.585, 0.37, 0.585, std('#d9a520', { roughness: 0.6 }), px, 0.24 + (k % 2) * 0.38, pz, { cast: false });
    solid(px - 0.3, px + 0.3, pz - 0.3, pz + 0.3, { y0: 0, y1: 4.0, sight: true, tag: 'garageColumn' });
  }
  // ceiling light fixtures, pipes
  for (const [fx, fz, fw] of [[19.6, 13.6, 5.6], [28.0, 16.0, 4.8], [19.2, 19.4, 4.8], [24.6, 22.3, 5.4], [28.9, 21.6, 3.6]]) {
    box(fw + 0.1, 0.08, 0.34, MAT.darkMetal, fx, 3.99, fz, { cast: false });
    box(fw, 0.055, 0.2, glowMat('parking', '#dbe7ff', 2.1), fx, 3.945, fz, { cast: false });
  }
  for (const [py, pz, pc] of [[3.82, 14.9, '#6b3a2e'], [3.74, 16.75, '#4b5362'], [3.84, 19.0, '#6b3a2e']]) {
    cyl(0.055, 0.055, 15.6, 8, std(pc, { roughness: 0.6, metalness: 0.4 }), 23.1, py, pz, { rz: Math.PI / 2, cast: false });
  }
  // garage entrance opening, chain and green exit sign
  box(4.8, 3.15, 0.05, ctx.basicMat('#03060d', 0.55), 19.0, 1.62, 23.35, { cast: false });
  for (const gx of [16.75, 21.25]) cyl(0.075, 0.075, 1.2, 10, MAT.steel, gx, 0.6, 23.15, { cast: true });
  box(4.5, 0.035, 0.035, MAT.steelDark, 19.0, 0.98, 23.15, { rz: 0.015, cast: false });
  addSign('parking', signTexture({ text: 'EXIT · P2', w: 512, h: 120, size: 76, family: 'ui', weight: 800, color: '#8dffc0', glowColor: '#19d67a' }), 2.4, 0.56, 19.0, 3.62, 23.26, Math.PI, { power: 1.35 });
  for (const lx of [17.5, 20.5]) cyl(0.09, 0.09, 0.04, 12, ctx.basicMat('#ffe2a8', 1.8), lx, 1.15, 23.31, { rx: Math.PI / 2, cast: false });

  // crates (the second crate holds a delivery worth taking)
  const crates = [[18.6, 20.9, 0.4, 0.8], [18.55, 21.78, 0.45, 0.9]].map(([cx, cz, cy, cw]) => {
    const body = rbox(cw, cw * 0.95, cw * 0.95, 0.03, MAT.woodDark, cx, cy - 0.01, cz, { cast: true });
    const slat = box(cw * 0.86, 0.05, cw * 0.12, MAT.woodLight, cx, cy + cw * 0.44, cz, { cast: false });
    const col = solid(cx - cw / 2, cx + cw / 2, cz - cw * 0.48, cz + cw * 0.48, { y0: 0, y1: cw * 0.95, sight: false, tag: 'crate' });
    return { body, slat, col };
  });
  ctx.addPickup({ id: 'parkingCan', type: 'can', x: 18.5, y: 1.0, z: 20.9, level: 0, color: '#ffd166' });
  ctx.addLootSpot({ id: 'parkingCrate', zone: 'parking', verb: 'Take', label: 'the delivery crate', x: 19.15, z: 21.35, r: 1.55, generous: true, value: 240, count: 2, hide: [crates[1].body, crates[1].slat], colliders: [crates[1].col] });

  // getaway van, rear cargo doors open toward the mall (facing north)
  const vx = 27.9, vz = 21.1, bodyMat = std('#2b3344', { roughness: 0.3, metalness: 0.72, env: 1.05 });
  rbox(1.98, 0.98, 4.2, 0.1, bodyMat, vx, 1.03, vz, { cast: true });
  rbox(1.94, 1.24, 3.2, 0.08, bodyMat, vx, 2.02, 20.82, { cast: true });
  rbox(1.9, 0.62, 1.15, 0.08, bodyMat, vx, 1.8, 22.56, { cast: true });
  box(1.72, 0.52, 0.05, std('#0a1524', { roughness: 0.06, metalness: 0.6, env: 1.4 }), vx, 1.98, 23.05, { cast: false });
  box(0.05, 0.46, 0.8, std('#0a1524', { roughness: 0.06, metalness: 0.6, env: 1.4 }), vx - 0.95, 1.98, 22.5, { cast: false });
  box(0.05, 0.46, 0.8, std('#0a1524', { roughness: 0.06, metalness: 0.6, env: 1.4 }), vx + 0.95, 1.98, 22.5, { cast: false });
  rbox(2.02, 0.2, 4.16, 0.05, std('#11151e', { roughness: 0.6 }), vx, 0.56, vz, { cast: true });
  // cargo bay void and warm strip
  box(1.7, 1.02, 0.04, ctx.basicMat('#05070c', 0.7), vx, 1.95, 19.17, { cast: false });
  box(1.5, 0.035, 0.08, ctx.basicMat('#ffd9a0', 2.2), vx, 2.5, 19.24, { cast: false });
  box(0.3, 0.04, 0.05, ctx.basicMat('#ff3b3b', 2.2), vx - 0.78, 1.42, 18.985, { cast: false });
  box(0.3, 0.04, 0.05, ctx.basicMat('#ff3b3b', 2.2), vx + 0.78, 1.42, 18.985, { cast: false });
  box(0.24, 0.07, 0.03, ctx.basicMat('#ff3b3b', 1.7), vx, 2.48, 19.0, { cast: false });
  // open rear doors
  box(0.06, 1.2, 0.98, bodyMat, vx - 1.28, 2.02, 18.86, { ry: -0.42, cast: true });
  box(0.06, 1.2, 0.98, bodyMat, vx + 1.28, 2.02, 18.86, { ry: 0.42, cast: true });
  box(0.08, 0.1, 0.4, ctx.basicMat('#ff3b3b', 1.8), vx - 1.34, 2.35, 18.55, { cast: false });
  box(0.08, 0.1, 0.4, ctx.basicMat('#ff3b3b', 1.8), vx + 1.34, 2.35, 18.55, { cast: false });
  // wheels
  for (const sx of [-1.0, 1.0]) for (const sz of [20.15, 22.35]) {
    cyl(0.37, 0.37, 0.26, 18, std('#0a0b0f', { roughness: 0.85 }), vx + sx, 0.4, sz, { rz: Math.PI / 2, cast: true });
    cyl(0.2, 0.2, 0.27, 14, MAT.steel, vx + sx, 0.4, sz, { rz: Math.PI / 2, cast: false });
  }
  // plate
  const plateMat = new THREE.MeshBasicMaterial({ map: plainTextTexture({ text: 'NGT 042', w: 256, h: 64, color: '#16181c', bg: '#f1ede2', size: 40, weight: 800 }), toneMapped: true });
  plane(0.44, 0.11, plateMat, vx, 1.07, 18.985, { ry: Math.PI });
  // graffiti-style mark on the side
  addSign(null, signTexture({ text: 'AFTER HOURS', w: 512, h: 96, size: 54, family: 'display', weight: 700, italic: true, color: '#f2c879', glowColor: '#f2c879', glowSize: 0.6 }), 1.5, 0.28, vx - 1.001, 2.14, 21.0, -Math.PI / 2, { power: 0.95 });
  solid(vx - 1.02, vx + 1.02, 18.9, 23.24, { y0: 0, y1: 2.5, sight: true, tag: 'van' });
  ctx.van = { x: vx, z: 18.3, level: 0, interactY: 1.3, label: 'getaway van' };

  // garage lights
  ctx.zoneLight('parking', '#9cb9ff', 32, 17, 19.6, 3.2, 15.6, { flicker: true, phase: 1.3 });
  ctx.zoneLight('parking', '#86a8ff', 30, 17, 25.2, 3.2, 21.0);
}
