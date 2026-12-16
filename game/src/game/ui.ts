/** DOM interface: boot, cinematic title, HUD, modals, field manual, keypad, map, summary and touch controls. */

import type { Difficulty, Settings } from './save';
import { formatTime } from './save';
import { HANDLER_TIPS, THEME_LABEL, type Theme } from './lore';

export type ModalKind = 'pause' | 'settings' | 'archive' | 'help' | 'note' | 'echo' | 'keypad' | 'map' | 'summary' | null;

export interface CompassMarker {
  bearing: number;
  label: string;
  tone: 'amber' | 'cyan' | 'red';
}

export interface HudModel {
  siteName: string;
  roomName: string;
  objectiveLabel: string;
  objectiveDetail: string;
  objectiveProgress: number;
  battery: number;
  torchOn: boolean;
  pulseReady: boolean;
  cooldownPct: number;
  composure: number;
  composureNote: string;
  echoes: [number, number];
  notes: [number, number];
  caches: [number, number];
  archiveLabel: string;
  archiveOpen: boolean;
  markers: CompassMarker[];
  lowComposure: boolean;
  lowBattery: boolean;
  pulseActive: boolean;
  fear: number;
  bearing: number;
}

export interface PromptModel {
  key: string;
  label: string;
  detail?: string;
  hold?: boolean;
}

export interface TitleMeta {
  seed: string;
  siteName: string;
  siteCode: string;
  closedYear: number;
  caseNumber: number;
  themes: Theme[];
  roomCount: number;
}

export interface PauseInfo {
  siteName: string;
  seed: string;
  modeLabel: string;
  time: number;
  echoes: [number, number];
  notes: [number, number];
  caches: [number, number];
  composure: number;
}

export interface ArchiveItem {
  kind: 'echo' | 'note';
  title: string;
  body: string;
  source: string;
  found: boolean;
}

export interface NoteModel {
  kicker: string;
  title: string;
  body: string;
  index: number;
  total: number;
  archived: boolean;
}

export interface EchoModel {
  code: string;
  title: string;
  quote: string;
  index: number;
  total: number;
  archived: boolean;
}

export interface SummaryModel {
  failed: boolean;
  deathCause?: string;
  endingCode: string;
  endingTitle: string;
  endingTag: string;
  endingNote: string;
  rank: string;
  seed: string;
  siteName: string;
  modeLabel: string;
  timeSec: number;
  echoes: [number, number];
  notes: [number, number];
  caches: [number, number];
  pulses: number;
  newBest: boolean;
  bestLabel: string;
}

export interface UIActions {
  onStart(seed: string, mode: Difficulty): void;
  onRandomSeed(): string;
  onDailySeed(): string;
  onSeedCommit(seed: string): void;
  onModeChange(mode: Difficulty): void;
  onTitleArchive(): void;
  onTitleSettings(): void;
  onTitleHelp(): void;
  onSettingsChange(settings: Settings): void;
  onModalClose(): void;
  onModalAction(action: string): void;
  onKeypadSubmit(code: string): void;
  onSfx(kind: 'click' | 'hover' | 'confirm' | 'deny'): void;
  onTouchMove(x: number, y: number): void;
  onTouchLook(dx: number, dy: number): void;
  onTouchSprint(on: boolean): void;
  onTouchAction(action: string): void;
}

const MODE_COPY: Record<Difficulty, { label: string; desc: string }> = {
  guided: { label: 'GUIDED', desc: 'GUIDED · SOFTER STILL · MORE CHARGE' },
  field: { label: 'FIELD', desc: 'FIELD · THE INTENDED SURVEY' },
  deep: { label: 'DEEP', desc: 'DEEP · FASTER STILL · LESS MERCY' },
};

function must<T extends HTMLElement>(sel: string): T {
  const el = document.querySelector(sel);
  if (!el) throw new Error(`Missing UI element: ${sel}`);
  return el as T;
}

function esc(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));
}

function paragraphs(body: string): string {
  return body
    .split(/\n{2,}/)
    .map((p) => `<p>${esc(p).replace(/\n/g, '<br>')}</p>`)
    .join('');
}

interface CommsItem {
  speaker: string;
  text: string;
  duration: number;
}

export class GameUI {
  private readonly actions: UIActions;
  private readonly app = must<HTMLDivElement>('#app');
  private readonly boot = must<HTMLElement>('#boot');
  private readonly bootBar = must<HTMLElement>('#boot-bar');
  private readonly bootPct = must<HTMLElement>('#boot-pct');
  private readonly bootStatus = must<HTMLElement>('#boot-status');
  private readonly titleEl = must<HTMLElement>('#title');
  private readonly hud = must<HTMLElement>('#hud');
  private readonly modalRoot = must<HTMLElement>('#modal-root');
  private readonly modalPanel = must<HTMLElement>('#modal-panel');
  private readonly modalBackdrop = must<HTMLElement>('#modal-backdrop');
  private readonly locker = must<HTMLElement>('#locker-view');
  private readonly appEl = must<HTMLElement>('#app');
  private readonly jumpscareEl = must<HTMLElement>('#jumpscare');
  private readonly touchEl = must<HTMLElement>('#touch');
  private readonly commsEl = must<HTMLElement>('#comms');
  private readonly commsSpeaker = must<HTMLElement>('#comms-speaker');
  private readonly commsText = must<HTMLElement>('#comms-text');
  private readonly toastEl = must<HTMLElement>('#toast');
  private readonly promptEl = must<HTMLElement>('#hud-prompt');
  private readonly promptKey = must<HTMLElement>('#hud-prompt-key');
  private readonly promptText = must<HTMLElement>('#hud-prompt-text');
  private readonly promptDetail = must<HTMLElement>('#hud-prompt-detail');
  private readonly promptFill = must<HTMLElement>('#hud-prompt-fill');
  private readonly promptBar = must<HTMLElement>('.prompt-bar');
  private readonly reticle = must<HTMLElement>('#hud-reticle');
  private readonly fxFear = must<HTMLElement>('#fx-fear');
  private readonly fxHit = must<HTMLElement>('#fx-hit');
  private readonly seedInput = must<HTMLInputElement>('#seed-input');

  modalKind: ModalKind = null;
  private settings: Settings;
  private keypadValue = '';
  private isTouchDevice = false;
  private lastHud: Partial<Record<string, string | number | boolean>> = {};
  private lastPromptKey = '';
  private lastFearBucket = -1;

