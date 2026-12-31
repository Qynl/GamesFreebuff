import type { CameraPresetId, QualitySettings } from './world/types';
import { WEATHER_KINDS, WEATHER_LABELS, type WeatherKind } from './render/weather';

/**
 * Minimal chrome: one small settings button in the top-right corner and the
 * panel it opens. Nothing else sits on the scene — no cards, no clock, no
 * rail, no hints. The loading bar is the only other element and it leaves for
 * good once Midtown is ready.
 */

export interface UiWeatherView {
  kind: WeatherKind;
  label: string;
  auto: boolean;
}

export interface UiCallbacks {
  onHourChange(hour: number): void;
  onPresetChange(id: CameraPresetId): void;
  onQualityChange(key: keyof QualitySettings, value: boolean): void;
  onAutoTourChange(value: boolean): void;
  onReset(): void;
  onDaySpeedChange(speed: number): void;
  onWeatherChange(mode: WeatherKind | 'auto'): void;
}

export interface UiController {
  setHour(hour: number): void;
  setPreset(id: CameraPresetId): void;
  setQuality(q: QualitySettings): void;
  setAutoTour(on: boolean): void;
  setDaySpeed(speed: number): void;
  /** mode is what the user picked ('auto' or a pinned kind); view is the live sky. */
  setWeather(mode: WeatherKind | 'auto', view: UiWeatherView): void;
  setLoading(progress: number, label?: string): void;
  finishLoading(): void;
  isSettingsOpen(): boolean;
  closeSettings(returnFocus?: 'gear' | 'scene' | null): void;
  destroy(): void;
}

interface PresetDef {
  id: CameraPresetId;
  label: string;
}

const PRESETS: PresetDef[] = [
  { id: 'seventh', label: '7th Avenue · walk' },
  { id: 'times', label: 'Times Square' },
  { id: 'empire', label: 'Empire State' },
  { id: 'skyline', label: 'Skyline' },
];

interface QualityDef {
  key: keyof QualitySettings;
  name: string;
}

const QUALITY_ITEMS: QualityDef[] = [
  { key: 'reflections', name: 'Reflections' },
  { key: 'bloom', name: 'Bloom' },
  { key: 'volumetric', name: 'Volumetric light' },
  { key: 'colorGrade', name: 'Color grading' },
  { key: 'rain', name: 'Rain' },
  { key: 'shadows', name: 'Shadows' },
];

const DAY_SPEEDS: Array<{ value: number; label: string; title: string }> = [
  { value: 0, label: 'Off', title: 'Pause the day cycle' },
  { value: 0.5, label: '0.5×', title: 'Slow day cycle' },
  { value: 1, label: '1×', title: 'Normal day cycle — 12 minutes per day' },
  { value: 4, label: '4×', title: 'Fast day cycle — 3 minutes per day' },
];

const DEFAULT_QUALITY: QualitySettings = {
  reflections: true,
  bloom: true,
  volumetric: true,
  colorGrade: true,
  rain: true,
  shadows: true,
};

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function wrapHour(hour: number): number {
  if (!Number.isFinite(hour)) return 0;
  return ((hour % 24) + 24) % 24;
}

function formatClock(hour: number): string {
  const h = wrapHour(hour);
  let hours = Math.floor(h);
  let minutes = Math.round((h - hours) * 60);
  if (minutes === 60) {
    minutes = 0;
    hours = (hours + 1) % 24;
  }
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
}

function getLightPhase(hour: number): { key: string; label: string } {
  const h = wrapHour(hour);
  if (h >= 5 && h < 7) return { key: 'dawn', label: 'Dawn' };
  if (h >= 7 && h < 16.5) return { key: 'day', label: 'Day' };
  if (h >= 16.5 && h < 19.6) return { key: 'golden', label: 'Golden hour' };
  if (h >= 19.6 && h < 21) return { key: 'blue', label: 'Blue hour' };
  return { key: 'night', label: 'Night' };
}

