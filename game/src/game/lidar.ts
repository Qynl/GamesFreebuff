/** The LiDAR instrument: expanding pulse state and the real 3D point-cloud layer. */

import * as THREE from 'three';
import { clamp, mulberry32 } from './rng';
import type { PointSample } from './geometry';

export interface PulseState {
  active: boolean;
  age: number;
  duration: number;
  radius: number;
  maxRadius: number;
  origin: THREE.Vector3;
  lastFiredAt: number;
  lastFiredPos: THREE.Vector3;
  totalScans: number;
}

const vertexShader = /* glsl */ `
  attribute vec3 aColor;
  attribute float aSeed;
  attribute float aSeen;
  uniform vec3 uCenter;
  uniform float uRadius;
  uniform float uPulse;
  uniform float uTime;
  uniform float uSize;
  uniform float uPR;
  uniform float uMaxDist;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    float d = distance(wp.xyz, uCenter);
    float front = 0.0;
    float within = 0.0;
    if (uPulse > 0.002) {
      float band = 0.55 + uRadius * 0.018;
      front = exp(-pow((d - uRadius) / band, 2.0));
      within = (1.0 - smoothstep(uRadius - 0.05, uRadius + 0.25, d)) * uPulse;
    }
    float reveal = max(aSeen, within);
    if (reveal < 0.015) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      gl_PointSize = 0.0;
      vAlpha = 0.0;
      vColor = vec3(0.0);
      return;
    }
    float distFade = 1.0 - smoothstep(uMaxDist * 0.62, uMaxDist, d);
    float nearFade = smoothstep(0.7, 1.6, d);
    float twinkle = 0.64 + 0.36 * sin(uTime * 2.1 + aSeed * 43.0 + wp.x * 1.7 + wp.z * 2.3);
    float strength = (0.155 * aSeen * (0.6 + 0.4 * twinkle) + front * 1.9 * uPulse + 0.11 * within * twinkle) * distFade * nearFade;
    vAlpha = clamp(strength, 0.0, 2.3);
    float heat = clamp(front * 1.4 * uPulse + 0.12, 0.0, 1.0);
    vColor = mix(aColor, vec3(0.68, 0.95, 1.0), heat);
    vec4 mv = viewMatrix * wp;
    gl_Position = projectionMatrix * mv;
    float depth = max(-mv.z, 0.85);
    float sz = uSize * uPR * (1.0 + front * 1.8 + uPulse * 0.25) * (8.5 / depth);
    gl_PointSize = clamp(sz, 1.0, 7.5);
  }
`;

const fragmentShader = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float r = length(c);
    if (r > 0.5) discard;
    float a = smoothstep(0.5, 0.06, r);
    float core = smoothstep(0.26, 0.0, r);
    vec3 col = vColor * (1.2 + vAlpha) + vec3(0.5, 0.65, 0.7) * core * 0.5;
    gl_FragColor = vec4(col * vAlpha * a, vAlpha * a * 0.92);
  }
