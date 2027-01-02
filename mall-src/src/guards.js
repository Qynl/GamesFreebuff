import * as THREE from 'three';
import { FLOOR_H } from './core.js';

/* Five night guards: patrol, sight, hearing, suspicion, chase, stun. */
const ROUTES = [
  { name: 'Mara', zone: 'West Concourse', level: 0, startYaw: 0, points: [[-24.5, -6.5], [-24.5, 7.6], [-20.9, 7.6], [-20.9, -6.5]] },
  { name: 'Dev', zone: 'East Concourse', level: 0, startYaw: 0, points: [[20.8, -6.5], [24.6, -6.5], [24.6, 7.6], [20.8, 7.6]] },
  { name: 'Inez', zone: 'Sky Court', level: 0, startYaw: Math.PI, points: [[-29.0, 18.1], [-0.6, 18.1], [-0.6, 12.95], [9.5, 12.95], [-0.6, 12.95], [-0.6, 18.1]] },
  { name: 'Otis', zone: 'P2 Parking', level: 0, startYaw: Math.PI / 2, points: [[16.0, 13.5], [26.6, 13.5], [26.6, 18.0], [21.0, 18.0], [16.0, 18.0]] },
  { name: 'June', zone: 'Sky Deck', level: 1, startYaw: Math.PI / 2, points: [[-19.5, 15.2], [0, 16.3], [16.0, 15.2], [0, 16.3]] },
];

const VISION = { range: 10.6, half: 0.64, close: 1.45, eye: 1.58 };
const SPEED = { patrol: 1.28, suspicious: 1.05, investigate: 1.85, respond: 2.35, chase: 3.42, search: 1.2, return: 1.55 };
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const angDiff = (a, b) => { let d = (a - b) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; return d; };

function makeBadge(text, color) {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const x = c.getContext('2d');
  x.beginPath(); x.arc(64, 64, 50, 0, Math.PI * 2);
  x.fillStyle = 'rgba(6,10,18,0.86)'; x.fill();
  x.lineWidth = 7; x.strokeStyle = color; x.stroke();
  x.fillStyle = color; x.font = '900 78px "Manrope Variable", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.fillText(text, 64, 70);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function buildAssetKit() {
  const std = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: o.r ?? 0.8, metalness: o.m ?? 0.05, emissive: o.e ?? 0x000000, emissiveIntensity: o.ei ?? 0 });
  const navy = std('#22314f'), navyDark = std('#111a2c'), skin = std('#c4906e'), capM = std('#162238');
  const stripe = std('#dbe7fb', { r: 0.45, e: '#7fa8ff', ei: 0.35 });
  const black = std('#0b0e15', { r: 0.6 });
  const badgeMat = std('#f2c879', { r: 0.35, m: 0.7 });
  const badge = badgeMat;

  // flashlight fan on the floor (local space of the guard: forward +z)
  const N = 12, R = 7.2, drop = 1.3, apexZ = 0.42, half = 0.5;
  const pos = [0, 0, apexZ], uv = [0.5, 0], idx = [];
  for (let k = 0; k <= N; k++) {
    const a = -half + (2 * half * k) / N;
    pos.push(Math.sin(a) * R, -drop, apexZ + Math.cos(a) * R); uv.push(k / N, 1);
  }
  for (let k = 1; k <= N; k++) idx.push(0, k, k + 1);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  const coneMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, fog: false,
    uniforms: { uColor: { value: new THREE.Color(1.25, 1.4, 1.7) }, uAlpha: { value: 0.13 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'uniform vec3 uColor; uniform float uAlpha; varying vec2 vUv; void main(){ float radial = smoothstep(0.0, 0.12, vUv.y) * (1.0 - smoothstep(0.5, 1.0, vUv.y)); float edge = smoothstep(0.0, 0.22, vUv.x) * smoothstep(1.0, 0.78, vUv.x); gl_FragColor = vec4(uColor, (radial * 0.8 + smoothstep(0.95, 1.0, vUv.y) * 0.5) * edge * uAlpha); }',
  });
  const badges = {
    suspicious: makeBadge('?', '#ffcf6b'), chase: makeBadge('!', '#ff6b83'), search: makeBadge('…', '#8feaff'), investigate: makeBadge('?', '#ffcf6b'),
  };
  return { navy, navyDark, skin, capM, stripe, black, badge, coneMat, coneGeo: geo, badges };
}

