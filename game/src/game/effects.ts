/** Atmosphere and fleeting scares: drifting dust, low mist, smoky apparitions and rush figures. */

import * as THREE from 'three';
import { mulberry32 } from './rng';

function makeGhostTexture(seed: number, variant: number): THREE.CanvasTexture {
  const w = 96;
  const h = 192;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  const img = ctx.createImageData(w, h);
  const rng = mulberry32(seed);
  const noise = new Float32Array(w * h);
  for (let i = 0; i < noise.length; i++) noise[i] = rng();
  const sm = (a: number, b: number, x: number) => {
    const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
    return t * t * (3 - 2 * t);
  };
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const nx = (x / w - 0.5) * 2;
      const ny = y / h;
      let shape = 0;
      // Head
      const hy = (ny - 0.13) / 0.095;
      const hx = nx / (0.2 + (variant === 2 ? 0.03 : 0));
      shape = Math.max(shape, 1 - Math.hypot(hx, hy));
      // Torso: tall and narrow, wider at shoulders.
      const torsoHalf = ny < 0.3 ? 0.25 : ny < 0.58 ? 0.27 - (ny - 0.3) * 0.18 : 0.22 + (ny - 0.58) * 0.5;
      if (ny > 0.2 && ny < 0.72) shape = Math.max(shape, 1 - Math.abs(nx) / torsoHalf);
      // Arms: long and uneven.
      if (ny > 0.25 && ny < variant * 0.05 + 0.83) {
        const armW = variant === 1 ? 0.042 : 0.052;
        const armX = variant === 1 ? 0.34 + (ny - 0.25) * 0.03 : 0.31 + Math.sin(ny * 4 + variant) * 0.025;
        shape = Math.max(shape, 1 - Math.abs(Math.abs(nx) - armX) / armW);
      }
      // Legs: thin, slightly apart.
      if (ny > 0.69) {
        const legSpread = 0.085 + (ny - 0.69) * 0.08;
        const legHalf = 0.055 - (ny - 0.69) * 0.02;
        shape = Math.max(shape, 1 - Math.abs(Math.abs(nx) - legSpread) / legHalf);
      }
      if (shape <= 0.02) continue;
      // Vertical static streak and fog breakup.
      const streak = noise[(y * 7 + Math.floor(x / 3) * 13) % noise.length];
      const grain = noise[(y * w + x) % noise.length];
      const wobble = sm(0.0, 0.22, shape + (streak - 0.5) * 0.22);
      const edgeFade = sm(0.0, 0.12, ny) * sm(1.0, 0.86, ny);
      const drops = streak > 0.7 ? 0.55 + (streak - 0.7) * 1.4 : 1.0;
      const a = Math.min(1, wobble * (0.62 + grain * 0.38) * edgeFade * drops);
      const i = (y * w + x) * 4;
      const lum = 0.56 + grain * 0.4 + (streak > 0.82 ? 0.24 : 0);
      img.data[i] = 178 * lum;
      img.data[i + 1] = 220 * lum;
      img.data[i + 2] = 232 * lum;
      img.data[i + 3] = a * 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  return tex;
}

interface ActiveGhost {
  sprite: THREE.Sprite;
  mat: THREE.SpriteMaterial;
  life: number;
  maxLife: number;
  mode: 'stand' | 'gaze' | 'rush';
  vx: number;
  vz: number;
  baseX: number;
  baseZ: number;
  phase: number;
  bob: number;
  height: number;
}

