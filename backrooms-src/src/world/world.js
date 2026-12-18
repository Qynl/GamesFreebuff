import * as THREE from 'three';
import {
  CELL, CHUNK, CHUNK_CELLS, WALL_H, WALL_T, DIR_VEC,
  edgeFor, adjacentCells, cellKey,
} from '../levels/level0.js';
import { buildChunkGroup } from './chunkBuilder.js';
import { buildChunkGroup1 } from './chunkBuilder1.js';
import { buildChunkGroup2 } from './chunkBuilder2.js';
import { clamp, damp, lerp, flickerValue, hash2, smoothstep, TAU } from '../core/utils.js';

const PANEL_VERT = /* glsl */ `
  attribute float aSeed;
  attribute float aMode;
  attribute float aRot;
  varying vec2 vUv;
  varying float vSeed;
  varying float vMode;
  varying float vRot;
  void main() {
    vUv = uv;
    vSeed = aSeed;
    vMode = aMode;
    vRot = aRot;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const PANEL_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uBuzz;
  uniform sampler2D uMap;
  varying vec2 vUv;
  varying float vSeed;
  varying float vMode;
  varying float vRot;

  float hash(float n) { return fract(sin(n) * 43758.5453123); }
  float flick(float seed, float t) {
    float x = t * 6.7 + seed * 23.0;
    float a = hash(floor(x) + seed * 91.7 + 3.0);
    float b = hash(floor(x * 0.33) + seed * 17.3 + 9.0);
    if (b < 0.22) return a > 0.84 ? 0.98 : 0.06;
    return 0.95 + 0.05 * sin(t * 27.0 + seed * 31.0);
  }

  void main() {
    // p.x runs along the long axis of the troffer, p.y along its width.
    vec2 p = vRot < 0.5 ? vUv : vec2(vUv.y, 1.0 - vUv.x);
    float prism = texture2D(uMap, p).r;
    // Two soft tube bands behind the prismatic diffuser.
    float tubes = exp(-pow((p.y - 0.31) / 0.15, 2.0)) + exp(-pow((p.y - 0.69) / 0.15, 2.0));
    float soft = 0.52 + 0.34 * tubes + 0.14 * sin(p.x * 3.14159);
    float edge = smoothstep(0.0, 0.05, p.x) * smoothstep(1.0, 0.95, p.x) * smoothstep(0.0, 0.1, p.y) * smoothstep(1.0, 0.9, p.y);
    vec3 col = vec3(0.0);
    if (vMode < 0.5) {
      // Dead diffuser: dull louvered cells, no glow.
      col = vec3(0.2, 0.195, 0.175) * (0.56 + 0.52 * prism) * (0.85 + 0.15 * edge);
    } else if (vMode < 1.5) {
      float b = 0.98 + 0.02 * sin(uTime * 3.1 + vSeed * 18.0);
      col = vec3(1.0, 0.965, 0.875) * (0.6 + 0.26 * prism + soft * 0.55) * edge * b * 1.9;
    } else if (vMode < 2.5) {
      float b = max(flick(vSeed, uTime), 0.03);
      col = vec3(1.0, 0.965, 0.875) * (0.6 + 0.26 * prism + soft * 0.55) * edge * b * 1.9;
    } else if (vMode < 3.5) {
      float b = 0.93 + 0.07 * sin(uTime * 5.0 + vSeed * 10.0);
      col = vec3(1.0, 0.14, 0.06) * (0.6 + 0.26 * prism + soft * 0.55) * edge * b * 1.5;
    } else {
      float b = 0.93 + 0.07 * sin(uTime * 31.0 + vSeed * 40.0);
      col = vec3(1.0, 0.55, 0.19) * (0.6 + 0.26 * prism + soft * 0.55) * edge * b * 1.4;
    }
    if (vMode > 0.5 && vMode < 1.5) col *= 1.0 - 0.14 * uBuzz;
    gl_FragColor = vec4(col, 1.0);
  }
`;

// Level 1 linear fluorescent strip: two exposed tubes in a steel housing.
// Modes: 0 dead, 1 corridor / room strip (emergency dim in blackout),
// 2 hall strip (goes dark in blackout), 3 failing hall strip.
const L1_PANEL_VERT = /* glsl */ `
  attribute float aSeed;
  attribute float aMode;
  attribute float aRot;
  varying vec2 vUv;
  varying float vSeed;
  varying float vMode;
  varying float vRot;
  void main() {
    vUv = uv;
    vSeed = aSeed;
    vMode = aMode;
    vRot = aRot;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const L1_PANEL_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uBlackout;
  varying vec2 vUv;
  varying float vSeed;
  varying float vMode;
  varying float vRot;

  float hash(float n) { return fract(sin(n) * 43758.5453123); }
  float stutter(float seed, float t) {
    float x = t * 7.3 + seed * 23.0;
    float a = hash(floor(x) + seed * 91.7 + 3.0);
    float b = hash(floor(x * 0.31) + seed * 17.3 + 9.0);
    if (b < 0.3) return a > 0.82 ? 0.97 : 0.1;
    return 0.93 + 0.07 * sin(t * 29.0 + seed * 17.0);
  }

  void main() {
    vec2 p = vRot < 0.5 ? vUv : vec2(vUv.y, 1.0 - vUv.x);
    float t1 = exp(-pow((p.y - 0.3) / 0.15, 2.0));
    float t2 = exp(-pow((p.y - 0.7) / 0.15, 2.0));
    float tubes = clamp(t1 + t2, 0.0, 1.0);
    float ends = smoothstep(0.0, 0.04, p.x) * smoothstep(1.0, 0.96, p.x);
    float mask = smoothstep(0.04, 0.34, tubes) * ends;
    vec3 col = vec3(0.035, 0.04, 0.042) + vec3(0.05, 0.056, 0.058) * (1.0 - mask) * ends;
    float b = 0.0;
    vec3 tint = vec3(0.84, 0.93, 0.89);
    if (vMode < 0.5) {
      col += vec3(0.03, 0.04, 0.038) * tubes * ends;
      gl_FragColor = vec4(col, 1.0);
      return;
    } else if (vMode < 1.5) {
      float em = 0.3 + 0.05 * sin(uTime * 9.0 + vSeed * 13.0) * step(0.88, hash(floor(uTime * 8.0) + vSeed * 7.0));
      b = mix(1.0, em, uBlackout) * (0.94 + 0.06 * sin(uTime * 2.7 + vSeed * 20.0));
      tint = mix(vec3(0.8, 0.9, 0.86), vec3(0.45, 0.76, 0.58), uBlackout);
    } else if (vMode < 2.5) {
      b = (1.0 - uBlackout) * (0.95 + 0.05 * sin(uTime * 2.3 + vSeed * 15.0));
    } else {
      b = (1.0 - uBlackout) * stutter(vSeed, uTime);
    }
    col += tint * mask * b * 2.35 + tint * tubes * ends * b * 0.2;
    gl_FragColor = vec4(col, 1.0);
  }
`;

