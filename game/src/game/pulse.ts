/**
 * The field pulse: a single expanding pressure wave emitted by the survey emitter.
 * It carries no render geometry. Worlds are lit by real lights and materials; the pulse
 * exists for gameplay (stunning the Still, mapping rooms) and for a short light flash.
 */

import * as THREE from 'three';
import { clamp } from './rng';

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

export class PulseField {
  readonly pulse: PulseState = {
    active: false,
    age: 0,
    duration: 0.92,
    radius: 0,
    maxRadius: 42,
    origin: new THREE.Vector3(),
    lastFiredAt: -100,
    lastFiredPos: new THREE.Vector3(),
    totalScans: 0,
  };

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

  /** True if the wave has reached, or very recently passed, a world position. */
  isPulseTouched(pos: THREE.Vector3, now: number): boolean {
    const p = this.pulse;
    const dx = pos.x - p.lastFiredPos.x;
    const dz = pos.z - p.lastFiredPos.z;
    const dist = Math.hypot(dx, dz);
    if (p.active && dist <= Math.max(p.radius, 1.5) + 0.8) return true;
    return now - p.lastFiredAt < 1.6 && dist < p.maxRadius;
  }

  /** 0..1 strength of the wavefront at a world point (for map rings and beacons). */
  strengthAt(pos: THREE.Vector3, now: number): number {
    const p = this.pulse;
    if (!p.active) return 0;
    const dist = pos.distanceTo(p.origin);
    return Math.exp(-Math.pow((dist - p.radius) / 1.4, 2));
  }

  update(dt: number): void {
    const p = this.pulse;
    if (!p.active) return;
    p.age += dt;
    const t = clamp(p.age / p.duration, 0, 1);
    const eased = 1 - Math.pow(1 - t, 2.6);
    p.radius = p.maxRadius * eased;
    if (t >= 1) {
      p.active = false;
      p.radius = p.maxRadius;
    }
  }

  /** 0..1 envelope for the light flash, fading faster than the wavefront. */
  flashEnvelope(): number {
    const p = this.pulse;
    if (!p.active) return 0;
    return Math.pow(1 - clamp(p.age / p.duration, 0, 1), 1.6);
  }

  reset(): void {
    const p = this.pulse;
    p.active = false;
    p.radius = 0;
    p.age = 0;
    p.lastFiredAt = -100;
    p.totalScans = 0;
  }
}
