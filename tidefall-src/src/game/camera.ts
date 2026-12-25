import { mat4, vec3 } from 'gl-matrix';
import { clamp, damp, lerp } from './noise';
import { Ride } from './physics';
import { WAVE, faceHeight, facePoint } from './wave';

export type CameraMode = 'title' | 'chase';

export interface CameraSnapshot {
  pos: vec3;
  target: vec3;
  fov: number;
  view: mat4;
  proj: mat4;
  viewProj: mat4;
  invViewProj: mat4;
}

export class CameraRig {
  pos = vec3.fromValues(30, 16, 2);
  target = vec3.fromValues(50, 12, -12);
  fov = 58;
  roll = 0;
  trauma = 0;
  mode: CameraMode = 'chase';
  private shakeClock = 0;
  private desiredPos = vec3.create();
  private desiredTarget = vec3.create();
  private desiredRoll = 0;
  private desiredFov = 58;

  /** Dev-only fixed camera override (used for framing diagnostics). */
  debugPos: vec3 | null = null;
  debugTarget: vec3 | null = null;
  debugFov: number | null = null;

  readonly view = mat4.create();
  readonly proj = mat4.create();
  readonly viewProj = mat4.create();
  readonly invViewProj = mat4.create();

  addTrauma(amount: number): void {
    this.trauma = Math.min(1, this.trauma + amount);
  }

