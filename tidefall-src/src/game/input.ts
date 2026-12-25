import { clamp, damp } from './noise';
import { RideInput } from './physics';

const GAME_CODES = new Set([
  'KeyA',
  'KeyD',
  'KeyW',
  'KeyS',
  'ArrowLeft',
  'ArrowRight',
  'ArrowUp',
  'ArrowDown',
  'Space',
]);

const STICK_RADIUS = 40;

export class Input {
  enabled = false;
  private keys = new Set<string>();
  private jumpBuffer = 0;
  private stickX = 0;
  private stickY = 0;
  private stickPointer: number | null = null;
  private padJumpHeld = false;
  private padPauseHeld = false;
  private padPause = false;
  private smoothedCarve = 0;
  private smoothedPace = 0;

  constructor(private els: { stickZone: HTMLElement | null; stickKnob: HTMLElement | null; airBtn: HTMLElement | null }) {
    window.addEventListener('keydown', this.onKeyDown, { passive: false });
    window.addEventListener('keyup', this.onKeyUp);
    window.addEventListener('blur', this.onBlur);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) this.clear();
    });
    this.bindStick();
    this.bindAir();
  }

  private onKeyDown = (e: KeyboardEvent): void => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (!GAME_CODES.has(e.code)) return;
    if (!this.enabled) return;
    e.preventDefault();
    if (e.repeat) return;
    this.keys.add(e.code);
    if (e.code === 'Space') this.queueJump();
  };

  private onKeyUp = (e: KeyboardEvent): void => {
    this.keys.delete(e.code);
  };

  private onBlur = (): void => {
    this.clear();
  };

  clear(): void {
    this.keys.clear();
    this.stickPointer = null;
    this.stickX = 0;
    this.stickY = 0;
    this.jumpBuffer = 0;
    this.updateKnob(0, 0);
  }

  /** Drops only the buffered jump so held keys and the touch stick stay live. */
  clearJump(): void {
    this.jumpBuffer = 0;
  }

  queueJump(): void {
    if (this.enabled) this.jumpBuffer = 0.15;
  }

  consumePause(): boolean {
    if (this.padPause) {
      this.padPause = false;
      return true;
    }
    return false;
  }

  private bindStick(): void {
    const zone = this.els.stickZone;
    if (!zone) return;
    const update = (e: PointerEvent) => {
      const rect = zone.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height * 0.5 - 14;
      let dx = (e.clientX - cx) / STICK_RADIUS;
      let dy = (e.clientY - cy) / STICK_RADIUS;
      const mag = Math.hypot(dx, dy);
      if (mag > 1) {
        dx /= mag;
        dy /= mag;
      }
      // Deadzone 0.12 with rescale so the full travel still reaches 1.0.
      const m2 = Math.hypot(dx, dy);
      if (m2 < 0.12) {
        this.stickX = 0;
        this.stickY = 0;
      } else {
        const k = (m2 - 0.12) / (1 - 0.12) / m2;
        this.stickX = dx * k;
        this.stickY = dy * k;
      }
      this.updateKnob(this.stickX * STICK_RADIUS, this.stickY * STICK_RADIUS);
    };
    zone.addEventListener('pointerdown', (e) => {
      if (!this.enabled) return;
      e.preventDefault();
      this.stickPointer = e.pointerId;
      try {
        zone.setPointerCapture(e.pointerId);
      } catch {
        /* ignore */
      }
      update(e);
    });
    zone.addEventListener('pointermove', (e) => {
      if (this.stickPointer !== e.pointerId) return;
      e.preventDefault();
      update(e);
    });
    const end = (e: PointerEvent) => {
      if (this.stickPointer !== e.pointerId) return;
      this.stickPointer = null;
      this.stickX = 0;
      this.stickY = 0;
      this.updateKnob(0, 0);
    };
    zone.addEventListener('pointerup', end);
    zone.addEventListener('pointercancel', end);
    zone.addEventListener('lostpointercapture', end);
  }

  private updateKnob(x: number, y: number): void {
    if (this.els.stickKnob) {
      this.els.stickKnob.style.transform = `translate(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px))`;
    }
  }

  private bindAir(): void {
    const btn = this.els.airBtn;
    if (!btn) return;
    const down = (e: PointerEvent) => {
      e.preventDefault();
      if (!this.enabled) return;
      btn.classList.add('is-down');
      this.queueJump();
    };
    const up = () => btn.classList.remove('is-down');
    btn.addEventListener('pointerdown', down);
    btn.addEventListener('pointerup', up);
    btn.addEventListener('pointercancel', up);
    btn.addEventListener('pointerleave', up);
  }

  /** Call once per physics/render frame. */
  sample(dt: number, time: number): RideInput {
    this.padPause = false;
    if (!this.enabled) {
      this.smoothedCarve = damp(this.smoothedCarve, 0, 12, dt);
      this.smoothedPace = damp(this.smoothedPace, 0, 12, dt);
      return { carve: 0, pace: 0, jump: false };
    }

    let carveKey = 0;
    let paceKey = 0;
    if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) carveKey += 1;
    if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) carveKey -= 1;
    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) paceKey += 1;
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) paceKey -= 1;

    let gCarve = 0;
    let gPace = 0;
    try {
      const pads = navigator.getGamepads ? navigator.getGamepads() : [];
      for (const pad of pads) {
        if (!pad || !pad.connected) continue;
        const ax = pad.axes[0] ?? 0;
        const ay = pad.axes[1] ?? 0;
        const mag = Math.hypot(ax, ay);
        if (mag > 0.14) {
          const k = Math.min(1, (mag - 0.14) / 0.8) / mag;
          gCarve = -ax * k;
          gPace = -ay * k;
        }
        const jumpHeld = !!pad.buttons[0]?.pressed;
        if (jumpHeld && !this.padJumpHeld) this.queueJump();
        this.padJumpHeld = jumpHeld;
        const pauseHeld = !!(pad.buttons[9]?.pressed || pad.buttons[8]?.pressed);
        if (pauseHeld && !this.padPauseHeld) this.padPause = true;
        this.padPauseHeld = pauseHeld;
        break;
      }
    } catch {
      /* gamepad access is optional */
    }

    const rawCarve = clamp(carveKey - this.stickX + gCarve, -1, 1);
    const rawPace = clamp(paceKey - this.stickY + gPace, -1, 1);
    // Light analog smoothing keeps digital keys from snapping.
    this.smoothedCarve = damp(this.smoothedCarve, rawCarve, 16, dt);
    this.smoothedPace = damp(this.smoothedPace, rawPace, 14, dt);
    if (Math.abs(rawCarve) < 0.01 && Math.abs(this.smoothedCarve) < 0.005) this.smoothedCarve = 0;
    if (Math.abs(rawPace) < 0.01 && Math.abs(this.smoothedPace) < 0.005) this.smoothedPace = 0;

    let jump = false;
    if (this.jumpBuffer > 0) {
      jump = true;
      this.jumpBuffer = 0;
    } else {
      // Keep the buffer alive across the step, then decay.
      this.jumpBuffer = Math.max(0, this.jumpBuffer - dt);
    }
    void time;
    return { carve: this.smoothedCarve, pace: this.smoothedPace, jump };
  }
}
