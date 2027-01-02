import * as THREE from 'three';
import { createCore, FLOOR_H } from './core.js';
import { installDynamics } from './dynamics.js';
import { buildShell } from './shell.js';
import { buildNorthShops } from './shops.js';
import { buildConcourse } from './concourse.js';
import { buildFoodCourt, buildParking } from './lower.js';
import { buildUpper } from './upper.js';
import { glowTexture, plainTextTexture } from './textures.js';

export const ELEV = { x1: 22.2, x2: 25.8, z1: 14.8, z2: 17.2, dz1: 15.35, dz2: 16.65, h: 2.45, cz: 16.0 };

const smooth = (t) => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* ---------------- escalators ---------------- */
function buildEscalators(ctx) {
  const { root, MAT, box, solid, std } = ctx;
  const B = FLOOR_H, zBase = 6.25, zTop = 14.0, rise = 4.12, horiz = zTop - zBase, L = Math.hypot(horiz, rise), tilt = Math.atan2(rise, horiz);
  const out = [];
  for (const side of [-1, 1]) {
    const x = side * 18, up = side < 0, dir = up ? 1 : -1;
    const g = new THREE.Group();
    g.position.set(x, 0.06, zBase);
    g.rotation.x = -tilt;
    root.add(g);
    box(2.08, 0.3, L, MAT.darkMetal, 0, -0.22, L / 2, { parent: g, cast: false });
    for (const sx of [-1.03, 1.03]) {
      const gl = box(0.04, 0.98, L - 0.12, MAT.glass, sx, 0.62, L / 2, { parent: g, cast: false, receive: false });
      gl.renderOrder = 2;
      box(0.07, 0.09, L, MAT.darkMetal, sx, 1.16, L / 2, { parent: g, cast: false });
      box(0.09, 0.16, L, MAT.steelDark, sx, 0.06, L / 2, { parent: g, cast: false });
      box(0.05, 0.03, L - 0.4, ctx.glowMat(null, '#9fe8ff', 1.5), sx * 0.96, 0.93, L / 2, { parent: g, cast: false });
    }
    // base plate and comb
    box(2.0, 0.05, 0.62, MAT.steelDark, x, 0.07, zBase - 0.3, { cast: false });
    box(1.7, 0.02, 0.08, ctx.basicMat('#ffd257', 1.1), x, 0.1, zBase - 0.02, { cast: false });
    // steps
    const count = 21, steps = [];
    const stepMat = std('#8f96a3', { metalness: 0.78, roughness: 0.34, env: 1.0 });
    const stripMat = ctx.basicMat('#ffd257', 1.0);
    for (let i = 0; i < count; i++) {
      const s = box(1.64, 0.15, 0.37, stepMat, x, 0, zBase, { cast: false });
      box(1.64, 0.022, 0.055, stripMat, 0, 0.085, 0.16, { parent: s, cast: false });
      steps.push(s);
    }
    // low side guards on the ground (so you cannot walk through the glass)
    for (const sx of [-1.1, 1.1]) solid(x + sx - 0.055, x + sx + 0.055, 6.38, 11.5, { y0: 0, y1: 2.55, sight: false, tag: 'escalator' });
    out.push({ side, x, up, dir, steps, offset: 0, zBase, zTop, rise, dur: up ? 4.6 : 4.2, topEndZ: 14.36, baseEndZ: 5.92, kind: 'escalator' });
  }
  // close the leftover gaps beside the escalator heads on the deck
  for (const gx of [-18, 18]) for (const s of [-1, 1]) {
    const cx = gx + s * 1.6;
    const gl = box(0.96, 0.98, 0.04, MAT.glass, cx, B + 0.57, 14.06, { cast: false, receive: false });
    gl.renderOrder = 2;
    box(0.98, 0.07, 0.08, MAT.brass, cx, B + 1.08, 14.06, { cast: false });
    box(0.06, 1.06, 0.07, MAT.darkMetal, gx + s * 1.1, B + 0.53, 14.06, { cast: false });
    box(0.06, 1.06, 0.07, MAT.darkMetal, gx + s * 2.14, B + 0.53, 14.06, { cast: false });
    solid(gx + s * 1.07, gx + s * 2.16, 13.96, 14.15, { level: 1, y0: B, y1: B + 1.25, sight: false, tag: 'rail' });
  }
  return out;
}