function buildGuardMesh(kit) {
  const g = new THREE.Group();
  const add = (mesh, x, y, z, rx = 0, ry = 0, rz = 0) => { mesh.position.set(x, y, z); mesh.rotation.set(rx, ry, rz); g.add(mesh); return mesh; };
  const bx = (w, h, d, mat) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  for (const sx of [-0.115, 0.115]) {
    add(bx(0.18, 0.84, 0.21, kit.navyDark), sx, 0.43, 0);
    add(bx(0.19, 0.11, 0.3, kit.black), sx, 0.055, 0.045);
  }
  add(bx(0.44, 0.22, 0.26, kit.navyDark), 0, 0.85, 0); // hips
  add(bx(0.48, 0.62, 0.28, kit.navy), 0, 1.25, 0); // torso
  add(bx(0.49, 0.06, 0.29, kit.stripe), 0, 1.14, 0); // hi-vis band
  add(bx(0.5, 0.07, 0.3, kit.black), 0, 0.925, 0); // duty belt
  add(bx(0.08, 0.1, 0.05, kit.badge), -0.17, 1.42, 0.145); // badge
  add(bx(0.09, 0.13, 0.05, kit.black), 0.18, 1.32, 0.15); // radio
  add(bx(0.02, 0.12, 0.02, kit.black), 0.185, 1.46, 0.15); // antenna
  // left arm hangs, right arm holds the torch forward
  add(bx(0.14, 0.6, 0.17, kit.navy), -0.32, 1.19, 0.02, 0.12, 0, 0.1);
  add(bx(0.12, 0.14, 0.12, kit.skin), -0.35, 0.87, 0.06);
  const armR = new THREE.Group(); armR.position.set(0.3, 1.46, 0.02); g.add(armR);
  const upper = bx(0.14, 0.34, 0.16, kit.navy); upper.position.set(0.02, -0.14, 0.04); upper.rotation.x = -0.72; armR.add(upper);
  const fore = bx(0.12, 0.34, 0.13, kit.navy); fore.position.set(0.03, -0.25, 0.3); fore.rotation.x = -1.28; armR.add(fore);
  const hand = bx(0.11, 0.11, 0.11, kit.skin); hand.position.set(0.03, -0.29, 0.46); armR.add(hand);
  const torch = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.028, 0.24, 10), kit.black); torch.position.set(0.03, -0.28, 0.58); torch.rotation.x = Math.PI / 2; armR.add(torch);
  const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.03, 10), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 2.5, 2.7), toneMapped: true })); lens.position.set(0.03, -0.28, 0.705); lens.rotation.x = Math.PI / 2; armR.add(lens);
  // head and cap
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.142, 14, 11), kit.skin); head.position.set(0, 1.69, 0); head.scale.set(0.95, 1.05, 1); g.add(head);
  add(new THREE.Mesh(new THREE.SphereGeometry(0.148, 12, 9), kit.capM), 0, 1.755, -0.012).scale.set(1, 0.62, 1.02);
  add(bx(0.25, 0.025, 0.17, kit.capM), 0, 1.745, 0.15, 0.1);
  add(bx(0.1, 0.035, 0.02, kit.badge), 0, 1.79, 0.15);
  add(bx(0.06, 0.07, 0.06, kit.skin), -0.145, 1.68, 0.01);
  // torch beam
  const cone = new THREE.Mesh(kit.coneGeo, kit.coneMat); cone.layers.set(1); cone.renderOrder = 4; cone.frustumCulled = false; cone.position.y = 1.3; g.add(cone);
  // state badge
  const bmat = new THREE.SpriteMaterial({ map: kit.badges.suspicious, transparent: true, depthWrite: false, depthTest: true });
  const badge = new THREE.Sprite(bmat); badge.position.set(0, 2.28, 0); badge.scale.set(0.42, 0.42, 1); badge.visible = false; g.add(badge);
  g.traverse((o) => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = true; } });
  return { group: g, cone, badge, badgeMat: bmat, armR };
}

