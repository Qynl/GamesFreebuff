import { clamp, damp, smoothstep } from './noise';
import { WAVE, barrelFactor, breakXAt, peelSpeed } from './wave';

export interface RideInput {
  /** +1 climbs the wall toward the lip, -1 drops toward the trough. */
  carve: number;
  /** +1 races down the line, -1 checks speed and lets the curl catch up. */
  pace: number;
  jump: boolean;
}

export type WipeCause = 'foam' | 'landing' | 'lip';

export interface RideEvent {
  type: 'jump' | 'land' | 'wipe' | 'barrel-enter' | 'barrel-exit' | 'exit';
  value?: number;
}

export interface RideResult {
  score: number;
  distance: number;
  topSpeed: number;
  longestBarrel: number;
  bestAir: number;
  bestCombo: number;
  cleanExit: boolean;
  wipeCause: WipeCause | null;
  wipe: boolean;
}

/** How long the wipeout tumble lasts (seconds of simulation time). */
export const WIPE_TIME = 1.35;

/** Takeoff lift when a set catches the board from open water. */
const TAKEOFF_TIME = 0.9;
const TAKEOFF_P = 0.03;
const TAKEOFF_END_P = 0.52;

/** Kick-out: after the channel the rider glides down the face onto the flats. */
const KICKOUT_TIME = 1.1;
/** How low on the face the kick-out (or a wipeout wash) has to reach. */
const FLAT_P = 0.045;

/** Downhill pull on the high face (p per second) when no carve is held. */
export function trimDrift(p: number): number {
  return -0.105 * smoothstep(0.55, 0.72, p);
}

/**
 * One rider on one wave.
 *
 * While on the face the board glides toward the peel speed. W pushes ahead of
 * the curl, S eases back into the pocket, dropping toward the trough (D) gains
 * speed and climbing (A) trades speed for height. The wave is cleared when the
 * rider travels `section` metres down the line to the channel.
 */
export class Ride {
  mode: 'ride' | 'air' | 'wipe' | 'done' = 'ride';
  time = 0;
  /** World x of the break front this frame. */
  xb = breakXAt(0);
  /** World x where this wave starts (break front at time 0). */
  waveStartX = WAVE.XB0;
  /** Metres from the wave start to the channel. */
  section = 185;
  startX = 0;
  d: number = WAVE.D_START;
  p: number = WAVE.P_START;
  vx = 12.0;
  vp = 0;
  airY = 0;
  vy = 0;
  spin = 0;
  spinVel = 0;
  airTime = 0;
  barrel = 0;
  inBarrel = false;
  wipeTimer = 0;
  lipTimer = 0;
  wipeCause: WipeCause | null = null;
  wipeSpin = 0;
  finished = false;
  cleanExit = false;
  /** Seconds left on the takeoff lift after catching a set from open water. */
  takeoff = 0;
  private takeoffFrom = 0;
  /** Seconds left on the kick-out glide after the channel. */
  kickout = 0;

  score = 0;
  combo = 1;
  bestCombo = 1;
  comboTimer = 4; // seconds since last multiplier-building action
  topSpeed = 0;
  barrelTime = 0;
  currentBarrel = 0;
  longestBarrel = 0;
  currentAir = 0;
  bestAir = 0;
  distance = 0;
  events: RideEvent[] = [];
  isAttract = false;

  constructor() {
    this.reset(true);
  }

  reset(attract = false): void {
    this.isAttract = attract;
    this.mode = 'ride';
    this.time = 0;
    this.waveStartX = WAVE.XB0;
    this.section = 185;
    this.xb = breakXAt(0);
    this.d = attract ? WAVE.D_AHEAD : WAVE.D_START;
    this.p = attract ? 0.6 : WAVE.P_START;
    this.vx = peelSpeed(0);
    this.vp = 0;
    this.airY = 0;
    this.vy = 0;
    this.spin = 0;
    this.spinVel = 0;
    this.airTime = 0;
    this.barrel = 0;
    this.inBarrel = false;
    this.wipeTimer = 0;
    this.lipTimer = 0;
    this.wipeCause = null;
    this.wipeSpin = 0;
    this.finished = false;
    this.cleanExit = false;
    this.score = 0;
    this.combo = 1;
    this.bestCombo = 1;
    this.comboTimer = 4;
    this.topSpeed = 0;
    this.barrelTime = 0;
    this.currentBarrel = 0;
    this.longestBarrel = 0;
    this.currentAir = 0;
    this.bestAir = 0;
    this.distance = 0;
    this.events.length = 0;
    this.startX = this.xb + this.d;
    this.takeoff = 0;
    this.takeoffFrom = 0;
    this.kickout = 0;
  }

