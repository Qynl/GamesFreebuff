import { setWaveShape } from './wave';

export type V3 = [number, number, number];

/** Full scene palette for one wave's light (linear RGB, matching the shaders). */
export interface SceneLook {
  sunDir: V3;
  sunColor: V3;
  zenith: V3;
  midCool: V3;
  midWarm: V3;
  horizonCool: V3;
  horizonWarm: V3;
  grade: V3;
}

function sunAt(elevation: number, azimuth: number): V3 {
  const c = Math.cos(elevation);
  return [c * Math.cos(azimuth), Math.sin(elevation), c * Math.sin(azimuth)];
}

export const LOOKS: Record<'golden' | 'azure' | 'ember' | 'jade', SceneLook> = {
  // Late golden hour: the classic Blackreach light.
  golden: {
    sunDir: sunAt(0.17, 0.07),
    sunColor: [1.0, 0.70, 0.41],
    zenith: [0.006, 0.045, 0.20],
    midCool: [0.035, 0.17, 0.50],
    midWarm: [0.22, 0.34, 0.60],
    horizonCool: [0.22, 0.40, 0.66],
    horizonWarm: [1.05, 0.50, 0.17],
    grade: [1.03, 1.0, 0.96],
  },
  // Clear mid-morning blue: crisp, bright, high sun.
  azure: {
    sunDir: sunAt(0.44, 0.12),
    sunColor: [1.0, 0.92, 0.80],
    zenith: [0.012, 0.085, 0.36],
    midCool: [0.05, 0.27, 0.74],
    midWarm: [0.16, 0.44, 0.80],
    horizonCool: [0.44, 0.66, 0.86],
    horizonWarm: [0.95, 0.78, 0.56],
    grade: [0.97, 1.0, 1.05],
  },
  // Sunset ember: low red sun, violet sea, copper horizon.
  ember: {
    sunDir: sunAt(0.085, 0.05),
    sunColor: [1.0, 0.50, 0.25],
    zenith: [0.016, 0.028, 0.14],
    midCool: [0.10, 0.12, 0.38],
    midWarm: [0.50, 0.26, 0.40],
    horizonCool: [0.42, 0.36, 0.56],
    horizonWarm: [1.15, 0.42, 0.13],
    grade: [1.05, 0.97, 0.93],
  },
  // Fresh green morning: turquoise light, pale gold horizon.
  jade: {
    sunDir: sunAt(0.30, 0.16),
    sunColor: [1.0, 0.86, 0.62],
    zenith: [0.008, 0.07, 0.26],
    midCool: [0.04, 0.26, 0.56],
    midWarm: [0.24, 0.46, 0.60],
    horizonCool: [0.42, 0.66, 0.74],
    horizonWarm: [0.98, 0.72, 0.46],
    grade: [0.97, 1.02, 1.0],
  },
};

export interface WaveConfig {
  /** 1-based wave number in the session. */
  index: number;
  name: string;
  /** Crest height in metres. */
  height: number;
  /** Barrel size multiplier. */
  curl: number;
  peelBase: number;
  peelGain: number;
  /** Metres the rider must travel down the line to reach the channel. */
  section: number;
  /** World x where this wave's break begins. */
  startX: number;
  look: SceneLook;
}

const LOOK_ORDER: Array<keyof typeof LOOKS> = ['golden', 'azure', 'ember', 'jade'];
const WAVE_NAMES = ['Late light', 'Blue hour', 'Ember swell', 'Green room'];

/** Deterministic wave configuration: every wave is a little bigger and faster. */
export function waveConfig(index: number): WaveConfig {
  const i = Math.max(1, Math.floor(index));
  const step = i - 1;
  const height = [17, 20, 23, 26][Math.min(step, 3)] + Math.max(0, step - 3) * 1.5;
  const peelBase = Math.min(11.6, 8.3 + step * 0.42);
  const peelGain = 3.3;
  const curl = Math.min(1.24, 0.90 + step * 0.07);
  const section = Math.min(360, 185 + step * 32);
  const startX = 60 + step * 330;
  const look = LOOKS[LOOK_ORDER[step % LOOK_ORDER.length]];
  return {
    index: i,
    name: WAVE_NAMES[step % WAVE_NAMES.length],
    height,
    curl,
    peelBase,
    peelGain,
    section,
    startX,
    look,
  };
}

/** Applies a wave's physical shape to the shared wave model. */
export function applyWaveShape(cfg: WaveConfig): void {
  setWaveShape(cfg.height, cfg.curl, cfg.peelBase, cfg.peelGain);
}