  private readonly commsQueue: CommsItem[] = [];
  private commsActive: CommsItem | null = null;
  private commsRemaining = 0;
  private commsGap = 0;
  private toastRemaining = 0;
  private lastHoverAt = 0;
  private jumpscareTimer: number | null = null;
  private jumpscarePinned = false;
  private lastFocus: HTMLElement | null = null;
  private keysListenerOn = false;

  // Touch state
  private stickPointer: number | null = null;
  private stickCenter = { x: 0, y: 0 };
  private lookPointer: number | null = null;
  private lookLast = { x: 0, y: 0 };
  private touchSprintOn = false;

  constructor(actions: UIActions, initialSettings: Settings) {
    this.actions = actions;
    this.settings = { ...initialSettings };
    this.buildCompassStrip();
    this.bindStatic();
    this.bindModal();
    this.bindTouch();
    this.bindGlobalSounds();
    this.applySettingsToDom(this.settings);
    this.setMode('field');
  }

  // ------------------------------------------------------------------ boot & title

  setBoot(progress: number, status: string): void {
    const pct = Math.max(0, Math.min(100, Math.round(progress * 100)));
    this.bootBar.style.width = `${pct}%`;
    this.bootPct.textContent = `${pct}%`;
    this.bootStatus.textContent = status;
  }

  finishBoot(): void {
    this.boot.classList.add('leaving');
    window.setTimeout(() => this.boot.classList.add('hidden'), 650);
  }

  showTitle(show: boolean): void {
    this.titleEl.classList.toggle('hidden', !show);
    if (show) {
      this.hud.classList.add('hidden');
      this.locker.classList.add('hidden');
      this.app.dataset.state = 'title';
    }
  }

  setTitleMeta(info: TitleMeta): void {
    this.seedInput.value = info.seed;
    must('#title-site').innerHTML = `<b>${esc(info.siteName)}</b><span id="title-code">${esc(info.siteCode)}</span><span id="title-theme-line">${info.themes.map((t) => esc(THEME_LABEL[t])).join(' · ')} · ${info.roomCount} ROOMS</span>`;
    const caseNo = String(info.caseNumber).padStart(2, '0');
    must('#title-case').textContent = caseNo;
    must('#boot-build').textContent = `CASE ${caseNo} · LIDAR RETURN SYSTEM`;
  }

  setTitleBest(bestLine: string): void {
    must('#title-best').textContent = bestLine;
  }

