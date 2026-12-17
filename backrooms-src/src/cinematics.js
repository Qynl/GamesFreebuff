import * as THREE from 'three';
import { clamp, lerp, smoothstep, damp, mulberry32, TAU } from './core/utils.js';

// ---------------------------------------------------------------------------
// Cinematics: the "fall into the Lobby" intro (a normal office at night that
// tears open), the first Entity 8 sighting, and overlay helpers for the exit.
// The real-world room is its own small Three.js scene rendered through the same
// post chain as the game.
// ---------------------------------------------------------------------------

function makeTex(w, h, draw, repeatX = 1, repeatY = 1) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  draw(ctx, w, h);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 8;
  return tex;
}

function noiseSpeckle(ctx, w, h, n, rgba, rmax = 2) {
  let s = 12345;
  const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  ctx.fillStyle = rgba;
  for (let i = 0; i < n; i++) {
    const r = 0.5 + rnd() * rmax;
    ctx.fillRect(rnd() * w, rnd() * h, r, r);
  }
}

const REAL_WALL_VERT = /* glsl */ `
  uniform float uTear;
  uniform float uBulge;
  uniform float uTime;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec3 p = position;
    vec2 q = (uv - vec2(0.51, 0.485)) * vec2(4.7, 2.72);
    vec2 e = q / vec2(0.92, 1.10);
    float r = length(e);
    float pulse = 0.82 + 0.12 * sin(uTime * 5.6) + 0.06 * sin(uTime * 12.3 + 0.7);
    float b = exp(-r * r * 1.9) * uBulge * pulse;
    b *= 1.0 - 0.55 * smoothstep(0.05, 0.85, uTear);
    p.z += b * 0.62;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

const REAL_WALL_FRAG = /* glsl */ `
  uniform sampler2D uMap;
  uniform float uTear;
  uniform float uBulge;
  uniform float uTime;
  varying vec2 vUv;
  float hash21(vec2 p) { p = fract(p * vec2(127.1, 311.7)); p += dot(p, p + 34.7); return fract(p.x * p.y); }
  float noise2(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
               mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  void main() {
    vec2 uv = vUv;
    float t = uTear;
    vec2 p = (uv - vec2(0.51, 0.485)) * vec2(4.7, 2.72);
    vec2 e = p / vec2(0.92, 1.10);
    float r = length(e);
    float ang = atan(e.y, e.x);
    float nA = noise2(e * vec2(2.2, 1.8) + 4.0);
    float nB = noise2(e * vec2(8.5, 2.6) + 9.0);
    float grow = smoothstep(0.0, 0.94, t);
    float edgeR = grow * (0.06 + 0.82 * (1.0 + 0.26 * (nA - 0.5) + 0.20 * (nB - 0.5)));
    edgeR += 0.03 * sin(t * 61.0) * grow * (1.0 - smoothstep(0.82, 1.0, t));
    float d = r - edgeR;
    if (grow > 0.001 && d < -0.012) discard;

    // Sample the plaster with a radial stretch so the wall reads as a swelling
    // membrane instead of a flat plane pushed forward.
    float br = length(e);
    float crownMask = exp(-br * br * 1.9);
    vec2 warp = e * 0.075 * clamp(uBulge, 0.0, 1.6) * crownMask;
    vec3 col = texture2D(uMap, (uv + warp) * vec2(4.7, 2.72) / 1.9).rgb;
    vec2 q = (uv - 0.5) * vec2(4.7, 2.72);
    vec2 l1 = q - vec2(0.3, 0.95);
    vec2 l2 = q - vec2(-1.35, -0.3);
    float lum = 0.09 + 0.52 * exp(-dot(l1, l1) * 0.7) + 0.2 * exp(-dot(l2, l2) * 1.0);
    lum *= 0.95 + 0.05 * sin(uTime * 52.0) * step(0.94, hash21(vec2(floor(uTime * 12.0), 2.0)));
    col *= vec3(1.02, 0.945, 0.85) * lum;

    // The plaster swells outward like something is pushing through it. Fake
    // directional shading: highlight the crown, shadow the lower shoulder.
    float crown = crownMask * uBulge;
    float shoulder = exp(-pow((br - 0.62) / 0.26, 2.0)) * uBulge;
    vec2 slope = e * crown * 2.2;
    float lit = dot(slope, normalize(vec2(0.25, 0.85)));
    col *= 1.0 + 0.8 * clamp(lit, -0.5, 0.9);
    col *= 1.0 - 0.4 * clamp(-lit, 0.0, 0.6);
    col *= 1.0 - 0.3 * clamp(shoulder, 0.0, 1.0);
    col *= 1.0 - 0.32 * smoothstep(0.55, 1.45, br) * clamp(uBulge, 0.0, 1.2);
    col += vec3(0.075, 0.062, 0.036) * clamp(crown, 0.0, 1.5);

    // Crumbled ring, peeled paint lip and hairline fractures as the wall gives.
    float ring = smoothstep(0.2, 0.012, d);
    float crackN = abs(noise2(vec2(ang * 6.5, 1.3)) - 0.5) + abs(noise2(e * 7.0) - 0.5) * 0.45;
    float crackMask = smoothstep(0.008, 0.12, t);
    float cracksNear = smoothstep(0.045, 0.0, crackN) * smoothstep(0.85, 0.0, d);
    float rayN = abs(noise2(vec2(ang * 2.3, 4.2)) - 0.5);
    float cracksFar = smoothstep(0.022, 0.0, rayN) * smoothstep(0.3, 0.05, d) * smoothstep(1.9, 0.35, br) * 0.7;
    float cracks = clamp(cracksNear + cracksFar, 0.0, 1.0) * crackMask;
    col = mix(col, vec3(0.74, 0.71, 0.62) * (0.45 + 0.6 * lum), ring * (0.3 + 0.4 * grow) * step(0.015, t));
    col *= 1.0 - 0.8 * cracks;
    // Sick yellow light leaks through the cracks before the wall opens.
    col += vec3(0.8, 0.6, 0.2) * cracks * (0.25 + 0.75 * smoothstep(0.03, 0.55, t)) * (0.65 + 0.35 * sin(uTime * 24.0 + ang * 3.0));
    // The Lobby's yellow light spilling out around the tear.
    float spill = exp(-max(d, 0.0) * 6.5) * grow;
    col += vec3(0.95, 0.74, 0.3) * spill * (0.3 + 0.16 * sin(uTime * 37.0) * grow);
    // Thin bright torn lip: raw gypsum with a yellow inner glow.
    col = mix(col, vec3(0.86, 0.83, 0.68), smoothstep(0.022, 0.0, d) * (0.25 + 0.3 * grow));
    gl_FragColor = vec4(col, 1.0);
  }
`;

// Intro timeline (seconds). The office act runs until T_SWITCH, then the film
// cuts to the Lobby fall, title card and hand-over.
const HOLE = { x: 0.047, y: 1.32, z: -1.9 };
const T_SWITCH = 27.5;
const FALL = 3.1;
const LIE = 1.4;
const RISE = 1.7;
const SETTLE = 1.0;
const T_TITLE = T_SWITCH + FALL + LIE + RISE + SETTLE + 0.35;
const T_UNTITLE = T_TITLE + 6.1;
const T_OVERLAY_OUT = T_TITLE + 6.8;
const T_END = T_OVERLAY_OUT + 0.55;

const KNOCKS = [
  [8.2, 0.5], [8.46, 0.3],
  [10.6, 0.6], [10.92, 0.36],
  [12.44, 0.5], [12.6, 0.42], [12.76, 0.55],
  [14.08, 0.62], [14.3, 0.44], [14.52, 0.66],
];

function makePaperTexture(seed) {
  return makeTex(256, 330, (ctx, w, h) => {
    ctx.fillStyle = '#ece7d8';
    ctx.fillRect(0, 0, w, h);
    let s = seed * 7919 + 13;
    const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
    for (let i = 0; i < 20; i++) {
      const x = rnd() * w, y = rnd() * h, r = 16 + rnd() * 60;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, `rgba(${rnd() > 0.5 ? '120,108,86' : '255,252,240'},0.08)`);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }
    ctx.fillStyle = 'rgba(58,54,46,0.8)';
    ctx.fillRect(26, 26, 118, 9);
    ctx.fillStyle = 'rgba(58,54,46,0.45)';
    ctx.fillRect(26, 44, 70, 4);
    for (let i = 0; i < 17; i++) {
      const len = 70 + rnd() * 130;
      ctx.fillStyle = `rgba(50,46,40,${0.24 + rnd() * 0.22})`;
      ctx.fillRect(26, 72 + i * 13, len, 2.5);
    }
    ctx.strokeStyle = 'rgba(150,40,30,0.55)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(196, 268, 30, 0, TAU);
    ctx.stroke();
  });
}

const _tmpV = new THREE.Vector3();
const _tmpH = new THREE.Vector3();

export class Cinematics {
  constructor(game) {
    this.game = game;
    this.active = false;
    this.mode = null;
    this.ownScene = false;
    this.t = 0;
    this.scene = null;
    this.camera = new THREE.PerspectiveCamera(62, 16 / 9, 0.045, 80);
    this.camera.rotation.order = 'YXZ';
    this._built = false;
    this._events = new Set();
    this._phase = 'real';
    this._tl = 0;
    this._sighting = null;
    this._wallMat = null;
    this._lobbyGlow = null;
    this._lobbyLights = [];
    this._lobbyTrofferMats = [];
    this._lobbySet = null;
    this._officeDust = null;
    this._officeDustBases = [];
    this._papers = [];
    this._streamPapers = [];
    this._paperMats = [];
    this._chair = null;
    this._ceilLight = null;
    this._deskLight = null;
    this._cool = null;
    this._domeMat = null;
    this._debris = null;
    this._landDust = null;
    this._landDustParts = [];
    this._landed = false;
    this._el = {
      root: document.getElementById('cine'),
      cam: document.getElementById('cine-cam'),
      cap: document.getElementById('cine-cap'),
      title: document.getElementById('cine-title'),
      sub: document.getElementById('cine-sub'),
      skip: document.getElementById('cine-skip'),
      flash: document.getElementById('cine-flash'),
    };
    this._overlayState = {};
  }

  resize(w, h) {
    this.camera.aspect = w / Math.max(1, h);
    this.camera.updateProjectionMatrix();
  }

  // ---- overlay -------------------------------------------------------------

  setOverlay({ show = true, cam = '', cap = '', title = '', sub = '', skip = true, flash = 0, titleBig = false } = {}) {
    const el = this._el;
    if (!el.root) return;
    el.root.classList.toggle('hidden', !show);
    el.root.classList.toggle('cine-own', this.ownScene);
    const flashOnly = show && flash > 0.01 && !cam && !cap && !title && !sub;
    el.root.classList.toggle('cine-flash-only', flashOnly);
    if (!show) {
      el.root.classList.remove('cine-flash-on');
      if (el.flash) el.flash.style.opacity = '0';
      return;
    }
    if (el.cam && el.cam.textContent !== cam) el.cam.textContent = cam;
    if (el.cap && el.cap.textContent !== cap) el.cap.textContent = cap;
    if (el.title && el.title.textContent !== title) el.title.textContent = title;
    if (el.sub && el.sub.textContent !== sub) el.sub.textContent = sub;
    el.title.classList.toggle('on', !!title);
    el.title.classList.toggle('big', !!titleBig);
    el.sub.classList.toggle('on', !!sub);
    el.cap.classList.toggle('on', !!cap);
    el.cam.classList.toggle('on', !!cam);
    el.cam.parentElement?.classList.toggle('cine-rec', !!cam && cam.startsWith('REC'));
    el.skip.classList.toggle('on', !!skip && !flashOnly);
    if (el.flash) el.flash.style.opacity = String(clamp(flash, 0, 1));
    el.root.classList.toggle('cine-flash-on', flash > 0.01);
  }

  // ---- intro: a normal office night that tears open into the Lobby ---------

  startIntro() {
    if (!this._built) this._buildRealRoom();
    const g = this.game;
    const s = g.layout.spawn;
    this.mode = 'intro';
    this.active = true;
    this.ownScene = true;
    this._phase = 'office';
    this.t = 0;
    this._tl = 0;
    this._landed = false;
    this._events.clear();
    this._spawn = { x: s.x, z: s.z, yaw: s.yaw ?? 0 };
    this._resetIntroScene();
    this.camera.fov = 62;
    this.camera.updateProjectionMatrix();
    this.camera.position.set(0.14, 1.58, 1.86);
    this.camera.rotation.set(0.0, 0, 0);
    g.fadeColor = [0.006, 0.005, 0.004];
    g.fadeValue = 1;
    g.flash = 0;
    g.shake = 0;
    this.setOverlay({ cam: 'REC · OFFICE 6B · 02:14 AM', cap: '', skip: true, flash: 0, title: '', sub: '' });
  }

  _resetIntroScene() {
    if (this._wallMat) {
      const u = this._wallMat.uniforms;
      u.uTear.value = 0;
      u.uBulge.value = 0;
      u.uTime.value = 0;
    }
    if (this._ceilLight) this._ceilLight.intensity = 2.9;
    if (this._domeMat) this._domeMat.emissiveIntensity = 2.4;
    if (this._deskLight) this._deskLight.intensity = 3.4;
    if (this._cool) this._cool.intensity = 0.34;
    if (this._lobbyGlow) this._lobbyGlow.intensity = 0;
    for (const L of this._lobbyLights) L.light.intensity = 0;
    for (const m of this._lobbyTrofferMats) m.mat.color.setRGB(0.05, 0.04, 0.025);
    if (this._officeDust) this._officeDust.visible = true;
    for (const p of this._streamPapers) p.mesh.visible = false;
    if (this._chair) {
      this._chair.position.set(-1.05, 0, -0.2);
      this._chair.rotation.set(0, 0.12, 0);
    }
    this._animateOfficePapers(0);
    this._animateOfficeDust(0);
    this._cleanupFallFx();
  }

  _ensureFallDebris() {
    if (this._debris) return;
    const g = this.game;
    if (!g.scene) return;
    const rng = mulberry32(4242);
    const group = new THREE.Group();
    group.name = 'intro-debris';
    const tileMat = new THREE.MeshStandardMaterial({ color: 0xd9d2bd, roughness: 0.95, side: THREE.DoubleSide, emissive: 0x4a4026, emissiveIntensity: 0.14 });
    const tileGeo = new THREE.PlaneGeometry(0.36, 0.36);
    this._fallTiles = [];
    for (let i = 0; i < 16; i++) {
      const m = new THREE.Mesh(tileGeo, tileMat);
      group.add(m);
      const ang = rng() * TAU;
      let rad = 1.15 + rng() * 1.9;
      if (Math.hypot(Math.cos(ang) * rad - 1.15, Math.sin(ang) * rad - 0.85) < 0.95) rad += 1.0;
      this._fallTiles.push({
        mesh: m, ang, rad,
        startY: 2.5 + rng() * 0.75, driftX: (rng() - 0.5) * 1.3, driftZ: (rng() - 0.5) * 1.3,
        rx: (rng() - 0.5) * 5.5, rz: (rng() - 0.5) * 5.5, seeded: rng(), delay: rng() * 0.55,
      });
    }
    const paperGeo = new THREE.PlaneGeometry(0.17, 0.24);
    this._fallPapers = [];
    for (let i = 0; i < 12; i++) {
      const mat = this._paperMats[i % this._paperMats.length];
      const m = new THREE.Mesh(paperGeo, mat);
      group.add(m);
      const ang = rng() * TAU;
      let rad = 0.85 + rng() * 1.5;
      if (Math.hypot(Math.cos(ang) * rad - 1.15, Math.sin(ang) * rad - 0.85) < 0.8) rad += 0.9;
      this._fallPapers.push({
        mesh: m, ang, rad, startY: 2.05 + rng() * 0.95,
        driftX: (rng() - 0.5) * 0.9, driftZ: (rng() - 0.5) * 0.9,
        rx: (rng() - 0.5) * 7, rz: (rng() - 0.5) * 7, delay: rng() * 0.7, spin: 0.9 + rng() * 1.8,
      });
    }
    this._debris = group;

    const count = 56;
    const pos = new Float32Array(count * 3);
    this._landDustParts = [];
    for (let i = 0; i < count; i++) {
      const a = rng() * TAU;
      const r = 0.3 + rng() * 1.6;
      this._landDustParts.push({ dx: Math.cos(a) * r, dz: Math.sin(a) * r, up: 0.05 + rng() * 0.55, s: rng() });
      pos[i * 3 + 1] = -50;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.PointsMaterial({
      map: (g.textures && g.textures.glow) || null, color: 0xffe6a8, size: 0.1, sizeAttenuation: true,
      transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
    });
    this._landDust = new THREE.Points(geo, mat);
    this._landDust.frustumCulled = false;
  }

  _cleanupFallFx() {
    const g = this.game;
    if (this._debris && g.scene) g.scene.remove(this._debris);
    if (this._landDust && g.scene) g.scene.remove(this._landDust);
    if (this._debris) this._debris.visible = false;
    if (this._landDust) {
      this._landDust.visible = false;
      this._landDust.material.opacity = 0;
    }
  }

  _updateFallDebris(tl, time) {
    if (!this._debris) return;
    const s = this._spawn;
    const fallEnd = FALL;
    if (this._fallTiles) {
      for (const p of this._fallTiles) {
        const local = Math.max(0, tl - p.delay * 0.4);
        const k = clamp(local / (fallEnd * 0.86 + p.seeded * 0.5), 0, 1);
        const e = Math.pow(k, 1.65);
        const x = s.x + Math.cos(p.ang) * p.rad + p.driftX * e + Math.sin(k * 4 + p.ang) * 0.18 * (1 - k);
        const z = s.z + Math.sin(p.ang) * p.rad + p.driftZ * e;
        const y = Math.max(0.035, p.startY - (p.startY - 0.035) * e);
        p.mesh.position.set(x, y, z);
        p.mesh.rotation.set(p.rx * k + Math.sin(time * 1.3 + p.ang) * 0.2, p.ang + k * 2.2, p.rz * k);
      }
    }
    if (this._fallPapers) {
      for (const p of this._fallPapers) {
        const local = Math.max(0, tl - p.delay * 0.5);
        const k = clamp(local / (fallEnd * 1.25 + p.delay), 0, 1);
        const e = Math.pow(k, 1.45);
        const x = s.x + Math.cos(p.ang) * p.rad * (1 - 0.2 * e) + Math.sin(k * 5 + p.ang) * 0.3 + p.driftX * e;
        const z = s.z + Math.sin(p.ang) * p.rad * (1 - 0.2 * e) + Math.cos(k * 4 + p.ang) * 0.3 + p.driftZ * e;
        const y = Math.max(0.02, p.startY - (p.startY - 0.015) * e + Math.sin(k * 7 + p.ang) * 0.12 * (1 - k));
        p.mesh.position.set(x, y, z);
        p.mesh.rotation.set(p.rx * k + p.ang, p.ang + p.spin * k * 2.2, p.rz * k);
      }
    }
    const ld = this._landDust;
    if (ld) {
      const db = clamp((tl - FALL) / 1.5, 0, 1);
      const active = tl >= FALL && db < 1;
      ld.visible = active;
      if (active) {
        const arr = ld.geometry.attributes.position.array;
        for (let i = 0; i < this._landDustParts.length; i++) {
          const p = this._landDustParts[i];
          const d = db * (0.35 + p.s * 0.65);
          arr[i * 3] = s.x + p.dx * Math.pow(d, 0.6) * 2.3;
          arr[i * 3 + 1] = 0.05 + p.up * Math.sin(Math.PI * Math.min(1, db * 1.05)) + p.s * 0.12 * db;
          arr[i * 3 + 2] = s.z + p.dz * Math.pow(d, 0.6) * 2.3;
        }
        ld.geometry.attributes.position.needsUpdate = true;
        ld.material.opacity = (1 - db) * 0.8 * smoothstep(0, 0.12, db);
      }
    }
  }

  _buildRealRoom() {
    this._built = true;
    const scene = new THREE.Scene();
    this.scene = scene;
    scene.background = new THREE.Color(0x090807);
    scene.fog = new THREE.Fog(0x0a0907, 5.5, 13);

    const plasterTex = makeTex(512, 512, (ctx, w, h) => {
      ctx.fillStyle = '#d7d0c1';
      ctx.fillRect(0, 0, w, h);
      let s = 77;
      const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
      for (let i = 0; i < 90; i++) {
        const x = rnd() * w, y = rnd() * h, r = 20 + rnd() * 80;
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        const dark = rnd() > 0.5;
        g.addColorStop(0, dark ? 'rgba(120,108,92,0.07)' : 'rgba(255,250,238,0.08)');
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.fillRect(x - r, y - r, r * 2, r * 2);
      }
      noiseSpeckle(ctx, w, h, 4200, 'rgba(90,82,70,0.1)', 2.2);
      noiseSpeckle(ctx, w, h, 1800, 'rgba(255,252,244,0.12)', 1.6);
      // faint vertical scuffs and roller marks
      for (let i = 0; i < 26; i++) {
        ctx.fillStyle = `rgba(110,100,86,${0.025 + rnd() * 0.04})`;
        ctx.fillRect(rnd() * w, rnd() * h * 0.7, 2 + rnd() * 10, 60 + rnd() * 220);
      }
    }, 2.4, 1.4);

    const woodTex = makeTex(512, 512, (ctx, w, h) => {
      const planks = 5;
      const pw = w / planks;
      const shades = ['#5a4029', '#4d3521', '#63472d', '#523a25', '#5e432b'];
      for (let p = 0; p < planks; p++) {
        ctx.fillStyle = shades[p % shades.length];
        ctx.fillRect(p * pw, 0, pw, h);
        let s = 900 + p * 31;
        const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
        for (let i = 0; i < 70; i++) {
          ctx.strokeStyle = `rgba(${rnd() > 0.5 ? '30,20,12' : '150,115,80'},${0.04 + rnd() * 0.1})`;
          ctx.lineWidth = 0.6 + rnd() * 1.6;
          const x = p * pw + rnd() * pw;
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.bezierCurveTo(x + (rnd() - 0.5) * 14, h * 0.33, x + (rnd() - 0.5) * 18, h * 0.66, x + (rnd() - 0.5) * 10, h);
          ctx.stroke();
        }
        // occasional cross joints
        for (let j = 0; j < 2; j++) {
          const y = rnd() * h;
          ctx.fillStyle = 'rgba(14,9,5,0.55)';
          ctx.fillRect(p * pw, y, pw, 3);
        }
        ctx.fillStyle = 'rgba(10,7,4,0.75)';
        ctx.fillRect(p * pw, 0, 3, h);
      }
    }, 2.2, 2.2);

    const woodMat = new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.5, metalness: 0.0, envMapIntensity: 0.4 });
    const wallMat = new THREE.MeshStandardMaterial({ map: plasterTex, roughness: 0.94, metalness: 0.0, color: 0xe8e2d6 });
    const ceilMat = new THREE.MeshStandardMaterial({ map: plasterTex, roughness: 0.96, color: 0xcfc9bc });
    const trimMat = new THREE.MeshStandardMaterial({ color: 0xd9d3c6, roughness: 0.55, metalness: 0.0 });

    const box = (w, h, d, mat, x, y, z, ry = 0, rx = 0, rz = 0, parent = scene) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      m.position.set(x, y, z);
      m.rotation.set(rx, ry, rz);
      parent.add(m);
      return m;
    };

    // Room shell: floor, ceiling, three plaster walls. The fourth wall (-Z) is
    // the shader wall that can tear open.
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(4.7, 4.5), woodMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, 0, 0.3);
    scene.add(floor);
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(4.7, 4.5), ceilMat);
    ceil.rotation.x = Math.PI / 2;
    ceil.position.set(0, 2.72, 0.3);
    scene.add(ceil);
    const lw = new THREE.Mesh(new THREE.PlaneGeometry(4.5, 2.72), wallMat);
    lw.rotation.y = Math.PI / 2;
    lw.position.set(-2.35, 1.36, 0.3);
    scene.add(lw);
    const rw = new THREE.Mesh(new THREE.PlaneGeometry(4.5, 2.72), wallMat);
    rw.rotation.y = -Math.PI / 2;
    rw.position.set(2.35, 1.36, 0.3);
    scene.add(rw);
    const fw = new THREE.Mesh(new THREE.PlaneGeometry(4.7, 2.72), wallMat);
    fw.rotation.y = Math.PI;
    fw.position.set(0, 1.36, 2.5);
    scene.add(fw);

    // Tearing wall: a subdivided shader plane that bulges, cracks and finally
    // opens onto a real miniature Lobby corridor waiting behind it.
    this._wallMat = new THREE.ShaderMaterial({
      vertexShader: REAL_WALL_VERT,
      fragmentShader: REAL_WALL_FRAG,
      uniforms: {
        uMap: { value: plasterTex },
        uTear: { value: 0 },
        uBulge: { value: 0 },
        uTime: { value: 0 },
      },
    });
    const backWall = new THREE.Mesh(new THREE.PlaneGeometry(4.7, 2.72, 32, 20), this._wallMat);
    backWall.position.set(0, 1.36, -1.9);
    scene.add(backWall);

    this._buildLobbySet(scene);
    this._buildDustAndPapers(scene);

    // The sick yellow Lobby light spilling through the opening into the office.
    this._lobbyGlow = new THREE.PointLight(0xffd47a, 0, 11, 1.8);
    this._lobbyGlow.position.set(0.05, 1.5, -2.35);
    scene.add(this._lobbyGlow);

    // Lighting: warm ceiling lamp + bankers lamp, cool night fill from camera side.
    const hemi = new THREE.HemisphereLight(0x8d9ab8, 0x2a2118, 0.24);
    scene.add(hemi);
    const cool = new THREE.DirectionalLight(0x7f96c8, 0.34);
    cool.position.set(-1.6, 2.2, 2.4);
    scene.add(cool);
    this._cool = cool;
    const ceilLamp = new THREE.PointLight(0xffcb98, 2.9, 9, 2);
    ceilLamp.position.set(0.2, 1.98, 0.35);
    scene.add(ceilLamp);
    this._ceilLight = ceilLamp;

    // Ceiling fixture: flush warm dome.
    box(0.42, 0.045, 0.42, new THREE.MeshStandardMaterial({ color: 0xbdb6a8, roughness: 0.5, metalness: 0.3 }), 0.2, 2.695, 0.35);
    const dome = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.2, 0.07, 20), new THREE.MeshStandardMaterial({
      color: 0xfff0d2, emissive: 0xffd9a6, emissiveIntensity: 2.4, roughness: 0.4,
    }));
    dome.position.set(0.2, 2.65, 0.35);
    scene.add(dome);
    this._domeMat = dome.material;

    // Skirting boards.
    box(4.7, 0.13, 0.03, trimMat, 0, 0.065, -1.875);
    box(0.03, 0.13, 4.5, trimMat, -2.335, 0.065, 0.3);
    box(0.03, 0.13, 4.5, trimMat, 2.335, 0.065, 0.3);

    // Contact shadows and wall-base grime: cheap baked AO so the room stops
    // looking like flat-shaded boxes.
    const radialShadow = makeTex(128, 128, (ctx, w, h) => {
      const g = ctx.createRadialGradient(w / 2, h / 2, w * 0.06, w / 2, h / 2, w * 0.5);
      g.addColorStop(0, 'rgba(0,0,0,0.92)');
      g.addColorStop(0.5, 'rgba(0,0,0,0.55)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    });
    radialShadow.wrapS = radialShadow.wrapT = THREE.ClampToEdgeWrapping;
    const stripShadow = makeTex(64, 64, (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, 'rgba(0,0,0,0)');
      g.addColorStop(0.62, 'rgba(0,0,0,0.35)');
      g.addColorStop(1, 'rgba(0,0,0,0.85)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    });
    stripShadow.wrapS = stripShadow.wrapT = THREE.ClampToEdgeWrapping;
    const shadowMat = (tex, opacity = 0.7) => new THREE.MeshBasicMaterial({ map: tex, color: 0x000000, transparent: true, opacity, depthWrite: false, fog: false });
    const floorShadow = (w, d, x, z, opacity = 0.62, tex = radialShadow) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), shadowMat(tex, opacity));
      m.rotation.x = -Math.PI / 2;
      m.position.set(x, 0.007, z);
      scene.add(m);
      return m;
    };
    floorShadow(2.1, 1.25, -1.18, -0.92, 0.72);          // desk pool
    floorShadow(0.95, 0.95, -1.05, -0.18, 0.5);           // chair
    floorShadow(0.95, 1.0, 1.86, -0.85, 0.55);            // cabinet
    floorShadow(0.95, 0.9, -1.86, 0.65, 0.5);             // stacked boxes
    floorShadow(0.55, 0.55, 2.0, 0.45, 0.42);             // bin
    // Long soft strip along the skirting so the floor meets the wall with dirt.
    floorShadow(4.7, 0.42, 0, -1.72, 0.42, stripShadow);
    floorShadow(0.42, 4.5, -2.12, 0.3, 0.34, stripShadow);
    floorShadow(0.42, 4.5, 2.12, 0.3, 0.34, stripShadow);
    floorShadow(4.7, 0.42, 0, 2.28, 0.34, stripShadow);
    // Grime creeping up the walls from the skirting.
    const grimeMat = new THREE.MeshBasicMaterial({ map: stripShadow, color: 0x000000, transparent: true, opacity: 0.3, depthWrite: false, fog: false });
    const grime = (w, x, z, ry) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, 0.42), grimeMat);
      m.position.set(x, 0.21, z);
      m.rotation.y = ry;
      scene.add(m);
    };
    grime(4.7, 0, -1.868, 0);
    grime(4.5, -2.348, 0.3, Math.PI / 2);
    grime(4.5, 2.348, 0.3, -Math.PI / 2);
    grime(4.7, 0, 2.498, Math.PI);

    // Door on the right of the back wall.
    const doorWoodTex = makeTex(256, 512, (ctx, w, h) => {
      ctx.fillStyle = '#5c3e24';
      ctx.fillRect(0, 0, w, h);
      let s = 17;
      const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
      for (let i = 0; i < 120; i++) {
        ctx.strokeStyle = `rgba(${rnd() > 0.5 ? '30,18,9' : '150,105,62'},${0.06 + rnd() * 0.1})`;
        ctx.lineWidth = 1 + rnd() * 2;
        const x = rnd() * w;
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.bezierCurveTo(x + (rnd() - 0.5) * 16, h * 0.35, x + (rnd() - 0.5) * 16, h * 0.7, x + (rnd() - 0.5) * 10, h); ctx.stroke();
      }
      // Four recessed panels with soft edge shading.
      const panels = [[0.14, 0.08, 0.72, 0.36], [0.14, 0.52, 0.72, 0.38]];
      for (const [px, py, pw, ph] of panels) {
        const x = px * w, y = py * h, ww = pw * w, hh = ph * h;
        ctx.fillStyle = 'rgba(20,11,5,0.5)';
        ctx.fillRect(x, y, ww, hh);
        ctx.fillStyle = 'rgba(108,76,46,0.55)';
        ctx.fillRect(x + 7, y + 7, ww - 14, hh - 14);
        ctx.fillStyle = 'rgba(20,11,5,0.45)';
        ctx.fillRect(x, y, ww, 6);
        ctx.fillRect(x, y, 6, hh);
      }
    });
    const doorMat = new THREE.MeshStandardMaterial({ map: doorWoodTex, roughness: 0.58, metalness: 0.0 });
    box(0.98, 2.1, 0.07, doorMat, 1.32, 1.05, -1.855);
    box(0.085, 2.2, 0.11, trimMat, 0.8, 1.1, -1.85);
    box(0.085, 2.2, 0.11, trimMat, 1.84, 1.1, -1.85);
    box(1.13, 0.09, 0.11, trimMat, 1.32, 2.19, -1.85);
    const brass = new THREE.MeshStandardMaterial({ color: 0xb6934e, roughness: 0.28, metalness: 0.85 });
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.038, 14, 10), brass);
    knob.position.set(0.95, 1.02, -1.8);
    scene.add(knob);
    box(0.045, 0.12, 0.012, brass, 0.95, 1.02, -1.812);

    // Framed calendar / notice and a light switch.
    const paperTex = makeTex(256, 320, (ctx, w, h) => {
      ctx.fillStyle = '#efe9d8';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#8f3325';
      ctx.fillRect(0, 0, w, 54);
      ctx.fillStyle = '#efe3c9';
      ctx.font = 'bold 30px Georgia, serif';
      ctx.fillText('OCTOBER', 22, 38);
      ctx.strokeStyle = 'rgba(60,52,40,0.4)';
      ctx.lineWidth = 1;
      for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 7; c++) {
          ctx.strokeRect(16 + c * 32, 74 + r * 42, 32, 42);
          ctx.fillStyle = 'rgba(52,46,36,0.55)';
          ctx.font = '14px Arial, sans-serif';
          ctx.fillText(String(r * 7 + c + 1), 24 + c * 32, 100 + r * 42);
        }
      }
      ctx.fillStyle = 'rgba(190,40,30,0.35)';
      ctx.beginPath(); ctx.arc(16 + 4 * 32 + 16, 74 + 2 * 42 + 21, 15, 0, TAU); ctx.fill();
    });
    const frameMat = new THREE.MeshStandardMaterial({ color: 0x3a2a1c, roughness: 0.5 });
    box(0.56, 0.7, 0.03, frameMat, -1.22, 1.72, -1.875);
    const cal = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.63), new THREE.MeshStandardMaterial({ map: paperTex, roughness: 0.9 }));
    cal.position.set(-1.22, 1.72, -1.857);
    scene.add(cal);
    const switchMat = new THREE.MeshStandardMaterial({ color: 0xe4dfd2, roughness: 0.45 });
    box(0.09, 0.13, 0.02, switchMat, 2.02, 1.26, -1.885);
    box(0.035, 0.05, 0.02, switchMat, 2.02, 1.26, -1.872);

    // Filing cabinet against the right wall, clear of the tearing wall.
    const cabMat = new THREE.MeshStandardMaterial({ color: 0x6f766a, roughness: 0.48, metalness: 0.35 });
    const cabDark = new THREE.MeshStandardMaterial({ color: 0x4c5248, roughness: 0.5, metalness: 0.35 });
    const card = new THREE.MeshStandardMaterial({ color: 0x8a6a44, roughness: 0.9 });
    const cab = new THREE.Group();
    cab.position.set(1.98, 0, -0.85);
    cab.rotation.y = -Math.PI / 2;
    scene.add(cab);
    box(0.52, 1.32, 0.6, cabMat, 0, 0.66, 0, 0, 0, 0, cab);
    for (let d = 0; d < 3; d++) {
      box(0.46, 0.36, 0.02, cabDark, 0, 0.26 + d * 0.41, 0.31, 0, 0, 0, cab);
      box(0.16, 0.025, 0.03, brass, 0, 0.34 + d * 0.41, 0.33, 0, 0, 0, cab);
    }
    // Cardboard box on top of the cabinet.
    box(0.42, 0.3, 0.42, card, 0.02, 1.47, 0, 0.18, 0, 0, cab);
    box(0.44, 0.012, 0.07, new THREE.MeshStandardMaterial({ color: 0xb59a6a, roughness: 0.7 }), 0.02, 1.624, 0, 0.18, 0, 0, cab);

    // Desk on the left with monitor, keyboard, mug, papers and a bankers lamp.
    const deskMat = new THREE.MeshStandardMaterial({ color: 0x4c3624, roughness: 0.55 });
    const deskDark = new THREE.MeshStandardMaterial({ color: 0x2e2015, roughness: 0.6 });
    box(1.55, 0.055, 0.74, deskMat, -1.18, 0.755, -0.95);
    box(0.06, 0.73, 0.66, deskDark, -1.9, 0.365, -0.95);
    box(0.06, 0.73, 0.66, deskDark, -0.46, 0.365, -0.95);
    box(1.42, 0.5, 0.04, deskDark, -1.18, 0.44, -0.6);
    // monitor
    box(0.26, 0.025, 0.18, deskDark, -1.05, 0.795, -1.1);
    box(0.05, 0.24, 0.05, deskDark, -1.05, 0.92, -1.12);
    box(0.66, 0.42, 0.035, new THREE.MeshStandardMaterial({ color: 0x0d0e10, roughness: 0.35 }), -1.05, 1.18, -1.06, 0, -0.06);
    const screenTex = makeTex(256, 160, (ctx, w, h) => {
      ctx.fillStyle = '#0a1220'; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#16283f'; ctx.fillRect(0, 0, w, 22);
      ctx.fillStyle = '#27456b'; ctx.fillRect(16, 40, 120, 8);
      ctx.fillStyle = '#1e3552'; ctx.fillRect(16, 58, 180, 6); ctx.fillRect(16, 74, 150, 6); ctx.fillRect(16, 90, 200, 6);
      ctx.fillStyle = '#c9a34a'; ctx.fillRect(16, 112, 64, 22);
      ctx.fillStyle = '#3d6ea3'; ctx.fillRect(92, 112, 52, 22);
    });
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.36), new THREE.MeshBasicMaterial({ map: screenTex, fog: false }));
    screen.position.set(-1.05, 1.18, -1.04);
    screen.rotation.x = -0.06;
    scene.add(screen);
    box(0.44, 0.022, 0.15, new THREE.MeshStandardMaterial({ color: 0x18191b, roughness: 0.6 }), -1.05, 0.795, -0.72, 0, 0, 0.0);
    // papers, mug
    const paperMat = new THREE.MeshStandardMaterial({ color: 0xece6d6, roughness: 0.9 });
    box(0.24, 0.008, 0.32, paperMat, -0.62, 0.787, -0.78, 0.24);
    box(0.22, 0.006, 0.3, paperMat, -0.66, 0.793, -0.8, -0.12);
    const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.04, 0.095, 16), new THREE.MeshStandardMaterial({ color: 0xd8d2c4, roughness: 0.35 }));
    mug.position.set(-1.58, 0.83, -0.72);
    scene.add(mug);
    // bankers lamp
    const lampMetal = new THREE.MeshStandardMaterial({ color: 0x8c6b34, roughness: 0.3, metalness: 0.8 });
    box(0.16, 0.025, 0.12, lampMetal, -1.82, 0.795, -1.12);
    box(0.022, 0.3, 0.022, lampMetal, -1.82, 0.94, -1.12);
    const shadeMat = new THREE.MeshStandardMaterial({ color: 0x1f5b3a, emissive: 0xffb968, emissiveIntensity: 0.55, roughness: 0.5 });
    const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.13, 0.12, 16, 1, true, 0, Math.PI), shadeMat);
    shade.position.set(-1.74, 1.12, -1.06);
    shade.rotation.set(0.35, 0.5, 0);
    shade.material.side = THREE.DoubleSide;
    scene.add(shade);
    const deskLight = new THREE.PointLight(0xffb470, 3.4, 4.6, 2);
    deskLight.position.set(-1.7, 1.02, -1.0);
    scene.add(deskLight);
    this._deskLight = deskLight;
    // chair (a group so knocks and the pull can rattle it)
    const chair = new THREE.Group();
    chair.position.set(-1.05, 0, -0.2);
    chair.rotation.y = 0.12;
    scene.add(chair);
    this._chair = chair;
    const chairMat = new THREE.MeshStandardMaterial({ color: 0x26282c, roughness: 0.85 });
    box(0.46, 0.055, 0.46, chairMat, 0, 0.47, 0, 0, 0, 0, chair);
    box(0.44, 0.48, 0.05, chairMat, 0, 0.74, 0.22, 0, -0.08, 0, chair);
    box(0.04, 0.46, 0.04, deskDark, -0.2, 0.23, -0.18, 0, 0, 0, chair);
    box(0.04, 0.46, 0.04, deskDark, 0.2, 0.23, -0.18, 0, 0, 0, chair);
    box(0.04, 0.46, 0.04, deskDark, -0.2, 0.23, 0.18, 0, 0, 0, chair);
    box(0.04, 0.46, 0.04, deskDark, 0.2, 0.23, 0.18, 0, 0, 0, chair);

    // Stacked boxes and a water cooler jug near the camera side for depth.
    box(0.6, 0.46, 0.52, card, -1.86, 0.23, 0.65, 0.2);
    box(0.46, 0.36, 0.42, new THREE.MeshStandardMaterial({ color: 0x97774f, roughness: 0.9 }), -1.84, 0.64, 0.62, -0.15);
    box(0.5, 0.012, 0.08, new THREE.MeshStandardMaterial({ color: 0xb59a6a, roughness: 0.7 }), -1.86, 0.464, 0.65, 0.2);
    const bin = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.14, 0.4, 16, 1, true), new THREE.MeshStandardMaterial({ color: 0x30343a, roughness: 0.6, metalness: 0.4, side: THREE.DoubleSide }));
    bin.position.set(2.0, 0.2, 0.45);
    scene.add(bin);

    // A soft pool of light on the floor from the ceiling fixture (cheap glow).
    const glowTex = makeTex(128, 128, (ctx, w, h) => {
      const g = ctx.createRadialGradient(w / 2, h / 2, 2, w / 2, h / 2, w / 2);
      g.addColorStop(0, 'rgba(255,232,190,0.55)');
      g.addColorStop(1, 'rgba(255,232,190,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    });
    glowTex.wrapS = glowTex.wrapT = THREE.ClampToEdgeWrapping;
    const glow = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.6), new THREE.MeshBasicMaterial({ map: glowTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
    glow.rotation.x = -Math.PI / 2;
    glow.position.set(0.2, 0.012, 0.35);
    scene.add(glow);
  }

  _buildLobbySet(scene) {
    const T = this.game.textures || {};
    const group = new THREE.Group();
    group.name = 'mini-lobby';
    scene.add(group);
    this._lobbySet = group;
    const clone = (tex, rx, ry, mirror = false) => {
      if (!tex) return null;
      const c = tex.clone();
      c.wrapS = c.wrapT = mirror ? THREE.MirroredRepeatWrapping : THREE.RepeatWrapping;
      c.repeat.set(rx, ry);
      c.needsUpdate = true;
      return c;
    };
    const wallMat = (rx, ry) => {
      const map = clone(T.wall?.base, rx, ry, true);
      return new THREE.MeshStandardMaterial({
        color: 0xffffff, map,
        normalMap: clone(T.wall?.normal, rx, ry, true),
        roughnessMap: clone(T.wall?.rough, rx, ry, true),
        roughness: 1, metalness: 0,
        emissive: 0x8a6c1e, emissiveMap: map, emissiveIntensity: 0.3,
        fog: false, envMapIntensity: 0.25,
      });
    };
    const carpetMap = clone(T.carpet?.albedo, 2.4, 7.6);
    const carpetMat = new THREE.MeshStandardMaterial({
      map: carpetMap, color: 0xffffff,
      normalMap: clone(T.carpet?.normal, 2.4, 7.6),
      roughnessMap: clone(T.carpet?.rough, 2.4, 7.6),
      roughness: 0.97, metalness: 0,
      emissive: 0x6a5520, emissiveMap: carpetMap, emissiveIntensity: 0.2,
      fog: false,
    });
    const ceilMap = clone(T.ceiling?.map, 2.0, 6.3);
    const ceilMat = new THREE.MeshStandardMaterial({
      map: ceilMap,
      normalMap: clone(T.ceiling?.normal, 2.0, 6.3),
      roughnessMap: clone(T.ceiling?.rough, 2.0, 6.3),
      roughness: 1, metalness: 0,
      emissive: 0x4f421c, emissiveMap: ceilMap, emissiveIntensity: 0.26,
      fog: false,
    });
    const trimMat = new THREE.MeshStandardMaterial({ color: 0xe3dcc4, roughness: 0.7, emissive: 0x4a4430, emissiveIntensity: 0.4, fog: false });
    const gridMat = new THREE.MeshStandardMaterial({ color: 0xcfc7ad, roughness: 0.55, emissive: 0x55503c, emissiveIntensity: 0.35, fog: false });
    const darkMat = new THREE.MeshBasicMaterial({ color: 0x0b0905, fog: false });
    const glowTex = T.glow || null;

    const mesh = (geo, mat, x, y, z, rx = 0, ry = 0, rz = 0) => {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(x, y, z);
      m.rotation.set(rx, ry, rz);
      group.add(m);
      return m;
    };
    const boxM = (w, h, d, mat, x, y, z) => mesh(new THREE.BoxGeometry(w, h, d), mat, x, y, z);

    // Corridor shell: 3.8 m wide, 2.9 m high, from just behind the wall to 14 m deep.
    mesh(new THREE.PlaneGeometry(3.8, 12.0), carpetMat, 0, 0.002, -7.95, -Math.PI / 2);
    mesh(new THREE.PlaneGeometry(3.8, 12.0), ceilMat, 0, 2.9, -7.95, Math.PI / 2);
    mesh(new THREE.PlaneGeometry(12.0, 2.9), wallMat(5.4, 1.4), -1.9, 1.45, -7.95, 0, Math.PI / 2);
    mesh(new THREE.PlaneGeometry(12.0, 2.9), wallMat(5.4, 1.4), 1.9, 1.45, -7.95, 0, -Math.PI / 2);
    mesh(new THREE.PlaneGeometry(3.8, 2.9), wallMat(1.9, 1.4), 0, 1.45, -13.95);
    // Baseboards.
    boxM(0.05, 0.15, 12.0, trimMat, -1.865, 0.075, -7.95);
    boxM(0.05, 0.15, 12.0, trimMat, 1.865, 0.075, -7.95);

    // Ceiling T-bar grid.
    boxM(0.035, 0.02, 12.0, gridMat, 0, 2.885, -7.95);
    for (let z = -2.95; z > -13.6; z -= 2.0) boxM(3.8, 0.02, 0.035, gridMat, 0, 2.885, z);

    // Doorways into the deeper maze: one in the far wall, one in the right wall.
    mesh(new THREE.PlaneGeometry(1.05, 2.1), darkMat, 0.3, 1.05, -13.93);
    boxM(0.1, 2.22, 0.06, trimMat, -0.27, 1.11, -13.9);
    boxM(0.1, 2.22, 0.06, trimMat, 0.87, 1.11, -13.9);
    boxM(1.24, 0.1, 0.06, trimMat, 0.3, 2.19, -13.9);
    mesh(new THREE.PlaneGeometry(1.05, 2.1), darkMat, 1.88, 1.05, -6.7, 0, -Math.PI / 2);
    boxM(0.06, 2.22, 0.1, trimMat, 1.85, 1.11, -7.27);
    boxM(0.06, 2.22, 0.1, trimMat, 1.85, 1.11, -6.13);
    boxM(0.06, 0.1, 1.24, trimMat, 1.85, 2.19, -6.7);

    // Fluorescent troffers with HDR diffusers, halo sprites and point lights.
    const trofferDefs = [
      { x: -0.55, z: -3.5, base: 4.4, seed: 1.3 },
      { x: 0.55, z: -6.3, base: 3.8, seed: 2.9 },
      { x: -0.55, z: -9.1, base: 3.2, seed: 4.1 },
      { x: 0.55, z: -11.9, base: 2.6, seed: 5.6 },
    ];
    for (const d of trofferDefs) {
      boxM(0.76, 0.05, 1.28, trimMat, d.x, 2.875, d.z);
      const diffMap = clone(T.diffuser, 1, 2);
      const diffMat = new THREE.MeshBasicMaterial({ map: diffMap, color: new THREE.Color(1.55, 1.3, 0.8), fog: false });
      mesh(new THREE.PlaneGeometry(0.58, 1.08), diffMat, d.x, 2.84, d.z, Math.PI / 2);
      this._lobbyTrofferMats.push({ mat: diffMat, seed: d.seed });
      if (glowTex) {
        const sm = new THREE.SpriteMaterial({ map: glowTex, color: 0xffd98a, transparent: true, opacity: 0.3, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
        const sp = new THREE.Sprite(sm);
        sp.position.set(d.x, 2.55, d.z);
        sp.scale.set(1.8, 1.25, 1);
        group.add(sp);
      }
      const light = new THREE.PointLight(0xffe09a, 0, 12, 1.65);
      light.position.set(d.x, 2.5, d.z);
      group.add(light);
      this._lobbyLights.push({ light, base: d.base, seed: d.seed });
    }
    // Warm depth haze so the corridor glows yellow from the office.
    if (glowTex) {
      const haze = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xffcc66, transparent: true, opacity: 0.16, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
      haze.position.set(0.05, 1.65, -11.2);
      haze.scale.set(5.4, 4.4, 1);
      group.add(haze);
    }

    // Paper sheets riding the wind down the corridor toward the tear.
    if (!this._paperMats.length) {
      this._paperMats = [0, 1, 2].map((v) => new THREE.MeshStandardMaterial({
        map: makePaperTexture(v + 1), color: 0xf2ecdc, roughness: 0.92, side: THREE.DoubleSide,
        emissive: 0x9a8a62, emissiveIntensity: 0.5, fog: false,
      }));
    }
    const rng = mulberry32(5521);
    const paperGeo = new THREE.PlaneGeometry(0.21, 0.297);
    for (let i = 0; i < 26; i++) {
      const mat = this._paperMats[i % this._paperMats.length] || new THREE.MeshStandardMaterial({ color: 0xeee8d8, side: THREE.DoubleSide, roughness: 0.9, fog: false });
      const m = new THREE.Mesh(paperGeo, mat);
      m.visible = false;
      group.add(m);
      this._streamPapers.push({
        mesh: m, seeded: rng(), speed: 0.11 + rng() * 0.09, phase: rng(), spin: rng() * TAU,
        radius: 0.35 + rng() * 0.95, spinRate: 2.4 + rng() * 3.2,
      });
    }
  }

  _buildDustAndPapers(scene) {
    const T = this.game.textures || {};
    // Paper materials from three typed-page variants (the Lobby set may have built them already).
    if (!this._paperMats.length) {
      this._paperMats = [0, 1, 2].map((v) => {
        const tex = makePaperTexture(v + 1);
        return new THREE.MeshStandardMaterial({ map: tex, color: 0xf2ecdc, roughness: 0.92, side: THREE.DoubleSide, emissive: 0x9a8a62, emissiveIntensity: 0.5, fog: false });
      });
    }

    // Dust motes floating in the office air (later pulled into the hole).
    const count = 240;
    const rng = mulberry32(6011);
    const pos = new Float32Array(count * 3);
    this._officeDustBases = [];
    for (let i = 0; i < count; i++) {
      const base = {
        x: (rng() - 0.5) * 4.2,
        y: 0.15 + rng() * 2.4,
        z: -1.8 + rng() * 4.1,
        seed: rng(),
      };
      this._officeDustBases.push(base);
      pos[i * 3] = base.x; pos[i * 3 + 1] = base.y; pos[i * 3 + 2] = base.z;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const dustMat = new THREE.PointsMaterial({
      map: T.glow || null, color: 0xe9ddc2, size: 0.02, sizeAttenuation: true,
      transparent: true, opacity: 0.3, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
    });
    this._officeDust = new THREE.Points(geo, dustMat);
    this._officeDust.frustumCulled = false;
    scene.add(this._officeDust);

    // Loose papers: 16 on the carpet, 5 on the desk.
    const paperGeo = new THREE.PlaneGeometry(0.21, 0.297);
    const prng = mulberry32(7711);
    const homes = [];
    let guard = 0;
    while (homes.length < 16 && guard++ < 300) {
      const x = -1.35 + prng() * 2.7;
      const z = -1.58 + prng() * 2.15;
      if (x < -0.32 && z < -0.42) continue;
      if (Math.hypot(x + 1.05, z + 0.2) < 0.5) continue;
      homes.push({ x, y: 0.013 + homes.length * 0.0002, z });
    }
    const deskSpots = [[-0.76, -1.05], [-1.38, -0.88], [-0.95, -0.68], [-1.64, -0.95], [-0.8, -0.9]];
    for (const [x, z] of deskSpots) homes.push({ x, y: 0.795, z });
    for (let i = 0; i < homes.length; i++) {
      const h = homes[i];
      const mat = this._paperMats[i % this._paperMats.length];
      const m = new THREE.Mesh(paperGeo, mat);
      const yaw = prng() * TAU;
      m.position.set(h.x, h.y, h.z);
      m.rotation.set(-Math.PI / 2, 0, yaw);
      scene.add(m);
      this._papers.push({ mesh: m, hx: h.x, hy: h.y, hz: h.z, yaw, seed: prng(), start: 14.0 + prng() * 2.4 });
    }
  }

  // ---- intro timeline helpers & office animation ---------------------------

  _tearAt(t) {
    if (t < 12.9) return 0;
    let k = 0.12 * smoothstep(12.9, 14.6, t)
      + 0.09 * smoothstep(14.7, 16.6, t)
      + 0.34 * smoothstep(16.6, 20.6, t)
      + 0.31 * smoothstep(20.6, 23.1, t)
      + 0.14 * smoothstep(23.1, 24.5, t);
    k += 0.012 * Math.sin(t * 34) * smoothstep(12.9, 14.0, t) * (1 - smoothstep(24.0, 24.6, t));
    return clamp(k, 0, 1);
  }

  _bulgeAt(t) {
    if (t < 3.8) return 0;
    let b = 0.26 * smoothstep(3.8, 8.0, t) + 0.035 * Math.sin(t * 1.7) * smoothstep(3.8, 6.0, t);
    for (const [t0, amp] of KNOCKS) {
      if (t >= t0) b += amp * 0.58 * Math.exp(-(t - t0) * 4.2) * (1 - Math.exp(-(t - t0) * 30));
    }
    b += 0.45 * smoothstep(12.6, 14.8, t);
    b *= 0.25 + 0.75 * (1 - smoothstep(13.4, 18.5, t));
    return clamp(b, 0, 2.2);
  }

  _knockAt(t) {
    let k = 0;
    for (const [t0, amp] of KNOCKS) if (t >= t0) k += amp * Math.exp(-(t - t0) * 9);
    return k;
  }

  _captionAt(t) {
    if (t < 0.55) return '';
    if (t < 4.7) return '02:14 AM. SIXTH FLOOR. EVERYONE ELSE WENT HOME.';
    if (t < 8.0) return 'THE HUM IS COMING FROM BEHIND THE WALL.';
    if (t < 12.1) return 'SOMETHING KNOCKS BACK.';
    if (t < 15.9) return 'IT IS NOT KNOCKING FROM THE HALL.';
    if (t < 19.8) return "THE WALL ISN'T BREAKING. IT'S OPENING.";
    if (t < 22.7) return 'OLD CARPET. WET WALLPAPER. FLUORESCENT LIGHT.';
    if (t < 26.5) return 'IT PULLS.';
    return '';
  }

  _flashAt(t) {
    let f = 0;
    const bloom = (at, w, amp) => Math.exp(-Math.pow((t - at) / w, 2)) * amp;
    f = Math.max(f, bloom(4.5, 0.07, 0.1), bloom(8.26, 0.07, 0.09), bloom(10.7, 0.07, 0.08),
      bloom(12.55, 0.07, 0.09), bloom(16.9, 0.06, 0.08), bloom(22.4, 0.08, 0.14), bloom(24.35, 0.1, 0.22));
    if (t > 26.55) f = Math.max(f, smoothstep(26.55, 27.25, t));
    return clamp(f, 0, 1);
  }

  _stutter(tm, seed) {
    const a = Math.sin(tm * 41.3 + seed * 7.1) * Math.sin(tm * 13.7 + seed * 2.9);
    if (a > 0.34) return 0.4;
    if (Math.sin(tm * 67.1 + seed) > 0.87) return 0.22;
    return 1;
  }

  _animateOfficePapers(t) {
    for (const p of this._papers) {
      const m = p.mesh;
      const k = clamp((t - p.start) / 2.4, 0, 1);
      if (t < p.start) {
        m.visible = true;
        const near = Math.max(0, 1 - Math.hypot(p.hx - HOLE.x, p.hz - HOLE.z) / 2.2);
        const lift = 0.008 * Math.max(0, this._knockAt(t) - 0.15) * near;
        m.position.set(p.hx, p.hy + lift, p.hz);
        m.rotation.set(-Math.PI / 2 + lift * 4, 0, p.yaw);
        continue;
      }
      if (k >= 1) { m.visible = false; m.position.y = -50; continue; }
      m.visible = true;
      const ease = k * k * (3 - 2 * k);
      const ang = p.seed * TAU + k * (5.5 + p.seed * 5.0);
      const rad = (0.22 + 0.55 * p.seed) * Math.sin(Math.PI * Math.min(1, k * 1.04)) * (1 - 0.45 * k);
      const x = lerp(p.hx, HOLE.x, ease) + Math.cos(ang) * rad;
      const y = lerp(p.hy, HOLE.y, ease) + Math.sin(ang) * rad * 0.75 + 0.22 * Math.sin(Math.PI * k) * (0.4 + p.seed);
      const z = lerp(p.hz, HOLE.z + 0.08, Math.pow(k, 1.3));
      m.position.set(x, y, z);
      m.rotation.set(-Math.PI / 2 + k * (5.5 + p.seed * 3), k * (7.5 + p.seed * 2), p.yaw + k * 6.2);
      m.scale.setScalar(1 - 0.25 * smoothstep(0.75, 1, k));
    }
  }

  _animateOfficeDust(t) {
    const pts = this._officeDust;
    if (!pts) return;
    const arr = pts.geometry.attributes.position.array;
    const bases = this._officeDustBases;
    for (let i = 0; i < bases.length; i++) {
      const b = bases[i];
      let x = b.x + Math.sin(t * 0.31 + b.seed * 40) * 0.12;
      let y = b.y + Math.sin(t * 0.23 + b.seed * 17) * 0.07;
      let z = b.z + Math.cos(t * 0.27 + b.seed * 23) * 0.12;
      const ts = 14.6 + b.seed * 2.0;
      const k = clamp((t - ts) / 2.6, 0, 1);
      if (k >= 1) {
        y = -50;
      } else if (k > 0) {
        const ease = k * k * (3 - 2 * k);
        const ang = b.seed * TAU + k * (6 + b.seed * 5);
        const rad = (0.18 + b.seed * 0.5) * Math.sin(Math.PI * Math.min(1, k * 1.03)) * (1 - 0.4 * k);
        x = lerp(x, HOLE.x, ease) + Math.cos(ang) * rad;
        y = lerp(y, HOLE.y, ease) + Math.sin(ang) * rad * 0.8;
        z = lerp(z, HOLE.z + 0.1, Math.pow(k, 1.35));
      }
      arr[i * 3] = x; arr[i * 3 + 1] = y; arr[i * 3 + 2] = z;
    }
    pts.geometry.attributes.position.needsUpdate = true;
    pts.material.opacity = 0.26 + 0.26 * smoothstep(14.0, 18.0, t);
  }

  _animateLobby(t, time, tearK) {
    const openK = smoothstep(0.03, 0.75, tearK);
    for (let i = 0; i < this._lobbyLights.length; i++) {
      const L = this._lobbyLights[i];
      const flick = openK > 0.005 ? this._stutter(time, L.seed) : 0;
      L.light.intensity = L.base * openK * flick * (0.9 + 0.1 * Math.sin(time * 27 + i));
    }
    for (const d of this._lobbyTrofferMats) {
      const k = openK * this._stutter(time, d.seed);
      d.mat.color.setRGB(1.55 * k, 1.3 * k, 0.8 * k);
    }
    for (const p of this._streamPapers) {
      const vis = openK > 0.01;
      p.mesh.visible = vis;
      if (!vis) continue;
      p.mesh.material.emissiveIntensity = 0.5 + 0.25 * openK;
      const u = ((t * p.speed + p.phase) % 1 + 1) % 1;
      const z = lerp(-9.8, -1.98, u);
      const ang = p.spin + u * TAU * 1.6 + t * 0.6;
      const rad = p.radius * (0.3 + 0.7 * Math.sin(Math.PI * u));
      const x = clamp(HOLE.x + Math.cos(ang) * rad, -1.68, 1.68);
      const y = clamp(1.2 + Math.sin(ang) * rad * 0.6 + 0.2 * Math.sin(u * 5 + p.phase * 9), 0.15, 2.65);
      p.mesh.position.set(x, y, z);
      p.mesh.rotation.set(t * p.spinRate + p.phase * 6, t * p.spinRate * 0.7, u * 5 + p.spin);
      p.mesh.scale.setScalar(0.78 + 0.3 * Math.sin(Math.PI * u));
    }
  }

  _cueOffice(t) {
    const a = this.game.audio;
    if (!a) return;
    const ev = this._events;
    const hit = (key, at, fn) => { if (!ev.has(key) && t >= at) { ev.add(key); fn(); } };
    hit('step1', 1.5, () => a.playStep('walk', false));
    hit('step2', 2.9, () => a.playStep('walk', false));
    hit('step3', 4.35, () => a.playStep('walk', false));
    hit('step4', 5.85, () => a.playStep('walk', false));
    hit('step5', 7.25, () => a.playStep('walk', false));
    hit('creak1', 0.35, () => a.playCreak(-0.3, 0.35));
    hit('static1', 4.48, () => a.cue('static', { gain: 0.28 }));
    for (let i = 0; i < KNOCKS.length; i++) {
      const [at, amp] = KNOCKS[i];
      hit(`knock${i}`, at, () => a.cue('knock', { gain: 0.5 + amp * 0.85, rate: 0.92 + ((i * 7) % 5) * 0.035, reverb: 0.3 }));
    }
    hit('static2', 8.42, () => a.cue('static', { gain: 0.3 }));
    hit('static3', 10.76, () => a.cue('static', { gain: 0.32 }));
    hit('rumble1', 11.9, () => a.cue('rumble', { gain: 0.65, reverb: 0.1 }));
    hit('static4', 12.6, () => a.cue('static', { gain: 0.38 }));
    hit('rip1', 13.1, () => a.cue('tear', { gain: 0.7, rate: 1.08, reverb: 0.25 }));
    hit('rip2', 14.85, () => a.cue('tear', { gain: 0.95, reverb: 0.25 }));
    hit('rumble2', 15.6, () => a.cue('rumble', { gain: 0.8, reverb: 0.1 }));
    hit('rip3', 16.65, () => a.cue('tear', { gain: 0.85, rate: 0.94, reverb: 0.25 }));
    hit('static5', 17.3, () => a.cue('static', { gain: 0.35 }));
    hit('riser1', 18.2, () => a.cue('riser', { gain: 0.72, reverb: 0.3 }));
    hit('rip4', 20.8, () => a.cue('tear', { gain: 1.0, rate: 0.88, reverb: 0.25 }));
    hit('riser2', 21.9, () => a.cue('riser', { gain: 0.85, reverb: 0.3 }));
    hit('whoosh1', 22.3, () => a.playWhoosh(0.62));
    hit('tear5', 23.45, () => a.cue('tear', { gain: 0.95, rate: 1.15, reverb: 0.25 }));
    hit('whoosh2', 23.8, () => a.playWhoosh(0.55));
    hit('whoosh3', 24.9, () => a.playWhoosh(1.08));
    hit('static6', 26.2, () => a.cue('static', { gain: 0.5 }));
    hit('whoosh4', 26.7, () => a.playWhoosh(1.25));
    hit('pullHit', 27.15, () => a.playWhoosh(0.42));
  }

  // ---- first sighting ------------------------------------------------------

  // How far the Hound can safely dart before a wall, prop or the Manila Room.
  _safeDartDistance(hx, hz, dx, dz, maxD = 2.7) {
    const w = this.game.world;
    if (!w) return 0;
    let safe = 0;
    const pos = { x: 0, z: 0 };
    const len = Math.hypot(dx, dz) || 1;
    const ux = dx / len;
    const uz = dz / len;
    for (let d = 0.15; d <= maxD + 0.001; d += 0.15) {
      const tx = hx + ux * d;
      const tz = hz + uz * d;
      if (w.zoneAt(tx, tz) === 'manila') break;
      pos.x = tx; pos.z = tz;
      w.resolveCircle(pos, 0.42);
      if (Math.hypot(pos.x - tx, pos.z - tz) > 0.04) break;
      if (!w.hasLOS(hx, hz, tx, tz, true)) break;
      safe = d;
    }
    return safe;
  }

  startSighting(data) {
    const g = this.game;
    this.mode = 'sighting';
    this.active = true;
    this.ownScene = false;
    this.t = 0;
    this._tl = 0;
    this._events.clear();
    const d0 = Math.max(0.5, Math.hypot(data.hx - g.player.x, data.hz - g.player.z));
    const ux = (data.hx - g.player.x) / d0, uz = (data.hz - g.player.z) / d0;
    this._sighting = {
      hx: data.hx, hz: data.hz,
      playerX: g.player.x, playerZ: g.player.z,
      yaw0: g.yaw, pitch0: g.pitch,
      fov0: g.camera.fov || 72,
      houndYaw: data.houndYaw,
      dartX: data.dartX ?? 1, dartZ: data.dartZ ?? 0,
      dartDist: this._safeDartDistance(data.hx, data.hz, data.dartX ?? 1, data.dartZ ?? 0, 2.7),
      d0, ux, uz,
      push: clamp(d0 - 2.7, 0.35, 6.2),
      ok: true,
    };
    g.keys.clear();
    g.crouch = false;
    g.ears = false;
    g.breach.hold = 0;
    g._el.hud.classList.add('hidden');
    if (g._el.lockhint) g._el.lockhint.classList.add('hidden');
    this.setOverlay({ cam: 'REC · LOBBY CAM · 02:47 AM', cap: 'ENTITY 8 — THE HOUND', skip: true, flash: 0, title: '', sub: '' });
    g.audio.playHound('howl', { x: data.hx, y: 1.2, z: data.hz }, { gain: 0.9 });
  }

  _updateSighting(dt, time) {
    const g = this.game;
    const h = g.hound;
    const sd = this._sighting;
    if (!h || !sd) { this._finishSighting(true); return; }
    const t = this.t;
    const ev = this._events;
    const PUSH_END = 1.55;
    const REAR_START = 1.45;
    const REAR_END = 2.15;
    const DART_START = 2.62;
    const DART_END = 3.24;
    const BACK_START = 2.74;
    const END = 4.05;

    // ---- Hound performance ----
    let hx = sd.hx, hz = sd.hz;
    const dartK = smoothstep(DART_START, DART_END, t);
    if (t >= DART_START) {
      const dd = sd.dartDist ?? 0;
      hx = sd.hx + sd.dartX * dd * dartK;
      hz = sd.hz + sd.dartZ * dd * dartK;
    }
    const rootYaw = sd.houndYaw + dartK * 1.05;
    const rise = smoothstep(REAR_START, REAR_END, t);
    const rearT = 0.05 + 0.88 * rise * (1 - 0.72 * dartK);
    let jawT = 0.2 + 0.74 * smoothstep(1.5, 2.2, t) + 0.05 * Math.sin(time * 19) * rise * (1 - dartK);
    if (t >= DART_START) jawT = lerp(jawT, 1.0, dartK);
    const tw1 = Math.exp(-Math.pow((t - 0.82) * 9, 2));
    const tw2 = Math.exp(-Math.pow((t - 1.24) * 11, 2));
    const tw3 = Math.exp(-Math.pow((t - 2.08) * 10, 2));
    h.x = hx; h.z = hz;
    h.root.position.set(hx, 0, hz);
    h.root.rotation.y = rootYaw;
    h.root.visible = t < DART_END + 0.05;
    h.model.update(dt, time, {
      speed: 0,
      rear: rearT,
      jaw: jawT,
      headYaw: Math.sin(time * 1.25) * 0.06 + (tw1 - tw2) * 0.35 + tw3 * 0.22 * (1 - dartK),
      headPitch: 0.20 - 0.02 * rise + 0.02 * dartK,
      lunge: 0.2 * rise * (1 - dartK) + 0.75 * dartK,
      attacking: false,
    });
    h.model.root.position.set(hx, 0, hz);
    h.model.root.rotation.y = rootYaw;
    h.distance = Math.hypot(sd.playerX - hx, sd.playerZ - hz);

    // ---- Camera: long push-in along the corridor, low handheld drift ----
    const backK = smoothstep(BACK_START, END - 0.12, t);
    const pushK = smoothstep(0.0, PUSH_END, t) * (1 - backK);
    const camX = sd.playerX + sd.ux * sd.push * pushK;
    const camZ = sd.playerZ + sd.uz * sd.push * pushK;
    const dread = smoothstep(REAR_START, REAR_END, t) * (1 - smoothstep(DART_END - 0.1, DART_END + 0.3, t));
    const camY = 1.62 - 0.07 * pushK + Math.sin(time * 1.5) * 0.007 - 0.02 * dread;

    h.headPosition(_tmpH);
    _tmpH.y -= 0.06;
    const follow = 1 - smoothstep(DART_START + 0.05, DART_START + 0.32, t);
    const aimX = lerp(sd.hx, _tmpH.x, follow);
    const aimY = lerp(1.05, _tmpH.y, follow);
    const aimZ = lerp(sd.hz, _tmpH.z, follow);
    const yawT = Math.atan2(-(aimX - camX), -(aimZ - camZ));
    const pitchT = Math.atan2(aimY - camY, Math.max(0.4, Math.hypot(aimX - camX, aimZ - camZ))) - 0.01;
    let dy = yawT - sd.yaw0;
    dy = Math.atan2(Math.sin(dy), Math.cos(dy));
    g.yaw = sd.yaw0 + dy * (1 - backK);
    g.pitch = lerp(pitchT, sd.pitch0, backK);
    const wobYaw = Math.sin(time * 0.9) * 0.010 + (Math.sin(time * 23) * 0.005 + Math.sin(time * 41) * 0.003) * dread;
    const wobPitch = Math.sin(time * 1.3 + 0.8) * 0.008 + Math.sin(time * 29) * 0.006 * dread;
    const roll = Math.sin(time * 0.7) * 0.006 + 0.018 * dread * Math.sin(time * 37) + 0.03 * smoothstep(DART_START, DART_START + 0.18, t) * (1 - backK);
    g.camera.position.set(camX, camY, camZ);
    g.camera.rotation.set(g.pitch + wobPitch, g.yaw + wobYaw, roll);
    g._updateForwardVec();

    const kick = Math.exp(-Math.pow((t - DART_START) / 0.12, 2));
    const fov = lerp(lerp(sd.fov0, 44, smoothstep(0.05, PUSH_END, t)), sd.fov0, backK) + 3 * kick;
    if (Math.abs(g.camera.fov - fov) > 0.02) { g.camera.fov = fov; g.camera.updateProjectionMatrix(); }

    // ---- Audio and overlay beats ----
    if (t >= 0.78 && !ev.has('snarl')) { ev.add('snarl'); g.audio.playHound('snarl', { x: sd.hx, y: 1.1, z: sd.hz }); }
    if (t >= REAR_START + 0.02 && !ev.has('rise')) { ev.add('rise'); g.audio.playHound('growl', { x: sd.hx, y: 1.2, z: sd.hz }, { state: 'eyelock' }); }
    if (t >= DART_START && !ev.has('shriek')) {
      ev.add('shriek');
      g.audio.playHound('shriek', { x: sd.hx + sd.dartX * 0.6, y: 1.0, z: sd.hz + sd.dartZ * 0.6 });
      g.audio.playHound('step', { x: sd.hx, y: 0.1, z: sd.hz }, { speed: 3 });
      g.flash = Math.max(g.flash, 0.16);
      g.flashColor = [0.9, 0.86, 0.72];
      g.shake = Math.max(g.shake, 0.42);
    }
    if (t >= BACK_START + 0.3 && !ev.has('cap2')) {
      ev.add('cap2');
      this.setOverlay({ cam: 'REC · LOBBY CAM · 02:47 AM', cap: 'IT KNOWS YOU ARE HERE.', skip: true });
    }
    if (t >= DART_START && t < DART_END) {
      g.flash = Math.max(g.flash, 0.035 + 0.03 * Math.sin(time * 60));
    }

    if (t >= END) this._finishSighting(false);
  }

  _finishSighting(skipped) {
    const g = this.game;
    const sd = this._sighting;
    const h = g.hound;
    this.active = false;
    this.mode = null;
    this._sighting = null;
    g.camera.fov = 72;
    g.camera.updateProjectionMatrix();
    if (h && sd) {
      const pos = { x: sd.hx, z: sd.hz };
      g.world.resolveCircle(pos, 0.42);
      h.x = pos.x; h.z = pos.z;
      h.yaw = Math.atan2(g.player.x - h.x, g.player.z - h.z);
      h.activated = true;
      h.root.visible = true;
      h.root.position.set(h.x, 0, h.z);
      h.root.rotation.y = h.yaw;
      // It withdraws into the dark first, then stalks in again after the howl.
      h.state = 'retreat';
      h.retreatTimer = 2.6;
      h.retreatPicked = false;
      h.speed = 0;
      h.waypoints = [];
      h.repathTimer = 0;
      h.idleTimer = 0;
      h.lostTimer = 0;
      h.gaze = 0; h.gazeHold = 0;
      h.gazeImmune = 4.5;
      h.finalChase = false;
      h.distance = Math.hypot(g.player.x - h.x, g.player.z - h.z);
      h.debugLabel = 'retreat (after sighting)';
    }
    g.yaw = sd ? sd.yaw0 : g.yaw;
    g.pitch = sd ? sd.pitch0 : g.pitch;
    g.syncCameraImmediate();
    this.setOverlay({ show: false });
    g._el.hud.classList.remove('hidden');
    g.state = 'playing';
    g.last = performance.now();
    g.houndTriggered = true;
    g.houndCooldown = 0;
    g.updateLockHint();
    g.toast(skipped ? 'IT IS OUT THERE. IT KNOWS YOU ARE HERE.' : 'IT MELTS BACK INTO THE DARK. IT KNOWS YOU ARE HERE.', { kind: 'danger', duration: 5000 });
    g.updateHud(0.016, true);
  }

  // ---- intro update --------------------------------------------------------

  update(dt, time) {
    if (!this.active) return;
    this.t += dt;
    if (this.mode === 'intro') this._updateIntro(dt, time);
    else if (this.mode === 'sighting') this._updateSighting(dt, time);
  }

  _updateIntro(dt, time) {
    if (this._phase === 'office') {
      this._updateOffice(this.t, time);
    } else {
      this._tl += dt;
      this._updateFall(time);
    }
  }

  _updateOffice(t, time) {
    const g = this.game;
    const cam = this.camera;
    this._cueOffice(t);

    const tearK = this._tearAt(t);
    const bulge = this._bulgeAt(t);
    const knock = this._knockAt(t);
    const pull = smoothstep(21.2, 24.2, t);

    if (this._wallMat) {
      this._wallMat.uniforms.uTear.value = tearK;
      this._wallMat.uniforms.uBulge.value = bulge;
      this._wallMat.uniforms.uTime.value = time;
    }
    this._animateOfficePapers(t);
    this._animateOfficeDust(t);
    this._animateLobby(t, time, tearK);

    // Office lights: ballast flutter on knocks, then the lamps die.
    let ceilFlick = 1;
    for (const [t0, dur] of [[4.4, 0.4], [8.18, 0.5], [10.58, 0.55], [12.43, 0.6], [14.05, 0.68]]) {
      if (t > t0 && t < t0 + dur) ceilFlick *= 0.25 + 0.65 * Math.abs(Math.sin((t - t0) * 38));
    }
    if (t > 15.2) {
      const k = smoothstep(15.2, 17.4, t);
      ceilFlick = k >= 1 ? 0 : (1 - k) * (0.35 + 0.65 * Math.abs(Math.sin(t * 41)));
    }
    if (this._ceilLight) this._ceilLight.intensity = 2.9 * Math.max(0, ceilFlick);
    if (this._domeMat) this._domeMat.emissiveIntensity = 2.4 * Math.max(0.03, ceilFlick);
    let deskFlick = 1;
    if (t > 11.9) {
      deskFlick = Math.max(0, 1 - smoothstep(11.9, 13.1, t)) * (0.55 + 0.45 * Math.abs(Math.sin(t * 33)));
    }
    if (this._deskLight) this._deskLight.intensity = 3.4 * deskFlick;
    if (this._cool) this._cool.intensity = 0.34 * (1 - 0.82 * tearK) * (1 - 0.45 * smoothstep(15, 18.5, t));
    if (this._lobbyGlow) {
      this._lobbyGlow.intensity = 10.5 * smoothstep(0.03, 0.72, tearK) * (0.9 + 0.1 * Math.sin(t * 27)) * (1 + 0.5 * pull);
    }
    // Chair rattles on every knock and drags toward the wall during the pull.
    if (this._chair) {
      const r = knock + pull * 0.9;
      this._chair.position.set(-1.05 + Math.sin(t * 53) * 0.012 * r, 0, -0.2 + pull * 0.16 + Math.cos(t * 47) * 0.02 * r);
      this._chair.rotation.set(Math.sin(t * 61) * 0.015 * r, 0.12 + Math.sin(t * 43) * 0.07 * r, Math.sin(t * 57) * 0.03 * r);
    }

    // ---- camera: approach, lean in, get pulled through and spun into the Lobby ----
    const walkK = smoothstep(1.2, 8.0, t);
    let px = lerp(0.14, 0.035, walkK);
    let pz = lerp(1.86, 0.95, walkK);
    pz = lerp(pz, 0.72, smoothstep(8.0, 13.2, t));
    pz = lerp(pz, 0.34, smoothstep(13.2, 17.6, t));
    pz = lerp(pz, 0.05, smoothstep(17.6, 21.8, t));
    pz = lerp(pz, -0.82, pull * pull);
    const plunge = smoothstep(24.2, 25.7, t);
    pz = lerp(pz, -4.9, plunge);
    px = lerp(px, HOLE.x, smoothstep(20.5, 24.4, t));
    let py = 1.58;
    const bobA = (1 - smoothstep(7.4, 8.6, t)) * smoothstep(1.0, 1.9, t);
    if (walkK > 0 && bobA > 0.001) {
      const ph = t * 6.9;
      py += Math.abs(Math.sin(ph)) * 0.018 * bobA - 0.007 * bobA;
      px += Math.sin(ph) * 0.018 * bobA;
    }
    py = lerp(py, 1.35, smoothstep(21.5, 24.3, t));
    if (t > 24.2) {
      const wh = smoothstep(24.2, 25.0, t);
      py += Math.sin(t * 7.5) * 0.05 * wh;
      px += Math.sin(t * 5.1) * 0.13 * wh;
    }
    const shakeAmp = 0.0032 + 0.003 * smoothstep(8, 13, t) + knock * 0.013 + smoothstep(22, 24, t) * 0.045 + (t > 24.2 ? 0.055 : 0);
    px += (Math.sin(t * 39.1) + 0.5 * Math.sin(t * 61.7)) * shakeAmp;
    py += (Math.sin(t * 43.7 + 1.3) + 0.5 * Math.sin(t * 71.3)) * shakeAmp;

    const inside = smoothstep(23.6, 24.8, t);
    const tx = lerp(HOLE.x, Math.sin(t * 2.3) * 0.15, inside);
    const ty = lerp(1.36 + 0.04 * Math.sin(t * 1.2), 2.15 + 0.35 * Math.sin(t * 2.1), inside);
    const tz = lerp(HOLE.z, -9.5, inside);
    let yaw = Math.atan2(-(tx - px), -(tz - pz));
    let pitch = Math.atan2(ty - py, Math.max(0.4, Math.hypot(tx - px, tz - pz)));
    yaw += Math.sin(t * 0.83) * 0.012 + Math.sin(t * 0.41 + 1.2) * 0.01 + Math.sin(t * 47.3) * shakeAmp * 0.9;
    pitch += Math.sin(t * 0.67 + 0.4) * 0.008 + Math.cos(t * 53.1) * shakeAmp * 0.8;
    let roll = Math.sin(t * 0.9) * 0.006 + Math.sin(t * 37.1) * shakeAmp * 0.5;
    roll += smoothstep(22.4, 24.3, t) * (0.2 + 0.14 * Math.sin(t * 6.3));
    if (t > 24.0) {
      const spinK = smoothstep(24.0, 27.4, t);
      roll += spinK * (1.15 + 0.75 * Math.sin(t * 1.7 + 0.5));
      pitch += spinK * 0.25 * Math.sin(t * 2.3);
      yaw += spinK * 0.32 * Math.sin(t * 1.9 + 1.0);
    }
    const fov = 62 + 4 * smoothstep(13.5, 21.5, t) + 16 * smoothstep(21.8, 24.6, t) + 12 * smoothstep(24.6, 26.8, t);
    cam.position.set(px, py, pz);
    cam.rotation.set(pitch, yaw, roll);
    if (Math.abs(cam.fov - fov) > 0.01) {
      cam.fov = fov;
      cam.updateProjectionMatrix();
    }

    g.fadeValue = 1 - smoothstep(0, 1.9, t);
    if (t >= T_SWITCH) {
      this._enterFall(time);
      return;
    }
    const camTxt = tearK > 0.5 && Math.sin(t * 19) > 0.35 ? 'REC · SIGNAL UNSTABLE' : 'REC · OFFICE 6B · 02:14 AM';
    this.setOverlay({ cam: camTxt, cap: this._captionAt(t), skip: true, flash: this._flashAt(t), title: '', sub: '' });
  }

  _enterFall(time) {
    const g = this.game;
    this._phase = 'fall';
    this._tl = 0;
    this.ownScene = false;
    if (this._wallMat) {
      this._wallMat.uniforms.uTear.value = 1;
      this._wallMat.uniforms.uBulge.value = 0;
    }
    if (this._lobbyGlow) this._lobbyGlow.intensity = 0;
    for (const L of this._lobbyLights) L.light.intensity = 0;
    if (this._officeDust) this._officeDust.visible = false;
    for (const p of this._papers) { p.mesh.visible = false; p.mesh.position.y = -50; }
    for (const p of this._streamPapers) p.mesh.visible = false;
    this._ensureFallDebris();
    if (this._debris) {
      this._debris.visible = true;
      if (g.scene) g.scene.add(this._debris);
    }
    if (this._landDust) {
      this._landDust.visible = false;
      if (g.scene) g.scene.add(this._landDust);
    }
    g.fadeColor = [0.02, 0.016, 0.012];
    g.fadeValue = 0;
    g.flash = 1;
    g.flashColor = [1, 0.9, 0.62];
    g.camera.fov = 84;
    g.camera.updateProjectionMatrix();
    this._landed = false;
    g.audio.cue('static', { gain: 0.5 });
    g.audio.playWhoosh(0.58);
    // Set the Lobby camera now so this frame already renders the fall.
    this._updateFall(time);
  }

  _updateFall(time) {
    const g = this.game;
    const s = this._spawn;
    const camG = g.camera;
    const tl = this._tl;
    g.fadeValue = 0;
    g.fadeColor = [0, 0, 0];
    let px = s.x, py = 1.62, pz = s.z, yaw = s.yaw, pitch = 0.015, roll = 0;
    let flashOverlay = 0;
    let fov = 72;

    if (tl < FALL) {
      const e = clamp(tl / FALL, 0, 1);
      const es = Math.pow(e, 1.55);
      px = lerp(s.x - 1.15, s.x, smoothstep(0, 1, e));
      pz = lerp(s.z - 0.85, s.z, smoothstep(0, 1, e));
      py = lerp(2.68, 0.36, es);
      const tum = 1 - e;
      yaw = s.yaw + tum * (1.9 + 1.4 * Math.cos(e * 6.8 + 0.4));
      pitch = lerp(0.62, 0.2, e) + Math.sin(e * 8.8) * 0.34 * tum;
      roll = lerp(1.05, 0.64, e) + Math.sin(e * 6.4 + 0.5) * 0.62 * tum;
      fov = lerp(84, 76, e);
      flashOverlay = Math.pow(1 - Math.min(1, tl / 0.9), 2.1);
      if (tl > 0.3 && !this._events.has('fallWhoosh')) {
        this._events.add('fallWhoosh');
        g.audio.playWhoosh(0.36);
      }
    } else if (tl < FALL + 0.3) {
      const k = (tl - FALL) / 0.3;
      px = s.x; pz = s.z;
      py = 0.36 + 0.12 * Math.sin(k * Math.PI);
      yaw = s.yaw; pitch = 0.2; roll = lerp(0.64, 0.95, k);
      fov = 76;
      flashOverlay = 0.42 * (1 - k);
    } else if (tl < FALL + LIE) {
      const k = (tl - FALL) / LIE;
      const kk = smoothstep(0, 1, k);
      px = s.x; pz = s.z;
      py = lerp(0.36, 0.33, kk) + 0.004 * Math.sin(time * 3.1);
      yaw = s.yaw + Math.sin(k * Math.PI) * 0.06;
      pitch = lerp(0.2, 0.26, kk) + 0.015 * Math.sin(time * 1.7);
      roll = lerp(0.95, 1.06, kk) - smoothstep(0.72, 1, k) * 0.22;
      fov = lerp(76, 72, kk);
    } else if (tl < FALL + LIE + RISE) {
      const k = clamp((tl - FALL - LIE) / RISE, 0, 1);
      const kk = smoothstep(0, 1, k);
      px = s.x; pz = s.z;
      py = lerp(0.33, 1.62, kk) + Math.sin(k * Math.PI * 2) * 0.018;
      yaw = s.yaw;
      pitch = lerp(0.26, 0.015, kk) + Math.sin(k * Math.PI) * 0.05;
      roll = lerp(0.84, 0, Math.pow(k, 0.8)) + Math.sin(k * Math.PI * 2) * 0.035 * (1 - k);
      fov = 72;
      if (!this._events.has('riseCue') && k > 0.02) {
        this._events.add('riseCue');
        g.audio.cue('push', { gain: 0.9 });
      }
      if (!this._events.has('riseStep1') && k > 0.42) { this._events.add('riseStep1'); g.audio.playStep('crouch', false); }
      if (!this._events.has('riseStep2') && k > 0.78) { this._events.add('riseStep2'); g.audio.playStep('walk', false); }
    } else {
      const ks = tl - (FALL + LIE + RISE);
      const kk = smoothstep(0, 1, ks / SETTLE);
      px = s.x; pz = s.z;
      py = 1.62 + Math.sin(time * 1.8) * 0.006;
      yaw = s.yaw + Math.sin(time * 0.41) * 0.022 * kk;
      pitch = 0.015 + Math.sin(ks * Math.PI) * 0.012 + Math.sin(time * 0.7) * 0.004;
      roll = Math.sin(time * 0.5) * 0.004;
      fov = 72;
    }
    const shakeEnv = tl >= FALL ? Math.max(0, 1 - (tl - FALL) / 0.7) : 0;
    if (shakeEnv > 0.001) {
      const a = 0.07 * shakeEnv * shakeEnv;
      px += Math.sin(time * 57.1) * a;
      py += Math.sin(time * 63.7 + 1.1) * a * 0.8;
      roll += Math.sin(time * 49.3) * a * 0.5;
    }
    camG.position.set(px, py, pz);
    camG.rotation.set(pitch, yaw, roll);
    if (Math.abs(camG.fov - fov) > 0.01) {
      camG.fov = fov;
      camG.updateProjectionMatrix();
    }

    if (!this._landed && tl >= FALL) {
      this._landed = true;
      g.shake = 1.0;
      g.flash = 0.5;
      g.flashColor = [1, 0.9, 0.66];
      g.audio.cue('impact', { gain: 1.0 });
      g.audio.playStep('sprint', true);
      g.audio.cue('tinnitus', { gain: 0.5 });
    }
    this._updateFallDebris(tl, time);

    let title = '', sub = '', cap = '', titleBig = false;
    let camTxt = 'REC · SIGNAL LOST';
    if (tl >= FALL) {
      camTxt = 'REC · LEVEL 0';
      if (tl < FALL + LIE + 0.5) cap = 'THE FLOOR IS CARPET. IT GOES ON FOREVER.';
      else if (tl < T_TITLE - T_SWITCH) cap = 'YOU ARE NOT IN THE OFFICE ANYMORE.';
    }
    if (tl >= T_TITLE - T_SWITCH) {
      title = 'LEVEL 0';
      sub = 'THE LOBBY';
      cap = 'FIND THE FLICKERING WALL.';
      titleBig = true;
      camTxt = 'REC · LEVEL 0';
      if (!this._events.has('titleCue')) {
        this._events.add('titleCue');
        g.audio.fadeToExplore();
        g.audio.cue('rumble', { gain: 0.3 });
      }
    }
    if (tl >= T_UNTITLE - T_SWITCH) { title = ''; sub = ''; cap = ''; }
    const hiding = tl >= T_OVERLAY_OUT - T_SWITCH;
    this.setOverlay({ show: !hiding, cam: camTxt, cap, title, sub, skip: true, flash: flashOverlay, titleBig });
    if (tl >= T_END - T_SWITCH) this._finishIntro(false);
  }

  _finishIntro(skipped) {
    const g = this.game;
    this.active = false;
    this.ownScene = false;
    this.mode = null;
    this._phase = null;
    this.camera.fov = 62;
    this.camera.updateProjectionMatrix();
    if (this._wallMat) {
      this._wallMat.uniforms.uTear.value = 0;
      this._wallMat.uniforms.uBulge.value = 0;
    }
    if (this._lobbyGlow) this._lobbyGlow.intensity = 0;
    for (const L of this._lobbyLights) L.light.intensity = 0;
    this._cleanupFallFx();
    this.setOverlay({ show: false, flash: 0, cam: '', cap: '', title: '', sub: '' });
    if (g.audio && g.audio.fadeToExplore) g.audio.fadeToExplore();
    g.enterFromIntro(!!skipped);
  }

  skip() {
    if (!this.active) return;
    if (this.mode === 'intro') this._finishIntro(true);
    else if (this.mode === 'sighting') this._finishSighting(true);
  }

  // Used by the ending sequence for letterboxed titles while the camera is still live.
  clear() {
    this.active = false;
    this.mode = null;
    this.ownScene = false;
    this._sighting = null;
    this.setOverlay({ show: false });
  }
}
