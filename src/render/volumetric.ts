import * as THREE from 'three';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import type { AtmosphereState } from './atmosphere';

export interface VolumetricEmitter {
  x: number;
  y: number;
  z: number;
  color: THREE.ColorRepresentation;
  height?: number;
  radius?: number;
  intensity?: number;
}

export interface VolumetricSystem {
  /** Screen-space crepuscular rays. Insert after bloom and before the final grade. */
  pass: ShaderPass;
  /** Additive world-space light cones at every emitter. */
  group: THREE.Group;
  update(camera: THREE.PerspectiveCamera, elapsed: number, state: AtmosphereState): void;
  setEnabled(enabled: boolean): void;
  dispose(): void;
}

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

function smoothRange(edge0: number, edge1: number, value: number): number {
  const t = clamp01((value - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function fract(value: number): number {
  return value - Math.floor(value);
}

/* ------------------------------------------------------------------ */
/* Screen-space sun rays                                              */
/* ------------------------------------------------------------------ */

const SUN_RAYS_VERTEX = /* glsl */ `
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const SUN_RAYS_FRAGMENT = /* glsl */ `
precision highp float;

uniform sampler2D tDiffuse;
uniform vec2 uSunScreen;
uniform float uStrength;
uniform float uAspect;
uniform float uTime;

varying vec2 vUv;

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

void main() {
  vec4 base = texture2D(tDiffuse, vUv);
  if (uStrength <= 0.001) {
    gl_FragColor = vec4(base.rgb, 1.0);
    return;
  }

  const int SAMPLES = 28;
  vec2 delta = (uSunScreen - vUv) / float(SAMPLES);
  vec2 uv = vUv;
  vec3 accum = vec3(0.0);
  float weight = 1.0;
  float weightSum = 0.0;

  for (int i = 0; i < SAMPLES; i++) {
    uv += delta * 0.94;
    vec2 suv = clamp(uv, vec2(0.002), vec2(0.998));
    vec3 sampleColor = texture2D(tDiffuse, suv).rgb;
    float peak = max(max(sampleColor.r, sampleColor.g), sampleColor.b);
    // Only the bright sky / sun region should scatter into shafts.
    float bright = smoothstep(0.72, 1.9, peak);
    // Keep geometry near the screen borders from smearing across the frame.
    float edgeMask = smoothstep(0.0, 0.08, suv.x) * smoothstep(1.0, 0.92, suv.x)
                   * smoothstep(0.0, 0.08, suv.y) * smoothstep(1.0, 0.92, suv.y);
    accum += sampleColor * bright * weight * edgeMask;
    weightSum += weight;
    weight *= 0.945;
  }

  accum /= max(weightSum, 0.0001);

  vec2 d = (vUv - uSunScreen) * vec2(uAspect, 1.0);
  float radial = exp(-dot(d, d) * 2.0);
  // Fine horizontal shimmer keeps the shafts alive like haze in moving air.
  float shimmer = 0.93 + 0.07 * hash12(vec2(floor(vUv.y * 220.0), floor(uTime * 8.0)));
  vec3 color = base.rgb + accum * uStrength * radial * shimmer * 1.75;

  gl_FragColor = vec4(max(color, vec3(0.0)), 1.0);
}
`;

/* ------------------------------------------------------------------ */
/* Volumetric emitter cones                                           */
/* ------------------------------------------------------------------ */

const CONE_VERTEX = /* glsl */ `
varying vec2 vUv;
varying vec3 vNormalW;
varying vec3 vColor;
varying vec3 vWorldPos;

void main() {
  vUv = uv;

  #ifdef USE_INSTANCING_COLOR
    vColor = instanceColor;
  #else
    vColor = vec3(1.0);
  #endif

  vec4 worldPosition = modelMatrix * instanceMatrix * vec4(position, 1.0);
  vWorldPos = worldPosition.xyz;

  // Instance scale is non-uniform (radius, height, radius). Scaling the normal
  // by the reciprocal instance scale keeps the cone fresnel edge soft.
  float sx = length(instanceMatrix[0].xyz);
  float sy = length(instanceMatrix[1].xyz);
  float sz = length(instanceMatrix[2].xyz);
  vec3 localNormal = normalize(vec3(normal.x / max(sx, 0.0001), normal.y / max(sy, 0.0001), normal.z / max(sz, 0.0001)));
  vNormalW = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * localNormal);

  gl_Position = projectionMatrix * viewMatrix * worldPosition;
}
`;

const CONE_FRAGMENT = /* glsl */ `
precision highp float;

uniform float uTime;
uniform float uIntensity;

varying vec2 vUv;
varying vec3 vNormalW;
varying vec3 vColor;
varying vec3 vWorldPos;

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float valueNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash12(i), hash12(i + vec2(1.0, 0.0)), f.x),
    mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

void main() {
  vec3 viewDir = normalize(cameraPosition - vWorldPos);
  vec3 normalW = normalize(vNormalW);

  // Bright through the middle of the cone, transparent at the silhouette.
  float facing = abs(dot(normalW, viewDir));
  float softEdge = pow(clamp(facing, 0.0, 1.0), 1.45);

  // vUv.y runs from 0 at the wide bottom to 1 at the lamp.
  float h = clamp(vUv.y, 0.0, 1.0);
  float along = smoothstep(0.0, 0.34, h) * (0.32 + 0.68 * h);

  // Drifting mist streaks down the beam.
  float angle = vUv.x * 6.2831853;
  float n1 = valueNoise(vec2(angle * 2.3 + 1.7, h * 4.2 - uTime * 0.55));
  float n2 = valueNoise(vec2(angle * 5.1 + 8.3, h * 8.5 - uTime * 0.95));
  float mist = 0.58 + 0.55 * n1 + 0.18 * n2;

  float alpha = softEdge * along * mist * uIntensity * 0.26;
  gl_FragColor = vec4(vColor * alpha, 1.0);
}
`;

const SUN_RAYS_SHADER = {
  name: 'NYCVolumetricSunRays',
  uniforms: {
    tDiffuse: { value: null as THREE.Texture | null },
    uSunScreen: { value: new THREE.Vector2(0.5, 0.6) },
    uStrength: { value: 0 },
    uAspect: { value: 16 / 9 },
    uTime: { value: 0 },
  },
  vertexShader: SUN_RAYS_VERTEX,
  fragmentShader: SUN_RAYS_FRAGMENT,
};

export function createVolumetricSystem(
  emitters: VolumetricEmitter[],
  options?: { rayStrength?: number },
): VolumetricSystem {
  const rayStrength = Math.max(0, options?.rayStrength ?? 0.85);

  const pass = new ShaderPass(SUN_RAYS_SHADER);
  pass.uniforms.uStrength.value = 0;
  pass.enabled = true;

  const group = new THREE.Group();
  group.name = 'VolumetricLightCones';
  group.renderOrder = 20;

  let enabled = true;
  let coneMesh: THREE.InstancedMesh | null = null;
  let coneGeometry: THREE.CylinderGeometry | null = null;
  let coneMaterial: THREE.ShaderMaterial | null = null;
  let coneUniforms: {
    uTime: THREE.IUniform<number>;
    uIntensity: THREE.IUniform<number>;
  } | null = null;

  if (emitters.length > 0) {
    // Unit beam: top at y=0 (lamp), open bottom at y=-1 (ground).
    coneGeometry = new THREE.CylinderGeometry(0.055, 1.0, 1.0, 16, 6, true);
    coneGeometry.translate(0, -0.5, 0);

    coneUniforms = {
      uTime: { value: 0 },
      uIntensity: { value: 1 },
    };
    coneMaterial = new THREE.ShaderMaterial({
      name: 'NYCVolumetricCone',
      uniforms: coneUniforms,
      vertexShader: CONE_VERTEX,
      fragmentShader: CONE_FRAGMENT,
      transparent: true,
      depthWrite: false,
      depthTest: true,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      toneMapped: false,
      fog: false,
    });

    coneMesh = new THREE.InstancedMesh(coneGeometry, coneMaterial, emitters.length);
    coneMesh.name = 'NYCVolumetricCones';
    coneMesh.frustumCulled = false;
    coneMesh.renderOrder = 20;
    coneMesh.instanceMatrix.setUsage(THREE.StaticDrawUsage);

    const dummy = new THREE.Object3D();
    const color = new THREE.Color();

    for (let i = 0; i < emitters.length; i++) {
      const e = emitters[i];
      const sourceY = Number.isFinite(e.y) ? e.y : 10;
      const height = Math.max(1.2, Math.min(e.height ?? 15, sourceY - 0.15));
      const radius = Math.max(0.8, e.radius ?? height * 0.2);
      const spin = fract(Math.sin(i * 12.9898 + 4.1414) * 43758.5453) * Math.PI * 2;

      dummy.position.set(e.x, sourceY, e.z);
      dummy.rotation.set(0, spin, 0);
      dummy.scale.set(radius, height, radius);
      dummy.updateMatrix();
      coneMesh.setMatrixAt(i, dummy.matrix);

      color.set(e.color);
      color.multiplyScalar(Math.max(0, e.intensity ?? 1));
      coneMesh.setColorAt(i, color);
    }
    coneMesh.instanceMatrix.needsUpdate = true;
    if (coneMesh.instanceColor) coneMesh.instanceColor.needsUpdate = true;
    group.add(coneMesh);
  }

  const forward = new THREE.Vector3();
  const sunWorld = new THREE.Vector3();

  const system: VolumetricSystem = {
    pass,
    group,

    update(camera: THREE.PerspectiveCamera, elapsed: number, state: AtmosphereState): void {
      if (coneUniforms) {
        coneUniforms.uTime.value = elapsed;
        // Beams are present in daylight but only become obvious at dusk and night.
        coneUniforms.uIntensity.value = 0.14 + 0.94 * clamp01(state.windowGlow);
      }

      if (!enabled) {
        pass.uniforms.uStrength.value = 0;
        return;
      }

      camera.updateMatrixWorld();
      camera.getWorldDirection(forward);

      pass.uniforms.uTime.value = elapsed;
      pass.uniforms.uAspect.value = camera.aspect;

      if (state.sunDir.y <= -0.06 || forward.dot(state.sunDir) <= 0.015) {
        pass.uniforms.uStrength.value = 0;
        return;
      }

      // Project a far point in the sun direction into NDC. Scale the distance
      // with the camera far plane so the direction is identical at any range.
      const sunDistance = Math.max(100, camera.far * 0.45);
      sunWorld.copy(camera.position).addScaledVector(state.sunDir, sunDistance);
      sunWorld.project(camera);

      const visible = Number.isFinite(sunWorld.x) && Number.isFinite(sunWorld.y)
        && Number.isFinite(sunWorld.z) && sunWorld.z < 1.0;
      if (!visible) {
        pass.uniforms.uStrength.value = 0;
        return;
      }

      const screenX = sunWorld.x * 0.5 + 0.5;
      const screenY = sunWorld.y * 0.5 + 0.5;
      pass.uniforms.uSunScreen.value.set(screenX, screenY);

      // The glow may enter from just outside the frame, then fades quickly.
      const edgeDistance = Math.max(Math.abs(sunWorld.x), Math.abs(sunWorld.y));
      const edgeFade = 1 - smoothRange(0.94, 1.42, edgeDistance);
      const sunUp = smoothRange(-0.05, 0.08, state.sunDir.y);
      const facing = smoothRange(0.015, 0.28, forward.dot(state.sunDir));
      const nightFade = 1 - 0.62 * clamp01(state.nightFactor);

      pass.uniforms.uStrength.value = rayStrength * sunUp * facing * edgeFade * nightFade;
    },

    setEnabled(value: boolean): void {
      enabled = value;
      pass.enabled = value;
      group.visible = value;
      if (!value) pass.uniforms.uStrength.value = 0;
    },

    dispose(): void {
      if (coneMesh && coneGeometry && coneMaterial) {
        group.remove(coneMesh);
        coneMesh.dispose();
        coneGeometry.dispose();
        coneMaterial.dispose();
      }
      const disposable = pass as unknown as { dispose?: () => void };
      if (typeof disposable.dispose === 'function') disposable.dispose();
      else pass.material.dispose();
    },
  };

  return system;
}
