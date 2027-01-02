import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { FLOOR_H } from './core.js';
import { buildMall } from './world.js';
import { createGuards } from './guards.js';
import { createHud } from './hud.js';
import { glowTexture } from './textures.js';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, k) => a + (b - a) * k;
const EYE = 1.62, EYE_CROUCH = 1.04;
const BEST_KEY = 'afterhours.best.v1';
const B = FLOOR_H;

const GradeShader = {
  uniforms: { tDiffuse: { value: null }, uTime: { value: 0 }, uVig: { value: 0.9 }, uSat: { value: 1.07 }, uTension: { value: 0 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `
    uniform sampler2D tDiffuse; uniform float uTime, uVig, uSat, uTension; varying vec2 vUv;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main(){
      vec4 c = texture2D(tDiffuse, vUv);
      float l = dot(c.rgb, vec3(0.2126, 0.7152, 0.0722));
      c.rgb = mix(vec3(l), c.rgb, uSat);
      c.rgb += vec3(0.012, 0.02, 0.045) * (1.0 - smoothstep(0.0, 0.55, l));
      vec2 q = vUv - 0.5;
      float v = smoothstep(0.86, 0.24, length(q * vec2(1.05, 1.0)));
      c.rgb *= mix(1.0, v, 0.55 * uVig);
      c.rgb = mix(c.rgb, c.rgb * vec3(1.12, 0.82, 0.86), uTension * smoothstep(0.45, 1.0, length(q)));
      float g = hash(vUv * 800.0 + fract(uTime) * 31.0) - 0.5;
      c.rgb += g * 0.018;
      gl_FragColor = c;
    }`,
};

export function startGame({ renderer, envMap, quality, audio }) {
  const canvas = renderer.domElement;
  const touchModeInit = window.matchMedia('(pointer: coarse)').matches || (navigator.maxTouchPoints > 0 && !window.matchMedia('(pointer: fine)').matches);
  let touchMode = touchModeInit || new URLSearchParams(location.search).has('touch');
  document.body.classList.toggle('touch-mode', touchMode);

  /* ---------------- scene + world ---------------- */
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(72, window.innerWidth / window.innerHeight, 0.055, 260);
  camera.rotation.order = 'YXZ';
  camera.layers.enable(1);
  scene.add(camera);
  const world = buildMall({ scene, renderer, envMap, quality });
  const gs = createGuards({ world, scene });
  world.setActors(gs.list);
  const totalItems = world.lootSpots.reduce((n, s) => n + s.totalCount, 0);
  const totalValue = world.lootSpots.reduce((n, s) => n + s.totalValue, 0);
  const hud = createHud(world);
  const elevator = world.elevator;
  const glowTex = glowTexture();

  /* ---------------- post-processing ---------------- */
  let composer = null, bloomPass = null, gradePass = null;
  if (quality.bloom) {
    composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    bloomPass = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 0.4, 0.62, 0.86);
    composer.addPass(bloomPass);
    gradePass = new ShaderPass(GradeShader);
    composer.addPass(gradePass);
    composer.addPass(new OutputPass());
  }

  /* ---------------- state ---------------- */
  let state = 'title';
  let runTime = 0, loot = 0, ammo = 0, curZone = null, consoleCool = 0, alarmT = 0, alarmBellT = 0, vendCount = 0;
  let cash = 0, itemsLooted = 0, cashShown = 0;
  let wanted = 0, wantedPulse = 0, wantedBumpCool = 0, calmT = 0;
  let best = null;
  try { const s = parseFloat(localStorage.getItem(BEST_KEY)); if (isFinite(s) && s > 0) best = s; } catch { /* private mode */ }
  const bestStr = () => (best ? `${Math.floor(best / 60)}:${String(Math.floor(best % 60)).padStart(2, '0')}` : null);
  const keys = new Set();
  const joy = { x: 0, y: 0, id: null };
  let mRun = false, dragLook = null, pointerLocked = false, wantLock = false, howtoFrom = 'title', howtoOpen = false;
  let promptCand = null;
  let mapAcc = 0, simT = 0;
  const timeline = [];
  const vendored = [];
  const projectiles = [];
  const fx = [];

  const player = {
    x: 0.4, z: 4.4, y: 0, level: 0, yaw: 0, pitch: -0.02, crouch: false, sprinting: false, eyeY: EYE,
    bob: 0, bobPhase: 0, strideAcc: 0, hidden: null, riding: null, knockT: 0, hiddenPrev: null, moving: false,
  };
  let esc = null; // escalator ride

  /* ---------------- objective beacon ---------------- */
  const beacon = new THREE.Group();
  const beaconBeam = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xffcf6b, blending: THREE.AdditiveBlending, transparent: true, opacity: 0.42, depthWrite: false, depthTest: false, toneMapped: true }));
  beaconBeam.scale.set(0.85, 4.8, 1);
  const beaconCore = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xffe3a8, blending: THREE.AdditiveBlending, transparent: true, opacity: 0.95, depthWrite: false, depthTest: false, toneMapped: true }));
  beaconCore.scale.set(1.5, 1.5, 1);
  beaconBeam.layers.set(1); beaconCore.layers.set(1);
  beaconBeam.renderOrder = 8; beaconCore.renderOrder = 9;
  beacon.add(beaconBeam, beaconCore);
  scene.add(beacon);

  function objectiveTarget() {
    const next = world.drops.find((d) => !d.collected);
    if (next) return { what: 'drop', id: next.id, x: next.x, z: next.z, level: next.level, y: next.baseY, name: next.name, shop: next.shop };
    return { what: 'van', x: world.van.x, z: world.van.z - 0.5, level: 0, y: 1.5, name: 'getaway van', shop: 'P2 Parking' };
  }

  /* ---------------- player helpers ---------------- */
  function resolvePlayer(x, z) {
    const lvl = player.level, base = lvl * B, r = 0.34, top = base + (player.crouch ? 1.15 : 1.72);
    for (let it = 0; it < 2; it++) {
      for (const c of world.colliders) {
        if (c.level !== lvl) continue;
        if (c.enabled && !c.enabled()) continue;
        if (c.y1 <= base + 0.34 || c.y0 >= top) continue;
        const nx = clamp(x, c.x1, c.x2), nz = clamp(z, c.z1, c.z2);
        let dx = x - nx, dz = z - nz;
        const d2 = dx * dx + dz * dz;
        if (d2 >= r * r) continue;
        if (d2 > 1e-8) { const d = Math.sqrt(d2), push = r - d; x += (dx / d) * push; z += (dz / d) * push; }
        else {
          const l = x - c.x1, rr = c.x2 - x, t = z - c.z1, b = c.z2 - z, m = Math.min(l, rr, t, b);
          if (m === l) x = c.x1 - r; else if (m === rr) x = c.x2 + r; else if (m === t) z = c.z1 - r; else z = c.z2 + r;
        }
      }
    }
    return [x, z];
  }
  const forward2D = () => [-Math.sin(player.yaw), -Math.cos(player.yaw)];
  const forward3D = () => { const cp = Math.cos(player.pitch); return [-Math.sin(player.yaw) * cp, Math.sin(player.pitch), -Math.cos(player.yaw) * cp]; };
  const insideCabin = (p) => p.x > 22.3 && p.x < 25.7 && p.z > 15.4 && p.z < 16.6;

  /* ---------------- audio helpers ---------------- */
  function sfx(name, opts = {}) { try { audio.play(name, opts); } catch { /* audio not ready */ } }
  function panFor(x, z) { return clamp((x - player.x) * 0.09, -1, 1); }
  function noise(x, z, level, radius, kind = 'impact') { gs.emitNoise(x, z, level, radius, kind); }
  function schedule(delay, fn) { timeline.push({ t: runTime + delay, fn }); }
  function zoneNameAt(x, z, level) { const zid = world.zoneAt(x, z, level); return zid && world.zones[zid] ? world.zones[zid].label : 'the mall'; }
  function radio(line, ms = 3200) { hud.toast(`RADIO · ${line}`, 'radio', ms); sfx('radio', { vol: 0.7 }); }
  function raiseWanted(n) { const next = Math.min(5, Math.max(wanted, n)); if (next !== wanted) { wanted = next; wantedPulse = 1; } calmT = 0; }

  /* ---------------- particles ---------------- */
  const fxGeo = new THREE.TetrahedronGeometry(0.05, 0);
  const shardGeo = new THREE.PlaneGeometry(0.085, 0.13);
  function spawnFx(x, y, z, color, count = 10, speed = 3.2, opts = {}) {
    for (let i = 0; i < count && fx.length < 180; i++) {
      const mat = new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(opts.power ?? 2.0), transparent: true, opacity: 0.95, side: THREE.DoubleSide, toneMapped: true, depthWrite: false });
      const m = new THREE.Mesh(opts.shard ? shardGeo : fxGeo, mat);
      m.position.set(x, y, z);
      const a = Math.random() * Math.PI * 2, s = speed * (0.35 + Math.random() * 0.75);
      fx.push({ m, mat, vx: Math.cos(a) * s, vy: speed * (0.35 + Math.random() * 0.7), vz: Math.sin(a) * s, life: opts.life ?? 0.9, max: opts.life ?? 0.9, spin: (Math.random() - 0.5) * 12 });
      scene.add(m);
    }
  }
  function updateFx(dt) {
    for (let i = fx.length - 1; i >= 0; i--) {
      const p = fx[i];
      p.life -= dt;
      if (p.life <= 0) { scene.remove(p.m); p.mat.dispose(); fx.splice(i, 1); continue; }
      p.vy -= 9.5 * dt;
      p.m.position.x += p.vx * dt; p.m.position.y += p.vy * dt; p.m.position.z += p.vz * dt;
      if (p.m.position.y < 0.04) { p.m.position.y = 0.04; p.vy *= -0.35; p.vx *= 0.6; p.vz *= 0.6; }
      p.m.rotation.x += p.spin * dt; p.m.rotation.y += p.spin * dt * 0.7;
      p.mat.opacity = Math.min(1, p.life / p.max * 1.6);
    }
  }

  /* ---------------- interactions ---------------- */
  const SHUTTER_NAME = { volt: 'VOLT', toys: 'PLAYHOUSE' };
  const VEND_NAME = { vendingConcourse: 'NIGHT FUEL', vendingFood: 'COLD BREW' };

  function findInteractable() {
    if (state !== 'playing' || promptCandLocked()) return null;
    const px = player.x, pz = player.z, lvl = player.level;
    const [fx, fz] = forward2D();
    let best = null;
    const add = (o) => {
      o.d = Math.hypot(o.x - px, o.z - pz);
      if (o.d > o.r) return;
      const dot = o.d > 0.001 ? ((o.x - px) * fx + (o.z - pz) * fz) / o.d : 1;
      if (!(o.generous || o.d < 0.95 || dot > 0.1)) return;
      o.score = o.d - dot * 0.55;
      if (!best || o.score < best.score) best = o;
    };
    if (player.hidden) return { kind: 'unhide', key: hudKey(), label: `Leave ${player.hidden.label}`, hidden: true };
    for (const g of Object.values(world.doorGroups)) {
      if (g.level !== lvl) continue;
      add({ kind: 'doorGroup', id: g.id, x: g.interact.x, z: g.interact.z, r: 1.85, label: `${g.open ? 'Close' : 'Open'} ${g.label}` });
    }
    for (const s of world.shutters) {
      if (s.level !== lvl) continue;
      const sx = s.panelPos ? s.panelPos.x : s.cx, sz = s.z + 0.75;
      add({ kind: 'shutter', id: s.id, x: sx, z: sz, r: 1.9, label: `${s.targetOpen ? 'Lower' : 'Raise'} ${SHUTTER_NAME[s.zone] || ''} shutter` });
    }
    for (const id of world.ZONE_ORDER) {
      const zn = world.zones[id];
      if (!zn.switchPos || zn.switchPos.level !== lvl) continue;
      add({ kind: 'zone', id, x: zn.switchPos.ix, z: zn.switchPos.iz, r: 1.75, label: `Turn ${zn.on ? 'off' : 'on'} ${zn.label} lights` });
    }
    for (const v of world.vending) {
      if (v.level !== lvl || (v.cool || 0) > 0) continue;
      add({ kind: 'vending', ref: v, x: v.front.x, z: v.front.z, r: 1.55, label: `Use ${VEND_NAME[v.id] || 'vending'} machine` });
    }
    for (const s of world.lootSpots) {
      if (s.looted || s.level !== lvl) continue;
      if (s.available && !s.available()) continue;
      const left = s.usesLeft > 1 ? ` · ${s.usesLeft} left` : '';
      add({ kind: 'loot', ref: s, x: s.x, z: s.z, r: s.r, generous: s.generous, label: `${s.verb} ${s.label} · $${s.value}${left}` });
    }
    for (const p of world.pickups) {
      if (p.taken || p.level !== lvl) continue;
      add({ kind: 'pickup', ref: p, x: p.x, z: p.z, r: 1.65, label: `Pick up ${p.type === 'ball' ? 'rubber ball' : 'drink can'}` });
    }
    for (const d of world.drops) {
      if (d.collected || d.level !== lvl) continue;
      add({ kind: 'drop', ref: d, x: d.x, z: d.z, r: 2.35, generous: true, label: `Take ${d.name}` });
    }
    for (const h of world.hideSpots) {
      if (h.level !== lvl) continue;
      add({ kind: 'hide', ref: h, x: h.x, z: h.z, r: 1.75, generous: true, label: `Hide in ${h.label}` });
    }
    // security console
    const sc = world.securityConsole;
    if (sc && lvl === 1) {
      add({ kind: 'console', x: sc.interactX, z: sc.interactZ, r: 2.1, generous: true, label: consoleCool > 0 ? '' : 'Loop CCTV for 30 seconds' });
      if (best && best.kind === 'console' && !best.label) { best = null; }
    }
    // fire alarm
    const al = world.alarm;
    if (al && lvl === 0 && !al.active && (al.cooldown || 0) <= 0) {
      add({ kind: 'alarm', x: al.ix, z: al.iz + 0.1, r: 1.7, label: 'Pull fire alarm' });
    }
    // elevator
    const nearDoor = Math.abs(pz - 16.0) < 1.05 && px > 20.5 && px < 22.7;
    if (nearDoor) {
      if (elevator.state === 'open' && elevator.floor === lvl) {
        if (insideCabin(player)) add({ kind: 'elevGo', x: 23.5, z: 16.0, r: 2.3, generous: true, label: `Ride to ${lvl === 0 ? 'Sky Deck (L1)' : 'P2 Parking'}` });
        else add({ kind: 'elevEnter', x: 21.7, z: 16.0, r: 1.6, generous: true, label: 'Step into the elevator' });
      } else if (elevator.state === 'idle') {
        add({ kind: 'elevCall', x: 21.6, z: 16.0, r: 1.55, generous: true, label: elevator.floor === lvl ? 'Open elevator' : 'Call elevator' });
      }
    }
    if (insideCabin(player) && elevator.state === 'open' && elevator.floor === lvl) {
      add({ kind: 'elevGo', x: 23.5, z: 16.0, r: 2.3, generous: true, label: `Ride to ${lvl === 0 ? 'Sky Deck (L1)' : 'P2 Parking'}` });
    }
    // getaway van
    if (lvl === 0) {
      const v = world.van;
      if (loot >= 3) add({ kind: 'van', x: v.x, z: v.z, r: 2.5, generous: true, label: 'Get in the van and leave' });
    }
    return best;
  }
  function promptCandLocked() {
    return !!player.hidden && false;
  }
  function hudKey() { return touchMode ? 'USE' : 'E'; }

  function interact() {
    if (state !== 'playing') return false;
    const c = promptCand || findInteractable();
    if (!c) return false;
    switch (c.kind) {
      case 'unhide': leaveHide(); break;
      case 'doorGroup': {
        const g = world.doorGroups[c.id];
        world.toggleDoorGroup(c.id);
        sfx(g.sound, { pan: panFor(g.interact.x, g.interact.z), vol: 0.9 });
        if (g.level === player.level) noise(g.interact.x, g.interact.z, g.level, 3.4, 'door');
        break;
      }
      case 'shutter': {
        const s = world.shutters.find((q) => q.id === c.id);
        world.toggleShutter(c.id);
        sfx('shutter', { pan: panFor(s.cx, s.z), vol: 0.85 });
        noise(s.cx, s.z + 0.4, s.level, 8.5, 'shutter');
        hud.toast(s.targetOpen ? 'Shutter rising. It is loud — guards may look this way.' : 'Shutter lowering.', '', 1900);
        break;
      }
      case 'zone': {
        const on = world.toggleZone(c.id);
        sfx('switch', { pan: panFor(player.x, player.z) });
        hud.toast(`${world.zones[c.id].label} lights ${on ? 'on' : 'off'}.`, '', 1700);
        noise(player.x, player.z, player.level, 2.4, 'switch');
        break;
      }
      case 'vending': useVending(c.ref); break;
      case 'loot': lootSpot(c.ref); break;
      case 'pickup': takePickup(c.ref); break;
      case 'drop': collectDrop(c.ref); break;
      case 'hide': enterHide(c.ref); break;
      case 'console': loopCctv(); break;
      case 'alarm': pullAlarm(); break;
      case 'elevCall': elevatorCall(); break;
      case 'elevEnter': elevatorEnter(); break;
      case 'elevGo': elevatorGo(); break;
      case 'van': win(); break;
      default: break;
    }
    promptCand = null;
    return true;
  }

  function useVending(v) {
    v.cool = 6;
    sfx('vending', { pan: panFor(v.x, v.z), vol: 0.9 });
    hud.toast('The machine rattles and drops a can.', '', 1600);
    schedule(1.1, () => {
      noise(v.front.x, v.front.z, v.level, 8.2, 'vending');
      sfx('impact', { pan: panFor(v.front.x, v.front.z), vol: 0.7 });
      const colors = ['#ff4d5e', '#ffd166', '#6ff2c1', '#57e6ff', '#ff8fc7'];
      const p = world.addPickup({ id: 'vend' + (++vendCount), type: 'can', x: v.front.x, y: v.level * B + 0.36, z: v.front.z, level: v.level, color: colors[vendCount % colors.length] });
      vendored.push(p);
    });
  }
  function takePickup(p) {
    if (p.taken) return;
    p.taken = true; p.group.visible = false; ammo++;
    sfx('pickup'); hud.setAmmo(ammo);
    hud.toast(p.type === 'ball' ? 'Rubber ball picked up. Press F to throw.' : 'Drink can picked up. Press F to throw.', '', 1700);
  }
  function lootSpot(s) {
    if (!s || s.looted) return;
    s.usesLeft -= 1;
    const done = s.usesLeft <= 0;
    cash += s.value; itemsLooted += s.count;
    if (s.ammo) { ammo += s.ammo; hud.setAmmo(ammo); }
    if (done) {
      s.looted = true;
      for (const h of s.hide) h.visible = false;
      for (const c of s.colliders) c.enabled = null;
    }
    if (s.effect === 'dvr') dvrTaken();
    sfx(s.sound, { pan: panFor(s.vx, s.vz), vol: 0.9 });
    spawnFx(s.vx, s.level * B + 1.2, s.vz, '#ffe2a0', 6, 1.6, { life: 0.55, power: 1.8 });
    noise(s.vx, s.vz, s.level, s.noiseR, 'loot');
    const extra = s.ammo ? ` +${s.ammo} throwables` : '';
    hud.toast(done ? `+$${s.value} · ${s.label.charAt(0).toUpperCase() + s.label.slice(1)} cleared.${extra}` : `+$${s.value}${extra}`, 'gold', done ? 2000 : 1400);
    if (done && s.zone && world.zones[s.zone]) {
      const zs = world.lootSpots.filter((q) => q.zone === s.zone);
      if (zs.length > 1 && zs.every((q) => q.looted)) {
        hud.toast(`${world.zones[s.zone].label} is picked clean.`, 'gold', 2600);
        sfx('success', { vol: 0.8 });
      }
    }
  }
  function dvrTaken() {
    for (const c of world.cams) { c.online = false; c.offlineT = 55; c.alert = false; c.detect = 0; c.alertTimer = 0; c.lkp = null; c.hitTimer = 1.2; }
    sfx('spark'); sfx('cameraDown');
    hud.flash('#6fe6ff', 0.12);
    hud.toast('CCTV recorder taken. Every camera is dark for 55 seconds.', 'gold', 2800);
  }
  function collectDrop(d) {
    if (d.collected) return;
    d.collected = true; d.group.visible = false; loot++;
    sfx('gem'); hud.flash('#ffd98a', 0.2);
    spawnFx(d.x, d.baseY, d.z, '#ffd27a', 16, 3.4, { life: 1.1, power: 2.4 });
    noise(d.x, d.z, d.level, 3.0, 'gem');
    if (loot >= 3) hud.toast('All three Star Drops secured. Get to the van in P2 Parking!', 'gold', 3400);
    else hud.toast(`${d.name} secured — ${3 - loot} to go.`, 'gold', 2400);
  }
  function enterHide(h) {
    if (gs.summary.anyChase) { hud.toast("Can't hide while a guard is chasing you!", 'warn', 1900); return; }
    player.hiddenPrev = { x: player.x, z: player.z, yaw: player.yaw, pitch: player.pitch };
    player.hidden = h; player.crouch = false; player.sprinting = false;
    player.x = h.x; player.z = h.z; player.riding = null;
    sfx('hide'); hud.veil(h); hud.flash('#000', 0.4);
    hud.toast(h.type === 'locker' ? 'Hidden in a locker. Guards cannot see you.' : 'Hidden in the service vent. Guards cannot see you.', '', 2000);
  }
  function leaveHide() {
    const h = player.hidden;
    if (!h) return;
    player.hidden = null;
    if (player.hiddenPrev) { player.x = player.hiddenPrev.x; player.z = player.hiddenPrev.z; player.yaw = player.hiddenPrev.yaw; player.pitch = player.hiddenPrev.pitch; }
    player.x = h.x; player.z = h.z;
    sfx('unhide'); hud.veil(null);
  }
  function loopCctv() {
    if (consoleCool > 0) return;
    let n = 0;
    for (const c of world.cams) { c.online = false; c.offlineT = 30; c.alert = false; c.detect = 0; c.alertTimer = 0; n++; }
    consoleCool = 25;
    sfx('spark'); sfx('cameraDown');
    if (world.consoleLedMats[0]) world.consoleLedMats[0].color.set('#ff5a5a');
    hud.flash('#6fe6ff', 0.12);
    hud.toast(`CCTV looped for 30 seconds. ${n} cameras offline.`, 'gold', 2800);
    noise(-24.5, 16.0, 1, 3.0, 'switch');
  }
  function pullAlarm() {
    const al = world.alarm;
    if (al.active || (al.cooldown || 0) > 0) return;
    al.active = true; al.cooldown = 14; alarmT = 12; alarmBellT = 0;
    noise(al.position.x, al.position.z, 0, 999, 'alarm');
    sfx('alarmBell'); sfx('glass', { vol: 0.35 });
    hud.flash('#ff5470', 0.16);
    hud.toast('Fire alarm pulled! Every guard on the ground floor is heading to the Northgate wall.', 'warn', 3600);
  }
  function elevatorCall() {
    if (elevator.state !== 'idle') return;
    sfx('click');
    if (elevator.floor === player.level) { elevator.state = 'opening'; sfx('elevatorDoor'); }
    else {
      elevator.dest = player.level; elevator.yFrom = elevator.y; elevator.rideT = elevator.rideDur; elevator.state = 'moving'; elevator.wasRider = false;
      sfx('elevatorMove', { dur: elevator.rideDur });
      hud.toast('Elevator called.', '', 1500);
    }
  }
  function elevatorEnter() {
    if (elevator.state !== 'open' || elevator.floor !== player.level) return;
    player.x = 23.5; player.z = 16.0; player.y = elevator.y; player.riding = null;
    sfx('stepMetal', { vol: 0.7 });
  }
  function elevatorGo() {
    if (!(elevator.state === 'open' && elevator.floor === player.level)) return;
    elevator.wasRider = true; player.riding = 'elevator'; player.x = 23.5; player.z = 16.0; player.bob = 0;
    elevator.state = 'closing'; elevator.openIdle = 0;
    sfx('elevatorDoor');
  }

  /* ---------------- elevator state machine ---------------- */
  function updateElevator(dt) {
    const e = elevator;
    if (e.rideT > 0) {
      e.rideT -= dt;
      const k = clamp(1 - e.rideT / e.rideDur, 0, 1), sm = k * k * (3 - 2 * k);
      e.y = lerp(e.yFrom, e.dest * B, sm);
      if (player.riding === 'elevator') { player.x = 23.5; player.z = 16.0; player.y = e.y; }
      if (e.rideT <= 0) {
        e.floor = e.dest; e.y = e.floor * B; e.state = 'opening'; e.openIdle = 0;
        sfx('elevatorDing');
        if (player.riding === 'elevator') { player.level = e.floor; player.y = e.y; }
      }
    } else if (e.state === 'opening') {
      e.doorT = Math.min(1, e.doorT + dt / 1.05);
      if (e.doorT >= 1) { e.state = 'open'; e.openIdle = 0; }
    } else if (e.state === 'open') {
      const near = player.level === e.floor && ((player.x > 20.9 && player.x < 22.4 && Math.abs(player.z - 16.0) < 1.15) || insideCabin(player));
      if (near) e.openIdle = 0; else e.openIdle += dt;
      if (player.riding === 'elevator' && player.level === e.floor && !insideCabin(player) && e.openIdle > 0.2) player.riding = null;
      if (e.openIdle > 4.6) { e.state = 'closing'; e.wasRider = false; sfx('elevatorDoor'); }
    } else if (e.state === 'closing') {
      e.doorT = Math.max(0, e.doorT - dt / 1.05);
      const rIn = player.riding === 'elevator' && player.level === e.floor && insideCabin(player);
      if (e.wasRider && !rIn && e.doorT < 0.9) { e.state = 'opening'; e.wasRider = false; sfx('elevatorDoor'); }
      else if (e.doorT <= 0) {
        e.doorT = 0;
        if (e.wasRider && player.riding === 'elevator') {
          e.dest = 1 - e.floor; e.yFrom = e.y; e.rideT = e.rideDur; e.state = 'moving';
          sfx('elevatorMove', { dur: e.rideDur });
        } else { e.state = 'idle'; e.wasRider = false; }
      }
    }
    world.syncElevator(e);
  }

  /* ---------------- escalator ride ---------------- */
  function updateEscalator(dt) {
    if (!esc) {
      if (player.hidden || player.riding === 'elevator' || elevator.rideT > 0) return;
      if (player.level === 0 && Math.abs(player.x + 18) < 0.86 && player.z > 5.95 && player.z < 7.35) {
        const e = world.escalators[0];
        esc = { e, p: clamp((player.z - e.zBase) / (e.zTop - e.zBase), 0, 0.5), mode: 'up', acc: 0 };
        player.riding = 'escalator'; sfx('escalatorHum', { dur: e.dur, vol: 0.9 });
      } else if (player.level === 1 && Math.abs(player.x - 18) < 0.86 && player.z > 13.78 && player.z < 14.32) {
        const e = world.escalators[1];
        esc = { e, p: 1, mode: 'down', acc: 0 };
        player.riding = 'escalator'; sfx('escalatorHum', { dur: e.dur * 0.95, vol: 0.9 });
      }
      return;
    }
    const e = esc.e;
    esc.p += (esc.mode === 'up' ? 1 : -1) * (dt / e.dur);
    player.x = lerp(player.x, e.x, Math.min(1, dt * 14));
    player.z = e.zBase + clamp(esc.p, 0, 1) * (e.zTop - e.zBase);
    player.y = clamp(esc.p, 0, 1) * B;
    player.level = esc.mode === 'up' ? (esc.p > 0.5 ? 1 : 0) : (esc.p > 0.5 ? 1 : 0);
    esc.acc += dt;
    if (esc.acc > 0.33) { esc.acc = 0; sfx('stepMetal', { vol: 0.5 }); }
    if (esc.mode === 'up' && esc.p >= 1) {
      player.level = 1; player.x = e.x; player.z = e.topEndZ; player.y = B; player.riding = null; esc = null;
    } else if (esc.mode === 'down' && esc.p <= 0) {
      player.level = 0; player.x = e.x; player.z = e.baseEndZ; player.y = 0; player.riding = null; esc = null;
    }
  }

  /* ---------------- projectiles ---------------- */
  const projGeo = new THREE.SphereGeometry(0.065, 10, 8);
  const projMats = [new THREE.MeshStandardMaterial({ color: '#ff5a6e', roughness: 0.35, metalness: 0.6, envMap, envMapIntensity: 0.9, emissive: '#ff4055', emissiveIntensity: 0.35 }), new THREE.MeshStandardMaterial({ color: '#ffd23f', roughness: 0.45, metalness: 0.05, envMap, envMapIntensity: 0.5, emissive: '#ffb300', emissiveIntensity: 0.22 })];

  function throwItem() {
    if (state !== 'playing' || player.hidden || esc || elevator.rideT > 0 || ammo <= 0) return false;
    ammo--; hud.setAmmo(ammo);
    const [fx, fy, fz] = forward3D();
    const rx = Math.cos(player.yaw), rz = -Math.sin(player.yaw);
    const ex = player.x + rx * 0.16, ey = player.y + player.eyeY, ez = player.z + rz * 0.16;
    const x = ex + fx * 0.45, y = ey + fy * 0.45 - 0.08, z = ez + fz * 0.45;
    const mesh = new THREE.Mesh(projGeo, projMats[ammo % 2]);
    mesh.position.set(x, y, z); mesh.scale.set(1, 1.25, 1);
    scene.add(mesh);
    projectiles.push({ mesh, x, y, z, vx: fx * 13.2 + rx * 0.5, vy: fy * 13.2 + 1.5, vz: fz * 13.2 + rz * 0.5, level: player.level, life: 6, bounces: 0, noiseCool: 0, restT: 0, hit: false });
    sfx('throw', { vol: 0.9 });
    return true;
  }
  function overDeck(x, z, level) {
    if (level === 0) return true;
    if (x >= -26 && x <= 26 && z >= 11.62 && z <= 18.0) return true;
    if (x >= -9.62 && x <= 9.62 && z > 18.0 && z <= 27.44) return true;
    return false;
  }
  function hitSolid(x, y, z, level) {
    if (!overDeck(x, z, level)) return null;
    for (const c of world.colliders) {
      if (c.level !== level) continue;
      if (c.enabled && !c.enabled()) continue;
      if (x > c.x1 - 0.03 && x < c.x2 + 0.03 && z > c.z1 - 0.03 && z < c.z2 + 0.03 && y > c.y0 && y < c.y1) return c;
    }
    return null;
  }
  function updateProjectiles(dt) {
    for (let i = projectiles.length - 1; i >= 0; i--) {
      const p = projectiles[i];
      p.life -= dt; p.noiseCool = Math.max(0, p.noiseCool - dt);
      if (p.life <= 0) { scene.remove(p.mesh); projectiles.splice(i, 1); continue; }
      let dead = false;
      for (let sub = 0; sub < 2 && !dead; sub++) {
        const h = dt / 2;
        p.vy -= 15.5 * h;
        let nx = p.x + p.vx * h, nz = p.z + p.vz * h;
        let ny = p.y + p.vy * h;
        if (p.level === 1 && p.y > B - 0.02 && ny < B - 0.02 && !overDeck(nx, nz, 1)) p.level = 0;
        if (p.level === 1 && p.y >= B && !overDeck(p.x, p.z, 1)) p.level = 0;
        const base = p.level * B;
        // horizontal collision, axis separated
        if (hitSolid(nx, p.y, p.z, p.level)) { nx = p.x; p.vx *= -0.38; p.vz *= 0.86; p.bounces++; }
        if (hitSolid(nx, p.y, nz, p.level)) { nz = p.z; p.vz *= -0.38; p.vx *= 0.86; p.bounces++; }
        // floor / underside
        if (overDeck(nx, nz, p.level) && ny < base + 0.085) {
          ny = base + 0.085;
          p.bounces++;
          if (p.noiseCool <= 0) {
            sfx(p.bounces === 1 ? 'clang' : 'impact', { pan: panFor(nx, nz), vol: p.bounces === 1 ? 0.85 : 0.6 });
            noise(nx, nz, p.level, p.bounces === 1 ? 9.5 : 6.5, 'impact');
            p.noiseCool = 0.22;
            spawnFx(nx, ny, nz, '#ffe2b0', 4, 1.8, { life: 0.35 });
          }
          p.vy = Math.abs(p.vy) > 1.0 ? -p.vy * 0.42 : 0; p.vx *= 0.72; p.vz *= 0.72;
          if (p.vx * p.vx + p.vz * p.vz < 0.05 && Math.abs(p.vy) < 0.3) p.restT += h;
        }
        if (p.level === 1 && ny > B + 3.55 && overDeck(nx, nz, 1)) { ny = B + 3.55; p.vy = -Math.abs(p.vy) * 0.4; }
        // ceiling of ground floor outside the deck footprint: none reachable except edges
        p.x = nx; p.y = ny; p.z = nz;
        // guard hit
        const g = gs.tryStun(p.x, p.y, p.z, p.level);
        if (g) {
          sfx('stun', { pan: panFor(g.x, g.z) }); sfx('impact', { pan: panFor(g.x, g.z), vol: 0.7 });
          spawnFx(g.x, g.y + 1.3, g.z, '#ffe9b8', 10, 2.6, { life: 0.6 });
          noise(g.x, g.z, g.level, 7.5, 'impact');
          hud.toast(`${g.name} is dazed. Move!`, 'warn', 1900);
          dead = true; break;
        }
        // camera hit
        for (const c of world.cams) {
          if (!c.online || c.level !== p.level) continue;
          if (Math.hypot(p.x - c.x, p.y - c.y, p.z - c.z) < 0.58) {
            c.online = false; c.offlineT = 14; c.alert = false; c.detect = 0; c.alertTimer = 0; c.hitTimer = 1;
            sfx('cameraDown', { pan: panFor(c.x, c.z) }); sfx('spark', { pan: panFor(c.x, c.z) });
            spawnFx(c.x, c.y - 0.1, c.z + 0.3, '#9fe8ff', 9, 2.4, { life: 0.5 });
            noise(c.x, c.z, c.level, 7, 'impact');
            hud.toast('Camera knocked out for 14 seconds.', 'gold', 2000);
            dead = true; break;
          }
        }
        if (dead) break;
        // breakables
        for (const b of world.breakables) {
          if (b.broken || b.level !== p.level) continue;
          if (Math.hypot(p.x - b.x, p.z - b.z) < b.radius && p.y > b.y0 - 0.22 && p.y < b.y1 + 0.22) { breakGlass(b); dead = true; break; }
        }
        if (p.restT > 0.35) dead = true;
      }
      if (dead) { scene.remove(p.mesh); projectiles.splice(i, 1); continue; }
      p.mesh.position.set(p.x, p.y, p.z);
      p.mesh.rotation.x += dt * 14; p.mesh.rotation.z += dt * 9;
    }
  }
  function breakGlass(b) {
    if (b.broken) return;
    b.broken = true; b.group.visible = false;
    sfx('glass', { pan: panFor(b.x, b.z) });
    spawnFx(b.x, (b.y0 + b.y1) / 2, b.z, b.shardColor || '#bfe8ff', 22, 3.6, { shard: true, life: 1.3, power: 1.7 });
    noise(b.x, b.z, b.level, 15, 'glass');
    hud.flash(b.shardColor || '#bfe8ff', 0.12);
    hud.toast(`${b.kind === 'bottles' ? 'Bottle crate' : 'Glass case'} shattered. That was loud!`, 'warn', 2200);
  }

  /* ---------------- title attract camera ---------------- */
  function attract(dt) {
    const t = simT;
    camera.position.set(Math.sin(t * 0.07) * 5.6, 2.15 + Math.sin(t * 0.11) * 0.3, 7.4 + Math.cos(t * 0.05) * 1.1);
    camera.lookAt(Math.sin(t * 0.055) * 3.0, 2.9 + Math.sin(t * 0.09) * 0.35, -10.4);
    camera.rotation.z = Math.sin(t * 0.06) * 0.012;
    const dummy = { x: 999, z: 999, level: 9, hidden: true, crouch: false };
    world.update(dt, t, dummy);
    gs.update(dt, t, dummy, { frozen: true });
  }

  /* ---------------- main simulation step ---------------- */
  let camMaxDetect = 0, camAnyAlert = false;

  function updateSim(dt) {
    simT += dt; runTime += dt;
    // timeline
    for (let i = timeline.length - 1; i >= 0; i--) { if (timeline[i].t <= runTime) { const fn = timeline[i].fn; timeline.splice(i, 1); fn(); } }

    // elevators + escalators state
    updateElevator(dt);

    // ---- input vector ----
    const locked = !!player.hidden || !!esc || (player.riding === 'elevator' && elevator.state !== 'open');
    let f = 0, s = 0;
    if (!locked) {
      if (keys.has('KeyW') || keys.has('ArrowUp')) f += 1;
      if (keys.has('KeyS') || keys.has('ArrowDown')) f -= 1;
      if (keys.has('KeyD') || keys.has('ArrowRight')) s += 1;
      if (keys.has('KeyA') || keys.has('ArrowLeft')) s -= 1;
      f += -joy.y; s += joy.x;
      const mag = Math.hypot(f, s);
      if (mag > 1) { f /= mag; s /= mag; }
      const wantSprint = (keys.has('ShiftLeft') || keys.has('ShiftRight') || mRun) && f > 0.25 && !player.crouch;
      player.sprinting = wantSprint;
      const speed = player.crouch ? 1.42 : wantSprint ? 4.35 : 2.62;
      const [fx, fz] = forward2D();
      const rx = Math.cos(player.yaw), rz = -Math.sin(player.yaw);
      const vx = fx * f * speed + rx * s * speed, vz = fz * f * speed + rz * s * speed;
      const dist = Math.hypot(vx, vz) * dt;
      if (dist > 0.0001) {
        const [nx, nz] = resolvePlayer(player.x + vx * dt, player.z + vz * dt);
        const moved = Math.hypot(nx - player.x, nz - player.z);
        player.x = nx; player.z = nz; player.moving = moved > 0.001;
        // head bob + footsteps
        player.bobPhase += moved * (wantSprint ? 4.6 : 5.6);
        player.bob = lerp(player.bob, Math.sin(player.bobPhase * 2) * (wantSprint ? 0.05 : player.crouch ? 0.012 : 0.028) * (player.moving ? 1 : 0), Math.min(1, dt * 12));
        player.strideAcc += moved;
        const stride = wantSprint ? 2.2 : player.crouch ? 1.5 : 1.85;
        if (player.strideAcc > stride) {
          player.strideAcc = 0;
          sfx('step', { vol: 0.9, vol2: wantSprint ? 0.095 : player.crouch ? 0.035 : 0.06 });
          noise(player.x, player.z, player.level, wantSprint ? 6.4 : player.crouch ? 1.3 : 3.1, 'step');
        }
      } else {
        player.moving = false;
        player.bob = lerp(player.bob, 0, Math.min(1, dt * 10));
      }
    } else { player.sprinting = false; player.moving = false; player.bob = lerp(player.bob, 0, Math.min(1, dt * 10)); }

    // ---- escalator ----
    updateEscalator(dt);
    if (esc) { player.sprinting = false; player.moving = false; }

    // ---- eye height + camera ----
    const eyeTarget = player.crouch && !esc ? EYE_CROUCH : EYE;
    player.eyeY = lerp(player.eyeY, eyeTarget, Math.min(1, dt * 9));
    if (player.hidden) {
      const h = player.hidden, base = h.level * B;
      camera.position.set(h.camX + Math.sin(simT * 0.7 + h.x) * 0.012, base + h.camY + Math.sin(simT * 1.1) * 0.008, h.camZ + Math.cos(simT * 0.6) * 0.012);
      camera.rotation.set(h.camYaw === Math.PI ? 0.02 : 0.02, h.camYaw + Math.sin(simT * 0.55) * 0.05, 0);
      player.y = base;
    } else {
      if (player.riding !== 'elevator' && !esc) player.y = player.level * B;
      camera.position.set(player.x, player.y + player.eyeY + (player.riding === 'elevator' ? 0 : player.bob), player.z);
      camera.rotation.set(player.pitch, player.yaw, 0);
    }

    // ---- world + guards + cameras ----
    world.update(dt, simT, player);
    gs.update(dt, simT, player, {
      frozen: false, sprinting: player.sprinting, sfx, radio, onCaught: (g) => caught(g),
      onChase: () => { if (wantedBumpCool <= 0) { raiseWanted(Math.max(2, wanted + 1)); wantedBumpCool = 4; } calmT = 0; },
    });
    world.updateFeeds(dt, player);

    camMaxDetect = 0; camAnyAlert = false;
    for (const c of world.cams) {
      if (!c.online) {
        c.offlineT = (c.offlineT || 0) - dt;
        if (c.offlineT <= 0) { c.online = true; c.alert = false; c.detect = 0; c.offlineT = 0; }
        continue;
      }
      if (c.alertTimer > 0) { c.alertTimer -= dt; if (c.alertTimer <= 0) c.alert = false; }
      let sees = false;
      if (!player.hidden && player.level === c.level) {
        const dx = player.x - c.x, dz = player.z - c.z, d = Math.hypot(dx, dz);
        if (d < c.range && (d < 1.3 || (dx * Math.sin(c.yaw) + dz * Math.cos(c.yaw)) / (d || 1) > Math.cos(c.half + 0.05))) {
          const eyeY = c.y, chest = c.level * B + (player.crouch ? 0.62 : 1.05);
          let clear = true;
          for (let k = 1; k < 9 && clear; k++) {
            const t = k / 9, x = c.x + dx * t, z = c.z + dz * t, y = eyeY + (chest - eyeY) * t;
            for (const col of world.colliders) {
              if (col.level !== c.level || !col.sight) continue;
              if (col.enabled && !col.enabled()) continue;
              if (x > col.x1 && x < col.x2 && z > col.z1 && z < col.z2 && y > col.y0 + 0.03 && y < col.y1 - 0.03) { clear = false; break; }
            }
          }
          sees = clear;
        }
      }
      if (sees) {
        const rate = 0.72 + (player.crouch ? -0.12 : 0.1) + (player.sprinting ? 0.2 : 0);
        c.detect = Math.min(1, c.detect + Math.max(0.25, rate) * dt);
        if (c.detect > camMaxDetect) camMaxDetect = c.detect;
        if (c.alert) {
          // The camera keeps its eye on you and radios the new spot to the responding guards.
          if (!c.lkp) c.lkp = { x: player.x, z: player.z };
          c.lkp.x = player.x; c.lkp.z = player.z;
          c.reportT -= dt;
          if (c.reportT <= 0) {
            c.reportT = 2.4;
            const extra = gs.dispatchUpdate(c.lkp.x, c.lkp.z, c.level, { delay: 0.5 });
            if (extra.length) radio(`Camera ${c.index + 1} still has eyes on the suspect in ${zoneNameAt(c.lkp.x, c.lkp.z, c.level)}. ${extra.map((g) => g.name).join(' and ')} — move in.`);
          }
        }
        if (c.detect >= 0.8 && !c.alert) {
          // GTA-style dispatch: the camera reports where it sees you. Guards go THERE, not to your live position.
          c.alert = true; c.alertTimer = 5.5; camAnyAlert = true; c.hitTimer = 0;
          c.lkp = { x: player.x, z: player.z };
          c.reportT = 2.4;
          const zname = zoneNameAt(c.lkp.x, c.lkp.z, c.level);
          sfx('cameraAlert', { pan: panFor(c.x, c.z) });
          raiseWanted(Math.min(5, wanted + 1));
          const sent = gs.dispatch(c.lkp.x, c.lkp.z, c.level, { count: wanted >= 2 ? 2 : 1, delay: 0.85 });
          radio(`Camera ${c.index + 1} has movement in ${zname}.${sent.length ? ' ' + sent.map((g) => g.name).join(' and ') + ', check it out.' : ' No unit is free.'}`);
        }
      } else {
        c.detect = Math.max(0, c.detect - dt * 0.45);
        if (c.alert) c.reportT = Math.min(c.reportT, 0.9);
      }
      if (c.alert) camAnyAlert = true;
      if (c.detect > camMaxDetect) camMaxDetect = c.detect;
    }

    // wanted level (stars): active heat keeps it up; quiet time fades it one star at a time
    wantedBumpCool = Math.max(0, wantedBumpCool - dt);
    wantedPulse = Math.max(0, wantedPulse - dt * 2.2);
    if (wanted > 0) {
      const heat = camAnyAlert || gs.list.some((g) => g.state === 'chase' || g.state === 'suspicious' || g.state === 'respond' || g.state === 'search');
      if (heat) calmT = 0;
      else {
        calmT += dt;
        if (calmT > 8.5) {
          calmT = 0; wanted = Math.max(0, wanted - 1); wantedPulse = 1;
          if (wanted === 0) radio('Suspect lost. All units, resume patrols.');
        }
      }
    } else calmT = 0;

    // console + alarm timers
    if (consoleCool > 0) {
      consoleCool -= dt;
      if (consoleCool <= 0) {
        consoleCool = 0;
        if (world.consoleLedMats[0]) world.consoleLedMats[0].color.set('#5cffb0');
        hud.toast('Security console back online.', '', 1800);
      }
    }
    const al = world.alarm;
    if (al.active) {
      alarmT -= dt; alarmBellT -= dt;
      if (alarmBellT <= 0) { alarmBellT = 1.35; sfx('alarmBell', { vol: 0.55 }); noise(al.position.x, al.position.z, 0, 999, 'alarm'); }
      if (alarmT <= 0) { al.active = false; hud.toast('The fire alarm stops. The guards are still nervous.', '', 2400); }
    }
    if (al.cooldown > 0) al.cooldown = Math.max(0, al.cooldown - dt);
    for (const v of world.vending) if (v.cool > 0) v.cool = Math.max(0, v.cool - dt);

    updateProjectiles(dt);
    updateFx(dt);

    // ---- zone banner ----
    const zid = world.zoneAt(player.x, player.z, player.level);
    if (zid && zid !== curZone) {
      curZone = zid;
      if (player.level === 1 && zid === 'atrium') hud.banner('SKY DECK · LEVEL 1', 'Sky Deck');
      else hud.zoneBanner(zid);
    }

    // ---- HUD ----
    const sum = gs.summary;
    const maxDetect = Math.max(sum.maxDetect, camMaxDetect, camAnyAlert ? 0.5 : 0);
    const hot = maxDetect > 0.68 || sum.anyChase;
    if (sum.anyChase) hud.setAlert('spotted', 'SPOTTED');
    else if (player.hidden) hud.setAlert('hidden', 'HIDDEN');
    else if (sum.anySuspicious || camAnyAlert) hud.setAlert('suspicious', 'SUSPICIOUS');
    else if (wanted > 0) hud.setAlert('wanted', 'WANTED');
    else hud.setAlert('undetected', 'UNDETECTED');
    hud.setRing(player.hidden ? 0 : maxDetect, hot);

    const target = objectiveTarget();
    const distM = Math.abs(target.x - player.x) + Math.abs(target.z - player.z);
    const realDist = Math.hypot(target.x - player.x, target.z - player.z);
    const distTxt = target.level === player.level ? `${Math.round(realDist * 1.08)} m` : `${Math.round(realDist * 1.08)} m · ${target.level === 1 ? 'SKY DECK' : 'GROUND FLOOR'}`;
    hud.setObjective(loot >= 3 ? 'Reach the getaway van in P2 Parking — or keep looting' : `Steal the ${target.name} at ${target.shop}`, loot, distTxt);
    hud.setTimer(runTime); hud.setAmmo(ammo);
    cashShown = Math.abs(cash - cashShown) < 0.8 ? cash : lerp(cashShown, cash, Math.min(1, dt * 9));
    hud.setCash(cashShown, itemsLooted, totalItems);
    hud.setWanted(wanted, wantedPulse > 0.05);

    // beacon
    const by = target.level * B + target.y;
    const pulse = 1 + Math.sin(simT * 3.2) * 0.12;
    beacon.position.set(target.x, 0, target.z);
    beaconBeam.position.set(0, by + 2.5, 0); beaconBeam.scale.set(0.85 * pulse, 4.8, 1);
    beaconCore.position.set(0, by + 0.5 + Math.sin(simT * 2.2) * 0.08, 0); beaconCore.scale.set(1.5 * pulse, 1.5 * pulse, 1);
    const bc = target.what === 'van' ? 0x6ff2c1 : 0xffcf6b;
    beaconBeam.material.color.setHex(bc); beaconCore.material.color.setHex(bc);
    beaconBeam.material.opacity = 0.3 + Math.sin(simT * 3.2) * 0.07;

    // prompt
    promptCand = findInteractable();
    if (promptCand) hud.setPrompt(true, hudKey(), promptCand.label);
    else hud.setPrompt(false, '', '');

    // minimap (about 20 fps)
    mapAcc += dt;
    if (mapAcc > 0.05) { mapAcc = 0; hud.drawMinimap(player, gs.list, world.cams, world.drops, target); }

    // audio mood
    const tension = sum.anyChase ? 1 : (sum.anySuspicious || camAnyAlert) ? 0.62 : clamp(maxDetect * 0.7, 0, 0.5);
    try { audio.setTension(tension); audio.update(simT); } catch { /* noop */ }
    if (gradePass) { gradePass.uniforms.uTime.value = simT; gradePass.uniforms.uTension.value = sum.anyChase ? 0.55 : sum.anySuspicious ? 0.22 : 0; }
  }

  /* ---------------- run control ---------------- */
  function resetRun() {
    world.resetDynamic();
    gs.reset();
    // remove vended cans and projectiles
    for (const p of vendored) { const i = world.pickups.indexOf(p); if (i >= 0) world.pickups.splice(i, 1); scene.remove(p.group); }
    vendored.length = 0;
    for (const p of projectiles) scene.remove(p.mesh);
    projectiles.length = 0;
    for (const p of fx) { scene.remove(p.m); p.mat.dispose(); }
    fx.length = 0;
    timeline.length = 0;
    for (const c of world.cams) { c.offlineT = 0; c.alertTimer = 0; c.detect = 0; c.alert = false; c.online = true; c.hitTimer = 0; c.lkp = null; c.reportT = 0; }
    for (const v of world.vending) v.cool = 0;
    const al = world.alarm; al.active = false; al.cooldown = 0; alarmT = 0; alarmBellT = 0;
    consoleCool = 0; if (world.consoleLedMats[0]) world.consoleLedMats[0].color.set('#5cffb0');
    Object.assign(elevator, { floor: 0, state: 'idle', doorT: 0, y: 0, grace: 0, insideTime: 0, openIdle: 0, dest: 0, rideT: 0, rider: false, wasRider: false });
    world.syncElevator(elevator);
    Object.assign(player, { x: 0.4, z: 4.4, y: 0, level: 0, yaw: 0, pitch: -0.02, crouch: false, sprinting: false, eyeY: EYE, bob: 0, bobPhase: 0, strideAcc: 0, hidden: null, riding: null, hiddenPrev: null, moving: false });
    esc = null; runTime = 0; loot = 0; ammo = 0; curZone = null; promptCand = null;
    cash = 0; itemsLooted = 0; cashShown = 0; wanted = 0; wantedPulse = 0; wantedBumpCool = 0; calmT = 0;
    keys.clear(); joy.x = joy.y = 0; joy.id = null; mRun = false; dragLook = null;
    hud.veil(null); hud.setPrompt(false, '', ''); hud.setAmmo(0); hud.setRing(0, false);
    hud.setCash(0, 0, totalItems); hud.setWanted(0, false);
  }

  function startRun() {
    resetRun();
    state = 'playing';
    hud.setState('playing'); hud.openOverlay('result', false); hud.closePause();
    wantLock = true; requestLock();
    try { audio.init().then(() => audio.play('click')); } catch { /* noop */ }
    // small hint after the first seconds
    schedule(0.9, () => { if (state === 'playing') hud.toast(touchMode ? 'Left stick to move, drag to look. Tap USE to steal and interact.' : 'WASD to move, mouse to look, E to steal and interact. Stay out of the light.', '', 3200); });
    schedule(11, () => { if (state === 'playing' && wanted === 0) hud.toast('Cameras radio guards to your last seen spot. Break line of sight and let them search the wrong place.', '', 4200); });
  }
  function pauseGame() {
    if (state !== 'playing') return;
    state = 'paused'; keys.clear(); joy.x = joy.y = 0; mRun = false; dragLook = null; player.sprinting = false;
    wantLock = false; if (document.pointerLockElement === canvas) { try { document.exitPointerLock(); } catch { /* noop */ } }
    hud.openPause(bestStr() || '—');
  }
  function resumeGame() {
    if (state !== 'paused') return;
    state = 'playing'; wantLock = true; requestLock();
    hud.openOverlay('pause', false); hud.setState('playing');
    sfx('click');
  }
  function backToTitle() {
    state = 'title'; wantLock = false;
    if (document.pointerLockElement === canvas) { try { document.exitPointerLock(); } catch { /* noop */ } }
    resetRun();
    hud.openOverlay('pause', false); hud.openOverlay('result', false); hud.openTitle();
    hud.setBest(bestStr(), 'title');
  }
  function win() {
    if (state !== 'playing') return;
    state = 'result'; wantLock = false; keys.clear(); joy.x = joy.y = 0; mRun = false;
    if (player.hidden) { player.hidden = null; hud.veil(null); }
    if (document.pointerLockElement === canvas) { try { document.exitPointerLock(); } catch { /* noop */ } }
    let newBest = false;
    if (!best || runTime < best) { best = runTime; newBest = true; try { localStorage.setItem(BEST_KEY, String(best)); } catch { /* noop */ } }
    sfx('win'); hud.flash('#fff2d0', 0.4);
    hud.setBest(bestStr(), 'title'); hud.setBest(bestStr(), 'pause');
    hud.showResult({ won: true, time: runTime, drops: loot, best: newBest, cash, items: itemsLooted, totalItems });
  }
  function caught(g) {
    if (state !== 'playing') return;
    state = 'result'; wantLock = false; keys.clear(); joy.x = joy.y = 0; mRun = false; if (esc) { player.riding = null; esc = null; }
    if (document.pointerLockElement === canvas) { try { document.exitPointerLock(); } catch { /* noop */ } }
    sfx('caught'); hud.flash('#ff3b52', 0.35);
    hud.setPrompt(false, '', '');
    const haulTxt = cash > 0 ? ` You were carrying $${cash.toLocaleString('en-US')} of mall goods.` : '';
    hud.showResult({ won: false, time: runTime, drops: loot, caughtBy: g ? g.name : null, cash, items: itemsLooted, totalItems, reason: g ? `${g.name} the night guard caught up with you in ${g.zoneName || 'the mall'}.${haulTxt} Next time break line of sight, use the dark or a locker.` : null });
  }

  /* ---------------- pointer lock + input ---------------- */
  function requestLock() {
    if (touchMode || state !== 'playing') return;
    if (new URLSearchParams(location.search).has('nolock')) return;
    if (document.pointerLockElement === canvas) return;
    if (!canvas.requestPointerLock) return;
    try { const p = canvas.requestPointerLock(); if (p && p.catch) p.catch(() => {}); } catch { /* noop */ }
  }
  document.addEventListener('pointerlockchange', () => {
    pointerLocked = document.pointerLockElement === canvas;
    if (!pointerLocked && state === 'playing' && !touchMode && wantLock) pauseGame();
  });
  document.addEventListener('pointerlockerror', () => { pointerLocked = false; });
  window.addEventListener('blur', () => { keys.clear(); joy.x = joy.y = 0; mRun = false; if (state === 'playing') pauseGame(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden && state === 'playing') pauseGame(); });

  function lookBy(dx, dy, sens) {
    player.yaw -= dx * sens;
    player.pitch = clamp(player.pitch - dy * sens, -1.32, 1.32);
  }
  window.addEventListener('pointermove', (e) => {
    if (state !== 'playing' || player.hidden) return;
    if (pointerLocked) { lookBy(e.movementX || 0, e.movementY || 0, 0.0021); return; }
    if (dragLook && e.pointerId === dragLook.id) {
      const dx = e.clientX - dragLook.x, dy = e.clientY - dragLook.y;
      dragLook.x = e.clientX; dragLook.y = e.clientY;
      lookBy(dx, dy, e.pointerType === 'touch' ? 0.0046 : 0.003);
      if (dragLook.touch) dragLook.moved += Math.abs(dx) + Math.abs(dy);
    }
  });
  canvas.addEventListener('pointerdown', (e) => {
    if (state !== 'playing' || player.hidden) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (e.pointerType === 'mouse' && !touchMode) { requestLock(); }
    dragLook = { id: e.pointerId, x: e.clientX, y: e.clientY, touch: e.pointerType === 'touch', moved: 0 };
    try { canvas.setPointerCapture(e.pointerId); } catch { /* noop */ }
  });
  const endDrag = (e) => { if (dragLook && e.pointerId === dragLook.id) dragLook = null; };
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());

  window.addEventListener('keydown', (e) => {
    if (e.code === 'Tab') return;
    // overlays first
    if (howtoOpen) { if (e.code === 'Escape') { e.preventDefault(); closeHowto(); } return; }
    if (state === 'title') {
      if ((e.code === 'Enter' || e.code === 'Space') && document.activeElement && document.activeElement.tagName !== 'BUTTON' && document.activeElement.tagName !== 'A') { e.preventDefault(); startRun(); }
      return;
    }
    if (state === 'result') { if (e.code === 'Enter' && !e.repeat) { e.preventDefault(); startRun(); } return; }
    if (e.code === 'Escape') { e.preventDefault(); if (state === 'playing') pauseGame(); else if (state === 'paused') resumeGame(); return; }
    if (e.code === 'KeyM') { toggleMute(); return; }
    if (state === 'paused') return;
    if (e.code === 'KeyE' || e.code === 'Enter') { if (!e.repeat) { e.preventDefault(); interact(); } return; }
    if (e.code === 'KeyF') { if (!e.repeat) { e.preventDefault(); throwItem(); } return; }
    if (e.code === 'KeyC') { if (!e.repeat && !esc) { player.crouch = !player.crouch; sfx('click', { vol: 0.5 }); } return; }
    if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ShiftLeft', 'ShiftRight', 'Space'].includes(e.code)) { keys.add(e.code); e.preventDefault(); }
  });
  window.addEventListener('keyup', (e) => { keys.delete(e.code); });

  /* ---------------- touch controls ---------------- */
  const joyEl = document.getElementById('joystick'), knobEl = document.getElementById('joy-knob');
  if (joyEl) {
    const JOY_R = 44;
    const setJoy = (e) => {
      const r = joyEl.getBoundingClientRect();
      let dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
      const d = Math.hypot(dx, dy);
      if (d > JOY_R) { dx = (dx / d) * JOY_R; dy = (dy / d) * JOY_R; }
      joy.x = dx / JOY_R; joy.y = dy / JOY_R;
      if (knobEl) knobEl.style.transform = `translate(${dx}px, ${dy}px)`;
    };
    const resetJoy = () => { joy.x = 0; joy.y = 0; joy.id = null; if (knobEl) knobEl.style.transform = 'translate(0px, 0px)'; };
    joyEl.addEventListener('pointerdown', (e) => { e.preventDefault(); joy.id = e.pointerId; try { joyEl.setPointerCapture(e.pointerId); } catch { /* noop */ } setJoy(e); });
    joyEl.addEventListener('pointermove', (e) => { if (joy.id === e.pointerId) setJoy(e); });
    joyEl.addEventListener('pointerup', (e) => { if (joy.id === e.pointerId) resetJoy(); });
    joyEl.addEventListener('pointercancel', resetJoy);
  }
  const bindHold = (id, on, off) => {
    const el = document.getElementById(id); if (!el) return;
    el.addEventListener('pointerdown', (e) => { e.preventDefault(); el.classList.add('active'); try { el.setPointerCapture(e.pointerId); } catch { /* noop */ } on(); });
    const up = (e) => { el.classList.remove('active'); if (off) off(); };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); el.addEventListener('lostpointercapture', up);
  };
  const bindTap = (id, fn) => {
    const el = document.getElementById(id); if (!el) return;
    el.addEventListener('pointerdown', (e) => { e.preventDefault(); el.classList.add('active'); fn(); });
    const up = () => el.classList.remove('active');
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  };
  bindHold('m-run', () => { mRun = true; }, () => { mRun = false; });
  bindTap('m-crouch', () => { if (state === 'playing' && !esc) { player.crouch = !player.crouch; sfx('click', { vol: 0.5 }); } });
  bindTap('m-throw', () => { throwItem(); });
  if (touchMode) { const mu = document.getElementById('m-use'); if (mu) mu.querySelector('small').textContent = 'interact'; }
  window.addEventListener('touchstart', () => {
    if (touchMode) return;
    touchMode = true; document.body.classList.add('touch-mode');
    if (state === 'playing' && document.pointerLockElement === canvas) { try { document.exitPointerLock(); } catch { /* noop */ } }
  }, { once: true, passive: true });

  /* ---------------- buttons / overlays ---------------- */
  function toggleMute() {
    const m = !audio.muted; audio.setMuted(m);
    for (const id of ['btn-mute', 'btn-mute-pause']) {
      const b = document.getElementById(id); if (!b) continue;
      if (id === 'btn-mute') { b.classList.toggle('muted', m); b.textContent = m ? '×' : '♪'; b.setAttribute('aria-label', m ? 'Unmute sound' : 'Mute sound'); }
      else b.textContent = `Sound: ${m ? 'off' : 'on'}`;
    }
  }
  function openHowto(from) {
    howtoFrom = from; howtoOpen = true; hud.openOverlay('howto', true);
    if (state === 'playing') pauseGame();
    sfx('click');
  }
  function closeHowto() {
    howtoOpen = false; hud.openOverlay('howto', false); sfx('click');
    if (howtoFrom === 'title' && state === 'title') { /* title stays */ }
  }
  const on = (id, ev, fn) => { const el = document.getElementById(id); if (el) el.addEventListener(ev, fn); };
  on('btn-start', 'click', () => startRun());
  on('btn-howto-title', 'click', () => openHowto('title'));
  on('btn-howto-close', 'click', closeHowto);
  on('btn-howto-done', 'click', closeHowto);
  on('howto', 'click', (e) => { if (e.target && e.target.id === 'howto') closeHowto(); });
  on('btn-pause', 'click', () => pauseGame());
  on('btn-resume', 'click', resumeGame);
  on('btn-restart-pause', 'click', () => { hud.openOverlay('pause', false); startRun(); });
  on('btn-howto-pause', 'click', () => openHowto('pause'));
  on('btn-title', 'click', backToTitle);
  on('btn-mute', 'click', toggleMute);
  on('btn-mute-pause', 'click', toggleMute);
  on('btn-retry', 'click', () => startRun());
  on('btn-title-result', 'click', backToTitle);
  on('prompt', 'click', () => { if (state === 'playing') interact(); });
  on('pause', 'click', (e) => { if (e.target && e.target.id === 'pause') resumeGame(); });

  /* ---------------- resize + adaptive quality ---------------- */
  let scale = 1, baseDpr = Math.min(window.devicePixelRatio || 1, quality.maxDpr || 1.4), ema = 1 / 60, perfT = 0, goodT = 0;
  const fixedPerf = new URLSearchParams(location.search).has('fixed') || new URLSearchParams(location.search).has('bench');
  function applySize() {
    const w = window.innerWidth, h = window.innerHeight;
    camera.aspect = w / h; camera.updateProjectionMatrix();
    const dpr = Math.max(0.5, baseDpr * scale);
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    if (composer) { composer.setPixelRatio(dpr); composer.setSize(w, h); }
    if (bloomPass) bloomPass.resolution.set(w, h);
  }
  window.addEventListener('resize', applySize);
  applySize();
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); if (state === 'playing') pauseGame(); hud.toast('The graphics context was lost. Reload the page if the mall stays dark.', 'warn', 5000); }, false);
  function adapt(dt) {
    if (fixedPerf || state !== 'playing') return;
    ema = ema * 0.94 + dt * 0.06;
    perfT += dt;
    if (perfT < 1.4) return;
    perfT = 0;
    if (ema > 1 / 36 && scale > 0.6) {
      scale = Math.max(0.6, scale - 0.13); goodT = 0; applySize();
      if (scale <= 0.74 && bloomPass) { bloomPass.enabled = false; }
    } else if (ema < 1 / 57) {
      goodT += 1.4;
      if (goodT > 5 && scale < 1) { scale = Math.min(1, scale + 0.09); applySize(); if (bloomPass && scale > 0.8) bloomPass.enabled = true; goodT = 0; }
    } else goodT = 0;
  }

  /* ---------------- frame loop ---------------- */
  const frameTimes = [];
  const prof = { raw: 0, update: 0, render: 0, state: 'title' };
  let last = performance.now(), raf = 0, started = false;
  function frame(now) {
    raf = requestAnimationFrame(frame);
    const rawMs = now - last; last = now;
    let dt = rawMs / 1000;
    if (dt > 0.1) dt = 0.1; if (dt <= 0) dt = 1 / 60;
    frameTimes.push(dt * 1000); if (frameTimes.length > 1800) frameTimes.shift();
    const p0 = performance.now();
    if (state === 'playing') { updateSim(dt); adapt(dt); }
    else if (state === 'title') { simT += dt; attract(dt); }
    const p1 = performance.now();
    if (composer && bloomPass && bloomPass.enabled) composer.render(); else renderer.render(scene, camera);
    const p2 = performance.now();
    prof.raw = Math.round(rawMs); prof.update = Math.round(p1 - p0); prof.render = Math.round(p2 - p1); prof.state = state;
    if (composer && bloomPass) prof._bloom = bloomPass.enabled;
  }

  /* debug / test API */
  const api = {
    get state() { return state; }, get time() { return runTime; }, get loot() { return loot; }, get ammo() { return ammo; },
    get cash() { return cash; }, get items() { return itemsLooted; }, get wanted() { return wanted; }, totalItems, totalValue,
    player, guards: gs, world, hud, elevator, camera, scene, renderer, frameTimes, audio, prof, composer, bloomPass,
    get best() { return best; },
    startRun, pause: pauseGame, resume: resumeGame, backToTitle, interact, throwItem,
    teleport(x, z, level = player.level) {
      player.x = x; player.z = z; player.level = level; player.y = level * B; player.riding = null; player.hidden = null; esc = null;
      if (hud.el.veil) hud.veil(null);
    },
    setYaw(yaw, pitch = 0) { player.yaw = yaw; player.pitch = pitch; },
    collectAll() { for (const d of world.drops) if (!d.collected) collectDrop(d); },
    loot(id) { const s = world.lootSpots.find((q) => q.id === id); if (s) lootSpot(s); return s ? s.looted : false; },
    stealAll() { for (const s of world.lootSpots) while (!s.looted) lootSpot(s); },
    collectNext() { const d = world.drops.find((q) => !q.collected); if (d) collectDrop(d); return d ? d.id : null; },
    setCrouch(v) { player.crouch = !!v; },
    advance(sec, step = 1 / 30) {
      let n = 0;
      while (sec > 0 && state === 'playing' && n < 4000) { updateSim(step); sec -= step; n++; }
      return state;
    },
    renderFeedNow() { world.updateFeeds(1, player, true); },
    validatePatrols() {
      const out = [];
      for (const g of gs.list) for (let i = 0; i < g.points.length; i++) {
        const a = g.points[i], b = g.points[(i + 1) % g.points.length];
        const dist = Math.hypot(b.x - a.x, b.z - a.z), n = Math.ceil(dist / 0.3);
        let blocked = null;
        for (let k = 0; k <= n && !blocked; k++) {
          const x = a.x + (b.x - a.x) * (k / n), z = a.z + (b.z - a.z) * (k / n);
          for (const c of world.colliders) {
            if (c.level !== g.level) continue;
            if (c.enabled && !c.enabled()) continue;
            if (c.y1 <= g.level * B + 0.25 || c.y0 >= g.level * B + 1.7) continue;
            if (x > c.x1 - 0.3 && x < c.x2 + 0.3 && z > c.z1 - 0.3 && z < c.z2 + 0.3) { blocked = c.tag; break; }
          }
        }
        out.push({ guard: g.name, leg: i, blocked });
      }
      return out;
    },
    ready: true,
  };
  window.__mall = api;
  window.__bench = { frameTimes, get info() { return { ...renderer.info.render, memory: { ...renderer.info.memory } }; }, get scale() { return scale; }, get bloom() { return !!(bloomPass && bloomPass.enabled); }, get size() { return { w: window.innerWidth, h: window.innerHeight, dpr: renderer.getPixelRatio() }; } };

  hud.setBest(bestStr(), 'title'); hud.setBest(bestStr(), 'pause');
  resetRun();
  state = 'title'; hud.openTitle();
  simT = 0;
  if (!started) { started = true; raf = requestAnimationFrame(frame); }
  return api;
}
