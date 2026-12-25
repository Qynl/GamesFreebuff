import { mat3, mat4 } from 'gl-matrix';
import { Shader, basisMat4, hexToLinear, mat4BasisFromY } from '../gl/glutil';
import { clamp, lerp } from './noise';
import { Ride } from './physics';
import { faceForward, faceNormal, facePoint } from './wave';

export interface SurferPart {
  /** Model matrix for the unit ellipsoid. */
  model: mat4;
  tint: [number, number, number];
  mat: [number, number, number]; // spec strength, shininess, rim strength
}

export interface SurferDraw {
  boardModel: mat4;
  parts: SurferPart[];
}

type V3 = [number, number, number];

const COL = {
  wetsuit: hexToLinear('#1d303c'),
  wetsuitLight: hexToLinear('#2c4553'),
  jersey: hexToLinear('#ff9a3e'),
  jerseyDark: hexToLinear('#e2712d'),
  skin: hexToLinear('#c88f68'),
  hair: hexToLinear('#2b1e17'),
  glove: hexToLinear('#0f1a20'),
  stripe: hexToLinear('#7fe3d4'),
};

const matWetsuit: [number, number, number] = [0.35, 26, 0.5];
const matSkin: [number, number, number] = [0.15, 16, 0.4];
const matJersey: [number, number, number] = [0.08, 10, 0.55];
const matBoot: [number, number, number] = [0.15, 14, 0.4];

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
  const wipeT = wipe ? 1 - clamp(ride.wipeTimer / 1.75, 0, 1) : 0;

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

  // Pose parameters.
  const crouch = clamp(0.30 + barrel * 0.26 + (air ? 0.18 : 0) + Math.abs(carve) * 0.14 - clamp((ride.vx - 16) * 0.012, 0, 0.2), 0.16, 0.78);
  const tuck = barrel * 0.55;
  const top = 0.085;

  // Feet planted in a regular stance.
  const frontFoot = W(0.42, top + 0.085, -0.06);
  const backFoot = W(-0.40, top + 0.085, 0.06);
  const frontAnkle = W(0.42, top + 0.20, -0.06);
  const backAnkle = W(-0.40, top + 0.20, 0.06);

  const hipY = top + 0.99 - crouch * 0.24;
  const hipShiftX = carve * 0.07 + tuck * 0.02;
  const hipShiftZ = 0.02 - carve * 0.08 + crouch * 0.04;
  const hip = W(-0.015 + hipShiftX, hipY, hipShiftZ);

  // Knees bend toward the chest side (+z) and stay over the deck.
  const frontKnee = add3(W(0.31 + carve * 0.03, top + 0.57 - crouch * 0.09, 0.08 + crouch * 0.07), [0, -crouch * 0.03, 0]);
  const backKnee = add3(W(-0.30, top + 0.56 - crouch * 0.09, 0.09 + crouch * 0.07), [0, -crouch * 0.03, 0]);

  const shoulderCenter = add3(
    hip,
    D(0.14 - tuck * 0.05 + carve * 0.05, 0.55 - crouch * 0.05 - tuck * 0.06, 0.04 - tuck * 0.03),
  );
  const chest = mix3(hip, shoulderCenter, 0.62);

  // Hips + torso.
  parts.push(part(mat4BasisFromY(mat4.create(), hip, D(0.12, 0.86, 0.1), Rb, 0.155, 0.165, 0.125), COL.wetsuit, matWetsuit));
  parts.push(part(mat4BasisFromY(mat4.create(), chest, sub3(shoulderCenter, hip), Rb, 0.178, 0.31, 0.135), COL.wetsuit, matWetsuit));
  // Saffron jersey vest over the upper torso.
  const vestCenter = add3(mix3(hip, shoulderCenter, 0.76), D(0, 0.0, 0.015));
  parts.push(part(mat4BasisFromY(mat4.create(), vestCenter, sub3(shoulderCenter, hip), Rb, 0.192, 0.20, 0.148), COL.jersey, matJersey));
  // Teal shoulder stripe.
  const stripeCenter = add3(mix3(hip, shoulderCenter, 0.9), D(0, 0.01, 0.005));
  parts.push(part(mat4BasisFromY(mat4.create(), stripeCenter, sub3(shoulderCenter, hip), Rb, 0.197, 0.036, 0.152), COL.stripe, matJersey));

  // Neck + head + hair.
  const neckBase = add3(shoulderCenter, D(0.0, 0.0, 0.0));
  const headCenter = add3(shoulderCenter, D(0.11 - tuck * 0.05, 0.215, 0.05));
  parts.push(part(mat4BasisFromY(mat4.create(), mix3(neckBase, headCenter, 0.5), sub3(headCenter, neckBase), Rb, 0.058, 0.075, 0.058), COL.skin, matSkin));
  parts.push(part(mat4BasisFromY(mat4.create(), headCenter, D(0.08, 0.98, 0.12), Rb, 0.086, 0.108, 0.088), COL.skin, matSkin));
  const hairCenter = add3(headCenter, D(-0.022, 0.035, -0.015));
  parts.push(part(mat4BasisFromY(mat4.create(), hairCenter, D(0.05, 0.98, 0.08), Rb, 0.091, 0.096, 0.092), COL.hair, matWetsuit));

  // Legs.
  parts.push(part(limbMatrix(mat4.create(), hip, frontKnee, 0.095, 0.92, Rb), COL.wetsuit, matWetsuit));
  parts.push(part(limbMatrix(mat4.create(), frontKnee, frontAnkle, 0.075, 0.9, Rb), COL.wetsuit, matWetsuit));
  parts.push(part(limbMatrix(mat4.create(), hip, backKnee, 0.098, 0.92, Rb), COL.wetsuit, matWetsuit));
  parts.push(part(limbMatrix(mat4.create(), backKnee, backAnkle, 0.077, 0.9, Rb), COL.wetsuit, matWetsuit));
  // Teal wetsuit shin panels so the legs read clearly against the dark suit.
  parts.push(part(limbMatrix(mat4.create(), mix3(frontKnee, frontAnkle, 0.30), mix3(frontKnee, frontAnkle, 0.52), 0.079, 0.9, Rb), COL.stripe, matWetsuit));
  parts.push(part(limbMatrix(mat4.create(), mix3(backKnee, backAnkle, 0.30), mix3(backKnee, backAnkle, 0.52), 0.081, 0.9, Rb), COL.stripe, matWetsuit));
  // Booties.
  parts.push(part(mat4BasisFromY(mat4.create(), frontFoot, D(0.95, 0.2, -0.1), Nb, 0.066, 0.14, 0.055), COL.glove, matBoot));
  parts.push(part(mat4BasisFromY(mat4.create(), backFoot, D(0.95, 0.2, 0.1), Nb, 0.068, 0.145, 0.058), COL.glove, matBoot));

  // Arms: lead arm reaches forward for balance; trail arm floats behind.
  const armSwing = air ? Math.sin(_clock * 2.2) * 0.1 : Math.sin(_clock * 1.1) * 0.03;
  const frontShoulder = add3(shoulderCenter, D(0.05, -0.03, -0.165));
  const backShoulder = add3(shoulderCenter, D(-0.04, -0.03, 0.17));

  const reach = lerp(1.0, 0.72, barrel * 0.75) * lerp(1.0, 1.28, air ? 1 : 0);
  const frontHand = add3(
    frontShoulder,
    D(0.50 * reach + carve * 0.06, -0.10 + carve * 0.15 + armSwing, 0.30 + carve * 0.12 - barrel * 0.06),
  );
  const backHand = add3(
    backShoulder,
    D(-0.24 * reach, 0.04 - carve * 0.12 + (air ? -0.25 : 0), 0.50 * reach - carve * 0.15),
  );
  const frontElbow = add3(mix3(frontShoulder, frontHand, 0.5), D(0.02, -0.1, 0.13));
  const backElbow = add3(mix3(backShoulder, backHand, 0.5), D(-0.1, -0.12, 0.14));

  parts.push(part(limbMatrix(mat4.create(), frontShoulder, frontElbow, 0.060, 0.95, Rb), COL.jersey, matJersey));
  parts.push(part(limbMatrix(mat4.create(), frontElbow, frontHand, 0.047, 0.95, Rb), COL.wetsuit, matWetsuit));
  parts.push(part(limbMatrix(mat4.create(), backShoulder, backElbow, 0.062, 0.95, Rb), COL.jerseyDark, matJersey));
  parts.push(part(limbMatrix(mat4.create(), backElbow, backHand, 0.049, 0.95, Rb), COL.wetsuit, matWetsuit));
  parts.push(part(mat4BasisFromY(mat4.create(), frontHand, sub3(frontHand, frontElbow), Nb, 0.052, 0.058, 0.044), COL.skin, matSkin));
  parts.push(part(mat4BasisFromY(mat4.create(), backHand, sub3(backHand, backElbow), Nb, 0.052, 0.058, 0.044), COL.skin, matSkin));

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

  return { boardModel, parts };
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
  shader.f('uEmissive', 0.0).v3('uTint', 1, 1, 1);
  // Board.
  shader.m4('uModel', draw.boardModel);
  mat3.normalFromMat4(normalMat, draw.boardModel);
  shader.m3('uNormalMat', normalMat);
  shader.v3('uMat', 0.95, 64, 0.55);
  gl.bindVertexArray(boardVAO);
  gl.drawElements(gl.TRIANGLES, boardCount, gl.UNSIGNED_INT, 0);

  // Rider parts.
  gl.bindVertexArray(ellipsoidVAO);
  for (const p of draw.parts) {
    shader.m4('uModel', p.model);
    mat3.normalFromMat4(normalMat, p.model);
    shader.m3('uNormalMat', normalMat);
    shader.v3('uTint', p.tint[0], p.tint[1], p.tint[2]);
    shader.v3('uMat', p.mat[0], p.mat[1], p.mat[2]);
    gl.drawElements(gl.TRIANGLES, ellipsoidCount, gl.UNSIGNED_INT, 0);
  }
}


