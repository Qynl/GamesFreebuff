/**
 * Realistic New York weather engine.
 *
 * Weather drifts between seven states on a weighted Markov chain (clear,
 * partly cloudy, overcast, drizzle, rain, thunderstorm, fog), so rain is an
 * event that arrives and passes instead of a permanent filter. Each state has
 * a plausible lifetime measured in game hours; surfaces get wet in rain and
 * dry slowly afterwards. The engine is pure logic (no DOM, no THREE) so the
 * same code runs in the browser and in unit tests.
 */

export type WeatherKind = 'clear' | 'partly' | 'overcast' | 'drizzle' | 'rain' | 'storm' | 'fog';

export const WEATHER_KINDS: readonly WeatherKind[] = [
  'clear',
  'partly',
  'overcast',
  'drizzle',
  'rain',
  'storm',
  'fog',
];

export interface WeatherProfile {
  kind: WeatherKind;
  label: string;
  /** 0 = bare blue sky, 1 = solid cloud deck. */
  cloudCover: number;
  /** Direct sunlight multiplier (0..1). */
  sunFactor: number;
  /** How strongly the sky, sun colour and fog grey out (0..1). */
  gray: number;
  /** Overall dimming of ambient light and exposure. */
  darken: number;
  /** Fog density multiplier. */
  fogMul: number;
  /** Rain strength: 0 = dry, 1 = downpour. */
  precip: number;
  /** Wind multiplier for the rain streaks. */
  wind: number;
  /** Lightning activity, 0..1. */
  lightning: number;
}

export const WEATHER_PROFILES: Record<WeatherKind, WeatherProfile> = {
  clear: {
    kind: 'clear', label: 'Clear', cloudCover: 0.06, sunFactor: 1.0, gray: 0, darken: 0,
    fogMul: 0.78, precip: 0, wind: 0.25, lightning: 0,
  },
  partly: {
    kind: 'partly', label: 'Partly cloudy', cloudCover: 0.4, sunFactor: 0.84, gray: 0.14, darken: 0.04,
    fogMul: 1.0, precip: 0, wind: 0.45, lightning: 0,
  },
  overcast: {
    kind: 'overcast', label: 'Overcast', cloudCover: 0.92, sunFactor: 0.2, gray: 0.62, darken: 0.16,
    fogMul: 1.3, precip: 0, wind: 0.55, lightning: 0,
  },
  drizzle: {
    kind: 'drizzle', label: 'Drizzle', cloudCover: 0.97, sunFactor: 0.1, gray: 0.74, darken: 0.3,
    fogMul: 1.5, precip: 0.35, wind: 0.75, lightning: 0,
  },
  rain: {
    kind: 'rain', label: 'Rain', cloudCover: 1.0, sunFactor: 0.05, gray: 0.82, darken: 0.42,
    fogMul: 1.85, precip: 0.8, wind: 1.1, lightning: 0,
  },
  storm: {
    kind: 'storm', label: 'Thunderstorm', cloudCover: 1.0, sunFactor: 0.02, gray: 0.88, darken: 0.56,
    fogMul: 2.2, precip: 1.0, wind: 1.6, lightning: 1,
  },
  fog: {
    kind: 'fog', label: 'Fog', cloudCover: 0.5, sunFactor: 0.32, gray: 0.72, darken: 0.12,
    fogMul: 8.0, precip: 0, wind: 0.15, lightning: 0,
  },
};

export const WEATHER_LABELS: Record<WeatherKind, string> = {
  clear: 'Clear',
  partly: 'Partly cloudy',
  overcast: 'Overcast',
  drizzle: 'Drizzle',
  rain: 'Rain',
  storm: 'Thunderstorm',
  fog: 'Fog',
};

export function isWeatherKind(value: unknown): value is WeatherKind {
  return typeof value === 'string' && (WEATHER_KINDS as readonly string[]).includes(value);
}

/** Transition probabilities between weather events (each row sums to 1). */
const NEXT: Record<WeatherKind, Array<[WeatherKind, number]>> = {
  clear: [['partly', 0.55], ['clear', 0.12], ['overcast', 0.2], ['fog', 0.08], ['drizzle', 0.05]],
  partly: [['clear', 0.3], ['partly', 0.14], ['overcast', 0.34], ['drizzle', 0.12], ['fog', 0.05], ['rain', 0.05]],
  overcast: [['partly', 0.3], ['overcast', 0.14], ['drizzle', 0.24], ['rain', 0.22], ['fog', 0.06], ['storm', 0.04]],
  drizzle: [['overcast', 0.4], ['rain', 0.25], ['drizzle', 0.1], ['partly', 0.2], ['storm', 0.05]],
  rain: [['drizzle', 0.3], ['overcast', 0.3], ['rain', 0.08], ['storm', 0.17], ['partly', 0.15]],
  storm: [['rain', 0.55], ['overcast', 0.25], ['drizzle', 0.15], ['partly', 0.05]],
  fog: [['partly', 0.35], ['overcast', 0.35], ['clear', 0.2], ['drizzle', 0.1]],
};

