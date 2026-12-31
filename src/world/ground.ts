import * as THREE from 'three';
import type { AtmosphereState } from '../render/atmosphere';
import type { TextureLibrary } from '../render/textures';
import { WORLD_EXTENT } from '../config';
import type { MapDataset, ParkData, StreetData } from './types';
import { CURB_HEIGHT, STREET_GLOW_PAD } from './streetscape';

/**
 * Wet Midtown carriageway: one huge mesh CURB_HEIGHT below the sidewalk,
 * with a Canvas-drawn road/park mask, procedural puddles in the shader and a
 * screen-projected planar reflection. The raised sidewalks, curbs, gutters
 * and road paint come from streetscape.ts.
 */

export interface GroundSystem {
  mesh: THREE.Mesh;
  material: THREE.ShaderMaterial;
  setTime(elapsed: number): void;
  setAtmosphere(state: AtmosphereState): void;
  setReflectionMatrix(matrix: THREE.Matrix4): void;
  setReflectionTexture(texture: THREE.Texture | null): void;
  /** Warm street-lamp pools baked by streetscape.ts (same uv layout as the mask). */
  setStreetGlow(texture: THREE.Texture): void;
  setReflectionsEnabled(enabled: boolean): void;
  dispose(): void;
}

const MASK_SIZE = 2048;
const PAD = STREET_GLOW_PAD;

function tracePolyline(ctx: CanvasRenderingContext2D, pts: number[], toPx: (x: number, z: number) => [number, number]): void {
  if (pts.length < 4) return;
  const [x0, y0] = toPx(pts[0], pts[1]);
  ctx.moveTo(x0, y0);
  for (let i = 2; i < pts.length; i += 2) {
    const [x, y] = toPx(pts[i], pts[i + 1]);
    ctx.lineTo(x, y);
  }
}

