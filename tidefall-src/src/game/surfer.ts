import { mat3, mat4 } from 'gl-matrix';
import { Shader, basisMat4, hexToLinear, mat4BasisFromY } from '../gl/glutil';
import { clamp, lerp } from './noise';
import { Ride, WIPE_TIME } from './physics';
import { faceForward, faceNormal, facePoint } from './wave';

export interface SurferPart {
  /** Model matrix for the unit ellipsoid. */
  model: mat4;
  tint: [number, number, number];
  mat: [number, number, number]; // spec strength, shininess, rim strength
}

export interface SurferDraw {
  boardModel: mat4;
  shadowModel: mat4;
  parts: SurferPart[];
  root: V3;
  scale: number;
}

type V3 = [number, number, number];

const COL = {
  wetsuit: hexToLinear('#132a37'),
  wetsuitLight: hexToLinear('#21475a'),
  jersey: hexToLinear('#ff6a35'),
  jerseyDark: hexToLinear('#dd4722'),
  skin: hexToLinear('#d69c70'),
  hair: hexToLinear('#2a1d15'),
  glove: hexToLinear('#0c181f'),
  stripe: hexToLinear('#7fe3d4'),
};

const matWetsuit: [number, number, number] = [0.55, 42, 0.65];
const matSkin: [number, number, number] = [0.18, 18, 0.45];
const matJersey: [number, number, number] = [0.10, 12, 0.6];
const matBoot: [number, number, number] = [0.20, 16, 0.45];

const add3 = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const sub3 = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const mul3 = (a: V3, s: number): V3 => [a[0] * s, a[1] * s, a[2] * s];
const mix3 = (a: V3, b: V3, t: number): V3 => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
const len3 = (a: V3): number => Math.hypot(a[0], a[1], a[2]);

function limbMatrix(out: mat4, a: V3, b: V3, r: number, flat: number, hintZ: V3): mat4 {
  const mid = mix3(a, b, 0.5);
  const dir = sub3(b, a);
  const len = Math.max(0.001, len3(dir));
  return mat4BasisFromY(out, mid, dir, hintZ, r, len * 0.5 + r * 0.55, r * flat);
}

function part(model: mat4, tint: V3, mat: [number, number, number]): SurferPart {
  return { model, tint, mat };
}

/**
 * Poses the surfer and board in world space from the ride state.
 * Local board frame: +x nose, +y deck normal, +z rail. Regular stance.
 */
