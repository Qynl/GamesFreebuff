import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import type { AtmosphereState } from './atmosphere';
import type { VolumetricSystem } from './volumetric';
import type { GroundSystem } from '../world/ground';
import type { QualitySettings } from '../world/types';

/**
 * HDR render graph:
 *   city scene → planar mirror target (half res)
 *   scene → HDR composer → UnrealBloom → sun-ray pass → ACES + sRGB + colour grade
 *
 * Tone mapping happens in exactly one place: the final pass.
 */

const FINAL_GRADE_SHADER = {
  uniforms: {
    tDiffuse: { value: null as THREE.Texture | null },
    uExposure: { value: 1.0 },
    uGradeMix: { value: 1.0 },
    uTime: { value: 0.0 },
    uVignette: { value: 0.6 },
    uGrain: { value: 0.02 },
    uChroma: { value: 0.006 },
    uContrast: { value: 1.09 },
    uSaturation: { value: 1.06 },
    uTemperature: { value: 0.1 },
    uLift: { value: new THREE.Vector3(-0.02, 0.005, 0.026) },
    uGain: { value: new THREE.Vector3(1.02, 1.0, 0.965) },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    precision highp float;
    uniform sampler2D tDiffuse;
    uniform float uExposure;
    uniform float uGradeMix;
    uniform float uTime;
    uniform float uVignette;
    uniform float uGrain;
    uniform float uChroma;
    uniform float uContrast;
    uniform float uSaturation;
    uniform float uTemperature;
    uniform vec3 uLift;
    uniform vec3 uGain;
    varying vec2 vUv;

    float hash12(vec2 p) {
      vec3 p3 = fract(vec3(p.xyx) * 0.1031);
      p3 += dot(p3, p3.yzx + 33.33);
      return fract((p3.x + p3.y) * p3.z);
    }

    vec3 acesFilm(vec3 x) {
      return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
    }

    vec3 toSRGB(vec3 c) {
      vec3 lo = c * 12.92;
      vec3 hi = 1.055 * pow(max(c, vec3(0.0)), vec3(1.0 / 2.4)) - 0.055;
      return mix(lo, hi, step(vec3(0.0031308), c));
    }

    void main() {
      vec2 uv = vUv;
      vec2 centered = uv - 0.5;
      float radius2 = dot(centered, centered);
      vec2 caOffset = centered * radius2 * uChroma * uGradeMix;
      vec3 hdr;
      hdr.r = texture2D(tDiffuse, uv - caOffset).r;
      hdr.g = texture2D(tDiffuse, uv).g;
      hdr.b = texture2D(tDiffuse, uv + caOffset).b;

      hdr *= uExposure * 0.95;
      vec3 tone = acesFilm(hdr);
      vec3 col = toSRGB(tone);

      // --- Colour grading (teal shadows, warm highlights, gentle film contrast) ---
      float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
      vec3 graded = col;
      float shadowW = smoothstep(0.52, 0.02, luma);
      float highW = smoothstep(0.46, 1.0, luma);
      graded *= mix(vec3(1.0), vec3(0.88, 1.02, 1.11), shadowW * 0.55);
      graded *= mix(vec3(1.0), vec3(1.065, 1.0, 0.895), highW * 0.52);
      graded *= vec3(1.0 + uTemperature * 0.12, 1.0 + uTemperature * 0.015, 1.0 - uTemperature * 0.11);
      graded = graded * uGain + uLift * (1.0 - graded);
      graded = (graded - 0.5) * uContrast + 0.5;
      float luma2 = dot(graded, vec3(0.2126, 0.7152, 0.0722));
      graded = mix(vec3(luma2), graded, uSaturation);
      graded = clamp(graded, 0.0, 1.0);

      float vig = smoothstep(1.06, 0.3, length(centered * vec2(1.06, 1.0)));
      graded *= mix(1.0, mix(0.56, 1.0, vig), uVignette * uGradeMix);

      float grain = hash12(gl_FragCoord.xy * 0.71 + vec2(fract(uTime) * 317.0, fract(uTime * 1.31) * 191.0)) - 0.5;
      graded += grain * uGrain * uGradeMix * (0.55 + 0.65 * (1.0 - abs(luma2 * 2.0 - 1.0)));
      graded = clamp(graded, 0.0, 1.0);

      col = mix(col, graded, uGradeMix);
      float dither = (hash12(gl_FragCoord.xy + uTime * 60.0) - 0.5) / 255.0;
      gl_FragColor = vec4(clamp(col + dither, 0.0, 1.0), 1.0);
    }
  `,
};

export interface RenderOptions {
  delta: number;
  reflections: boolean;
  volumetric: boolean;
  bloom: boolean;
  colorGrade: boolean;
  exposure: number;
}

export class RenderPipeline {
  readonly composer: EffectComposer;
  readonly bloomPass: UnrealBloomPass;
  readonly gradePass: ShaderPass;
  readonly renderPass: RenderPass;
  readonly reflectionTarget: THREE.WebGLRenderTarget;
  readonly volumetric: VolumetricSystem;

  private readonly mirrorCamera = new THREE.PerspectiveCamera();
  private readonly textureMatrix = new THREE.Matrix4();
  private readonly biasMatrix = new THREE.Matrix4().set(
    0.5, 0, 0, 0.5,
    0, 0.5, 0, 0.5,
    0, 0, 0.5, 0.5,
    0, 0, 0, 1,
  );
  private readonly camPos = new THREE.Vector3();
  private readonly camDir = new THREE.Vector3();
  private readonly camUp = new THREE.Vector3();
  private readonly mirroredDir = new THREE.Vector3();
  private readonly mirroredUp = new THREE.Vector3();
  private readonly mirrorTarget = new THREE.Vector3();
  private width = 1;
  private height = 1;
  private dpr = 1;
  private readonly softwareGpu: boolean;

  constructor(
    private readonly renderer: THREE.WebGLRenderer,
    private readonly scene: THREE.Scene,
    private readonly camera: THREE.PerspectiveCamera,
    private readonly ground: GroundSystem,
    volumetric: VolumetricSystem,
  ) {
    this.volumetric = volumetric;
    this.reflectionTarget = new THREE.WebGLRenderTarget(1, 1, {
      type: THREE.HalfFloatType,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      depthBuffer: true,
      generateMipmaps: false,
    });
    this.reflectionTarget.texture.name = 'NYC_PlanarReflection';

    const gl = renderer.getContext();
    const gpuInfo = gl.getExtension('WEBGL_debug_renderer_info');
    const gpuName = gpuInfo ? String(gl.getParameter(gpuInfo.UNMASKED_RENDERER_WEBGL)) : '';
    const softwareGpu = /swiftshader|llvmpipe|softpipe|software/i.test(gpuName);
    this.softwareGpu = softwareGpu;
    const composerTarget = new THREE.WebGLRenderTarget(1, 1, {
      type: THREE.HalfFloatType,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      depthBuffer: true,
      samples: softwareGpu ? 0 : 4,
      generateMipmaps: false,
    });
    composerTarget.texture.name = 'NYC_HDRComposer';

    this.composer = new EffectComposer(renderer, composerTarget);
    this.renderPass = new RenderPass(scene, camera);
    this.composer.addPass(this.renderPass);

    // three r188 multiplies bloom by 3.0 inside UnrealBloomPass, so keep the
    // strength low: it should kiss emitters, not wash out the frame.
    this.bloomPass = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.05, 0.42, 1.2);
    this.bloomPass.threshold = 1.2;
    this.bloomPass.strength = 0.05;
    this.bloomPass.radius = 0.42;
    this.composer.addPass(this.bloomPass);

    this.composer.addPass(volumetric.pass);

    this.gradePass = new ShaderPass(FINAL_GRADE_SHADER);
    this.gradePass.uniforms.uLift.value = new THREE.Vector3(-0.02, 0.005, 0.026);
    this.gradePass.uniforms.uGain.value = new THREE.Vector3(1.02, 1.0, 0.965);
    this.composer.addPass(this.gradePass);
  }

  resize(width: number, height: number, dpr: number): void {
    this.width = Math.max(1, width);
    this.height = Math.max(1, height);
    this.dpr = Math.min(2, Math.max(0.5, dpr));
    this.composer.setPixelRatio(this.dpr);
    this.composer.setSize(this.width, this.height);
    const reflectionScale = this.softwareGpu ? 0.3 : 0.5;
    const rw = Math.max(320, Math.floor(this.width * this.dpr * reflectionScale));
    const rh = Math.max(180, Math.floor(this.height * this.dpr * reflectionScale));
    this.reflectionTarget.setSize(rw, rh);
  }

  setQuality(q: QualitySettings): void {
    this.bloomPass.enabled = q.bloom;
    this.ground.setReflectionsEnabled(q.reflections);
  }

  private updateMirrorCamera(): void {
    const cam = this.camera;
    cam.updateMatrixWorld();
    this.camPos.setFromMatrixPosition(cam.matrixWorld);
    cam.getWorldDirection(this.camDir);
    this.camUp.set(0, 1, 0).applyQuaternion(cam.quaternion);

    // Mirror across the carriageway plane, one curb below the sidewalk tops.
    const planeY = this.ground.mesh.position.y;
    this.mirrorCamera.position.set(this.camPos.x, 2 * planeY - this.camPos.y, this.camPos.z);
    this.mirroredDir.set(this.camDir.x, -this.camDir.y, this.camDir.z).normalize();
    this.mirroredUp.set(this.camUp.x, -this.camUp.y, this.camUp.z).normalize();
    this.mirrorTarget.copy(this.mirrorCamera.position).add(this.mirroredDir);
    this.mirrorCamera.up.copy(this.mirroredUp);

    this.mirrorCamera.fov = cam.fov;
    this.mirrorCamera.aspect = cam.aspect;
    this.mirrorCamera.near = cam.near;
    this.mirrorCamera.far = cam.far;
    this.mirrorCamera.updateProjectionMatrix();
    this.mirrorCamera.lookAt(this.mirrorTarget);
    this.mirrorCamera.updateMatrixWorld(true);
    this.mirrorCamera.matrixWorldInverse.copy(this.mirrorCamera.matrixWorld).invert();

    this.textureMatrix
      .copy(this.biasMatrix)
      .multiply(this.mirrorCamera.projectionMatrix)
      .multiply(this.mirrorCamera.matrixWorldInverse);
  }

  private renderReflection(): void {
    const groundMesh = this.ground.mesh;
    const wasVisible = groundMesh.visible;
    groundMesh.visible = false;

    const prevTarget = this.renderer.getRenderTarget();
    this.renderer.setRenderTarget(this.reflectionTarget);
    this.renderer.clear();
    this.renderer.render(this.scene, this.mirrorCamera);
    this.renderer.setRenderTarget(prevTarget);
    if (wasVisible) groundMesh.visible = true;

    this.ground.setReflectionMatrix(this.textureMatrix);
    this.ground.setReflectionTexture(this.reflectionTarget.texture);
  }

  render(elapsed: number, state: AtmosphereState, opts: RenderOptions): void {
    this.renderer.info.autoReset = false;
    this.renderer.info.reset();

    this.gradePass.uniforms.uExposure.value = opts.exposure;
    this.gradePass.uniforms.uGradeMix.value = opts.colorGrade ? 1 : 0;
    this.gradePass.uniforms.uTime.value = elapsed;

    this.bloomPass.enabled = opts.bloom;
    this.ground.setAtmosphere(state);
    this.ground.setTime(elapsed);

    const wantReflections = opts.reflections && this.ground.mesh.visible;
    if (wantReflections) {
      this.updateMirrorCamera();
      this.renderReflection();
      this.ground.setReflectionsEnabled(true);
    } else {
      this.ground.setReflectionsEnabled(false);
    }

    this.volumetric.setEnabled(opts.volumetric);
    if (opts.volumetric) this.volumetric.update(this.camera, elapsed, state);

    this.composer.render(opts.delta);
  }

  dispose(): void {
    this.reflectionTarget.dispose();
    this.bloomPass.dispose?.();
    this.gradePass.dispose?.();
    this.composer.dispose?.();
  }
}