  setArchiveCount(found: number, total: number): void {
    must('#title-archive-count').textContent = `${String(found).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
  }

  setTitleTelemetry(primary: string, secondary: string): void {
    must('#title-feed-primary').textContent = primary;
    must('#title-feed-secondary').textContent = secondary;
  }

  setMode(mode: Difficulty): void {
    document.querySelectorAll<HTMLButtonElement>('.mode-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.mode === mode);
      b.setAttribute('aria-pressed', String(b.dataset.mode === mode));
    });
    must('#mode-desc').textContent = MODE_COPY[mode].desc;
  }

  get selectedMode(): Difficulty {
    const active = document.querySelector<HTMLButtonElement>('.mode-btn.active');
    return (active?.dataset.mode as Difficulty) ?? 'field';
  }

  private bindStatic(): void {
    must<HTMLButtonElement>('#btn-start').addEventListener('click', () => {
      const seed = this.seedInput.value.trim() || 'BLACKWATER';
      this.actions.onStart(seed, this.selectedMode);
    });
    must<HTMLButtonElement>('#btn-random').addEventListener('click', () => {
      const seed = this.actions.onRandomSeed();
      this.seedInput.value = seed;
      this.actions.onSeedCommit(seed);
    });
    must<HTMLButtonElement>('#btn-daily').addEventListener('click', () => {
      const seed = this.actions.onDailySeed();
      this.seedInput.value = seed;
      this.actions.onSeedCommit(seed);
    });
    this.seedInput.addEventListener('change', () => {
      const v = this.seedInput.value.trim();
      if (v) this.actions.onSeedCommit(v);
    });
    this.seedInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        const v = this.seedInput.value.trim() || 'BLACKWATER';
        this.seedInput.blur();
        this.actions.onSeedCommit(v);
      }
      e.stopPropagation();
    });
    document.querySelectorAll<HTMLButtonElement>('.mode-btn').forEach((b) => {
      b.addEventListener('click', () => {
        const mode = b.dataset.mode as Difficulty;
        this.setMode(mode);
        this.actions.onModeChange(mode);
      });
    });
    must<HTMLButtonElement>('#btn-title-archive').addEventListener('click', () => this.actions.onTitleArchive());
    must<HTMLButtonElement>('#btn-title-settings').addEventListener('click', () => this.actions.onTitleSettings());
    must<HTMLButtonElement>('#btn-title-help').addEventListener('click', () => this.actions.onTitleHelp());
    this.modalBackdrop.addEventListener('click', () => {
      if (this.modalKind && this.modalKind !== 'summary') this.actions.onModalClose();
    });
  }

  // ------------------------------------------------------------------ HUD

  showHud(show: boolean): void {
    this.hud.classList.toggle('hidden', !show);
    if (show) {
      this.app.dataset.state = 'playing';
    }
  }

  setHud(m: HudModel): void {
    const c = this.lastHud;
    const setText = (id: string, value: string) => {
      if (c[id] === value) return;
      c[id] = value;
      const el = document.getElementById(id);
      if (el) el.textContent = value;
    };
    setText('hud-site', m.siteName.toUpperCase());
    setText('hud-room', m.roomName.toUpperCase());
    setText('hud-obj-label', m.objectiveLabel);
    setText('hud-obj-detail', m.objectiveDetail);
    setText('hud-battery', String(Math.round(m.battery)));
    const bf = must('#hud-battery-fill');
    const bw = `${Math.max(0, Math.min(100, m.battery))}%`;
    if (c.bw !== bw) {
      c.bw = bw;
      bf.style.width = bw;
    }
    setText('hud-torch', m.torchOn ? 'TORCH ON' : 'TORCH OFF');
    setText('hud-pulse-status', m.pulseReady ? 'PULSE READY' : m.cooldownPct > 0.02 ? `RECHARGE ${Math.round(m.cooldownPct * 100)}%` : 'CELL LOW');
    const ps = document.getElementById('hud-pulse-status');
    if (ps) ps.classList.toggle('charging', !m.pulseReady);
    setText('hud-composure', String(Math.max(0, Math.round(m.composure))));
    setText('hud-composure-note', m.composureNote);
    const cf = must('#hud-composure-fill');
    const cw = `${Math.max(0, Math.min(100, m.composure))}%`;
    if (c.cw !== cw) {
      c.cw = cw;
      cf.style.width = cw;
    }
    setText('hud-echoes', `${m.echoes[0]}/${m.echoes[1]}`);
    setText('hud-notes', `${m.notes[0]}/${m.notes[1]}`);
    setText('hud-caches', `${m.caches[0]}/${m.caches[1]}`);
    setText('hud-archive', m.archiveLabel);
    const ab = must('#hud-archive');
    const ac = m.archiveOpen ? 'open' : '';
    if (c.ac !== ac) {
      c.ac = ac;
      ab.classList.toggle('open', m.archiveOpen);
    }
    const ob = must('#hud-obj-bar');
    const ow = `${Math.max(0, Math.min(100, m.objectiveProgress * 100))}%`;
    if (c.ow !== ow) {
      c.ow = ow;
      ob.style.width = ow;
    }
    this.hud.classList.toggle('low', m.lowComposure);
    this.hud.classList.toggle('low-battery', m.lowBattery);
    this.reticle.classList.toggle('pulse-active', m.pulseActive);
    this.reticle.classList.toggle('pulse-cool', !m.pulseReady && !m.pulseActive);

    // Compass & markers
    const bearing = ((m.bearing % 360) + 360) % 360;
    const strip = document.getElementById('compass-strip');
    if (strip) strip.style.transform = `translateX(${-((bearing / 360) * 1440).toFixed(1)}px)`;
    setText('hud-bearing', `${String(Math.round(bearing) % 360).padStart(3, '0')}°`);
    const markersKey = m.markers.map((k) => `${k.label}:${Math.round(k.bearing)}:${k.tone}`).join('|');
    if (c.mk !== markersKey) {
      c.mk = markersKey;
      const host = must('#compass-markers');
      host.innerHTML = '';
      for (const mk of m.markers) {
        let delta = ((mk.bearing - bearing + 540) % 360) - 180;
        if (Math.abs(delta) > 68) continue;
        const el = document.createElement('div');
        el.className = `cmark ${mk.tone === 'amber' ? '' : mk.tone}`;
        el.style.left = `${50 + (delta / 68) * 47}%`;
        el.innerHTML = `<i></i><span>${esc(mk.label)}</span>`;
        host.appendChild(el);
      }
    }
    const fear = Math.max(0, Math.min(1, m.fear));
    this.fxFear.style.opacity = String(Math.max(0, Math.min(0.9, (fear - 0.14) * 1.05)));
    if (m.lowComposure) {
      const bucket = Math.round(fear * 10);
      if (bucket !== this.lastFearBucket) {
        this.lastFearBucket = bucket;
        this.fxFear.style.background = `radial-gradient(85% 85% at 50% 50%, transparent ${42 - bucket}%, rgba(120, 10, 8, ${0.34 + bucket * 0.02}) 90%, rgba(60, 4, 4, 0.82) 100%)`;
      }
    }
  }

  setPrompt(p: PromptModel | null, hold = 0): void {
    if (!p) {
      if (this.lastPromptKey !== '') {
        this.lastPromptKey = '';
        this.promptEl.classList.add('hidden');
      }
      return;
    }
    const key = `${p.key}|${p.label}|${p.detail ?? ''}`;
    if (key !== this.lastPromptKey) {
      this.lastPromptKey = key;
      this.promptEl.classList.remove('hidden');
      this.promptKey.textContent = p.key;
      this.promptText.textContent = p.label;
      this.promptDetail.textContent = p.detail ?? '';
    }
    const h = Math.max(0, Math.min(1, hold));
    this.promptFill.style.width = `${h * 100}%`;
    this.promptBar.style.opacity = p.hold ? '1' : '0';
  }

  setLocker(on: boolean, label = 'LOCKER SEALED'): void {
    this.locker.classList.toggle('hidden', !on);
    document.body.classList.toggle('in-locker', on);
    if (on) {
      const b = this.locker.querySelector<HTMLElement>('.locker-label b');
      if (b) b.textContent = label;
    }
  }

  flashHit(): void {
    this.fxHit.classList.add('show');
    window.setTimeout(() => this.fxHit.classList.remove('show'), 80);
  }

  jumpscare(on: boolean, reducedFlashes = false): void {
    if (this.jumpscareTimer !== null) {
      window.clearTimeout(this.jumpscareTimer);
      this.jumpscareTimer = null;
    }
    if (on) {
      this.jumpscarePinned = false;
      this.jumpscareEl.classList.remove('hidden');
      this.jumpscareEl.classList.toggle('reduced', reducedFlashes);
      this.appEl.classList.add('scare-on');
      // Force restart of CSS animation.
      void this.jumpscareEl.offsetWidth;
      this.jumpscareEl.classList.add('active');
      // Fallback close; the controller normally calls jumpscare(false) when the in-engine scare ends.
      this.jumpscareTimer = window.setTimeout(() => {
        if (this.jumpscarePinned) return;
        this.jumpscareEl.classList.add('hidden');
        this.jumpscareEl.classList.remove('active');
        this.appEl.classList.remove('scare-on');
        this.jumpscareTimer = null;
      }, reducedFlashes ? 1500 : 3200);
    } else {
      this.jumpscarePinned = false;
      this.jumpscareEl.classList.add('hidden');
      this.jumpscareEl.classList.remove('active');
      this.appEl.classList.remove('scare-on');
    }
  }

  /** Hold the overlay open for evidence capture. */
  pinJumpscare(on: boolean): void {
    if (on) {
      if (this.jumpscareTimer !== null) {
        window.clearTimeout(this.jumpscareTimer);
        this.jumpscareTimer = null;
      }
      this.jumpscarePinned = true;
      this.jumpscareEl.classList.remove('hidden');
      this.jumpscareEl.classList.remove('reduced');
      this.jumpscareEl.classList.add('active');
      this.appEl.classList.add('scare-on');
    } else {
      this.jumpscare(false);
    }
  }

  // ------------------------------------------------------------------ comms, toast, update

  queueComms(speaker: string, text: string, duration = 4.4, priority = false): void {
    const item: CommsItem = { speaker, text, duration };
    if (priority) {
      this.commsQueue.length = 0;
      this.commsActive = null;
      this.commsGap = 0;
      this.startComms(item);
    } else {
      if (this.commsQueue.length >= 5) this.commsQueue.shift();
      this.commsQueue.push(item);
    }
  }

  private startComms(item: CommsItem): void {
    this.commsActive = item;
    this.commsRemaining = item.duration;
    this.commsSpeaker.textContent = item.speaker;
    this.commsText.textContent = item.text;
    this.commsEl.classList.add('show');
  }

  clearComms(): void {
    this.commsQueue.length = 0;
    this.commsActive = null;
    this.commsRemaining = 0;
    this.commsEl.classList.remove('show');
  }

  toast(text: string, duration = 2.6): void {
    this.toastEl.textContent = text;
    this.toastEl.classList.add('show');
    this.toastRemaining = duration;
  }

  update(dt: number): void {
    // Comms playback
    if (this.commsActive) {
      this.commsRemaining -= dt;
      if (this.commsRemaining <= 0) {
        this.commsActive = null;
        this.commsEl.classList.remove('show');
        this.commsGap = 0.35;
      }
    } else if (this.commsGap > 0) {
      this.commsGap -= dt;
      if (this.commsGap <= 0 && this.commsQueue.length > 0) {
        this.startComms(this.commsQueue.shift()!);
      }
    } else if (this.commsQueue.length > 0) {
      this.startComms(this.commsQueue.shift()!);
    }
    if (this.toastRemaining > 0) {
      this.toastRemaining -= dt;
      if (this.toastRemaining <= 0) this.toastEl.classList.remove('show');
    }
  }

  // ------------------------------------------------------------------ modal plumbing

  private openModal(kind: Exclude<ModalKind, null>, html: string, opts: { size?: 'wide' | 'narrow'; extraClass?: string; autofocus?: string; dismissable?: boolean } = {}): void {
    if (this.modalKind) {
      this.modalRoot.classList.add('hidden');
    }
    this.lastFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    this.modalKind = kind;
    this.modalPanel.className = `modal-panel cut${opts.size === 'wide' ? ' wide' : opts.size === 'narrow' ? ' narrow' : ''}${opts.extraClass ? ` ${opts.extraClass}` : ''}`;
    this.modalPanel.innerHTML = html;
    const titleEl = this.modalPanel.querySelector<HTMLElement>('.modal-title, .summary-title, .echo-title, h1, h2');
    const label = titleEl?.textContent?.replace(/\s+/g, ' ').trim();
    this.modalPanel.setAttribute('aria-label', label || kind);
    this.modalBackdrop.style.pointerEvents = opts.dismissable === false ? 'none' : 'auto';
    this.modalRoot.classList.remove('hidden');
    this.app.dataset.state = 'modal';
    this.commsEl.classList.remove('show');
    this.promptEl.classList.add('hidden');
    this.lastPromptKey = '';
    const focusEl = (opts.autofocus ? this.modalPanel.querySelector<HTMLElement>(opts.autofocus) : null) ?? this.modalPanel.querySelector<HTMLElement>('[data-autofocus]') ?? this.modalPanel.querySelector<HTMLElement>('button, input');
    window.requestAnimationFrame(() => {
      if (this.modalKind) focusEl?.focus({ preventScroll: true });
    });
  }

  closeModal(): void {
    if (!this.modalKind) return;
    this.modalRoot.classList.add('hidden');
    this.modalPanel.innerHTML = '';
    this.modalKind = null;
    if (this.lastFocus && document.contains(this.lastFocus)) {
      try {
        this.lastFocus.focus({ preventScroll: true });
      } catch {
        // ignore
      }
    }
    this.lastFocus = null;
  }

  private bindModal(): void {
    // Keep keyboard focus inside the open dialog.
    this.modalPanel.addEventListener(
      'keydown',
      (e) => {
        if (e.key !== 'Tab') return;
        const nodes = Array.from(
          this.modalPanel.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        ).filter((el) => el.getClientRects().length > 0);
        if (nodes.length === 0) {
          e.preventDefault();
          this.modalPanel.focus({ preventScroll: true });
          return;
        }
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        const active = document.activeElement;
        if (e.shiftKey) {
          if (active === first || !this.modalPanel.contains(active)) {
            e.preventDefault();
            last.focus({ preventScroll: true });
          }
        } else if (active === last || !this.modalPanel.contains(active)) {
          e.preventDefault();
          first.focus({ preventScroll: true });
        }
      },
      true,
    );
    this.modalPanel.addEventListener('click', (e) => {
      const t = e.target as HTMLElement;
      const keyBtn = t.closest<HTMLElement>('[data-key]');
      if (keyBtn) {
        this.keypadPress(keyBtn.dataset.key ?? '');
        return;
      }
      const seg = t.closest<HTMLElement>('[data-seg]');
      if (seg) {
        const name = seg.dataset.seg as keyof Settings;
        const val = seg.dataset.val ?? '';
        this.modalPanel.querySelectorAll<HTMLElement>(`[data-seg="${name}"]`).forEach((b) => b.classList.toggle('active', b === seg));
        (this.settings as unknown as Record<string, string | number | boolean>)[name] = val;
        this.emitSettings();
        return;
      }
      const btn = t.closest<HTMLElement>('[data-action]');
      if (btn) {
        const action = btn.dataset.action ?? '';
        if (action === 'close') this.actions.onModalClose();
        else this.actions.onModalAction(action);
      }
    });
    const onControl = (e: Event) => {
      const t = e.target as HTMLElement;
      if (!t || !this.modalKind) return;
      const key = t.dataset?.setting as keyof Settings | undefined;
      if (!key) return;
      if (t instanceof HTMLInputElement) {
        if (t.type === 'checkbox') (this.settings as unknown as Record<string, string | number | boolean>)[key] = t.checked;
        else if (t.type === 'range') (this.settings as unknown as Record<string, string | number | boolean>)[key] = Number(t.value);
      }
      this.emitSettings();
    };
    this.modalPanel.addEventListener('input', onControl);
    this.modalPanel.addEventListener('change', onControl);
  }

  // ------------------------------------------------------------------ settings

  applySettingsToDom(s: Settings): void {
    this.hud.style.setProperty('--hud-scale', String(s.hudScale));
    this.fxFear.style.transition = s.reducedFlashes ? 'none' : '';
    this.app.classList.toggle('reduced-motion', s.reducedMotion);
    this.app.classList.toggle('reduced-flashes', s.reducedFlashes);
  }

  private readSettingsFromDom(): Settings {
    const panel = this.modalPanel;
    const readNum = (key: string, fallback: number): number => {
      const el = panel.querySelector<HTMLInputElement>(`[data-setting="${key}"]`);
      return el ? Number(el.value) : fallback;
    };
    const readBool = (key: string, fallback: boolean): boolean => {
      const el = panel.querySelector<HTMLInputElement>(`[data-setting="${key}"]`);
      return el ? el.checked : fallback;
    };
    const out: Settings = {
      quality: this.settings.quality,
      sensitivity: readNum('sensitivity', this.settings.sensitivity),
      invertY: readBool('invertY', this.settings.invertY),
      master: readNum('master', this.settings.master),
      reducedMotion: readBool('reducedMotion', this.settings.reducedMotion),
      reducedFlashes: readBool('reducedFlashes', this.settings.reducedFlashes),
      hudScale: readNum('hudScale', this.settings.hudScale),
    };
    this.settings = { ...out };
    return { ...out };
  }

  private emitSettings(): void {
    const panel = this.modalPanel;
    const s = this.readSettingsFromDom();
    const sensOut = panel.querySelector<HTMLOutputElement>('output[data-out="sensitivity"]');
    if (sensOut) sensOut.textContent = `${s.sensitivity.toFixed(2)}×`;
    const hudOut = panel.querySelector<HTMLOutputElement>('output[data-out="hudScale"]');
    if (hudOut) hudOut.textContent = `${Math.round(s.hudScale * 100)}%`;
    const volOut = panel.querySelector<HTMLOutputElement>('output[data-out="master"]');
    if (volOut) volOut.textContent = `${Math.round(s.master * 100)}%`;
    this.applySettingsToDom(s);
    this.actions.onSettingsChange(s);
  }

  openSettings(s: Settings): void {
    this.settings = { ...s };
    const seg = (name: keyof Settings, val: string, label: string) =>
      `<button type="button" data-seg="${name}" data-val="${val}" class="${String(s[name]) === val ? 'active' : ''}">${label}</button>`;
    const html = `
      <button class="modal-x" type="button" data-action="close" aria-label="Close settings">×</button>
      <span class="modal-kicker">SYSTEM CONFIGURATION</span>
      <h2 class="modal-title">Field <em>settings</em></h2>
      <p class="modal-lede">Tune the scanner. Changes apply immediately and are saved to this browser only.</p>
      <div class="setting-list">
        <div class="setting-row">
          <div class="setting-copy"><b>Render quality</b><span>Point cloud density, reflections and post-processing.</span></div>
          <div class="seg">${seg('quality', 'low', 'LOW')}${seg('quality', 'medium', 'MED')}${seg('quality', 'high', 'HIGH')}${seg('quality', 'ultra', 'ULTRA')}</div>
        </div>
        <div class="setting-row">
          <div class="setting-copy"><b>Look sensitivity</b><span>Mouse and touch look speed.</span></div>
          <div class="setting-control"><input data-setting="sensitivity" type="range" min="0.4" max="2" step="0.05" value="${s.sensitivity}" aria-label="Look sensitivity"><output data-out="sensitivity">${s.sensitivity.toFixed(2)}×</output></div>
        </div>
        <div class="setting-row">
          <div class="setting-copy"><b>HUD scale</b><span>Readout size for small or large displays.</span></div>
          <div class="setting-control"><input data-setting="hudScale" type="range" min="0.85" max="1.2" step="0.05" value="${s.hudScale}" aria-label="HUD scale"><output data-out="hudScale">${Math.round(s.hudScale * 100)}%</output></div>
        </div>
        <div class="setting-row">
          <div class="setting-copy"><b>Master volume</b><span>Wind, drone, scanner and scares.</span></div>
          <div class="setting-control"><input data-setting="master" type="range" min="0" max="1" step="0.05" value="${s.master}" aria-label="Master volume"><output data-out="master">${Math.round(s.master * 100)}%</output></div>
        </div>
        <div class="setting-row">
          <div class="setting-copy"><b>Invert vertical look</b><span>Flip mouse and touch pitch.</span></div>
          <div class="setting-control"><input data-setting="invertY" type="checkbox" ${s.invertY ? 'checked' : ''} aria-label="Invert vertical look"></div>
        </div>
        <div class="setting-row">
          <div class="setting-copy"><b>Reduced motion</b><span>Less camera movement and sway.</span></div>
          <div class="setting-control"><input data-setting="reducedMotion" type="checkbox" ${s.reducedMotion ? 'checked' : ''} aria-label="Reduced motion"></div>
        </div>
        <div class="setting-row">
          <div class="setting-copy"><b>Reduced flashes</b><span>Calmer lamp flicker and jumpscare flashes.</span></div>
          <div class="setting-control"><input data-setting="reducedFlashes" type="checkbox" ${s.reducedFlashes ? 'checked' : ''} aria-label="Reduced flashes"></div>
        </div>
      </div>
      <div class="modal-actions">
        <button class="btn-solid cut" type="button" data-action="close" data-autofocus>APPLY &amp; CLOSE</button>
      </div>`;
    this.openModal('settings', html);
  }

  // ------------------------------------------------------------------ pause

  openPause(info: PauseInfo): void {
    const tip = HANDLER_TIPS[Math.floor(Math.random() * HANDLER_TIPS.length)];
    const html = `
      <button class="modal-x" type="button" data-action="close" aria-label="Resume survey">×</button>
      <span class="modal-kicker">SURVEY ON HOLD · NO TIME IS PASSING</span>
      <h2 class="modal-title">Survey <em>paused</em></h2>
      <div class="pause-info">
        <div><span>SITE</span><b>${esc(info.siteName)}</b></div>
        <div><span>SEED</span><b>${esc(info.seed)}</b></div>
        <div><span>MODE · TIME</span><b>${esc(info.modeLabel)} · ${formatTime(info.time)}</b></div>
        <div><span>COLLECTED</span><b>${info.echoes[0]}/${info.echoes[1]} echoes · ${info.notes[0]}/${info.notes[1]} notes · ${info.caches[0]}/${info.caches[1]} caches</b></div>
      </div>
      <div class="pause-menu">
        <button class="btn-solid cut" type="button" data-action="pause-resume" data-autofocus>RESUME SURVEY →</button>
        <button class="btn-line" type="button" data-action="pause-settings">SETTINGS</button>
        <button class="btn-line" type="button" data-action="pause-restart">RESTART SITE</button>
        <button class="btn-line" type="button" data-action="pause-new">NEW SITE</button>
        <button class="btn-danger" type="button" data-action="pause-title">RETURN TO TITLE</button>
      </div>
      <p class="pause-tip"><b>FIELD NOTE //</b> ${esc(tip)}</p>`;
    this.openModal('pause', html);
  }

