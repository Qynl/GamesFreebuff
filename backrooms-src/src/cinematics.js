import * as THREE from 'three';
import { clamp, lerp, smoothstep, damp, TAU } from './core/utils.js';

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
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const REAL_WALL_FRAG = /* glsl */ `
  uniform sampler2D uMap;
  uniform float uTear;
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
    vec2 e = p / vec2(0.95, 1.12);
    float r = length(e);
    float ang = atan(e.y, e.x);
    float nA = noise2(e * vec2(2.2, 1.8) + 4.0);
    float nB = noise2(e * vec2(8.5, 2.6) + 9.0);
    float grow = smoothstep(0.0, 0.92, t);
    float edgeR = (0.03 + 0.84 * grow) * (1.0 + 0.38 * (nA - 0.5) + 0.27 * (nB - 0.5));
    edgeR += 0.035 * sin(t * 61.0) * grow * (1.0 - smoothstep(0.85, 1.0, t));
    float d = r - edgeR;
    if (d < -0.012) discard;

    vec3 col = texture2D(uMap, uv * vec2(4.7, 2.72) / 1.9).rgb;
    vec2 q = (uv - 0.5) * vec2(4.7, 2.72);
    vec2 l1 = q - vec2(0.35, 0.85);
    vec2 l2 = q - vec2(-1.25, -0.35);
    float lum = 0.26 + 0.66 * exp(-dot(l1, l1) * 0.42) + 0.34 * exp(-dot(l2, l2) * 0.6);
    lum *= 0.95 + 0.05 * sin(uTime * 52.0) * step(0.94, hash21(vec2(floor(uTime * 12.0), 2.0)));
    col *= vec3(1.03, 0.965, 0.87) * lum;

    // Crumbled ring, peeled paint lip and hairline fractures as the wall gives.
    float ring = smoothstep(0.2, 0.012, d);
    float crackN = abs(noise2(vec2(ang * 7.0, 1.3)) - 0.5) + abs(noise2(e * 9.0) - 0.5) * 0.5;
    float cracks = smoothstep(0.085, 0.0, crackN) * smoothstep(0.55, 0.02, d) * step(0.03, t);
    col = mix(col, vec3(0.74, 0.71, 0.62) * (0.45 + 0.6 * lum), ring * (0.3 + 0.4 * grow) * step(0.02, t));
    col *= 1.0 - 0.6 * cracks;
    // The wallpaper's sick yellow light spilling out through the tear.
    float spill = exp(-max(d, 0.0) * 6.5) * grow;
    col += vec3(0.95, 0.74, 0.3) * spill * (0.3 + 0.16 * sin(uTime * 37.0) * grow);
    // Thin bright torn lip: raw gypsum with a yellow inner glow.
    col = mix(col, vec3(0.86, 0.83, 0.68), smoothstep(0.022, 0.0, d) * (0.25 + 0.3 * grow));
    gl_FragColor = vec4(col, 1.0);
  }
`;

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
    if (!show) {
      el.root.classList.remove('cine-flash-on');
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
    el.skip.classList.toggle('on', !!skip);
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
    this._phase = 'real';
    this.t = 0;
    this._tl = 0;
    this._events.clear();
    this._spawn = { x: s.x, z: s.z, yaw: s.yaw ?? 0 };
    if (this._wallMat) this._wallMat.uniforms.uTear.value = 0;
    if (this._lobbyGlow) this._lobbyGlow.intensity = 0;
    this.camera.fov = 62;
    this.camera.updateProjectionMatrix();
    this.camera.position.set(0.02, 1.58, 1.82);
    this.camera.rotation.set(-0.035, 0, 0);
    g.fadeValue = 0;
    g.flash = 0;
    g.shake = 0;
    this.setOverlay({ cam: 'OFFICE · 02:14 AM', cap: 'SOME NIGHT. SOME OFFICE. ONE STEP TOO FAR.', skip: true });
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

    const box = (w, h, d, mat, x, y, z, ry = 0, rx = 0, rz = 0) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      m.position.set(x, y, z);
      m.rotation.set(rx, ry, rz);
      scene.add(m);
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

    // Tearing wall (shader, shows plaster with a hole that widens).
    this._wallMat = new THREE.ShaderMaterial({
      vertexShader: REAL_WALL_VERT,
      fragmentShader: REAL_WALL_FRAG,
      uniforms: {
        uMap: { value: plasterTex },
        uTear: { value: 0 },
        uTime: { value: 0 },
      },
    });
    const backWall = new THREE.Mesh(new THREE.PlaneGeometry(4.7, 2.72), this._wallMat);
    backWall.position.set(0, 1.36, -1.9);
    scene.add(backWall);

    // The sick yellow Lobby light waiting behind the plaster.
    const yellowTex = makeTex(256, 256, (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, w, 0);
      g.addColorStop(0, '#8f7630');
      g.addColorStop(0.5, '#d8bd62');
      g.addColorStop(1, '#8f7630');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = 'rgba(92,72,22,0.3)';
      for (let i = 0; i < 16; i++) ctx.fillRect(i * 16 + 5, 0, 4, h);
      for (let i = 0; i < 40; i++) {
        ctx.fillStyle = 'rgba(110,88,26,0.25)';
        ctx.beginPath();
        ctx.ellipse(20 + (i % 8) * 31, 16 + Math.floor(i / 8) * 48, 4, 13, 0.2, 0, TAU);
        ctx.fill();
      }
      const rg = ctx.createRadialGradient(w * 0.52, h * 0.46, 6, w * 0.52, h * 0.46, w * 0.5);
      rg.addColorStop(0, 'rgba(255,236,170,0.4)');
      rg.addColorStop(0.45, 'rgba(232,202,116,0.2)');
      rg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = rg;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#c2b6a0';
      ctx.fillRect(0, h - 14, w, 14);
    }, 1, 1);
    const lobbyBehind = new THREE.Mesh(new THREE.PlaneGeometry(4.5, 2.6), new THREE.MeshBasicMaterial({ map: yellowTex, fog: false, color: 0xd9d2bf }));
    lobbyBehind.position.set(0, 1.36, -2.02);
    scene.add(lobbyBehind);
    this._lobbyGlow = new THREE.PointLight(0xffd47a, 0, 7, 2);
    this._lobbyGlow.position.set(-0.5, 1.5, -1.4);
    scene.add(this._lobbyGlow);

    // Lighting: warm ceiling lamp + bankers lamp, cool night fill from camera side.
    const hemi = new THREE.HemisphereLight(0x8d9ab8, 0x2a2118, 0.24);
    scene.add(hemi);
    const cool = new THREE.DirectionalLight(0x7f96c8, 0.34);
    cool.position.set(-1.6, 2.2, 2.4);
    scene.add(cool);
    const ceilLamp = new THREE.PointLight(0xffcb98, 5.4, 9, 2);
    ceilLamp.position.set(0.2, 2.42, 0.35);
    scene.add(ceilLamp);
    this._ceilLight = ceilLamp;

    // Ceiling fixture: flush warm dome.
    box(0.42, 0.045, 0.42, new THREE.MeshStandardMaterial({ color: 0xbdb6a8, roughness: 0.5, metalness: 0.3 }), 0.2, 2.695, 0.35);
    const dome = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.2, 0.07, 20), new THREE.MeshStandardMaterial({
      color: 0xfff0d2, emissive: 0xffd9a6, emissiveIntensity: 2.4, roughness: 0.4,
    }));
    dome.position.set(0.2, 2.65, 0.35);
    scene.add(dome);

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
    floorShadow(0.95, 1.0, 0.32, -1.5, 0.55);             // cabinet
    floorShadow(0.95, 0.9, -1.86, 0.65, 0.5);             // stacked boxes
    floorShadow(0.55, 0.55, 1.95, -0.9, 0.42);            // bin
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
    box(0.09, 0.13, 0.02, switchMat, 0.58, 1.26, -1.885);
    box(0.035, 0.05, 0.02, switchMat, 0.58, 1.26, -1.872);

    // Filing cabinet beside the door.
    const cabMat = new THREE.MeshStandardMaterial({ color: 0x6f766a, roughness: 0.48, metalness: 0.35 });
    const cabDark = new THREE.MeshStandardMaterial({ color: 0x4c5248, roughness: 0.5, metalness: 0.35 });
    box(0.52, 1.32, 0.6, cabMat, 0.32, 0.66, -1.56);
    for (let d = 0; d < 3; d++) {
      box(0.46, 0.36, 0.02, cabDark, 0.32, 0.26 + d * 0.41, -1.25);
      box(0.16, 0.025, 0.03, brass, 0.32, 0.34 + d * 0.41, -1.23);
    }
    // Cardboard box on top of the cabinet.
    const card = new THREE.MeshStandardMaterial({ color: 0x8a6a44, roughness: 0.9 });
    box(0.42, 0.3, 0.42, card, 0.34, 1.47, -1.58, 0.18);
    box(0.44, 0.012, 0.07, new THREE.MeshStandardMaterial({ color: 0xb59a6a, roughness: 0.7 }), 0.34, 1.624, -1.58, 0.18);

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
    // chair
    const chairMat = new THREE.MeshStandardMaterial({ color: 0x26282c, roughness: 0.85 });
    box(0.46, 0.055, 0.46, chairMat, -1.05, 0.47, -0.2, 0.12);
    box(0.44, 0.48, 0.05, chairMat, -1.05, 0.74, 0.02, 0.12, -0.08);
    box(0.04, 0.46, 0.04, deskDark, -1.25, 0.23, -0.38);
    box(0.04, 0.46, 0.04, deskDark, -0.85, 0.23, -0.38);
    box(0.04, 0.46, 0.04, deskDark, -1.25, 0.23, -0.02);
    box(0.04, 0.46, 0.04, deskDark, -0.85, 0.23, -0.02);

    // Stacked boxes and a water cooler jug near the camera side for depth.
    box(0.6, 0.46, 0.52, card, -1.86, 0.23, 0.65, 0.2);
    box(0.46, 0.36, 0.42, new THREE.MeshStandardMaterial({ color: 0x97774f, roughness: 0.9 }), -1.84, 0.64, 0.62, -0.15);
    box(0.5, 0.012, 0.08, new THREE.MeshStandardMaterial({ color: 0xb59a6a, roughness: 0.7 }), -1.86, 0.464, 0.65, 0.2);
    const bin = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.14, 0.4, 16, 1, true), new THREE.MeshStandardMaterial({ color: 0x30343a, roughness: 0.6, metalness: 0.4, side: THREE.DoubleSide }));
    bin.position.set(1.95, 0.2, -0.9);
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

  // ---- first sighting ------------------------------------------------------

  startSighting(data) {
    const g = this.game;
    this.mode = 'sighting';
    this.active = true;
    this.ownScene = false;
    this.t = 0;
    this._tl = 0;
    this._events.clear();
    this._sighting = {
      hx: data.hx, hz: data.hz,
      playerX: g.player.x, playerZ: g.player.z,
      yaw0: g.yaw, pitch0: g.pitch,
      fov0: g.camera.fov || 72,
      houndYaw: data.houndYaw,
      dartX: data.dartX ?? 1, dartZ: data.dartZ ?? 0,
      ok: true,
    };
    g.keys.clear();
    g.crouch = false;
    g.ears = false;
    g.breach.hold = 0;
    g._el.hud.classList.add('hidden');
    if (g._el.lockhint) g._el.lockhint.classList.add('hidden');
    this.setOverlay({ cam: 'REC · LOBBY CAM', cap: 'ENTITY 8 — THE HOUND', skip: true });
    g.audio.playHound('howl', { x: data.hx, y: 1.3, z: data.hz }, { gain: 0.9 });
  }

  _updateSighting(dt, time) {
    const g = this.game;
    const h = g.hound;
    const sd = this._sighting;
    if (!h || !sd) { this._finishSighting(true); return; }
    const t = this.t;
    const ev = this._events;
    const PUSH_END = 1.25;
    const DART_START = 1.72;
    const DART_END = 2.42;
    const END = 3.2;

    // Hound pose & performance.
    let hx = sd.hx, hz = sd.hz;
    let rearT = 0.08 + 0.14 * smoothstep(1.2, 1.8, t);
    let jawT = 0.3 + 0.55 * smoothstep(1.25, 1.8, t);
    if (t >= DART_START) {
      const k = smoothstep(DART_START, DART_END, t);
      hx = sd.hx + sd.dartX * 2.7 * k;
      hz = sd.hz + sd.dartZ * 2.7 * k;
    }
    h.x = hx; h.z = hz;
    h.root.position.set(hx, 0, hz);
    h.root.rotation.y = sd.houndYaw;
    h.root.visible = t < DART_END + 0.08;
    const tw = Math.exp(-Math.pow((t - 0.62) * 9, 2));
    const tw2 = Math.exp(-Math.pow((t - 1.02) * 11, 2));
    h.model.update(dt, time, {
      speed: 0,
      rear: rearT,
      jaw: jawT,
      headYaw: Math.sin(time * 1.3) * 0.05 + (tw - tw2) * 0.35,
      headPitch: 0.1 - 0.12 * smoothstep(1.2, 1.8, t),
      lunge: 0.12 * smoothstep(1.3, 1.8, t),
      attacking: false,
    });
    h.model.root.position.set(hx, 0, hz);
    h.model.root.rotation.y = sd.houndYaw;
    h.distance = Math.hypot(sd.playerX - hx, sd.playerZ - hz);

    // Camera: push in, tighten FOV, hold the eyes, then snap back.
    h.headPosition(_tmpH);
    _tmpH.y = Math.max(0.85, _tmpH.y - 0.12);
    const push = smoothstep(0, PUSH_END, t) * 0.42;
    const back = smoothstep(DART_END - 0.1, END - 0.15, t);
    const eyeY = 1.62 + 0.03 * smoothstep(0, 1.2, t) + Math.sin(time * 1.6) * 0.006;
    // Aim reference stays at the original cell so the camera does not whip when it darts.
    const aimX = sd.hx, aimZ = sd.hz;
    const fromX = sd.playerX - Math.sin(sd.yaw0) * push * (1 - back);
    const fromZ = sd.playerZ - Math.cos(sd.yaw0) * push * (1 - back);
    let yawT = Math.atan2(-(aimX - fromX), -(aimZ - fromZ));
    let pitchT = Math.atan2(_tmpH.y - eyeY, Math.max(0.4, Math.hypot(aimX - fromX, aimZ - fromZ))) - 0.04;
    // Blend with the player's original facing while returning.
    let dy = yawT - sd.yaw0;
    dy = Math.atan2(Math.sin(dy), Math.cos(dy));
    g.yaw = sd.yaw0 + dy * (1 - back);
    g.pitch = lerp(pitchT, sd.pitch0, back);
    const shakeK = smoothstep(DART_START, DART_START + 0.1, t) * (1 - smoothstep(DART_END - 0.15, DART_END + 0.25, t));
    g.shake = Math.max(g.shake, 0.28 * shakeK);
    if (t >= DART_START && !ev.has('shriek')) {
      ev.add('shriek');
      g.audio.playHound('shriek', { x: sd.hx, y: 1.3, z: sd.hz });
      g.flash = Math.max(g.flash, 0.12);
      g.flashColor = [0.9, 0.86, 0.72];
    }
    if (t >= DART_START && t < DART_END) {
      g.flash = Math.max(g.flash, 0.06 + 0.05 * Math.sin(time * 60));
    }
    const camY = eyeY - 0.02 * back + Math.sin(time * 1.6) * 0.004;
    g.camera.position.set(fromX, camY, fromZ);
    g.camera.rotation.set(g.pitch, g.yaw, Math.sin(time * 1.1) * 0.004 + 0.012 * shakeK * Math.sin(time * 47));
    const fov = lerp(lerp(sd.fov0, 52, smoothstep(0.08, 1.3, t)), sd.fov0, back);
    if (Math.abs(g.camera.fov - fov) > 0.01) { g.camera.fov = fov; g.camera.updateProjectionMatrix(); }
    g._updateForwardVec();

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
    g.requestLock();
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
    const g = this.game;
    const t = this.t;
    const cam = this.camera;
    const s = this._spawn;
    const ev = this._events;
    const T_TEAR = 2.38;

    if (this._phase === 'real') {
      const walkEnd = 1.55;
      if (t < walkEnd) {
        const k = smoothstep(0, walkEnd, t);
        const z = lerp(1.82, 1.0, k);
        const stepPhase = t * 4.9;
        cam.position.set(0.02 + Math.sin(stepPhase) * 0.024, 1.58 + Math.abs(Math.sin(stepPhase)) * 0.024 - 0.012, z);
        cam.rotation.set(-0.035 + Math.sin(stepPhase * 2) * 0.006, 0.014 * Math.sin(stepPhase) + 0.006, Math.sin(stepPhase) * 0.011);
        if (t > 0.28 && !ev.has('s1')) { ev.add('s1'); g.audio.playStep('walk', false); }
        if (t > 0.84 && !ev.has('s2')) { ev.add('s2'); g.audio.playStep('walk', false); }
        if (t > 1.34 && !ev.has('s3')) { ev.add('s3'); g.audio.playStep('walk', false); }
      }
      // The wall tears from t=1.1 while the camera still watches from the room;
      // only after 1.8 s does the pull hit and drag the camera into the hole.
      const tearK = smoothstep(1.1, 2.18, t);
      if (this._wallMat) {
        this._wallMat.uniforms.uTear.value = tearK;
        this._wallMat.uniforms.uTime.value = time;
      }
      if (this._lobbyGlow) this._lobbyGlow.intensity = 4.2 * tearK * tearK;
      if (this._ceilLight) this._ceilLight.intensity = 5.4 * (1 - 0.55 * tearK);
      if (t >= walkEnd) {
        const k = smoothstep(1.72, T_TEAR, t);
        const kk = k * k;
        const z = lerp(1.0, -2.18, kk * 0.62 + k * 0.38);
        cam.position.set(0.02 + Math.sin(t * 41) * 0.02 * k, 1.58 - 0.04 * k + Math.sin(t * 33) * 0.015 * k, z);
        cam.rotation.set(-0.035 - 0.07 * k + Math.sin(t * 31) * 0.03 * k, 0.02 + Math.sin(t * 27) * 0.045 * k, Math.sin(t * 29) * 0.085 * k + 0.15 * k);
        if (t > 1.72 && !ev.has('whoosh')) { ev.add('whoosh'); g.audio.playWhoosh(0.72); }
        cam.fov = lerp(62, 82, k);
        cam.updateProjectionMatrix();
      } else {
        cam.fov = 62;
        cam.updateProjectionMatrix();
      }
      if (t >= T_TEAR) {
        this._phase = 'lobby';
        this._tl = 0;
        this.ownScene = false;
        cam.fov = 62;
        cam.updateProjectionMatrix();
        g.camera.fov = 72;
        g.camera.updateProjectionMatrix();
        g.fadeColor = [0.02, 0.016, 0.012];
        g.fadeValue = 1;
        g.flash = 0.3;
        g.flashColor = [1, 0.86, 0.5];
        g.shake = 0.4;
        this.setOverlay({ cam: '', cap: '', skip: true });
      }
      return;
    }

    // ---- falling out of the ceiling into the Lobby, then getting up --------
    this._tl += dt;
    const tl = this._tl;
    const FALL = 1.35;
    const BOUNCE = 0.3;
    const HOLD = 0.22;
    const RISE = 1.35;
    const SETTLE = 0.85;
    const camG = g.camera;
    g.fadeColor = [0.02, 0.016, 0.012];
    g.fadeValue = 1 - smoothstep(0, 0.55, tl);
    const x0 = s.x - 1.2;
    const z0 = s.z - 0.9;
    const landYaw = s.yaw + 0.5;
    let px = s.x, py = 1.62, pz = s.z, yaw = s.yaw, pitch = 0.015, roll = 0;

    if (tl < FALL) {
      const e = clamp(tl / FALL, 0, 1);
      const ef = Math.pow(e, 2.15);
      px = lerp(x0, s.x, smoothstep(0, 1, e));
      pz = lerp(z0, s.z, smoothstep(0, 1, e));
      py = lerp(2.64, 0.34, ef);
      const tum = 1 - e;
      yaw = s.yaw + tum * Math.cos(e * 5.4 + 0.3) * 2.5;
      pitch = lerp(-0.9, 0.16, e) + Math.sin(e * 8.6) * 0.32 * tum;
      roll = Math.sin(e * 6.4 + 0.4) * 0.7 * tum + tum * 0.45;
      if (e > 0.04 && !ev.has('fall')) { ev.add('fall'); g.audio.playWhoosh(0.4); }
    } else if (tl < FALL + BOUNCE) {
      const k = (tl - FALL) / BOUNCE;
      px = s.x; pz = s.z;
      py = 0.34 - 0.09 * Math.sin(k * Math.PI);
      yaw = landYaw;
      pitch = 0.16 - 0.04 * k;
      roll = 0.32 * (1 - k);
      if (!ev.has('land')) {
        ev.add('land');
        g.shake = 0.95;
        g.flash = 0.2;
        g.flashColor = [1, 0.9, 0.68];
        g.audio.playStep('sprint', true);
        g.audio.playStep('crouch', false);
      }
    } else if (tl < FALL + BOUNCE + HOLD) {
      px = s.x; pz = s.z;
      py = 0.34;
      yaw = landYaw; pitch = 0.14; roll = 0.24;
    } else if (tl < FALL + BOUNCE + HOLD + RISE) {
      const k = smoothstep(0, 1, (tl - FALL - BOUNCE - HOLD) / RISE);
      px = s.x; pz = s.z;
      py = lerp(0.34, 1.62, k) + Math.sin(k * Math.PI * 3) * 0.02;
      yaw = lerp(landYaw, s.yaw, k);
      pitch = lerp(0.14, 0.015, k);
      roll = lerp(0.22, 0, k) + Math.sin(k * Math.PI * 2) * 0.03;
      if (!ev.has('rise') && k > 0.05) { ev.add('rise'); g.audio.playStep('crouch', false); }
    } else {
      const k = smoothstep(0, 1, (tl - FALL - BOUNCE - HOLD - RISE) / SETTLE);
      px = s.x; pz = s.z;
      py = 1.62 + Math.sin(time * 1.8) * 0.006;
      yaw = s.yaw; pitch = 0.015 + Math.sin(k * Math.PI) * 0.01; roll = 0;
    }
    camG.position.set(px, py, pz);
    camG.rotation.set(pitch, yaw, roll);

    if (tl >= FALL + BOUNCE + HOLD + RISE + SETTLE) this._finishIntro(false);
  }

  _finishIntro(skipped) {
    const g = this.game;
    this.active = false;
    this.ownScene = false;
    this.mode = null;
    this.camera.fov = 62;
    this.camera.updateProjectionMatrix();
    if (this._wallMat) this._wallMat.uniforms.uTear.value = 0;
    if (this._lobbyGlow) this._lobbyGlow.intensity = 0;
    this.setOverlay({ show: false });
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