  /** Places the rider on the next wave of a session. */
  startWave(startX: number, section: number): void {
    this.reset(false);
    this.waveStartX = startX;
    this.section = section;
    this.xb = startX;
    this.startX = startX + this.d;
  }

  /**
   * Catches a breaking wave from open water. The board keeps its place on the
   * wave: entryD is how far down the line it touched the face, and entryVx the
   * speed it carried in. The set lifts it from the waterline onto the face.
   */
  catchWave(startX: number, section: number, entryD: number, entryVx: number): void {
    this.reset(false);
    this.waveStartX = startX;
    this.section = section;
    this.xb = startX;
    this.d = entryD;
    this.p = TAKEOFF_P;
    this.vx = clamp(entryVx, peelSpeed(0) * 0.85, 28.5);
    this.vp = 0;
    this.startX = startX + entryD;
    this.takeoff = TAKEOFF_TIME;
    this.takeoffFrom = TAKEOFF_P;
  }

  /** Metres travelled down the line on this wave. */
  get progress(): number {
    return Math.max(0, this.xb + this.d - this.waveStartX);
  }

  private syncBreak(): void {
    this.xb = this.waveStartX + (breakXAt(this.time) - WAVE.XB0);
  }

  autoInput(targetD: number, targetP: number): RideInput {
    const peel = peelSpeed(this.time);
    const wantVx = peel + clamp((targetD - this.d) * 0.62, -5.5, 5.5);
    const pace = clamp((wantVx - this.vx) * 0.9, -1, 1);
    const carve = clamp((targetP - this.p) * 5.8 - this.vp * 0.5 - trimDrift(this.p) / 0.42, -1, 1);
    return { carve, pace, jump: false };
  }

  private startWipe(cause: WipeCause): void {
    if (this.mode === 'wipe' || this.mode === 'done') return;
    this.mode = 'wipe';
    this.wipeCause = cause;
    this.wipeTimer = WIPE_TIME;
    this.inAir = false;
    this.airY = 0;
    this.inBarrel = false;
    this.barrel = 0;
    this.vy = 0;
    const seed = this.time * 3.7 + this.d;
    this.wipeSpin = (Math.sin(seed * 5.1) >= 0 ? 1 : -1) * (1.7 + 1.2 * Math.abs(Math.sin(seed * 2.3)));
    this.events.push({ type: 'wipe', value: cause === 'foam' ? 1 : 0 });
  }

  private finishClean(): void {
    if (this.mode === 'done' || this.mode === 'wipe') return;
    this.mode = 'done';
    this.cleanExit = true;
    this.finished = true;
    this.inAir = false;
    this.airY = 0;
    this.inBarrel = false;
    this.barrel = 0;
    this.events.push({ type: 'exit' });
  }

  get inAir(): boolean {
    return this.mode === 'air';
  }
  set inAir(v: boolean) {
    if (v) this.mode = 'air';
    else if (this.mode === 'air') this.mode = 'ride';
  }