  // ------------------------------------------------------------------ field manual

  openHelp(): void {
    const html = `
      <button class="modal-x" type="button" data-action="close" aria-label="Close field manual">×</button>
      <span class="modal-kicker">MERIDIAN SURVEY · FIELD MANUAL 7C</span>
      <h2 class="modal-title">How to <em>come back</em></h2>
      <p class="modal-lede">The site is different every time you press BEGIN. One shift takes about ten to fifteen minutes. Learn the return, keep your composure, and do not stare at anything that is too tall.</p>
      <div class="manual-grid">
        <div class="manual-block">
          <h3>The survey</h3>
          <ol class="manual-rules">
            <li><b>Reset the distribution board.</b> Find it in the darkened utility room. Beacons have no charge before this.</li>
            <li><b>Align all three survey beacons.</b> Hold <kbd>E</kbd> at each unit. Every beacon wakes the Still a little more.</li>
            <li><b>Survive the lockdown.</b> After the third beacon the lamps turn red and the site gets faster. The extraction lift unlocks.</li>
            <li><b>Return to the entry lift.</b> Hold <kbd>E</kbd> to extract. What you carry decides your ending.</li>
            <li><b>Go further, optionally.</b> Collect echoes, field notes, charge caches and the sealed Anomaly Core. A note holds the archive keypad code.</li>
          </ol>
          <h3 style="margin-top:18px">Endings</h3>
          <p><b style="color:var(--bone)">Unaccounted</b> — leave with 0–2 echoes. <b style="color:var(--bone)">Witnessed</b> — leave with 3–4 echoes, or 5 without the core. <b style="color:var(--amber-soft)">Last Return</b> — leave with 5+ echoes and the Anomaly Core.</p>
        </div>
        <div class="manual-block">
          <h3>Controls</h3>
          <dl class="manual-keys">
            <dt><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd></dt><dd>Move</dd>
            <dt><kbd>MOUSE</kbd></dt><dd>Look · click the scene to capture the mouse</dd>
            <dt><kbd>SHIFT</kbd></dt><dd>Sprint (loud, the Still hears you)</dd>
            <dt><kbd>C</kbd> / <kbd>CTRL</kbd></dt><dd>Crouch toggle / hold crouch</dd>
            <dt><kbd>Q</kbd> / <kbd>RMB</kbd></dt><dd>Fire a LiDAR pulse (8% cell)</dd>
            <dt><kbd>F</kbd></dt><dd>Torch on / off (cell recovers when off)</dd>
            <dt><kbd>E</kbd> / <kbd>LMB</kbd></dt><dd>Interact, read, hold to use, leave locker</dd>
            <dt><kbd>M</kbd> / <kbd>TAB</kbd></dt><dd>Site map</dd>
            <dt><kbd>ESC</kbd></dt><dd>Pause · close panel</dd>
          </dl>
          <h3 style="margin-top:18px">The Still</h3>
          <ol class="manual-rules">
            <li><b>It moves only while unobserved.</b> Keep it in the centre of your view and it freezes.</li>
            <li><b>A pulse throws it back.</b> The wavefront is white-hot in the return; if it hits the shape, the Still is stunned and displaced.</li>
            <li><b>The torch does nothing to it.</b> Light is for you, not for it.</li>
            <li><b>Hide in lockers.</b> It loses you unless it watched you climb in. Do not hide with it on top of you.</li>
            <li><b>Composure is your life.</b> Proximity and attacks drain it. Distance, beacons and caches restore it. At zero, the survey ends.</li>
          </ol>
        </div>
      </div>
      <div class="modal-actions"><button class="btn-line" type="button" data-action="close">CLOSE MANUAL</button></div>`;
    this.openModal('help', html, { size: 'wide' });
  }

