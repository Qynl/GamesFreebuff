import * as THREE from 'three';
import type { WeatherSnapshot } from './weather';

/**
 * Time-of-day state shared by the sky, lights, fog and post effects.
 * All colors are linear-sRGB THREE.Color instances.
 * One world unit is one meter; +X east, +Z south, +Y up.
 */
export interface AtmosphereState {
  hour: number;
  /** Unit vector from the scene toward the sun. It goes below the horizon at night. */
  sunDir: THREE.Vector3;
  sunColor: THREE.Color;
  sunIntensity: number;
  skyZenith: THREE.Color;
  skyHorizon: THREE.Color;
  skyGround: THREE.Color;
  fogColor: THREE.Color;
  fogDensity: number;
  hemiSky: THREE.Color;
  hemiGround: THREE.Color;
  hemiIntensity: number;
  /** 0 = full day, 1 = full night. */
  nightFactor: number;
  /** 0 = windows dark, 1 = windows and street lights fully on. */
  windowGlow: number;
  exposure: number;
  /** Weather forcing: cloud deck 0..1, overcast grey-out 0..1, wetness 0..1. */
  cloudCover: number;
  overcast: number;
  wetness: number;
  /** Rain strength 0..1 used by the rain system. */
  precip: number;
  /** Lightning flash 0..1. */
  flash: number;
}

export interface SkyDome {
  mesh: THREE.Mesh;
  update(state: AtmosphereState, elapsed: number): void;
  dispose(): void;
}

interface AtmosphereStop {
  hour: number;
  sunColor: THREE.Color;
  sunIntensity: number;
  skyZenith: THREE.Color;
  skyHorizon: THREE.Color;
  skyGround: THREE.Color;
  fogColor: THREE.Color;
  fogDensity: number;
  hemiSky: THREE.Color;
  hemiGround: THREE.Color;
  hemiIntensity: number;
  nightFactor: number;
  windowGlow: number;
  exposure: number;
}

type StopInput = Omit<AtmosphereStop, 'sunColor' | 'skyZenith' | 'skyHorizon' | 'skyGround' | 'fogColor' | 'hemiSky' | 'hemiGround'> & {
  sunColor: string;
  skyZenith: string;
  skyHorizon: string;
  skyGround: string;
  fogColor: string;
  hemiSky: string;
  hemiGround: string;
};

function stop(input: StopInput): AtmosphereStop {
  return {
    hour: input.hour,
    sunColor: new THREE.Color(input.sunColor),
    sunIntensity: input.sunIntensity,
    skyZenith: new THREE.Color(input.skyZenith),
    skyHorizon: new THREE.Color(input.skyHorizon),
    skyGround: new THREE.Color(input.skyGround),
    fogColor: new THREE.Color(input.fogColor),
    fogDensity: input.fogDensity,
    hemiSky: new THREE.Color(input.hemiSky),
    hemiGround: new THREE.Color(input.hemiGround),
    hemiIntensity: input.hemiIntensity,
    nightFactor: input.nightFactor,
    windowGlow: input.windowGlow,
    exposure: input.exposure,
  };
}

/**
 * Art-directed NYC summer day, keyed by local clock hour.
 * Sunrise 06:00, solar noon 13:00, sunset 20:00.
 * 18.6 is the hero "blue hour after rain" look: low warm western sun,
 * coral horizon, navy zenith, and the city lights already on.
 */