function makeMistTexture(seed: number): THREE.CanvasTexture {
  const size = 128;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;
  const img = ctx.createImageData(size, size);
  const rng = mulberry32(seed);
  const gs = 24;
  const grid = new Float32Array(gs * gs);
  for (let i = 0; i < grid.length; i++) grid[i] = rng();
  const at = (x: number, y: number): number => grid[((y % gs + gs) % gs) * gs + ((x % gs + gs) % gs)];
  const vnoise = (x: number, y: number): number => {
    const xi = Math.floor(x);
    const yi = Math.floor(y);
    const xf = x - xi;
    const yf = y - yi;
    const u = xf * xf * (3 - 2 * xf);
    const v = yf * yf * (3 - 2 * yf);
    const a = at(xi, yi);
    const b = at(xi + 1, yi);
    const cc = at(xi, yi + 1);
    const d = at(xi + 1, yi + 1);
    return a + (b - a) * u + (cc - a) * v + (a - b - cc + d) * u * v;
  };
  const fbm = (x: number, y: number): number => {
    let s = 0;
    let amp = 0.5;
    let fx = 1;
    let norm = 0;
    for (let o = 0; o < 4; o++) {
      s += vnoise(x * fx, y * fx) * amp;
      norm += amp;
      amp *= 0.5;
      fx *= 2.07;
    }
    return s / norm;
  };
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const nx = (x / size - 0.5) * 2;
      const ny = (y / size - 0.5) * 2;
      const r = Math.hypot(nx, ny);
      const radial = Math.pow(Math.max(0, 1 - r), 1.15);
      const n = fbm(nx * 1.7 + 3.1 + (seed % 97) * 0.01, ny * 1.4 + 7.7);
      const wisp = fbm(nx * 3.4 + 11, ny * 3.4 + 5);
      const a = Math.max(0, Math.min(1, radial * (n * 1.6 - 0.42) * (0.65 + 0.55 * wisp)));
      const i = (y * size + x) * 4;
      const v = 205 + wisp * 40;
      img.data[i] = v;
      img.data[i + 1] = v;
      img.data[i + 2] = v;
      img.data[i + 3] = a * 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  return tex;
}

interface MistPuff {
  sprite: THREE.Sprite;
  mat: THREE.SpriteMaterial;
  baseX: number;
  baseZ: number;
  baseY: number;
  driftX: number;
  driftZ: number;
  phase: number;
  rotSpeed: number;
  baseOpacity: number;
}

/**
 * Additive light-shaft shader used for the torch beam and active beacon shafts.
 * Colour, strength and time are per-material uniforms so each cone can fade independently.
 */