export function createGuards({ world, scene }) {
  const kit = buildAssetKit();
  const B = FLOOR_H;
  const colsByLevel = { 0: [], 1: [] };
  for (const c of world.colliders) { if (colsByLevel[c.level]) colsByLevel[c.level].push(c); }
  const sightByLevel = { 0: colsByLevel[0].filter((c) => c.sight), 1: colsByLevel[1].filter((c) => c.sight) };

  const list = ROUTES.map((route, idx) => {
    const pts = route.points.map(([x, z]) => ({ x, z }));
    const mesh = buildGuardMesh(kit);
    mesh.group.position.set(pts[0].x, route.level * B, pts[0].z);
    mesh.group.rotation.y = route.startYaw;
    scene.add(mesh.group);
    return {
      idx, name: route.name, zoneName: route.zone, level: route.level, points: pts, x: pts[0].x, z: pts[0].z, y: route.level * B,
      yaw: route.startYaw, mesh, state: 'patrol', detect: 0, wp: pts.length > 1 ? 1 : 0, waitT: 0.8 + idx * 0.35,
      scanBase: route.startYaw, lastSeen: null, investigate: null, invT: 0, lostT: 0, stunT: 0, searchT: 0, stuckT: 0,
      cooldown: 0, moving: false, walkT: 0,
    };
  });

  const noises = [];
  const summary = { maxDetect: 0, anyChase: false, anySuspicious: false, hot: false, chaser: null, closest: 99 };
  let noticeCooldown = 0;

  function emitNoise(x, z, level, radius, kind = 'impact') {
    noises.push({ x, z, level, radius, kind });
  }

  function collide(x, z, level, r) {
    const base = level * B;
    for (let it = 0; it < 2; it++) {
      for (const c of colsByLevel[level]) {
        if (c.enabled && !c.enabled()) continue;
        if (c.y1 <= base + 0.22 || c.y0 >= base + 1.72) continue;
        const nx = clamp(x, c.x1, c.x2), nz = clamp(z, c.z1, c.z2);
        let dx = x - nx, dz = z - nz;
        const d2 = dx * dx + dz * dz;
        if (d2 >= r * r) continue;
        if (d2 > 1e-8) {
          const d = Math.sqrt(d2), push = r - d;
          x += (dx / d) * push; z += (dz / d) * push;
        } else {
          const l = x - c.x1, rr = c.x2 - x, t = z - c.z1, b = c.z2 - z, m = Math.min(l, rr, t, b);
          if (m === l) x = c.x1 - r; else if (m === rr) x = c.x2 + r; else if (m === t) z = c.z1 - r; else z = c.z2 + r;
        }
      }
    }
    return [x, z];
  }

  function hasLOS(g, px, pz, pEyeY) {
    const ex = g.x, ez = g.z, ey = g.y + VISION.eye;
    const cols = sightByLevel[g.level];
    const steps = 9;
    for (let s = 1; s < steps; s++) {
      const f = s / steps;
      const x = ex + (px - ex) * f, z = ez + (pz - ez) * f, y = ey + (pEyeY - ey) * f;
      for (const c of cols) {
        if (c.enabled && !c.enabled()) continue;
        if (x > c.x1 && x < c.x2 && z > c.z1 && z < c.z2 && y > c.y0 + 0.04 && y < c.y1 - 0.04) return false;
      }
    }
    return true;
  }

  function canSee(g, player) {
    if (player.hidden || player.level !== g.level) return false;
    const dx = player.x - g.x, dz = player.z - g.z, dist = Math.hypot(dx, dz);
    let range = VISION.range;
    if (world.isDarkAt(player.x, player.z, player.level)) range *= 0.68;
    if (player.crouch) range *= 0.68;
    if (dist > Math.max(range, VISION.close)) return false;
    if (dist > VISION.close) {
      const fx = Math.sin(g.yaw), fz = Math.cos(g.yaw);
      const cos = (dx * fx + dz * fz) / (dist || 1);
      if (cos < Math.cos(VISION.half)) return false;
    }
    const chest = player.level * B + (player.crouch ? 0.72 : 1.2);
    return hasLOS(g, player.x, player.z, chest);
  }

  const STATE_BADGE = { suspicious: 'suspicious', investigate: 'investigate', respond: 'investigate', search: 'search', chase: 'chase' };
  function showBadge(g) {
    const key = STATE_BADGE[g.state];
    if (!key) { g.mesh.badge.visible = false; return; }
    if (g.mesh.badgeMat.map !== kit.badges[key]) { g.mesh.badgeMat.map = kit.badges[key]; g.mesh.badgeMat.needsUpdate = true; }
    g.mesh.badge.visible = true;
    const s = g.state === 'chase' ? 0.52 + Math.sin(performance.now() * 0.012) * 0.04 : 0.42;
    g.mesh.badge.scale.set(s, s, 1);
  }

  /* Radio dispatch (GTA-style): send free guards to a reported spot. They do not know where the
     suspect is now. They only chase after they personally see the suspect. */
  function dispatch(x, z, level, opts = {}) {
    const count = opts.count ?? 1, delay = opts.delay ?? 0.85, maxDist = opts.maxDist ?? 70;
    const picked = [];
    const cands = list
      .filter((g) => g.level === level && g.stunT <= 0 && g.state !== 'chase' && g.state !== 'stunned' && g.state !== 'respond' && g.state !== 'suspicious')
      .map((g) => ({ g, d: Math.hypot(g.x - x, g.z - z) }))
      .filter((o) => o.d <= maxDist)
      .sort((a, b) => a.d - b.d);
    for (const { g } of cands) {
      if (picked.length >= count) break;
      if ((g.state === 'investigate' || g.state === 'search') && g.investigate && Math.hypot(g.investigate.x - x, g.investigate.z - z) < 2.6) continue;
      g.state = 'respond';
      g.investigate = { x: x + (picked.length ? 1.25 : 0), z: z + (picked.length ? 0.9 : 0) };
      g.waitT = delay + picked.length * 0.3; g.invT = 0; g.searchT = 0; g.stuckT = 0; g.lostT = 0;
      g.detect = Math.max(g.detect, 0.22); g.scanBase = g.yaw; g.fromCamera = true; g.announced = false; g.lastSeen = null;
      picked.push(g);
    }
    return picked;
  }

  /* A camera still watching the suspect keeps the responding guards' target fresh. */
  function dispatchUpdate(x, z, level, opts = {}) {
    let retasked = 0;
    for (const g of list) {
      if (g.level !== level || g.stunT > 0 || !g.fromCamera) continue;
      if (g.state !== 'respond' && !(g.state === 'search' && g.searchT > 0)) continue;
      if (g.state === 'chase' || g.state === 'suspicious') continue;
      if (Math.hypot(g.x - x, g.z - z) <= 1.4 && g.state === 'respond') { g.investigate = { x, z }; continue; }
      if (retasked >= 2) break;
      g.state = 'respond'; g.investigate = { x: x + (retasked ? 1.25 : 0), z: z + (retasked ? 0.9 : 0) };
      g.detect = Math.max(g.detect, 0.22); g.scanBase = g.yaw; g.stuckT = 0; g.searchT = 0; g.announced = false;
      if (g.waitT > 0.4) g.waitT = 0.4;
      retasked++;
    }
    if (!retasked) return dispatch(x, z, level, { count: 1, delay: opts.delay ?? 0.5 });
    return [];
  }

  function alertBackup(source, x, z) {
    for (const o of list) {
      if (o === source || o.stunT > 0 || o.state === 'chase' || o.state === 'respond' || o.state === 'suspicious') continue;
      if (o.level !== source.level) continue;
      if (Math.hypot(o.x - source.x, o.z - source.z) < 18) {
        o.state = 'respond'; o.investigate = { x: x + 1.3, z: z + 0.8 }; o.waitT = 0.7; o.invT = 0; o.searchT = 0; o.stuckT = 0;
        o.detect = Math.max(o.detect, 0.3); o.scanBase = o.yaw; o.fromCamera = false; o.announced = false; o.lastSeen = null;
        return [o];
      }
    }
    return [];
  }

  function tryStun(x, y, z, level) {
    for (const g of list) {
      if (g.level !== level || g.stunT > 0) continue;
      const d = Math.hypot(g.x - x, g.z - z);
      if (d < 0.78 && y > g.y + 0.15 && y < g.y + 2.05) {
        g.stunT = 5.5; g.state = 'stunned'; g.detect = 0; g.lastSeen = null; g.investigate = null; g.fromCamera = false; g.mesh.badge.visible = false;
        return g;
      }
    }
    return null;
  }

  function reset() {
    noises.length = 0;
    for (const g of list) {
      g.x = g.points[0].x; g.z = g.points[0].z; g.y = g.level * B; g.wp = g.points.length > 1 ? 1 : 0;
      g.state = 'patrol'; g.detect = 0; g.waitT = 0.8 + g.idx * 0.35; g.lastSeen = null; g.investigate = null; g.invT = 0;
      g.lostT = 0; g.stunT = 0; g.searchT = 0; g.stuckT = 0; g.cooldown = 0; g.yaw = ROUTES[g.idx].startYaw; g.scanBase = g.yaw; g.fromCamera = false; g.announced = false;
      g.mesh.group.position.set(g.x, g.y, g.z); g.mesh.group.rotation.set(0, g.yaw, 0); g.mesh.badge.visible = false;
    }
  }

  function update(dt, t, player, flags = {}) {
    const sfx = flags.sfx || (() => {});
    noticeCooldown = Math.max(0, noticeCooldown - dt);
    summary.maxDetect = 0; summary.anyChase = false; summary.anySuspicious = false; summary.chaser = null; summary.closest = 99;

    // ---- hearing ----
    if (noises.length) {
      for (const n of noises) {
        for (const g of list) {
          if (g.level !== n.level || g.stunT > 0 || g.state === 'chase') continue;
          if (Math.hypot(g.x - n.x, g.z - n.z) > n.radius) continue;
          if (n.kind === 'alarm') {
            g.state = 'investigate'; g.investigate = { x: n.x + (g.idx % 2 ? 0.9 : -0.9), z: n.z + 0.4 }; g.invT = 0; g.waitT = 0; g.detect = Math.max(g.detect, 0.35); g.scanBase = g.yaw; g.fromCamera = false;
          } else if (g.state === 'patrol' || g.state === 'return' || g.state === 'search') {
            g.state = 'investigate'; g.investigate = { x: n.x, z: n.z }; g.invT = 0; g.waitT = 0; g.detect = Math.max(g.detect, 0.25); g.scanBase = g.yaw; g.fromCamera = false;
          } else if (g.state === 'suspicious' || g.state === 'investigate') {
            g.investigate = { x: n.x, z: n.z }; g.invT = 0; g.fromCamera = false;
          } else if (g.state === 'respond') {
            g.state = 'investigate'; g.investigate = { x: n.x, z: n.z }; g.invT = 0; g.waitT = 0; g.stuckT = 0; g.fromCamera = false;
          }
        }
      }
      noises.length = 0;
    }

    for (const g of list) {
      const base = g.level * B;
      const prevX = g.x, prevZ = g.z;
      let faceYaw = null, speed = 0, target = null;

      if (g.state === 'stunned') {
        g.stunT -= dt;
        g.mesh.group.rotation.z = Math.sin(t * 22 + g.idx) * 0.05 * Math.min(1, g.stunT);
        g.mesh.group.rotation.x = Math.sin(t * 9 + g.idx) * 0.03;
        g.mesh.badge.visible = false;
        if (g.stunT <= 0) {
          g.stunT = 0; g.mesh.group.rotation.set(0, g.yaw, 0);
          g.state = 'search'; g.searchT = 2.2; g.scanBase = g.yaw; g.detect = 0;
          if (g.lastSeen) g.investigate = { ...g.lastSeen };
        }
        continue;
      }
      g.mesh.group.rotation.z = 0; g.mesh.group.rotation.x = 0;
      g.cooldown = Math.max(0, g.cooldown - dt);

      // ---- perception ----
      const sees = canSee(g, player);
      if (flags.frozen) { /* title screen: guards keep patrolling but do not react */ }
      const distToPlayer = Math.hypot(player.x - g.x, player.z - g.z);
      if (sees && !flags.frozen) {
        const alertState = g.state === 'suspicious' || g.state === 'investigate' || g.state === 'search' || g.state === 'respond';
        let rate = 0.36 + (distToPlayer < 3.4 ? 0.3 : 0) + (distToPlayer < VISION.close ? 0.55 : 0) + (flags.sprinting ? 0.24 : 0) - (player.crouch ? 0.12 : 0);
        if (world.isDarkAt(player.x, player.z, player.level)) rate *= 0.62;
        if (alertState) rate *= 1.25;
        g.detect = Math.min(1, g.detect + Math.max(0.16, rate) * dt);
        g.lastSeen = { x: player.x, z: player.z };
        if (g.state === 'patrol' || g.state === 'return') {
          if (g.detect > 0.25) {
            g.state = 'suspicious'; g.waitT = 0; g.lostT = 0;
            if (noticeCooldown <= 0) { sfx('guardNotice', { pan: clamp((g.x - player.x) / 14, -1, 1), vol: 0.9 }); noticeCooldown = 0.7; }
          }
        } else if ((g.state === 'respond' || g.state === 'investigate' || g.state === 'search') && g.detect > 0.5) {
          g.state = 'suspicious'; g.waitT = 0; g.lostT = 0; g.fromCamera = false;
          if (noticeCooldown <= 0) { sfx('guardNotice', { pan: clamp((g.x - player.x) / 14, -1, 1), vol: 0.9 }); noticeCooldown = 0.7; }
        }
        if (g.detect >= 1 && g.state !== 'chase') {
          g.state = 'chase'; g.lostT = 0; g.stuckT = 0; g.waitT = 0; g.fromCamera = false;
          sfx('guardAlert', { pan: clamp((g.x - player.x) / 12, -1, 1) });
          alertBackup(g, player.x, player.z);
          if (flags.onChase) flags.onChase(g);
          if (flags.radio) flags.radio(`${g.name}: "Stop! Mall security!"`);
        }
      } else {
        if (g.state === 'chase') {
          g.detect = Math.max(0, g.detect - dt * 0.12);
          g.lostT += dt;
          if (g.lostT > 6.5 || !g.lastSeen) {
            g.state = 'search'; g.searchT = 3.2; g.scanBase = g.yaw; g.waitT = 0; g.fromCamera = false;
            if (g.lastSeen) g.investigate = { ...g.lastSeen };
            if (flags.radio) flags.radio(`${g.name}: "I lost them. Fan out and search."`);
          }
        } else if (g.state === 'suspicious') {
          g.detect = Math.max(0, g.detect - dt * 0.34);
          if (g.detect <= 0) { g.state = 'return'; g.waitT = 0; }
        } else if (g.state === 'investigate' || g.state === 'search' || g.state === 'respond') {
          g.detect = Math.max(0, g.detect - dt * 0.22);
        } else if (g.state === 'patrol' || g.state === 'return') {
          g.detect = Math.max(0, g.detect - dt * 0.4);
        }
      }

      // ---- behaviour ----
      switch (g.state) {
        case 'patrol': {
          const p = g.points[g.wp];
          const d = Math.hypot(p.x - g.x, p.z - g.z);
          if (d < 0.28) {
            g.waitT += dt;
            if (g.waitT > 1.7) { g.waitT = 0; g.wp = (g.wp + 1) % g.points.length; }
            faceYaw = g.yaw + Math.sin(t * 0.9 + g.idx) * 0.004;
          } else { target = p; speed = SPEED.patrol; }
          break;
        }
        case 'suspicious': {
          const tgt = g.lastSeen;
          if (tgt) {
            const d = Math.hypot(tgt.x - g.x, tgt.z - g.z);
            if (d > 1.9) { target = tgt; speed = SPEED.suspicious; }
            else faceYaw = Math.atan2(tgt.x - g.x, tgt.z - g.z);
            if (d <= 1.9) {
              g.waitT += dt;
              if (g.waitT > 4.5 && g.detect <= 0.02) { g.state = 'return'; g.waitT = 0; }
            }
          } else { g.state = 'return'; }
          break;
        }
        case 'chase': {
          target = sees ? { x: player.x, z: player.z } : g.lastSeen;
          speed = SPEED.chase;
          if (sees) g.lastSeen = { x: player.x, z: player.z };
          const d = target ? Math.hypot(target.x - g.x, target.z - g.z) : 99;
          if (!sees && d < 0.7) {
            g.state = 'search'; g.searchT = 3.4; g.scanBase = g.yaw; g.waitT = 0;
            if (g.lastSeen) g.investigate = { ...g.lastSeen };
          }
          if (sees && distToPlayer < 0.98 && !player.hidden && player.level === g.level && flags.onCaught) flags.onCaught(g);
          break;
        }
        case 'respond': {
          // Radio call: acknowledge (short wait), jog to the reported spot, then look around.
          const p = g.investigate;
          if (!p) { g.state = 'return'; g.waitT = 0; g.fromCamera = false; break; }
          if (g.waitT > 0) {
            g.waitT -= dt;
            faceYaw = Math.atan2(p.x - g.x, p.z - g.z) + Math.sin(t * 7 + g.idx) * 0.08;
            break;
          }
          const d = Math.hypot(p.x - g.x, p.z - g.z);
          if (d > 0.62) { target = p; speed = SPEED.respond; }
          else {
            g.state = 'search'; g.searchT = 4.2; g.scanBase = g.yaw; g.waitT = 0; g.invT = 0;
            if (flags.radio && !g.announced) { g.announced = true; flags.radio(`${g.name}: "Nothing here. Keep your eyes open."`); }
          }
          break;
        }
        case 'investigate': {
          const p = g.investigate;
          if (!p) { g.state = 'return'; break; }
          const d = Math.hypot(p.x - g.x, p.z - g.z);
          if (d > 0.55) { target = p; speed = SPEED.investigate; }
          else {
            g.invT += dt;
            faceYaw = g.scanBase + Math.sin(t * 1.3 + g.idx * 2) * 0.85;
            if (g.invT > 3.4) { g.investigate = null; g.state = 'return'; g.waitT = 0; }
          }
          break;
        }
        case 'search': {
          g.searchT -= dt;
          faceYaw = g.scanBase + Math.sin(t * 1.6 + g.idx * 1.7) * 1.05;
          if (g.searchT <= 0) {
            g.investigate = null; g.state = 'return'; g.waitT = 0; g.fromCamera = false;
          }
          break;
        }
        case 'return': {
          const p = g.points[g.wp];
          const d = Math.hypot(p.x - g.x, p.z - g.z);
          if (d < 1.2) { g.state = 'patrol'; g.waitT = 0; }
          else { target = p; speed = SPEED.return; }
          break;
        }
        default: break;
      }

      // ---- move ----
      if (target && speed > 0) {
        const dx = target.x - g.x, dz = target.z - g.z, d = Math.hypot(dx, dz);
        if (d > 0.001) {
          const step = Math.min(d, speed * dt);
          let nx = g.x + (dx / d) * step, nz = g.z + (dz / d) * step;
          if (g.state === 'chase') {
            // simple steering: if the direct step is blocked, slide
            const [cx1, cz1] = collide(nx, nz, g.level, 0.3);
            nx = cx1; nz = cz1;
          } else {
            const [c1, c2] = collide(nx, nz, g.level, 0.3); nx = c1; nz = c2;
          }
          g.x = nx; g.z = nz;
          if (!faceYaw) faceYaw = Math.atan2(dx, dz);
          g.walkT += dt;
        }
      }
      if (faceYaw !== null) {
        const turn = (g.state === 'chase' ? 7.5 : g.state === 'respond' ? 5.4 : 3.6) * dt;
        const diff = angDiff(faceYaw, g.yaw);
        g.yaw += clamp(diff, -turn, turn);
        if (g.state === 'chase' && Math.abs(diff) > 1.2) speed *= 0.35;
      }
      // stuck detection while chasing
      if (g.state === 'chase') {
        const moved = Math.hypot(g.x - prevX, g.z - prevZ);
        if (moved < 0.012 && speed > 0.5) {
          g.stuckT += dt;
          if (g.stuckT > 1.5) { g.state = 'search'; g.searchT = 2.8; g.scanBase = g.yaw; g.waitT = 0; g.investigate = g.lastSeen ? { ...g.lastSeen } : null; }
        } else g.stuckT = Math.max(0, g.stuckT - dt * 0.5);
      }
      // stuck while responding (blocked door, shelf in the way): stop there and search from this spot
      if (g.state === 'respond' && g.waitT <= 0) {
        const moved = Math.hypot(g.x - prevX, g.z - prevZ);
        if (moved < 0.012 && speed > 0.5) {
          g.stuckT += dt;
          if (g.stuckT > 1.25) {
            const p = g.investigate;
            g.scanBase = p ? Math.atan2(p.x - g.x, p.z - g.z) : g.yaw;
            g.state = 'search'; g.searchT = 3.4; g.waitT = 0; g.investigate = null; g.stuckT = 0; g.fromCamera = false;
          }
        } else g.stuckT = Math.max(0, g.stuckT - dt * 0.5);
      }

      // ---- write mesh + summary ----
      g.mesh.group.position.set(g.x, base, g.z);
      g.mesh.group.rotation.y = g.yaw;
      const bob = speed > 0 ? Math.abs(Math.sin(g.walkT * (g.state === 'chase' ? 12 : 7.5))) * 0.035 : 0;
      g.mesh.group.position.y = base + bob;
      g.moving = speed > 0;
      showBadge(g);
      if (g.idx === 4 && g.state === 'patrol' && g.moving) g.mesh.armR.rotation.x = Math.sin(g.walkT * 7.5) * 0.12;

      if (g.state === 'chase' || (sees && g.detect > 0.3)) {
        if (g.detect > summary.maxDetect) { summary.maxDetect = g.detect; summary.chaser = g; }
        if (!flags.frozen) summary.anyChase = true;
      }
      if (g.state === 'suspicious' || g.state === 'investigate' || g.state === 'search' || g.state === 'respond' || (sees && g.detect > 0.12)) {
        if (g.detect > summary.maxDetect && g.state !== 'chase') summary.maxDetect = g.detect;
        if (!flags.frozen) summary.anySuspicious = true;
      }
      if (g.detect > 0.05 && g.detect > summary.maxDetect) summary.maxDetect = g.detect;
      const dd = Math.hypot(player.x - g.x, player.z - g.z) + (player.level === g.level ? 0 : 100);
      if (dd < summary.closest) summary.closest = dd;
    }
    summary.hot = summary.maxDetect > 0.68;
    return summary;
  }

  return { list, emitNoise, update, reset, tryStun, dispatch, dispatchUpdate, summary, ROUTES };
}
