/**
 * Procedural "Still" creature, shared by the in-world entity and the in-engine jumpscare rig.
 * The body is one continuous implicit skin (signed distance field, smooth-blended, meshed with
 * surface nets) and skinned to a small bone rig, so shoulders, neck, hips, elbows and knees are
 * fused organic tissue instead of separate parts. Everything is generated in code: mottled wet
 * skin maps, vertex AO in creases, fresnel rim, noise-perturbed vertices and surface cloud points.
 */

import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { mulberry32, type RNG } from './rng';

type V3 = [number, number, number];

export interface StillRig {
  root: THREE.Group;
  torso: THREE.Bone;
  head: THREE.Bone;
  jaw: THREE.Bone;
  armL: THREE.Bone;
  armR: THREE.Bone;
  elbowL: THREE.Bone;
  elbowR: THREE.Bone;
  legL: THREE.Bone;
  legR: THREE.Bone;
  kneeL: THREE.Bone;
  kneeR: THREE.Bone;
  bodyMat: THREE.MeshPhysicalMaterial;
  eyeMat: THREE.MeshStandardMaterial;
  cloudMat: THREE.ShaderMaterial;
  setTime(now: number): void;
  setCloud(opacity: number, colorHex: number): void;
  setShimmer(v: number): void;
  setRim(v: number): void;
  dispose(): void;
}

export interface StillRigOptions {
  /** Multiplier for surface cloud point counts. */
  density?: number;
  /** Brighter rim defaults for the jumpscare rig. */
  jumpscare?: boolean;
}

// ---------------------------------------------------------------------------
// Rest pose anchors (meters, root space, standing on y = 0, facing +Z)
// ---------------------------------------------------------------------------

const H_MID = 1.56;
const HEAD_POS: V3 = [0.004, 2.505, 0.043];
const HEAD_SCALE: V3 = [1.32, 1.08, 1.2];
const JAW_LOCAL: V3 = [0, -0.03, -0.004];
const JAW_REST: V3 = [HEAD_POS[0] + JAW_LOCAL[0] * HEAD_SCALE[0], HEAD_POS[1] + JAW_LOCAL[1] * HEAD_SCALE[1], HEAD_POS[2] + JAW_LOCAL[2] * HEAD_SCALE[2]];
const NECK_REST: V3 = [0.004, 2.4, 0.02];

const ARM_L = { sx: -0.3, sy: 2.245, upper: 0.63, fore: 0.65, side: -1 };
const ARM_R = { sx: 0.285, sy: 2.205, upper: 0.67, fore: 0.67, side: 1 };
const LEG_L = { hx: -0.113, thigh: 0.77, shin: 0.66, side: -1 };
const LEG_R = { hx: 0.116, thigh: 0.765, shin: 0.66, side: 1 };
const HIP_Y = 1.5;

// Bone order used by the skin.
const BONE_NAMES = ['torso', 'neck', 'head', 'armL', 'elbowL', 'handL', 'armR', 'elbowR', 'handR', 'legL', 'kneeL', 'legR', 'kneeR', 'jaw'] as const;
const BONE_REST: V3[] = [
  [0, H_MID, 0],
  NECK_REST,
  HEAD_POS,
  [ARM_L.sx, ARM_L.sy, 0],
  [ARM_L.sx, ARM_L.sy - ARM_L.upper, 0],
  [ARM_L.sx, ARM_L.sy - ARM_L.upper - ARM_L.fore, 0.008],
  [ARM_R.sx, ARM_R.sy, 0],
  [ARM_R.sx, ARM_R.sy - ARM_R.upper, 0],
  [ARM_R.sx, ARM_R.sy - ARM_R.upper - ARM_R.fore, 0.008],
  [LEG_L.hx, HIP_Y, 0],
  [LEG_L.hx, HIP_Y - LEG_L.thigh, 0],
  [LEG_R.hx, HIP_Y, 0],
  [LEG_R.hx, HIP_Y - LEG_R.thigh, 0],
  JAW_REST,
];

// ---------------------------------------------------------------------------
// Small math + SDF primitives (flat arrays for speed)
// ---------------------------------------------------------------------------

function smin(a: number, b: number, k: number): number {
  const h = Math.max(0, Math.min(1, 0.5 + (0.5 * (b - a)) / k));
  return b + (a - b) * h - k * h * (1 - h);
}
function smax(a: number, b: number, k: number): number {
  return -smin(-a, -b, k);
}
function sstep(x: number, a: number, b: number): number {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}
/** Ellipsoid: [cx,cy,cz, rx,ry,rz, k]. */
function evalEll(px: number, py: number, pz: number, e: number[]): number {
  const x = (px - e[0]) / e[3];
  const y = (py - e[1]) / e[4];
  const z = (pz - e[2]) / e[5];
  const k0 = Math.sqrt(x * x + y * y + z * z);
  if (k0 < 1e-6) return -Math.min(e[3], e[4], e[5]);
  const x1 = x / e[3];
  const y1 = y / e[4];
  const z1 = z / e[5];
  const k1 = Math.sqrt(x1 * x1 + y1 * y1 + z1 * z1);
  return (k0 * (k0 - 1)) / k1;
}
/** Tapered capsule: [ax,ay,az, bx,by,bz, r0,r1, k]. */
function evalCap(px: number, py: number, pz: number, c: number[]): number {
  const bax = c[3] - c[0];
  const bay = c[4] - c[1];
  const baz = c[5] - c[2];
  const pax = px - c[0];
  const pay = py - c[1];
  const paz = pz - c[2];
  const bb = bax * bax + bay * bay + baz * baz;
  let h = bb > 1e-9 ? (pax * bax + pay * bay + paz * baz) / bb : 0;
  h = h < 0 ? 0 : h > 1 ? 1 : h;
  const dx = pax - bax * h;
  const dy = pay - bay * h;
  const dz = paz - baz * h;
  return Math.sqrt(dx * dx + dy * dy + dz * dz) - (c[6] + (c[7] - c[6]) * h);
}
type Box = [number, number, number, number, number, number];
interface Part {
  box: Box;
  ells: number[][];
  caps: number[][];
}

function evalPart(px: number, py: number, pz: number, part: Part): number {
  const b = part.box;
  if (px < b[0] || px > b[3] || py < b[1] || py > b[4] || pz < b[2] || pz > b[5]) return 9;
  let d = 9;
  for (const e of part.ells) d = smin(d, evalEll(px, py, pz, e), e[6]);
  for (const c of part.caps) d = smin(d, evalCap(px, py, pz, c), c[8]);
  return d;
}

// ---------------------------------------------------------------------------
// Body SDF: torso, arms, legs and the sculpted head
// ---------------------------------------------------------------------------