const GEAR_ICON =
  '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="3.1"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1.03 1.56V21a2 2 0 1 1-4 0v-.09a1.7 1.7 0 0 0-1.11-1.56 1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.7 1.7 0 0 0 .34-1.87 1.7 1.7 0 0 0-1.56-1.03H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.65 8.4a1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.7 1.7 0 0 0 1.87.34h.08A1.7 1.7 0 0 0 10.12 2.48V2.4a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1.03 1.56 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.7 1.7 0 0 0-.34 1.87v.08c.14.64.7 1.12 1.36 1.25H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.51 1.26z"/></svg>';

const CLOSE_ICON =
  '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6L6 18"/></svg>';

function buildTemplate(): string {
  const presetButtons = PRESETS.map(
    (p) => `
      <button type="button" class="view-btn" data-preset="${p.id}" data-testid="preset-${p.id}" aria-pressed="false">${p.label}</button>`,
  ).join('');

  const speedButtons = DAY_SPEEDS.map(
    (s) => `
      <button type="button" class="seg-btn" data-speed="${s.value}" data-testid="speed-${s.value}" aria-pressed="false" title="${s.title}">${s.label}</button>`,
  ).join('');

  const weatherOptions = WEATHER_KINDS.map(
    (k) => `<option value="${k}">${WEATHER_LABELS[k]}</option>`,
  ).join('');

  const effectButtons = QUALITY_ITEMS.map(
    (item) => `
      <button type="button" class="toggle" data-effect="${item.key}" data-testid="toggle-${item.key}" aria-pressed="true">
        <span class="toggle__name">${item.name}</span>
        <span class="toggle__switch" aria-hidden="true"><span class="toggle__knob"></span></span>
      </button>`,
  ).join('');

  return `
    <a class="skip-link" href="#scene" data-skip-link>Skip to scene</a>

    <button
      type="button"
      class="settings-btn"
      data-testid="settings-toggle"
      aria-label="Settings"
      aria-haspopup="dialog"
      aria-expanded="false"
      aria-controls="nyc-settings"
      title="Settings"
    >${GEAR_ICON}</button>

    <section
      class="settings"
      id="nyc-settings"
      data-testid="settings-panel"
      role="dialog"
      aria-modal="false"
      aria-label="Settings"
      tabindex="-1"
      hidden
    >
      <header class="settings__head">
        <h2 class="settings__title">Settings</h2>
        <button type="button" class="settings__close" data-testid="settings-close" aria-label="Close settings" title="Close">${CLOSE_ICON}</button>
      </header>

      <div class="settings__now" aria-live="off">
        <span class="settings__clock" data-testid="clock">18:36</span>
        <span class="settings__now-sep" aria-hidden="true">·</span>
        <span class="settings__light" data-light-label>Golden hour</span>
        <span class="settings__now-sep" aria-hidden="true">·</span>
        <span class="settings__weather" data-testid="weather-now">Partly cloudy</span>
      </div>

      <div class="settings__scroll">
        <section class="group" aria-labelledby="nyc-group-world">
          <h3 class="group__title" id="nyc-group-world">World</h3>

          <div class="row row--between">
            <label class="row__label" for="nyc-hour">Time of day</label>
            <output class="row__value" for="nyc-hour" data-time-value>18:36</output>
          </div>
          <input
            class="time__range"
            id="nyc-hour"
            data-testid="hour-slider"
            type="range"
            min="0"
            max="24"
            step="0.05"
            value="18.6"
            aria-label="Time of day, from 0 to 24 hours"
            aria-valuetext="18:36, Golden hour"
          />

          <div class="row row--between">
            <span class="row__label" id="nyc-speed-label">Day cycle</span>
            <div class="seg" role="group" aria-labelledby="nyc-speed-label">${speedButtons}</div>
          </div>

          <div class="row row--between">
            <label class="row__label" for="nyc-weather">Weather</label>
            <select class="select" id="nyc-weather" data-testid="weather-select" aria-label="Weather">
              <option value="auto">Auto · random events</option>
              ${weatherOptions}
            </select>
          </div>
          <p class="hint" data-weather-note>Weather fronts drift in and out at random. Some days are clear, some bring rain.</p>
        </section>

        <section class="group" aria-labelledby="nyc-group-view">
          <h3 class="group__title" id="nyc-group-view">View</h3>
          <div class="views" role="group" aria-label="Camera views">${presetButtons}</div>
          <div class="row row--between row--actions">
            <button type="button" class="link-btn" data-testid="toggle-autoTour" aria-pressed="false">Auto tour</button>
            <button type="button" class="link-btn" data-testid="reset-view">Reset view</button>
          </div>
        </section>

        <section class="group" aria-labelledby="nyc-group-render">
          <h3 class="group__title" id="nyc-group-render">Render layers</h3>
          <div class="toggles">${effectButtons}</div>
        </section>

        <section class="group" aria-labelledby="nyc-group-controls">
          <h3 class="group__title" id="nyc-group-controls">On foot</h3>
          <dl class="keys">
            <div><dt>W A S D</dt><dd>Walk · Shift to run</dd></div>
            <div><dt>Drag</dt><dd>Look around</dd></div>
            <div><dt>Door</dt><dd>Walk in or click it · E opens a nearby door</dd></div>
            <div><dt>Esc</dt><dd>Step back out · close this panel</dd></div>
            <div><dt>1 – 4</dt><dd>Views · Space starts the auto tour</dd></div>
          </dl>
          <p class="hint">Every street door opens into a room inside the real footprint. No loading, no cut: you simply walk in.</p>
        </section>
      </div>
    </section>

    <div class="loading" id="nyc-loading" data-testid="loading" role="status" aria-live="polite" aria-busy="true">
      <p class="loading__title">Midtown</p>
      <div class="loading__bar-wrap">
        <div class="loading__bar" data-testid="loading-bar" role="progressbar" aria-label="City build progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"></div>
      </div>
      <div class="loading__meta">
        <span class="loading__label" data-loading-label>Surveying the grid…</span>
        <span class="loading__pct" data-loading-pct>0%</span>
      </div>
    </div>
  `;
}