  update(dt: number, input: RideInput): void {
    if (this.mode === 'wipe') {
      this.wipeTimer -= dt;
      this.time += dt * 0.45;
      this.syncBreak();
      this.d = Math.max(0.8, this.d - dt * 2.2);
      // The whitewater washes the rider down the face to the flats in front.
      this.p = damp(this.p, FLAT_P * 0.6, 2.6, dt);
      this.spin += this.wipeSpin * dt;
      this.vx = damp(this.vx, 4, 1.6, dt);
      if (this.wipeTimer <= 0 && !this.finished) {
        this.finished = true;
      }
      return;
    }
    if (this.mode === 'done') return;

    this.time += dt;
    const peel = peelSpeed(this.time);
    this.syncBreak();

    let carve = clamp(input.carve, -1, 1);
    let pace = clamp(input.pace, -1, 1);

    if (this.mode === 'air') {
      // ------------------------------------------------------------- airborne
      this.airTime += dt;
      this.currentAir += dt;
      this.vy -= 17.2 * dt;
      this.airY += this.vy * dt;
      this.vx += ((14.8 - this.vx) * 0.16 - carve * 0.9) * dt;
      this.vx = clamp(this.vx, 7.0, 30);
      this.vp = damp(this.vp, carve * 0.25, 5, dt);
      this.p = clamp(this.p + this.vp * dt, 0.045, 0.955);
      this.spinVel = damp(this.spinVel, carve * 5.95, 5.2, dt);
      this.spin += this.spinVel * dt;
      this.d += (this.vx - peel) * dt;
      this.barrel = 0;
      this.inBarrel = false;
      this.distance = Math.max(this.distance, this.progress);
      this.topSpeed = Math.max(this.topSpeed, this.vx * 3.6);

      if (this.airY <= 0 && this.vy < 0) {
        // Touchdown.
        this.airY = 0;
        this.vy = 0;
        const wrapped = Math.atan2(Math.sin(this.spin), Math.cos(this.spin));
        const clean = Math.abs(wrapped) < 0.82;
        if (!clean) {
          this.mode = 'ride';
          this.startWipe('landing');
          return;
        }
        const airT = this.currentAir;
        const spinBonus = Math.abs(this.spin) > 4.2 ? 130 : 0;
        this.bestAir = Math.max(this.bestAir, airT);
        const bonus = (72 + airT * 96 + spinBonus) * this.combo;
        this.score += bonus;
        this.combo = Math.min(9.9, this.combo + 0.5 + airT * 0.72);
        this.bestCombo = Math.max(this.bestCombo, this.combo);
        this.comboTimer = 0;
        this.spin = 0;
        this.spinVel = 0;
        this.currentAir = 0;
        this.airTime = 0;
        this.mode = 'ride';
        this.events.push({ type: 'land', value: airT + (spinBonus > 0 ? 100 : 0) });
        if (this.d < WAVE.D_WIPE) {
          this.startWipe('foam');
          return;
        }
      }
      if (this.d < WAVE.D_WIPE - 0.5) {
        this.startWipe('foam');
        return;
      }
      return;
    }

    // ------------------------------------------------------------- on the face
    if (this.kickout > 0) {
      // Kick-out: the section is done, so the rider drops down the face and
      // eases off to glide onto the flats. Player input is set aside.
      carve = -1;
      pace = -0.55;
    }
    if (input.jump && this.kickout <= 0 && this.d > WAVE.D_WIPE + 1.4) {
      this.mode = 'air';
      this.vy = 8.9 + Math.max(0, this.vx - 14) * 0.05;
      this.airY = 0.02;
      this.airTime = 0;
      this.currentAir = 0;
      this.spin = 0;
      this.spinVel = carve * 0.9;
      this.barrel = 0;
      this.inBarrel = false;
      this.lipTimer = 0;
      this.events.push({ type: 'jump' });
      return;
    }

    // Speed: the board drifts a little behind the peel when you coast, so W
    // pushes ahead of the curl and S eases back toward the foam. Dropping
    // toward the trough (D) adds speed and climbing (A) trades it away.
    const drag = (peel - 0.75 - this.vx) * 2.6;
    const pump = pace > 0 ? pace * 11.5 : pace * 11.0;
    const slope = -carve * 4.2;
    this.vx += (drag + pump + slope) * dt;
    this.vx = clamp(this.vx, 7.2, 28.5);

    // Takeoff lift: when a set catches the board in open water it carries it
    // up off the waterline and onto the face. Normal riding takes over as the
    // lift fades out.
    let lift = 0;
    if (this.takeoff > 0) {
      this.takeoff = Math.max(0, this.takeoff - dt);
      const k = 1 - this.takeoff / TAKEOFF_TIME;
      lift = ((TAKEOFF_END_P - this.takeoffFrom) * 2 * (1 - k)) / TAKEOFF_TIME;
    }

    // Position across the face: gravity slides the board toward the trough on
    // the high face, so the barrel needs A taps to hold the line.
    const drop = this.kickout > 0 ? -0.55 : 0;
    this.vp = damp(this.vp, carve * 0.42 + trimDrift(this.p) + lift + drop, 9.5, dt);
    this.p += this.vp * dt;
    if (this.p < 0.03) {
      this.p = 0.03;
      this.vp = Math.max(0, this.vp);
    } else if (this.p > 0.965) {
      this.p = 0.965;
      this.vp = Math.min(0, this.vp);
    }
    // Stall on top of the lip and the wave throws you over the falls.
    if (this.p > 0.955) this.lipTimer += dt;
    else this.lipTimer = 0;
    if (this.lipTimer > 0.45) {
      this.startWipe('lip');
      return;
    }

    // Relative position to the peel.
    this.d += (this.vx - peel) * dt;
    this.distance = Math.max(this.distance, this.progress);
    this.topSpeed = Math.max(this.topSpeed, this.vx * 3.6);

    if (this.d < WAVE.D_WIPE && this.kickout <= 0) {
      this.startWipe('foam');
      return;
    }
    // Across the channel the wave lets the rider off: glide down the face
    // onto the flats while the set peels on.
    if (this.kickout > 0) {
      this.kickout = Math.max(0, this.kickout - dt);
      if (this.p <= FLAT_P || this.kickout <= 0) {
        this.finishClean();
        return;
      }
    } else if (this.progress >= this.section) {
      this.kickout = KICKOUT_TIME;
    }

    // Barrel state.
    const prevBarrel = this.barrel;
    this.barrel = barrelFactor(this.d, this.p);
    const nowIn = this.barrel > 0.24;
    if (nowIn) {
      this.currentBarrel += dt;
      this.barrelTime += dt;
      this.longestBarrel = Math.max(this.longestBarrel, this.currentBarrel);
      this.combo = Math.min(9.9, this.combo + dt * (0.16 + 0.24 * this.barrel));
      this.bestCombo = Math.max(this.bestCombo, this.combo);
      this.comboTimer = 0;
      if (!this.inBarrel && prevBarrel < 0.24) this.events.push({ type: 'barrel-enter' });
    } else {
      this.currentBarrel = 0;
      if (this.inBarrel && this.barrel < 0.14) this.events.push({ type: 'barrel-exit' });
    }
    this.inBarrel = nowIn;

    // Combo decay when the rider coasts without a barrel or an air.
    this.comboTimer += dt;
    if (this.comboTimer > 4.2 && !nowIn) {
      this.combo = Math.max(1, this.combo - dt * 0.3);
    }

    if (!this.isAttract) {
      // Long tube rides still pay, but taper so parking in the barrel is not
      // the only winning line.
      const tubeRate = this.barrel * 118 * clamp(1 - this.currentBarrel / 16, 0.2, 1);
      const rate = 11 + this.vx * 1.08 + tubeRate;
      this.score += rate * this.combo * dt;
    }
  }

  getResult(): RideResult {
    return {
      score: Math.round(this.score),
      distance: Math.round(this.distance),
      topSpeed: Math.round(this.topSpeed),
      longestBarrel: this.longestBarrel,
      bestAir: this.bestAir,
      bestCombo: this.bestCombo,
      cleanExit: this.cleanExit,
      wipeCause: this.wipeCause,
      wipe: this.mode === 'wipe' || (!!this.wipeCause && !this.cleanExit),
    };
  }

  get worldX(): number {
    return this.xb + this.d;
  }
}

/** Helper for HUD danger cues. */
export function foamProximity(d: number): number {
  return 1 - smoothstep(4.5, 12.5, d);
}