/** Event lifetime in game hours (at 12 real minutes per day, 1 game hour = 30 s). */
const LIFETIME_HOURS: Record<WeatherKind, [number, number]> = {
  clear: [2.6, 5.2],
  partly: [2.0, 4.6],
  overcast: [1.5, 3.6],
  drizzle: [0.8, 1.9],
  rain: [0.9, 2.4],
  storm: [0.4, 1.1],
  fog: [0.7, 1.8],
};

/** Typical weather when a session starts. */
const INITIAL_WEIGHTS: Array<[WeatherKind, number]> = [
  ['clear', 0.2],
  ['partly', 0.3],
  ['overcast', 0.17],
  ['drizzle', 0.1],
  ['rain', 0.11],
  ['storm', 0.03],
  ['fog', 0.09],
];

const TRANSITION_SECONDS = 7;
const WET_FLOOR = 0.12;

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

function smooth01(t: number): number {
  const u = clamp01(t);
  return u * u * (3 - 2 * u);
}

function weightedPick<T>(list: Array<[T, number]>, roll: number): T {
  let total = 0;
  for (const [, weight] of list) total += weight;
  let acc = 0;
  for (const [value, weight] of list) {
    acc += weight / total;
    if (roll <= acc) return value;
  }
  return list[list.length - 1][0];
}

export interface WeatherNumeric {
  cloudCover: number;
  sunFactor: number;
  gray: number;
  darken: number;
  fogMul: number;
  precip: number;
  wind: number;
  lightning: number;
}

export interface WeatherSnapshot extends WeatherNumeric {
  /** Target weather event. */
  kind: WeatherKind;
  label: string;
  /** Weather being left behind during a transition. */
  fromKind: WeatherKind;
  /** True while random weather events drive the sequence. */
  auto: boolean;
  /** Transition progress 0..1. */
  transition: number;
  /** Surface wetness 0..1 (1 = soaked). */
  wetness: number;
  /** Lightning flash intensity 0..1. */
  flash: number;
  remainingHours: number;
}

export interface WeatherEngine {
  readonly kind: WeatherKind;
  readonly auto: boolean;
  readonly wetness: number;
  /** Advance by a real-time step (seconds) and a world-clock step (game hours). */
  update(dtSeconds: number, dtHours: number): void;
  /** Pin the weather to one event (auto is switched off by the caller or via pin()). */
  setKind(kind: WeatherKind, immediate?: boolean): void;
  /** Pin one event and stop automatic changes. */
  pin(kind: WeatherKind | 'auto'): void;
  setAuto(auto: boolean): void;
  snapshot(): WeatherSnapshot;
}

export interface WeatherEngineOptions {
  seed?: number;
  initial?: WeatherKind;
  auto?: boolean;
  immediate?: boolean;
}

function numericOf(profile: WeatherProfile): WeatherNumeric {
  return {
    cloudCover: profile.cloudCover,
    sunFactor: profile.sunFactor,
    gray: profile.gray,
    darken: profile.darken,
    fogMul: profile.fogMul,
    precip: profile.precip,
    wind: profile.wind,
    lightning: profile.lightning,
  };
}

function blendNumeric(a: WeatherNumeric, b: WeatherNumeric, t: number): WeatherNumeric {
  return {
    cloudCover: a.cloudCover + (b.cloudCover - a.cloudCover) * t,
    sunFactor: a.sunFactor + (b.sunFactor - a.sunFactor) * t,
    gray: a.gray + (b.gray - a.gray) * t,
    darken: a.darken + (b.darken - a.darken) * t,
    fogMul: a.fogMul + (b.fogMul - a.fogMul) * t,
    precip: a.precip + (b.precip - a.precip) * t,
    wind: a.wind + (b.wind - a.wind) * t,
    lightning: a.lightning + (b.lightning - a.lightning) * t,
  };
}

/** Equilibrium surface wetness for a weather state. */
export function targetWetness(precip: number, gray: number): number {
  if (precip > 0.05) return 0.68 + 0.32 * clamp01(precip);
  if (gray > 0.55) return 0.42;
  if (gray > 0.25) return 0.3;
  return WET_FLOOR;
}