export function computeSurfer(ride: Ride, _clock: number): SurferDraw {
  const parts: SurferPart[] = [];
  const pp = facePoint(ride.xb, ride.d, ride.p);
  const F = faceForward(ride.d, ride.p);
  const N = faceNormal(ride.d, ride.p);
  // Right = F × N (points toward the trough side / camera).
  let R: V3 = [F[1] * N[2] - F[2] * N[1], F[2] * N[0] - F[0] * N[2], F[0] * N[1] - F[1] * N[0]];
  const rl = len3(R) || 1;
  R = mul3(R, 1 / rl);

  const carve = ride.mode === 'ride' ? clamp(ride.vp / 0.42, -1, 1) : 0;
  const barrel = ride.inBarrel ? ride.barrel : 0;
  const air = ride.mode === 'air';
  const wipe = ride.mode === 'wipe';
  const wipeT = wipe ? 1 - clamp(ride.wipeTimer / WIPE_TIME, 0, 1) : 0;

  // Bank the board into the turn, pitch it with trim, and spin it in the air.
  let roll = carve * 0.42 + Math.sin(_clock * 1.3) * 0.015;
  let pitch = -carve * 0.06 + (air ? -0.1 + clamp(ride.vy * 0.015, -0.22, 0.18) : 0);
  let yaw = -carve * 0.1;
  if (barrel > 0.2) roll += -0.08 * barrel;
  if (air) yaw += ride.spin;
  if (wipe) {
    yaw += ride.spin;
    roll += wipeT * ride.wipeSpin * 1.4;
    pitch += wipeT * 0.9;
  }

  // Build the board basis: yaw around N, then pitch around R, then roll around F.
  const rotAround = (v: V3, axis: V3, ang: number): V3 => {
    const c = Math.cos(ang);
    const s = Math.sin(ang);
    const d = v[0] * axis[0] + v[1] * axis[1] + v[2] * axis[2];
    const cx = axis[1] * v[2] - axis[2] * v[1];
    const cy = axis[2] * v[0] - axis[0] * v[2];
    const cz = axis[0] * v[1] - axis[1] * v[0];
    return [
      v[0] * c + cx * s + axis[0] * d * (1 - c),
      v[1] * c + cy * s + axis[1] * d * (1 - c),
      v[2] * c + cz * s + axis[2] * d * (1 - c),
    ];
  };
  let Fb = rotAround(F, N, yaw);
  let Nb = rotAround(N, N, yaw);
  let Rb = rotAround(R, N, yaw);
  Fb = rotAround(Fb, Rb, pitch);
  Nb = rotAround(Nb, Rb, pitch);
  Rb = rotAround(Rb, Fb, roll);
  Nb = rotAround(Nb, Fb, roll);

  // Root position: above the surface, plus air height, plus a little sink at wipeout.
  const sink = wipe ? Math.sin(wipeT * Math.PI) * 0.55 : 0;
  const root: V3 = [
    pp[0],
    pp[1] + 0.05 + ride.airY - sink,
    pp[2],
  ];
  const boardModel = mat4.create();
  basisMat4(boardModel, root, Fb, Nb, Rb, 1, 1, 1);

  // Soft contact shadow on the water, lying in the surface tangent plane.
  const shOrigin: V3 = [pp[0] + N[0] * 0.055, pp[1] + N[1] * 0.055, pp[2] + N[2] * 0.055];
  const shrink = clamp(1 - Math.max(0, ride.airY) * 0.14, 0.45, 1);
  const shadowModel = mat4.fromValues(
    Fb[0] * 1.55 * shrink, Fb[1] * 1.55 * shrink, Fb[2] * 1.55 * shrink, 0,
    N[0], N[1], N[2], 0,
    Rb[0] * 0.68 * shrink, Rb[1] * 0.68 * shrink, Rb[2] * 0.68 * shrink, 0,
    shOrigin[0], shOrigin[1], shOrigin[2], 1,
  );

  // Helpers to map board-local points to world.
  const W = (lx: number, ly: number, lz: number): V3 => [
    root[0] + Fb[0] * lx + Nb[0] * ly + Rb[0] * lz,
    root[1] + Fb[1] * lx + Nb[1] * ly + Rb[1] * lz,
    root[2] + Fb[2] * lx + Nb[2] * ly + Rb[2] * lz,
  ];
  // Direction helper in board space (no translation).
  const D = (lx: number, ly: number, lz: number): V3 => [
    Fb[0] * lx + Nb[0] * ly + Rb[0] * lz,
    Fb[1] * lx + Nb[1] * ly + Rb[1] * lz,
    Fb[2] * lx + Nb[2] * ly + Rb[2] * lz,
  ];

  // Pose parameters: athletic crouch, chest over the front knee, not a lunge.
  const crouch = clamp(0.24 + barrel * 0.26 + (air ? 0.16 : 0) + Math.abs(carve) * 0.13 - clamp((ride.vx - 16) * 0.012, 0, 0.2), 0.14, 0.74);
  const tuck = barrel * 0.55;
  const top = 0.085;

  // Wide regular stance, feet across the stringer.
  const frontFoot = W(0.46, top + 0.085, -0.07);
  const backFoot = W(-0.44, top + 0.085, 0.07);
  const frontAnkle = W(0.46, top + 0.20, -0.07);
  const backAnkle = W(-0.44, top + 0.20, 0.07);

  const hipY = top + 1.02 - crouch * 0.30;
  const hipShiftX = carve * 0.08 + tuck * 0.02 - 0.02;
  const hipShiftZ = 0.03 - carve * 0.10 + crouch * 0.06;
  const hip = W(hipShiftX, hipY, hipShiftZ);

  // Knees drive over the toes (+z) and stay low.
  const frontKnee = add3(W(0.35 + carve * 0.04, top + 0.49 - crouch * 0.10, 0.17 + crouch * 0.08), [0, -crouch * 0.03, 0]);
  const backKnee = add3(W(-0.33, top + 0.48 - crouch * 0.10, 0.18 + crouch * 0.08), [0, -crouch * 0.03, 0]);

  const shoulderCenter = add3(
    hip,
    D(0.11 - tuck * 0.06 + carve * 0.06, 0.63 - crouch * 0.07 - tuck * 0.08, 0.05 - tuck * 0.02 - Math.abs(carve) * 0.03),
  );
  const chest = mix3(hip, shoulderCenter, 0.60);

  // Hips + torso.
  parts.push(part(mat4BasisFromY(mat4.create(), hip, D(0.12, 0.86, 0.1), Rb, 0.146, 0.160, 0.120), COL.wetsuit, matWetsuit));
  parts.push(part(mat4BasisFromY(mat4.create(), chest, sub3(shoulderCenter, hip), Rb, 0.170, 0.30, 0.128), COL.wetsuit, matWetsuit));
  // Coral jersey vest over the upper torso.
  const vestCenter = add3(mix3(hip, shoulderCenter, 0.76), D(0, 0.0, 0.015));
  parts.push(part(mat4BasisFromY(mat4.create(), vestCenter, sub3(shoulderCenter, hip), Rb, 0.186, 0.205, 0.142), COL.jersey, matJersey));
  // Neck + head + hair, eyes down the line.
  const neckBase = add3(shoulderCenter, D(0.0, 0.0, 0.0));
  const headCenter = add3(shoulderCenter, D(0.17 - tuck * 0.04, 0.19, 0.02));
  parts.push(part(mat4BasisFromY(mat4.create(), mix3(neckBase, headCenter, 0.5), sub3(headCenter, neckBase), Rb, 0.052, 0.070, 0.052), COL.skin, matSkin));
  parts.push(part(mat4BasisFromY(mat4.create(), headCenter, D(0.08, 0.98, 0.12), Rb, 0.084, 0.106, 0.086), COL.skin, matSkin));
  // Hair is a low cap on the crown and back of the head, leaving the face clear.
  const hairCenter = add3(headCenter, D(-0.030, 0.040, -0.014));
  parts.push(part(mat4BasisFromY(mat4.create(), hairCenter, D(0.05, 0.98, 0.08), Rb, 0.083, 0.056, 0.083), COL.hair, matWetsuit));
  // Shoulder caps smooth the sleeve joints.
  parts.push(part(mat4BasisFromY(mat4.create(), add3(shoulderCenter, D(0.07, -0.03, -0.15)), Nb, Rb, 0.062, 0.060, 0.060), COL.jersey, matJersey));
  parts.push(part(mat4BasisFromY(mat4.create(), add3(shoulderCenter, D(-0.03, -0.03, 0.155)), Nb, Rb, 0.064, 0.060, 0.060), COL.jerseyDark, matJersey));

  // Legs, leaner and overlapping at the knees.
  parts.push(part(limbMatrix(mat4.create(), hip, frontKnee, 0.086, 0.92, Rb), COL.wetsuit, matWetsuit));
  parts.push(part(limbMatrix(mat4.create(), frontKnee, frontAnkle, 0.066, 0.9, Rb), COL.wetsuit, matWetsuit));
  parts.push(part(limbMatrix(mat4.create(), hip, backKnee, 0.088, 0.92, Rb), COL.wetsuit, matWetsuit));
  parts.push(part(limbMatrix(mat4.create(), backKnee, backAnkle, 0.068, 0.9, Rb), COL.wetsuit, matWetsuit));
  // Subtle teal calf panels that read as wetsuit seams, not straps.
  parts.push(part(limbMatrix(mat4.create(), mix3(frontKnee, frontAnkle, 0.50), mix3(frontKnee, frontAnkle, 0.60), 0.068, 0.9, Rb), COL.wetsuitLight, matWetsuit));
  parts.push(part(limbMatrix(mat4.create(), mix3(backKnee, backAnkle, 0.50), mix3(backKnee, backAnkle, 0.60), 0.070, 0.9, Rb), COL.wetsuitLight, matWetsuit));
  // Booties.
  parts.push(part(mat4BasisFromY(mat4.create(), frontFoot, D(0.95, 0.2, -0.1), Nb, 0.066, 0.14, 0.055), COL.glove, matBoot));
  parts.push(part(mat4BasisFromY(mat4.create(), backFoot, D(0.95, 0.2, 0.1), Nb, 0.068, 0.145, 0.058), COL.glove, matBoot));

  // Arms: lead arm reaches forward down the face; trail arm floats behind.
  const armSwing = air ? Math.sin(_clock * 2.2) * 0.1 : Math.sin(_clock * 1.1) * 0.03;
  const frontShoulder = add3(shoulderCenter, D(0.07, -0.03, -0.155));
  const backShoulder = add3(shoulderCenter, D(-0.03, -0.03, 0.160));

  const reach = lerp(1.0, 0.76, barrel * 0.75) * (air ? 1.22 : 1.0);
  // Wide balance: lead arm reaches down the line, trail arm opens behind.
  const frontHand = add3(
    frontShoulder,
    D(0.70 * reach + carve * 0.08, 0.04 + carve * 0.16 + armSwing, 0.22 + carve * 0.10 - barrel * 0.05),
  );
  const backHand = add3(
    backShoulder,
    D(-0.52 * reach, 0.14 - carve * 0.14 + armSwing * 0.6 + (air ? -0.20 : 0), 0.30 * reach - carve * 0.10),
  );
  const frontElbow = add3(mix3(frontShoulder, frontHand, 0.5), D(0.02, -0.12, 0.10));
  const backElbow = add3(mix3(backShoulder, backHand, 0.5), D(-0.10, -0.12, 0.10));

  parts.push(part(limbMatrix(mat4.create(), frontShoulder, frontElbow, 0.058, 0.95, Rb), COL.jersey, matJersey));
  parts.push(part(limbMatrix(mat4.create(), frontElbow, frontHand, 0.045, 0.95, Rb), COL.wetsuit, matWetsuit));
  parts.push(part(limbMatrix(mat4.create(), backShoulder, backElbow, 0.060, 0.95, Rb), COL.jerseyDark, matJersey));
  parts.push(part(limbMatrix(mat4.create(), backElbow, backHand, 0.047, 0.95, Rb), COL.wetsuit, matWetsuit));
  parts.push(part(mat4BasisFromY(mat4.create(), frontHand, sub3(frontHand, frontElbow), Nb, 0.050, 0.056, 0.043), COL.skin, matSkin));
  parts.push(part(mat4BasisFromY(mat4.create(), backHand, sub3(backHand, backElbow), Nb, 0.050, 0.056, 0.043), COL.skin, matSkin));

  // Wipeout: throw the arms loose.
  if (wipe) {
    const flail = Math.sin(_clock * 13.0 + wipeT * 8.0) * 0.25;
    for (let i = parts.length - 6; i < parts.length; i++) {
      const m = parts[i].model;
      m[12] += flail * Fb[0] * 0.4;
      m[13] += flail * 0.25;
      m[14] += flail * Fb[2] * 0.4;
    }
  }

  return { boardModel, shadowModel, parts, root, scale: 1.1 };
}