const STOPS: AtmosphereStop[] = [
  stop({
    hour: 0.0, sunColor: '#8ea8ff', sunIntensity: 0.0,
    skyZenith: '#02050f', skyHorizon: '#0a1428', skyGround: '#04070e',
    fogColor: '#0a1326', fogDensity: 0.00028,
    hemiSky: '#31456e', hemiGround: '#2b1f1d', hemiIntensity: 0.58,
    nightFactor: 1.0, windowGlow: 1.0, exposure: 1.08,
  }),
  stop({
    hour: 4.4, sunColor: '#8ea8ff', sunIntensity: 0.0,
    skyZenith: '#040b1b', skyHorizon: '#111d37', skyGround: '#060a13',
    fogColor: '#0d1529', fogDensity: 0.00027,
    hemiSky: '#34476f', hemiGround: '#2c2222', hemiIntensity: 0.58,
    nightFactor: 0.98, windowGlow: 0.98, exposure: 1.08,
  }),
  stop({
    hour: 5.35, sunColor: '#ffb887', sunIntensity: 0.0,
    skyZenith: '#071127', skyHorizon: '#3f3055', skyGround: '#120f18',
    fogColor: '#1c1c38', fogDensity: 0.00026,
    hemiSky: '#43517f', hemiGround: '#302728', hemiIntensity: 0.62,
    nightFactor: 0.9, windowGlow: 0.9, exposure: 1.07,
  }),
  stop({
    hour: 6.15, sunColor: '#ffad63', sunIntensity: 1.7,
    skyZenith: '#1b3a6d', skyHorizon: '#ff9a62', skyGround: '#3a2621',
    fogColor: '#8f6b72', fogDensity: 0.00024,
    hemiSky: '#90a4d2', hemiGround: '#604a3c', hemiIntensity: 0.78,
    nightFactor: 0.3, windowGlow: 0.58, exposure: 1.0,
  }),
  stop({
    hour: 7.7, sunColor: '#ffe0b5', sunIntensity: 2.8,
    skyZenith: '#2f6db7', skyHorizon: '#f0c5a2', skyGround: '#5d5857',
    fogColor: '#b6b6c1', fogDensity: 0.0002,
    hemiSky: '#b4d2fa', hemiGround: '#7e7060', hemiIntensity: 1.0,
    nightFactor: 0.03, windowGlow: 0.2, exposure: 0.95,
  }),
  stop({
    hour: 10.0, sunColor: '#fff3df', sunIntensity: 3.4,
    skyZenith: '#1f64c4', skyHorizon: '#b4d4f4', skyGround: '#7e8b97',
    fogColor: '#b0cae4', fogDensity: 0.00017,
    hemiSky: '#bddcff', hemiGround: '#857c6a', hemiIntensity: 1.08,
    nightFactor: 0.0, windowGlow: 0.1, exposure: 0.92,
  }),
  stop({
    hour: 13.0, sunColor: '#fff8ec', sunIntensity: 3.6,
    skyZenith: '#1560c8', skyHorizon: '#a8d3ff', skyGround: '#8b9dac',
    fogColor: '#a9c8e8', fogDensity: 0.00015,
    hemiSky: '#c5e2ff', hemiGround: '#8f846d', hemiIntensity: 1.12,
    nightFactor: 0.0, windowGlow: 0.08, exposure: 0.9,
  }),
  stop({
    hour: 16.3, sunColor: '#ffe2b0', sunIntensity: 3.1,
    skyZenith: '#2869b9', skyHorizon: '#e7cba8', skyGround: '#7e7265',
    fogColor: '#c8b5a1', fogDensity: 0.00018,
    hemiSky: '#c0d2ee', hemiGround: '#8a7159', hemiIntensity: 1.0,
    nightFactor: 0.0, windowGlow: 0.16, exposure: 0.94,
  }),
  stop({
    hour: 17.5, sunColor: '#ffad5c', sunIntensity: 2.65,
    skyZenith: '#31548e', skyHorizon: '#ffad70', skyGround: '#4e3e3a',
    fogColor: '#b98d78', fogDensity: 0.00021,
    hemiSky: '#a9b8dd', hemiGround: '#7c5b45', hemiIntensity: 0.85,
    nightFactor: 0.15, windowGlow: 0.45, exposure: 0.98,
  }),
  stop({
    hour: 18.6, sunColor: '#ff9a55', sunIntensity: 2.05,
    skyZenith: '#0c1d46', skyHorizon: '#ff7a59', skyGround: '#241d2c',
    fogColor: '#3b4468', fogDensity: 0.00023,
    hemiSky: '#6d82bf', hemiGround: '#4a3a3c', hemiIntensity: 0.74,
    nightFactor: 0.58, windowGlow: 0.95, exposure: 1.04,
  }),
  stop({
    hour: 19.5, sunColor: '#ff7d55', sunIntensity: 0.9,
    skyZenith: '#07102e', skyHorizon: '#d9575b', skyGround: '#171222',
    fogColor: '#2b2e55', fogDensity: 0.00025,
    hemiSky: '#4e5d9b', hemiGround: '#352c3c', hemiIntensity: 0.64,
    nightFactor: 0.82, windowGlow: 1.0, exposure: 1.07,
  }),
  stop({
    hour: 20.25, sunColor: '#ff8a6a', sunIntensity: 0.0,
    skyZenith: '#030814', skyHorizon: '#16213e', skyGround: '#070b14',
    fogColor: '#131b31', fogDensity: 0.00027,
    hemiSky: '#3d4c7a', hemiGround: '#2e2529', hemiIntensity: 0.57,
    nightFactor: 0.96, windowGlow: 1.0, exposure: 1.08,
  }),
  stop({
    hour: 21.2, sunColor: '#8ea8ff', sunIntensity: 0.0,
    skyZenith: '#02050f', skyHorizon: '#0a1428', skyGround: '#04070e',
    fogColor: '#0a1326', fogDensity: 0.00028,
    hemiSky: '#31456e', hemiGround: '#2b1f1d', hemiIntensity: 0.58,
    nightFactor: 1.0, windowGlow: 1.0, exposure: 1.08,
  }),
  stop({
    hour: 24.0, sunColor: '#8ea8ff', sunIntensity: 0.0,
    skyZenith: '#02050f', skyHorizon: '#0a1428', skyGround: '#04070e',
    fogColor: '#0a1326', fogDensity: 0.00028,
    hemiSky: '#31456e', hemiGround: '#2b1f1d', hemiIntensity: 0.58,
    nightFactor: 1.0, windowGlow: 1.0, exposure: 1.08,
  }),
];