export function createWeatherEngine(options: WeatherEngineOptions = {}): WeatherEngine {
  const rng = mulberry32((options.seed ?? 1) >>> 0);
  const autoStart = options.auto !== false;

  let kind: WeatherKind = options.initial ?? weightedPick(INITIAL_WEIGHTS, rng());
  let fromKind: WeatherKind = kind;
  let fromNumeric: WeatherNumeric = numericOf(WEATHER_PROFILES[kind]);
  let transition = 1;
  let auto = autoStart;
  let remainingHours = 0;
  let wetness = WET_FLOOR;
  let flash = 0;
  let strikeTimer = 2 + rng() * 4;

  const lifetime = (k: WeatherKind): number => {
    const [lo, hi] = LIFETIME_HOURS[k];
    return lo + (hi - lo) * rng();
  };

  const blendedNumeric = (): WeatherNumeric => {
    const target = numericOf(WEATHER_PROFILES[kind]);
    if (transition >= 1) return target;
    return blendNumeric(fromNumeric, target, smooth01(transition));
  };

  // Start on a plausible surface: soaked if it is raining, dump after rain.
  if (options.initial) {
    wetness = targetWetness(WEATHER_PROFILES[kind].precip, WEATHER_PROFILES[kind].gray);
  } else {
    // A random session opens mid-day: recent weather decides how wet the city is.
    const recent = weightedPick(INITIAL_WEIGHTS, rng());
    wetness = targetWetness(WEATHER_PROFILES[recent].precip, WEATHER_PROFILES[recent].gray) * 0.85;
  }
  remainingHours = lifetime(kind);

  const startTransition = (next: WeatherKind, immediate = false): void => {
    const current = blendedNumeric();
    fromNumeric = current;
    fromKind = transition >= 0.5 ? kind : fromKind;
    kind = next;
    transition = immediate ? 1 : 0;
    remainingHours = lifetime(next);
  };

  const engine: WeatherEngine = {
    get kind() {
      return kind;
    },
    get auto() {
      return auto;
    },
    get wetness() {
      return wetness;
    },
    update(dtSeconds: number, dtHours: number): void {
      const dt = Math.min(0.6, Math.max(0, dtSeconds));
      const dh = Math.max(0, dtHours);

      if (transition < 1) {
        transition = Math.min(1, transition + Math.max(dt, 0.002) / TRANSITION_SECONDS);
        if (transition >= 1) fromNumeric = numericOf(WEATHER_PROFILES[kind]);
      }

      if (auto && dh > 0) {
        remainingHours -= dh;
        if (remainingHours <= 0) {
          const roll = rng();
          const next = weightedPick(NEXT[kind], roll);
          startTransition(next);
        }
      }

      const p = blendedNumeric();

      // Wetting and drying happen over tens of seconds, not instantly.
      const target = targetWetness(p.precip, p.gray);
      if (target > wetness) {
        const rate = 0.012 + 0.055 * p.precip;
        wetness = Math.min(target, wetness + rate * dt);
      } else {
        // Clear, breezy weather dries the pavement fastest; overcast stays damp.
        const dryRate = p.gray > 0.5 ? 0.0024 : 0.0032 + 0.003 * (1 - p.gray);
        wetness = Math.max(target, wetness - dryRate * dt);
      }
      wetness = clamp01(wetness);

      // Lightning only fires during a thunderstorm once the storm has arrived.
      const lightning = p.lightning;
      let struck = false;
      if (lightning > 0.2 && transition > 0.5) {
        strikeTimer -= dt;
        if (strikeTimer <= 0) {
          flash = 1;
          struck = true;
          strikeTimer = 2.4 + rng() * 5.6;
        }
      } else if (lightning <= 0.2 && flash > 0.3) {
        strikeTimer = 1.5 + rng() * 3;
      }
      if (!struck) flash = Math.max(0, flash - dt * 3.1);
    },
    setKind(next: WeatherKind, immediate = false): void {
      if (!isWeatherKind(next)) return;
      startTransition(next, immediate);
    },
    pin(next: WeatherKind | 'auto'): void {
      if (next === 'auto') {
        engine.setAuto(true);
        return;
      }
      if (!isWeatherKind(next)) return;
      auto = false;
      // A sky picked by hand takes over at once; surfaces still wet or dry gradually.
      startTransition(next, true);
      if (WEATHER_PROFILES[next].precip > 0.05) {
        wetness = Math.max(wetness, 0.55);
      }
    },
    setAuto(nextAuto: boolean): void {
      auto = Boolean(nextAuto);
      if (auto) {
        remainingHours = 0.3 + rng() * 0.4;
      } else {
        remainingHours = lifetime(kind);
      }
    },
    snapshot(): WeatherSnapshot {
      const p = blendedNumeric();
      return {
        ...p,
        kind,
        label: WEATHER_PROFILES[kind].label,
        fromKind,
        auto,
        transition,
        wetness,
        flash,
        remainingHours,
      };
    },
  };

  return engine;
}