function makeTorso(): Part {
  const ells: number[][] = [
    // pelvis, glutes, belly, waist, ribcage, upper back, trapezius slope
    [0, 1.51, 0, 0.146, 0.125, 0.1, 0.05],
    [0, 1.445, -0.015, 0.145, 0.1, 0.1, 0.045],
    [0.006, 1.67, 0.005, 0.122, 0.155, 0.086, 0.05],
    [0.004, 1.785, 0.03, 0.105, 0.135, 0.076, 0.045],
    [0, 1.955, 0.0, 0.17, 0.205, 0.118, 0.055],
    [0.006, 2.105, 0.008, 0.202, 0.155, 0.126, 0.055],
    [0, 2.065, -0.075, 0.155, 0.19, 0.062, 0.045],
    [0.002, 2.29, -0.012, 0.17, 0.062, 0.078, 0.05],
    // shoulders: left higher and heavier (asymmetry)
    [-0.292, 2.248, 0.0, 0.09, 0.102, 0.09, 0.045],
    [0.272, 2.202, 0.0, 0.08, 0.09, 0.08, 0.04],
    // iliac crests
    [-0.088, 1.472, 0.0, 0.07, 0.112, 0.084, 0.05],
    [0.088, 1.466, 0.0, 0.067, 0.106, 0.08, 0.05],
    // gaunt pectorals and shoulder blades
    [-0.082, 2.085, 0.07, 0.085, 0.075, 0.05, 0.04],
    [0.08, 2.07, 0.07, 0.08, 0.07, 0.048, 0.04],
    [-0.11, 2.08, -0.085, 0.07, 0.115, 0.036, 0.04],
    [0.108, 2.06, -0.082, 0.068, 0.108, 0.035, 0.04],
  ];
  const caps: number[][] = [
    // neck, tendons
    [0.008, 2.26, 0.0, 0.004, 2.44, 0.028, 0.066, 0.054, 0.05],
    [0.004, 2.44, 0.028, 0.004, 2.545, 0.046, 0.054, 0.05, 0.04],
    [-0.04, 2.29, 0.05, -0.02, 2.47, 0.072, 0.014, 0.011, 0.03],
    [0.048, 2.28, 0.048, 0.028, 2.46, 0.07, 0.013, 0.01, 0.03],
    // trapezius flow into the shoulders
    [-0.025, 2.295, 0.0, -0.23, 2.25, -0.012, 0.042, 0.045, 0.05],
    [0.03, 2.285, 0.0, 0.225, 2.205, -0.012, 0.04, 0.04, 0.05],
    // clavicles, sternum, spine
    [-0.02, 2.255, 0.068, -0.245, 2.246, 0.02, 0.02, 0.02, 0.035],
    [0.02, 2.225, 0.068, 0.235, 2.21, 0.02, 0.019, 0.019, 0.035],
    [0.004, 2.215, 0.098, 0.0, 1.88, 0.094, 0.022, 0.02, 0.04],
    [0.004, 2.18, -0.098, 0.007, 1.57, -0.102, 0.026, 0.022, 0.045],
  ];
  // Subtle rib relief under the skin.
  for (let i = 0; i < 4; i++) {
    const y = 2.145 - i * 0.062;
    caps.push([-0.032, y, 0.098, -0.162, y - 0.03, 0.056, 0.017, 0.015, 0.03]);
    caps.push([0.034, y - 0.004, 0.098, 0.16, y - 0.032, 0.054, 0.016, 0.014, 0.03]);
  }
  return { box: [-0.46, 1.3, -0.24, 0.42, 2.46, 0.24], ells, caps };
}

function makeArm(a: typeof ARM_L | typeof ARM_R): Part {
  const { sx, sy, upper, fore, side } = a;
  const elbowY = sy - upper;
  const wristY = elbowY - fore;
  const ells: number[][] = [
    [sx + side * 0.004, sy - upper * 0.44, 0.014, 0.042, upper * 0.25, 0.046, 0.045],
    [sx - side * 0.002, sy - upper * 0.5, -0.018, 0.04, upper * 0.26, 0.042, 0.045],
    [sx + side * 0.002, elbowY - fore * 0.3, 0.018, 0.04, fore * 0.2, 0.045, 0.04],
    [sx - side * 0.005, elbowY - fore * 0.34, -0.018, 0.035, fore * 0.2, 0.04, 0.04],
    [sx, wristY - 0.055, 0.014, 0.045, 0.064, 0.023, 0.03],
    [sx, wristY - 0.1, 0.016, 0.049, 0.033, 0.024, 0.025],
  ];
  const caps: number[][] = [
    [sx, sy, 0.0, sx, elbowY, 0.0, 0.057, 0.041, 0.045],
    [sx, elbowY, -0.004, sx + side * 0.004, elbowY - fore * 0.5, 0.018, 0.041, 0.032, 0.04],
    [sx + side * 0.004, elbowY - fore * 0.5, 0.018, sx, wristY, 0.01, 0.032, 0.025, 0.035],
    [sx, elbowY - 0.04, -0.048, sx, elbowY + 0.05, -0.046, 0.012, 0.01, 0.025],
  ];
  const xMin = Math.min(sx, sx - 0.008) - 0.13;
  const xMax = Math.max(sx, sx + 0.008) + 0.13;
  return { box: [xMin, wristY - 0.2, -0.1, xMax, sy + 0.13, 0.13], ells, caps };
}

function makeLeg(l: typeof LEG_L | typeof LEG_R): Part {
  const { hx, thigh, shin, side } = l;
  const kneeY = HIP_Y - thigh;
  const ankleY = kneeY - shin;
  const ells: number[][] = [
    [hx, HIP_Y - 0.03, 0.0, 0.082, 0.125, 0.08, 0.05],
    [hx + side * 0.006, HIP_Y - thigh * 0.48, 0.022, 0.061, thigh * 0.3, 0.064, 0.045],
    [hx - side * 0.004, HIP_Y - thigh * 0.52, -0.022, 0.056, thigh * 0.275, 0.06, 0.045],
    [hx, kneeY, 0.004, 0.051, 0.068, 0.055, 0.04],
    [hx, kneeY + 0.004, 0.046, 0.034, 0.04, 0.028, 0.03],
    [hx, kneeY - shin * 0.34, -0.028, 0.047, shin * 0.22, 0.052, 0.04],
    [hx + side * 0.004, kneeY - shin * 0.36, 0.01, 0.04, shin * 0.22, 0.042, 0.035],
    [hx, ankleY, -0.004, 0.035, 0.04, 0.041, 0.03],
    [hx, 0.048, -0.035, 0.039, 0.036, 0.04, 0.03],
    [hx + side * 0.004, 0.062, 0.062, 0.043, 0.037, 0.08, 0.035],
    [hx + side * 0.006, 0.042, 0.145, 0.05, 0.031, 0.04, 0.03],
  ];
  const caps: number[][] = [
    [hx, HIP_Y, 0.0, hx, kneeY, 0.002, 0.08, 0.049, 0.045],
    [hx, kneeY - 0.02, 0.0, hx, ankleY, 0.0, 0.046, 0.027, 0.04],
    [hx, kneeY - 0.06, 0.028, hx, 0.15, 0.016, 0.014, 0.011, 0.028],
    [hx + side * 0.002, 0.055, -0.03, hx + side * 0.004, 0.045, 0.135, 0.04, 0.044, 0.035],
  ];
  // Five toes on the ground plane; the big toe sits on the inner side.
  const inward = -side;
  const offs = [-0.036, -0.021, -0.007, 0.008, 0.024];
  const lens = [0.03, 0.036, 0.034, 0.032, 0.044];
  for (let i = 0; i < 5; i++) {
    const tx = hx + offs[i] * inward;
    caps.push([tx, 0.031, 0.165, tx + offs[i] * inward * 0.25, 0.029, 0.165 + lens[i], 0.016, 0.0125, 0.022]);
  }
  return { box: [hx - 0.14, 0.0, -0.12, hx + 0.14, HIP_Y + 0.17, 0.27], ells, caps };
}

const PART_TORSO = makeTorso();
const PART_ARM_L = makeArm(ARM_L);
const PART_ARM_R = makeArm(ARM_R);
const PART_LEG_L = makeLeg(LEG_L);
const PART_LEG_R = makeLeg(LEG_R);

