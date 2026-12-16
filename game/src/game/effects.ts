/** Atmosphere and fleeting scares: floating dust, smoky apparitions and rush figures. */

import * as THREE from 'three';
import { mulberry32 } from './rng';

function makeDustTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d')!;
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.3, 'rgba(255,255,255,0.65)');
  g.addColorStop(0.62, 'rgba(255,255,255,0.18)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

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
      const lum = 0.58 + grain * 0.42 + (streak > 0.82 ? 0.25 : 0);
      img.data[i] = 182 * lum;
      img.data[i + 1] = 222 * lum;
      img.data[i + 2] = 233 * lum;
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
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform float uPower;
      uniform float uTime;
      uniform float uStrength;
      varying vec2 vUv;
      void main() {
        // Cone UV: v runs from the wide base (0) to the apex (1).
        float fade = smoothstep(0.0, 0.3, vUv.y) * smoothstep(1.0, 0.76, vUv.y);
        float rays = 0.62 + 0.38 * sin(vUv.x * 43.0 + uTime * 0.5) * sin(vUv.x * 17.0 - uTime * 0.31);
        float dust = 0.8 + 0.2 * sin(vUv.y * 23.0 - uTime * 0.8 + vUv.x * 5.0);
        float a = fade * rays * dust * uPower * uStrength * 0.03;
        gl_FragColor = vec4(uColor, a);
      }
    `,
  });
}

export class Atmosphere {
  private readonly dust: THREE.Points;
  private readonly dustMat: THREE.PointsMaterial;
  private readonly ghosts: ActiveGhost[] = [];
  private readonly ghostTextures: THREE.CanvasTexture[];
  private readonly scene: THREE.Scene;
  private readonly rng: () => number;

  constructor(scene: THREE.Scene, seed: number, quality = 'high') {
    this.scene = scene;
    this.rng = mulberry32(seed ^ 0x0f0e11);
    this.ghostTextures = [0, 1, 2].map((v) => makeGhostTexture(seed + v * 97, v));
    const count = quality === 'low' ? 180 : quality === 'medium' ? 360 : 560;
    const arr = new Float32Array(count * 3);
    const r = mulberry32(seed ^ 0x77aa11);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (r() - 0.5) * 15;
      arr[i * 3 + 1] = (r() - 0.5) * 6;
      arr[i * 3 + 2] = (r() - 0.5) * 15;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(arr, 3));
    this.dustMat = new THREE.PointsMaterial({
      color: 0xcde9f0,
      map: makeDustTexture(),
      size: 0.042,
      transparent: true,
      opacity: 0.42,
      alphaTest: 0.01,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    });
    this.dust = new THREE.Points(geo, this.dustMat);
    this.dust.frustumCulled = false;
    this.dust.renderOrder = 3;
    scene.add(this.dust);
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
    this.dust.position.set(camera.position.x, camera.position.y - 0.4, camera.position.z);
    this.dust.rotation.y = now * 0.012;
    this.dustMat.opacity = 0.3 + 0.09 * Math.sin(now * 0.7);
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
    this.scene.remove(this.dust);
    this.dust.geometry.dispose();
    this.dustMat.dispose();
    for (const tex of this.ghostTextures) tex.dispose();
  }
}
