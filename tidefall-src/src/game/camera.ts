import { mat4, vec3 } from 'gl-matrix';
import { clamp, damp, lerp } from './noise';
import { Ride, WIPE_TIME } from './physics';
import { WAVE, faceHeight, facePoint } from './wave';

export type CameraMode = 'title' | 'chase';

/**
 * Three-quarter channel camera.
 *
 * The lens sits out over the water on the trough side (+z) and a little behind
 * the rider, so the frame shows the whole wave: the teal wall on the left, the
 * pitching lip overhead, the rider small on the face, and the sunlit sea and
 * islands on the right. The camera never enters the whitewater heap.
 */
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
    const py = pp[1];
    const pz = pp[2];
    const wipe = ride.mode === 'wipe';
    const wipeT = wipe ? 1 - clamp(ride.wipeTimer / WIPE_TIME, 0, 1) : 0;
    const hs = WAVE.H0 / 21;
    // On narrow (portrait) frames, aim closer to the rider so the surfer and
    // the tube stay inside the cropped horizontal field of view.
    const narrow = clamp(aspect / 1.3, 0.42, 1);

    if (mode === 'title') {
      // Low three-quarter tracking shot from the tube mouth: the lens sits out
      // in the channel just ahead of the break, looking under the pitching
      // lip at the rider with the sunlit sea on the right.
      const sway = reducedMotion ? 0 : 1;
      const back = 11.2 + Math.sin(time * 0.11) * 0.45 * sway;
      const camY = 3.0 + 1.3 * hs + ride.p * 2.5 + Math.sin(time * 0.15 + 1.0) * 0.18 * sway;
      const camZ = Math.max(pz + 17.8 + Math.sin(time * 0.085 + 0.5) * 0.4 * sway, 3.0);
      // Stay just ahead of the whitewater heap so it never fills the frame.
      vec3.set(this.desiredPos, Math.max(px - back, ride.xb - 1.2), camY, camZ);
      vec3.set(
        this.desiredTarget,
        px + 7.2 * narrow * (0.55 + 0.45 * narrow) + Math.sin(time * 0.07) * 0.35 * sway,
        2.1 + py * 0.66 + ride.p * 1.2 + Math.sin(time * 0.16) * 0.10 * sway,
        pz + 7.2 * narrow + Math.sin(time * 0.09) * 0.3 * sway,
      );
      this.desiredFov = 57;
      this.desiredRoll = Math.sin(time * 0.12) * 0.005 * sway;
      this.groundClamp(this.desiredPos, ride, 1.5);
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

      // In the tube the lens drops to the mouth of the barrel and looks up
      // under the pitching lip, so the rider stays in clear view below the roof
      // instead of hiding behind the falling curtain near the break.
      let back = lerp(10.2, 7.4, b) + speedK * 0.55;
      let camY = lerp(2.8 + 1.4 * hs + ride.p * 2.5, 2.2 + 0.5 * hs, b);
      let camZ = Math.max(pz + lerp(17.6, 19.2, b) - carve * 0.9, 3.0);
      if (wipe) {
        back += 1.8 * wipeT;
        camY += 1.6 * wipeT;
        camZ += 1.4 * wipeT;
      }
      vec3.set(this.desiredPos, Math.max(px - back, ride.xb - 1.2 + 2.2 * b), camY, camZ);

      const ahead = lerp(6.6, 1.8, b) * (0.55 + 0.45 * narrow) - (ride.mode === 'air' ? 0.4 : 0);
      const ty = lerp(2.0 + py * 0.64 + ride.p * 1.15, py * 0.88 + 0.3, b) + ride.airY * 0.12;
      let tz = pz + lerp(7.6, 5.6, b) * narrow + carve * 0.28;
      if (wipe) {
        tz += 1.4 * wipeT;
        vec3.set(this.desiredTarget, px + ahead, ty - wipeT * 0.9, tz);
      } else {
        vec3.set(this.desiredTarget, px + ahead, ty, tz);
      }

      this.desiredFov = 55 + clamp((ride.vx - 14.5) * 0.5, -3.5, 7.0) + b * 5.4;
      this.desiredRoll = -carve * 0.02 - (wipe ? Math.sin(wipeT * 9) * 0.03 * (1 - wipeT) : 0);
      this.groundClamp(this.desiredPos, ride, 1.35);

      if (snap) {
        vec3.copy(this.pos, this.desiredPos);
        vec3.copy(this.target, this.desiredTarget);
        this.fov = this.desiredFov;
        this.roll = this.desiredRoll;
      } else {
        const kp = wipe ? 3.2 : 5.6;
        const kt = wipe ? 4.6 : 7.4;
        vec3.lerp(this.pos, this.pos, this.desiredPos, 1 - Math.exp(-kp * dt));
        vec3.lerp(this.target, this.target, this.desiredTarget, 1 - Math.exp(-kt * dt));
        // Track the peel in x so the rider never drifts off the frame edge.
        this.pos[0] = this.desiredPos[0];
        this.target[0] = this.desiredTarget[0];
        this.fov = damp(this.fov, this.desiredFov, wipe ? 2.2 : 3.4, dt);
        this.roll = damp(this.roll, this.desiredRoll, 5.0, dt);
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
    // Keep a wide horizontal view on portrait phones by opening the vertical FOV.
    let vfov = this.fov;
    if (aspect < 1.3) {
      const half = Math.tan((this.fov * Math.PI) / 360) * (1.3 / Math.max(0.35, aspect));
      vfov = Math.min(86, (Math.atan(half) * 360) / Math.PI);
    }
    mat4.perspective(this.proj, (vfov * Math.PI) / 180, Math.max(aspect, 0.2), 0.12, 5200);
    mat4.multiply(this.viewProj, this.proj, this.view);
    mat4.invert(this.invViewProj, this.viewProj);
  }

  private groundClamp(pos: vec3, ride: Ride, clearance: number): void {
    // Stay clear of the clean face if the lens ever swings over the trough line.
    const pCam = -pos[2] / WAVE.ZC;
    if (pCam > 0 && pCam < 1.02) {
      const dCam = pos[0] - ride.xb;
      const pc = clamp(pCam, 0, 1);
      const h = faceHeight(Math.max(0.5, dCam), pc);
      const minY = h + clearance;
      if (pos[1] < minY) pos[1] = minY;
    }
    if (pos[1] < 1.6) pos[1] = 1.6;
    // Never move inside the whitewater heap toward the wave's crest.
    if (pos[0] < ride.xb + 5.0 && pos[0] > ride.xb - 90 && pos[1] < 2.2) pos[1] = 2.2;
  }
}