// Head primitives in head-local (unscaled) coordinates.
const HEAD_ZONE: Box = [-0.145, -0.17, -0.16, 0.145, 0.33, 0.17];
const HEAD_ELLS: number[][] = [
  [0, 0.128, -0.012, 0.09, 0.135, 0.106, 0.04],
  [0.004, 0.212, -0.014, 0.058, 0.072, 0.062, 0.045],
  [0.003, 0.035, 0.026, 0.066, 0.1, 0.074, 0.045],
  [0.004, 0.096, 0.046, 0.073, 0.032, 0.052, 0.04],
  [0.003, -0.045, 0.07, 0.05, 0.036, 0.038, 0.035],
  [0.004, 0.108, 0.074, 0.02, 0.018, 0.02, 0.03],
  [-0.056, 0.026, 0.06, 0.02, 0.02, 0.03, 0.03],
  [0.057, 0.02, 0.058, 0.019, 0.019, 0.028, 0.03],
  [-0.058, -0.028, 0.008, 0.026, 0.034, 0.028, 0.03],
  [0.058, -0.026, 0.008, 0.024, 0.032, 0.026, 0.03],
  [0.004, -0.098, 0.073, 0.032, 0.026, 0.026, 0.03],
  [-0.088, 0.03, -0.004, 0.01, 0.034, 0.021, 0.015],
  [0.085, 0.022, -0.005, 0.009, 0.03, 0.019, 0.015],
];
const HEAD_CAPS: number[][] = [
  [-0.07, 0.102, 0.076, 0.066, 0.095, 0.082, 0.018, 0.017, 0.03],
  [-0.066, 0.086, 0.08, -0.02, 0.09, 0.088, 0.013, 0.012, 0.02],
  [-0.062, 0.062, 0.082, -0.022, 0.064, 0.09, 0.01, 0.009, 0.018],
  [0.021, 0.077, 0.084, 0.064, 0.074, 0.08, 0.012, 0.012, 0.02],
  [0.023, 0.057, 0.084, 0.058, 0.058, 0.082, 0.009, 0.009, 0.018],
  [-0.004, 0.09, 0.086, 0.004, 0.03, 0.096, 0.015, 0.016, 0.03],
  [0.006, 0.026, 0.096, 0.006, 0.004, 0.102, 0.016, 0.015, 0.03],
  [-0.009, 0.006, 0.09, -0.002, -0.002, 0.088, 0.011, 0.012, 0.025],
  [0.02, 0.004, 0.089, 0.013, -0.002, 0.088, 0.011, 0.012, 0.025],
  [-0.036, -0.048, 0.088, 0.002, -0.053, 0.098, 0.016, 0.017, 0.02],
  [0.002, -0.053, 0.098, 0.038, -0.046, 0.088, 0.017, 0.016, 0.02],
  [-0.031, -0.08, 0.086, 0.004, -0.082, 0.094, 0.016, 0.016, 0.018],
  [0.004, -0.082, 0.094, 0.033, -0.078, 0.085, 0.016, 0.015, 0.018],
  [-0.064, 0.006, 0.002, -0.04, -0.068, 0.04, 0.019, 0.02, 0.025],
  [0.062, 0.006, 0.0, 0.038, -0.066, 0.04, 0.018, 0.019, 0.025],
  [-0.04, -0.068, 0.04, 0.0, -0.095, 0.07, 0.02, 0.024, 0.025],
  [0.038, -0.066, 0.04, 0.004, -0.095, 0.07, 0.02, 0.023, 0.025],
];
const HEAD_SUB_ELLS: number[][] = [
  [-0.042, 0.076, 0.107, 0.038, 0.031, 0.043, 0.02],
  [0.044, 0.068, 0.105, 0.033, 0.027, 0.039, 0.018],
  [-0.061, -0.026, 0.056, 0.027, 0.05, 0.038, 0.03],
  [0.059, -0.022, 0.054, 0.025, 0.046, 0.036, 0.03],
  [-0.086, 0.085, 0.03, 0.02, 0.04, 0.035, 0.03],
  [0.088, 0.08, 0.03, 0.02, 0.038, 0.033, 0.03],
  [0.002, -0.066, 0.086, 0.034, 0.013, 0.036, 0.012],
  [-0.009, -0.008, 0.103, 0.0055, 0.0055, 0.008, 0.006],
  [0.02, -0.01, 0.101, 0.0055, 0.0055, 0.008, 0.006],
];
const HEAD_SUB_CAPS: number[][] = [];

function headSdfLocal(lx: number, ly: number, lz: number): number {
  const b = HEAD_ZONE;
  if (lx < b[0] || lx > b[3] || ly < b[1] || ly > b[4] || lz < b[2] || lz > b[5]) return 9;
  let d = 9;
  for (const e of HEAD_ELLS) d = smin(d, evalEll(lx, ly, lz, e), e[6]);
  for (const c of HEAD_CAPS) d = smin(d, evalCap(lx, ly, lz, c), c[8]);
  for (const e of HEAD_SUB_ELLS) d = smax(d, -evalEll(lx, ly, lz, e), e[6]);
  for (const c of HEAD_SUB_CAPS) d = smax(d, -evalCap(lx, ly, lz, c), c[8]);
  return d;
}

function headSdfWorld(x: number, y: number, z: number): number {
  const hx = (x - HEAD_POS[0]) / HEAD_SCALE[0];
  const hy = (y - HEAD_POS[1]) / HEAD_SCALE[1];
  const hz = (z - HEAD_POS[2]) / HEAD_SCALE[2];
  const d = headSdfLocal(hx, hy, hz);
  return d > 8 ? 9 : d * 1.1;
}

export function bodySdf(x: number, y: number, z: number): number {
  let d = evalPart(x, y, z, PART_TORSO);
  d = smin(d, evalPart(x, y, z, PART_ARM_L), 0.045);
  d = smin(d, evalPart(x, y, z, PART_ARM_R), 0.045);
  d = smin(d, evalPart(x, y, z, PART_LEG_L), 0.032);
  d = smin(d, evalPart(x, y, z, PART_LEG_R), 0.032);
  d = smin(d, headSdfWorld(x, y, z), 0.04);
  return d;
}

// ---------------------------------------------------------------------------
// Surface nets meshing + skinning data (cached once per session)
// ---------------------------------------------------------------------------

const GRID_MIN: V3 = [-0.44, 0.0, -0.18];
const GRID_MAX: V3 = [0.42, 2.88, 0.26];
const VOXEL = 0.015;

interface BodyData {
  positions: Float32Array;
  normals: Float32Array;
  uvs: Float32Array;
  colors: Float32Array;
  skinIndex: Uint16Array;
  skinWeight: Float32Array;
  indices: Uint32Array;
}

let bodyCache: BodyData | null = null;

const WEIGHT_SEGS: Array<{ i: number; a: V3; b: V3 }> = [
  { i: 0, a: [0, 1.5, 0], b: [0, 2.26, 0.01] },
  { i: 1, a: [0.004, 2.3, 0.015], b: [0.004, 2.47, 0.038] },
  { i: 2, a: [0.004, 2.5, 0.04], b: [0.004, 2.79, 0.0] },
  { i: 3, a: [-0.3, 2.245, 0], b: [-0.3, 1.615, 0] },
  { i: 4, a: [-0.3, 1.615, 0], b: [-0.3, 0.97, 0.008] },
  { i: 5, a: [-0.3, 0.96, 0.008], b: [-0.3, 0.7, 0.03] },
  { i: 6, a: [0.285, 2.205, 0], b: [0.285, 1.535, 0] },
  { i: 7, a: [0.285, 1.535, 0], b: [0.285, 0.87, 0.008] },
  { i: 8, a: [0.285, 0.865, 0.008], b: [0.285, 0.6, 0.03] },
  { i: 9, a: [-0.113, 1.5, 0], b: [-0.113, 0.73, 0] },
  { i: 10, a: [-0.113, 0.72, 0], b: [-0.113, 0.035, 0.18] },
  { i: 11, a: [0.116, 1.5, 0], b: [0.116, 0.735, 0] },
  { i: 12, a: [0.116, 0.725, 0], b: [0.116, 0.04, 0.18] },
];