export function drawSurfer(
  gl: WebGL2RenderingContext,
  shader: Shader,
  ellipsoidVAO: WebGLVertexArrayObject,
  ellipsoidCount: number,
  boardVAO: WebGLVertexArrayObject,
  boardCount: number,
  draw: SurferDraw,
): void {
  const normalMat = mat3.create();
  // Grow the rider a little about its feet so it reads clearly on a huge wave.
  const grow = mat4.create();
  if (draw.scale !== 1) {
    mat4.translate(grow, grow, draw.root);
    mat4.scale(grow, grow, [draw.scale, draw.scale, draw.scale]);
    mat4.translate(grow, grow, [-draw.root[0], -draw.root[1], -draw.root[2]]);
    mat4.multiply(draw.boardModel, grow, draw.boardModel);
  }
  shader.f('uEmissive', 0.0).v3('uTint', 1, 1, 1);
  // Board.
  shader.m4('uModel', draw.boardModel);
  mat3.normalFromMat4(normalMat, draw.boardModel);
  shader.m3('uNormalMat', normalMat);
  shader.v3('uMat', 0.85, 72, 0.50);
  gl.bindVertexArray(boardVAO);
  gl.drawElements(gl.TRIANGLES, boardCount, gl.UNSIGNED_INT, 0);

  // Rider parts.
  gl.bindVertexArray(ellipsoidVAO);
  for (const p of draw.parts) {
    const model = draw.scale !== 1 ? mat4.multiply(mat4.create(), grow, p.model) : p.model;
    shader.m4('uModel', model);
    mat3.normalFromMat4(normalMat, model);
    shader.m3('uNormalMat', normalMat);
    shader.v3('uTint', p.tint[0], p.tint[1], p.tint[2]);
    shader.v3('uMat', p.mat[0], p.mat[1], p.mat[2]);
    gl.drawElements(gl.TRIANGLES, ellipsoidCount, gl.UNSIGNED_INT, 0);
  }
}