export function makeBeamMaterial(colorHex: number, strength = 1): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(colorHex) },
      uPower: { value: 0 },
      uTime: { value: 0 },
      uStrength: { value: strength },
    },
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying float vFacing;
      void main() {
        vUv = uv;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vec3 n = normalize(normalMatrix * normal);
        // Silhouette edge fades out; the core of the cone facing the camera stays dense.
        vFacing = abs(dot(n, normalize(-mv.xyz)));
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform float uPower;
      uniform float uTime;
      uniform float uStrength;
      varying vec2 vUv;
      varying float vFacing;
      void main() {
        // Cone UV: v runs from the wide base (0) to the apex (1).
        float fade = smoothstep(0.0, 0.3, vUv.y) * smoothstep(1.0, 0.72, vUv.y);
        float rays = 0.58 + 0.42 * sin(vUv.x * 43.0 + uTime * 0.5) * sin(vUv.x * 17.0 - uTime * 0.31);
        float dust = 0.74 + 0.26 * sin(vUv.y * 23.0 - uTime * 0.8 + vUv.x * 5.0);
        // Slow volumetric haze lobes drifting down the shaft give the cone real body.
        float haze = 0.66 + 0.34 * sin(vUv.y * 8.5 - uTime * 0.42 + vUv.x * 6.3 + sin(vUv.y * 3.0 + uTime * 0.21) * 1.7);
        float rim = 0.7 + 0.3 * sin(vUv.x * 6.2831 + 0.6);
        float edge = mix(0.08, 1.0, smoothstep(0.0, 0.72, vFacing));
        float a = fade * (0.3 + 0.7 * rays) * dust * haze * rim * edge * uPower * uStrength * 0.085;
        gl_FragColor = vec4(uColor * (0.85 + 0.25 * haze), a);
      }
    `,
  });
}

/**
 * Soft volumetric dust motes, drawn as instanced camera-facing quads (no point sprites).
 * Motes outside the torch cone stay dim; motes inside the cone swell and turn warm.
 */
class DustField {
  readonly mesh: THREE.Mesh;
  readonly mat: THREE.ShaderMaterial;
  readonly geo: THREE.InstancedBufferGeometry;

  constructor(scene: THREE.Scene, seed: number, count: number, beamDir: THREE.Vector3) {
    const r = mulberry32(seed ^ 0x77aa11);
    const offsets = new Float32Array(count * 3);
    const seeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      offsets[i * 3] = (r() - 0.5) * 15;
      offsets[i * 3 + 1] = (r() - 0.5) * 5.6;
      offsets[i * 3 + 2] = (r() - 0.5) * 15;
      seeds[i] = r();
    }
    const base = new THREE.PlaneGeometry(1, 1);
    const geo = new THREE.InstancedBufferGeometry();
    geo.index = base.index;
    geo.setAttribute('position', base.getAttribute('position'));
    geo.setAttribute('uv', base.getAttribute('uv'));
    geo.setAttribute('aOffset', new THREE.InstancedBufferAttribute(offsets, 3));
    geo.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seeds, 1));
    geo.instanceCount = count;
    base.dispose();
    this.geo = geo;
    this.mat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPower: { value: 0 },
        uOrigin: { value: new THREE.Vector3() },
        uBeamDir: { value: beamDir },
        uTint: { value: new THREE.Color(0xffffff) },
      },
      transparent: true,
      depthWrite: false,
      depthTest: true,
      blending: THREE.AdditiveBlending,
      vertexShader: /* glsl */ `
        attribute vec3 aOffset;
        attribute float aSeed;
        uniform float uTime;
        uniform float uPower;
        uniform vec3 uOrigin;
        uniform vec3 uBeamDir;
        varying vec2 vUv;
        varying float vGlow;
        varying float vBeam;
        void main() {
          vec3 wp = uOrigin + aOffset;
          // Each mote drifts on its own slow current, like dust in still, cold air.
          wp.x += sin(uTime * 0.13 + aSeed * 41.0) * 0.34 + sin(uTime * 0.031 + aSeed * 9.0) * 0.5;
          wp.y += sin(uTime * 0.21 + aSeed * 63.0) * 0.24 - mod(uTime * 0.018 + aSeed * 3.0, 1.0) * 0.3;
          wp.z += cos(uTime * 0.11 + aSeed * 47.0) * 0.34;
          vec3 rel = wp - cameraPosition;
          float dist = length(rel);
          float cd = dot(rel / max(dist, 0.0001), uBeamDir);
          float ang = acos(clamp(cd, -1.0, 1.0));
          // Tight cone matching the torch: half-angle ~0.46 rad, soft rim.
          float inCone = 1.0 - smoothstep(0.36, 0.56, ang);
          float inBeam = inCone * (1.0 - smoothstep(4.5, 11.0, dist)) * smoothstep(0.35, 1.1, dist);
          float near = (1.0 - smoothstep(5.5, 9.5, dist)) * smoothstep(0.25, 0.8, dist);
          float tw = 0.55 + 0.45 * sin(uTime * (0.8 + aSeed * 2.2) + aSeed * 31.0);
          float beam = inBeam * uPower;
          vBeam = clamp(beam, 0.0, 1.0);
          vGlow = near * (0.03 * tw + beam * (0.42 + 0.3 * tw));
          // Fade motes that drift right in front of the lens and swell inside the beam.
          float size = mix(0.01, 0.034, clamp(beam, 0.0, 1.0)) * (0.7 + 0.5 * tw);
          size *= smoothstep(0.25, 0.9, dist);
          vec4 mv = viewMatrix * vec4(wp, 1.0);
          mv.xy += position.xy * size;
          vUv = uv;
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uTint;
        varying vec2 vUv;
        varying float vGlow;
        varying float vBeam;
        void main() {
          vec2 c = vUv - 0.5;
          float r = length(c);
          if (r > 0.5) discard;
          float a = smoothstep(0.5, 0.02, r);
          a *= a;
          vec3 cool = vec3(0.5, 0.6, 0.66);
          vec3 warm = vec3(1.0, 0.9, 0.76);
          vec3 col = mix(cool, warm, clamp(vBeam, 0.0, 1.0)) * uTint;
          gl_FragColor = vec4(col * (0.75 + vGlow * 0.7), clamp(vGlow, 0.0, 1.2) * a);
        }
      `,
    });
    this.mesh = new THREE.Mesh(geo, this.mat);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 3;
    scene.add(this.mesh);
  }

  dispose(scene: THREE.Scene): void {
    scene.remove(this.mesh);
    this.geo.dispose();
    this.mat.dispose();
  }
}

export class Atmosphere {
  private readonly dust: DustField;
  private readonly ghosts: ActiveGhost[] = [];
  private readonly ghostTextures: THREE.CanvasTexture[];
  private readonly mists: MistPuff[] = [];
  private readonly mistTex: THREE.CanvasTexture;
  private readonly scene: THREE.Scene;
  private readonly rng: () => number;
  private beamPower = 0;
  private beamPowerTarget = 0;
  private readonly beamDir = new THREE.Vector3(0, 0, -1);

  constructor(scene: THREE.Scene, seed: number, quality = 'high') {
    this.scene = scene;
    this.rng = mulberry32(seed ^ 0x0f0e11);
    this.mistTex = makeMistTexture(seed ^ 0x51f7a1);
    const mistRng = mulberry32(seed ^ 0x3a9e21);
    const mistCount = quality === 'low' ? 5 : quality === 'medium' ? 8 : quality === 'ultra' ? 14 : 11;
    for (let i = 0; i < mistCount; i++) {
      const mat = new THREE.SpriteMaterial({
        map: this.mistTex,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        depthTest: true,
        fog: false,
        color: 0x8fa3ad,
        blending: THREE.NormalBlending,
      });
      const sprite = new THREE.Sprite(mat);
      const scale = 4.4 + mistRng() * 4.8;
      sprite.scale.set(scale, scale * (0.4 + mistRng() * 0.2), 1);
      sprite.renderOrder = 1;
      sprite.frustumCulled = false;
      sprite.visible = false;
      this.scene.add(sprite);
      this.mists.push({
        sprite,
        mat,
        baseX: mistRng() * 18,
        baseZ: mistRng() * 18,
        baseY: 0.3 + mistRng() * 1.15,
        driftX: 0.05 + mistRng() * 0.09,
        driftZ: (mistRng() - 0.5) * 0.1,
        phase: mistRng() * 20,
        rotSpeed: (mistRng() - 0.5) * 0.055,
        baseOpacity: 0.04 + mistRng() * 0.05,
      });
    }
    this.ghostTextures = [0, 1, 2].map((v) => makeGhostTexture(seed + v * 97, v));
    const count = quality === 'low' ? 240 : quality === 'medium' ? 440 : quality === 'ultra' ? 820 : 660;
    this.dust = new DustField(scene, seed, count, this.beamDir);
  }

  /** Feed the torch cone direction and power so dust lights up inside the beam. */
  setBeam(forward: THREE.Vector3, power: number): void {
    this.beamDir.copy(forward).normalize();
    this.beamPowerTarget = Math.max(0, power);
  }

  /** Spawns a smoke-like figure in world space. Height is feet position. */
  spawnGhost(x: number, z: number, mode: ActiveGhost['mode'], opts: { life?: number; scale?: number; offsetX?: number; offsetZ?: number; vx?: number; vz?: number } = {}): void {
    const tex = this.ghostTextures[Math.floor(this.rng() * this.ghostTextures.length)];
    const mat = new THREE.SpriteMaterial({
      map: tex,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      fog: true,
      color: 0xffffff,
    });
    const sprite = new THREE.Sprite(mat);
    const scale = opts.scale ?? 1;
    const h = 1.95 * scale;
    sprite.scale.set(h * 0.52, h, 1);
    sprite.position.set(x + (opts.offsetX ?? 0), 0.28 + h * 0.5, z + (opts.offsetZ ?? 0));
    sprite.renderOrder = 3;
    this.scene.add(sprite);
    const life = opts.life ?? (mode === 'rush' ? 0.9 : 2.4);
    this.ghosts.push({
      sprite,
      mat,
      life,
      maxLife: life,
      mode,
      vx: opts.vx ?? 0,
      vz: opts.vz ?? 0,
      baseX: sprite.position.x,
      baseZ: sprite.position.z,
      phase: this.rng() * 10,
      bob: (mode === 'rush' ? 0.02 : 0.035) * scale,
      height: h,
    });
  }

  clearGhosts(): void {
    for (const g of this.ghosts) {
      this.scene.remove(g.sprite);
      g.mat.dispose();
    }
    this.ghosts.length = 0;
  }

  update(dt: number, now: number, camera: THREE.Camera): void {
    this.beamPower += (this.beamPowerTarget - this.beamPower) * Math.min(1, dt * 9);
    this.dust.mat.uniforms.uTime.value = now;
    this.dust.mat.uniforms.uPower.value = this.beamPower;
    this.dust.mat.uniforms.uOrigin.value.copy(camera.position);
    const fog = this.scene.fog instanceof THREE.FogExp2 ? this.scene.fog : null;
    if (fog) (this.dust.mat.uniforms.uTint.value as THREE.Color).copy(fog.color).lerp(new THREE.Color(1, 1, 1), 0.45);
    // Low mist: soft billboards that wrap around the camera, thicken with the room's fog and part near the lens.
    const densK = fog ? Math.min(1.35, Math.max(0.22, (fog.density - 0.02) / 0.042)) : 0.7;
    const camX = camera.position.x;
    const camZ = camera.position.z;
    const range = 18;
    for (const m of this.mists) {
      const ox = ((((m.baseX + now * m.driftX - camX) % range) + range) % range) - range / 2;
      const oz = ((((m.baseZ + now * m.driftZ - camZ) % range) + range) % range) - range / 2;
      const dist = Math.hypot(ox, oz);
      const fade = Math.min(1, Math.max(0, (dist - 0.8) / 1.8)) * Math.max(0, 1 - Math.max(0, dist - 6.2) / 3.2);
      const op = m.baseOpacity * densK * fade;
      m.sprite.position.set(camX + ox, m.baseY + Math.sin(now * 0.11 + m.phase) * 0.18, camZ + oz);
      m.mat.opacity = op;
      m.mat.rotation = m.phase + now * m.rotSpeed;
      if (fog) {
        m.mat.color.copy(fog.color).multiplyScalar(2.1);
        const lift = 0.05 + 0.03 * Math.sin(now * 0.07 + m.phase);
        m.mat.color.r += lift * 0.95;
        m.mat.color.g += lift;
        m.mat.color.b += lift * 1.02;
      }
      m.sprite.visible = op > 0.004;
    }
    const camDir = new THREE.Vector3();
    camera.getWorldDirection(camDir);
    for (let i = this.ghosts.length - 1; i >= 0; i--) {
      const g = this.ghosts[i];
      g.life -= dt;
      const t = Math.max(0, g.life / g.maxLife);
      let alpha = Math.min(1, (1 - t) * 7) * Math.min(1, t * 3.2);
      const wob = Math.sin(now * 2.4 + g.phase) * 0.6 + Math.sin(now * 5.1 + g.phase * 1.7) * 0.4;
      g.mat.opacity = alpha * (0.6 + 0.22 * wob);
      g.sprite.position.y = 0.28 + g.height * 0.5 + Math.sin(now * 1.3 + g.phase) * g.bob;
      if (g.mode === 'rush') {
        g.sprite.position.x += g.vx * dt;
        g.sprite.position.z += g.vz * dt;
      }
      if (g.mode === 'gaze') {
        // Dissolves when stared at directly.
        const dx = g.sprite.position.x - camera.position.x;
        const dz = g.sprite.position.z - camera.position.z;
        const dy = 1.4 - camera.position.y;
        const len = Math.hypot(dx, dy, dz) || 1;
        const dot = (dx * camDir.x + dy * camDir.y + dz * camDir.z) / len;
        if (dot > 0.955) alpha = Math.max(0, alpha - dt * 1.8);
        if (dot < 0.5) g.life = Math.min(g.life, 0.55);
      }
      if (g.mode === 'stand' && g.life < 0.5) alpha *= 0.5;
      g.mat.opacity = Math.min(g.mat.opacity, alpha);
      if (g.life <= 0) {
        this.scene.remove(g.sprite);
        g.mat.dispose();
        this.ghosts.splice(i, 1);
      }
    }
  }

  /** Debug hook for screenshot / playtest verification. */
  get activeGhostCount(): number {
    return this.ghosts.length;
  }

  dispose(): void {
    this.clearGhosts();
    this.dust.dispose(this.scene);
    for (const tex of this.ghostTextures) tex.dispose();
    for (const m of this.mists) {
      this.scene.remove(m.sprite);
      m.mat.dispose();
    }
    this.mists.length = 0;
    this.mistTex.dispose();
  }
}