function computeSkin(x: number, y: number, z: number, outIdx: number[], outW: number[]): void {
  const w = new Array<number>(14).fill(0);
  for (const s of WEIGHT_SEGS) {
    const dx = x - s.a[0];
    const dy = y - s.a[1];
    const dz = z - s.a[2];
    const bx = s.b[0] - s.a[0];
    const by = s.b[1] - s.a[1];
    const bz = s.b[2] - s.a[2];
    let h = (dx * bx + dy * by + dz * bz) / (bx * bx + by * by + bz * bz);
    h = h < 0 ? 0 : h > 1 ? 1 : h;
    const qx = dx - bx * h;
    const qy = dy - by * h;
    const qz = dz - bz * h;
    const d = Math.sqrt(qx * qx + qy * qy + qz * qz);
    w[s.i] = 1 / Math.pow(d + 0.022, 3);
  }
  const lx = (x - HEAD_POS[0]) / HEAD_SCALE[0];
  const ly = (y - HEAD_POS[1]) / HEAD_SCALE[1];
  const lz = (z - HEAD_POS[2]) / HEAD_SCALE[2];
  const zf = sstep(ly, -0.165, -0.055) * (1 - sstep(Math.abs(lx), 0.11, 0.17)) * (1 - sstep(-lz, 0.14, 0.2));
  if (zf > 0) {
    const group = w[2] + zf * (w[1] + w[0]);
    w[1] *= 1 - zf;
    w[0] *= 1 - zf;
    const fJaw = sstep(ly, -0.03, -0.078) * sstep(lz, -0.01, 0.035) * (1 - sstep(Math.abs(lx), 0.075, 0.108));
    w[13] = group * fJaw;
    w[2] = group * (1 - fJaw);
  }
  const order = w.map((v, i) => [i, v] as [number, number]).filter((e) => e[1] > 1e-6).sort((a, b) => b[1] - a[1]);
  const top = order.slice(0, 3);
  const sum = top.reduce((acc, e) => acc + e[1], 0) || 1;
  for (let n = 0; n < 3; n++) {
    outIdx[n] = top[n] ? top[n][0] : 0;
    outW[n] = top[n] ? top[n][1] / sum : 0;
  }
}

function sdfGrad(x: number, y: number, z: number, out: V3): number {
  const e = 0.004;
  const gx = bodySdf(x + e, y, z) - bodySdf(x - e, y, z);
  const gy = bodySdf(x, y + e, z) - bodySdf(x, y - e, z);
  const gz = bodySdf(x, y, z + e) - bodySdf(x, y, z - e);
  const l = Math.sqrt(gx * gx + gy * gy + gz * gz) || 1;
  out[0] = gx / l;
  out[1] = gy / l;
  out[2] = gz / l;
  return l / (2 * e);
}

function buildBody(): BodyData {
  if (bodyCache) return bodyCache;
  const SX = Math.ceil((GRID_MAX[0] - GRID_MIN[0]) / VOXEL) + 1;
  const SY = Math.ceil((GRID_MAX[1] - GRID_MIN[1]) / VOXEL) + 1;
  const SZ = Math.ceil((GRID_MAX[2] - GRID_MIN[2]) / VOXEL) + 1;
  const vals = new Float32Array(SX * SY * SZ);
  for (let k = 0; k < SZ; k++) {
    const z = GRID_MIN[2] + k * VOXEL;
    for (let j = 0; j < SY; j++) {
      const y = GRID_MIN[1] + j * VOXEL;
      const row = (k * SY + j) * SX;
      for (let i = 0; i < SX; i++) vals[row + i] = bodySdf(GRID_MIN[0] + i * VOXEL, y, z);
    }
  }
  const CX = SX - 1;
  const CY = SY - 1;
  const CZ = SZ - 1;
  const cellVert = new Int32Array(CX * CY * CZ).fill(-1);
  const pos: number[] = [];
  // Corner order: (di, dj, dk) bits: x=1, y=2, z=4.
  const EDGES: Array<[number, number]> = [
    [0, 1], [2, 3], [4, 5], [6, 7],
    [0, 2], [1, 3], [4, 6], [5, 7],
    [0, 4], [1, 5], [2, 6], [3, 7],
  ];
  const cv = new Float32Array(8);
  for (let k = 0; k < CZ; k++) {
    for (let j = 0; j < CY; j++) {
      for (let i = 0; i < CX; i++) {
        let mask = 0;
        for (let c = 0; c < 8; c++) {
          const v = vals[((k + ((c >> 2) & 1)) * SY + (j + ((c >> 1) & 1))) * SX + (i + (c & 1))];
          cv[c] = v;
          if (v < 0) mask |= 1 << c;
        }
        if (mask === 0 || mask === 255) continue;
        let px = 0;
        let py = 0;
        let pz = 0;
        let n = 0;
        for (const [a, b] of EDGES) {
          const va = cv[a];
          const vb = cv[b];
          if (va < 0 === vb < 0) continue;
          const t = va / (va - vb);
          const ax = a & 1;
          const ay = (a >> 1) & 1;
          const az = (a >> 2) & 1;
          const bx = b & 1;
          const by = (b >> 1) & 1;
          const bz = (b >> 2) & 1;
          px += ax + (bx - ax) * t;
          py += ay + (by - ay) * t;
          pz += az + (bz - az) * t;
          n++;
        }
        const vi = pos.length / 3;
        pos.push(GRID_MIN[0] + (i + px / n) * VOXEL, GRID_MIN[1] + (j + py / n) * VOXEL, GRID_MIN[2] + (k + pz / n) * VOXEL);
        cellVert[(k * CY + j) * CX + i] = vi;
      }
    }
  }
  const vertCount = pos.length / 3;
  const positions = new Float32Array(pos);
  const normals = new Float32Array(vertCount * 3);
  const uvs = new Float32Array(vertCount * 2);
  const colors = new Float32Array(vertCount * 3);
  const skinIndex = new Uint16Array(vertCount * 4);
  const skinWeight = new Float32Array(vertCount * 4);
  const g: V3 = [0, 1, 0];
  const ti: number[] = [0, 0, 0];
  const tw: number[] = [0, 0, 0];
  for (let v = 0; v < vertCount; v++) {
    const x = positions[v * 3];
    const y = positions[v * 3 + 1];
    const z = positions[v * 3 + 2];
    sdfGrad(x, y, z, g);
    normals[v * 3] = g[0];
    normals[v * 3 + 1] = g[1];
    normals[v * 3 + 2] = g[2];
    // Approximate ambient occlusion from the SDF in creases and sockets.
    const o1 = 1 - Math.max(0, Math.min(1, bodySdf(x + g[0] * 0.035, y + g[1] * 0.035, z + g[2] * 0.035) / 0.035));
    const o2 = 1 - Math.max(0, Math.min(1, bodySdf(x + g[0] * 0.09, y + g[1] * 0.09, z + g[2] * 0.09) / 0.09));
    const o3 = 1 - Math.max(0, Math.min(1, bodySdf(x + g[0] * 0.2, y + g[1] * 0.2, z + g[2] * 0.2) / 0.2));
    const ao = Math.max(0.18, 1 - o1 * 0.74 - o2 * 0.42 - o3 * 0.24);
    const blotch = 0.9 + 0.07 * Math.sin(x * 9.1 + y * 5.3) * Math.sin(y * 7.7 + z * 11.3) + 0.04 * Math.sin(z * 17.0 - y * 3.1);
    const cc = Math.min(1, ao * 1.02 + 0.02) * blotch;
    colors[v * 3] = cc * 0.97;
    colors[v * 3 + 1] = cc;
    colors[v * 3 + 2] = cc * 0.985;
    // Box-projected UVs (mottled skin hides the seams).
    const ax = Math.abs(g[0]);
    const ay = Math.abs(g[1]);
    const az = Math.abs(g[2]);
    if (ay >= ax && ay >= az) {
      uvs[v * 2] = x * 1.15 + 0.31;
      uvs[v * 2 + 1] = z * 1.15 + 0.17;
    } else if (ax >= az) {
      uvs[v * 2] = z * 1.15 + 0.53;
      uvs[v * 2 + 1] = y * 1.15;
    } else {
      uvs[v * 2] = x * 1.15 + 0.11;
      uvs[v * 2 + 1] = y * 1.15 + 0.43;
    }
    computeSkin(x, y, z, ti, tw);
    for (let n = 0; n < 3; n++) {
      skinIndex[v * 4 + n] = ti[n];
      skinWeight[v * 4 + n] = tw[n];
    }
  }
  const cidx = (i: number, j: number, k: number): number => cellVert[(k * CY + j) * CX + i];
  const idx: number[] = [];
  const emit = (a: number, b: number, c: number, d: number, ox: number, oy: number, oz: number): void => {
    if (a < 0 || b < 0 || c < 0 || d < 0) return;
    const ax = positions[a * 3];
    const ay = positions[a * 3 + 1];
    const az = positions[a * 3 + 2];
    const ux = positions[b * 3] - ax;
    const uy = positions[b * 3 + 1] - ay;
    const uz = positions[b * 3 + 2] - az;
    const vx = positions[c * 3] - ax;
    const vy = positions[c * 3 + 1] - ay;
    const vz = positions[c * 3 + 2] - az;
    const nx = uy * vz - uz * vy;
    const ny = uz * vx - ux * vz;
    const nz = ux * vy - uy * vx;
    if (nx * ox + ny * oy + nz * oz >= 0) idx.push(a, b, c, a, c, d);
    else idx.push(a, c, b, a, d, c);
  };
  const sgn = (i: number, j: number, k: number): number => vals[(k * SY + j) * SX + i];
  for (let k = 1; k < SZ - 1; k++) {
    for (let j = 1; j < SY - 1; j++) {
      for (let i = 0; i < SX - 1; i++) {
        const s0 = sgn(i, j, k);
        const s1 = sgn(i + 1, j, k);
        if (s0 < 0 === s1 < 0) continue;
        const s = s0 < 0 ? 1 : -1;
        emit(cidx(i, j - 1, k - 1), cidx(i, j, k - 1), cidx(i, j, k), cidx(i, j - 1, k), s, 0, 0);
      }
    }
  }
  for (let k = 1; k < SZ - 1; k++) {
    for (let j = 0; j < SY - 1; j++) {
      for (let i = 1; i < SX - 1; i++) {
        const s0 = sgn(i, j, k);
        const s1 = sgn(i, j + 1, k);
        if (s0 < 0 === s1 < 0) continue;
        const s = s0 < 0 ? 1 : -1;
        emit(cidx(i - 1, j, k - 1), cidx(i - 1, j, k), cidx(i, j, k), cidx(i, j, k - 1), 0, s, 0);
      }
    }
  }
  for (let k = 0; k < SZ - 1; k++) {
    for (let j = 1; j < SY - 1; j++) {
      for (let i = 1; i < SX - 1; i++) {
        const s0 = sgn(i, j, k);
        const s1 = sgn(i, j, k + 1);
        if (s0 < 0 === s1 < 0) continue;
        const s = s0 < 0 ? 1 : -1;
        emit(cidx(i - 1, j - 1, k), cidx(i, j - 1, k), cidx(i, j, k), cidx(i - 1, j, k), 0, 0, s);
      }
    }
  }
  bodyCache = { positions, normals, uvs, colors, skinIndex, skinWeight, indices: new Uint32Array(idx) };
  return bodyCache;
}

