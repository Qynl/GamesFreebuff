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
  /** Points inside the pulse sphere, updated while the pulse is active. */
  returned: number;
}

const vertexShader = /* glsl */ `
  attribute vec3 aColor;
  attribute float aSeed;
  attribute float aSeen;
  attribute float aPersist;
  uniform vec3 uCenter;
  uniform vec3 uView;
  uniform float uSweepOn;
  uniform float uRadius;
  uniform float uPulse;
  uniform float uTime;
  uniform float uSize;
  uniform float uPR;
  uniform float uMaxDist;
  uniform float uGain;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vHeat;

  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vec3 rel = wp.xyz - uCenter;
    float d = length(rel);
    float front = 0.0;
    float within = 0.0;
    if (uPulse > 0.002) {
      float band = 0.5 + uRadius * 0.016;
      front = exp(-pow((d - uRadius) / band, 2.0));
      within = (1.0 - smoothstep(uRadius - 0.05, uRadius + 0.25, d)) * uPulse;
    }
    // The scanner keeps a live forward fan open: surfaces in front of the lens slowly resolve.
    float sweep = 0.0;
    if (uSweepOn > 0.5 && d > 0.45 && d < 11.0) {
      float cd = dot(rel / max(d, 0.0001), uView);
      sweep = smoothstep(0.88, 0.975, cd) * (1.0 - smoothstep(6.0, 11.0, d));
    }
    float reveal = max(aSeen, max(within, sweep * 0.85));
    if (reveal < 0.015) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      gl_PointSize = 0.0;
      vAlpha = 0.0;
      vHeat = 0.0;
      vColor = vec3(0.0);
      return;
    }
    float distFade = 1.0 - smoothstep(uMaxDist * 0.68, uMaxDist, d);
    float nearFade = smoothstep(0.45, 1.25, d);
    float twinkle = 0.62 + 0.38 * sin(uTime * 2.15 + aSeed * 43.0 + wp.x * 1.7 + wp.z * 2.3);
    // Surveyed rooms are stored permanently (aPersist): they never fade back to black.
    // uGain scales brightness down as the point budget rises, so dense tiers never white out.
    float memo = max(aSeen, aPersist * 0.92);
    float strength = (0.4 * memo * (0.58 + 0.42 * twinkle) + 0.07 * aPersist * (0.6 + 0.4 * twinkle) + front * 1.7 * uPulse + 0.07 * within * twinkle + sweep * 0.26 * (0.6 + 0.4 * twinkle)) * distFade * nearFade * uGain;
    vAlpha = clamp(strength, 0.0, 2.2);
    float heat = clamp(front * 1.3 * uPulse + within * 0.2 + sweep * 0.45, 0.0, 1.0);
    vHeat = heat;
    vec3 surveyTint = vec3(0.33, 0.8, 0.95);
    vColor = mix(mix(aColor, surveyTint, 0.55) * 1.35, vec3(0.66, 0.95, 1.0), heat);
    vec4 mv = viewMatrix * wp;
    gl_Position = projectionMatrix * mv;
    float depth = max(-mv.z, 0.85);
    float sz = uSize * uPR * (1.0 + front * 1.5 + uPulse * 0.18 + sweep * 0.2) * (8.5 / depth);
    gl_PointSize = clamp(sz, 1.2, 7.5);
  }
`;

const fragmentShader = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  varying float vHeat;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float r = length(c);
    if (r > 0.5) discard;
    float a = smoothstep(0.5, 0.08, r);
    float core = smoothstep(0.27, 0.0, r);
    vec3 col = vColor * (1.05 + vAlpha * 0.55) + vec3(0.5, 0.68, 0.74) * core * (0.35 + vHeat * 0.45);
    gl_FragColor = vec4(col * vAlpha * a, vAlpha * a * 0.92);
  }
