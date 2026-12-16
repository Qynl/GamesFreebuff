/** HDR post-processing chain: LiDAR depth wavefront, SSAO, bloom and a single ACES film grade. */

import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { SSAOPass } from 'three/addons/postprocessing/SSAOPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import type { Quality } from './save';

export const QUALITY_TIERS: Record<Quality, { dpr: number; ao: boolean; bloom: number; wave: number; halation: number; label: string }> = {
  ultra: { dpr: 1.75, ao: true, bloom: 0.62, wave: 1.0, halation: 1.15, label: 'ULTRA' },
  high: { dpr: 1.35, ao: true, bloom: 0.56, wave: 1.0, halation: 0.95, label: 'HIGH' },
  medium: { dpr: 1.0, ao: false, bloom: 0.47, wave: 0.9, halation: 0.65, label: 'MEDIUM' },
  low: { dpr: 0.8, ao: false, bloom: 0.34, wave: 0.7, halation: 0.0, label: 'LOW' },
};

export const LiDARWaveShader = {
  name: 'LiDARWaveShader',
  uniforms: {
    tDiffuse: { value: null as THREE.Texture | null },
    tDepth: { value: null as THREE.Texture | null },
    uRadius: { value: 0 },
    uIntensity: { value: 0 },
    uTime: { value: 0 },
    uNear: { value: 0.08 },
    uFar: { value: 80 },
    uInvProj: { value: new THREE.Matrix4() },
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
    uniform sampler2D tDepth;
    uniform float uRadius;
    uniform float uIntensity;
    uniform float uTime;
    uniform mat4 uInvProj;
    varying vec2 vUv;

    float hash21(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }

    void main() {
      vec3 base = texture2D(tDiffuse, vUv).rgb;
      if (uIntensity > 0.002) {
        float depth = texture2D(tDepth, vUv).x;
        vec4 vp = uInvProj * vec4(vUv * 2.0 - 1.0, depth * 2.0 - 1.0, 1.0);
        vp /= vp.w;
        float dist = length(vp.xyz);
        float width = 0.16 + uRadius * 0.013;
        float pw = (dist - uRadius) / width;
        float front = exp(-pw * pw);
        float trail = dist < uRadius ? exp(-(uRadius - dist) * 0.95) * 0.045 : 0.0;
        vec2 cell = floor(vp.xy * vec2(14.0, 11.0) + vp.z * 2.3);
        float dots = smoothstep(0.62, 0.94, hash21(cell));
        float raster = smoothstep(0.86, 0.98, fract(vp.y * 21.0 + vp.z * 0.6 + uTime * 0.5)) * 0.16;
        vec3 cyan = vec3(0.3, 0.84, 1.0);
        // White-hot leading edge with a sparse cyan raster behind it.
        vec3 col = cyan * (front * (0.34 + dots * 1.45 + raster) + trail * (0.16 + dots * 0.8));
        col += vec3(0.5, 0.78, 0.86) * pow(front, 4.0) * 0.5;
        base += col * uIntensity;
      }
      gl_FragColor = vec4(base, 1.0);
    }
  `,
};

export const FinalGradeShader = {
  name: 'FinalGradeShader',
  uniforms: {
    tDiffuse: { value: null as THREE.Texture | null },
    uTime: { value: 0 },
    uFear: { value: 0 },
    uGlitch: { value: 0 },
    uFlash: { value: 0 },
    uExposure: { value: 1.22 },
    uVignette: { value: 0.44 },
    uGrain: { value: 0.05 },
    uAberration: { value: 0.0016 },
    uReduced: { value: 0 },
    uBlackout: { value: 0 },
    uScare: { value: 0 },
    uHalation: { value: 0.95 },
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

      // Jumpscare: breathing lens warp, slipping rows and hard scan bands.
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
      float ab = uAberration + uFear * 0.0045 + uGlitch * 0.009 + sc * 0.018;
      vec2 off = dir * ab * (0.6 + dot(dir, dir) * 2.2);
      float cr = texture2D(tDiffuse, uv + off).r;
      float cg = texture2D(tDiffuse, uv).g;
      float cb = texture2D(tDiffuse, uv - off).b;
      vec3 col = vec3(cr, cg, cb);

      // Film halation: a soft warm bloom bleeding out of the brightest HDR values (lamps, pulse, embers).
      if (uHalation > 0.001) {
        float hr = 0.015;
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
        vec3 hb = min(max(halo - vec3(0.82), vec3(0.0)), vec3(5.0));
        col += hb * vec3(1.0, 0.8, 0.64) * uHalation;
      }

      // Sensor noise / fine stripes in deep shadows only, keeping highlights clean.
      float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
      float shadowNoise = (1.0 - smoothstep(0.0, 0.22, lum));
      float scan = 0.5 + 0.5 * sin(uv.y * 820.0 + t * 2.0);
      col += (hash(gl_FragCoord.xy + fract(t) * 111.0) - 0.5) * 0.04 * shadowNoise * uFear;
      col *= 1.0 - 0.025 * scan * shadowNoise * (0.4 + uFear);

      if (sc > 0.001) {
        // Red/cyan sensor ghosting and interlace darkening during the scare.
        vec3 ghost = texture2D(tDiffuse, uv + vec2(0.006 * sc, 0.0)).rgb * vec3(1.0, 0.35, 0.3);
        col = mix(col, col * vec3(0.94, 1.0, 1.05) + ghost * 0.12, sc);
        float inter = 0.5 + 0.5 * sin(vUv.y * 640.0 - t * 23.0);
        col *= 1.0 - sc * (0.1 + 0.12 * inter);
      }

      // Exposure, ACES and output transform.
      col *= uExposure * (1.0 - uBlackout);
      col = aces(col);
      col = toSRGB(col);

      // Grade: desaturated cold shadows, warm sodium highlights, gentle S-curve.
      float l2 = dot(col, vec3(0.299, 0.587, 0.114));
      vec3 cold = vec3(0.86, 0.97, 1.04);
      vec3 warm = vec3(1.06, 1.0, 0.9);
      vec3 grade = mix(cold, warm, smoothstep(0.32, 0.9, l2));
      col *= mix(vec3(1.0), grade, 0.55);
      // Per-room colour grade: every room has its own tint (teal flooded, rust collapsed, cold stairwell...).
      col *= uRoomTint;
      col = (col - 0.5) * 1.075 + 0.5;
      col = mix(col, vec3(l2), uFear * 0.26);
      // Push color toward cyan in shadows when scanner is active would be done by wave pass.
      col = max(col, vec3(0.0));

      // Flash (attack / stun) is white-cyan, never pure strobing.
      col = mix(col, vec3(0.82, 0.95, 1.0), clamp(uFlash, 0.0, 1.0) * 0.7);

      // Vignette: oval, tighter with fear, blackout closes to a point.
      float vig = smoothstep(0.96, 0.28, length((vUv - 0.5) * vec2(1.06, 1.0)) * (1.22 + uFear * 0.3));
      float vigAmt = mix(1.0 - uVignette, 1.0, vig);
      col *= mix(vigAmt, 0.0, uBlackout * 0.86);

      // Fine grain + dither to kill banding.
      float grain = hash(gl_FragCoord.xy * 0.73 + vec2(t * 91.7, t * 37.3)) - 0.5;
      col += grain * (uGrain * (0.55 + shadowNoise * 0.75));
      col += (hash(gl_FragCoord.xy * 1.31 + 7.0) - 0.5) / 255.0;

      gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
    }
  `,
};

export class PostFX {
  readonly composer: EffectComposer;
  readonly renderPass: RenderPass;
  readonly wavePass: ShaderPass;
  readonly ssaoPass: SSAOPass | null;
  readonly bloomPass: UnrealBloomPass;
  readonly gradePass: ShaderPass;
  private readonly renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private readonly camera: THREE.PerspectiveCamera;
  private tier: Quality;
  private width = 1;
  private height = 1;
  private depthTexture: THREE.DepthTexture | null = null;

  constructor(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.PerspectiveCamera, tier: Quality, width: number, height: number) {
    this.renderer = renderer;
    this.scene = scene;
    this.camera = camera;
    this.tier = tier;
    this.width = width;
    this.height = height;
    const cfg = QUALITY_TIERS[tier];
    const pr = Math.min(window.devicePixelRatio || 1, cfg.dpr);
    renderer.setPixelRatio(pr);
    renderer.setSize(width, height, false);

    const target = this.makeTarget(width * pr, height * pr);
    this.depthTexture = target.depthTexture;
    this.composer = new EffectComposer(renderer, target);
    this.renderPass = new RenderPass(scene, camera);
    this.composer.addPass(this.renderPass);

    this.wavePass = new ShaderPass(LiDARWaveShader);
    this.wavePass.uniforms.tDepth.value = this.depthTexture;
    this.wavePass.uniforms.uNear.value = camera.near;
    this.wavePass.uniforms.uFar.value = camera.far;
    this.wavePass.uniforms.uInvProj.value.copy(camera.projectionMatrixInverse);
    this.composer.addPass(this.wavePass);

    this.ssaoPass = cfg.ao ? new SSAOPass(scene, camera, width * pr, height * pr) : null;
    if (this.ssaoPass) {
      this.ssaoPass.kernelRadius = 5.5;
      this.ssaoPass.minDistance = 0.0016;
      this.ssaoPass.maxDistance = 0.055;
      this.ssaoPass.output = SSAOPass.OUTPUT.Default;
      // SSAOPass multiplies its blurred occlusion buffer over the HDR scene. Full-strength
      // occlusion crushes the already dark concrete, so soften it to contact shadow weight.
      const copy = (this.ssaoPass as unknown as { copyMaterial?: THREE.ShaderMaterial }).copyMaterial;
      if (copy) {
        copy.fragmentShader = /* glsl */ `
          uniform sampler2D tDiffuse;
          varying vec2 vUv;
          void main() {
            float ao = texture2D(tDiffuse, vUv).r;
            gl_FragColor = vec4(vec3(mix(1.0, ao, 0.42)), 1.0);
          }
        `;
        copy.needsUpdate = true;
      }
      this.composer.addPass(this.ssaoPass);
    }

    this.bloomPass = new UnrealBloomPass(new THREE.Vector2(width * pr, height * pr), cfg.bloom, 0.72, 0.72);
    this.composer.addPass(this.bloomPass);

    this.gradePass = new ShaderPass(FinalGradeShader);
    this.gradePass.uniforms.uHalation.value = cfg.halation;
    this.composer.addPass(this.gradePass);

    this.composer.setPixelRatio(pr);
    this.composer.setSize(width, height);
  }

  private makeTarget(w: number, h: number): THREE.WebGLRenderTarget {
    const depth = new THREE.DepthTexture(Math.max(1, Math.floor(w)), Math.max(1, Math.floor(h)));
    depth.minFilter = THREE.NearestFilter;
    depth.magFilter = THREE.NearestFilter;
    const rt = new THREE.WebGLRenderTarget(Math.max(1, Math.floor(w)), Math.max(1, Math.floor(h)), {
      type: THREE.HalfFloatType,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      depthTexture: depth,
    });
    return rt;
  }

  get pixelRatio(): number {
    return this.renderer.getPixelRatio();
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
    const pr = Math.min(window.devicePixelRatio || 1, cfg.dpr);
    this.renderer.setPixelRatio(pr);
    this.composer.setPixelRatio(pr);
    this.composer.setSize(this.width, this.height);
    if (this.ssaoPass) this.ssaoPass.enabled = cfg.ao;
    this.bloomPass.strength = cfg.bloom;
    this.bloomPass.enabled = cfg.bloom > 0.01;
    this.gradePass.uniforms.uHalation.value = cfg.halation;
  }

  setSize(width: number, height: number): void {
    this.width = Math.max(1, width);
    this.height = Math.max(1, height);
    const cfg = QUALITY_TIERS[this.tier];
    const pr = Math.min(window.devicePixelRatio || 1, cfg.dpr);
    this.renderer.setPixelRatio(pr);
    this.renderer.setSize(this.width, this.height, false);
    this.composer.setPixelRatio(pr);
    this.composer.setSize(this.width, this.height);
  }

  setWave(radius: number, intensity: number, time: number): void {
    const w = this.wavePass.uniforms;
    w.uRadius.value = radius;
    w.uIntensity.value = intensity * QUALITY_TIERS[this.tier].wave;
    w.uTime.value = time;
    w.uInvProj.value.copy(this.camera.projectionMatrixInverse);
    w.uNear.value = this.camera.near;
    w.uFar.value = this.camera.far;
  }

  /** The RenderPass writes into composer.readBuffer; its depth must feed the wave pass. */
  private syncDepth(): void {
    const rt = this.composer.readBuffer as THREE.WebGLRenderTarget;
    this.wavePass.uniforms.tDepth.value = rt.depthTexture ?? null;
    this.wavePass.uniforms.uNear.value = this.camera.near;
    this.wavePass.uniforms.uFar.value = this.camera.far;
  }

  /** Adaptive render-scale hint. Returns the new pixel ratio. */
  setRenderScale(scale: number): void {
    const cfg = QUALITY_TIERS[this.tier];
    const pr = Math.max(0.65, Math.min(1, scale)) * Math.min(window.devicePixelRatio || 1, cfg.dpr);
    this.renderer.setPixelRatio(pr);
    this.composer.setPixelRatio(pr);
    this.composer.setSize(this.width, this.height);
  }

  render(dt: number): void {
    this.syncDepth();
    this.composer.render(dt);
  }

  dispose(): void {
    this.composer.dispose();
    this.ssaoPass?.dispose();
    this.bloomPass.dispose();
    this.wavePass.dispose();
    this.gradePass.dispose();
  }
}