// ---------------------------------------------------------------------------
// Procedural skin maps: albedo, bump and wet-patch roughness
// ---------------------------------------------------------------------------

let cachedMaps: { map: THREE.CanvasTexture; bump: THREE.CanvasTexture; rough: THREE.CanvasTexture } | null = null;

function skinMaps(): { map: THREE.CanvasTexture; bump: THREE.CanvasTexture; rough: THREE.CanvasTexture } {
  if (cachedMaps) return cachedMaps;
  const rng = mulberry32(0x571a1);

  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = 'rgb(64,72,70)';
  ctx.fillRect(0, 0, 512, 512);
  const palette: Array<[number, number, number]> = [
    [152, 157, 148],
    [38, 50, 54],
    [88, 102, 97],
    [78, 58, 50],
    [26, 34, 38],
    [166, 169, 156],
  ];
  for (let i = 0; i < 170; i++) {
    const x = rng() * 512;
    const y = rng() * 512;
    const r = 16 + rng() * 120;
    const col = palette[Math.floor(rng() * palette.length)];
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    const a = 0.12 + rng() * 0.26;
    g.addColorStop(0, `rgba(${col[0]},${col[1]},${col[2]},${a})`);
    g.addColorStop(1, `rgba(${col[0]},${col[1]},${col[2]},0)`);
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  // Bruise-like darker patches with a purplish cast.
  for (let i = 0; i < 26; i++) {
    const x = rng() * 512;
    const y = rng() * 512;
    const r = 30 + rng() * 70;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(60,38,48,${0.12 + rng() * 0.12})`);
    g.addColorStop(1, 'rgba(60,38,48,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  for (let i = 0; i < 130; i++) {
    const x = rng() * 512;
    const y = rng() * 512;
    const len = 20 + rng() * 150;
    ctx.strokeStyle = rng() < 0.55 ? `rgba(12,20,22,${0.08 + rng() * 0.16})` : `rgba(140,150,140,${0.04 + rng() * 0.1})`;
    ctx.lineWidth = 1 + rng() * 4;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x + (rng() - 0.5) * 10, y + len * 0.4, x + (rng() - 0.5) * 14, y + len * 0.8, x + (rng() - 0.5) * 8, y + len);
    ctx.stroke();
  }
  for (let i = 0; i < 46; i++) {
    let vx = rng() * 512;
    let vy = rng() * 512;
    const blue = rng() < 0.72;
    ctx.strokeStyle = blue ? `rgba(20,44,58,${0.32 + rng() * 0.3})` : `rgba(74,30,28,${0.24 + rng() * 0.22})`;
    ctx.lineCap = 'round';
    ctx.lineWidth = 1 + rng() * 1.6;
    ctx.beginPath();
    ctx.moveTo(vx, vy);
    const steps = 5 + Math.floor(rng() * 7);
    for (let s = 0; s < steps; s++) {
      vx += (rng() - 0.5) * 34 + 8;
      vy += (rng() - 0.35) * 26;
      ctx.lineTo(vx, vy);
      if (rng() < 0.35) {
        ctx.moveTo(vx, vy);
        ctx.lineTo(vx + (rng() - 0.5) * 26, vy + (rng() - 0.2) * 20);
        ctx.moveTo(vx, vy);
      }
    }
    ctx.stroke();
  }
  for (let i = 0; i < 9000; i++) {
    const x = rng() * 512;
    const y = rng() * 512;
    const dark = rng() < 0.6;
    ctx.fillStyle = dark ? `rgba(8,14,16,${0.08 + rng() * 0.2})` : `rgba(182,190,176,${0.04 + rng() * 0.12})`;
    const s = 0.6 + rng() * 1.7;
    ctx.fillRect(x, y, s, s);
  }
  for (let i = 0; i < 520; i++) {
    const x = rng() * 512;
    const y = rng() * 512;
    ctx.strokeStyle = `rgba(6,12,14,${0.08 + rng() * 0.16})`;
    ctx.lineWidth = 0.7 + rng() * 1.2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (rng() - 0.5) * 22, y + (rng() - 0.5) * 10);
    ctx.stroke();
  }
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.anisotropy = 4;

  // Bump / scar height map.
  const b = document.createElement('canvas');
  b.width = 512;
  b.height = 512;
  const bctx = b.getContext('2d')!;
  bctx.fillStyle = 'rgb(128,128,128)';
  bctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 360; i++) {
    const x = rng() * 512;
    const y = rng() * 512;
    const r = 5 + rng() * 38;
    const g = bctx.createRadialGradient(x, y, 0, x, y, r);
    const v = rng() < 0.5 ? 62 : 196;
    g.addColorStop(0, `rgba(${v},${v},${v},0.22)`);
    g.addColorStop(1, `rgba(${v},${v},${v},0)`);
    bctx.fillStyle = g;
    bctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  for (let i = 0; i < 6000; i++) {
    const x = rng() * 512;
    const y = rng() * 512;
    bctx.fillStyle = rng() < 0.5 ? `rgba(36,36,36,${0.1 + rng() * 0.3})` : `rgba(224,224,224,${0.08 + rng() * 0.22})`;
    const s = 0.8 + rng() * 2.2;
    bctx.fillRect(x, y, s, s);
  }
  for (let i = 0; i < 420; i++) {
    const x = rng() * 512;
    const y = rng() * 512;
    bctx.strokeStyle = `rgba(28,28,28,${0.12 + rng() * 0.3})`;
    bctx.lineWidth = 0.8 + rng();
    bctx.beginPath();
    bctx.moveTo(x, y);
    bctx.lineTo(x + (rng() - 0.5) * 30, y + (rng() - 0.5) * 14);
    bctx.stroke();
  }
  const bump = new THREE.CanvasTexture(b);
  bump.wrapS = bump.wrapT = THREE.RepeatWrapping;

  // Roughness map: mostly dry matte skin with darker wet streaks and droplets (glints).
  const ro = document.createElement('canvas');
  ro.width = 512;
  ro.height = 512;
  const rctx = ro.getContext('2d')!;
  rctx.fillStyle = 'rgb(208,208,208)';
  rctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 80; i++) {
    const x = rng() * 512;
    const y = rng() * 512;
    const r = 14 + rng() * 70;
    const g = rctx.createRadialGradient(x, y, 0, x, y, r);
    const v = 70 + Math.floor(rng() * 40);
    g.addColorStop(0, `rgba(${v},${v},${v},${0.4 + rng() * 0.35})`);
    g.addColorStop(1, `rgba(${v},${v},${v},0)`);
    rctx.fillStyle = g;
    rctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  for (let i = 0; i < 90; i++) {
    const x = rng() * 512;
    const y = rng() * 512;
    const len = 18 + rng() * 120;
    rctx.strokeStyle = `rgba(88,88,88,${0.25 + rng() * 0.3})`;
    rctx.lineWidth = 1 + rng() * 3;
    rctx.beginPath();
    rctx.moveTo(x, y);
    rctx.quadraticCurveTo(x + (rng() - 0.5) * 12, y + len * 0.5, x + (rng() - 0.5) * 8, y + len);
    rctx.stroke();
  }
  for (let i = 0; i < 260; i++) {
    const x = rng() * 512;
    const y = rng() * 512;
    rctx.fillStyle = `rgba(60,60,60,${0.35 + rng() * 0.35})`;
    const s = 1 + rng() * 3.5;
    rctx.beginPath();
    rctx.ellipse(x, y, s, s * 1.4, 0, 0, Math.PI * 2);
    rctx.fill();
  }
  const rough = new THREE.CanvasTexture(ro);
  rough.wrapS = rough.wrapT = THREE.RepeatWrapping;
  cachedMaps = { map, bump, rough };
  return cachedMaps;
}

// ---------------------------------------------------------------------------
// Geometry helpers for accessories (fingers, eyes, teeth)
// ---------------------------------------------------------------------------

function placed(geo: THREE.BufferGeometry, pos: V3, rot: V3 = [0, 0, 0], scale: V3 = [1, 1, 1]): THREE.BufferGeometry {
  const m = new THREE.Matrix4().compose(
    new THREE.Vector3(pos[0], pos[1], pos[2]),
    new THREE.Quaternion().setFromEuler(new THREE.Euler(rot[0], rot[1], rot[2])),
    new THREE.Vector3(scale[0], scale[1], scale[2]),
  );
  geo.applyMatrix4(m);
  return geo;
}
function ell(rx: number, ry: number, rz: number, x: number, y: number, z: number, rot: V3 = [0, 0, 0], seg = 14): THREE.BufferGeometry {
  const g = new THREE.SphereGeometry(1, seg, Math.max(8, Math.round(seg * 0.66)));
  return placed(g, [x, y, z], rot, [rx, ry, rz]);
}
function bone(p0: V3, p1: V3, r0: number, r1: number, radial = 8): THREE.BufferGeometry {
  const a = new THREE.Vector3(p0[0], p0[1], p0[2]);
  const b = new THREE.Vector3(p1[0], p1[1], p1[2]);
  const d = b.clone().sub(a);
  const len = Math.max(0.001, d.length());
  const g = new THREE.CylinderGeometry(r1, r0, len, radial, 2, true);
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  const m = new THREE.Matrix4().compose(a.clone().add(b).multiplyScalar(0.5), q, new THREE.Vector3(1, 1, 1));
  g.applyMatrix4(m);
  return g;
}
function chain(geos: THREE.BufferGeometry[], pts: V3[], radii: number[], radial = 7): void {
  for (let i = 0; i < pts.length - 1; i++) {
    geos.push(bone(pts[i], pts[i + 1], radii[i], radii[i + 1], radial));
    if (i > 0) geos.push(ell(radii[i] * 1.06, radii[i] * 1.06, radii[i] * 1.06, pts[i][0], pts[i][1], pts[i][2], [0, 0, 0], 8));
  }
}
function merge(geos: THREE.BufferGeometry[]): THREE.BufferGeometry {
  if (geos.length === 1) return geos[0];
  const merged = mergeGeometries(geos, false);
  for (const g of geos) g.dispose();
  if (!merged) throw new Error('Still geometry merge failed');
  return merged;
}
function shiftGeo(geo: THREE.BufferGeometry, rest: V3): THREE.BufferGeometry {
  geo.translate(-rest[0], -rest[1], -rest[2]);
  return geo;
}
function withColor(geo: THREE.BufferGeometry, v = 0.9): THREE.BufferGeometry {
  const n = geo.getAttribute('position').count;
  const arr = new Float32Array(n * 3);
  arr.fill(v);
  geo.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  return geo;
}
function hLocal(l: V3): V3 {
  return [HEAD_POS[0] + l[0] * HEAD_SCALE[0], HEAD_POS[1] + l[1] * HEAD_SCALE[1], HEAD_POS[2] + l[2] * HEAD_SCALE[2]];
}

// ---------------------------------------------------------------------------
// Rig construction
// ---------------------------------------------------------------------------

export function createStillRig(seed: number, opts: StillRigOptions = {}): StillRig {
  const rng = mulberry32(seed ^ 0x57a11);
  const density = opts.density ?? 1;
  const maps = skinMaps();
  const body = buildBody();

  const uniforms = {
    uStillTime: { value: 0 },
    uStillShimmer: { value: 0 },
    uStillRim: { value: opts.jumpscare ? 1.15 : 0.95 },
    uStillRimColor: { value: new THREE.Color(0x7fd3e6) },
  };

  const bodyMat = new THREE.MeshPhysicalMaterial({
    map: maps.map,
    bumpMap: maps.bump,
    bumpScale: 0.115,
    roughnessMap: maps.rough,
    roughness: 1.0,
    color: 0xa9b0a9,
    metalness: 0.0,
    specularIntensity: 0.22,
    clearcoat: 0.025,
    clearcoatRoughness: 0.3,
    sheen: 0.0,
    vertexColors: true,
    emissive: new THREE.Color(0x020607),
    emissiveIntensity: 0.35,
  });
  bodyMat.onBeforeCompile = (shader) => {
    const u = shader.uniforms as Record<string, THREE.IUniform>;
    u.uStillTime = uniforms.uStillTime;
    u.uStillShimmer = uniforms.uStillShimmer;
    u.uStillRim = uniforms.uStillRim;
    u.uStillRimColor = uniforms.uStillRimColor;
    shader.vertexShader =
      'uniform float uStillTime;\nuniform float uStillShimmer;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
         float stillN1 = sin(position.x * 23.0 + uStillTime * 2.1) * sin(position.y * 19.0 - uStillTime * 1.7) * sin(position.z * 21.0 + uStillTime * 1.3);
         float stillN2 = sin(position.x * 57.0 - uStillTime * 3.3) * sin(position.y * 49.0 + uStillTime * 2.6);
         transformed += objectNormal * ((stillN1 * 0.014 + stillN2 * 0.005) * (0.4 + uStillShimmer * 1.25));`,
      );
    shader.fragmentShader =
      'uniform float uStillTime;\nuniform float uStillShimmer;\nuniform float uStillRim;\nuniform vec3 uStillRimColor;\n' +
      shader.fragmentShader.replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
         vec3 stillView = normalize(vViewPosition);
         float stillFres = pow(1.0 - clamp(abs(dot(normalize(normal), stillView)), 0.0, 1.0), 3.2);
         float stillScan = 0.84 + 0.16 * sin(stillView.y * 42.0 + uStillTime * 2.6);
         totalEmissiveRadiance += uStillRimColor * stillFres * uStillRim * stillScan * (0.16 + uStillShimmer * 0.13);`,
      );
  };
  bodyMat.customProgramCacheKey = () => 'stillSkinV2';

  const eyeMat = new THREE.MeshStandardMaterial({
    color: 0x9fb4ad,
    roughness: 0.3,
    metalness: 0.05,
    emissive: new THREE.Color(0x78aeb9),
    emissiveIntensity: 0.55,
  });
  const eyeWhiteMat = new THREE.MeshStandardMaterial({
    color: 0x1f2421,
    roughness: 0.6,
    metalness: 0.0,
    emissive: new THREE.Color(0x040708),
    emissiveIntensity: 0.25,
  });
  const voidMat = new THREE.MeshStandardMaterial({ color: 0x030303, roughness: 0.95, metalness: 0.0 });
  const teethMat = new THREE.MeshStandardMaterial({ color: 0x8a846e, roughness: 0.4, metalness: 0.0 });
  const gumMat = new THREE.MeshStandardMaterial({ color: 0x3d2224, roughness: 0.38, metalness: 0.0 });
  const tongueMat = new THREE.MeshStandardMaterial({ color: 0x47282a, roughness: 0.34, metalness: 0.0 });

  const cloudUniforms = {
    uTime: uniforms.uStillTime,
    uOpacity: { value: 0 },
    uColor: { value: new THREE.Color(0x86e8ff) },
    uSize: { value: 0.02 },
    uScale: { value: 480 },
    uShimmer: uniforms.uStillShimmer,
  };
  const cloudMat = new THREE.ShaderMaterial({
    uniforms: cloudUniforms,
    transparent: true,
    depthWrite: false,
    depthTest: true,
    blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `
      attribute float aPhase;
      uniform float uTime;
      uniform float uSize;
      uniform float uScale;
      uniform float uOpacity;
      uniform float uShimmer;
      varying float vA;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
        float tw = 0.55 + 0.45 * sin(uTime * (2.1 + aPhase * 3.2) + aPhase * 41.0);
        float size = uSize * (1.0 + uShimmer * 0.55 * tw) * (0.72 + 0.46 * tw);
        gl_PointSize = clamp(size * uScale / max(0.32, -mv.z), 1.0, 6.5);
        vA = uOpacity * (0.28 + 0.5 * smoothstep(0.35, 1.0, tw));
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      varying float vA;
      void main() {
        vec2 c = gl_PointCoord - 0.5;
        float d = length(c);
        float a = smoothstep(0.5, 0.06, d);
        gl_FragColor = vec4(uColor * (0.85 + 0.35 * (1.0 - d)), a * vA);
      }
    `,
  });

  const root = new THREE.Group();
  root.name = 'TheStill';

  // ---- Skeleton ----
  const master = new THREE.Bone();
  master.name = 'master';
  root.add(master);
  const B = (name: string, parent: THREE.Object3D, pos: V3): THREE.Bone => {
    const b = new THREE.Bone();
    b.name = name;
    b.position.set(pos[0], pos[1], pos[2]);
    parent.add(b);
    return b;
  };
  const torso = B('torso', master, BONE_REST[0]);
  const neck = B('neck', torso, [BONE_REST[1][0] - BONE_REST[0][0], BONE_REST[1][1] - BONE_REST[0][1], BONE_REST[1][2] - BONE_REST[0][2]]);
  const head = B('head', neck, [HEAD_POS[0] - BONE_REST[1][0], HEAD_POS[1] - BONE_REST[1][1], HEAD_POS[2] - BONE_REST[1][2]]);
  const jaw = B('jaw', head, [JAW_REST[0] - HEAD_POS[0], JAW_REST[1] - HEAD_POS[1], JAW_REST[2] - HEAD_POS[2]]);
  const armL = B('armL', torso, [BONE_REST[3][0], BONE_REST[3][1] - BONE_REST[0][1], BONE_REST[3][2]]);
  const elbowL = B('elbowL', armL, [0, -ARM_L.upper, 0]);
  const handL = B('handL', elbowL, [0, -ARM_L.fore, 0.008]);
  const armR = B('armR', torso, [BONE_REST[6][0], BONE_REST[6][1] - BONE_REST[0][1], BONE_REST[6][2]]);
  const elbowR = B('elbowR', armR, [0, -ARM_R.upper, 0]);
  const handR = B('handR', elbowR, [0, -ARM_R.fore, 0.008]);
  const legL = B('legL', master, BONE_REST[9]);
  const kneeL = B('kneeL', legL, [0, -LEG_L.thigh, 0]);
  const legR = B('legR', master, BONE_REST[11]);
  const kneeR = B('kneeR', legR, [0, -LEG_R.thigh, 0]);
  const bones: THREE.Bone[] = [
    torso, neck, head, armL, elbowL, handL, armR, elbowR, handR, legL, kneeL, legR, kneeR, jaw,
  ];

  // ---- Skinned body ----
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(body.positions.slice(), 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(body.normals.slice(), 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(body.uvs.slice(), 2));
  geo.setAttribute('color', new THREE.BufferAttribute(body.colors.slice(), 3));
  geo.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(body.skinIndex.slice(), 4));
  geo.setAttribute('skinWeight', new THREE.Float32BufferAttribute(body.skinWeight.slice(), 4));
  geo.setIndex(new THREE.BufferAttribute(body.indices.slice(), 1));
  const skinned = new THREE.SkinnedMesh(geo, bodyMat);
  skinned.name = 'stillBody';
  skinned.castShadow = true;
  skinned.receiveShadow = true;
  skinned.frustumCulled = false;
  root.add(skinned);
  root.updateMatrixWorld(true);
  const skeleton = new THREE.Skeleton(bones);
  skinned.bind(skeleton);
  const boneInv = skeleton.boneInverses;

  // ---- Fingers (merged tapered segments on each hand bone) ----
  const makeFingers = (a: typeof ARM_L | typeof ARM_R, hand: THREE.Bone): THREE.Mesh => {
    const { sx, side } = a;
    const wristY = a.sy - a.upper - a.fore;
    const geos: THREE.BufferGeometry[] = [];
    const xs = [-0.036, -0.012, 0.012, 0.036];
    xs.forEach((bx, i) => {
      const len = (0.205 + (i === 1 || i === 2 ? 0.035 : 0)) * (0.92 + rng() * 0.18);
      const y0 = wristY - 0.088;
      const pts: V3[] = [
        [sx + bx, y0, 0.014],
        [sx + bx * 1.06, y0 - len * 0.38, 0.032],
        [sx + bx * 1.12, y0 - len * 0.72, 0.05],
        [sx + bx * 1.1 + (rng() - 0.5) * 0.016, y0 - len, 0.03 + (i % 2) * 0.012],
      ];
      chain(geos, pts, [0.015, 0.0125, 0.0105, 0.0072], 7);
    });
    // Thumb on the inner side.
    chain(
      geos,
      [
        [sx - side * 0.032, wristY - 0.03, 0.02],
        [sx - side * 0.07, wristY - 0.085, 0.046],
        [sx - side * 0.086, wristY - 0.14, 0.06],
        [sx - side * 0.078, wristY - 0.185, 0.05],
      ],
      [0.016, 0.013, 0.0105, 0.0074],
      7,
    );
    const merged = merge(geos);
    shiftGeo(merged, BONE_REST[hand === handL ? 5 : 8]);
    withColor(merged, 0.92);
    const mesh = new THREE.Mesh(merged, bodyMat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.frustumCulled = false;
    hand.add(mesh);
    return mesh;
  };
  makeFingers(ARM_L, handL);
  makeFingers(ARM_R, handR);

  // ---- Head accessories: recessed wet eyes, teeth, gums, mouth interior ----
  const eyeL = hLocal([-0.042, 0.076, 0.078]);
  const eyeR = hLocal([0.044, 0.068, 0.076]);
  const eyeGeoParts: { sclera: THREE.BufferGeometry[]; iris: THREE.BufferGeometry[]; pupil: THREE.BufferGeometry[] } = {
    sclera: [],
    iris: [],
    pupil: [],
  };
  const addEye = (c: V3, r: number, irisR: number, look: [number, number]): void => {
    eyeGeoParts.sclera.push(ell(r * 1.08, r * 0.95, r * 0.97, c[0], c[1], c[2]));
    eyeGeoParts.iris.push(ell(irisR, irisR * 1.04, irisR * 0.42, c[0] + look[0], c[1] + look[1], c[2] + r * 0.8, [0, 0, 0], 12));
    eyeGeoParts.pupil.push(ell(irisR * 0.4, irisR * 0.46, irisR * 0.2, c[0] + look[0], c[1] + look[1], c[2] + r * 0.8 + irisR * 0.3, [0, 0, 0], 10));
  };
  addEye(eyeL, 0.018, 0.0076, [0.0015, -0.0005]);
  addEye(eyeR, 0.0158, 0.0064, [-0.001, -0.0012]);
  const attachToBone = (parent: THREE.Bone, boneRest: V3, geos: THREE.BufferGeometry[], mat: THREE.Material, cast = false): THREE.Mesh => {
    const g = merge(geos);
    shiftGeo(g, boneRest);
    const m = new THREE.Mesh(g, mat);
    m.castShadow = cast;
    m.receiveShadow = cast;
    m.frustumCulled = false;
    parent.add(m);
    return m;
  };
  attachToBone(head, HEAD_POS, eyeGeoParts.sclera, eyeWhiteMat);
  attachToBone(head, HEAD_POS, eyeGeoParts.iris, eyeMat);
  attachToBone(head, HEAD_POS, eyeGeoParts.pupil, voidMat);

  // Teeth: rounded irregular teeth in upper (head) and lower (jaw) arcs.
  const buildTeeth = (upper: boolean): THREE.BufferGeometry[] => {
    const out: THREE.BufferGeometry[] = [];
    const n = upper ? 8 : 7;
    for (let i = 0; i < n; i++) {
      const t = (i / (n - 1)) * 2 - 1;
      const lx = t * 0.031;
      const w = upper ? 0.0062 : 0.0054;
      const h = (upper ? 0.0125 : 0.0105) * (0.82 + rng() * 0.36);
      const d = upper ? 0.0068 : 0.006;
      const ly = (upper ? -0.061 : -0.088) + (rng() - 0.5) * 0.004;
      const lz = (upper ? 0.087 : 0.081) - t * t * 0.03;
      const p = hLocal([lx, ly, lz]);
      out.push(ell(w * 1.32, h * 1.08, d * 1.2, p[0], p[1], p[2], [(rng() - 0.5) * 0.25, rng() * 0.6 - 0.3, t * -0.25 + (rng() - 0.5) * 0.2], 8));
    }
    return out;
  };
  attachToBone(head, HEAD_POS, buildTeeth(true), teethMat);
  attachToBone(jaw, JAW_REST, buildTeeth(false), teethMat);

  // Gums and mouth interior.
  const gumsUpper = hLocal([0.002, -0.05, 0.072]);
  const gumsLower = hLocal([0.002, -0.076, 0.068]);
  attachToBone(head, HEAD_POS, [ell(0.05, 0.011, 0.02, gumsUpper[0], gumsUpper[1], gumsUpper[2], [0, 0, 0], 12)], gumMat);
  attachToBone(jaw, JAW_REST, [ell(0.046, 0.01, 0.018, gumsLower[0], gumsLower[1], gumsLower[2], [0, 0, 0], 12)], gumMat);
  const mouthIn = hLocal([0.002, -0.07, 0.058]);
  attachToBone(head, HEAD_POS, [ell(0.044, 0.048, 0.03, mouthIn[0], mouthIn[1], mouthIn[2], [0, 0, 0], 14)], voidMat);
  const tongueP = hLocal([0.002, -0.085, 0.066]);
  attachToBone(jaw, JAW_REST, [ell(0.022, 0.009, 0.036, tongueP[0], tongueP[1], tongueP[2], [0.15, 0, 0], 12)], tongueMat);

  // ---- Surface point clouds, parented to the bone that owns each point ----
  const cloudTotal = Math.round(1250 * density);
  const vcount = body.positions.length / 3;
  const cloudBins: Array<{ pos: number[]; phase: number[] }> = bones.map(() => ({ pos: [], phase: [] }));
  for (let n = 0; n < cloudTotal; n++) {
    const vi = Math.floor(rng() * vcount);
    const x = body.positions[vi * 3];
    const y = body.positions[vi * 3 + 1];
    const z = body.positions[vi * 3 + 2];
    const nx = body.normals[vi * 3];
    const ny = body.normals[vi * 3 + 1];
    const nz = body.normals[vi * 3 + 2];
    const off = 0.012 + rng() * 0.02;
    let wx = x + nx * off;
    let wy = y + ny * off;
    let wz = z + nz * off;
    let bi = body.skinIndex[vi * 4];
    let bw = body.skinWeight[vi * 4];
    if (body.skinWeight[vi * 4 + 1] > bw) {
      bi = body.skinIndex[vi * 4 + 1];
      bw = body.skinWeight[vi * 4 + 1];
    }
    const inv = boneInv[bi];
    const e = inv.elements;
    const lx = e[0] * wx + e[4] * wy + e[8] * wz + e[12];
    const ly = e[1] * wx + e[5] * wy + e[9] * wz + e[13];
    const lz = e[2] * wx + e[6] * wy + e[10] * wz + e[14];
    // Keep only two decimals of precision in the cloud coordinates; the rest is jitter.
    wx = lx;
    wy = ly;
    wz = lz;
    cloudBins[bi].pos.push(wx, wy, wz);
    cloudBins[bi].phase.push(rng());
  }
  bones.forEach((bone, bi) => {
    const bin = cloudBins[bi];
    if (bin.pos.length === 0) return;
    const cg = new THREE.BufferGeometry();
    cg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(bin.pos), 3));
    cg.setAttribute('aPhase', new THREE.BufferAttribute(new Float32Array(bin.phase), 1));
    const pts = new THREE.Points(cg, cloudMat);
    pts.frustumCulled = false;
    pts.renderOrder = 5;
    pts.visible = false;
    bone.add(pts);
  });

  const rig: StillRig = {
    root,
    torso,
    head,
    jaw,
    armL,
    armR,
    elbowL,
    elbowR,
    legL,
    legR,
    kneeL,
    kneeR,
    bodyMat,
    eyeMat,
    cloudMat,
    setTime(now: number) {
      uniforms.uStillTime.value = now;
    },
    setCloud(opacity: number, colorHex: number) {
      const o = Math.max(0, Math.min(1, opacity));
      cloudUniforms.uOpacity.value = o;
      cloudUniforms.uColor.value.setHex(colorHex);
      const show = o > 0.015;
      root.traverse((obj) => {
        if ((obj as THREE.Points).isPoints) (obj as THREE.Points).visible = show;
      });
    },
    setShimmer(v: number) {
      uniforms.uStillShimmer.value = Math.max(0, Math.min(1.5, v));
    },
    setRim(v: number) {
      uniforms.uStillRim.value = v;
    },
    dispose() {
      const geos = new Set<THREE.BufferGeometry>();
      const mats = new Set<THREE.Material>();
      root.traverse((obj) => {
        const m = obj as THREE.Mesh;
        if ((m.isMesh || (obj as THREE.Points).isPoints) && m.geometry) geos.add(m.geometry);
      });
      for (const g of geos) g.dispose();
      for (const m of [bodyMat, eyeMat, eyeWhiteMat, voidMat, teethMat, gumMat, tongueMat, cloudMat]) mats.add(m);
      for (const m of mats) m.dispose();
      skeleton.dispose();
      root.removeFromParent();
    },
  };
  return rig;
}
