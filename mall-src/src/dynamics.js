import * as THREE from 'three';
import { FLOOR_H } from './core.js';
import { shutterTexture, glowTexture, canvasTex, signTexture } from './textures.js';

/* Adds all interactive object builders and the lists that hold the dynamic objects. */
export function installDynamics(ctx) {
  const { root, MAT, box, cyl, plane, solid, std, basicMat, addSign } = ctx;
  ctx.doors = [];
  ctx.doorGroups = {};
  ctx.shutters = [];
  ctx.autoDoors = [];
  ctx.drops = [];
  ctx.pickups = [];
  ctx.breakables = [];
  ctx.hideSpots = [];
  ctx.vending = [];
  ctx.monitors = [];
  ctx.lootSpots = [];

  const shutterTex = shutterTexture();

  /* Small wall panel with an LED bar. Returns the LED material. */
  ctx.addPanelBox = (x, y, z, ry, color = '#5cffb0') => {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.rotation.y = ry;
    root.add(g);
    box(0.27, 0.36, 0.05, MAT.darkMetal, 0, 0, 0, { parent: g });
    const ledMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(color), toneMapped: true });
    box(0.12, 0.04, 0.02, ledMat, 0, 0.1, 0.036, { parent: g });
    box(0.14, 0.025, 0.02, MAT.steel, 0, -0.055, 0.036, { parent: g });
    box(0.08, 0.025, 0.02, MAT.steelDark, 0, -0.015, 0.036, { parent: g });
    return ledMat;
  };

  /* One switch panel per toggleable zone. */
  for (const id of Object.keys(ctx.zones)) {
    const sw = ctx.zones[id].switchPos;
    if (!sw) continue;
    ctx.zones[id].ledMat = ctx.addPanelBox(sw.x, sw.y, sw.z, sw.ry, '#5cffb0');
  }

  /* ---------------- rolling shutters ---------------- */
  ctx.addShutter = ({ id, zone, x1, x2, z, height = 3.24, topY = 3.3, openAtStart = false, panel, level = 0 }) => {
    const width = x2 - x1, cx = (x1 + x2) / 2, base = level * FLOOR_H;
    const mat = new THREE.MeshStandardMaterial({ map: shutterTex, color: '#dfe4ec', metalness: 0.55, roughness: 0.42, envMap: ctx.envMap, envMapIntensity: 0.7 });
    const mesh = box(width, height, 0.07, mat, cx, base + height / 2, z, { cast: true });
    box(width + 0.22, 0.22, 0.24, MAT.darkMetal, cx, topY + 0.1, z + 0.02);
    box(0.07, height, 0.11, MAT.darkMetal, x1 - 0.02, base + height / 2, z);
    box(0.07, height, 0.11, MAT.darkMetal, x2 + 0.02, base + height / 2, z);
    // hazard strip on the bottom slat (child of the rolling mesh)
    box(width, 0.07, 0.085, basicMat('#ffd257', 1.1), 0, -height / 2 + 0.035, 0.01, { parent: mesh, cast: false });
    const c = solid(x1, x2, z - 0.09, z + 0.09, { level, y0: base, y1: topY, sight: true, tag: 'shutter' });
    const sh = { id, zone, x1, x2, z, cx, width, height, topY, level, mesh, collider: c, openAtStart, openT: openAtStart ? 1 : 0, targetOpen: openAtStart, panelLed: null, panelPos: panel ? { x: panel.x, z: panel.z } : null };
    c.enabled = () => sh.openT < 0.8;
    if (panel) sh.panelLed = ctx.addPanelBox(panel.x, panel.y, panel.z, panel.ry || 0, openAtStart ? '#5cffb0' : '#ff9a3c');
    ctx.shutters.push(sh);
    return sh;
  };
  ctx.toggleShutter = (id) => {
    const sh = ctx.shutters.find((s) => s.id === id);
    if (!sh) return false;
    sh.targetOpen = !sh.targetOpen;
    if (sh.panelLed) sh.panelLed.color.set(sh.targetOpen ? '#5cffb0' : '#ff9a3c');
    return sh.targetOpen;
  };

  /* ---------------- hinged doors ---------------- */
  ctx.addDoor = ({ hingeX, hingeZ, width, height, level = 0, closedYaw = 0, delta = 1.45, style = 'glass', yBase = null }) => {
    const base = yBase ?? level * FLOOR_H;
    const pivot = new THREE.Group();
    pivot.position.set(hingeX, base, hingeZ);
    pivot.rotation.y = closedYaw;
    root.add(pivot);
    if (style === 'glass') {
      box(width, 0.09, 0.065, MAT.brass, width / 2, 0.045, 0, { parent: pivot });
      box(width, 0.09, 0.065, MAT.brass, width / 2, height - 0.045, 0, { parent: pivot });
      box(0.075, height, 0.065, MAT.brass, 0.037, height / 2, 0, { parent: pivot });
      box(0.075, height, 0.065, MAT.brass, width - 0.037, height / 2, 0, { parent: pivot });
      const g = plane(width - 0.14, height - 0.17, MAT.glass, width / 2, height / 2, 0, { parent: pivot, renderOrder: 2 });
      g.receiveShadow = false;
      for (const zz of [0.055, -0.055]) {
        box(0.035, 0.62, 0.035, MAT.brass, width - 0.13, 1.08, zz, { parent: pivot });
        box(0.22, 0.035, 0.035, MAT.brass, width - 0.14, 1.08, zz, { parent: pivot });
      }
    } else if (style === 'wood') {
      box(width, height, 0.08, MAT.doorWood, width / 2, height / 2, 0, { parent: pivot });
      box(width - 0.34, height * 0.36, 0.035, MAT.doorWoodDark, width / 2, height * 0.7, 0.055, { parent: pivot });
      box(width - 0.34, height * 0.28, 0.035, MAT.doorWoodDark, width / 2, height * 0.25, 0.055, { parent: pivot });
      // round porthole window
      cyl(0.24, 0.24, 0.05, 24, MAT.brass, width / 2, height * 0.68, 0.085, { parent: pivot, rx: Math.PI / 2 });
      cyl(0.18, 0.18, 0.06, 24, basicMat('#ffd9a0', 1.2), width / 2, height * 0.68, 0.09, { parent: pivot, rx: Math.PI / 2 });
      for (const zz of [0.085, -0.085]) box(0.05, 0.55, 0.05, MAT.brass, width - 0.24, 1.15, zz, { parent: pivot });
    } else {
      box(width, height, 0.08, MAT.doorSteel, width / 2, height / 2, 0, { parent: pivot });
      box(width - 0.28, height * 0.42, 0.03, MAT.doorSteelDark, width / 2, height * 0.7, 0.055, { parent: pivot });
      box(width - 0.28, height * 0.3, 0.03, MAT.doorSteelDark, width / 2, height * 0.25, 0.055, { parent: pivot });
      box(0.05, 0.42, 0.11, MAT.brass, width - 0.16, 1.08, 0.07, { parent: pivot });
      box(0.2, 0.06, 0.06, MAT.steelDark, width - 0.16, 1.5, 0.06, { parent: pivot });
    }
    // collider in the closed position
    const dx = Math.cos(closedYaw), dz = -Math.sin(closedYaw);
    const ex = hingeX + dx * width, ez = hingeZ + dz * width;
    const c = solid(Math.min(hingeX, ex) - 0.07, Math.max(hingeX, ex) + 0.07, Math.min(hingeZ, ez) - 0.07, Math.max(hingeZ, ez) + 0.07, {
      level, y0: base, y1: base + height, sight: style !== 'glass', tag: 'door',
    });
    const door = { pivot, width, height, level, base, closedYaw, delta, openT: 0, targetOpen: false, collider: c, style, baseX: hingeX, baseZ: hingeZ };
    c.enabled = () => door.openT < 0.45;
    ctx.doors.push(door);
    return door;
  };
  ctx.registerDoorGroup = (id, doors, interact, label, level = 0, sound = 'door') => {
    ctx.doorGroups[id] = { id, doors, interact, label, level, sound, open: false };
  };
  ctx.setDoorGroup = (id, open) => {
    const g = ctx.doorGroups[id];
    if (!g) return false;
    g.open = open;
    g.doors.forEach((d) => { d.targetOpen = open; });
    return open;
  };
  ctx.toggleDoorGroup = (id) => {
    const g = ctx.doorGroups[id];
    if (!g) return false;
    return ctx.setDoorGroup(id, !g.open);
  };

  /* ---------------- automatic sliding doors ---------------- */
  ctx.addAutoDoor = ({ id, x1, x2, z, height = 3.42, topY = 3.42, level = 0 }) => {
    const base = level * FLOOR_H, half = (x2 - x1) / 2, mid = (x1 + x2) / 2;
    // frame, header and glass sidelights
    box(x2 - x1 + 0.3, 8.25 - topY, 0.22, MAT.facade, mid, (topY + 8.25) / 2, z + 0.02);
    box(x2 - x1, 0.84, 0.2, MAT.facade, mid, topY + 0.42, z + 0.02);
    for (const xx of [x1 - 0.1, x2 + 0.1, x1, x2]) box(0.12, height, 0.16, MAT.darkMetal, xx, base + height / 2, z);
    const panels = [];
    for (const side of [-1, 1]) {
      const g = new THREE.Group();
      const px = side < 0 ? x1 + half / 2 : x2 - half / 2;
      g.position.set(px, base, z);
      root.add(g);
      const pane = plane(half - 0.12, height - 0.14, MAT.glass, 0, height / 2, 0, { parent: g, renderOrder: 2 });
      pane.receiveShadow = false;
      box(half - 0.06, 0.08, 0.06, MAT.steel, 0, height - 0.05, 0, { parent: g });
      box(half - 0.06, 0.12, 0.06, MAT.steel, 0, 0.07, 0, { parent: g });
      box(0.05, height, 0.06, MAT.steel, side < 0 ? (half - 0.1) / 2 : -(half - 0.1) / 2, height / 2, 0, { parent: g });
      box(0.035, 0.5, 0.04, MAT.brass, side < 0 ? half / 2 - 0.16 : -half / 2 + 0.16, 1.1, 0.05, { parent: g });
      panels.push({ g, baseX: px, side });
    }
    // green "automatic door" beam above the opening
    box(x2 - x1 - 0.3, 0.045, 0.04, ctx.glowMat(null, '#6ff2c1', 1.8), mid, topY + 0.78, z + 0.14, { cast: false });
    const left = solid(x1, mid, z - 0.07, z + 0.07, { level, y0: base, y1: base + height, sight: false, tag: 'autoDoor' });
    const right = solid(mid, x2, z - 0.07, z + 0.07, { level, y0: base, y1: base + height, sight: false, tag: 'autoDoor' });
    const ad = { id, x1, x2, z, mid, level, base, half, height, panels, openT: 0, hold: 0, travel: half * 0.9, sound: false };
    ad.detector = solid(x1, x2, z - 2.2, z + 1.3, { level, y0: base, y1: base + height, sight: false });
    ad.detector.enabled = () => true;
    left.enabled = () => ad.openT < 0.66;
    right.enabled = () => ad.openT < 0.66;
    ctx.autoDoors.push(ad);
    return ad;
  };

  /* ---------------- vending machines ---------------- */
  ctx.addVending = ({ id, x, z, level = 0, rotY = 0, title = 'COLD DRINKS', accent = '#ff4055' }) => {
    const base = level * FLOOR_H;
    const g = new THREE.Group();
    g.position.set(x, base, z);
    g.rotation.y = rotY;
    root.add(g);
    box(0.98, 1.9, 0.74, std('#232a38', { metalness: 0.5, roughness: 0.4, env: 0.8 }), 0, 0.98, 0, { parent: g });
    box(1.02, 0.08, 0.78, MAT.steelDark, 0, 0.04, 0, { parent: g });
    const frontTex = canvasTex(256, 384, (c, w, h) => {
      const bg = c.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#0c1422'); bg.addColorStop(1, '#05080f');
      c.fillStyle = bg; c.fillRect(0, 0, w, h);
      const bar = c.createLinearGradient(0, 0, w, 0);
      bar.addColorStop(0, accent); bar.addColorStop(1, '#ffd166');
      c.fillStyle = bar; c.fillRect(0, 0, w, 58);
      c.fillStyle = '#160d0a'; c.font = '900 26px "Manrope Variable", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(title, w / 2, 30);
      const cols = ['#ff4d5e', '#ffd166', '#5cf2b8', '#57e6ff', '#ff8fc7', '#b388ff'];
      for (let row = 0; row < 4; row++) {
        c.fillStyle = 'rgba(255,255,255,0.08)'; c.fillRect(14, 76 + row * 74, w - 28, 60);
        for (let col = 0; col < 5; col++) {
          const cx = 34 + col * 47, cy = 106 + row * 74;
          c.fillStyle = cols[(row * 2 + col) % cols.length];
          c.beginPath(); c.roundRect(cx - 12, cy - 22, 24, 44, 6); c.fill();
          c.fillStyle = 'rgba(255,255,255,0.45)'; c.fillRect(cx - 8, cy - 16, 4, 28);
        }
      }
      c.fillStyle = 'rgba(255,255,255,0.25)'; c.font = '700 12px "Manrope Variable", sans-serif';
      c.fillText('PUSH  ·  SELECT  ·  ENJOY', w / 2, h - 10);
    });
    const fm = new THREE.MeshBasicMaterial({ map: frontTex, color: new THREE.Color(1.25, 1.25, 1.25), toneMapped: true });
    plane(0.74, 1.08, fm, 0, 1.3, 0.376, { parent: g });
    box(0.7, 0.24, 0.05, MAT.black, -0.06, 0.36, 0.375, { parent: g });
    box(0.2, 0.3, 0.05, MAT.steel, 0.33, 1.2, 0.375, { parent: g });
    box(0.06, 0.06, 0.04, basicMat('#6ff2c1', 1.8), 0.33, 1.3, 0.405, { parent: g });
    for (const sx of [-0.34, 0.34]) box(0.05, 1.85, 0.03, basicMat(accent, 1.6), sx, 1.0, 0.378, { parent: g });
    const signMat = new THREE.MeshBasicMaterial({ map: signTexture({ text: title, w: 512, h: 120, size: 78, family: 'ui', color: '#fff2dc', glowColor: accent, coreAlpha: 0.9 }), transparent: true, depthWrite: false, side: THREE.DoubleSide, color: new THREE.Color(1.5, 1.5, 1.5), toneMapped: true });
    plane(0.86, 0.2, signMat, 0, 2.12, 0.38, { parent: g, renderOrder: 3 });
    const hx = Math.abs(Math.cos(rotY)) * 0.52 + Math.abs(Math.sin(rotY)) * 0.4;
    const hz = Math.abs(Math.sin(rotY)) * 0.52 + Math.abs(Math.cos(rotY)) * 0.4;
    solid(x - hx, x + hx, z - hz, z + hz, { level, y0: base, y1: base + 2.15, sight: true, tag: 'vending' });
    const fx = Math.sin(rotY), fz = Math.cos(rotY);
    const v = { id, x, z, level, base, rotY, front: { x: x + fx * 0.8, z: z + fz * 0.8 }, pulse: 0 };
    ctx.vending.push(v);
    return v;
  };

  /* ---------------- collectibles, throwables, hide spots, breakables ---------------- */
  ctx.addDrop = ({ id, name, shop, x, z, baseY, level = 0, interactY = null, pedestalTop = null }) => {
    const g = new THREE.Group();
    g.position.set(x, baseY, z);
    root.add(g);
    const gemMat = new THREE.MeshPhysicalMaterial({ color: '#ffd27a', metalness: 1, roughness: 0.12, emissive: '#ff9d1c', emissiveIntensity: 1.1, envMap: ctx.envMap, envMapIntensity: 1.9, flatShading: true });
    const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.25, 0), gemMat);
    gem.scale.set(1, 1.35, 1);
    g.add(gem);
    const ringMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffd27a').multiplyScalar(2.2), toneMapped: true });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.016, 8, 40), ringMat);
    ring.rotation.x = Math.PI / 2;
    g.add(ring);
    const spr = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(), color: 0xffc766, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.8 }));
    spr.scale.set(2.1, 2.1, 1);
    g.add(spr);
    if (pedestalTop !== null) {
      const discMat = new THREE.MeshBasicMaterial({ map: glowTexture(), color: 0xffc766, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0.55 });
      const disc = plane(1.2, 1.2, discMat, x, pedestalTop + 0.012, z, { rx: -Math.PI / 2, renderOrder: 2 });
      disc.layers.set(1);
    }
    const d = { id, name, shop, x, z, baseY, level, interactY: interactY ?? baseY, group: g, gem, ring, glow: spr, collected: false, phase: ctx.drops.length * 1.7 };
    ctx.drops.push(d);
    return d;
  };

  ctx.addPickup = ({ id, type = 'can', x, y, z, level = 0, color = '#ff4d5e' }) => {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    root.add(g);
    if (type === 'can') {
      cyl(0.06, 0.06, 0.19, 12, std(color, { metalness: 0.8, roughness: 0.25, env: 0.9 }), 0, 0, 0, { parent: g });
      cyl(0.062, 0.062, 0.05, 12, basicMat('#f3efe6', 1.1), 0, 0.02, 0, { parent: g });
    } else {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 10), std(color, { roughness: 0.35, metalness: 0.1, env: 0.5 }));
      g.add(m);
    }
    const spr = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(), color: 0xffe2a0, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.38 }));
    spr.scale.set(0.7, 0.7, 1);
    g.add(spr);
    const p = { id, type, x, y, z, level, group: g, taken: false, phase: ctx.pickups.length * 1.3 };
    ctx.pickups.push(p);
    return p;
  };

  ctx.addHideSpot = ({ id, type, x, z, level = 0, camX = x, camY = 1.45, camZ = z, camYaw = 0, label = 'locker' }) => {
    const h = { id, type, x, z, level, camX, camY, camZ, camYaw, label };
    ctx.hideSpots.push(h);
    return h;
  };

  ctx.addBreakable = ({ id, kind, x, z, y0, y1, radius = 0.85, level = 0, group, shardColor = '#bfe8ff' }) => {
    const b = { id, kind, x, z, y0, y1, radius, level, group, broken: false, shardColor };
    ctx.breakables.push(b);
    return b;
  };

  /* ---------------- stealable goods: shelves, racks, tills, displays, counters ---------------- */
  ctx.addLootSpot = ({
    id, label, verb = 'Steal', zone = '', level = 0, x, z, ix = null, iz = null, r = 2.0, generous = false,
    value = 100, count = 1, uses = 1, ammo = 0, hide = [], colliders = [], effect = null, sound = 'loot', noiseR = 1.9, available = null,
  }) => {
    const n = Math.max(1, count | 0), u = Math.max(1, uses | 0);
    const spot = {
      id, label, verb, zone, level, x: ix ?? x, z: iz ?? z, vx: x, vz: z, r, generous, value, count: n, ammo,
      uses: u, usesLeft: u, hide: hide.filter(Boolean), colliders: colliders.filter(Boolean), effect, sound, noiseR, available,
      looted: false, totalValue: value * u, totalCount: n * u,
    };
    ctx.lootSpots.push(spot);
    return spot;
  };

  /* ---------------- fire alarm ---------------- */
  ctx.addAlarm = () => {
    const on = new THREE.Color('#ff2a2a').multiplyScalar(3.2);
    const off = new THREE.Color('#ff3b3b').multiplyScalar(0.1);
    const bellMat = new THREE.MeshBasicMaterial({ color: off.clone(), toneMapped: true });
    ctx.addPanelAlarm = { on, off, bellMat };
    box(0.28, 0.38, 0.08, std('#9e141b', { roughness: 0.45 }), 2.75, 1.35, -10.88);
    box(0.18, 0.24, 0.03, basicMat('#f3ede2', 0.95), 2.75, 1.36, -10.835);
    box(0.2, 0.055, 0.06, std('#f6f2ea', { roughness: 0.5 }), 2.75, 1.36, -10.79);
    box(0.5, 0.08, 0.3, std('#5b0f14', { roughness: 0.5 }), 2.75, 1.09, -10.8);
    cyl(0.17, 0.21, 0.11, 18, bellMat, 2.75, 3.86, -10.82, { rx: Math.PI / 2 });
    cyl(0.06, 0.06, 0.05, 12, ctx.basicMat('#ffcf5a', 1.2), 2.75, 4.02, -10.82, { rx: Math.PI / 2 });
    const light = new THREE.PointLight(0xff2a2a, 0, 10, 2);
    light.position.set(2.75, 3.5, -9.4);
    root.add(light);
    ctx.alarm = {
      active: false, x: 2.75, ix: 2.75, iz: -10.32, iy: 1.4, level: 0, bellMat, light, on, off,
      cooldown: 0, position: { x: 2.75, z: -10.3 },
      update(t) {
        if (this.active) {
          this.bellMat.color.copy(this.on).multiplyScalar(0.65 + 0.35 * Math.sin(t * 14));
          this.light.intensity = 16 + 9 * Math.sin(t * 11);
        } else {
          this.bellMat.color.copy(this.off);
          this.light.intensity = 0;
        }
      },
    };
    return ctx.alarm;
  };
}