  // ------------------------------------------------------------------ archive

  openArchive(items: ArchiveItem[], counts: { echoes: number; notes: number }): void {
    const render = (list: ArchiveItem[], kind: 'echo' | 'note') =>
      list
        .map((it) =>
          it.found
            ? `<div class="archive-entry"><span>${kind === 'echo' ? 'ECHO' : 'FIELD NOTE'} · ${esc(it.source)}</span><b>${esc(it.title)}</b><p>${esc(it.body)}</p></div>`
            : `<div class="archive-entry locked"><span>${kind === 'echo' ? 'ECHO' : 'FIELD NOTE'} · UNRECOVERED</span><b>Undiscovered ${kind === 'echo' ? 'echo' : 'note'}</b><p>Found in a future survey.</p></div>`,
        )
        .join('');
    const echoes = items.filter((i) => i.kind === 'echo');
    const notes = items.filter((i) => i.kind === 'note');
    const html = `
      <button class="modal-x" type="button" data-action="close" aria-label="Close archive">×</button>
      <span class="modal-kicker">PERSISTENT RECORD · THIS BROWSER ONLY</span>
      <h2 class="modal-title">Survey <em>archive</em></h2>
      <p class="modal-lede">Every echo and field note you recover is kept here between runs, on this device. Recover all of them to complete the archive.</p>
      <div class="archive-cols">
        <div class="archive-col">
          <h3>Echoes <span>${counts.echoes} FOUND</span></h3>
          ${render(echoes, 'echo')}
        </div>
        <div class="archive-col">
          <h3>Field notes <span>${counts.notes} FOUND</span></h3>
          ${render(notes, 'note')}
        </div>
      </div>
      <div class="modal-actions"><button class="btn-line" type="button" data-action="close">CLOSE ARCHIVE</button></div>`;
    this.openModal('archive', html, { size: 'wide' });
  }

