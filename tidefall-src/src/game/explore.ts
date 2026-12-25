import { clamp, damp } from './noise';
import { RideInput } from './physics';
import { HOME, collideSurf, collideWorld } from './world';

/**
 * Free-roam jet board: the open-world way to travel Blackreach.
 * W/S throttle and brake, A/D steer, Space fires a boost burst.
 */
export class ExploreState {
  x = HOME.x;
  z = HOME.z;
  heading = HOME.heading;
  speed = 8;
  steer = 0;
  y = 0.5;
  pitch = 0;
  roll = 0;
  boost = 1;
  boostTime = 0;
  boostK = 0;
  boostTick = 0;
  distance = 0;
  topSpeed = 0;

  reset(toHome = true): void {
    if (toHome) {
      this.x = HOME.x;
      this.z = HOME.z;
      this.heading = HOME.heading;
    }
    this.speed = 8;
    this.steer = 0;
    this.y = 0.5;
    this.pitch = 0;
    this.roll = 0;
    this.boost = 1;
    this.boostTime = 0;
    this.boostK = 0;
    this.distance = 0;
    this.topSpeed = 0;
  }

  /** Fires a boost burst if the meter has charge. Returns true when it starts. */
  triggerBoost(): boolean {
    if (this.boost < 0.25 || this.boostTime > 0) return false;
    this.boostTime = 0.9;
    this.boost -= 0.34;
    this.boostTick = 0;
    return true;
  }

  get speedK(): number {
    return clamp(this.speed / 30, 0, 1);
  }

  update(dt: number, inp: RideInput, time: number): void {
    const throttle = clamp(inp.pace, -1, 1);
    this.steer = damp(this.steer, clamp(inp.carve, -1, 1), 7.0, dt);

    if (this.boostTime > 0) {
      this.boostTime = Math.max(0, this.boostTime - dt);
    } else {
      this.boost = Math.min(1, this.boost + dt * 0.085);
    }
    this.boostK = damp(this.boostK, this.boostTime > 0 ? 1 : 0, 6.5, dt);

    const maxV = 27 + 15 * this.boostK;
    let target: number;
    if (throttle > 0.02) target = maxV * (0.36 + 0.64 * throttle);
    else if (throttle < -0.02) target = -6.5 * Math.abs(throttle);
    else target = 4.0;
    if (this.boostTime > 0 && throttle > -0.05) target = Math.max(target, maxV * 0.96);

    if (this.speed < target) {
      this.speed = Math.min(target, this.speed + (this.boostTime > 0 ? 22 : 8.6) * dt);
    } else {
      this.speed = Math.max(target, this.speed - (throttle < -0.02 ? 15 : 5.2) * dt);
    }

    // Turn rate falls off at top speed so fast runs feel heavy and carving bites.
    const sp = Math.abs(this.speed);
    const turnRate = 1.32 * (0.3 + 0.7 * clamp(sp / 13, 0, 1)) * (1 - 0.34 * clamp(sp / 40, 0, 1));
    const dir = this.speed >= -0.3 ? 1 : -1;
    this.heading -= this.steer * turnRate * dir * dt;

    const fx = Math.cos(this.heading);
    const fz = Math.sin(this.heading);
    let nx = this.x + fx * this.speed * dt;
    let nz = this.z + fz * this.speed * dt;
    const wave = collideSurf(nx, nz, this.z);
    if (wave.hit) {
      nx = wave.x;
      nz = wave.z;
      this.speed *= 0.72;
      this.boostTime = 0;
    }
    const col = collideWorld(nx, nz);
    if (col.hit) {
      this.speed *= 0.55;
      this.boostTime = 0;
    }
    this.x = col.x;
    this.z = col.z;
    this.distance += sp * dt;
    this.topSpeed = Math.max(this.topSpeed, sp);

    // Ride the open-ocean swell.
    const s = swellAt(this.x, this.z, time);
    this.y = s.y;
    this.pitch = damp(this.pitch, s.pitch, 5.0, dt);
    this.roll = damp(this.roll, s.roll - this.steer * 0.26 * clamp(sp / 18, 0.25, 1), 5.5, dt);
  }
}

/** Height and slope of the open-ocean swell at a point (matches the sea shader phases). */
export function swellAt(x: number, z: number, t: number): { y: number; pitch: number; roll: number } {
  const ph1 = x * 0.18 + z * 0.10 - t * 0.90;
  const ph2 = x * 0.075 + z * 0.20 - t * 0.64 + 1.3;
  const ph3 = -x * 0.20 + z * 0.14 - t * 1.15 + 4.0;
  const y = 0.5 + 0.42 * Math.sin(ph1) + 0.26 * Math.sin(ph2) + 0.12 * Math.sin(ph3);
  const dydx = 0.42 * 0.18 * Math.cos(ph1) + 0.26 * 0.075 * Math.cos(ph2) - 0.12 * 0.20 * Math.cos(ph3);
  const dydz = 0.42 * 0.10 * Math.cos(ph1) + 0.26 * 0.20 * Math.cos(ph2) + 0.12 * 0.14 * Math.cos(ph3);
  return { y, pitch: Math.atan(dydx) * 1.35, roll: -Math.atan(dydz) * 1.35 };
}