/* ---------------- elevator ---------------- */
function buildElevator(ctx) {
  const { MAT, box, rbox, plane, solid, std, addSign } = ctx;
  const B = FLOOR_H, E = ELEV;
  // shaft shell
  box(0.12, 8.7, 2.5, MAT.shaft, E.x2 - 0.02, 4.35, 16.0, { cast: false });
  box(3.6, 8.7, 0.1, MAT.shaft, 24.0, 4.35, E.z1 - 0.05, { cast: false });
  box(3.6, 8.7, 0.1, MAT.shaft, 24.0, 4.35, E.z2 + 0.05, { cast: false });
  box(0.12, 8.7, 0.55, MAT.shaft, E.x1, 4.35, E.z1 + 0.275, { cast: false });
  box(0.12, 8.7, 0.55, MAT.shaft, E.x1, 4.35, E.z2 - 0.275, { cast: false });
  box(0.12, 1.75, E.dz2 - E.dz1, MAT.shaft, E.x1, 3.325, E.cz, { cast: false });
  box(0.12, 2.05, E.dz2 - E.dz1, MAT.shaft, E.x1, 7.675, E.cz, { cast: false });
  for (const lvl of [0, 1]) {
    const base = lvl * B;
    solid(E.x2 - 0.14, E.x2 + 0.04, E.z1 - 0.12, E.z2 + 0.12, { level: lvl, y0: base, y1: base + 4.2, tag: 'shaft' });
    solid(E.x1 - 0.06, E.x2 + 0.06, E.z1 - 0.12, E.z1 + 0.02, { level: lvl, y0: base, y1: base + 4.2, tag: 'shaft' });
    solid(E.x1 - 0.06, E.x2 + 0.06, E.z2 - 0.02, E.z2 + 0.12, { level: lvl, y0: base, y1: base + 4.2, tag: 'shaft' });
    solid(E.x1 - 0.1, E.x1 + 0.04, E.z1 - 0.12, E.dz1, { level: lvl, y0: base, y1: base + 4.2, tag: 'shaft' });
    solid(E.x1 - 0.1, E.x1 + 0.04, E.dz2, E.z2 + 0.12, { level: lvl, y0: base, y1: base + 4.2, tag: 'shaft' });
    box(0.2, 0.12, 1.62, MAT.brass, E.x1 - 0.06, base + E.h + 0.04, E.cz, { cast: false });
    box(0.2, E.h + 0.1, 0.1, MAT.brass, E.x1 - 0.06, base + E.h / 2, E.dz1 - 0.05, { cast: false });
    box(0.2, E.h + 0.1, 0.1, MAT.brass, E.x1 - 0.06, base + E.h / 2, E.dz2 + 0.05, { cast: false });
    addSign(null, plainTextTexture({ text: lvl === 0 ? 'P2 · ELEVATOR' : 'L1 · ELEVATOR', w: 512, h: 110, size: 50, color: '#ffe2ad', bg: 'rgba(8,12,20,0.9)', letterSpacing: 4 }), 1.7, 0.36, E.x1 - 0.14, base + 2.82, E.cz, -Math.PI / 2, { power: 1.05 });
  }
  // landing doors at both levels
  const landing = [];
  for (const lvl of [0, 1]) {
    const base = lvl * B;
    const c = solid(E.x1 - 0.14, E.x1 + 0.05, E.dz1, E.dz2, { level: lvl, y0: base, y1: base + E.h, tag: 'elevDoor' });
    const pair = [];
    for (const side of [-1, 1]) {
      const z0 = side < 0 ? E.dz1 + 0.325 : E.dz2 - 0.325;
      const m = box(0.06, E.h - 0.04, 0.63, MAT.slider, E.x1 - 0.07, base + E.h / 2, z0, { cast: false });
      pair.push({ m, z0, side });
    }
    landing.push({ level: lvl, collider: c, pair });
  }
  // moving cabin
  const cabin = new THREE.Group();
  ctx.root.add(cabin);
  box(3.38, 0.08, 2.24, MAT.darkMetal, 24.0, -0.04, 16.0, { parent: cabin, cast: false });
  plane(3.3, 2.16, std('#18233a', { roughness: 0.86 }), 24.0, 0.006, 16.0, { parent: cabin, rx: -Math.PI / 2 });
  box(3.4, 0.08, 2.28, MAT.darkMetal, 24.0, 2.58, 16.0, { parent: cabin, cast: false });
  plane(2.3, 1.2, ctx.basicMat('#ffe9c8', 2.0), 24.0, 2.535, 16.0, { parent: cabin, rx: Math.PI / 2, renderOrder: 1 });
  box(3.4, 2.6, 0.06, MAT.slider, 24.0, 1.3, 14.83, { parent: cabin, cast: false });
  box(3.4, 2.6, 0.06, MAT.slider, 24.0, 1.3, 17.17, { parent: cabin, cast: false });
  box(0.06, 2.6, 2.34, MAT.slider, 25.67, 1.3, 16.0, { parent: cabin, cast: false });
  box(0.03, 1.55, 1.5, MAT.woodDark, 25.63, 1.32, 15.9, { parent: cabin, cast: false });
  box(0.06, 2.6, 0.5, MAT.slider, 22.33, 1.3, 15.1, { parent: cabin, cast: false });
  box(0.06, 2.6, 0.5, MAT.slider, 22.33, 1.3, 16.9, { parent: cabin, cast: false });
  box(0.06, 0.2, 1.3, MAT.slider, 22.33, 2.5, 16.0, { parent: cabin, cast: false });
  box(0.03, 0.5, 0.24, MAT.black, 25.62, 1.25, 16.5, { parent: cabin, cast: false });
  box(0.03, 0.06, 0.06, ctx.basicMat('#5cffb0', 1.6), 25.6, 1.38, 16.5, { parent: cabin, cast: false });
  box(0.03, 0.06, 0.06, ctx.basicMat('#ffd166', 1.6), 25.6, 1.25, 16.5, { parent: cabin, cast: false });
  const cabinDoors = [];
  for (const side of [-1, 1]) {
    const z0 = side < 0 ? E.dz1 + 0.325 : E.dz2 - 0.325;
    const m = box(0.05, E.h - 0.04, 0.63, MAT.slider, 22.35, E.h / 2, z0, { parent: cabin, cast: false });
    cabinDoors.push({ m, z0, side });
  }
  const light = new THREE.PointLight(0xffe2c0, 9, 5.5, 2);
  light.position.set(24.0, 2.2, 16.0);
  cabin.add(light);
  const elevator = { floor: 0, state: 'idle', doorT: 0, y: 0, grace: 0, insideTime: 0, openIdle: 0, dest: 0, rideT: 0, rideDur: 2.3, yFrom: 0, rider: false };
  landing.forEach((L) => { L.collider.enabled = () => !(elevator.floor === L.level && elevator.doorT > 0.62); });
  function sync(e) {
    cabin.position.y = e.y;
    for (const L of landing) for (const p of L.pair) p.m.position.z = p.z0 + p.side * e.doorT * 0.58;
    for (const p of cabinDoors) p.m.position.z = p.z0 + p.side * e.doorT * 0.58;
  }
  sync(elevator);
  return { elevator, sync };
}