  update(
    dt: number,
    ride: Ride,
    mode: CameraMode,
    time: number,
    aspect: number,
    reducedMotion = false,
    snap = false,
  ): void {
    this.mode = mode;
    const pp = facePoint(ride.xb, ride.d, ride.p);
    const px = pp[0];
    const py = pp[1] + ride.airY;
    const pz = pp[2];
    const wipe = ride.mode === 'wipe';
    const wipeT = wipe ? 1 - clamp(ride.wipeTimer / 1.75, 0, 1) : 0;

    if (mode === 'title') {
      // Slow, cinematic three-quarter tracking shot for the title screen.
      const sway = reducedMotion ? 0 : 1;
      const back = 6.3 + Math.sin(time * 0.12) * 0.35 * sway;
      const side = 4.4 + Math.sin(time * 0.09 + 0.5) * 0.3 * sway;
      const up = 2.35 + ride.p * 1.1 + Math.sin(time * 0.17 + 1.0) * 0.2 * sway;
      vec3.set(this.desiredPos, px - back, py + up, pz + side);
      // Keep the lens clear of the whitewater heap at the break.
      this.desiredPos[0] = Math.max(this.desiredPos[0], ride.xb + 3.9);
      vec3.set(
        this.desiredTarget,
        px + 4.2 + Math.sin(time * 0.085) * 0.3 * sway,
        py + 2.0 + ride.p * 1.0 + Math.sin(time * 0.16) * 0.15 * sway,
        pz - 6.4 + Math.sin(time * 0.11) * 0.25 * sway,
      );
      this.desiredFov = 64;
      this.desiredRoll = Math.sin(time * 0.12) * 0.006 * sway;
      this.groundClamp(this.desiredPos, ride, 1.5);
      const kp = 1.9;
      const kt = 2.3;
      if (snap) {
        vec3.copy(this.pos, this.desiredPos);
        vec3.copy(this.target, this.desiredTarget);
        this.fov = this.desiredFov;
        this.roll = this.desiredRoll;
      } else {
        const ap = 1 - Math.exp(-3.2 * dt);
        const at = 1 - Math.exp(-4.2 * dt);
        vec3.lerp(this.pos, this.pos, this.desiredPos, ap);
        vec3.lerp(this.target, this.target, this.desiredTarget, at);
        // Ride the peel in x instead of lagging behind it into the break.
        this.pos[0] = this.desiredPos[0];
        this.target[0] = this.desiredTarget[0];
        this.fov = damp(this.fov, this.desiredFov, 2.0, dt);
        this.roll = damp(this.roll, this.desiredRoll, 2.0, dt);
      }
    } else {
      const b = ride.inBarrel ? ride.barrel : 0;
      const carve = clamp(ride.vp / 0.42, -1, 1);
      const speedK = clamp((ride.vx - 14.5) * 0.05, -0.45, 0.95);
      const airSoft = ride.mode === 'air' ? 0.62 : 1;

      let back = lerp(6.25, 5.25, b) + speedK * 0.25;
      let side = lerp(4.05, 2.95, b) - carve * 0.28;
      let up = lerp(2.45, 1.55, b) + ride.p * lerp(1.25, 1.05, b);

      if (wipe) {
        back += 1.1 * wipeT;
        side += 1.6 * wipeT;
        up += 1.25 * wipeT;
      }

      vec3.set(this.desiredPos, px - back, pp[1] + ride.airY * airSoft + up, pz + side);

      const ahead = lerp(4.85, 5.65, b) + speedK * 1.25 - (ride.mode === 'air' ? 0.2 : 0);
      let ty = pp[1] + ride.airY * 0.46 + lerp(1.50, 1.35, b) + ride.p * 0.42;
      let tz = pz - lerp(1.5, 0.72, b) + carve * 0.3;
      if (wipe) {
        ty = pp[1] + 0.8 - wipeT * 0.5;
        tz = pz + 0.5 * wipeT;
      }
      vec3.set(this.desiredTarget, px + ahead, ty, tz);

      this.desiredFov = 58 + clamp((ride.vx - 14.5) * 0.55, -4, 9.5) + b * 7.2;
      this.desiredRoll = -carve * 0.036 - (wipe ? Math.sin(wipeT * 9) * 0.04 * (1 - wipeT) : 0);
      this.groundClamp(this.desiredPos, ride, 1.35);

      if (snap) {
        vec3.copy(this.pos, this.desiredPos);
        vec3.copy(this.target, this.desiredTarget);
        this.fov = this.desiredFov;
        this.roll = this.desiredRoll;
      } else {
        const kp = wipe ? 3.2 : 6.4;
        const kt = wipe ? 4.6 : 8.2;
        vec3.lerp(this.pos, this.pos, this.desiredPos, 1 - Math.exp(-kp * dt));
        vec3.lerp(this.target, this.target, this.desiredTarget, 1 - Math.exp(-kt * dt));
        this.fov = damp(this.fov, this.desiredFov, wipe ? 2.2 : 3.6, dt);
        this.roll = damp(this.roll, this.desiredRoll, 5.5, dt);
      }
    }

    // Trauma-based shake.
    this.shakeClock += dt;
    if (!reducedMotion) {
      if (this.trauma > 0.001) {
        const s = this.trauma * this.trauma;
        const t = this.shakeClock;
        this.pos[0] += (Math.sin(t * 41.3) + Math.sin(t * 27.1 + 1.3) * 0.6) * 0.32 * s;
        this.pos[1] += (Math.sin(t * 37.7 + 0.4) + Math.sin(t * 23.3 + 2.1) * 0.5) * 0.36 * s;
        this.pos[2] += Math.sin(t * 31.9 + 1.7) * 0.22 * s;
        this.roll += (Math.sin(t * 33.1 + 0.9) + Math.sin(t * 19.3) * 0.5) * 0.03 * s;
      }
      this.trauma = Math.max(0, this.trauma - dt * 1.55);
    } else {
      this.trauma = 0;
    }

    if (this.debugPos && this.debugTarget) {
      vec3.copy(this.pos, this.debugPos);
      vec3.copy(this.target, this.debugTarget);
      if (this.debugFov) this.fov = this.debugFov;
      this.roll = 0;
      this.trauma = 0;
    }

    const upW = vec3.fromValues(0, 1, 0);
    mat4.lookAt(this.view, this.pos, this.target, upW);
    if (Math.abs(this.roll) > 1e-5) {
      mat4.rotateZ(this.view, this.view, this.roll);
    }
    mat4.perspective(this.proj, (this.fov * Math.PI) / 180, Math.max(aspect, 0.2), 0.12, 5200);
    mat4.multiply(this.viewProj, this.proj, this.view);
    mat4.invert(this.invViewProj, this.viewProj);
  }

  private groundClamp(pos: vec3, ride: Ride, clearance: number): void {
    const pCam = -pos[2] / WAVE.ZC;
    if (pCam > -0.08 && pCam < 1.25) {
      const dCam = pos[0] - ride.xb;
      const pc = clamp(pCam, 0, 1);
      const h = faceHeight(Math.max(0.5, dCam), pc);
      const minY = h + clearance;
      if (pos[1] < minY) pos[1] = minY;
    }
    if (pos[1] < 1.2) pos[1] = 1.2;
  }
}