`;

export class LidarSystem {
  readonly points: THREE.Points;
  readonly material: THREE.ShaderMaterial;
  readonly pulse: PulseState = {
    active: false,
    age: 0,
    duration: 1.08,
    radius: 0,
    maxRadius: 42,
    origin: new THREE.Vector3(),
    lastFiredAt: -100,
    lastFiredPos: new THREE.Vector3(),
    totalScans: 0,
    returned: 0,
  };
  private readonly seen: Float32Array;
  /** 1 for points inside a surveyed room: permanent memory that never decays. */
  private readonly persist: Float32Array;
  private readonly positions: Float32Array;
  private readonly seenAttr: THREE.BufferAttribute;
  private readonly persistAttr: THREE.BufferAttribute;
  private readonly count: number;
  private readonly fwd = new THREE.Vector3(0, 0, -1);

  constructor(sample: PointSample, opts: { pointSize?: number; seed?: number; gain?: number } = {}) {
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
    this.persist = new Float32Array(sample.count);
    this.persistAttr = new THREE.BufferAttribute(this.persist, 1);
    this.persistAttr.setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute('aPersist', this.persistAttr);
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(40, 2, 40), 95);
    this.material = new THREE.ShaderMaterial({
      uniforms: {
        uCenter: { value: new THREE.Vector3() },
        uView: { value: new THREE.Vector3(0, 0, -1) },
        uSweepOn: { value: 1 },
        uRadius: { value: 0 },
        uPulse: { value: 0 },
        uTime: { value: 0 },
        uSize: { value: opts.pointSize ?? 2.9 },
        uPR: { value: Math.min(window.devicePixelRatio || 1, 1.75) },
        uMaxDist: { value: 42 },
        uGain: { value: opts.gain ?? 1 },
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

  /** Number of cloud points whose XZ falls inside a world-space rectangle (room survey count). */
  countInRect(minX: number, maxX: number, minZ: number, maxZ: number): number {
    const arr = this.positions;
    let n = 0;
    for (let i = 0, j = 0; i < this.count; i++, j += 3) {
      const x = arr[j];
      const z = arr[j + 2];
      if (x >= minX && x <= maxX && z >= minZ && z <= maxZ) n++;
    }
    return n;
  }

  /** Per-room cloud stats: total points, currently lit points and permanently stored points. */
  rectStats(minX: number, maxX: number, minZ: number, maxZ: number): { total: number; seen: number; persistent: number } {
    const arr = this.positions;
    let total = 0;
    let seen = 0;
    let persistent = 0;
    for (let i = 0, j = 0; i < this.count; i++, j += 3) {
      const x = arr[j];
      const z = arr[j + 2];
      if (x < minX || x > maxX || z < minZ || z > maxZ) continue;
      total++;
      if (this.seen[i] > 0.2) seen++;
      if (this.persist[i] > 0.5) persistent++;
    }
    return { total, seen, persistent };
  }

  fire(origin: THREE.Vector3, now: number): void {
    const p = this.pulse;
    p.active = true;
    p.age = 0;
    p.radius = 0;
    p.returned = 0;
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
    return now - p.lastFiredAt < 1.6 && dist < p.maxRadius;
  }

  /** 0..1 strength of the wavefront at a world point (used for HUD / beacons). */
  scanPulseAt(pos: THREE.Vector3, now: number): number {
    const p = this.pulse;
    if (!p.active) return 0;
    const dist = pos.distanceTo(p.origin);
    return Math.exp(-Math.pow((dist - p.radius) / 1.4, 2));
  }

  /**
   * Advances the pulse and the point-cloud memory. When `forward` is given, points in a forward
   * scan fan slowly build up even between pulses, so every room resolves as measured space.
   */
  update(dt: number, cameraPos: THREE.Vector3, now: number, pixelRatio: number, forward?: THREE.Vector3): void {
    const p = this.pulse;
    const u = this.material.uniforms;
    u.uTime.value = now;
    u.uPR.value = pixelRatio;
    u.uCenter.value.copy(cameraPos);
    if (forward) {
      this.fwd.copy(forward).normalize();
      (u.uView.value as THREE.Vector3).copy(this.fwd);
      u.uSweepOn.value = 1;
    } else {
      u.uSweepOn.value = 0;
    }
    if (p.active) {
      p.age += dt;
      const t = clamp(p.age / p.duration, 0, 1);
      const eased = 1 - Math.pow(1 - t, 2.6);
      p.radius = p.maxRadius * eased;
      if (t >= 1) {
        p.active = false;
        p.radius = p.maxRadius;
      }
    }
    const envelope = p.active ? 1 - Math.pow(clamp(p.age / p.duration, 0, 1), 4) : 0;
    u.uPulse.value = envelope;
    u.uRadius.value = p.active ? p.radius : p.radius || 0;

    const active = p.active;
    const r = active ? p.radius : 0;
    const r2 = r * r;
    const cx = cameraPos.x;
    const cy = cameraPos.y;
    const cz = cameraPos.z;
    const arr = this.positions;
    const seen = this.seen;
    const persist = this.persist;
    const gain = dt * 3.4;
    const sweepGain = forward ? dt * 0.55 : 0;
    const decay = dt * 0.0045;
    const fx = this.fwd.x;
    const fy = this.fwd.y;
    const fz = this.fwd.z;
    const doSweep = !!forward;
    let returned = 0;
    for (let i = 0, j = 0; i < this.count; i++, j += 3) {
      const dx = arr[j] - cx;
      const dy = arr[j + 1] - cy;
      const dz = arr[j + 2] - cz;
      const d2 = dx * dx + dy * dy + dz * dz;
      if (persist[i] > 0.5) {
        // Surveyed room memory is permanent; it does not decay with distance, time or sweep.
        if (seen[i] < 1) seen[i] = Math.max(seen[i], Math.min(1, seen[i] + gain));
        if (active && d2 < r2) returned++;
        continue;
      }
      if (active && d2 < r2) {
        returned++;
        if (seen[i] < 1) seen[i] = Math.min(1, seen[i] + gain);
      } else if (doSweep && d2 < 121 && d2 > 0.2) {
        const d = Math.sqrt(d2);
        if ((dx * fx + dy * fy + dz * fz) / d > 0.9) {
          if (seen[i] < 1) seen[i] = Math.min(1, seen[i] + sweepGain);
          continue;
        }
        if (seen[i] > 0) seen[i] = Math.max(0, seen[i] - decay);
      } else if (seen[i] > 0) {
        seen[i] = Math.max(0, seen[i] - decay);
      }
    }
    if (active) p.returned = returned;
    this.seenAttr.needsUpdate = true;
  }

  /** Fast-forward scan memory for screenshot setups, room surveys or teleports. */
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

  /** Fast-forward scan memory for an axis-aligned room box (used when a room is first surveyed). */
  primeRect(minX: number, maxX: number, minZ: number, maxZ: number, value = 0.9, persistent = false): void {
    const arr = this.positions;
    for (let i = 0, j = 0; i < this.count; i++, j += 3) {
      const x = arr[j];
      const z = arr[j + 2];
      if (x >= minX && x <= maxX && z >= minZ && z <= maxZ) {
        this.seen[i] = Math.max(this.seen[i], value);
        if (persistent) this.persist[i] = 1;
      }
    }
    this.seenAttr.needsUpdate = true;
    if (persistent) this.persistAttr.needsUpdate = true;
  }

  /** Permanently store a surveyed room rect in the point cloud. */
  surveyRect(minX: number, maxX: number, minZ: number, maxZ: number): void {
    this.primeRect(minX, maxX, minZ, maxZ, 1, true);
  }

  reset(): void {
    this.seen.fill(0);
    this.persist.fill(0);
    this.seenAttr.needsUpdate = true;
    this.persistAttr.needsUpdate = true;
    this.pulse.active = false;
    this.pulse.radius = 0;
    this.pulse.age = 0;
    this.pulse.returned = 0;
    this.pulse.lastFiredAt = -100;
    this.pulse.totalScans = 0;
  }

  dispose(): void {
    this.points.geometry.dispose();
    this.material.dispose();
  }
}