/* ---------------- cameras ---------------- */
const CAM_SPECS = [
  { x: -19.5, y: 3.86, z: -10.5, baseYaw: 0.72, amp: 0.42, speed: 0.32, phase: 0.0, half: 0.4, range: 12.5, level: 0 },
  { x: 8.2, y: 3.86, z: -10.5, baseYaw: -0.62, amp: 0.4, speed: 0.27, phase: 1.7, half: 0.4, range: 12.5, level: 0 },
  { x: 14.5, y: 3.62, z: 19.4, baseYaw: -Math.PI / 2, amp: 0.34, speed: 0.3, phase: 0.4, half: 0.36, range: 13, level: 0 },
  { x: 17.42, y: 3.5, z: 20.3, baseYaw: 2.16, amp: 0.38, speed: 0.3, phase: 0.7, half: 0.38, range: 11.5, level: 0 },
  { x: 5.5, y: 7.42, z: 17.76, baseYaw: -2.78, amp: 0.42, speed: 0.36, phase: 2.2, half: 0.38, range: 12, level: 1 },
  { x: 25.6, y: 3.86, z: -10.5, baseYaw: -0.6, amp: 0.42, speed: 0.3, phase: 3.1, half: 0.4, range: 12.5, level: 0 },
];

function buildCameras(ctx) {
  const { root, MAT, box, cyl, solid, scene } = ctx;
  const cams = [];
  CAM_SPECS.forEach((s, i) => {
    const pivot = new THREE.Group();
    pivot.position.set(s.x, s.y, s.z);
    root.add(pivot);
    box(0.16, 0.15, 0.4, MAT.darkMetal, 0, 0, 0.18, { parent: pivot, cast: false });
    box(0.21, 0.035, 0.44, MAT.darkMetal, 0, 0.09, 0.18, { parent: pivot, cast: false });
    box(0.06, 0.06, 0.32, MAT.steelDark, 0, 0.04, -0.18, { parent: pivot, cast: false });
    const lensMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.35, 1.3, 2.0), toneMapped: true });
    cyl(0.065, 0.065, 0.09, 12, lensMat, 0, 0, 0.41, { parent: pivot, rx: Math.PI / 2, cast: false });
    // detection/light fan lying on the floor under the camera
    const N = 14, yFloor = s.level * FLOOR_H + 0.04, R = s.range;
    const pos = [], uv = [], idx = [];
    const apexZ = 0.44, drop = yFloor - s.y;
    pos.push(0, 0, apexZ); uv.push(0.5, 0);
    for (let k = 0; k <= N; k++) {
      const a = -s.half + (2 * s.half * k) / N;
      pos.push(Math.sin(a) * R, drop, apexZ + Math.cos(a) * R);
      uv.push(k / N, 1);
    }
    for (let k = 1; k <= N; k++) idx.push(0, k, k + 1);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    geo.setIndex(idx);
    const coneMat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, fog: false,
      uniforms: { uColor: { value: new THREE.Color(0.28, 0.85, 1.3) }, uAlpha: { value: 0.13 } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: 'uniform vec3 uColor; uniform float uAlpha; varying vec2 vUv; void main(){ float radial = smoothstep(0.0, 0.1, vUv.y) * (1.0 - smoothstep(0.55, 1.0, vUv.y)); float edge = smoothstep(0.0, 0.16, vUv.x) * smoothstep(1.0, 0.84, vUv.x); float rim = smoothstep(0.94, 1.0, vUv.y); gl_FragColor = vec4(uColor, (radial * edge * 0.75 + rim * edge * 0.5) * uAlpha); }',
    });
    const cone = new THREE.Mesh(geo, coneMat);
    cone.layers.set(1); cone.renderOrder = 4; cone.frustumCulled = false;
    pivot.add(cone);
    const feedCam = new THREE.PerspectiveCamera(60, 16 / 9, 0.14, 46);
    feedCam.layers.set(0);
    scene.add(feedCam);
    const rt = new THREE.WebGLRenderTarget(192, 108, { depthBuffer: true, stencilBuffer: false });
    rt.texture.colorSpace = THREE.NoColorSpace;
    cams.push({ ...s, index: i, pivot, cone, coneMat, lensMat, feedCam, rt, yaw: s.baseYaw, online: true, alert: false, hitTimer: 0, warm: 0, detect: 0, alertTimer: 0, offlineT: 0 });
  });
  return cams;
}