`;

export class LidarSystem {
  readonly points: THREE.Points;
  readonly material: THREE.ShaderMaterial;
  readonly pulse: PulseState = {
    active: false,
    age: 0,
    duration: 0.95,
    radius: 0,
    maxRadius: 27,
    origin: new THREE.Vector3(),
    lastFiredAt: -100,
    lastFiredPos: new THREE.Vector3(),
    totalScans: 0,
  };
  private readonly seen: Float32Array;
  private readonly positions: Float32Array;
  private readonly seenAttr: THREE.BufferAttribute;
  private readonly count: number;
  private pulseClock = 0;

  constructor(sample: PointSample, opts: { pointSize?: number; seed?: number } = {}) {
    this.count = sample.count;
    this.positions = sample.positions;
    this.seen = new Float32Array(sample.count);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(sample.positions, 3));
    geo.setAttribute('normal', new THREE.BufferAttribute(sample.normals, 3));
    geo.setAttribute('aColor', new THREE.BufferAttribute(sample.colors, 3));
    const seeds = new Float32Array(sample.count);
    const rng = mulberry32(opts.seed ?? 1337);
    for (let i = 0; i < sample.count; i++) seeds[i] = rng();
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));
    this.seenAttr = new THREE.BufferAttribute(this.seen, 1);
    this.seenAttr.setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute('aSeen', this.seenAttr);
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(40, 2, 40), 90);
    this.material = new THREE.ShaderMaterial({
      uniforms: {
        uCenter: { value: new THREE.Vector3() },
        uRadius: { value: 0 },
        uPulse: { value: 0 },
        uTime: { value: 0 },
        uSize: { value: opts.pointSize ?? 2.6 },
        uPR: { value: Math.min(window.devicePixelRatio || 1, 1.75) },
        uMaxDist: { value: 34 },
      },
      vertexShader,
      fragmentShader,
      transparent: true,
      depthWrite: false,
      depthTest: true,
      blending: THREE.AdditiveBlending,
    });
    this.points = new THREE.Points(geo, this.material);
    this.points.name = 'LiDARPointCloud';
    this.points.frustumCulled = false;
    this.points.renderOrder = 4;
  }

  get pointCount(): number {
    return this.count;
  }

  fire(origin: THREE.Vector3, now: number): void {
    const p = this.pulse;
    p.active = true;
    p.age = 0;
    p.radius = 0;
    p.origin.copy(origin);
    p.lastFiredAt = now;
    p.lastFiredPos.copy(origin);
    p.totalScans++;
  }

  /** True if the Still at `pos` is currently revealed by an active or very recent pulse. */
  isRecentlyScanned(pos: THREE.Vector3, now: number): boolean {
    const p = this.pulse;
    const dx = pos.x - p.lastFiredPos.x;
    const dz = pos.z - p.lastFiredPos.z;
    const dist = Math.hypot(dx, dz);
    if (p.active && dist <= Math.max(p.radius, 1.5) + 0.8) return true;
    return now - p.lastFiredAt < 1.5 && dist < p.maxRadius;
  }

  /** 0..1 strength of the wavefront at a world point (used for HUD / beacons). */
  scanPulseAt(pos: THREE.Vector3, now: number): number {
    const p = this.pulse;
    if (!p.active) return 0;
    const dist = pos.distanceTo(p.origin);
    return Math.exp(-Math.pow((dist - p.radius) / 1.4, 2));
  }

  update(dt: number, cameraPos: THREE.Vector3, now: number, pixelRatio: number): void {
    this.pulseClock += dt;
    const p = this.pulse;
    const u = this.material.uniforms;
    u.uTime.value = now;
    u.uPR.value = pixelRatio;
    u.uCenter.value.copy(cameraPos);
    if (p.active) {
      p.age += dt;
      const t = clamp(p.age / p.duration, 0, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      p.radius = p.maxRadius * eased;
      if (t >= 1) {
        p.active = false;
        p.radius = p.maxRadius;
      }
    }
    const envelope = p.active ? 1 - Math.pow(clamp(p.age / p.duration, 0, 1), 4) : 0;
    u.uPulse.value = envelope;
    u.uRadius.value = p.active ? p.radius : p.radius || 0;
    // Update scan memory. Only touch seen values that matter.
    const r2 = (p.active ? p.radius : -1) * (p.active ? p.radius : -1);
    const cx = cameraPos.x;
    const cy = cameraPos.y;
    const cz = cameraPos.z;
    const arr = this.positions;
    const seen = this.seen;
    const gain = dt * 2.8;
    const decay = dt * 0.02;
    const active = p.active;
    for (let i = 0, j = 0; i < this.count; i++, j += 3) {
      const dx = arr[j] - cx;
      const dy = arr[j + 1] - cy;
      const dz = arr[j + 2] - cz;
      if (active && dx * dx + dy * dy + dz * dz < r2) {
        if (seen[i] < 1) seen[i] = Math.min(1, seen[i] + gain);
      } else if (seen[i] > 0) {
        seen[i] = Math.max(0, seen[i] - decay);
      }
    }
    this.seenAttr.needsUpdate = true;
  }

  /** Fast-forward scan memory for screenshot setups or teleports. */
  primeAt(origin: THREE.Vector3, radius: number, value = 0.85): void {
    const arr = this.positions;
    const r2 = radius * radius;
    for (let i = 0, j = 0; i < this.count; i++, j += 3) {
      const dx = arr[j] - origin.x;
      const dy = arr[j + 1] - origin.y;
      const dz = arr[j + 2] - origin.z;
      if (dx * dx + dy * dy + dz * dz < r2) this.seen[i] = Math.max(this.seen[i], value);
    }
    this.seenAttr.needsUpdate = true;
  }

  reset(): void {
    this.seen.fill(0);
    this.seenAttr.needsUpdate = true;
    this.pulse.active = false;
    this.pulse.radius = 0;
    this.pulse.age = 0;
    this.pulse.lastFiredAt = -100;
    this.pulse.totalScans = 0;
  }

  dispose(): void {
    this.points.geometry.dispose();
    this.material.dispose();
  }
}