const BREACH_VERT = /* glsl */ `
  varying vec2 vUv;
  varying float vDist;
  void main() {
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vDist = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;

// Torn edge of the exit wall: the Lobby's own wallpaper, ripped open around an
// irregular vertical tear. The paper is cut away in the middle so the black void
// plane behind shows through; the rim draws exposed plaster core and pale torn
// paper fibres, with the edge stuttering under the failing light.
const BREACH_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uSurge;
  uniform sampler2D uWall;
  uniform vec2 uUvOff;
  uniform float uLight;
  uniform vec3 uFogColor;
  uniform float uFogNear;
  uniform float uFogFar;
  varying vec2 vUv;
  varying float vDist;
  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }
  float noise2(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
               mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float fbm2(vec2 p) {
    return noise2(p) * 0.62 + noise2(p * 2.13 + 4.7) * 0.38;
  }
  void main() {
    vec2 uv = vUv;
    float t = uTime;
    // Elliptical hole coordinates in metres (the wall patch is 2.6 m x 3.0 m).
    vec2 p = (uv - vec2(0.5, 0.423)) * vec2(2.6, 3.0);
    vec2 e = p / vec2(1.02, 1.24);
    float r = length(e);
    // Vertical rip bias: features are narrow sideways and long top to bottom.
    float nA = fbm2(e * vec2(2.4, 1.7) + 4.1);
    float nB = noise2(e * vec2(8.5, 2.0) + 13.0);
    float nC = noise2(e * vec2(21.0, 4.5) + 3.0);
    // Slow breathing plus a fast failing-lamp stutter on the tear line.
    float stutter = step(0.72, hash21(vec2(floor(t * 11.0), 5.0))) * (0.5 + 0.5 * sin(t * 53.0));
    float edgeR = 0.63 + 0.36 * (nA - 0.5) + 0.26 * (nB - 0.5) + 0.09 * (nC - 0.5)
      + 0.012 * sin(t * 1.9 + e.y * 3.0) + 0.02 * stutter + 0.30 * uSurge;
    edgeR = max(edgeR, 0.34);
    float d = r - edgeR;

    // Inside the tear: discard so the dark void plane behind is visible.
    float hole = 1.0 - smoothstep(-0.058, -0.034, d);
    if (hole > 0.62) discard;

    // Wallpaper keeps its real texture, mapped at the room's wallpaper scale.
    vec2 wuv = uv * vec2(2.6, 3.0) / 2.0 + uUvOff;
    vec3 paper = texture2D(uWall, wuv).rgb;
    // Failing fluorescent light.
    float flick = 0.9 + 0.1 * sin(t * 6.1) + 0.16 * (hash21(vec2(floor(t * 13.0), 7.0)) - 0.5) * (0.45 + 0.55 * uSurge);
    float light = uLight * flick;
    vec3 col = paper * light * 0.92;

    // Curl shadow just outside the tear, then pale paper fibre on the torn lip.
    float curl = smoothstep(0.14, 0.0, d) * (1.0 - smoothstep(-0.01, 0.02, d));
    col *= 1.0 - 0.34 * curl;
    float fibre = smoothstep(-0.036, -0.004, d) * (1.0 - smoothstep(0.012, 0.05, d));
    float fibreN = noise2(e * 34.0 + vec2(0.0, 5.0));
    col = mix(col, vec3(0.86, 0.83, 0.69) * light, fibre * (0.55 + 0.4 * fibreN));
    // Exposed plaster core band between the paper lip and the void.
    float plaster = smoothstep(-0.06, -0.04, d) * (1.0 - smoothstep(-0.022, -0.004, d));
    float plasterN = noise2(e * 26.0 + 9.0);
    vec3 core = vec3(0.5, 0.43, 0.31) * (0.72 + 0.34 * plasterN) * light;
    col = mix(col, core, plaster * 0.95);
    // Faint cold glow spilling out of the void onto the torn lip.
    col += vec3(0.2, 0.25, 0.34) * smoothstep(0.1, -0.02, d) * (0.14 + 0.6 * uSurge + 0.08 * stutter) * (1.0 - plaster);

    // Blend into the intact wall around the patch border.
    float border = max(abs(uv.x - 0.5) * 2.6, abs(uv.y - 0.5) * 3.0);
    float alpha = 1.0 - smoothstep(1.18, 1.42, border);
    alpha *= 1.0 - hole;
    if (alpha < 0.01) discard;
    col = mix(col, uFogColor, smoothstep(uFogNear, uFogFar, vDist));
    gl_FragColor = vec4(col, alpha);
  }
`;