  // ------------------------------------------------------------------ note

  openNote(note: NoteModel): void {
    const html = `
      <button class="modal-x" type="button" data-action="close" aria-label="Close note">×</button>
      <span class="modal-kicker">RECOVERED DOCUMENT · FIELD NOTE ${String(note.index).padStart(2, '0')} / ${String(note.total).padStart(2, '0')}</span>
      <div class="note-paper">
        <span class="note-kicker">${esc(note.kicker)}</span>
        <h3>${esc(note.title)}</h3>
        <div class="note-rule"></div>
        ${paragraphs(note.body)}
      </div>
      <div class="note-foot">
        <span>${note.archived ? 'ARCHIVED TO SURVEY RECORD' : 'UNREAD'}</span>
        <button class="btn-line" type="button" data-action="close" data-autofocus>RETURN TO SURVEY <kbd>E</kbd></button>
      </div>`;
    this.openModal('note', html, { extraClass: 'paper-mode', autofocus: '[data-autofocus]' });
  }

  // ------------------------------------------------------------------ echo

  openEcho(echo: EchoModel): void {
    const html = `
      <button class="modal-x" type="button" data-action="close" aria-label="Release echo">×</button>
      <span class="echo-code">${esc(echo.code)}</span>
      <h2 class="echo-title">${esc(echo.title)}</h2>
      <p class="echo-quote">${esc(echo.quote)}</p>
      <div class="echo-foot">
        <span>ECHO ${String(echo.index).padStart(2, '0')} / ${String(echo.total).padStart(2, '0')} · ${echo.archived ? 'ARCHIVED' : 'RELEASED'}</span>
        <button class="btn-solid cut" type="button" data-action="close" data-autofocus>RETURN TO SURVEY</button>
      </div>`;
    this.openModal('echo', html, { extraClass: 'echo-mode' });
  }

