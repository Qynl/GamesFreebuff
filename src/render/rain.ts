import * as THREE from 'three';

/** Thin, drifting rain streaks around the active camera. One draw call. */
export interface RainSystem {
  mesh: THREE.LineSegments;
  update(camera: THREE.Camera, elapsed: number, dt: number): void;
  setEnabled(enabled: boolean): void;
  setOpacity(opacity: number): void;
  /** Rain strength 0..1 (drop count + opacity) and wind multiplier. */
  setIntensity(strength: number, wind?: number): void;
  dispose(): void;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const RAIN_VERTEX = /* glsl */ `
attribute vec3 aSeed;
attribute float aEnd;
uniform vec3 uCenter;
uniform vec3 uBox;
uniform float uTime;
uniform vec2 uWind;
varying float vFade;

void main() {
  float speed = 15.0 + 11.0 * aSeed.z;
  float fall = mod(aSeed.y * uBox.y + uTime * speed, uBox.y);
  float y = uBox.y - fall;
  vec3 base = vec3(
    (aSeed.x - 0.5) * uBox.x,
    y,
    (aSeed.z - 0.5) * uBox.z
  );
  vec3 velocity = vec3(uWind.x, -speed, uWind.y);
  vec3 world = uCenter + base + velocity * aEnd * 0.036;
  vec4 mv = viewMatrix * vec4(world, 1.0);
  gl_Position = projectionMatrix * mv;
  // Fade near camera and at the bottom/top of the box.
  float depthFade = smoothstep(1.0, 5.0, -mv.z) * (1.0 - smoothstep(42.0, 62.0, -mv.z));
  float verticalFade = smoothstep(0.0, 2.0, y) * (1.0 - smoothstep(uBox.y - 3.0, uBox.y, y));
  vFade = depthFade * verticalFade * mix(0.45, 1.0, aEnd);
}
`;

const RAIN_FRAGMENT = /* glsl */ `
precision highp float;
uniform float uOpacity;
varying float vFade;

void main() {
  if (vFade <= 0.001) discard;
  gl_FragColor = vec4(0.62, 0.76, 1.0, vFade * uOpacity);
}
`;

export function createRain(count = 1100): RainSystem {
  const rng = mulberry32(0x7261696e);
  const seeds = new Float32Array(count * 2 * 3);
  const ends = new Float32Array(count * 2);
  const positions = new Float32Array(count * 2 * 3);
  for (let i = 0; i < count; i++) {
    const sx = rng();
    const sy = rng();
    const sz = rng();
    for (let k = 0; k < 2; k++) {
      const o = (i * 2 + k) * 3;
      positions[o] = 0;
      positions[o + 1] = 0;
      positions[o + 2] = 0;
      seeds[o] = sx;
      seeds[o + 1] = sy;
      seeds[o + 2] = sz;
      ends[i * 2 + k] = k;
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 3));
  geometry.setAttribute('aEnd', new THREE.BufferAttribute(ends, 1));
  geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e6);

  const uniforms = {
    uCenter: { value: new THREE.Vector3() },
    uBox: { value: new THREE.Vector3(48, 34, 48) },
    uTime: { value: 0 },
    uWind: { value: new THREE.Vector2(-1.8, 0.9) },
    uOpacity: { value: 0.22 },
  };

  const material = new THREE.ShaderMaterial({
    name: 'NYCRain',
    uniforms,
    vertexShader: RAIN_VERTEX,
    fragmentShader: RAIN_FRAGMENT,
    transparent: true,
    depthWrite: false,
    depthTest: true,
    blending: THREE.AdditiveBlending,
    fog: false,
  });

  const mesh = new THREE.LineSegments(geometry, material);
  mesh.name = 'NYC_Rain';
  mesh.frustumCulled = false;
  mesh.renderOrder = 15;

  let enabled = true;
  let baseOpacity = 0.22;
  let strengthNow = 1;
  const forward = new THREE.Vector3();

  const applyIntensity = (): void => {
    const s = Math.min(1, Math.max(0, strengthNow));
    const drops = Math.max(1, Math.round(count * (0.2 + 0.8 * s)));
    geometry.setDrawRange(0, drops * 2);
    uniforms.uOpacity.value = baseOpacity * (0.5 + 0.7 * s);
  };

  return {
    mesh,
    update(camera: THREE.Camera, elapsed: number, _dt: number): void {
      if (!enabled) return;
      camera.getWorldDirection(forward);
      uniforms.uCenter.value.copy(camera.position).addScaledVector(forward, 19);
      uniforms.uTime.value = elapsed;
    },
    setEnabled(value: boolean): void {
      enabled = value;
      mesh.visible = value;
    },
    setOpacity(opacity: number): void {
      baseOpacity = opacity;
      applyIntensity();
    },
    setIntensity(strength: number, wind = 1): void {
      strengthNow = strength;
      applyIntensity();
      uniforms.uWind.value.set(-1.8 * (0.35 + 0.65 * wind), 0.9 * (0.35 + 0.65 * wind));
    },
    dispose(): void {
      geometry.dispose();
      material.dispose();
    },
  };
}
