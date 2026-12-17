/** HDR post-processing chain: SSAO, bloom, a film grade with halation, then FXAA. */

import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { SSAOPass } from 'three/addons/postprocessing/SSAOPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { FXAAPass } from 'three/addons/postprocessing/FXAAPass.js';
import type { Quality } from './save';

export interface QualityTier {
  dpr: number;
  ao: boolean;
  bloom: number;
  halation: number;
  fxaa: boolean;
  sharpness: number;
  label: string;
}

export const QUALITY_TIERS: Record<Quality, QualityTier> = {
  ultra: { dpr: 1.75, ao: true, bloom: 0.4, halation: 0.72, fxaa: true, sharpness: 0.34, label: 'ULTRA' },
  high: { dpr: 1.35, ao: true, bloom: 0.34, halation: 0.6, fxaa: true, sharpness: 0.24, label: 'HIGH' },
  medium: { dpr: 1.0, ao: false, bloom: 0.26, halation: 0.42, fxaa: true, sharpness: 0.24, label: 'MEDIUM' },
  low: { dpr: 0.82, ao: false, bloom: 0.16, halation: 0.0, fxaa: true, sharpness: 0.16, label: 'LOW' },
};

export const FinalGradeShader = {
  name: 'FinalGradeShader',
  uniforms: {
    tDiffuse: { value: null as THREE.Texture | null },
    uTime: { value: 0 },
    uFear: { value: 0 },
    uGlitch: { value: 0 },
    uFlash: { value: 0 },
    uExposure: { value: 1.36 },
    uVignette: { value: 0.3 },
    uGrain: { value: 0.022 },
    uAberration: { value: 0.0007 },
    uReduced: { value: 0 },
    uBlackout: { value: 0 },
    uScare: { value: 0 },
    uHalation: { value: 0.6 },
    uSharpness: { value: 0.24 },
    uTexel: { value: new THREE.Vector2(1 / 1280, 1 / 720) },
    uRoomTint: { value: new THREE.Vector3(1, 1, 1) },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uFear;
    uniform float uGlitch;
    uniform float uFlash;
    uniform float uExposure;
    uniform float uVignette;
    uniform float uGrain;
    uniform float uAberration;
    uniform float uReduced;
    uniform float uBlackout;
    uniform float uScare;
    uniform float uHalation;
    uniform float uSharpness;
    uniform vec2 uTexel;
    uniform vec3 uRoomTint;
    varying vec2 vUv;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
    }

    vec3 aces(vec3 x) {
      const float a = 2.51, b = 0.03, c = 2.43, d = 0.59, e = 0.14;
      return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
    }

    vec3 toSRGB(vec3 c) {
      return mix(c * 12.92, 1.055 * pow(max(c, vec3(0.0)), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
    }

    void main() {
      vec2 uv = vUv;
      float t = uTime;
      float sc = clamp(uScare, 0.0, 1.0);

      // Jumpscare: breathing lens warp, slipping rows and hard bands.
      if (sc > 0.001) {
        vec2 dc = uv - 0.5;
        float br = sin(t * 9.0) * 0.5 + 0.5;
        uv = 0.5 + dc * (1.0 + sc * (0.05 * br + 0.018 * sin(t * 31.0)));
        float row = floor(uv.y * 72.0);
        float rs = hash(vec2(row, floor(t * 29.0)));
        uv.x += step(0.93, rs) * (rs - 0.5) * 0.04 * sc;
        uv.y += step(0.94, hash(vec2(floor(t * 17.0), row + 3.0))) * (rs - 0.5) * 0.016 * sc;
      }

      // Handheld signal tear: horizontal slices slip during glitches.
      if (uGlitch > 0.001 && uReduced < 0.5) {
        float slice = floor(uv.y * 34.0);
        float seed = hash(vec2(slice, floor(t * 21.0)));
        float slip = step(0.84, seed) * (seed - 0.5) * 0.085 * uGlitch;
        uv.x += slip;
        uv.y += (hash(vec2(floor(t * 13.0), 3.1)) - 0.5) * 0.004 * uGlitch;
      }

      // Subtle breathing warp when fear is high.
      if (uFear > 0.01 && uReduced < 0.5) {
        vec2 c = uv - 0.5;
        float r = length(c);
        float warp = sin(r * 28.0 - t * 5.2) * 0.0019 * uFear * smoothstep(0.15, 0.7, r);
        uv += normalize(c + 0.0001) * warp;
      }

      vec2 dir = uv - 0.5;
      float ab = uAberration + uFear * 0.003 + uGlitch * 0.009 + sc * 0.018;
      vec2 off = dir * ab * (0.6 + dot(dir, dir) * 2.2);
      float cr = texture2D(tDiffuse, uv + off).r;
      float cg = texture2D(tDiffuse, uv).g;
      float cb = texture2D(tDiffuse, uv - off).b;
      vec3 col = vec3(cr, cg, cb);

      // Gentle unsharp mask on the HDR buffer: crisp textures without haloing the bright lamps.
      if (uSharpness > 0.001) {
        vec2 px = uTexel * 1.15;
        vec3 blur = (
          texture2D(tDiffuse, uv + vec2(px.x, 0.0)).rgb +
          texture2D(tDiffuse, uv - vec2(px.x, 0.0)).rgb +
          texture2D(tDiffuse, uv + vec2(0.0, px.y)).rgb +
          texture2D(tDiffuse, uv - vec2(0.0, px.y)).rgb
        ) * 0.25;
        vec3 detail = min(max(col - blur, vec3(-0.25)), vec3(0.25));
        col += detail * uSharpness;
      }

      // Film halation: a soft warm glow bleeding out of the brightest HDR values (lamps, embers, torch).
      if (uHalation > 0.001) {
        float hr = 0.013;
        vec3 halo = vec3(0.0);
        halo += texture2D(tDiffuse, uv + vec2(hr, 0.0)).rgb;
        halo += texture2D(tDiffuse, uv + vec2(-hr, 0.0)).rgb;
        halo += texture2D(tDiffuse, uv + vec2(0.0, hr)).rgb;
        halo += texture2D(tDiffuse, uv + vec2(0.0, -hr)).rgb;
        halo += texture2D(tDiffuse, uv + vec2(hr * 0.7, hr * 0.7)).rgb;
        halo += texture2D(tDiffuse, uv + vec2(-hr * 0.7, hr * 0.7)).rgb;
        halo += texture2D(tDiffuse, uv + vec2(hr * 0.7, -hr * 0.7)).rgb;
        halo += texture2D(tDiffuse, uv + vec2(-hr * 0.7, -hr * 0.7)).rgb;
        halo *= 0.125;
        vec3 hb = min(max(halo - vec3(0.72), vec3(0.0)), vec3(6.0));
        col += hb * vec3(1.0, 0.72, 0.5) * uHalation;
      }

      if (sc > 0.001) {
        // Red/cyan ghosting and interlace darkening during the scare.
        vec3 ghost = texture2D(tDiffuse, uv + vec2(0.006 * sc, 0.0)).rgb * vec3(1.0, 0.35, 0.3);
        col = mix(col, col * vec3(0.94, 1.0, 1.05) + ghost * 0.12, sc);
        float inter = 0.5 + 0.5 * sin(vUv.y * 640.0 - t * 23.0);
        col *= 1.0 - sc * (0.1 + 0.12 * inter);
      }

      // Exposure, ACES and output transform.
      col *= uExposure * (1.0 - uBlackout);
      col = aces(col);
      col = toSRGB(col);

      // Grade: gentle teal shadows, amber highlights, richer saturation and a light S-curve.
      float l2 = dot(col, vec3(0.299, 0.587, 0.114));
      col = mix(vec3(l2), col, 1.06);
      vec3 cold = vec3(0.9, 0.985, 1.045);
      vec3 warm = vec3(1.055, 1.0, 0.915);
      vec3 grade = mix(cold, warm, smoothstep(0.28, 0.86, l2));
      col *= mix(vec3(1.0), grade, 0.6);
      // Per-room colour grade: every room has its own tint (teal flooded, rust collapsed, cold stairwell...).
      col *= uRoomTint;
      col = (col - 0.5) * 1.1 + 0.5;
      col = mix(col, vec3(l2), uFear * 0.22);
      col = max(col, vec3(0.0));

      // Flash (attack / pulse) is warm-white, never pure strobing.
      col = mix(col, vec3(0.88, 0.97, 1.0), clamp(uFlash, 0.0, 1.0) * 0.62);

      // Vignette: oval, tighter with fear, blackout closes to a point.
      float vig = smoothstep(0.96, 0.3, length((vUv - 0.5) * vec2(1.06, 1.0)) * (1.24 + uFear * 0.28));
      float vigAmt = mix(1.0 - uVignette, 1.0, vig);
      col *= mix(vigAmt, 0.0, uBlackout * 0.86);

      // Fine grain + dither to kill banding (no scanlines).
      float grain = hash(gl_FragCoord.xy * 0.73 + vec2(t * 91.7, t * 37.3)) - 0.5;
      float shadowNoise = (1.0 - smoothstep(0.0, 0.24, l2));
      col += grain * (uGrain * (0.5 + shadowNoise * 0.7 + uFear * 0.8));
      col += (hash(gl_FragCoord.xy * 1.31 + 7.0) - 0.5) / 255.0;

      gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
    }
  `,
};

export class PostFX {
  readonly composer: EffectComposer;
  readonly renderPass: RenderPass;
  readonly ssaoPass: SSAOPass | null;
  readonly bloomPass: UnrealBloomPass;
  readonly gradePass: ShaderPass;
  readonly fxaaPass: FXAAPass;
  private readonly renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private readonly camera: THREE.PerspectiveCamera;
  private tier: Quality;
  private width = 1;
  private height = 1;
  private readonly fast: boolean;

  constructor(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.PerspectiveCamera, tier: Quality, width: number, height: number, fast = false) {
    this.renderer = renderer;
    this.scene = scene;
    this.camera = camera;
    this.tier = tier;
    this.width = width;
    this.height = height;
    this.fast = fast;
    const cfg = QUALITY_TIERS[tier];
    const pr = Math.min(window.devicePixelRatio || 1, cfg.dpr, this.dprCap);
    renderer.setPixelRatio(pr);
    renderer.setSize(width, height, false);

    const target = new THREE.WebGLRenderTarget(Math.max(1, Math.floor(width * pr)), Math.max(1, Math.floor(height * pr)), {
      type: THREE.HalfFloatType,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
    });
    this.composer = new EffectComposer(renderer, target);
    this.renderPass = new RenderPass(scene, camera);
    this.composer.addPass(this.renderPass);

    this.ssaoPass = cfg.ao && !fast ? new SSAOPass(scene, camera, width * pr, height * pr) : null;
    if (this.ssaoPass) {
      this.ssaoPass.kernelRadius = 3.2;
      this.ssaoPass.minDistance = 0.0012;
      this.ssaoPass.maxDistance = 0.05;
      this.ssaoPass.output = SSAOPass.OUTPUT.Default;
      // Soft contact-shadow weight instead of full-strength occlusion.
      const copy = (this.ssaoPass as unknown as { copyMaterial?: THREE.ShaderMaterial }).copyMaterial;
      if (copy) {
        copy.fragmentShader = /* glsl */ `
          uniform sampler2D tDiffuse;
          varying vec2 vUv;
          void main() {
            float ao = texture2D(tDiffuse, vUv).r;
            gl_FragColor = vec4(vec3(mix(1.0, ao, 0.46)), 1.0);
          }
        `;
        copy.needsUpdate = true;
      }
      this.composer.addPass(this.ssaoPass);
    }

    this.bloomPass = new UnrealBloomPass(new THREE.Vector2(width * pr, height * pr), cfg.bloom, 0.62, 0.78);
    this.composer.addPass(this.bloomPass);

    this.gradePass = new ShaderPass(FinalGradeShader);
    this.gradePass.uniforms.uHalation.value = cfg.halation;
    this.gradePass.uniforms.uSharpness.value = cfg.sharpness;
    this.composer.addPass(this.gradePass);

    this.fxaaPass = new FXAAPass();
    this.fxaaPass.enabled = cfg.fxaa;
    this.composer.addPass(this.fxaaPass);

    this.composer.setPixelRatio(pr);
    this.composer.setSize(width, height);
    this.syncGradeSize();
  }

  /** QA fast mode (only with ?qa=1&fast=1): render tiny so software WebGL runs logic tests quickly. */
  private get dprCap(): number {
    return this.fast ? 0.3 : 1;
  }

  private syncGradeSize(): void {
    const pr = this.renderer.getPixelRatio();
    const w = Math.max(1, this.width * pr);
    const h = Math.max(1, this.height * pr);
    this.gradePass.uniforms.uTexel.value.set(1 / w, 1 / h);
  }

  get pixelRatio(): number {
    return this.renderer.getPixelRatio();
  }

  /** Current post-processing settings (QA and HUD snapshot). */
  effects(): { ao: boolean; bloom: number; halation: number; fxaa: boolean; sharpness: number; dpr: number } {
    const cfg = QUALITY_TIERS[this.tier];
    return { ao: cfg.ao, bloom: cfg.bloom, halation: cfg.halation, fxaa: cfg.fxaa, sharpness: cfg.sharpness, dpr: cfg.dpr };
  }

  /** Swap the rendered scene (new survey site) while keeping the composer chain. */
  setScene(scene: THREE.Scene): void {
    this.scene = scene;
    (this.renderPass as unknown as { scene: THREE.Scene }).scene = scene;
    if (this.ssaoPass) {
      const ssao = this.ssaoPass as unknown as { scene: THREE.Scene };
      ssao.scene = scene;
    }
  }

  setQuality(tier: Quality): void {
    this.tier = tier;
    const cfg = QUALITY_TIERS[tier];
    const pr = Math.min(window.devicePixelRatio || 1, cfg.dpr, this.dprCap);
    this.renderer.setPixelRatio(pr);
    this.composer.setPixelRatio(pr);
    this.composer.setSize(this.width, this.height);
    if (this.ssaoPass) this.ssaoPass.enabled = cfg.ao;
    this.bloomPass.strength = cfg.bloom;
    this.bloomPass.enabled = cfg.bloom > 0.01;
    this.gradePass.uniforms.uHalation.value = cfg.halation;
    this.gradePass.uniforms.uSharpness.value = cfg.sharpness;
    this.fxaaPass.enabled = cfg.fxaa;
    this.syncGradeSize();
  }

  setSize(width: number, height: number): void {
    this.width = Math.max(1, width);
    this.height = Math.max(1, height);
    const cfg = QUALITY_TIERS[this.tier];
    const pr = Math.min(window.devicePixelRatio || 1, cfg.dpr, this.dprCap);
    this.renderer.setPixelRatio(pr);
    this.renderer.setSize(this.width, this.height, false);
    this.composer.setPixelRatio(pr);
    this.composer.setSize(this.width, this.height);
    this.syncGradeSize();
  }

  /** Adaptive render-scale hint. Returns the new pixel ratio. */
  setRenderScale(scale: number): void {
    const cfg = QUALITY_TIERS[this.tier];
    const pr = Math.max(0.65, Math.min(1, scale)) * Math.min(window.devicePixelRatio || 1, cfg.dpr, this.dprCap);
    this.renderer.setPixelRatio(pr);
    this.composer.setPixelRatio(pr);
    this.composer.setSize(this.width, this.height);
    this.syncGradeSize();
  }

  render(dt: number): void {
    this.composer.render(dt);
  }

  dispose(): void {
    this.composer.dispose();
    this.ssaoPass?.dispose();
    this.bloomPass.dispose();
    this.gradePass.dispose();
    this.fxaaPass.dispose();
  }
}

/**
 * Small PMREM environment: a dim teal room shell with a warm horizon strip and a few hot
 * practical "windows" so wet floors and metal pick up believable, moving specular glints.
 */
export function buildEnvironmentMap(renderer: THREE.WebGLRenderer): THREE.Texture {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  const shellGeo = new THREE.SphereGeometry(18, 32, 20);
  const pos = shellGeo.getAttribute('position');
  const colors = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i) / 18;
    const x = pos.getX(i) / 18;
    const z = pos.getZ(i) / 18;
    let r: number;
    let g: number;
    let b: number;
    if (y >= 0) {
      // Cool ceiling glow, slightly stronger toward +z.
      const k = Math.pow(y, 0.8);
      r = 0.1 + 0.14 * k + 0.03 * z;
      g = 0.145 + 0.2 * k + 0.04 * z;
      b = 0.18 + 0.25 * k + 0.06 * z;
    } else {
      // Dark wet floor with warm bounce near the horizon.
      const k = Math.pow(-y, 0.55);
      const horizon = Math.max(0, 1 - k * 1.5);
      r = 0.1 * horizon + 0.035 * (1 - horizon);
      g = 0.085 * horizon + 0.04 * (1 - horizon);
      b = 0.07 * horizon + 0.048 * (1 - horizon);
    }
    // Warm sodium band on one side, cold exit glow on the other.
    const warmSide = Math.max(0, x * 0.6 + z * 0.8);
    const coolSide = Math.max(0, -x * 0.8 + z * 0.4);
    r += warmSide * 0.24;
    g += warmSide * 0.14;
    b += warmSide * 0.06;
    r += coolSide * 0.05;
    g += coolSide * 0.14;
    b += coolSide * 0.18;
    colors[i * 3] = r;
    colors[i * 3 + 1] = g;
    colors[i * 3 + 2] = b;
  }
  shellGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const shellMat = new THREE.MeshBasicMaterial({ side: THREE.BackSide, vertexColors: true, toneMapped: false });
  envScene.add(new THREE.Mesh(shellGeo, shellMat));

  const panel = (w: number, h: number, x: number, y: number, z: number, ry: number, rx: number, r: number, g: number, b: number): void => {
    const mat = new THREE.MeshBasicMaterial({ color: new THREE.Color().setRGB(r, g, b), side: THREE.DoubleSide, toneMapped: false });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    mesh.position.set(x, y, z);
    mesh.rotation.set(rx, ry, 0);
    envScene.add(mesh);
  };
  // Overhead fixtures (soft, large) and side "windows" (hot, narrow).
  panel(3.4, 0.5, 0, 7.5, 0, 0, Math.PI / 2, 6.5, 4.6, 2.8);
  panel(0.5, 2.6, 6.5, 1.2, -2.0, -Math.PI / 2, 0, 4.6, 3.1, 1.7);
  panel(0.45, 2.2, -7.0, 0.8, 1.5, Math.PI / 2, 0, 1.9, 3.4, 4.2);
  panel(2.2, 0.35, -1.0, 5.2, -7.0, 0, 0.5, 2.6, 3.2, 3.4);
  panel(1.2, 0.25, 2.5, 0.35, 6.5, Math.PI, 0, 1.6, 0.85, 0.42);

  const rt = pmrem.fromScene(envScene, 0.035);
  const tex = rt.texture;
  shellGeo.dispose();
  shellMat.dispose();
  envScene.traverse((o) => {
    const m = o as THREE.Mesh;
    if (m.isMesh && m.geometry !== shellGeo) {
      m.geometry.dispose();
      (m.material as THREE.Material).dispose();
    }
  });
  pmrem.dispose();
  return tex;
}