  // ------------------------------------------------------------------ keypad

  openKeypad(hint: string | null): void {
    this.keypadValue = '';
    const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', 'OK'];
    const html = `
      <button class="modal-x" type="button" data-action="close" aria-label="Close keypad">×</button>
      <span class="modal-kicker">SEALED ARCHIVE · KEYPAD</span>
      <h2 class="modal-title">Archive <em>lock</em></h2>
      <p class="modal-lede">A four-digit code opens the sealed room. Wrong codes are loud.</p>
      <div class="keypad-display">${[0, 1, 2, 3].map((i) => `<span data-slot="${i}"></span>`).join('')}</div>
      <div class="keypad-grid">${keys.map((k) => `<button type="button" data-key="${k}" aria-label="${k === 'C' ? 'Clear' : k === 'OK' ? 'Submit code' : `Digit ${k}`}">${k}</button>`).join('')}</div>
      <p class="keypad-status" id="keypad-status">ENTER FOUR-DIGIT ARCHIVE CODE</p>
      <p class="keypad-hint">${hint ? `RECOVERED FROM FIELD NOTE: <b>${esc(hint)}</b>` : 'NO CODE RECOVERED YET. SEARCH THE FIELD NOTES.'}</p>`;
    this.openModal('keypad', html, { size: 'narrow', extraClass: 'keypad-mode' });
  }

  private renderKeypad(): void {
    this.modalPanel.querySelectorAll<HTMLElement>('.keypad-display span').forEach((el, i) => {
      const ch = this.keypadValue[i] ?? '';
      el.textContent = ch;
      el.classList.toggle('filled', ch !== '');
    });
  }

  private setKeypadStatus(text: string, cls: '' | 'error' | 'ok' = ''): void {
    const el = this.modalPanel.querySelector<HTMLElement>('#keypad-status');
    if (!el) return;
    el.textContent = text;
    el.className = `keypad-status${cls ? ` ${cls}` : ''}`;
  }

  keypadPress(k: string): void {
    if (this.modalKind !== 'keypad') return;
    if (k >= '0' && k <= '9') {
      if (this.keypadValue.length < 4) {
        this.keypadValue += k;
        this.actions.onSfx('click');
      }
    } else if (k === 'C') {
      this.keypadValue = '';
      this.actions.onSfx('click');
    } else if (k === 'OK') {
      if (this.keypadValue.length < 4) {
        this.setKeypadStatus('FOUR DIGITS REQUIRED', 'error');
        this.actions.onSfx('deny');
        return;
      }
      this.actions.onKeypadSubmit(this.keypadValue);
      return;
    }
    this.renderKeypad();
  }

  keypadResult(ok: boolean, message: string): void {
    if (this.modalKind !== 'keypad') return;
    this.setKeypadStatus(message, ok ? 'ok' : 'error');
    // Clear after every attempt so a refused code never blocks the next entry.
    this.keypadValue = '';
    this.renderKeypad();
  }

  // ------------------------------------------------------------------ map