export function buildMall({ scene, renderer, envMap, quality }) {
  const ctx = createCore({ scene, renderer, envMap, quality });
  ctx.glowTex = glowTexture();
  ctx.screens = [];
  ctx.consoleLedMats = [];
  installDynamics(ctx);
  const shell = buildShell(ctx);
  buildNorthShops(ctx);
  buildConcourse(ctx);
  buildFoodCourt(ctx);
  buildParking(ctx);
  ctx.addAlarm();
  buildUpper(ctx);
  const escalators = buildEscalators(ctx);
  const { elevator, sync: syncElevator } = buildElevator(ctx);
  const cams = buildCameras(ctx);
  ctx.cams = cams;
  const { zones, doors, doorGroups, shutters, autoDoors, drops, pickups, breakables, hideSpots, screens, alarm } = ctx;

  const camColors = { cyan: new THREE.Color(0.28, 0.85, 1.3), red: new THREE.Color(1.9, 0.2, 0.28), off: new THREE.Color(0.04, 0.02, 0.02) };
  let actors = null; // patrolling guards, so the market auto door also opens for them

  function update(dt, t, player) {
    // doors
    for (const d of doors) {
      const target = d.targetOpen ? 1 : 0;
      d.openT = clamp(d.openT + Math.sign(target - d.openT) * Math.min(Math.abs(target - d.openT), dt / 0.42), 0, 1);
      d.pivot.rotation.y = d.closedYaw + smooth(d.openT) * d.delta;
    }
    // shutters
    for (const s of shutters) {
      const target = s.targetOpen ? 1 : 0;
      s.openT = clamp(s.openT + Math.sign(target - s.openT) * Math.min(Math.abs(target - s.openT), dt / 2.6), 0, 1);
      const k = Math.max(0.015, 1 - smooth(s.openT));
      s.mesh.scale.y = k;
      s.mesh.position.y = s.level * FLOOR_H + s.height * k / 2;
    }
    // automatic sliding doors
    for (const ad of autoDoors) {
      let near = player && player.level === ad.level && Math.hypot(player.x - ad.mid, player.z - (ad.z + 0.7)) < 2.8;
      if (!near && actors) {
        for (const a of actors) {
          if (a.level !== ad.level || a.stunT > 0) continue;
          if (a.state !== 'respond' && a.state !== 'chase' && a.state !== 'investigate' && a.state !== 'search') continue;
          if (Math.hypot(a.x - ad.mid, a.z - (ad.z + 0.7)) < 2.8) { near = true; break; }
        }
      }
      if (near) ad.hold = 0.8; else ad.hold = Math.max(0, ad.hold - dt);
      const target = ad.hold > 0 ? 1 : 0;
      ad.openT = clamp(ad.openT + Math.sign(target - ad.openT) * Math.min(Math.abs(target - ad.openT), dt / 0.6), 0, 1);
      for (const p of ad.panels) p.g.position.x = p.baseX + p.side * smooth(ad.openT) * ad.travel;
    }
    // escalator treads
    for (const e of escalators) {
      e.offset = (e.offset + dt * 0.055 * e.dir + 1) % 1;
      const n = e.steps.length;
      for (let i = 0; i < n; i++) {
        const p = (i / n + e.offset) % 1;
        e.steps[i].position.set(e.x, 0.11 + p * e.rise, e.zBase + 0.2 + p * (e.zTop - e.zBase - 0.34));
      }
    }
    // collectibles + throwables
    for (const d of drops) {
      if (d.collected) continue;
      d.group.position.y = d.baseY + Math.sin(t * 2.1 + d.phase) * 0.075;
      d.group.rotation.y = t * 0.8 + d.phase;
      d.ring.rotation.z = t * 1.1 + d.phase;
      const k = 2.0 + Math.sin(t * 3.0 + d.phase) * 0.2;
      d.glow.scale.set(k, k, 1);
    }
    for (const p of pickups) {
      if (p.taken) continue;
      p.group.rotation.y = t * 0.9 + p.phase;
      p.group.position.y = p.y + Math.sin(t * 2.4 + p.phase) * 0.03;
    }
    // screens refreshed at about 5 fps
    for (const s of screens) {
      s.acc += dt;
      if (s.acc >= 0.2) { s.acc -= 0.2; s.draw(t); }
    }
    // cameras
    for (const c of cams) {
      c.yaw = c.baseYaw + Math.sin(t * c.speed + c.phase) * c.amp;
      c.pivot.rotation.y = c.yaw;
      const fx = Math.sin(c.yaw), fz = Math.cos(c.yaw);
      c.feedCam.position.set(c.x + fx * 0.42, c.y - 0.02, c.z + fz * 0.42);
      c.feedCam.lookAt(c.x + fx * 7.0, c.level * FLOOR_H + 0.55, c.z + fz * 7.0);
      const col = !c.online ? camColors.off : c.alert ? camColors.red : camColors.cyan;
      c.coneMat.uniforms.uColor.value.copy(col);
      c.coneMat.uniforms.uAlpha.value = !c.online ? 0 : c.alert ? 0.36 : 0.13;
      c.lensMat.color.copy(!c.online ? camColors.off : c.alert ? camColors.red : camColors.cyan);
    }
    // alarm + flickering garage light + drifting dust
    alarm.update(t);
    const pz = zones.parking;
    if (pz.lights[0] && pz.lights[0].flicker) {
      let f = 0.86 + 0.14 * Math.sin(t * 13.1 + pz.lights[0].phase) * Math.sin(t * 3.7 + pz.lights[0].phase);
      if (Math.sin(t * 0.83 + 1.7) > 0.962) f *= 0.28;
      pz.lights[0].light.intensity = pz.on ? pz.lights[0].base * f : 0;
    }
    if (shell.dust) { shell.dust.rotation.y = t * 0.012; shell.dust.position.y = Math.sin(t * 0.22) * 0.12; }
  }

  /* ---------- live CCTV monitor feeds ---------- */
  let feedsLinked = false, feedAcc = 0, feedCursor = 0;
  function updateFeeds(dt, player, force = false) {
    const near = player && player.level === 1 && Math.hypot(player.x - (-24.6), player.z - 16.0) < 9;
    if (!near) return;
    if (!feedsLinked || force) {
      feedsLinked = true;
      for (const mon of ctx.monitors) {
        const c = cams[mon.index];
        if (!c) continue;
        mon.static = mon.static || mon.mat.map;
        renderFeed(c);
        mon.mat.map = c.rt.texture;
        mon.mat.color.setRGB(1.5, 1.55, 1.65);
        mon.mat.needsUpdate = true;
      }
      feedAcc = 0;
      return;
    }
    feedAcc += dt;
    if (feedAcc < 0.16) return;
    feedAcc = 0;
    for (let k = 0; k < 2; k++) {
      feedCursor = (feedCursor + 1) % ctx.monitors.length;
      const mon = ctx.monitors[feedCursor], c = cams[mon.index];
      if (!c) continue;
      if (c.online) {
        renderFeed(c);
        if (mon.mat.map !== c.rt.texture) { mon.mat.map = c.rt.texture; mon.mat.needsUpdate = true; }
        mon.mat.color.setRGB(1.5, 1.55, 1.65);
      } else {
        if (mon.mat.map !== mon.static) { mon.mat.map = mon.static; mon.mat.needsUpdate = true; }
        mon.mat.color.setRGB(0.85, 0.95, 0.9);
      }
    }
  }
  function renderFeed(cam) {
    const oldRT = renderer.getRenderTarget();
    const ref = shell.reflector, ov = shell.floorOverlay, bk = shell.floorBackup;
    const refVis = ref ? ref.visible : false, ovVis = ov.visible, bkVis = bk.visible;
    if (ref) ref.visible = false;
    ov.visible = false; bk.visible = true;
    renderer.setRenderTarget(cam.rt);
    renderer.clear();
    renderer.render(scene, cam.feedCam);
    renderer.setRenderTarget(oldRT);
    if (ref) ref.visible = refVis;
    ov.visible = ovVis; bk.visible = bkVis;
  }

  function resetDynamic() {
    for (const id of Object.keys(doorGroups)) { doorGroups[id].open = false; doorGroups[id].doors.forEach((d) => { d.targetOpen = false; d.openT = 0; d.pivot.rotation.y = d.closedYaw; }); }
    for (const s of shutters) { const o = s.openAtStart ?? false; s.openT = s.targetOpen = o; s.mesh.scale.y = o ? 0.015 : 1; s.mesh.position.y = s.level * FLOOR_H + s.height * (o ? 0.015 : 1) / 2; if (s.panelLed) s.panelLed.color.set(o ? '#5cffb0' : '#ff9a3c'); }
    for (const ad of autoDoors) { ad.openT = 0; ad.hold = 0; for (const p of ad.panels) p.g.position.x = p.baseX; }
    for (const d of drops) { d.collected = false; d.group.visible = true; }
    for (const p of pickups) { p.taken = false; p.group.visible = true; }
    for (const b of breakables) { b.broken = false; b.group.visible = true; }
    for (const s of ctx.lootSpots) {
      s.looted = false; s.usesLeft = s.uses;
      for (const h of s.hide) h.visible = true;
      for (const c of s.colliders) c.enabled = null;
    }
    for (const id of Object.keys(zones)) ctx.setZonePower(id, true);
    alarm.active = false; alarm.cooldown = 0; alarm.light.intensity = 0;
    for (const c of cams) { c.online = true; c.alert = false; c.hitTimer = 0; c.alertTimer = 0; c.detect = 0; }
    feedAcc = 0;
  }

  return {
    ...ctx,
    shell, escalators, elevator, syncElevator, cams, alarm,
    update, updateFeeds, resetDynamic,
    setActors(list) { actors = list; },
    monitorCount: ctx.monitors.length,
  };
}