function drawStreetMask(
  ctx: CanvasRenderingContext2D,
  streets: StreetData[],
  parks: ParkData[],
  toPx: (x: number, z: number) => [number, number],
  metersToPx: number,
): void {
  // 1. Carriageways in red.
  ctx.globalCompositeOperation = 'lighter';
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const order: Record<string, number> = { other: 0, street: 1, avenue: 2 };
  const sorted = [...streets].sort((a, b) => (order[a.kind] ?? 0) - (order[b.kind] ?? 0));
  ctx.strokeStyle = '#ff0000';
  for (const s of sorted) {
    ctx.lineWidth = Math.max(1.4, (s.width + 2.0) * metersToPx);
    ctx.beginPath();
    tracePolyline(ctx, s.pts, toPx);
    ctx.stroke();
  }

  // 2. Parks and plazas in green.
  ctx.fillStyle = '#00ff00';
  for (const park of parks) {
    for (const ring of park.rings) {
      if (ring.length < 6) continue;
      ctx.beginPath();
      const [x0, y0] = toPx(ring[0], ring[1]);
      ctx.moveTo(x0, y0);
      for (let i = 2; i < ring.length; i += 2) {
        const [x, y] = toPx(ring[i], ring[i + 1]);
        ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fill();
    }
  }

  // Lane paint is real geometry in streetscape.ts, so the mask holds only
  // carriageway (red) and park (green).
  ctx.globalCompositeOperation = 'source-over';
}

function buildGroundMask(dataset: MapDataset, minX: number, maxX: number, minZ: number, maxZ: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = MASK_SIZE;
  canvas.height = MASK_SIZE;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('2D canvas is unavailable for the ground mask.');
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, MASK_SIZE, MASK_SIZE);

  const spanX = maxX - minX;
  const spanZ = maxZ - minZ;
  const toPx = (x: number, z: number): [number, number] => [
    ((x - minX) / spanX) * MASK_SIZE,
    ((z - minZ) / spanZ) * MASK_SIZE,
  ];
  drawStreetMask(ctx, dataset.streets, dataset.parks, toPx, MASK_SIZE / ((spanX + spanZ) * 0.5));

  const texture = new THREE.CanvasTexture(canvas);
  texture.name = 'NYC_GroundMask';
  texture.flipY = false;
  texture.colorSpace = THREE.NoColorSpace;
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = true;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

const GROUND_VERTEX = /* glsl */ `
varying vec3 vWorldPos;
varying vec2 vMaskUv;
varying vec4 vReflectCoord;

uniform mat4 uReflectionMatrix;

void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorldPos = world.xyz;
  vMaskUv = uv;
  vReflectCoord = uReflectionMatrix * world;
  gl_Position = projectionMatrix * viewMatrix * world;
}
`;

const GROUND_FRAGMENT = /* glsl */ `
precision highp float;

uniform sampler2D tReflection;
uniform sampler2D tMask;
uniform sampler2D tAsphaltMap;
uniform sampler2D tPaverMap;
uniform sampler2D tGrassMap;
uniform sampler2D tGlow;
uniform float uGlow;
uniform float uReflections;
uniform float uTime;
uniform float uFogDensity;
uniform float uWetness;
uniform vec3 uSunColor;
uniform vec3 uAmbient;
uniform vec3 uFogColor;

varying vec3 vWorldPos;
varying vec2 vMaskUv;
varying vec4 vReflectCoord;

float hash21(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm2(vec2 p) {
  return vnoise(p) * 0.62 + vnoise(p * 2.07 + vec2(7.3, 1.9)) * 0.38;
}

void main() {
  vec2 wp = vWorldPos.xz;
  vec4 mask = texture2D(tMask, vMaskUv);
  float road = smoothstep(0.3, 0.68, mask.r);
  float park = smoothstep(0.3, 0.7, mask.g) * (1.0 - road * 0.92);

  vec3 asphalt = texture2D(tAsphaltMap, wp / 6.5).rgb * 1.5;
  vec3 paver = texture2D(tPaverMap, wp / 4.6).rgb;
  vec3 grass = texture2D(tGrassMap, wp / 4.0).rgb;

  vec3 albedo = mix(paver, asphalt, road);
  albedo = mix(albedo, grass, park);

  float large = fbm2(wp * 0.036 + vec2(1.7, 5.2));
  albedo *= 0.9 + 0.22 * large;
  // Rain darkens and enriches the asphalt; dry roads stay pale and dusty.
  float wet = clamp(uWetness, 0.0, 1.0);
  albedo *= mix(1.0, 0.8 + 0.14 * vnoise(wp * 0.45), road * (0.35 + 0.65 * wet));
  albedo *= mix(1.0, 0.93, (1.0 - wet) * (1.0 - road));

  // Rain puddles: broad, soft-edged pools that mostly sit on the carriageway.
  float puddleNoise = fbm2(wp * 0.085 + vec2(3.1, 8.7));
  float puddleFine = fbm2(wp * 0.29 + vec2(0.7, 2.3));
  float puddle = smoothstep(0.55, 0.7, puddleNoise * 0.7 + puddleFine * 0.3);
  puddle = max(puddle, smoothstep(0.6, 0.74, vnoise(wp * 0.2 + vec2(11.3, 4.9))) * 0.7);
  puddle *= mix(0.28, 1.0, road);
  // Puddles only survive while the pavement is wet.
  puddle *= smoothstep(0.22, 0.85, uWetness);

  vec3 light = uAmbient + uSunColor * (0.42 + 0.25 * large);
  vec3 color = albedo * light;
  // Street lamps at night: warm pools baked from every real lamp position,
  // plus a faint city-glow lift so unlit asphalt never falls to pure black.
  vec3 lamp = texture2D(tGlow, vMaskUv).rgb * uGlow;
  color += albedo * (lamp * 2.5 + vec3(0.045, 0.06, 0.11) * uGlow);

  // Planar reflection: a soft, dark mirror that sharpens inside puddles and
  // breaks up in the rain ripples.
  vec2 proj = vReflectCoord.xy / max(vReflectCoord.w, 0.0001);
  vec2 ripple = vec2(
    fbm2(wp * 1.25 + vec2(uTime * 0.28, 0.0)),
    fbm2(wp * 1.25 - vec2(4.0, uTime * 0.24))
  ) - 0.5;
  vec2 ruv = clamp(proj + ripple * mix(0.0012, 0.0042, puddle), 0.002, 0.998);
  vec3 refl = texture2D(tReflection, ruv).rgb;

  vec2 ox = vec2(0.0045, 0.0);
  vec2 oy = vec2(0.0, 0.0065);
  vec3 reflBlur = (
    texture2D(tReflection, clamp(ruv + ox, 0.002, 0.998)).rgb +
    texture2D(tReflection, clamp(ruv - ox, 0.002, 0.998)).rgb +
    texture2D(tReflection, clamp(ruv + oy, 0.002, 0.998)).rgb +
    texture2D(tReflection, clamp(ruv - oy, 0.002, 0.998)).rgb
  ) * 0.25;
  refl = mix(reflBlur, refl, mix(0.18, 0.72, puddle));

  vec3 viewVec = normalize(cameraPosition - vWorldPos);
  float grazing = pow(1.0 - clamp(viewVec.y, 0.0, 1.0), 1.9);
  float baseReflect = mix(0.05, 0.21 + 0.22 * puddle, road);
  float strength = baseReflect * mix(0.34, 1.0, grazing) * uReflections * uWetness;
  strength = clamp(strength, 0.0, 0.6);
  color = mix(color, refl * 1.06 + color * 0.18, strength);

  float dist = distance(cameraPosition, vWorldPos);
  float fog = 1.0 - exp(-uFogDensity * uFogDensity * dist * dist * 1.05);
  color = mix(color, uFogColor, clamp(fog, 0.0, 0.94));
  gl_FragColor = vec4(color, 1.0);
}
`;

export function createGround(dataset: MapDataset, textures: TextureLibrary): GroundSystem {
  const minX = WORLD_EXTENT.minX - PAD;
  const maxX = WORLD_EXTENT.maxX + PAD;
  const minZ = WORLD_EXTENT.minZ - PAD;
  const maxZ = WORLD_EXTENT.maxZ + PAD;
  const spanX = maxX - minX;
  const spanZ = maxZ - minZ;

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute(
    'position',
    new THREE.BufferAttribute(
      new Float32Array([
        minX, 0, minZ,
        maxX, 0, minZ,
        maxX, 0, maxZ,
        minX, 0, maxZ,
      ]),
      3,
    ),
  );
  geometry.setAttribute(
    'uv',
    new THREE.BufferAttribute(new Float32Array([0, 0, 1, 0, 1, 1, 0, 1]), 2),
  );
  geometry.setIndex([0, 2, 1, 0, 3, 2]);
  geometry.computeVertexNormals();
  geometry.computeBoundingSphere();

  const mask = buildGroundMask(dataset, minX, maxX, minZ, maxZ);
  const NEUTRAL_WHITE = new THREE.Color(1, 1, 1);
  // 1x1 black stand-in until streetscape.ts hands over the baked lamp map.
  const blackGlow = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1);
  blackGlow.needsUpdate = true;

  const uniforms = {
    tReflection: { value: null as THREE.Texture | null },
    tMask: { value: mask },
    tAsphaltMap: { value: textures.asphalt.map },
    tPaverMap: { value: textures.paver.map },
    tGrassMap: { value: textures.grass.map },
    tGlow: { value: blackGlow as THREE.Texture },
    uGlow: { value: 0 },
    uReflectionMatrix: { value: new THREE.Matrix4() },
    uReflections: { value: 0 },
    uTime: { value: 0 },
    uFogDensity: { value: 0.00023 },
    uWetness: { value: 1.0 },
    uSunColor: { value: new THREE.Color(1, 0.6, 0.35) },
    uAmbient: { value: new THREE.Color(0.1, 0.12, 0.18) },
    uFogColor: { value: new THREE.Color(0.23, 0.27, 0.4) },
  };

  const material = new THREE.ShaderMaterial({
    name: 'NYCWetGround',
    uniforms,
    vertexShader: GROUND_VERTEX,
    fragmentShader: GROUND_FRAGMENT,
    depthWrite: true,
    depthTest: true,
    fog: false,
  });

  const mesh = new THREE.Mesh(geometry, material);
  mesh.name = 'NYC_Ground';
  // The carriageway sits one curb below the sidewalk plane (y = 0).
  mesh.position.y = -CURB_HEIGHT;
  mesh.receiveShadow = false;
  mesh.castShadow = false;
  mesh.frustumCulled = false;
  mesh.matrixAutoUpdate = false;
  mesh.updateMatrix();

  let reflectionsWanted = true;

  return {
    mesh,
    material,
    setTime(elapsed: number): void {
      uniforms.uTime.value = elapsed;
    },
    setAtmosphere(state: AtmosphereState): void {
      // Keep the pavement neutral and light: warm sunset light is pulled toward
      // white so sidewalks read as pale concrete, not red-brown brick.
      uniforms.uSunColor.value.copy(state.sunColor).lerp(NEUTRAL_WHITE, 0.5).multiplyScalar(state.sunIntensity * 0.42);
      uniforms.uAmbient.value
        .copy(state.hemiSky)
        .multiplyScalar(0.72 * state.hemiIntensity)
        .add(state.hemiGround.clone().multiplyScalar(0.26 * state.hemiIntensity));
      uniforms.uFogColor.value.copy(state.fogColor);
      uniforms.uFogDensity.value = state.fogDensity;
      // 0.12 = dry and matte, 1.0 = soaked and mirror-like after rain.
      uniforms.uWetness.value = Math.min(1.12, Math.max(0.08, state.wetness));
      uniforms.uGlow.value = Math.min(1, Math.max(0, (state.windowGlow - 0.3) / 0.55));
    },
    setStreetGlow(texture: THREE.Texture): void {
      uniforms.tGlow.value = texture;
    },
    setReflectionMatrix(matrix: THREE.Matrix4): void {
      uniforms.uReflectionMatrix.value.copy(matrix);
    },
    setReflectionTexture(texture: THREE.Texture | null): void {
      uniforms.tReflection.value = texture;
      uniforms.uReflections.value = reflectionsWanted && texture !== null ? 1 : 0;
    },
    setReflectionsEnabled(enabled: boolean): void {
      reflectionsWanted = enabled;
      uniforms.uReflections.value = enabled && uniforms.tReflection.value !== null ? 1 : 0;
    },
    dispose(): void {
      mask.dispose();
      blackGlow.dispose();
      geometry.dispose();
      material.dispose();
    },
  };
}