export function createUi(root: HTMLElement, callbacks: UiCallbacks): UiController {
  const abort = new AbortController();
  const { signal } = abort;
  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  root.classList.add('nyc-ui');
  root.setAttribute('aria-busy', 'true');
  root.innerHTML = buildTemplate();

  const query = <T extends HTMLElement>(selector: string): T => {
    const el = root.querySelector<T>(selector);
    if (!el) throw new Error(`UI element not found: ${selector}`);
    return el;
  };

  const skipLink = query<HTMLAnchorElement>('[data-skip-link]');
  const settingsBtn = query<HTMLButtonElement>('[data-testid="settings-toggle"]');
  const panel = query<HTMLElement>('#nyc-settings');
  const closeBtn = query<HTMLButtonElement>('[data-testid="settings-close"]');
  const clockEl = query<HTMLElement>('[data-testid="clock"]');
  const lightLabel = query<HTMLElement>('[data-light-label]');
  const timeValue = query<HTMLElement>('[data-time-value]');
  const weatherNow = query<HTMLElement>('[data-testid="weather-now"]');
  const weatherNote = query<HTMLElement>('[data-weather-note]');
  const weatherSelect = query<HTMLSelectElement>('[data-testid="weather-select"]');
  const hourSlider = query<HTMLInputElement>('[data-testid="hour-slider"]');
  const speedButtons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-speed]'));
  const presetButtons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-preset]'));
  const effectButtons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-effect]'));
  const tourBtn = query<HTMLButtonElement>('[data-testid="toggle-autoTour"]');
  const resetBtn = query<HTMLButtonElement>('[data-testid="reset-view"]');
  const loadingEl = query<HTMLElement>('#nyc-loading');
  const loadingBar = query<HTMLElement>('[data-testid="loading-bar"]');
  const loadingLabel = query<HTMLElement>('[data-loading-label]');
  const loadingPct = query<HTMLElement>('[data-loading-pct]');

  let hour = 18.6;
  let preset: CameraPresetId = 'seventh';
  let autoTour = false;
  let daySpeed = 1;
  let quality: QualitySettings = { ...DEFAULT_QUALITY };
  let settingsOpen = false;
  let loadingFinished = false;
  let loadingTimer = 0;
  let sliderHeld = false;

  const syncHour = (next: number, forceSlider = false): void => {
    const normalized = wrapHour(next);
    hour = normalized;
    const clock = formatClock(hour);
    const phase = getLightPhase(hour);
    clockEl.textContent = clock;
    timeValue.textContent = clock;
    lightLabel.textContent = phase.label;
    lightLabel.dataset.light = phase.key;
    const atFocus = document.activeElement === hourSlider;
    if (forceSlider || (!atFocus && !sliderHeld)) {
      hourSlider.value = String(normalized < 0.025 && next > 23.9 ? 24 : normalized);
    }
    hourSlider.setAttribute('aria-valuetext', `${clock}, ${phase.label}`);
  };

  const syncPreset = (next: CameraPresetId): void => {
    preset = next;
    for (const btn of presetButtons) {
      const active = btn.dataset.preset === next;
      btn.setAttribute('aria-pressed', String(active));
      btn.classList.toggle('is-active', active);
    }
  };

  const syncSpeed = (): void => {
    for (const btn of speedButtons) {
      const active = Number(btn.dataset.speed) === daySpeed;
      btn.setAttribute('aria-pressed', String(active));
    }
  };

  const syncQuality = (): void => {
    for (const btn of effectButtons) {
      const key = btn.dataset.effect as keyof QualitySettings;
      const active = Boolean(quality[key]);
      btn.setAttribute('aria-pressed', String(active));
      btn.classList.toggle('is-on', active);
    }
  };

  const syncTour = (): void => {
    tourBtn.setAttribute('aria-pressed', String(autoTour));
    tourBtn.classList.toggle('is-on', autoTour);
  };

  const syncSettings = (): void => {
    settingsBtn.setAttribute('aria-expanded', String(settingsOpen));
    settingsBtn.classList.toggle('is-open', settingsOpen);
    panel.hidden = !settingsOpen;
    root.dataset.settings = settingsOpen ? 'open' : 'closed';
  };

  const openSettings = (): void => {
    if (settingsOpen) return;
    settingsOpen = true;
    syncSettings();
    closeBtn.focus({ preventScroll: true });
  };

  const closeSettings = (returnFocus: 'gear' | 'scene' | null = 'gear'): void => {
    if (!settingsOpen) return;
    settingsOpen = false;
    syncSettings();
    if (returnFocus === 'gear') settingsBtn.focus({ preventScroll: true });
    else if (returnFocus === 'scene') document.getElementById('scene')?.focus({ preventScroll: true });
  };

  // ---------- Event wiring ----------

  settingsBtn.addEventListener('click', () => (settingsOpen ? closeSettings('gear') : openSettings()), { signal });
  closeBtn.addEventListener('click', () => closeSettings('gear'), { signal });

  document.addEventListener(
    'pointerdown',
    (event) => {
      if (!settingsOpen) return;
      const target = event.target as Node | null;
      if (target && (panel.contains(target) || settingsBtn.contains(target))) return;
      closeSettings(null);
    },
    { signal, capture: true },
  );

  skipLink.addEventListener(
    'click',
    (event) => {
      event.preventDefault();
      document.getElementById('scene')?.focus({ preventScroll: true });
    },
    { signal },
  );

  for (const btn of presetButtons) {
    btn.addEventListener(
      'click',
      () => {
        const id = btn.dataset.preset as CameraPresetId;
        syncPreset(id);
        callbacks.onPresetChange(id);
        closeSettings('scene');
      },
      { signal },
    );
  }

  hourSlider.addEventListener(
    'pointerdown',
    () => {
      sliderHeld = true;
    },
    { signal },
  );
  const releaseSlider = (): void => {
    sliderHeld = false;
  };
  window.addEventListener('pointerup', releaseSlider, { signal });
  window.addEventListener('pointercancel', releaseSlider, { signal });

  hourSlider.addEventListener(
    'input',
    () => {
      const next = Number(hourSlider.value);
      syncHour(next, true);
      callbacks.onHourChange(wrapHour(next));
    },
    { signal },
  );

  for (const btn of speedButtons) {
    btn.addEventListener(
      'click',
      () => {
        daySpeed = Number(btn.dataset.speed);
        syncSpeed();
        callbacks.onDaySpeedChange(daySpeed);
      },
      { signal },
    );
  }

  weatherSelect.addEventListener(
    'change',
    () => {
      const value = weatherSelect.value;
      callbacks.onWeatherChange(value === 'auto' ? 'auto' : (value as WeatherKind));
    },
    { signal },
  );

  for (const btn of effectButtons) {
    btn.addEventListener(
      'click',
      () => {
        const key = btn.dataset.effect as keyof QualitySettings;
        const next = !quality[key];
        quality = { ...quality, [key]: next };
        syncQuality();
        callbacks.onQualityChange(key, next);
      },
      { signal },
    );
  }

  tourBtn.addEventListener(
    'click',
    () => {
      autoTour = !autoTour;
      syncTour();
      callbacks.onAutoTourChange(autoTour);
    },
    { signal },
  );

  resetBtn.addEventListener('click', () => callbacks.onReset(), { signal });

  // ---------- Public controller ----------

  const setHour = (next: number): void => syncHour(next, false);
  const setPreset = (next: CameraPresetId): void => syncPreset(next);
  const setQuality = (next: QualitySettings): void => {
    quality = { ...DEFAULT_QUALITY, ...next };
    syncQuality();
  };
  const setAutoTour = (on: boolean): void => {
    autoTour = Boolean(on);
    syncTour();
  };
  const setDaySpeed = (speed: number): void => {
    daySpeed = Number.isFinite(speed) ? speed : 1;
    syncSpeed();
  };
  const setWeather = (mode: WeatherKind | 'auto', view: UiWeatherView): void => {
    if (weatherSelect.value !== mode) weatherSelect.value = mode;
    weatherNow.textContent = view.label;
    if (mode === 'auto') {
      weatherNow.title = 'Auto weather: random fronts';
      weatherNote.textContent = 'Weather fronts drift in and out at random. Some days are clear, some bring rain.';
    } else {
      weatherNow.title = `Weather pinned to ${view.label}`;
      weatherNote.textContent = `${view.label} is held until you choose Auto or another sky.`;
    }
  };

  const setLoading = (progress: number, label?: string): void => {
    if (loadingFinished) return;
    const pct = clamp(Number.isFinite(progress) ? progress : 0, 0, 100);
    loadingEl.style.setProperty('--progress', String(pct / 100));
    loadingBar.setAttribute('aria-valuenow', String(Math.round(pct)));
    loadingPct.textContent = `${Math.round(pct)}%`;
    if (label) loadingLabel.textContent = label;
  };

  const finishLoading = (): void => {
    if (loadingFinished) return;
    loadingFinished = true;
    loadingEl.style.setProperty('--progress', '1');
    loadingBar.setAttribute('aria-valuenow', '100');
    loadingPct.textContent = '100%';
    loadingEl.classList.add('is-done');
    loadingEl.setAttribute('aria-busy', 'false');
    root.setAttribute('aria-busy', 'false');
    window.clearTimeout(loadingTimer);
    loadingTimer = window.setTimeout(
      () => {
        loadingEl.hidden = true;
        loadingEl.setAttribute('aria-hidden', 'true');
      },
      motionQuery.matches ? 30 : 620,
    );
  };

  const destroy = (): void => {
    abort.abort();
    window.clearTimeout(loadingTimer);
    root.innerHTML = '';
    root.classList.remove('nyc-ui');
    root.removeAttribute('aria-busy');
    root.removeAttribute('data-settings');
  };

  // Initial state.
  syncHour(18.6, true);
  syncPreset('seventh');
  syncSpeed();
  syncQuality();
  syncTour();
  syncSettings();
  setWeather('auto', { kind: 'partly', label: WEATHER_LABELS.partly, auto: true });
  setLoading(0, 'Surveying the grid…');

  return {
    setHour,
    setPreset,
    setQuality,
    setAutoTour,
    setDaySpeed,
    setWeather,
    setLoading,
    finishLoading,
    isSettingsOpen: () => settingsOpen,
    closeSettings,
    destroy,
  };
}