const SUNRISE_HOUR = 6;
const SUNSET_HOUR = 20;
const MAX_SOLAR_ALTITUDE = THREE.MathUtils.degToRad(72.7);

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

function smoothRange(edge0: number, edge1: number, value: number): number {
  const t = clamp01((value - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

/** Summer sun path for New York: east at sunrise, high south at noon, west at sunset. */
function solarDirection(hour: number): THREE.Vector3 {
  const dayFraction = (hour - SUNRISE_HOUR) / (SUNSET_HOUR - SUNRISE_HOUR);
  const angle = dayFraction * Math.PI;
  const sinAngle = Math.sin(angle);
  const cosAngle = Math.cos(angle);
  const y = sinAngle * Math.sin(MAX_SOLAR_ALTITUDE);
  const horizontal = Math.sqrt(Math.max(0, 1 - y * y));
  return new THREE.Vector3(cosAngle * horizontal, y, sinAngle * horizontal).normalize();
}

export function getAtmosphereState(hour: number): AtmosphereState {
  const wrapped = ((Number.isFinite(hour) ? hour : 18.6) % 24 + 24) % 24;
  const h = wrapped === 0 && hour >= 24 ? 24 : wrapped;

  let a = STOPS[0];
  let b = STOPS[STOPS.length - 1];
  for (let i = 0; i < STOPS.length - 1; i++) {
    if (h >= STOPS[i].hour && h <= STOPS[i + 1].hour) {
      a = STOPS[i];
      b = STOPS[i + 1];
      break;
    }
  }
  const span = Math.max(1e-6, b.hour - a.hour);
  const t = smoothRange(0, 1, clamp01((h - a.hour) / span));
  const lerp = THREE.MathUtils.lerp;

  const sunDir = solarDirection(wrapped);
  // Fade direct sunlight cleanly at the horizon so it never lights the city from below.
  const sunAbove = smoothRange(-0.035, 0.09, sunDir.y);
  const sunIntensity = lerp(a.sunIntensity, b.sunIntensity, t) * sunAbove;

  return {
    hour: wrapped,
    sunDir,
    sunColor: a.sunColor.clone().lerp(b.sunColor, t),
    sunIntensity,
    skyZenith: a.skyZenith.clone().lerp(b.skyZenith, t),
    skyHorizon: a.skyHorizon.clone().lerp(b.skyHorizon, t),
    skyGround: a.skyGround.clone().lerp(b.skyGround, t),
    fogColor: a.fogColor.clone().lerp(b.fogColor, t),
    fogDensity: lerp(a.fogDensity, b.fogDensity, t),
    hemiSky: a.hemiSky.clone().lerp(b.hemiSky, t),
    hemiGround: a.hemiGround.clone().lerp(b.hemiGround, t),
    hemiIntensity: lerp(a.hemiIntensity, b.hemiIntensity, t),
    nightFactor: clamp01(lerp(a.nightFactor, b.nightFactor, t)),
    windowGlow: clamp01(lerp(a.windowGlow, b.windowGlow, t)),
    exposure: lerp(a.exposure, b.exposure, t),
    cloudCover: 0.36,
    overcast: 0,
    wetness: 0.92,
    precip: 0,
    flash: 0,
  };
}

/**
 * Apply the weather front on top of the time-of-day atmosphere.
 * Cloud cover greys the sky and sun, fog thickens, rays weaken, windows light
 * earlier on dark days, and lightning briefly lifts exposure.
 */
export function applyWeather(base: AtmosphereState, weather: WeatherSnapshot): AtmosphereState {
  const out: AtmosphereState = {
    ...base,
    sunDir: base.sunDir,
    sunColor: base.sunColor.clone(),
    skyZenith: base.skyZenith.clone(),
    skyHorizon: base.skyHorizon.clone(),
    skyGround: base.skyGround.clone(),
    fogColor: base.fogColor.clone(),
    hemiSky: base.hemiSky.clone(),
    hemiGround: base.hemiGround.clone(),
    cloudCover: clamp01(weather.cloudCover),
    overcast: clamp01(weather.gray),
    wetness: clamp01(weather.wetness),
    precip: clamp01(weather.precip),
    flash: clamp01(weather.flash),
  };

  const gray = out.overcast;
  const dayness = clamp01(1 - base.nightFactor);
  const grayZenith = new THREE.Color('#060a12').lerp(new THREE.Color('#788592'), dayness);
  const grayHorizon = new THREE.Color('#131b29').lerp(new THREE.Color('#aeb9c4'), dayness);
  const grayFog = new THREE.Color('#101722').lerp(new THREE.Color('#a2adb8'), dayness);
  const grayHemi = new THREE.Color('#1c2635').lerp(new THREE.Color('#cdd6de'), dayness);

  out.skyZenith.lerp(grayZenith, gray * 0.94);
  out.skyHorizon.lerp(grayHorizon, gray * 0.9);
  out.skyGround.lerp(grayFog, gray * 0.82);
  out.fogColor.lerp(grayFog, gray * 0.9);
  out.sunColor.lerp(new THREE.Color('#e3e9ef'), gray * 0.85);
  out.hemiSky.lerp(grayHemi, gray * 0.78);
  out.hemiGround.lerp(grayFog, gray * 0.6);

  out.sunIntensity = base.sunIntensity * weather.sunFactor;
  out.hemiIntensity = Math.max(0.2, base.hemiIntensity * (1 - 0.32 * gray) * (1 - 0.16 * weather.darken));
  out.fogDensity = base.fogDensity * weather.fogMul;
  // Offices and shop windows come on earlier under heavy cloud.
  out.windowGlow = clamp01(base.windowGlow + dayness * gray * 0.34);
  out.exposure = base.exposure * (1 - 0.16 * weather.darken) * (1 + 0.7 * out.flash);
  return out;
}

const SKY_VERTEX = /* glsl */ `
varying vec3 vDirection;

void main() {
  // The mesh follows the camera, so local position is the world view direction.
  vDirection = normalize(position);
  vec4 clip = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0);
  gl_Position = clip.xyww;
}
`;

const SKY_FRAGMENT = /* glsl */ `
precision highp float;

varying vec3 vDirection;

uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform float uSunIntensity;
uniform vec3 uSkyZenith;
uniform vec3 uSkyHorizon;
uniform vec3 uSkyGround;
uniform vec3 uFogColor;
uniform float uNight;
uniform float uWindowGlow;
uniform float uTime;
uniform float uCloudCover;
uniform float uOvercast;
uniform float uFlash;

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float hash13(vec3 p3) {
  p3 = fract(p3 * 0.1031);
  p3 += dot(p3, p3.zyx + 31.32);
  return fract((p3.x + p3.y) * p3.z);
}

float valueNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash12(i);
  float b = hash12(i + vec2(1.0, 0.0));
  float c = hash12(i + vec2(0.0, 1.0));
  float d = hash12(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float sum = 0.0;
  float amp = 0.5;
  mat2 rot = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 5; i++) {
    sum += amp * valueNoise(p);
    p = rot * p + vec2(3.1, 7.7);
    amp *= 0.5;
  }
  return sum;
}

void main() {
  vec3 dir = normalize(vDirection);
  vec3 sunDir = normalize(uSunDir);
  float y = dir.y;

  // Smooth zenith to horizon to ground gradient.
  float upT = pow(clamp(y, 0.0, 1.0), 0.52);
  vec3 sky = mix(uSkyHorizon, uSkyZenith, upT);
  float downT = smoothstep(0.0, -0.22, y);
  sky = mix(sky, uSkyGround, downT);

  // Warm sunset / sunrise band hugging the horizon toward the sun.
  vec2 dirH = normalize(vec2(dir.x, dir.z) + vec2(0.0001));
  vec2 sunH = normalize(vec2(sunDir.x, sunDir.z) + vec2(0.0001));
  float az = max(dot(dirH, sunH), 0.0);
  float sunUp = smoothstep(-0.12, 0.06, sunDir.y);
  float horizonBand = exp(-abs(y) * 7.5);
  float warmth = pow(az, 4.0) * horizonBand * sunUp;
  vec3 sunsetTint = mix(uSunColor, vec3(1.0, 0.36, 0.24), 0.34);
  float clearBand = 1.0 - 0.8 * uOvercast;
  sky += sunsetTint * warmth * (0.35 + 0.45 * uSunIntensity / 2.5) * clearBand;
  // A wider, softer blush around the whole horizon at dusk.
  sky += sunsetTint * horizonBand * sunUp * 0.1 * (1.0 - smoothstep(0.0, 0.55, y)) * clearBand;

  // City glow: warm sodium + cool office light lifting the base of the sky.
  float cityGlowMask = exp(-abs(y) * 16.0);
  vec3 cityGlow = mix(vec3(1.0, 0.42, 0.24), vec3(0.32, 0.48, 1.0), 0.38);
  sky += cityGlow * cityGlowMask * (0.035 + 0.24 * uWindowGlow);

  // Sun disc and layered halo.
  float sunAmount = max(dot(dir, sunDir), 0.0);
  float disc = smoothstep(0.99970, 0.99990, sunAmount);
  float tightHalo = pow(sunAmount, 420.0) * 0.55;
  float wideHalo = pow(sunAmount, 36.0) * 0.16;
  sky += uSunColor * (disc * 9.0 + tightHalo + wideHalo) * sunUp * (1.0 - 0.93 * uOvercast);

  // Painterly FBM cloud deck, projected from the view direction.
  float cloudMask = 0.0;
  if (y > 0.002) {
    vec2 planeUv = dir.xz / (y + 0.16);
    vec2 flow = vec2(uTime * 0.0032, uTime * 0.0014);
    vec2 warp = vec2(fbm(planeUv * 0.55 + flow * 0.4), fbm(planeUv * 0.55 + vec2(8.3, 2.1) - flow * 0.3));
    float density = fbm(planeUv * 1.15 + warp * 0.85 + flow);
    density += (fbm(planeUv * 3.3 + flow * 2.2) - 0.5) * 0.09;
    float cover = mix(0.66, 0.2, clamp(uCloudCover, 0.0, 1.0));
    cloudMask = smoothstep(cover, cover + 0.26, density + uCloudCover * 0.06);
    cloudMask *= smoothstep(0.002, 0.075, y);
    cloudMask *= 1.0 - smoothstep(0.86, 1.0, y) * 0.55;

    float lit = smoothstep(0.46, 0.8, density) * 0.5 + pow(sunAmount, 3.0) * 0.62 + 0.12;
    lit *= smoothstep(-0.08, 0.25, sunDir.y) * 0.8 + 0.2;
    vec3 cloudShadow = mix(uSkyZenith * 0.82, vec3(0.15, 0.15, 0.28), 0.32);
    vec3 cloudLight = mix(mix(uSkyHorizon, vec3(0.95, 0.72, 0.64), 0.35), uSunColor, 0.4) * (0.5 + 0.45 * sunUp);
    // High cloud tops stay cool while the horizon-facing underside catches the sunset.
    vec3 cloudColor = mix(cloudShadow, cloudLight, clamp(lit, 0.0, 1.0) * mix(1.0, 0.28, smoothstep(0.14, 0.65, y)));
    cloudColor += vec3(0.05, 0.075, 0.14) * smoothstep(0.3, 0.85, y);
    cloudColor += sunsetTint * pow(az, 3.0) * (1.0 - smoothstep(0.06, 0.32, y)) * 0.5 * sunUp * (1.0 - 0.8 * uOvercast);
    // Thick overcast flattens the deck into a grey lid that drifts without gaps.
    vec3 overcastCloud = mix(uSkyZenith, uSkyHorizon, 0.5) * (0.84 + 0.2 * sunAmount);
    cloudColor = mix(cloudColor, overcastCloud, uOvercast * 0.84);
    cloudColor *= 1.0 - 0.24 * uOvercast;
    sky = mix(sky, cloudColor, cloudMask * mix(0.78, 0.97, uOvercast));
  }

  // Stars: tiny hashed points, fading behind cloud and city glow.
  float starFade = smoothstep(0.35, 0.95, uNight) * smoothstep(0.08, 0.38, y) * (1.0 - cloudMask);
  if (starFade > 0.002) {
    vec3 sp = dir * 230.0;
    vec3 cell = floor(sp);
    vec3 local = fract(sp) - 0.5;
    float rnd = hash13(cell);
    float exists = step(0.982, rnd);
    float point = smoothstep(0.32, 0.03, length(local));
    float twinkle = 0.65 + 0.35 * sin(uTime * (1.4 + rnd * 2.5) + rnd * 61.0);
    float brightness = (0.35 + 1.3 * hash13(cell + 7.1)) * twinkle;
    sky += vec3(0.75, 0.85, 1.0) * exists * point * brightness * starFade;
  }

  // A soft moon opposite the sun at night.
  vec3 moonDir = normalize(vec3(-sunDir.x, abs(sunDir.y) * 0.75 + 0.25, -sunDir.z));
  float moonAmount = max(dot(dir, moonDir), 0.0);
  float moonDisc = smoothstep(0.99952, 0.99982, moonAmount);
  float moonFade = smoothstep(0.45, 1.0, uNight) * (1.0 - cloudMask * 0.75);
  sky += vec3(0.74, 0.84, 1.0) * moonDisc * 2.4 * moonFade;
  sky += vec3(0.24, 0.34, 0.62) * pow(moonAmount, 70.0) * 0.2 * moonFade;

  // Subtle haze lift near the horizon and ordered noise dither against banding.
  sky = mix(sky, uFogColor, exp(-abs(y) * 26.0) * 0.12 * (0.4 + uWindowGlow));
  // Lightning lights the cloud base for a fraction of a second.
  sky += vec3(0.6, 0.7, 0.92) * uFlash * uFlash * (0.3 + 0.6 * smoothstep(-0.05, 0.4, y));
  float dither = hash12(gl_FragCoord.xy + fract(uTime) * 17.0) - 0.5;
  sky += dither / 255.0;

  gl_FragColor = vec4(max(sky, vec3(0.0)), 1.0);
}
`;

interface SkyUniforms {
  [key: string]: THREE.IUniform<unknown>;
  uSunDir: THREE.IUniform<THREE.Vector3>;
  uSunColor: THREE.IUniform<THREE.Color>;
  uSunIntensity: THREE.IUniform<number>;
  uSkyZenith: THREE.IUniform<THREE.Color>;
  uSkyHorizon: THREE.IUniform<THREE.Color>;
  uSkyGround: THREE.IUniform<THREE.Color>;
  uFogColor: THREE.IUniform<THREE.Color>;
  uNight: THREE.IUniform<number>;
  uWindowGlow: THREE.IUniform<number>;
  uTime: THREE.IUniform<number>;
  uCloudCover: THREE.IUniform<number>;
  uOvercast: THREE.IUniform<number>;
  uFlash: THREE.IUniform<number>;
}

export function createSkyDome(): SkyDome {
  const geometry = new THREE.SphereGeometry(10, 48, 28);
  const uniforms: SkyUniforms = {
    uSunDir: { value: new THREE.Vector3(0, 1, 0) },
    uSunColor: { value: new THREE.Color('#ffffff') },
    uSunIntensity: { value: 1 },
    uSkyZenith: { value: new THREE.Color('#1560c8') },
    uSkyHorizon: { value: new THREE.Color('#a8d3ff') },
    uSkyGround: { value: new THREE.Color('#8b9dac') },
    uFogColor: { value: new THREE.Color('#a9c8e8') },
    uNight: { value: 0 },
    uWindowGlow: { value: 0.1 },
    uTime: { value: 0 },
    uCloudCover: { value: 0.36 },
    uOvercast: { value: 0 },
    uFlash: { value: 0 },
  };

  const material = new THREE.ShaderMaterial({
    name: 'NewYorkSkyDome',
    uniforms,
    vertexShader: SKY_VERTEX,
    fragmentShader: SKY_FRAGMENT,
    side: THREE.BackSide,
    depthWrite: false,
    depthTest: false,
    fog: false,
    toneMapped: false,
  });

  const mesh = new THREE.Mesh(geometry, material);
  mesh.name = 'SkyDome';
  mesh.frustumCulled = false;
  mesh.renderOrder = -1000;
  mesh.matrixAutoUpdate = true;

  // Follow whichever camera is rendering (main, planar mirror, or interior).
  mesh.onBeforeRender = (_renderer, _scene, camera) => {
    mesh.position.copy(camera.position);
    mesh.updateMatrixWorld();
  };

  return {
    mesh,
    update(state: AtmosphereState, elapsed: number): void {
      uniforms.uSunDir.value.copy(state.sunDir).normalize();
      uniforms.uSunColor.value.copy(state.sunColor);
      uniforms.uSunIntensity.value = state.sunIntensity;
      uniforms.uSkyZenith.value.copy(state.skyZenith);
      uniforms.uSkyHorizon.value.copy(state.skyHorizon);
      uniforms.uSkyGround.value.copy(state.skyGround);
      uniforms.uFogColor.value.copy(state.fogColor);
      uniforms.uNight.value = state.nightFactor;
      uniforms.uWindowGlow.value = state.windowGlow;
      uniforms.uTime.value = elapsed;
      uniforms.uCloudCover.value = state.cloudCover;
      uniforms.uOvercast.value = state.overcast;
      uniforms.uFlash.value = state.flash;
    },
    dispose(): void {
      geometry.dispose();
      material.dispose();
    },
  };
}