  openMap(info: { siteName: string; seed: string; objective: string; archive: string; contact: string; rooms: number }, draw: (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement) => void): void {
    const html = `
      <button class="modal-x" type="button" data-action="close" aria-label="Close map">×</button>
      <span class="modal-kicker">SCHEMATIC RETURN · ${esc(info.seed)}</span>
      <h2 class="modal-title">Site <em>map</em></h2>
      <div class="map-wrap">
        <div class="map-frame"><canvas id="map-canvas" width="720" height="720" aria-label="Generated floor plan"></canvas></div>
        <div class="map-side">
          <h3>${esc(info.siteName)}</h3>
          <p>Every survey builds a different facility. Thick lines are measured walls. Soft fills are rooms. Your heading and task markers update as you walk.</p>
          <ul class="map-list">
            <li><span>Current task</span><b>${esc(info.objective)}</b></li>
            <li><span>Archive</span><b>${esc(info.archive)}</b></li>
            <li><span>Contact</span><b>${esc(info.contact)}</b></li>
            <li><span>Rooms</span><b>${info.rooms} mapped</b></li>
          </ul>
          <div class="map-legend">
            <span><i class="lg-player"></i>YOU</span>
            <span><i class="lg-room"></i>ROOM</span>
            <span><i class="lg-obj"></i>TASK</span>
            <span><i class="lg-echo"></i>ECHO</span>
            <span><i class="lg-note"></i>NOTE</span>
          </div>
          <div class="modal-actions"><button class="btn-line" type="button" data-action="close" data-autofocus>BACK TO SURVEY <kbd>M</kbd></button></div>
        </div>
      </div>`;
    this.openModal('map', html, { size: 'wide' });
    const canvas = document.getElementById('map-canvas') as HTMLCanvasElement | null;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) draw(ctx, canvas);
    }
  }

  // ------------------------------------------------------------------ summary

  openSummary(m: SummaryModel): void {
    const stats: Array<[string, string]> = [
      ['TIME', formatTime(m.timeSec)],
      ['ECHOES', `${m.echoes[0]} / ${m.echoes[1]}`],
      ['FIELD NOTES', `${m.notes[0]} / ${m.notes[1]}`],
      ['CACHES', `${m.caches[0]} / ${m.caches[1]}`],
      ['PULSES FIRED', String(m.pulses)],
      ['MODE', m.modeLabel],
    ];
    const html = `
      <span class="modal-kicker">${esc(m.endingCode)}${m.failed ? ' · SIGNAL TERMINATED' : ' · SURVEY CLOSED'}${m.newBest ? ' · NEW BEST' : ''}</span>
      <div class="summary-head">
        <div>
          <h2 class="summary-title${m.failed ? ' failed' : ''}">${esc(m.endingTitle)}</h2>
        </div>
        <div class="summary-rank"><span>RANK</span><b>${esc(m.rank)}</b></div>
      </div>
      <p class="summary-tag">${esc(m.endingTag)}</p>
      <p class="summary-note">${esc(m.endingNote)}</p>
      <div class="summary-stats">
        ${stats.map(([label, val]) => `<div><span>${label}</span><b>${esc(val)}</b></div>`).join('')}
        <div><span>SITE</span><b class="small">${esc(m.siteName)}</b></div>
        <div><span>SEED</span><b class="small">${esc(m.seed)}</b></div>
      </div>
      <div class="summary-actions">
        ${m.failed ? '' : ''}
        <button class="btn-solid cut" type="button" data-action="summary-new" data-autofocus>NEXT SURVEY →</button>
        <button class="btn-line" type="button" data-action="summary-retry">RETRY THIS SITE</button>
        <button class="btn-line" type="button" data-action="summary-title">TITLE</button>
      </div>
      <p class="keypad-hint" style="margin-top:14px">BEST RECORD: <b>${esc(m.bestLabel)}</b>${m.failed && m.deathCause ? ` · CAUSE: ${esc(m.deathCause)}` : ''}</p>`;
    this.openModal('summary', html, { size: 'wide', dismissable: false });
  }

  // ------------------------------------------------------------------ touch controls

  get isTouch(): boolean {
    return this.isTouchDevice;
  }

  setTouchVisible(on: boolean): void {
    this.isTouchDevice = on;
    this.touchEl.classList.toggle('hidden', !on);
    this.touchEl.setAttribute('aria-hidden', String(!on));
    this.app.classList.toggle('is-touch', on);
    if (!on) {
      this.resetTouch();
    }
  }

  private resetTouch(): void {
    this.stickPointer = null;
    this.lookPointer = null;
    this.touchSprintOn = false;
    const knob = document.getElementById('touch-knob');
    if (knob) knob.style.transform = 'translate(0px, 0px)';
    this.touchEl.querySelectorAll('.touch-btn').forEach((b) => b.classList.remove('down'));
    this.actions.onTouchMove(0, 0);
    this.actions.onTouchSprint(false);
  }

  private bindTouch(): void {
    const stick = must('#touch-stick');
    const knob = must('#touch-knob');
    const look = must('#touch-look');
    const radius = 38;
    stick.addEventListener('pointerdown', (e) => {
      if (this.stickPointer !== null) return;
      e.preventDefault();
      this.stickPointer = e.pointerId;
      stick.setPointerCapture(e.pointerId);
      const r = stick.getBoundingClientRect();
      this.stickCenter = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
      this.updateStick(e.clientX, e.clientY, radius, knob, true);
    });
    stick.addEventListener('pointermove', (e) => {
      if (e.pointerId !== this.stickPointer) return;
      e.preventDefault();
      this.updateStick(e.clientX, e.clientY, radius, knob, true);
    });
    const endStick = (e: PointerEvent) => {
      if (e.pointerId !== this.stickPointer) return;
      this.stickPointer = null;
      knob.style.transform = 'translate(0px, 0px)';
      this.actions.onTouchMove(0, 0);
    };
    stick.addEventListener('pointerup', endStick);
    stick.addEventListener('pointercancel', endStick);

    look.addEventListener('pointerdown', (e) => {
      if (this.lookPointer !== null) return;
      e.preventDefault();
      this.lookPointer = e.pointerId;
      look.setPointerCapture(e.pointerId);
      this.lookLast = { x: e.clientX, y: e.clientY };
    });
    look.addEventListener('pointermove', (e) => {
      if (e.pointerId !== this.lookPointer) return;
      e.preventDefault();
      const dx = e.clientX - this.lookLast.x;
      const dy = e.clientY - this.lookLast.y;
      this.lookLast = { x: e.clientX, y: e.clientY };
      this.actions.onTouchLook(dx * 1.6, dy * 1.6);
    });
    const endLook = (e: PointerEvent) => {
      if (e.pointerId !== this.lookPointer) return;
      this.lookPointer = null;
    };
    look.addEventListener('pointerup', endLook);
    look.addEventListener('pointercancel', endLook);

    this.touchEl.querySelectorAll<HTMLButtonElement>('.touch-btn').forEach((btn) => {
      const action = btn.dataset.touch ?? '';
      if (action === 'interact') {
        btn.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          btn.classList.add('down');
          this.actions.onTouchAction('interact-down');
        });
        const up = (e: PointerEvent) => {
          e.preventDefault();
          btn.classList.remove('down');
          this.actions.onTouchAction('interact-up');
        };
        btn.addEventListener('pointerup', up);
        btn.addEventListener('pointercancel', up);
        btn.addEventListener('pointerleave', up);
        return;
      }
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        if (action === 'sprint') {
          this.touchSprintOn = !this.touchSprintOn;
          btn.classList.toggle('down', this.touchSprintOn);
          this.actions.onTouchSprint(this.touchSprintOn);
        } else {
          this.actions.onTouchAction(action);
        }
      });
    });
  }

  private updateStick(cx: number, cy: number, radius: number, knob: HTMLElement, send: boolean): void {
    let dx = cx - this.stickCenter.x;
    let dy = cy - this.stickCenter.y;
    const len = Math.hypot(dx, dy);
    if (len > radius) {
      dx = (dx / len) * radius;
      dy = (dy / len) * radius;
    }
    knob.style.transform = `translate(${dx}px, ${dy}px)`;
    if (send) this.actions.onTouchMove(dx / radius, dy / radius);
  }

  // ------------------------------------------------------------------ helpers

  private buildCompassStrip(): void {
    const strip = must('#compass-strip');
    const names: Record<number, string> = { 0: 'N', 45: 'NE', 90: 'E', 135: 'SE', 180: 'S', 225: 'SW', 270: 'W', 315: 'NW' };
    let html = '';
    for (let deg = 0; deg < 360; deg += 15) {
      const x = (deg / 360) * 1440;
      const major = deg % 45 === 0;
      html += `<span class="${major ? 'major' : ''}" style="left:${x}px"></span>`;
      if (names[deg]) html += `<b style="left:${x}px">${names[deg]}</b>`;
      else html += `<em style="left:${x}px">${String(deg).padStart(3, '0')}</em>`;
    }
    strip.innerHTML = html;
  }

  private bindGlobalSounds(): void {
    let lastBtn: EventTarget | null = null;
    document.addEventListener('pointerdown', (e) => {
      const t = e.target as HTMLElement;
      const btn = t.closest?.('button, .link-btn, .mode-btn') as HTMLElement | null;
      if (btn && !btn.hasAttribute('disabled')) {
        this.actions.onSfx('click');
      }
      lastBtn = btn;
    });
    document.addEventListener('pointerover', (e) => {
      if ((e as PointerEvent).pointerType !== 'mouse') return;
      const t = e.target as HTMLElement;
      const btn = t.closest?.('button, .link-btn, .mode-btn') as HTMLElement | null;
      if (btn && btn !== lastBtn) {
        const now = performance.now();
        if (now - this.lastHoverAt > 80) {
          this.lastHoverAt = now;
          this.actions.onSfx('hover');
        }
      }
    });
  }
}