/**
 * Poses the same rider on the open sea for free roam: board on the swell,
 * knees soft, weight leaning into the turn.
 * World frame: +x right, +y up, +z toward the viewer.
 */
export function computeFreeSurfer(
  x: number,
  baseY: number,
  z: number,
  heading: number,
  pitch: number,
  roll: number,
  lean: number,
  speedK: number,
  clock: number,
): SurferDraw {
  const parts: SurferPart[] = [];
  const cp = Math.cos(pitch);
  const F: V3 = [Math.cos(heading) * cp, Math.sin(pitch), Math.sin(heading) * cp];
  // Right vector before roll: F x up.
  const R0: V3 = [-F[2], 0, F[0]];
  const r0l = Math.hypot(R0[0], R0[1], R0[2]) || 1;
  R0[0] /= r0l;
  R0[1] /= r0l;
  R0[2] /= r0l;
  // Level normal: R0 x F.
  const N0: V3 = [R0[1] * F[2] - R0[2] * F[1], R0[2] * F[0] - R0[0] * F[2], R0[0] * F[1] - R0[1] * F[0]];
  const cr = Math.cos(roll);
  const sr = Math.sin(roll);
  const N: V3 = [N0[0] * cr + R0[0] * sr, N0[1] * cr + R0[1] * sr, N0[2] * cr + R0[2] * sr];
  const R: V3 = [R0[0] * cr - N0[0] * sr, R0[1] * cr - N0[1] * sr, R0[2] * cr - N0[2] * sr];

  const root: V3 = [x, baseY + 0.06, z];
  const boardModel = mat4.create();
  basisMat4(boardModel, root, F, N, R, 1, 1, 1);

  // Soft contact shadow floating just above the water on the swell plane.
  const shOrigin: V3 = [x, baseY + 0.075, z];
  const shadowModel = mat4.fromValues(
    F[0] * 1.55, 0, F[2] * 1.55, 0,
    0, 1, 0, 0,
    R0[0] * 0.68, 0, R0[2] * 0.68, 0,
    shOrigin[0], shOrigin[1], shOrigin[2], 1,
  );

  const W = (lx: number, ly: number, lz: number): V3 => [
    root[0] + F[0] * lx + N[0] * ly + R[0] * lz,
    root[1] + F[1] * lx + N[1] * ly + R[1] * lz,
    root[2] + F[2] * lx + N[2] * ly + R[2] * lz,
  ];
  const D = (lx: number, ly: number, lz: number): V3 => [
    F[0] * lx + N[0] * ly + R[0] * lz,
    F[1] * lx + N[1] * ly + R[1] * lz,
    F[2] * lx + N[2] * ly + R[2] * lz,
  ];

  const carve = clamp(lean, -1, 1);
  const crouch = clamp(0.30 + speedK * 0.14 + Math.abs(carve) * 0.10, 0.2, 0.56);
  const top = 0.085;

  // Surf stance: front foot forward on the stringer, back foot on the tail pad.
  const frontFoot = W(0.46, top + 0.085, -0.07);
  const backFoot = W(-0.44, top + 0.085, 0.07);
  const frontAnkle = W(0.46, top + 0.20, -0.07);
  const backAnkle = W(-0.44, top + 0.20, 0.07);

  const hipY = top + 1.0 - crouch * 0.30;
  const hip = W(-0.02 + carve * 0.08, hipY, 0.06 - carve * 0.12 + crouch * 0.04);

  const frontKnee = add3(W(0.34 + carve * 0.04, top + 0.48 - crouch * 0.10, 0.19 + crouch * 0.08), [0, -crouch * 0.03, 0]);
  const backKnee = add3(W(-0.33, top + 0.47 - crouch * 0.10, 0.19 + crouch * 0.08), [0, -crouch * 0.03, 0]);

  const shoulderCenter = add3(
    hip,
    D(0.12 + carve * 0.08, 0.62 - crouch * 0.07, 0.06 - Math.abs(carve) * 0.03),
  );
  const chest = mix3(hip, shoulderCenter, 0.60);

  parts.push(part(mat4BasisFromY(mat4.create(), hip, D(0.12, 0.86, 0.1), R, 0.146, 0.160, 0.120), COL.wetsuit, matWetsuit));
  parts.push(part(mat4BasisFromY(mat4.create(), chest, sub3(shoulderCenter, hip), R, 0.170, 0.30, 0.128), COL.wetsuit, matWetsuit));
  const vestCenter = add3(mix3(hip, shoulderCenter, 0.76), D(0, 0.0, 0.015));
  parts.push(part(mat4BasisFromY(mat4.create(), vestCenter, sub3(shoulderCenter, hip), R, 0.186, 0.205, 0.142), COL.jersey, matJersey));
  const headCenter = add3(shoulderCenter, D(0.16, 0.19, 0.02));
  parts.push(part(mat4BasisFromY(mat4.create(), mix3(shoulderCenter, headCenter, 0.5), sub3(headCenter, shoulderCenter), R, 0.052, 0.070, 0.052), COL.skin, matSkin));
  parts.push(part(mat4BasisFromY(mat4.create(), headCenter, D(0.08, 0.98, 0.12), R, 0.084, 0.106, 0.086), COL.skin, matSkin));
  const hairCenter = add3(headCenter, D(-0.030, 0.040, -0.014));
  parts.push(part(mat4BasisFromY(mat4.create(), hairCenter, D(0.05, 0.98, 0.08), R, 0.083, 0.056, 0.083), COL.hair, matWetsuit));
  parts.push(part(mat4BasisFromY(mat4.create(), add3(shoulderCenter, D(0.07, -0.03, -0.15)), N, R, 0.062, 0.060, 0.060), COL.jersey, matJersey));
  parts.push(part(mat4BasisFromY(mat4.create(), add3(shoulderCenter, D(-0.03, -0.03, 0.155)), N, R, 0.064, 0.060, 0.060), COL.jerseyDark, matJersey));

  parts.push(part(limbMatrix(mat4.create(), hip, frontKnee, 0.086, 0.92, R), COL.wetsuit, matWetsuit));
  parts.push(part(limbMatrix(mat4.create(), frontKnee, frontAnkle, 0.066, 0.9, R), COL.wetsuit, matWetsuit));
  parts.push(part(limbMatrix(mat4.create(), hip, backKnee, 0.088, 0.92, R), COL.wetsuit, matWetsuit));
  parts.push(part(limbMatrix(mat4.create(), backKnee, backAnkle, 0.068, 0.9, R), COL.wetsuit, matWetsuit));
  parts.push(part(limbMatrix(mat4.create(), mix3(frontKnee, frontAnkle, 0.50), mix3(frontKnee, frontAnkle, 0.60), 0.068, 0.9, R), COL.wetsuitLight, matWetsuit));
  parts.push(part(limbMatrix(mat4.create(), mix3(backKnee, backAnkle, 0.50), mix3(backKnee, backAnkle, 0.60), 0.070, 0.9, R), COL.wetsuitLight, matWetsuit));
  parts.push(part(mat4BasisFromY(mat4.create(), frontFoot, D(0.95, 0.2, -0.1), N, 0.066, 0.14, 0.055), COL.glove, matBoot));
  parts.push(part(mat4BasisFromY(mat4.create(), backFoot, D(0.95, 0.2, 0.1), N, 0.068, 0.145, 0.058), COL.glove, matBoot));

  // Arms out for balance, swaying with the swell.
  const armSwing = Math.sin(clock * 1.4) * 0.04 + Math.sin(clock * 0.6 + 1.0) * 0.03;
  const frontShoulder = add3(shoulderCenter, D(0.07, -0.03, -0.155));
  const backShoulder = add3(shoulderCenter, D(-0.03, -0.03, 0.160));
  const frontHand = add3(frontShoulder, D(0.58 + carve * 0.10, 0.02 + armSwing, 0.26 + carve * 0.12));
  const backHand = add3(backShoulder, D(-0.44, 0.10 + armSwing * 0.6, 0.32 - carve * 0.10));
  const frontElbow = add3(mix3(frontShoulder, frontHand, 0.5), D(0.02, -0.12, 0.10));
  const backElbow = add3(mix3(backShoulder, backHand, 0.5), D(-0.10, -0.12, 0.10));
  parts.push(part(limbMatrix(mat4.create(), frontShoulder, frontElbow, 0.058, 0.95, R), COL.jersey, matJersey));
  parts.push(part(limbMatrix(mat4.create(), frontElbow, frontHand, 0.045, 0.95, R), COL.wetsuit, matWetsuit));
  parts.push(part(limbMatrix(mat4.create(), backShoulder, backElbow, 0.060, 0.95, R), COL.jerseyDark, matJersey));
  parts.push(part(limbMatrix(mat4.create(), backElbow, backHand, 0.047, 0.95, R), COL.wetsuit, matWetsuit));
  parts.push(part(mat4BasisFromY(mat4.create(), frontHand, sub3(frontHand, frontElbow), N, 0.050, 0.056, 0.043), COL.skin, matSkin));
  parts.push(part(mat4BasisFromY(mat4.create(), backHand, sub3(backHand, backElbow), N, 0.050, 0.056, 0.043), COL.skin, matSkin));

  return { boardModel, shadowModel, parts, root, scale: 1.15 };
}
