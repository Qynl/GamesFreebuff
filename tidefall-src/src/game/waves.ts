import { setWaveShape } from './wave';

export type V3 = [number, number, number];

/** Full scene palette for one region's light (linear RGB, matching the shaders). */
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

export type LookName = 'golden' | 'azure' | 'ember' | 'jade' | 'titan';

function sunAt(elevation: number, azimuth: number): V3 {
  const c = Math.cos(elevation);
  return [c * Math.cos(azimuth), Math.sin(elevation), c * Math.sin(azimuth)];
}

export const LOOKS: Record<LookName, SceneLook> = {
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
  // Sunset ember: low red sun, deep violet sea, copper rim on the horizon.
  ember: {
    sunDir: sunAt(0.10, 0.05),
    sunColor: [1.0, 0.46, 0.22],
    zenith: [0.010, 0.018, 0.095],
    midCool: [0.045, 0.055, 0.22],
    midWarm: [0.30, 0.14, 0.22],
    horizonCool: [0.16, 0.13, 0.30],
    horizonWarm: [0.88, 0.32, 0.12],
    grade: [1.04, 0.97, 0.94],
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
  // Violet dusk: a heavy swell under a bruised sky with a copper rim.
  titan: {
    sunDir: sunAt(0.10, 0.035),
    sunColor: [1.0, 0.50, 0.32],
    zenith: [0.012, 0.014, 0.070],
    midCool: [0.042, 0.040, 0.19],
    midWarm: [0.27, 0.12, 0.24],
    horizonCool: [0.15, 0.11, 0.29],
    horizonWarm: [0.86, 0.31, 0.19],
    grade: [1.04, 0.98, 1.0],
  },
};

export function cloneLook(a: SceneLook): SceneLook {
  return {
    sunDir: [a.sunDir[0], a.sunDir[1], a.sunDir[2]],
    sunColor: [a.sunColor[0], a.sunColor[1], a.sunColor[2]],
    zenith: [a.zenith[0], a.zenith[1], a.zenith[2]],
    midCool: [a.midCool[0], a.midCool[1], a.midCool[2]],
    midWarm: [a.midWarm[0], a.midWarm[1], a.midWarm[2]],
    horizonCool: [a.horizonCool[0], a.horizonCool[1], a.horizonCool[2]],
    horizonWarm: [a.horizonWarm[0], a.horizonWarm[1], a.horizonWarm[2]],
    grade: [a.grade[0], a.grade[1], a.grade[2]],
  };
}

/** Blends two scene palettes (sun direction re-normalised). */
export function lerpLook(a: SceneLook, b: SceneLook, t: number): SceneLook {
  const k = Math.max(0, Math.min(1, t));
  const mix = (x: V3, y: V3): V3 => [x[0] + (y[0] - x[0]) * k, x[1] + (y[1] - x[1]) * k, x[2] + (y[2] - x[2]) * k];
  const sunDir = mix(a.sunDir, b.sunDir);
  const sl = Math.hypot(sunDir[0], sunDir[1], sunDir[2]) || 1;
  sunDir[0] /= sl;
  sunDir[1] /= sl;
  sunDir[2] /= sl;
  return {
    sunDir,
    sunColor: mix(a.sunColor, b.sunColor),
    zenith: mix(a.zenith, b.zenith),
    midCool: mix(a.midCool, b.midCool),
    midWarm: mix(a.midWarm, b.midWarm),
    horizonCool: mix(a.horizonCool, b.horizonCool),
    horizonWarm: mix(a.horizonWarm, b.horizonWarm),
    grade: mix(a.grade, b.grade),
  };
}

export interface WaveStats {
  height: number;
  curl: number;
  peelBase: number;
  peelGain: number;
}

/** Applies the physical shape of one break's wave to the shared wave model. */
export function applyWaveShape(stats: WaveStats): void {
  setWaveShape(stats.height, stats.curl, stats.peelBase, stats.peelGain);
}