// The other side of the breach: a deep, cold, mostly lightless space behind the
// wall paper. Not static noise — slow drifting ash, a far-off glow and a few
// pinpricks that hang in the dark.
const BREACH_VOID_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uSurge;
  varying vec2 vUv;
  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }
  float noise2(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
               mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float fbm3(vec2 p) {
    float s = 0.0, a = 0.55;
    for (int i = 0; i < 3; i++) { s += noise2(p) * a; p = p * 2.07 + 5.1; a *= 0.5; }
    return s;
  }
  void main() {
    vec2 uv = vUv;
    float t = uTime;
    vec2 q = (uv - vec2(0.5, 0.46)) * vec2(1.0, 1.32);
    // Ash and damp air drifting upward through a very large dark room.
    float smoke = fbm3(vec2(uv.x * 2.6, uv.y * 3.4 - t * 0.045) + vec2(t * 0.013, 0.0));
    vec3 col = vec3(0.0035, 0.0042, 0.0065) + vec3(0.014, 0.017, 0.023) * smoke;
    // Far-off cold glow, like a single strip light lost in the distance.
    vec2 g = (q - vec2(-0.04, 0.19)) * vec2(4.4, 6.2);
    float glow = exp(-dot(g, g));
    float breathe = 0.62 + 0.38 * sin(t * 0.73 + sin(t * 0.21) * 1.4);
    col += vec3(0.07, 0.09, 0.13) * glow * (breathe + 2.6 * uSurge);
    col += vec3(0.05, 0.075, 0.11) * uSurge * (0.35 + 0.65 * smoothstep(1.2, 0.1, length(q)));
    // Rare motes hanging far inside.
    vec2 grid = floor(uv * vec2(150.0, 190.0));
    float seed = hash21(grid);
    float life = fract(t * 0.045 + seed * 7.3);
    float speck = step(0.994, seed) * smoothstep(0.0, 0.1, life) * smoothstep(0.9, 0.4, life);
    col += vec3(0.3, 0.34, 0.42) * speck * (0.5 + 2.0 * uSurge);
    // The centre of the hole is the deepest black; the rim stays a touch lighter.
    float rim = smoothstep(0.25, 1.0, length(q));
    col *= 0.42 + 0.58 * rim;
    gl_FragColor = vec4(col, 1.0);
  }
`;

const NORMAL_ATMOS = {
  fog: [0.33, 0.315, 0.2], fogNear: 13, fogFar: 52,
  ambientColor: 0xfff3d4, ambient: 0.54, hemi: 0.27, dust: 0.16, exposure: 1.0,
};

const ZONE_ATMOS = {
  normal: NORMAL_ATMOS,
  spawn: NORMAL_ATMOS,
  lobby: NORMAL_ATMOS,
  arch: {
    fog: [0.39, 0.38, 0.28], fogNear: 11, fogFar: 50,
    ambientColor: 0xfff5dc, ambient: 0.66, hemi: 0.36, dust: 0.2, exposure: 1.0,
  },
  blackout: {
    fog: [0.018, 0.016, 0.011], fogNear: 2.6, fogFar: 17,
    ambientColor: 0x9cb0d0, ambient: 0.2, hemi: 0.045, dust: 0.045, exposure: 1.04,
  },
  red: {
    fog: [0.17, 0.038, 0.03], fogNear: 5, fogFar: 26,
    ambientColor: 0xff9c83, ambient: 0.46, hemi: 0.22, dust: 0.16, exposure: 1.0,
  },
  manila: {
    fog: [0.3, 0.2, 0.085], fogNear: 5, fogFar: 23,
    ambientColor: 0xffcb93, ambient: 0.6, hemi: 0.32, dust: 0.18, exposure: 1.0,
  },
  exit: {
    fog: [0.31, 0.295, 0.195], fogNear: 10, fogFar: 42,
    ambientColor: 0xfff0cc, ambient: 0.5, hemi: 0.26, dust: 0.2, exposure: 1.0,
  },
  wet: {
    fog: [0.2, 0.245, 0.19], fogNear: 5, fogFar: 24,
    ambientColor: 0xbcd8c2, ambient: 0.4, hemi: 0.22, dust: 0.22, exposure: 0.98,
  },
  storage: {
    fog: [0.2, 0.185, 0.14], fogNear: 4, fogFar: 24,
    ambientColor: 0xffedd0, ambient: 0.26, hemi: 0.12, dust: 0.2, exposure: 1.0,
  },
  dark: {
    fog: [0.014, 0.016, 0.02], fogNear: 1.8, fogFar: 12,
    ambientColor: 0x9cb0d0, ambient: 0.11, hemi: 0.025, dust: 0.04, exposure: 1.04,
  },
};

// Level 1 atmosphere: cold damp concrete under cool strip lights. `dark` is
// mixed in while the Flickering event has cut the natural lights.
const L1_HALL_ATMOS = {
  fog: [0.1, 0.118, 0.12], fogNear: 6, fogFar: 50,
  ambientColor: 0xdfeaf2, ambient: 0.44, hemi: 0.34, dust: 0.26, exposure: 1.0,
};

const L1_ATMOS = {
  hall: L1_HALL_ATMOS,
  corridor: {
    fog: [0.055, 0.07, 0.068], fogNear: 3.5, fogFar: 26,
    ambientColor: 0xcfe0e2, ambient: 0.3, hemi: 0.16, dust: 0.2, exposure: 1.02,
  },
  office: {
    fog: [0.09, 0.08, 0.06], fogNear: 3, fogFar: 20,
    ambientColor: 0xffd7a8, ambient: 0.3, hemi: 0.14, dust: 0.16, exposure: 1.0,
  },
  rubber: {
    fog: [0.045, 0.06, 0.052], fogNear: 3, fogFar: 20,
    ambientColor: 0xbcd6c4, ambient: 0.26, hemi: 0.13, dust: 0.16, exposure: 1.0,
  },
  brick: {
    fog: [0.085, 0.065, 0.05], fogNear: 3, fogFar: 20,
    ambientColor: 0xe0cdb8, ambient: 0.3, hemi: 0.15, dust: 0.18, exposure: 1.0,
  },
  infirmary: {
    fog: [0.085, 0.1, 0.1], fogNear: 3, fogFar: 22,
    ambientColor: 0xe2edf0, ambient: 0.34, hemi: 0.18, dust: 0.2, exposure: 1.0,
  },
  art: {
    fog: [0.085, 0.088, 0.09], fogNear: 3, fogFar: 22,
    ambientColor: 0xdfe5ea, ambient: 0.32, hemi: 0.17, dust: 0.18, exposure: 1.0,
  },
  base: {
    fog: [0.12, 0.095, 0.065], fogNear: 4, fogFar: 26,
    ambientColor: 0xffd9a8, ambient: 0.36, hemi: 0.2, dust: 0.16, exposure: 1.0,
  },
  exit2: {
    fog: [0.045, 0.08, 0.085], fogNear: 3, fogFar: 22,
    ambientColor: 0xbfe4e8, ambient: 0.32, hemi: 0.18, dust: 0.24, exposure: 1.0,
  },
  dark: {
    fog: [0.006, 0.008, 0.012], fogNear: 1.2, fogFar: 11,
    ambientColor: 0x8fa6c4, ambient: 0.055, hemi: 0.012, dust: 0.04, exposure: 1.06,
  },
};

// ---- Level 2 shaders and atmosphere ---------------------------------------

const L2_PANEL_VERT = /* glsl */ `
  attribute float aSeed;
  attribute float aMode;
  attribute float aRot;
  attribute float aHang;
  varying vec2 vUv;
  varying float vSeed;
  varying float vMode;
  varying float vRot;
  varying float vHang;
  void main() {
    vUv = uv;
    vSeed = aSeed;
    vMode = aMode;
    vRot = aRot;
    vHang = aHang;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// Level 2 fixture modes: 0 dead, 1 cold white, 2 failing cold white,
// 3 warm orange, 4 cool blue-white (vent passages), 5 violet emergency
// (brownouts), 6 red exit lamp. Hanging fixtures draw a round bulb halo.
const L2_PANEL_FRAG = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;
  varying float vSeed;
  varying float vMode;
  varying float vRot;
  varying float vHang;
  float hash(float n) { return fract(sin(n) * 43758.5453123); }
  float stutter(float seed, float t) {
    float x = t * 7.1 + seed * 29.0;
    float a = hash(floor(x) + seed * 91.7 + 3.0);
    float b = hash(floor(x * 0.37) + seed * 17.3 + 9.0);
    if (b < 0.34) return a > 0.8 ? 0.98 : 0.05;
    return 0.9 + 0.1 * sin(t * 31.0 + seed * 13.0);
  }
  void main() {
    float dead = 0.0;
    vec3 col = vec3(0.0);
    float b = 1.0;
    vec3 tint = vec3(0.84, 0.95, 0.93);
    if (vMode < 0.5) { dead = 1.0; }
    else if (vMode < 1.5) {
      tint = vec3(0.84, 0.95, 0.93);
      b = 0.94 + 0.04 * sin(uTime * 2.4 + vSeed * 14.0) + 0.02 * sin(uTime * 41.0 + vSeed * 30.0);
    } else if (vMode < 2.5) {
      tint = vec3(0.82, 0.94, 0.92);
      b = max(0.04, stutter(vSeed, uTime));
    } else if (vMode < 3.5) {
      tint = vec3(1.0, 0.62, 0.26);
      b = 0.92 + 0.08 * sin(uTime * 5.4 + vSeed * 11.0);
    } else if (vMode < 4.5) {
      tint = vec3(0.62, 0.82, 1.0);
      b = 0.9 + 0.08 * sin(uTime * 1.9 + vSeed * 8.0);
    } else if (vMode < 5.5) {
      tint = vec3(0.62, 0.4, 1.0);
      b = 0.62 + 0.3 * (0.5 + 0.5 * sin(uTime * 2.2 + vSeed * 21.0));
    } else {
      tint = vec3(1.0, 0.36, 0.16);
      b = 0.86 + 0.1 * sin(uTime * 3.4 + vSeed * 9.0);
    }
    if (vHang > 0.5) {
      float r = length((vUv - vec2(0.5)) * vec2(2.4, 1.0));
      float core = exp(-r * r * 5.5);
      float halo = exp(-r * r * 1.6) * 0.35;
      if (dead > 0.5) col = vec3(0.08, 0.075, 0.065) * (0.5 + core);
      else col = tint * (core * 2.4 + halo) * b + vec3(0.08, 0.06, 0.04);
      gl_FragColor = vec4(col, 1.0);
      return;
    }
    vec2 p = vRot < 0.5 ? vUv : vec2(vUv.y, 1.0 - vUv.x);
    float a1 = (p.y - 0.3) / 0.16;
    float a2 = (p.y - 0.7) / 0.16;
    float tubes = clamp(exp(-a1 * a1) + exp(-a2 * a2), 0.0, 1.0);
    float ends = smoothstep(0.0, 0.07, p.x) * smoothstep(1.0, 0.93, p.x);
    float grime = 0.82 + 0.18 * sin(p.x * 11.0 + vSeed * 20.0) * sin(p.y * 7.0 + vSeed * 13.0);
    if (dead > 0.5) {
      col = vec3(0.13, 0.12, 0.1) * (0.5 + 0.5 * tubes) * ends * grime + vec3(0.03, 0.03, 0.028);
    } else {
      col = vec3(0.05, 0.045, 0.035) + tint * (tubes * 2.3 + 0.12) * ends * grime * b;
      col += tint * 0.25 * b * smoothstep(0.0, 0.25, tubes) * ends;
    }
    gl_FragColor = vec4(col, 1.0);
  }
`;

const STEAM_VERT = /* glsl */ `
  attribute float aSeed;
  attribute float aPeriod;
  attribute float aPhase;
  attribute float aOn;
  attribute float aTone;
  attribute float aAmp;
  uniform float uTime;
  varying vec2 vUv;
  varying float vSeed;
  varying float vTone;
  varying float vAmp;
  varying float vHarm;
  varying float vBurst;
  varying float vDist;
  void main() {
    vUv = uv;
    vSeed = aSeed;
    vTone = aTone;
    vAmp = aAmp;
    vHarm = step(0.01, aOn);
    float burst = 0.0;
    if (aOn > 0.01) {
      float ph = mod(uTime + aPhase, aPeriod);
      // The burst starts at phase 0 and runs for onTime, then dies out.
      float env = smoothstep(0.0, 0.2, ph) * (1.0 - smoothstep(aOn, aOn + 0.4, ph));
      // Warning hiss in the 0.85 s before the next burst.
      float warnStart = aPeriod - 0.85;
      float warn = smoothstep(warnStart, aPeriod, ph);
      burst = env + warn * 0.2;
    }
    vBurst = burst;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vDist = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;

const STEAM_FRAG = /* glsl */ `
  uniform float uTime;
  uniform vec3 uFogColor;
  uniform float uFogNear;
  uniform float uFogFar;
  varying vec2 vUv;
  varying float vSeed;
  varying float vTone;
  varying float vAmp;
  varying float vHarm;
  varying float vBurst;
  varying float vDist;
  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }
  float noise2(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
               mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float fbm2(vec2 p) {
    return noise2(p) * 0.58 + noise2(p * 2.1 + 4.7) * 0.28 + noise2(p * 4.3 + 9.1) * 0.14;
  }
  void main() {
    if (vHarm > 0.5 && vBurst < 0.012) discard;
    float t = uTime;
    vec2 q = vec2(vUv.x * 1.6 - t * 0.42, vUv.y * 1.25 - t * 0.16) + vec2(vSeed * 3.7, vSeed * 1.9);
    float n = fbm2(q * 1.4);
    float n2 = fbm2(q * 2.9 + vec2(3.1, -t * 0.2));
    float body = smoothstep(0.34, 0.72, n * 0.72 + n2 * 0.28);
    float edgeU = smoothstep(0.0, 0.12, vUv.x) * smoothstep(1.0, 0.78, vUv.x);
    float edgeV = smoothstep(0.0, 0.1, vUv.y) * smoothstep(1.0, 0.86, vUv.y);
    float along = pow(1.0 - vUv.x * 0.55, 1.4);
    float baseA;
    vec3 col;
    if (vHarm > 0.5) {
      baseA = body * edgeU * edgeV * along * min(1.0, vBurst * 1.2);
      col = mix(vec3(0.86, 0.9, 0.93), vec3(1.0, 0.62, 0.3), vTone * 0.5 * (1.0 - vUv.x * 0.5));
    } else {
      float a = body * edgeU * edgeV;
      baseA = a * 0.34 * vAmp * (0.8 + 0.2 * sin(t * 0.9 + vSeed * 30.0));
      col = mix(vec3(0.8, 0.87, 0.92), vec3(0.96, 0.82, 0.66), vTone * 0.5);
    }
    if (baseA < 0.008) discard;
    col = mix(col, uFogColor, smoothstep(uFogNear, uFogFar, vDist) * 0.9);
    gl_FragColor = vec4(col, clamp(baseA, 0.0, 0.86));
  }
`;

// Level 2 atmosphere per zone. Tunnels are dim and close; hot zones burn
// orange, vent passages are cold blue, brownouts drop to violet dark and the
// camp and the fire exit glow amber-red.
const L2_TUNNEL_ATMOS = {
  fog: [0.05, 0.058, 0.054], fogNear: 4, fogFar: 34,
  ambientColor: 0xcfd8d2, ambient: 0.38, hemi: 0.24, dust: 0.2, exposure: 1.02,
};

const L2_ATMOS = {
  arrival: {
    fog: [0.065, 0.068, 0.056], fogNear: 4.5, fogFar: 32,
    ambientColor: 0xe4dcc6, ambient: 0.42, hemi: 0.28, dust: 0.24, exposure: 1.02,
  },
  tunnel: L2_TUNNEL_ATMOS,
  junction: {
    fog: [0.06, 0.066, 0.06], fogNear: 4, fogFar: 32,
    ambientColor: 0xd8dcd2, ambient: 0.4, hemi: 0.26, dust: 0.22, exposure: 1.02,
  },
  brick: {
    fog: [0.075, 0.056, 0.038], fogNear: 3.6, fogFar: 28,
    ambientColor: 0xe8c9a0, ambient: 0.36, hemi: 0.22, dust: 0.26, exposure: 1.02,
  },
  hot: {
    fog: [0.16, 0.068, 0.028], fogNear: 2.8, fogFar: 21,
    ambientColor: 0xffa868, ambient: 0.44, hemi: 0.3, dust: 0.24, exposure: 1.04,
  },
  pump: {
    fog: [0.145, 0.075, 0.036], fogNear: 3, fogFar: 21,
    ambientColor: 0xffb070, ambient: 0.46, hemi: 0.3, dust: 0.26, exposure: 1.04,
  },
  cool: {
    fog: [0.028, 0.068, 0.095], fogNear: 4, fogFar: 36,
    ambientColor: 0x9fc8ee, ambient: 0.44, hemi: 0.32, dust: 0.26, exposure: 1.02,
  },
  brownout: {
    fog: [0.022, 0.018, 0.052], fogNear: 2.6, fogFar: 20,
    ambientColor: 0x8f74dc, ambient: 0.32, hemi: 0.18, dust: 0.12, exposure: 1.06,
  },
  storage: {
    fog: [0.052, 0.046, 0.032], fogNear: 4, fogFar: 30,
    ambientColor: 0xe6d2b0, ambient: 0.42, hemi: 0.26, dust: 0.22, exposure: 1.02,
  },
  control: {
    fog: [0.024, 0.044, 0.05], fogNear: 3.5, fogFar: 26,
    ambientColor: 0x9fd0d8, ambient: 0.42, hemi: 0.27, dust: 0.14, exposure: 1.02,
  },
  camp: {
    fog: [0.09, 0.058, 0.03], fogNear: 4, fogFar: 28,
    ambientColor: 0xffc888, ambient: 0.52, hemi: 0.34, dust: 0.3, exposure: 1.02,
  },
  tram: {
    fog: [0.058, 0.042, 0.03], fogNear: 4, fogFar: 40,
    ambientColor: 0xf0c090, ambient: 0.4, hemi: 0.25, dust: 0.26, exposure: 1.02,
  },
  exit3: {
    fog: [0.13, 0.034, 0.02], fogNear: 3.2, fogFar: 26,
    ambientColor: 0xff7a48, ambient: 0.48, hemi: 0.28, dust: 0.16, exposure: 1.04,
  },
};

const LIGHT_POOL_SIZE = 6;

export class World {
  constructor(scene, layout, textures, opts = {}) {
    this.scene = scene;
    this.layout = layout;
    this.textures = textures;
    this.seed = layout.seed;
    this.cell = CELL;
    this.chunkSize = CHUNK;
    this.chunkCells = CHUNK_CELLS;
    this.viewRadius = opts.chunkRadius ?? 3;
    this.quality = opts.quality ?? 'high';
    this.chunks = new Map();
    this.queue = [];
    this.time = 0;
    this.poolTimer = 0;
    this.pool = [];
    this.breachActive = false;
    this.breachMesh = null;
    this.breachSurge = 0;
    this.levelId = layout.id || 'level0';
    this.atmos = this.levelId === 'level1' ? L1_ATMOS : this.levelId === 'level2' ? L2_ATMOS : ZONE_ATMOS;
    this.currentZone = layout.initialZone || 'spawn';
    const startAtmos = this.atmos[this.currentZone]
      || this.atmos[this.levelId === 'level1' ? 'hall' : this.levelId === 'level2' ? 'tunnel' : 'spawn'];
    this._zoneMix = { ...startAtmos, fog: [...startAtmos.fog] };
    this.fogScale = this.viewRadius >= 3 ? 1 : 0.72;
    this.buzz = 0;
    this.blackout = 0;
    this.zoneTime = { blackout: 0, red: 0, manila: 0, arch: 0 };

    this._buildMaterials();
    this._buildLights();
    this._buildDust();

    scene.fog = new THREE.Fog(0x9a9470, 12 * this.fogScale, 50 * this.fogScale);
    scene.fog.color.setRGB(startAtmos.fog[0], startAtmos.fog[1], startAtmos.fog[2]);
    scene.background = new THREE.Color().setRGB(startAtmos.fog[0], startAtmos.fog[1], startAtmos.fog[2]);
    scene.environment = textures.env;
    if ('environmentIntensity' in scene) scene.environmentIntensity = 0.24;
  }

  // ---- material setup -------------------------------------------------------

  _buildL1Materials() {
    const t = this.textures.level1;
    const std = (opts) => new THREE.MeshStandardMaterial(opts);
    const floor = std({
      map: t.floor.map, normalMap: t.floor.normalMap, roughnessMap: t.floor.roughnessMap,
      roughness: 1.0, metalness: 0.0, vertexColors: true,
      normalScale: new THREE.Vector2(0.9, 0.9), envMapIntensity: 0.42,
    });
    const wall = std({
      map: t.wall.map, normalMap: t.wall.normalMap, roughnessMap: t.wall.roughnessMap,
      roughness: 1.0, metalness: 0.0, vertexColors: true,
      normalScale: new THREE.Vector2(0.85, 0.85), envMapIntensity: 0.3,
    });
    const brick = std({
      map: t.brick.map, normalMap: t.brick.normalMap,
      roughness: 0.95, metalness: 0.0, vertexColors: true,
      normalScale: new THREE.Vector2(0.8, 0.8), envMapIntensity: 0.2,
    });
    const ceil = std({
      map: t.ceiling.map, normalMap: t.ceiling.normalMap, roughnessMap: t.ceiling.roughnessMap,
      roughness: 1.0, metalness: 0.0, vertexColors: true,
      normalScale: new THREE.Vector2(0.7, 0.7), envMapIntensity: 0.22,
    });
    const detail = std({
      vertexColors: true, roughness: 0.78, metalness: 0.06, envMapIntensity: 0.35,
    });
    const metal = std({
      vertexColors: true, roughness: 0.44, metalness: 0.55, envMapIntensity: 0.7,
    });
    const decals = std({
      map: t.signs, transparent: true, depthWrite: false, vertexColors: true,
      roughness: 0.92, metalness: 0.0, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
      alphaTest: 0.015,
    });
    const puddle = new THREE.MeshPhysicalMaterial({
      color: 0x0c1416, roughness: 0.1, metalness: 0.0, clearcoat: 0.7, clearcoatRoughness: 0.12,
      transparent: true, opacity: 0.34, depthWrite: false, envMapIntensity: 0.45,
      polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3,
    });
    const panels = new THREE.ShaderMaterial({
      vertexShader: L1_PANEL_VERT,
      fragmentShader: L1_PANEL_FRAG,
      uniforms: { uTime: { value: 0 }, uBlackout: { value: 0 } },
    });
    const mist = new THREE.MeshBasicMaterial({
      map: t.mist, transparent: true, opacity: 0.5, depthWrite: false, side: THREE.DoubleSide,
      color: 0xb9c7c9, fog: true,
    });
    const exitSign = std({
      map: t.exitSign, emissive: 0x86ffb0, emissiveMap: t.exitSign, emissiveIntensity: 1.7,
      roughness: 0.55, metalness: 0.0,
    });
    const flag = std({
      map: t.flag, roughness: 0.9, metalness: 0.0, side: THREE.DoubleSide, envMapIntensity: 0.2,
    });
    const bulb = new THREE.MeshBasicMaterial({ color: 0xffcf96 });
    this.materials = { floor, wall, brick, ceil, detail, metal, decals, puddle, panels, mist, exitSign, flag, bulb };
  }

  _buildL2Materials() {
    const t = this.textures.level2;
    const std = (opts) => new THREE.MeshStandardMaterial(opts);
    const floor = std({
      map: t.floor.map, normalMap: t.floor.normalMap, roughnessMap: t.floor.roughnessMap,
      roughness: 1.0, metalness: 0.0, vertexColors: true,
      normalScale: new THREE.Vector2(0.95, 0.95), envMapIntensity: 0.5,
    });
    const wall = std({
      map: t.wall.map, normalMap: t.wall.normalMap, roughnessMap: t.wall.roughnessMap,
      roughness: 1.0, metalness: 0.0, vertexColors: true,
      normalScale: new THREE.Vector2(0.9, 0.9), envMapIntensity: 0.3,
    });
    const brick = std({
      map: t.brick.map, normalMap: t.brick.normalMap, roughnessMap: t.brick.roughnessMap,
      roughness: 1.0, metalness: 0.0, vertexColors: true,
      normalScale: new THREE.Vector2(0.9, 0.9), envMapIntensity: 0.22,
    });
    const ceil = std({
      map: t.ceiling.map, normalMap: t.ceiling.normalMap, roughnessMap: t.ceiling.roughnessMap,
      roughness: 1.0, metalness: 0.0, vertexColors: true,
      normalScale: new THREE.Vector2(0.8, 0.8), envMapIntensity: 0.2,
    });
    const detail = std({ vertexColors: true, roughness: 0.8, metalness: 0.05, envMapIntensity: 0.35 });
    const metal = std({ vertexColors: true, roughness: 0.48, metalness: 0.55, envMapIntensity: 0.75 });
    const decals = std({
      map: t.signs, transparent: true, depthWrite: false, vertexColors: true,
      roughness: 0.92, metalness: 0.0, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
      alphaTest: 0.02,
    });
    const puddle = new THREE.MeshPhysicalMaterial({
      color: 0x0e1315, roughness: 0.08, metalness: 0.0, clearcoat: 0.75, clearcoatRoughness: 0.1,
      transparent: true, opacity: 0.42, depthWrite: false, envMapIntensity: 0.55,
      polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3,
    });
    const board = std({ map: t.board, roughness: 0.9, metalness: 0.0, envMapIntensity: 0.2 });
    const exitSign = std({
      map: t.exitSign, emissive: 0xff7a30, emissiveMap: t.exitSign, emissiveIntensity: 1.9,
      roughness: 0.55, metalness: 0.0,
    });
    const glow = new THREE.MeshBasicMaterial({ vertexColors: true });
    const panels = new THREE.ShaderMaterial({
      vertexShader: L2_PANEL_VERT,
      fragmentShader: L2_PANEL_FRAG,
      uniforms: { uTime: { value: 0 } },
    });
    const steam = new THREE.ShaderMaterial({
      vertexShader: STEAM_VERT,
      fragmentShader: STEAM_FRAG,
      uniforms: {
        uTime: { value: 0 },
        uFogColor: { value: new THREE.Color(0.05, 0.058, 0.054) },
        uFogNear: { value: 4 },
        uFogFar: { value: 34 },
      },
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    this.materials = { floor, wall, brick, ceil, detail, metal, decals, puddle, board, exitSign, glow, panels, steam };
  }

  _buildMaterials() {
    if (this.levelId === 'level1' && this.textures.level1) {
      this._buildL1Materials();
      return;
    }
    if (this.levelId === 'level2' && this.textures.level2) {
      this._buildL2Materials();
      return;
    }
    const t = this.textures;
    const wallCommon = {
      roughness: 1.0,
      metalness: 0.0,
      vertexColors: true,
      normalScale: new THREE.Vector2(0.55, 0.55),
      envMapIntensity: 0.25,
    };
    const walls = {
      normal: new THREE.MeshStandardMaterial({
        ...wallCommon, map: t.wall.base, normalMap: t.wall.normal, roughnessMap: t.wall.rough,
      }),
      arch: new THREE.MeshStandardMaterial({
        ...wallCommon, map: t.wall.arch, normalMap: t.wall.normal, roughnessMap: t.wall.rough,
        normalScale: new THREE.Vector2(0.45, 0.45),
      }),
      red: new THREE.MeshStandardMaterial({
        ...wallCommon, map: t.wall.red, normalMap: t.wall.normal, roughnessMap: t.wall.rough,
      }),
      manila: new THREE.MeshStandardMaterial({
        ...wallCommon, map: t.manila, normalMap: t.wall.normal, roughnessMap: t.wall.rough,
        normalScale: new THREE.Vector2(0.35, 0.35), roughness: 1.0,
      }),
    };

    const floor = new THREE.MeshStandardMaterial({
      map: t.carpet.albedo,
      normalMap: t.carpet.normal,
      roughnessMap: t.carpet.rough,
      roughness: 0.95,
      metalness: 0.0,
      vertexColors: true,
      normalScale: new THREE.Vector2(0.95, 0.95),
      envMapIntensity: 0.55,
    });

    const ceiling = new THREE.MeshStandardMaterial({
      map: t.ceiling.map,
      normalMap: t.ceiling.normal,
      roughnessMap: t.ceiling.rough,
      roughness: 1.0,
      metalness: 0.0,
      vertexColors: true,
      normalScale: new THREE.Vector2(0.65, 0.65),
      envMapIntensity: 0.22,
    });

    const trim = new THREE.MeshStandardMaterial({
      map: t.trim,
      roughness: 0.74,
      metalness: 0.0,
      vertexColors: true,
      envMapIntensity: 0.25,
    });

    const detail = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.62,
      metalness: 0.05,
      envMapIntensity: 0.5,
    });

    const grid = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.46,
      metalness: 0.32,
      envMapIntensity: 0.7,
    });

    const decals = new THREE.MeshStandardMaterial({
      map: t.decals,
      transparent: true,
      depthWrite: false,
      vertexColors: true,
      roughness: 0.94,
      metalness: 0.0,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
      alphaTest: 0.012,
    });

    const puddle = new THREE.MeshPhysicalMaterial({
      color: 0x14120c,
      roughness: 0.2,
      metalness: 0.0,
      clearcoat: 0.55,
      clearcoatRoughness: 0.16,
      transparent: true,
      opacity: 0.26,
      depthWrite: false,
      envMapIntensity: 0.22,
      polygonOffset: true,
      polygonOffsetFactor: -3,
      polygonOffsetUnits: -3,
    });

    const voidMat = new THREE.MeshBasicMaterial({ color: 0x040302, fog: false });

    const panels = new THREE.ShaderMaterial({
      vertexShader: PANEL_VERT,
      fragmentShader: PANEL_FRAG,
      uniforms: {
        uTime: { value: 0 },
        uBuzz: { value: 0 },
        uMap: { value: t.diffuser },
      },
    });

    const breach = new THREE.ShaderMaterial({
      vertexShader: BREACH_VERT,
      fragmentShader: BREACH_FRAG,
      uniforms: {
        uTime: { value: 0 },
        uSurge: { value: 0 },
        uWall: { value: t.wall.base },
        uUvOff: { value: new THREE.Vector2(0.37, 0.11) },
        uLight: { value: 1.0 },
        uFogColor: { value: new THREE.Color(0.33, 0.315, 0.2) },
        uFogNear: { value: 13 },
        uFogFar: { value: 52 },
      },
      side: THREE.DoubleSide,
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -3,
      polygonOffsetUnits: -3,
    });

    const breachVoid = new THREE.ShaderMaterial({
      vertexShader: BREACH_VERT,
      fragmentShader: BREACH_VOID_FRAG,
      uniforms: {
        uTime: { value: 0 },
        uSurge: { value: 0 },
      },
      side: THREE.DoubleSide,
      depthWrite: true,
    });

    // Curled wallpaper flaps: real geometry lit by the room lights.
    const breachFlap = new THREE.MeshStandardMaterial({
      map: t.wall.base,
      color: 0xece4c6,
      roughness: 0.94,
      metalness: 0.0,
      side: THREE.DoubleSide,
      vertexColors: true,
      normalScale: new THREE.Vector2(0.6, 0.6),
      envMapIntensity: 0.3,
    });

    this.materials = { walls, floor, ceiling, trim, detail, grid, decals, puddle, void: voidMat, panels, breach, breachVoid, breachFlap };
  }

  _buildLights() {
    const l1 = this.levelId === 'level1';
    const l2 = this.levelId === 'level2';
    this.ambient = new THREE.AmbientLight(l1 ? 0xdfeaf2 : l2 ? 0xd6d2c4 : 0xfff3d4, l1 ? 0.44 : l2 ? 0.38 : 0.54);
    this.hemi = new THREE.HemisphereLight(l1 ? 0xdfe9f0 : l2 ? 0xd8d0c0 : 0xfff6e0, l1 ? 0x232a2e : l2 ? 0x241c16 : 0x6b5c36, l1 ? 0.34 : l2 ? 0.24 : 0.27);
    this.scene.add(this.ambient, this.hemi);

    this.poolLights = [];
    for (let i = 0; i < LIGHT_POOL_SIZE; i++) {
      const light = new THREE.PointLight(l1 ? 0xdfeef2 : l2 ? 0xffe8cc : 0xfff4da, 0, l2 ? 12 : 16, 2);
      light.castShadow = false;
      this.scene.add(light);
      this.poolLights.push(light);
    }
    this.pool = new Array(LIGHT_POOL_SIZE).fill(null);

    this.breachLight = new THREE.PointLight(0xd9e6ff, 0, 14, 2);
    this.scene.add(this.breachLight);
  }

  _buildDust() {
    const count = 220;
    const positions = new Float32Array(count * 3);
    const bases = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      bases[i * 3] = (hash2(i, 1, 77) - 0.5) * 9;
      bases[i * 3 + 1] = hash2(i, 2, 77) * 2.7 + 0.1;
      bases[i * 3 + 2] = (hash2(i, 3, 77) - 0.5) * 9;
    }
    positions.set(bases);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({
      map: this.textures.glow,
      color: this.levelId === 'level1' ? 0xcfe0e2 : this.levelId === 'level2' ? 0xf0d6b4 : 0xfff0c8,
      size: this.levelId === 'level2' ? 0.042 : 0.036,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.24,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const points = new THREE.Points(geo, mat);
    points.frustumCulled = false;
    points.name = 'dust';
    this.dustBases = bases;
    this.dustPoints = points;
    this.dustMat = mat;
    this.scene.add(points);
  }

  // ---- chunk streaming ------------------------------------------------------

  async preload(x, z, onProgress = () => {}) {
    const ccx = Math.floor(x / CHUNK);
    const ccz = Math.floor(z / CHUNK);
    const R = this.viewRadius;
    const list = [];
    for (let dz = -R; dz <= R; dz++) {
      for (let dx = -R; dx <= R; dx++) list.push({ cx: ccx + dx, cz: ccz + dz, d: dx * dx + dz * dz });
    }
    list.sort((a, b) => a.d - b.d);
    let done = 0;
    for (const item of list) {
      const key = `${item.cx},${item.cz}`;
      if (!this.chunks.has(key) && this._hasContent(item.cx, item.cz)) {
        const built = this._buildChunk(item.cx, item.cz);
        if (built) this._addChunk(built);
      }
      done++;
      if (done % 2 === 0) {
        onProgress(done / list.length);
        await new Promise((r) => setTimeout(r, 0));
      }
    }
    onProgress(1);
    this.refreshPool({ x, z });
  }

  _hasContent(cx, cz) {
    return !this.layout.hasChunk || this.layout.hasChunk(cx, cz);
  }

  _buildChunk(cx, cz) {
    try {
      if (!this._hasContent(cx, cz)) return null;
      return this.levelId === 'level1' ? buildChunkGroup1(this, cx, cz)
        : this.levelId === 'level2' ? buildChunkGroup2(this, cx, cz)
          : buildChunkGroup(this, cx, cz);
    } catch (err) {
      console.error('chunk build failed', cx, cz, err);
      return null;
    }
  }

  _addChunk(chunk) {
    const key = `${chunk.cx},${chunk.cz}`;
    this.chunks.set(key, chunk);
    this.scene.add(chunk.group);
    if (chunk.breach) {
      this.breachActive = true;
      this.breachMesh = chunk.breach;
    }
  }

  _unloadChunk(key) {
    const chunk = this.chunks.get(key);
    if (!chunk) return;
    this.scene.remove(chunk.group);
    const seen = new Set();
    chunk.group.traverse((obj) => {
      if (obj.isMesh && obj.geometry && !seen.has(obj.geometry)) {
        seen.add(obj.geometry);
        obj.geometry.dispose();
      }
    });
    if (chunk.breach) {
      this.breachActive = false;
      this.breachMesh = null;
    }
    this.chunks.delete(key);
  }

  _stream(playerPos, allowBuild = true) {
    const ccx = Math.floor(playerPos.x / CHUNK);
    const ccz = Math.floor(playerPos.z / CHUNK);
    const R = this.viewRadius;
    // Unload far chunks.
    for (const key of [...this.chunks.keys()]) {
      const [cx, cz] = key.split(',').map(Number);
      if (Math.abs(cx - ccx) > R || Math.abs(cz - ccz) > R) this._unloadChunk(key);
    }
    // One nearest missing chunk per frame keeps movement smooth.
    if (!allowBuild) return;
    let best = null;
    outer: for (let ring = 1; ring <= R; ring++) {
      for (let dz = -ring; dz <= ring; dz++) {
        for (let dx = -ring; dx <= ring; dx++) {
          if (Math.max(Math.abs(dx), Math.abs(dz)) !== ring) continue;
          const cx = ccx + dx;
          const cz = ccz + dz;
          const key = `${cx},${cz}`;
          if (this.chunks.has(key)) continue;
          if (!this._hasContent(cx, cz)) continue;
          // Skip corners slightly to keep the streaming shape rounder.
          if (Math.abs(dx) === R && Math.abs(dz) === R) continue;
          best = { cx, cz };
          break outer;
        }
      }
    }
    if (best) {
      const built = this._buildChunk(best.cx, best.cz);
      if (built) this._addChunk(built);
    }
  }

  // ---- lighting & atmosphere ------------------------------------------------

  refreshPool(playerPos) {
    const candidates = [];
    for (const chunk of this.chunks.values()) {
      for (const f of chunk.fixtures) {
        if (f.mode === 0) continue;
        const dx = f.x - playerPos.x;
        const dz = f.z - playerPos.z;
        const d2 = dx * dx + dz * dz;
        if (d2 > 26 * 26) continue;
        if (!this.hasLOS(f.x, f.z, playerPos.x, playerPos.z, true, { ignoreProps: true })) continue;
        candidates.push({ f, d2 });
      }
    }
    candidates.sort((a, b) => a.d2 - b.d2);
    for (let i = 0; i < LIGHT_POOL_SIZE; i++) {
      const f = candidates[i]?.f ?? null;
      this.pool[i] = f;
      const light = this.poolLights[i];
      if (!f) {
        light.intensity = 0;
        continue;
      }
      if (this.levelId === 'level1') {
        light.position.set(f.x, (f.y ?? 2.84) - 0.22, f.z);
        if (f.mode === 1) { light.color.setHex(0xdfeef2); light.distance = 13; }
        else if (f.mode === 4) { light.color.setHex(0x54ff8c); light.distance = 9; }
        else if (f.mode === 5) { light.color.setHex(0xffb066); light.distance = 10.5; }
        else { light.color.setHex(0xe9f4ee); light.distance = 17; }
        continue;
      }
      if (this.levelId === 'level2') {
        light.position.set(f.x, (f.y ?? 2.62) - 0.24, f.z);
        if (f.mode === 1 || f.mode === 2) { light.color.setHex(0xd8efe8); light.distance = 10.5; }
        else if (f.mode === 3) { light.color.setHex(0xffb060); light.distance = 11; }
        else if (f.mode === 4) { light.color.setHex(0x9fc8ff); light.distance = 10.5; }
        else if (f.mode === 5) { light.color.setHex(0x8f6cff); light.distance = 9; }
        else if (f.mode === 6) { light.color.setHex(0xff5a2a); light.distance = 8.5; }
        else { light.color.setHex(0xffe6c8); light.distance = 9; }
        continue;
      }
      light.position.set(f.x, 2.05, f.z);
      if (f.mode === 3) {
        light.color.setHex(0xff2c16);
        light.distance = 9.5;
      } else if (f.mode === 4) {
        light.color.setHex(0xff9a42);
        light.distance = 8.5;
      } else {
        light.color.setHex(0xfff4da);
        light.distance = 16;
      }
    }
  }

  _updatePoolLights(time, buzz) {
    if (this.levelId === 'level1') {
      const BL = { 1: 6.6, 2: 9.6, 3: 9.6, 4: 4.8, 5: 7.0 };
      const bo = this.blackout;
      for (let i = 0; i < LIGHT_POOL_SIZE; i++) {
        const f = this.pool[i];
        const light = this.poolLights[i];
        if (!f) { light.intensity = 0; continue; }
        let k = 1;
        if (f.mode === 1) {
          k = (1 - 0.7 * bo) * (0.95 + 0.05 * Math.sin(time * 2.6 + f.seed * 18));
          if (bo > 0.4) k *= 0.92 + 0.08 * Math.sin(time * 9 + f.seed * 13) * (hash2(Math.floor(time * 8), 3, 77) > 0.88 ? 0.4 : 0);
        } else if (f.mode === 2) {
          k = (1 - bo) * (0.96 + 0.04 * Math.sin(time * 2.3 + f.seed * 15));
        } else if (f.mode === 3) {
          k = (1 - bo) * Math.max(0.07, flickerValue(f.seed, time));
        } else if (f.mode === 4) {
          k = 0.82 + 0.1 * Math.sin(time * 2.0 + f.seed * 9) + 0.06 * Math.sin(time * 11 + f.seed);
        } else if (f.mode === 5) {
          k = 0.92 + 0.08 * Math.sin(time * 4.0 + f.seed * 10);
        }
        light.intensity = (BL[f.mode] ?? 8) * k;
      }
      return;
    }
    if (this.levelId === 'level2') {
      const BL = { 1: 5.4, 2: 6.0, 3: 6.4, 4: 5.0, 5: 4.2, 6: 4.4 };
      for (let i = 0; i < LIGHT_POOL_SIZE; i++) {
        const f = this.pool[i];
        const light = this.poolLights[i];
        if (!f) { light.intensity = 0; continue; }
        let k = 1;
        if (f.mode === 1) k = 0.96 + 0.04 * Math.sin(time * 2.1 + f.seed * 12);
        else if (f.mode === 2) k = 0.5 + 0.5 * Math.max(0.04, flickerValue(f.seed, time * 1.1));
        else if (f.mode === 3) k = 0.9 + 0.1 * Math.sin(time * 4.3 + f.seed * 17);
        else if (f.mode === 4) k = 0.93 + 0.07 * Math.sin(time * 2.6 + f.seed * 9);
        else if (f.mode === 5) k = 0.72 + 0.28 * (0.5 + 0.5 * Math.sin(time * 2.2 + f.seed * 21));
        else if (f.mode === 6) k = 0.88 + 0.12 * Math.sin(time * 3.4 + f.seed * 9);
        light.intensity = (BL[f.mode] ?? 5.6) * k;
      }
      return;
    }
    const BASE = { 1: 8.2, 2: 8.4, 3: 7.0, 4: 6.2 };
    for (let i = 0; i < LIGHT_POOL_SIZE; i++) {
      const f = this.pool[i];
      const light = this.poolLights[i];
      if (!f) {
        light.intensity = 0;
        continue;
      }
      let k = 1;
      if (f.mode === 2) k = flickerValue(f.seed, time);
      else if (f.mode === 1) k = 0.97 + 0.03 * Math.sin(time * 3.1 + f.seed * 18);
      else if (f.mode === 3) k = 0.9 + 0.1 * Math.sin(time * 5.0 + f.seed * 12);
      else if (f.mode === 4) k = 0.9 + 0.1 * Math.sin(time * 31.0 + f.seed * 40);
      const base = BASE[f.mode] ?? 12;
      light.intensity = base * k * (1 - 0.18 * buzz);
    }
  }

  _updateAtmosphere(dt, zone) {
    const table = this.atmos;
    const base = table[zone] || table[this.levelId === 'level1' ? 'hall' : this.levelId === 'level2' ? 'tunnel' : 'normal'];
    const ac = new THREE.Color(base.ambientColor);
    const darkK = this.levelId === 'level1' && zone !== 'base' ? this.blackout : 0;
    let target;
    if (darkK > 0.001) {
      const dk = table.dark;
      target = {
        fog: [lerp(base.fog[0], dk.fog[0], darkK), lerp(base.fog[1], dk.fog[1], darkK), lerp(base.fog[2], dk.fog[2], darkK)],
        fogNear: lerp(base.fogNear, dk.fogNear, darkK),
        fogFar: lerp(base.fogFar, dk.fogFar, darkK) * this.fogScale,
        ambient: lerp(base.ambient, dk.ambient, darkK),
        hemi: lerp(base.hemi, dk.hemi, darkK),
        dust: lerp(base.dust, dk.dust, darkK),
        exposure: lerp(base.exposure, dk.exposure, darkK),
      };
      ac.lerp(new THREE.Color(dk.ambientColor), darkK);
    } else {
      target = { ...base, fogFar: base.fogFar * this.fogScale };
    }
    const mix = this._zoneMix;
    const k = 1 - Math.exp(-2.6 * dt);
    mix.fog[0] = lerp(mix.fog[0], target.fog[0], k);
    mix.fog[1] = lerp(mix.fog[1], target.fog[1], k);
    mix.fog[2] = lerp(mix.fog[2], target.fog[2], k);
    mix.fogNear = lerp(mix.fogNear, target.fogNear * (this.fogScale < 1 ? 0.85 : 1), k);
    mix.fogFar = lerp(mix.fogFar, target.fogFar, k);
    mix.ambient = lerp(mix.ambient, target.ambient * (this.quality === 'low' ? 1.16 : 1), k);
    mix.hemi = lerp(mix.hemi, target.hemi, k);
    mix.dust = lerp(mix.dust, target.dust, k);
    mix.exposure = lerp(mix.exposure, target.exposure, k);

    const fog = this.scene.fog;
    fog.color.setRGB(mix.fog[0], mix.fog[1], mix.fog[2]);
    fog.near = mix.fogNear;
    fog.far = mix.fogFar;
    this.scene.background.copy(fog.color);
    this.ambient.intensity = mix.ambient;
    this.hemi.intensity = mix.hemi;
    this.dustMat.opacity = mix.dust;
    this.ambient.color.lerp(ac, k);
    return mix;
  }

  // ---- frame update ---------------------------------------------------------

  update(dt, time, playerPos, opts = {}) {
    this.time = time;
    const buzz = opts.buzz ?? 0;
    this.buzz = buzz;
    const boTarget = this.levelId === 'level1' ? clamp(opts.blackout ?? 0, 0, 1) : 0;
    this.blackout = damp(this.blackout, boTarget, boTarget > this.blackout ? 7.5 : 4.2, dt);
    const surgeTarget = opts.surge ?? 0;
    this.breachSurge = damp(this.breachSurge, surgeTarget, surgeTarget > this.breachSurge ? 5 : 3, dt);
    const zone = this.layout.cellType(Math.floor(playerPos.x / CELL), Math.floor(playerPos.z / CELL));
    this.currentZone = zone;

    this._stream(playerPos, opts.stream !== false);

    // Pooled lights: re-pick visible fixtures a few times per second.
    this.poolTimer -= dt;
    if (this.poolTimer <= 0) {
      this.poolTimer = 0.16;
      this.refreshPool(playerPos);
    }
    this._updatePoolLights(time, buzz);
    const pu = this.materials.panels.uniforms;
    pu.uTime.value = time;
    if (pu.uBuzz) pu.uBuzz.value = buzz;
    if (pu.uBlackout) pu.uBlackout.value = this.blackout;
    if (this.materials.breach) {
      this.materials.breach.uniforms.uTime.value = time;
      this.materials.breach.uniforms.uSurge.value = this.breachSurge;
      this.materials.breachVoid.uniforms.uTime.value = time;
      this.materials.breachVoid.uniforms.uSurge.value = this.breachSurge;
    }
    if (this.materials.steam) {
      this.materials.steam.uniforms.uTime.value = time;
    }

    // Exit breach light: cold, failing, and much brighter as the wall is crossed.
    if (this.breachActive && this.layout.exit && this.layout.exit.breach) {
      const b = this.layout.exit.breach;
      const dx = b.x - playerPos.x;
      const dz = b.z - playerPos.z;
      const d = Math.hypot(dx, dz);
      const tick = Math.floor(time * 9);
      const fast = hash2(tick, 5, 77);
      const burst = hash2(tick, 91, 12) > 0.55 ? 1 : 0.45;
      const fl = 0.45 + 0.35 * Math.sin(time * 2.1) + 0.5 * fast * burst;
      this.breachLight.position.set(b.x - b.nx * 0.65, 1.55, b.z - b.nz * 0.65);
      this.breachLight.intensity = d < 18 ? (14 + 44 * this.breachSurge) * Math.max(0.15, fl) : 0;
    } else {
      this.breachLight.intensity = 0;
    }

    const mix = this._updateAtmosphere(dt, zone);
    if (this.materials.steam) {
      const su = this.materials.steam.uniforms;
      su.uFogColor.value.setRGB(mix.fog[0], mix.fog[1], mix.fog[2]);
      su.uFogNear.value = mix.fogNear;
      su.uFogFar.value = mix.fogFar;
    }
    // Keep the breach paper's fog in step with the zone atmosphere.
    const bu = this.materials.breach && this.materials.breach.uniforms;
    if (bu) {
      bu.uFogColor.value.setRGB(mix.fog[0], mix.fog[1], mix.fog[2]);
      bu.uFogNear.value = mix.fogNear;
      bu.uFogFar.value = mix.fogFar;
      bu.uLight.value = lerp(0.78, 1.04, clamp(mix.ambient / 0.54, 0, 1.4));
    }

    // Dust motes: wrap a loose cloud around the player.
    if (this.dustPoints && mix.dust > 0.03) {
      const pos = this.dustPoints.geometry.attributes.position;
      const arr = pos.array;
      const bases = this.dustBases;
      const px = playerPos.x;
      const pz = playerPos.z;
      const t = time;
      for (let i = 0; i < arr.length / 3; i++) {
        const bx = bases[i * 3] + Math.sin(t * 0.17 + i * 1.7) * 0.25;
        const by = bases[i * 3 + 1] + Math.sin(t * 0.13 + i * 0.6) * 0.12;
        const bz = bases[i * 3 + 2] + Math.cos(t * 0.15 + i * 2.1) * 0.25;
        let wx = ((bx - px + 4.5) % 9 + 9) % 9 - 4.5 + px;
        let wz = ((bz - pz + 4.5) % 9 + 9) % 9 - 4.5 + pz;
        arr[i * 3] = wx;
        arr[i * 3 + 1] = by;
        arr[i * 3 + 2] = wz;
      }
      pos.needsUpdate = true;
      this.dustPoints.visible = true;
    } else if (this.dustPoints) {
      this.dustPoints.visible = false;
    }

    return { zone, mix };
  }

  // ---- collision & ray helpers ---------------------------------------------

  _pushOut(pos, r, minX, maxX, minZ, maxZ) {
    const nx = clamp(pos.x, minX, maxX);
    const nz = clamp(pos.z, minZ, maxZ);
    const dx = pos.x - nx;
    const dz = pos.z - nz;
    const d2 = dx * dx + dz * dz;
    if (d2 >= r * r) return false;
    if (d2 > 1e-9) {
      const d = Math.sqrt(d2);
      const push = (r - d) / d;
      pos.x += dx * push;
      pos.z += dz * push;
      return true;
    }
    const dl = pos.x - minX, dr = maxX - pos.x, dt = pos.z - minZ, db = maxZ - pos.z;
    const m = Math.min(dl, dr, dt, db);
    if (m === dl) pos.x = minX - r;
    else if (m === dr) pos.x = maxX + r;
    else if (m === dt) pos.z = minZ - r;
    else pos.z = maxZ + r;
    return true;
  }

  _resolveEdgeCollider(pos, r, kind, k, i) {
    const T = WALL_T;
    const open = this.layout.isOpenEdge(kind, k, i);
    const portal = this.layout.portalAt(kind, k, i);
    if (!open) {
      if (kind === 'v') {
        return this._pushOut(pos, r, k * CELL - T / 2, k * CELL + T / 2, i * CELL - T / 2, (i + 1) * CELL + T / 2);
      }
      return this._pushOut(pos, r, i * CELL - T / 2, (i + 1) * CELL + T / 2, k * CELL - T / 2, k * CELL + T / 2);
    }
    const hole = portal ? null : this.layout.holeAt(kind, k, i);
    if (portal || hole) {
      const gap = portal || hole;
      const s0 = i * CELL;
      const s1 = (i + 1) * CELL;
      const c = (s0 + s1) / 2;
      const half = gap.width / 2;
      let hit = false;
      for (const [a, b] of [[s0 - T / 2, c - half], [c + half, s1 + T / 2]]) {
        if (b - a < 0.03) continue;
        if (kind === 'v') {
          hit = this._pushOut(pos, r, k * CELL - T / 2, k * CELL + T / 2, a, b) || hit;
        } else {
          hit = this._pushOut(pos, r, a, b, k * CELL - T / 2, k * CELL + T / 2) || hit;
        }
      }
      return hit;
    }
    return false;
  }

  resolveCircle(pos, r = 0.28, ignoreDynamic = false) {
    let hit = false;
    for (let pass = 0; pass < 3; pass++) {
      let any = false;
      const pcx = Math.floor(pos.x / CELL);
      const pcz = Math.floor(pos.z / CELL);
      for (let gz = pcz - 1; gz <= pcz + 1; gz++) {
        for (let gx = pcx - 1; gx <= pcx + 1; gx++) {
          // North and west edges of every nearby cell cover the whole neighbourhood.
          for (const side of [0, 3]) {
            const e = edgeFor(gx, gz, side);
            if (this._resolveEdgeCollider(pos, r, e.kind, e.k, e.i)) any = true;
          }
        }
      }
      const propLists = ignoreDynamic
        ? [this.layout.solidProps]
        : [this.layout.solidProps, this.layout.dynamicProps];
      for (const list of propLists) {
        if (!list) continue;
        for (const prop of list) {
          if (Math.abs(pos.x - (prop.minX + prop.maxX) / 2) > 3 || Math.abs(pos.z - (prop.minZ + prop.maxZ) / 2) > 3) continue;
          if (this._pushOut(pos, r, prop.minX, prop.maxX, prop.minZ, prop.maxZ)) any = true;
        }
      }
      hit = hit || any;
      if (!any) break;
    }
    return hit;
  }

  // Switches draw distance and fog. The caller prunes/preloads around the player.
  setQuality(quality) {
    const q = quality === 'low' ? 'low' : 'high';
    const R = q === 'low' ? 2 : 3;
    const changed = this.quality !== q || this.viewRadius !== R;
    this.quality = q;
    this.viewRadius = R;
    this.fogScale = R >= 3 ? 1 : 0.72;
    if (changed) this.poolTimer = 0;
    return changed;
  }

  pruneChunks(x, z) {
    const ccx = Math.floor(x / CHUNK);
    const ccz = Math.floor(z / CHUNK);
    const R = this.viewRadius;
    for (const key of [...this.chunks.keys()]) {
      const [cx, cz] = key.split(',').map(Number);
      if (Math.abs(cx - ccx) > R || Math.abs(cz - ccz) > R) this._unloadChunk(key);
    }
    this.poolTimer = 0;
  }

  _segmentBlockedByBox(x0, z0, dx, dz, box) {
    let t0 = 0;
    let t1 = 1;
    const eps = 0.02;
    const minX = box.minX - eps;
    const maxX = box.maxX + eps;
    const minZ = box.minZ - eps;
    const maxZ = box.maxZ + eps;
    if (Math.abs(dx) < 1e-7) {
      if (x0 < minX || x0 > maxX) return false;
    } else {
      let a = (minX - x0) / dx;
      let b = (maxX - x0) / dx;
      if (a > b) { const tmp = a; a = b; b = tmp; }
      t0 = Math.max(t0, a);
      t1 = Math.min(t1, b);
      if (t0 >= t1) return false;
    }
    if (Math.abs(dz) < 1e-7) {
      if (z0 < minZ || z0 > maxZ) return false;
    } else {
      let a = (minZ - z0) / dz;
      let b = (maxZ - z0) / dz;
      if (a > b) { const tmp = a; a = b; b = tmp; }
      t0 = Math.max(t0, a);
      t1 = Math.min(t1, b);
      if (t0 >= t1) return false;
    }
    return t1 > 0.015 && t0 < 0.985;
  }

  // Returns true when a line between two floor points is not blocked by walls
  // (and, unless ignored, by solid props such as pillars, crates and tables).
  hasLOS(x0, z0, x1, z1, allowPortalGaps = false, opts = {}) {
    const dx = x1 - x0;
    const dz = z1 - z0;
    if (Math.abs(dx) + Math.abs(dz) < 1e-4) return true;
    if (!opts.ignoreProps) {
      for (const list of [this.layout.solidProps, this.layout.dynamicProps]) {
        if (!list) continue;
        for (const prop of list) {
          if (this._segmentBlockedByBox(x0, z0, dx, dz, prop)) return false;
        }
      }
    }
    let cx = Math.floor(x0 / CELL);
    let cz = Math.floor(z0 / CELL);
    const stepX = dx > 0 ? 1 : dx < 0 ? -1 : 0;
    const stepZ = dz > 0 ? 1 : dz < 0 ? -1 : 0;
    const tDeltaX = stepX !== 0 ? Math.abs(CELL / dx) : Infinity;
    const tDeltaZ = stepZ !== 0 ? Math.abs(CELL / dz) : Infinity;
    let tMaxX = stepX !== 0 ? ((stepX > 0 ? (cx + 1) * CELL : cx * CELL) - x0) / dx : Infinity;
    let tMaxZ = stepZ !== 0 ? ((stepZ > 0 ? (cz + 1) * CELL : cz * CELL) - z0) / dz : Infinity;
    let guard = 0;
    while (guard++ < 300) {
      let side;
      let t;
      if (tMaxX < tMaxZ) {
        if (tMaxX > 1) break;
        t = tMaxX;
        tMaxX += tDeltaX;
        side = stepX > 0 ? 1 : 3;
      } else {
        if (tMaxZ > 1) break;
        t = tMaxZ;
        tMaxZ += tDeltaZ;
        side = stepZ > 0 ? 2 : 0;
      }
      const e = edgeFor(cx, cz, side);
      if (!this.layout.isOpenEdge(e.kind, e.k, e.i)) return false;
      const gap = this.layout.portalAt(e.kind, e.k, e.i) || this.layout.holeAt(e.kind, e.k, e.i);
      if (gap) {
        if (!allowPortalGaps) return false;
        const px = x0 + dx * t;
        const pz = z0 + dz * t;
        const along = e.kind === 'v' ? pz : px;
        const c = (e.i + 0.5) * CELL;
        if (Math.abs(along - c) > gap.width / 2 - 0.08) return false;
      }
      if (side === 1) cx += 1;
      else if (side === 3) cx -= 1;
      else if (side === 2) cz += 1;
      else cz -= 1;
    }
    return true;
  }

  // Distance to first wall along a direction, used for the fake Hound vanish / audio panning.
  zoneAt(x, z) {
    return this.layout.cellType(Math.floor(x / CELL), Math.floor(z / CELL));
  }

  get loadedCount() {
    return this.chunks.size;
  }
}
