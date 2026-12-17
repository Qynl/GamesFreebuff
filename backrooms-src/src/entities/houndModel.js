import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { clamp, lerp, damp, TAU, mulberry32 } from '../core/utils.js';

// ---------------------------------------------------------------------------
// Entity 8 — "Hound". A procedurally built, IK-driven quadruped: a starved,
// hairless, mottled hound with a deep chest, tucked waist, digitigrade hind
// legs, canine skull, torn ears, wet eyes and a ragged mane of matted locks.
// Every mesh and texture is generated in-browser; no external model is loaded.
// ---------------------------------------------------------------------------

const UP = new THREE.Vector3(0, 1, 0);
const BODY_Y = 0.95;
const BODY_Z = -0.08;
const PAW_SOLE = 0.078;

// Scratch objects (no per-frame allocation).
const _vA = new THREE.Vector3();
const _vT = new THREE.Vector3();
const _vD = new THREE.Vector3();
const _vP = new THREE.Vector3();
const _vB = new THREE.Vector3();
const _vE = new THREE.Vector3();
const _vN = new THREE.Vector3();
const _v1 = new THREE.Vector3();
const _v2 = new THREE.Vector3();
const _qBody = new THREE.Quaternion();
const _qU = new THREE.Quaternion();
const _qL = new THREE.Quaternion();

// ---- anatomy tables (body-local: +Z forward, +Y up, spine centre at y=0) ----

const TORSO_ST = [
  { z: -0.585, y: 0.030, rx: 0.070, top: 0.050, bot: 0.045 },
  { z: -0.540, y: 0.025, rx: 0.125, top: 0.085, bot: 0.080 },
  { z: -0.440, y: 0.015, rx: 0.172, top: 0.118, bot: 0.105 },
  { z: -0.320, y: 0.005, rx: 0.160, top: 0.110, bot: 0.100 },
  { z: -0.200, y: -0.005, rx: 0.130, top: 0.085, bot: 0.085 },
  { z: -0.100, y: -0.010, rx: 0.128, top: 0.085, bot: 0.100 },
  { z: 0.020, y: -0.010, rx: 0.165, top: 0.108, bot: 0.155 },
  { z: 0.140, y: -0.005, rx: 0.198, top: 0.130, bot: 0.215 },
  { z: 0.250, y: 0.005, rx: 0.195, top: 0.145, bot: 0.205 },
  { z: 0.340, y: 0.020, rx: 0.160, top: 0.130, bot: 0.155 },
  { z: 0.410, y: 0.040, rx: 0.120, top: 0.100, bot: 0.115 },
  { z: 0.450, y: 0.050, rx: 0.095, top: 0.085, bot: 0.095 },
];

const NECK_ST = [
  { z: 0.000, y: 0.000, rx: 0.095, top: 0.085, bot: 0.095 },
  { z: 0.100, y: 0.005, rx: 0.092, top: 0.078, bot: 0.095 },
  { z: 0.220, y: 0.010, rx: 0.084, top: 0.070, bot: 0.085 },
  { z: 0.330, y: 0.012, rx: 0.078, top: 0.064, bot: 0.076 },
  { z: 0.420, y: 0.015, rx: 0.070, top: 0.058, bot: 0.064 },
];

const HEAD_ST = [
  { z: -0.160, y: 0.010, rx: 0.050, top: 0.040, bot: 0.045 },
  { z: -0.100, y: 0.012, rx: 0.084, top: 0.072, bot: 0.068 },
  { z: -0.020, y: 0.012, rx: 0.098, top: 0.082, bot: 0.072 },
  { z: 0.050, y: 0.004, rx: 0.094, top: 0.072, bot: 0.062 },
  { z: 0.110, y: -0.004, rx: 0.076, top: 0.056, bot: 0.052 },
  { z: 0.190, y: -0.010, rx: 0.056, top: 0.038, bot: 0.040 },
  { z: 0.280, y: -0.014, rx: 0.047, top: 0.031, bot: 0.032 },
  { z: 0.370, y: -0.018, rx: 0.040, top: 0.025, bot: 0.026 },
  { z: 0.425, y: -0.020, rx: 0.030, top: 0.019, bot: 0.017 },
];

const JAW_ST = [
  { z: -0.045, y: -0.022, rx: 0.074, top: 0.026, bot: 0.030 },
  { z: 0.000, y: -0.034, rx: 0.076, top: 0.024, bot: 0.034 },
  { z: 0.080, y: -0.044, rx: 0.064, top: 0.020, bot: 0.030 },
  { z: 0.170, y: -0.050, rx: 0.052, top: 0.017, bot: 0.026 },
  { z: 0.260, y: -0.054, rx: 0.042, top: 0.015, bot: 0.023 },
  { z: 0.330, y: -0.054, rx: 0.031, top: 0.012, bot: 0.019 },
  { z: 0.360, y: -0.054, rx: 0.020, top: 0.008, bot: 0.012 },
];

function surfAt(stations, z) {
  if (z <= stations[0].z) return stations[0];
  const last = stations[stations.length - 1];
  if (z >= last.z) return last;
  for (let i = 0; i < stations.length - 1; i++) {
    const a = stations[i], b = stations[i + 1];
    if (z >= a.z && z <= b.z) {
      const t = (z - a.z) / (b.z - a.z);
      return {
        z, y: lerp(a.y, b.y, t), rx: lerp(a.rx, b.rx, t),
        top: lerp(a.top, b.top, t), bot: lerp(a.bot, b.bot, t),
      };
    }
  }
  return last;
}

// ---- geometry helpers ------------------------------------------------------

function merge(geos) {
  const list = geos.filter(Boolean);
  if (!list.length) return null;
  const m = mergeGeometries(list, false);
  if (!m) throw new Error('hound geometry merge failed');
  m.computeBoundingSphere();
  return m;
}

function ellipsoid(pos, scale, seg = 12, rot = null) {
  const g = new THREE.SphereGeometry(1, seg, Math.max(7, Math.round(seg * 0.7)));
  g.scale(scale[0], scale[1], scale[2]);
  if (rot) {
    if (rot[0]) g.rotateX(rot[0]);
    if (rot[1]) g.rotateY(rot[1]);
    if (rot[2]) g.rotateZ(rot[2]);
  }
  g.translate(pos[0], pos[1], pos[2]);
  return g;
}

function cr(p0, p1, p2, p3, t) {
  const t2 = t * t, t3 = t2 * t;
  return 0.5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (-p0 + 3 * p1 - 3 * p2 + p3) * t3);
}

// Smooth lofted tube along +Z through elliptical cross-sections. `bot` is the
// downward extent (positive number), `top` the upward extent.
function loft(stations, radial = 18, sub = 3, { capStart = true, capEnd = true, vScale = 1 } = {}) {
  const keys = ['z', 'y', 'rx', 'top', 'bot'];
  const rings = [];
  for (let i = 0; i < stations.length - 1; i++) {
    const s0 = stations[Math.max(0, i - 1)];
    const s1 = stations[i];
    const s2 = stations[i + 1];
    const s3 = stations[Math.min(stations.length - 1, i + 2)];
    for (let k = 0; k < sub; k++) {
      const t = k / sub;
      const st = {};
      for (const key of keys) {
        const d = s1[key] ?? 0;
        const a = s0[key] ?? d, b = d, c = s2[key] ?? b, e = s3[key] ?? c;
        st[key] = cr(a, b, c, e, t);
      }
      rings.push(st);
    }
  }
  rings.push({ ...stations[stations.length - 1] });
  const R = radial;
  const n = rings.length;
  const pos = [], uv = [], idx = [];
  for (let j = 0; j < n; j++) {
    const st = rings[j];
    for (let k = 0; k < R; k++) {
      const a = (k / R) * TAU;
      const ca = Math.cos(a), sa = Math.sin(a);
      const px = Math.sign(ca) * Math.pow(Math.abs(ca), 0.92) * Math.max(0.001, st.rx);
      const py = st.y + (sa >= 0
        ? Math.pow(sa, 0.92) * Math.max(0.001, st.top)
        : -Math.pow(-sa, 0.92) * Math.max(0.001, st.bot));
      pos.push(px, py, st.z);
      uv.push(k / R, (j / (n - 1)) * vScale);
    }
  }
  for (let j = 0; j < n - 1; j++) {
    for (let k = 0; k < R; k++) {
      const k1 = (k + 1) % R;
      const a = j * R + k, b = j * R + k1, c = (j + 1) * R + k, d = (j + 1) * R + k1;
      idx.push(a, b, c, b, d, c);
    }
  }
  if (capStart) {
    const st = rings[0];
    const ci = pos.length / 3;
    pos.push(0, st.y, st.z);
    uv.push(0.5, 0);
    for (let k = 0; k < R; k++) idx.push(ci, (k + 1) % R, k);
  }
  if (capEnd) {
    const st = rings[n - 1];
    const ci = pos.length / 3;
    pos.push(0, st.y, st.z);
    uv.push(0.5, 1);
    const off = (n - 1) * R;
    for (let k = 0; k < R; k++) idx.push(ci, off + k, off + ((k + 1) % R));
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

// Tapered prism along a polyline (used for hair locks, teeth, claws).
function prismGeo(points, radii, sides = 4) {
  const pos = [], uv = [], idx = [];
  const R = sides;
  const n = points.length;
  const T = new THREE.Vector3(), U = new THREE.Vector3(), W = new THREE.Vector3(), ref = new THREE.Vector3();
  for (let j = 0; j < n; j++) {
    const p = points[j];
    const pa = points[Math.max(0, j - 1)], pb = points[Math.min(n - 1, j + 1)];
    T.copy(pb).sub(pa);
    if (T.lengthSq() < 1e-10) T.set(0, 1, 0);
    T.normalize();
    ref.set(0, 1, 0);
    if (Math.abs(T.y) > 0.92) ref.set(1, 0, 0);
    U.crossVectors(ref, T);
    if (U.lengthSq() < 1e-8) U.set(1, 0, 0);
    U.normalize();
    W.crossVectors(T, U).normalize();
    const r = Math.max(0.0008, radii[j]);
    for (let k = 0; k < R; k++) {
      const a = (k / R) * TAU;
      const ca = Math.cos(a) * r, sa = Math.sin(a) * r;
      pos.push(p.x + U.x * ca + W.x * sa, p.y + U.y * ca + W.y * sa, p.z + U.z * ca + W.z * sa);
      uv.push(k / R, j / (n - 1));
    }
  }
  for (let j = 0; j < n - 1; j++) {
    for (let k = 0; k < R; k++) {
      const k1 = (k + 1) % R;
      const a = j * R + k, b = j * R + k1, c = (j + 1) * R + k, d = (j + 1) * R + k1;
      idx.push(a, b, c, b, d, c);
    }
  }
  const c0 = pos.length / 3;
  pos.push(points[0].x, points[0].y, points[0].z);
  uv.push(0.5, 0);
  for (let k = 0; k < R; k++) idx.push(c0, (k + 1) % R, k);
  const c1 = pos.length / 3;
  const pn = points[n - 1];
  pos.push(pn.x, pn.y, pn.z);
  uv.push(0.5, 1);
  const off = (n - 1) * R;
  for (let k = 0; k < R; k++) idx.push(c1, off + k, off + ((k + 1) % R));
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

// A hanging lock of matted hair. `nx, nz` is the outward direction from the
// skin; the lock arcs out, then falls under gravity and drifts back.
function strand(out, rx, ry, rz, nx, nz, len, r0, opts = {}) {
  const { hang = 0.92, back = 0.22, curl = 0.3, wave = 0.0, phase = 0, flip = 1 } = opts;
  const olen = Math.hypot(nx, nz) || 1;
  const ux = nx / olen, uz = nz / olen;
  const root = new THREE.Vector3(rx, ry, rz);
  const ctrl = new THREE.Vector3(
    rx + ux * len * 0.20,
    ry + flip * len * (0.03 - hang * 0.20),
    rz + uz * len * 0.20 - len * back * 0.20
  );
  const end = new THREE.Vector3(
    rx + ux * len * (0.15 + curl * 0.16) + Math.sin(phase) * wave * len,
    ry - flip * len * hang,
    rz + uz * len * (0.15 + curl * 0.16) - len * back + Math.cos(phase) * wave * len
  );
  const pts = [], radii = [];
  const N = 6;
  for (let i = 0; i < N; i++) {
    const t = i / (N - 1);
    const a = (1 - t) * (1 - t), b = 2 * (1 - t) * t, c = t * t;
    pts.push(new THREE.Vector3(
      a * root.x + b * ctrl.x + c * end.x,
      a * root.y + b * ctrl.y + c * end.y,
      a * root.z + b * ctrl.z + c * end.z
    ));
    radii.push(r0 * Math.pow(1 - t, 0.72) * (1 + 0.18 * Math.sin(t * 9 + phase)) + 0.0012);
  }
  out.push(prismGeo(pts, radii, 3));
}

// Curved tooth or claw growing from `base` along `dir`.
function tooth(out, bx, by, bz, dx, dy, dz, len, r0, cx, cy, cz, sides = 5) {
  const dl = Math.hypot(dx, dy, dz) || 1;
  dx /= dl; dy /= dl; dz /= dl;
  const pts = [], radii = [];
  const N = 5;
  for (let i = 0; i < N; i++) {
    const t = i / (N - 1);
    pts.push(new THREE.Vector3(bx + dx * len * t + cx * t * t, by + dy * len * t + cy * t * t, bz + dz * len * t + cz * t * t));
    radii.push(r0 * Math.pow(1 - t, 0.82) + 0.0006);
  }
  out.push(prismGeo(pts, radii, sides));
}

// Tapered limb bone along +Y from 0..len, with a muscle bulge and slight bow.
function limbBone(len, r0, rMid, r1, { bulge = 0, bow = 0 } = {}) {
  const st = [
    { z: 0.0, y: 0, rx: r0 * 0.92, top: r0 * 0.92, bot: r0 * 0.92 },
    { z: len * 0.12, y: bow * 0.35, rx: r0, top: r0, bot: r0 },
    { z: len * 0.38, y: bow * 0.9, rx: rMid, top: rMid, bot: rMid },
    { z: len * 0.62, y: bow, rx: lerp(rMid, r1, 0.35) * (1 + bulge), top: lerp(rMid, r1, 0.35) * (1 + bulge), bot: lerp(rMid, r1, 0.35) * (1 + bulge) },
    { z: len * 0.86, y: bow * 0.45, rx: lerp(rMid, r1, 0.8), top: lerp(rMid, r1, 0.8), bot: lerp(rMid, r1, 0.8) },
    { z: len, y: 0, rx: r1 * 0.86, top: r1 * 0.86, bot: r1 * 0.86 },
  ];
  const g = loft(st, 10, 2, { vScale: 1.6 });
  g.rotateX(-Math.PI / 2);
  return g;
}

function tubeBetween(a, b, r0, rMid, r1) {
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length();
  dir.multiplyScalar(1 / len);
  const g = limbBone(len, r0, rMid, r1);
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(UP, dir));
  g.translate(a.x, a.y, a.z);
  return g;
}

// Canine paw in ankle-local space: origin at the ankle joint, toes toward +Z,
// sole at y = -PAW_SOLE.
function buildPaw() {
  const skin = [], claws = [];
  skin.push(ellipsoid([0, -0.050, 0.032], [0.050, 0.030, 0.068], 10));
  skin.push(ellipsoid([0, -0.056, -0.012], [0.038, 0.024, 0.044], 9));
  const toes = [[-0.040, -0.40, 0.92], [-0.014, -0.14, 1.0], [0.014, 0.14, 1.0], [0.040, 0.40, 0.92]];
  for (const [tx, ang, lk] of toes) {
    const sx = Math.sin(ang), cz = Math.cos(ang);
    const bz = 0.068;
    skin.push(ellipsoid([tx * 0.78, -0.044, bz - 0.006], [0.019, 0.024, 0.034], 8, [0.25, -ang, 0]));
    const mx = tx + sx * 0.032 * lk, mz = bz + cz * 0.040 * lk;
    skin.push(ellipsoid([mx, -0.050, mz], [0.017, 0.020, 0.030], 8, [0.2, -ang * 1.1, 0]));
    const tipX = tx + sx * 0.072 * lk, tipZ = bz + cz * 0.085 * lk;
    skin.push(ellipsoid([tipX, -0.058, tipZ - 0.014], [0.015, 0.016, 0.025], 8, [0.35, -ang * 1.2, 0]));
    tooth(claws, tipX - sx * 0.004, -0.050, tipZ - 0.006, sx * 0.55 * lk, -0.30, cz * 0.85, 0.058, 0.0105, sx * 0.02, -0.014, -0.02, 5);
  }
  return { skin: merge(skin), claws: merge(claws) };
}

// ---------------------------------------------------------------------------

export class HoundModel {
  constructor(textures) {
    const tx = textures.hound;
    this.seed = 3.17;
    this.phase = 0;
    this.time = 0;
    this.cur = { rear: 0, jaw: 0.16, headYaw: 0, headPitch: 0.12, lunge: 0 };
    this.twitch = 0;

    this.materials = {
      skin: new THREE.MeshStandardMaterial({
        map: tx.skinAlbedo,
        normalMap: tx.skinNormal,
        roughnessMap: tx.skinRough,
        roughness: 0.92,
        metalness: 0.0,
        normalScale: new THREE.Vector2(1.45, 1.45),
        envMapIntensity: 0.6,
        color: 0xffffff,
      }),
      gum: new THREE.MeshStandardMaterial({ color: 0x3e0d11, roughness: 0.32, metalness: 0.0 }),
      mouth: new THREE.MeshStandardMaterial({ color: 0x0b0203, roughness: 0.45, metalness: 0.0 }),
      tongue: new THREE.MeshStandardMaterial({ color: 0x4a1a1f, roughness: 0.28, metalness: 0.0 }),
      teeth: new THREE.MeshStandardMaterial({ color: 0xd6c9a4, roughness: 0.24, metalness: 0.0, envMapIntensity: 0.9 }),
      claw: new THREE.MeshStandardMaterial({ color: 0x0c0a08, roughness: 0.3, metalness: 0.0 }),
      nose: new THREE.MeshStandardMaterial({ color: 0x0d0b0a, roughness: 0.22, metalness: 0.0 }),
      innerEar: new THREE.MeshStandardMaterial({ color: 0x241413, roughness: 0.65, metalness: 0.0 }),
      hair: new THREE.MeshStandardMaterial({ color: 0x100d0b, roughness: 0.36, metalness: 0.0, envMapIntensity: 0.55 }),
      sclera: new THREE.MeshStandardMaterial({ color: 0x3a2c20, roughness: 0.12, metalness: 0.0 }),
      iris: new THREE.MeshStandardMaterial({ color: 0xf0dfa6, emissive: 0xe2bb66, emissiveIntensity: 1.5, roughness: 0.16, metalness: 0.0 }),
      pupil: new THREE.MeshStandardMaterial({ color: 0x020202, roughness: 0.08, metalness: 0.0 }),
      socket: new THREE.MeshStandardMaterial({ color: 0x060303, roughness: 0.8, metalness: 0.0 }),
    };
    this.salivaMat = new THREE.MeshStandardMaterial({
      color: 0xcfc9b4, roughness: 0.12, metalness: 0.0, transparent: true, opacity: 0.42, depthWrite: false,
    });

    this.root = new THREE.Group();
    this.root.name = 'hound';
    this.root.visible = false;
    this.root.scale.setScalar(1.08);

    this.bodyRig = new THREE.Group();
    this.bodyRig.position.set(0, BODY_Y, BODY_Z);
    this.root.add(this.bodyRig);

    this._buildTorso();
    this._buildNeckHead();
    this._buildTail();
    this._buildLimbs();
    this._buildShadow();
  }

  _mesh(geo, mat, name = '') {
    const m = new THREE.Mesh(geo, mat);
    m.name = name;
    return m;
  }

  // ---- torso, ribs, spine and the matted dorsal mane -----------------------

  _buildTorso() {
    const M = this.materials;
    const parts = [];
    parts.push(loft(TORSO_ST, 22, 3, { vScale: 2.2 }));

    for (const s of [-1, 1]) {
      // shoulder muscle mass and hip/haunch mass
      parts.push(ellipsoid([s * 0.155, -0.115, 0.205], [0.085, 0.145, 0.115], 12, [0.25, 0, s * 0.1]));
      parts.push(ellipsoid([s * 0.135, 0.005, -0.40], [0.060, 0.115, 0.135], 12, [-0.25, 0, s * -0.08]));
      // iliac crest (hip bone) pushing through the hide
      parts.push(ellipsoid([s * 0.125, 0.095, -0.40], [0.036, 0.042, 0.075], 9, [-0.2, s * 0.25, 0]));
    }

    // Starved rib arches pushing through the flanks.
    for (let r = 0; r < 5; r++) {
      const z = 0.015 + r * 0.052;
      for (const s of [-1, 1]) {
        const pts = [
          new THREE.Vector3(s * 0.045, 0.115 - r * 0.004, z - 0.03),
          new THREE.Vector3(s * 0.145, 0.108 - r * 0.004, z - 0.012),
          new THREE.Vector3(s * 0.202 - r * 0.004, 0.045, z + 0.012),
          new THREE.Vector3(s * 0.208 - r * 0.006, -0.035, z + 0.022),
          new THREE.Vector3(s * 0.165, -0.118 + r * 0.014, z + 0.02),
          new THREE.Vector3(s * 0.085, -0.168 + r * 0.022, z + 0.008),
        ];
        parts.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 12, 0.0115, 5, false));
      }
    }
    // Sternum keel.
    for (let i = 0; i < 5; i++) {
      parts.push(ellipsoid([0, -0.196 + Math.abs(i - 1.5) * 0.012, 0.04 + i * 0.045], [0.03, 0.022, 0.036], 8));
    }
    // Vertebrae knobs along the spine.
    for (let i = 0; i < 13; i++) {
      const t = i / 12;
      const z = lerp(0.36, -0.50, t);
      const st = surfAt(TORSO_ST, z);
      const s = 0.026 + 0.006 * Math.sin(t * Math.PI);
      parts.push(ellipsoid([0, st.y + st.top - 0.006, z], [s * 0.72, s * 1.15, s * 1.25], 7, [0.15, 0, 0]));
    }
    this.bodyRig.add(this._mesh(merge(parts), M.skin, 'torso'));

    // Ragged mane: dense over the withers and shoulders, thinning to the rump.
    const hair = [];
    const rng = mulberry32(8842);
    for (let i = 0; i < 16; i++) {
      const z = 0.37 - i * 0.041;
      const st = surfAt(TORSO_ST, z);
      const lenBase = 0.14 + 0.18 * Math.exp(-Math.pow((z - 0.15) / 0.26, 2));
      for (const [off, lk, r0] of [[0.015, 1.0, 0.017], [0.045, 0.88, 0.015], [0.075, 0.72, 0.013], [0.105, 0.52, 0.011]]) {
        for (const s of [-1, 1]) {
          const len = lenBase * lk * (0.82 + rng() * 0.36);
          const rx = s * off;
          const ry = st.y + st.top * Math.sqrt(Math.max(0.05, 1 - Math.pow(off / (st.rx * 1.25), 2))) - 0.004;
          strand(hair, rx, ry, z + (rng() - 0.5) * 0.02, s * (0.55 + rng() * 0.25), 0.02 - rng() * 0.12, len, r0, {
            hang: 0.97, back: 0.20 + rng() * 0.1, curl: 0.25 + rng() * 0.2, wave: 0.05, phase: rng() * TAU,
          });
        }
      }
    }
    // Sparse flank and rump wisps.
    for (let i = 0; i < 12; i++) {
      const z = lerp(0.30, -0.46, rng());
      const st = surfAt(TORSO_ST, z);
      for (const s of [-1, 1]) {
        if (rng() < 0.35) continue;
        const len = 0.08 + rng() * 0.10;
        strand(hair, s * (0.14 + rng() * 0.04), st.y + st.top * 0.25 - rng() * 0.05, z, s, 0.02, len, 0.014, {
          hang: 0.85, back: 0.15, curl: 0.2, phase: rng() * TAU,
        });
      }
    }
    // Chest and belly wisps.
    for (let i = 0; i < 8; i++) {
      const s = i % 2 ? 1 : -1;
      const z = 0.06 + rng() * 0.24;
      const st = surfAt(TORSO_ST, z);
      strand(hair, s * (0.06 + rng() * 0.06), st.y - st.bot + 0.02, z, s * 0.35, 0.25, 0.07 + rng() * 0.07, 0.012, {
        hang: 1.0, back: 0.3, phase: rng() * TAU,
      });
    }
    // Shoulder and haunch tufts.
    for (const s of [-1, 1]) {
      for (let i = 0; i < 5; i++) {
        const z = 0.16 + i * 0.035;
        strand(hair, s * 0.205, 0.03 - i * 0.012, z, s, -0.1, 0.13 + rng() * 0.11, 0.02, {
          hang: 0.95, back: 0.18, curl: 0.3, phase: rng() * TAU,
        });
      }
      for (let i = 0; i < 3; i++) {
        strand(hair, s * 0.155, 0.02, -0.34 - i * 0.05, s * 0.9, -0.35, 0.12 + rng() * 0.08, 0.018, {
          hang: 0.9, back: 0.3, phase: rng() * TAU,
        });
      }
    }
    this.bodyHairGroup = new THREE.Group();
    this.bodyHairGroup.add(this._mesh(merge(hair), M.hair, 'bodyHair'));
    this.bodyRig.add(this.bodyHairGroup);
  }

  // ---- neck, skull, jaws, eyes, ears, teeth and saliva ---------------------

  _buildNeckHead() {
    const M = this.materials;
    this.neckRig = new THREE.Group();
    this.neckRig.position.set(0, 0.05, 0.42);
    this.bodyRig.add(this.neckRig);
    this.neckRig.add(this._mesh(loft(NECK_ST, 18, 3, { vScale: 1.6 }), M.skin, 'neck'));

    // Nape knuckles.
    const knobs = [];
    for (let i = 0; i < 6; i++) {
      const z = 0.04 + i * 0.065;
      const st = surfAt(NECK_ST, z);
      knobs.push(ellipsoid([0, st.y + st.top - 0.004, z], [0.022, 0.028, 0.03], 7));
    }
    this.neckRig.add(this._mesh(merge(knobs), M.skin, 'neckKnobs'));

    // Matted mane hanging down both sides of the neck.
    const neckHair = [];
    const rng = mulberry32(5521);
    for (let i = 0; i < 9; i++) {
      const z = 0.03 + i * 0.043;
      const st = surfAt(NECK_ST, z);
      for (const [x, lk] of [[0.025, 1.0], [0.060, 0.86], [0.085, 0.66]]) {
        for (const s of [-1, 1]) {
          const len = (0.17 + 0.11 * Math.sin((i / 8) * Math.PI)) * lk * (0.8 + rng() * 0.4);
          const ry = st.y + st.top * Math.sqrt(Math.max(0.05, 1 - Math.pow(x / (st.rx * 1.2), 2))) - 0.004;
          strand(neckHair, s * x, ry, z, s * (0.9 + rng() * 0.2), -0.15, len, 0.019 * lk + 0.004, {
            hang: 0.95, back: 0.22, curl: 0.3, phase: rng() * TAU,
          });
        }
      }
    }
    for (let i = 0; i < 5; i++) {
      const s = i % 2 ? 1 : -1;
      strand(neckHair, s * 0.035, -0.075, 0.08 + i * 0.055, s * 0.3, 0.15, 0.10 + rng() * 0.08, 0.014, {
        hang: 1.0, back: 0.28, phase: rng() * TAU,
      });
    }
    this.neckRig.add(this._mesh(merge(neckHair), M.hair, 'neckHair'));

    // ---- skull ----
    this.headRig = new THREE.Group();
    this.headRig.position.set(0, 0.02, 0.40);
    this.neckRig.add(this.headRig);

    const headParts = [loft(HEAD_ST, 22, 3, { vScale: 1.8 })];
    for (const s of [-1, 1]) {
      // heavy brow ridge
      headParts.push(ellipsoid([s * 0.058, 0.060, 0.080], [0.047, 0.020, 0.048], 10, [0.18, 0, s * -0.26]));
      // zygomatic arch
      const arch = new THREE.CatmullRomCurve3([
        new THREE.Vector3(s * 0.088, -0.014, 0.035),
        new THREE.Vector3(s * 0.102, 0.000, 0.075),
        new THREE.Vector3(s * 0.082, 0.002, 0.112),
      ]);
      headParts.push(new THREE.TubeGeometry(arch, 8, 0.016, 6, false));
      // masseter / cheek
      headParts.push(ellipsoid([s * 0.082, -0.034, 0.030], [0.032, 0.055, 0.080], 10, [-0.2, 0, s * 0.08]));
      // upper lip flap
      headParts.push(ellipsoid([s * 0.044, -0.036, 0.30], [0.010, 0.020, 0.095], 8, [-0.15, 0, 0]));
    }
    this.headRig.add(this._mesh(merge(headParts), M.skin, 'headSkin'));

    // nose leather and nostrils
    this.headRig.add(this._mesh(ellipsoid([0, -0.012, 0.429], [0.026, 0.018, 0.016], 12), M.nose, 'nose'));
    const nostrils = [];
    for (const s of [-1, 1]) nostrils.push(ellipsoid([s * 0.012, -0.011, 0.442], [0.006, 0.007, 0.004], 7));
    this.headRig.add(this._mesh(merge(nostrils), M.pupil, 'nostrils'));

    // ---- eyes: deep-set, wet, pale amber with a pinprick pupil ----
    this.eyeRigs = [];
    for (const s of [-1, 1]) {
      const rig = new THREE.Group();
      rig.position.set(s * 0.068, 0.022, 0.126);
      rig.rotation.y = s * 0.38;
      rig.add(this._mesh(ellipsoid([0, 0, -0.010], [0.034, 0.032, 0.018], 10), M.socket, 'socket'));
      rig.add(this._mesh(ellipsoid([0, 0, 0], [0.025, 0.025, 0.024], 14), M.sclera, 'sclera'));
      const iris = this._mesh(new THREE.SphereGeometry(0.017, 14, 10), M.iris, 'iris');
      iris.position.set(0, 0, 0.021);
      iris.scale.set(1, 1, 0.4);
      rig.add(iris);
      const pupil = this._mesh(new THREE.SphereGeometry(0.0082, 10, 8), M.pupil, 'pupil');
      pupil.position.set(0, 0, 0.0268);
      pupil.scale.set(0.62, 1, 0.3);
      rig.add(pupil);
      rig.add(this._mesh(ellipsoid([0, 0.0195, 0.009], [0.030, 0.008, 0.018], 10), M.skin, 'lidU'));
      rig.add(this._mesh(ellipsoid([0, -0.0205, 0.008], [0.029, 0.007, 0.016], 10), M.skin, 'lidL'));
      this.headRig.add(rig);
      this.eyeRigs.push(rig);
    }

    // ---- torn ears, pinned back ----
    this.earRigs = [];
    for (const s of [-1, 1]) {
      const rig = new THREE.Group();
      rig.position.set(s * 0.072, 0.070, -0.035);
      rig.rotation.order = 'YXZ';
      rig.rotation.set(-2.05, s * 0.42, s * -0.22);
      const len = s < 0 ? 0.155 : 0.122;
      const ear = loft([
        { z: 0.0, y: 0, rx: 0.016, top: 0.052, bot: 0.052 },
        { z: 0.04, y: 0, rx: 0.013, top: 0.046, bot: 0.040 },
        { z: 0.09, y: 0, rx: 0.009, top: 0.026, bot: 0.022 },
        { z: len * 0.98, y: 0, rx: 0.004, top: 0.008, bot: 0.006 },
        { z: len, y: 0, rx: 0.002, top: 0.003, bot: 0.003 },
      ], 8, 2, {});
      rig.add(this._mesh(ear, M.skin, 'ear'));
      rig.add(this._mesh(ellipsoid([0, 0.004, 0.045], [0.012, 0.030, 0.055], 8), M.innerEar, 'innerEar'));
      this.headRig.add(rig);
      this.earRigs.push(rig);
    }

    // ---- upper gums and teeth ----
    this.headRig.add(this._mesh(ellipsoid([0, -0.040, 0.255], [0.048, 0.015, 0.165], 12), M.gum, 'upperGum'));
    const upperTeeth = [];
    for (let i = 0; i < 6; i++) {
      const a = (i - 2.5) / 2.5;
      const x = a * 0.0285;
      const z = 0.408 - Math.abs(a) * 0.02;
      tooth(upperTeeth, x, -0.043, z, a * 0.18, -1, 0.04, 0.022 + (i === 0 || i === 5 ? 0.004 : 0), 0.0052, -a * 0.002, 0.0, -0.006, 5);
    }
    for (const s of [-1, 1]) {
      tooth(upperTeeth, s * 0.040, -0.041, 0.352, s * 0.12, -1, 0.02, 0.078, 0.0125, -s * 0.008, 0.0, -0.018, 6);
    }
    const upperMolars = [[0.046, 0.312, 0.040, 0.0095], [0.052, 0.268, 0.037, 0.0105], [0.055, 0.224, 0.032, 0.0105], [0.055, 0.182, 0.026, 0.010], [0.052, 0.146, 0.020, 0.009]];
    for (const s of [-1, 1]) {
      for (let i = 0; i < upperMolars.length; i++) {
        const [x, z, len, r] = upperMolars[i];
        const broken = (s > 0 && i === 2) ? 0.55 : 1;
        tooth(upperTeeth, s * x, -0.040, z, s * 0.26, -1, -0.06, len * broken, r, -s * 0.004, 0.0, -0.008, 5);
      }
    }
    this.headRig.add(this._mesh(merge(upperTeeth), M.teeth, 'upperTeeth'));

    // dark throat behind the teeth
    const throat = merge([
      ellipsoid([0, -0.055, 0.08], [0.052, 0.070, 0.11], 10),
      ellipsoid([0, -0.058, 0.20], [0.036, 0.030, 0.12], 10),
    ]);
    this.headRig.add(this._mesh(throat, M.mouth, 'throat'));

    // ---- lower jaw ----
    this.jawRig = new THREE.Group();
    this.jawRig.position.set(0, -0.022, 0.005);
    this.headRig.add(this.jawRig);
    const jawSkin = [loft(JAW_ST, 18, 3, { vScale: 1.6 })];
    for (const s of [-1, 1]) {
      const pts = [
        new THREE.Vector3(s * 0.066, -0.020, -0.03),
        new THREE.Vector3(s * 0.068, -0.050, 0.035),
        new THREE.Vector3(s * 0.058, -0.060, 0.12),
        new THREE.Vector3(s * 0.044, -0.064, 0.22),
        new THREE.Vector3(s * 0.028, -0.062, 0.32),
      ];
      jawSkin.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 10, 0.013, 6, false));
    }
    jawSkin.push(ellipsoid([0, -0.058, 0.345], [0.028, 0.018, 0.03], 9));
    this.jawRig.add(this._mesh(merge(jawSkin), M.skin, 'jawSkin'));
    this.jawRig.add(this._mesh(ellipsoid([0, -0.036, 0.16], [0.048, 0.013, 0.18], 12), M.gum, 'lowerGum'));
    this.jawRig.add(this._mesh(ellipsoid([0, -0.040, 0.10], [0.044, 0.015, 0.14], 10), M.mouth, 'jawCavity'));

    const lowerTeeth = [];
    for (let i = 0; i < 6; i++) {
      const a = (i - 2.5) / 2.5;
      const x = a * 0.0245;
      const z = 0.342 - Math.abs(a) * 0.018;
      tooth(lowerTeeth, x, -0.034, z, a * 0.16, 1, 0.04, 0.018 + (i === 0 || i === 5 ? 0.003 : 0), 0.0046, -a * 0.002, 0.0, -0.004, 5);
    }
    for (const s of [-1, 1]) {
      tooth(lowerTeeth, s * 0.033, -0.033, 0.330, s * 0.10, 1, 0.10, 0.064, 0.011, s * 0.002, 0.0, -0.012, 6);
    }
    const lowerMolars = [[0.040, 0.262, 0.032, 0.009], [0.046, 0.220, 0.030, 0.010], [0.050, 0.178, 0.026, 0.010], [0.050, 0.136, 0.021, 0.009], [0.047, 0.100, 0.016, 0.008]];
    for (const s of [-1, 1]) {
      for (let i = 0; i < lowerMolars.length; i++) {
        const [x, z, len, r] = lowerMolars[i];
        tooth(lowerTeeth, s * x, -0.034, z, s * 0.2, 1, -0.05, len, r, -s * 0.004, 0.0, 0.006, 5);
      }
    }
    this.jawRig.add(this._mesh(merge(lowerTeeth), M.teeth, 'lowerTeeth'));

    // tongue
    this.tongueRig = new THREE.Group();
    this.tongueRig.position.set(0, -0.041, 0.06);
    this.jawRig.add(this.tongueRig);
    const tongue = loft([
      { z: 0.0, y: 0.0, rx: 0.020, top: 0.010, bot: 0.010 },
      { z: 0.06, y: 0.004, rx: 0.026, top: 0.012, bot: 0.010 },
      { z: 0.13, y: 0.006, rx: 0.025, top: 0.011, bot: 0.009 },
      { z: 0.20, y: 0.006, rx: 0.019, top: 0.009, bot: 0.007 },
      { z: 0.25, y: 0.004, rx: 0.009, top: 0.006, bot: 0.004 },
    ], 10, 2, {});
    this.tongueRig.add(this._mesh(tongue, M.tongue, 'tongue'));

    // saliva threads stretched between the jaws
    this.saliva = [];
    const salivaGeo = new THREE.CylinderGeometry(0.0022, 0.0034, 1, 5, 1, true);
    const salivaDefs = [
      { u: [0.034, -0.046, 0.30], l: [0.030, -0.040, 0.29] },
      { u: [-0.026, -0.046, 0.335], l: [-0.022, -0.040, 0.31] },
      { u: [0.046, -0.044, 0.24], l: [0.041, -0.038, 0.235] },
      { u: [-0.048, -0.044, 0.22], l: [-0.042, -0.038, 0.21] },
    ];
    for (const sd of salivaDefs) {
      const m = new THREE.Mesh(salivaGeo, this.salivaMat);
      m.visible = false;
      m.frustumCulled = false;
      m.renderOrder = 4;
      this.headRig.add(m);
      this.saliva.push({ mesh: m, u: new THREE.Vector3(...sd.u), l: new THREE.Vector3(...sd.l) });
    }

    // ---- wet crest and cheek mane on the skull ----
    const headHair = [];
    const hrng = mulberry32(3341);
    for (let i = 0; i < 10; i++) {
      const t = i / 9;
      const z = lerp(0.09, -0.10, t);
      const st = surfAt(HEAD_ST, z);
      const x = (i % 2 ? 1 : -1) * (0.012 + hrng() * 0.022);
      const len = 0.085 + 0.085 * Math.sin(t * Math.PI) + hrng() * 0.03;
      strand(headHair, x, st.y + st.top + 0.002, z, x * 8, -0.9, len, 0.014, {
        hang: 0.28, back: 1.05, curl: 0.1, phase: hrng() * TAU, wave: 0.05,
      });
    }
    for (const s of [-1, 1]) {
      for (let i = 0; i < 5; i++) {
        const z = 0.05 - i * 0.032;
        const len = 0.13 + hrng() * 0.12;
        strand(headHair, s * (0.082 + hrng() * 0.012), 0.012 - i * 0.008, z, s, -0.35, len, 0.018, {
          hang: 0.95, back: 0.35, curl: 0.25, phase: hrng() * TAU,
        });
      }
      strand(headHair, s * 0.055, -0.045, -0.06, s * 0.7, -0.5, 0.16, 0.017, {
        hang: 0.95, back: 0.3, phase: hrng() * TAU,
      });
    }
    for (let i = 0; i < 4; i++) {
      const s = i % 2 ? 1 : -1;
      strand(headHair, s * (0.02 + i * 0.01), -0.065, -0.02 - i * 0.01, s * 0.4, 0.1, 0.12 + hrng() * 0.07, 0.014, {
        hang: 1.0, back: 0.25, phase: hrng() * TAU,
      });
    }
    this.headHairGroup = new THREE.Group();
    this.headHairGroup.add(this._mesh(merge(headHair), M.hair, 'headHair'));
    this.headRig.add(this.headHairGroup);
  }

  // ---- tail -----------------------------------------------------------------

  _buildTail() {
    const M = this.materials;
    this.tailRig = new THREE.Group();
    this.tailRig.position.set(0, 0.055, -0.49);
    this.bodyRig.add(this.tailRig);

    const seg = (len, r0, r1) => {
      const st = [];
      for (let i = 0; i <= 6; i++) {
        const t = i / 6;
        const r = lerp(r0, r1, Math.pow(t, 0.8));
        st.push({ z: t * len, y: 0, rx: r, top: r, bot: r });
      }
      const g = loft(st, 9, 2, { vScale: 1.5 });
      g.rotateY(Math.PI);
      return g;
    };

    this.tailA = new THREE.Group();
    this.tailRig.add(this.tailA);
    this.tailA.add(this._mesh(seg(0.30, 0.048, 0.032), M.skin, 'tailA'));
    const rng = mulberry32(7719);
    const hA = [];
    for (let i = 0; i < 9; i++) {
      const z = -0.04 - i * 0.028;
      const a = rng() * TAU;
      const rr = lerp(0.048, 0.032, (-z) / 0.30);
      strand(hA, Math.cos(a) * rr * 0.6, Math.sin(a) * rr * 0.6 + 0.01, z, Math.cos(a), Math.sin(a) - 0.25, 0.10 + rng() * 0.08, 0.013, {
        hang: 0.85 + rng() * 0.2, back: 0.45, phase: rng() * TAU,
      });
    }
    this.tailA.add(this._mesh(merge(hA), M.hair, 'tailHairA'));

    this.tailB = new THREE.Group();
    this.tailB.position.set(0, 0, -0.30);
    this.tailA.add(this.tailB);
    this.tailB.add(this._mesh(seg(0.32, 0.032, 0.008), M.skin, 'tailB'));
    const hB = [];
    for (let i = 0; i < 16; i++) {
      const z = -0.02 - rng() * 0.28;
      const a = rng() * TAU;
      const rr = lerp(0.030, 0.010, -z / 0.32);
      const len = 0.13 + rng() * 0.16 * (0.4 + (-z) / 0.32);
      strand(hB, Math.cos(a) * rr, Math.sin(a) * rr + 0.005, z, Math.cos(a), Math.sin(a), len, 0.013 + rng() * 0.004, {
        hang: 0.8 + rng() * 0.2, back: 0.5 + rng() * 0.3, curl: 0.1, wave: 0.06, phase: rng() * TAU,
      });
    }
    this.tailB.add(this._mesh(merge(hB), M.hair, 'tailHairB'));
  }

  // ---- limbs ----------------------------------------------------------------

  _buildLimbs() {
    const M = this.materials;
    this.limbs = {};
    const defs = [
      { key: 'FL', front: true, side: -1 },
      { key: 'FR', front: true, side: 1 },
      { key: 'BL', front: false, side: -1 },
      { key: 'BR', front: false, side: 1 },
    ];
    for (const d of defs) {
      const s = d.side;
      const L = { def: d };
      if (d.front) {
        L.anchor = new THREE.Vector3(s * 0.165, -0.215, 0.225);
        L.L1 = 0.32;
        L.L2 = 0.42;
        L.upper = this._mesh(limbBone(L.L1, 0.080, 0.064, 0.050, { bow: 0.01 }), M.skin, `bone-${d.key}-u`);
        L.lower = this._mesh(limbBone(L.L2, 0.054, 0.045, 0.030, { bow: -0.012 }), M.skin, `bone-${d.key}-l`);
        L.joint = this._mesh(new THREE.SphereGeometry(0.050, 12, 9), M.skin, `joint-${d.key}`);
        // elbow tufts hanging down the back of the forearm
        const tHair = [];
        for (let i = 0; i < 4; i++) {
          strand(tHair, (i - 1.5) * 0.012, 0.02, -0.036, (i - 1.5) * 0.2, -0.8, 0.12 + (i % 2) * 0.04, 0.016, {
            hang: 0.95, back: 0.0, curl: 0.05, phase: i * 1.7, flip: -1,
          });
        }
        L.lower.add(this._mesh(merge(tHair), M.hair, `hair-${d.key}`));
        const paw = buildPaw();
        L.pawRig = new THREE.Group();
        L.pawRig.add(this._mesh(merge([paw.skin, ellipsoid([0, 0.0, -0.004], [0.036, 0.036, 0.042], 10)]), M.skin, `paw-${d.key}`));
        L.pawRig.add(this._mesh(paw.claws, M.claw, `claws-${d.key}`));
      } else {
        L.anchor = new THREE.Vector3(s * 0.148, -0.055, -0.405);
        L.L1 = 0.39;
        L.L2 = 0.38;
        L.hockY = 0.306;
        L.upper = this._mesh(limbBone(L.L1, 0.105, 0.100, 0.058, { bulge: 0.04, bow: 0.015 }), M.skin, `bone-${d.key}-u`);
        L.lower = this._mesh(limbBone(L.L2, 0.062, 0.046, 0.032, { bow: 0.02 }), M.skin, `bone-${d.key}-l`);
        L.joint = this._mesh(new THREE.SphereGeometry(0.060, 12, 9), M.skin, `joint-${d.key}`);
        const tHair = [];
        for (let i = 0; i < 5; i++) {
          strand(tHair, s * 0.02 * (i - 2), 0.02, -0.032, s * 0.2 * (i - 2), -0.9, 0.12 + (i % 3) * 0.03, 0.015, {
            hang: 0.9, back: 0.0, phase: i * 1.3, flip: -1,
          });
        }
        L.lower.add(this._mesh(merge(tHair), M.hair, `hair-${d.key}`));
        // hock + cannon + paw as one rigid lower unit
        const paw = buildPaw();
        const ankle = new THREE.Vector3(0, -0.228, 0.115);
        const hockParts = [];
        hockParts.push(tubeBetween(new THREE.Vector3(0, 0, 0), ankle, 0.038, 0.032, 0.027));
        hockParts.push(ellipsoid([0, -0.004, -0.008], [0.044, 0.055, 0.050], 10));
        const pawSkinT = paw.skin.clone();
        pawSkinT.translate(ankle.x, ankle.y, ankle.z);
        const pawClawT = paw.claws.clone();
        pawClawT.translate(ankle.x, ankle.y, ankle.z);
        hockParts.push(pawSkinT);
        hockParts.push(ellipsoid([ankle.x, ankle.y, ankle.z - 0.004], [0.034, 0.036, 0.042], 9));
        L.pawRig = new THREE.Group();
        L.pawRig.add(this._mesh(merge(hockParts), M.skin, `hindpaw-${d.key}`));
        L.pawRig.add(this._mesh(pawClawT, M.claw, `claws-${d.key}`));
        const hHair = [];
        strand(hHair, 0, 0.01, -0.02, 0, -0.8, 0.15, 0.017, { hang: 0.9, back: -0.25, phase: 1.0 });
        strand(hHair, s * 0.025, 0.0, -0.015, s * 0.6, -0.7, 0.12, 0.015, { hang: 0.9, back: -0.3, phase: 2.0 });
        L.pawRig.add(this._mesh(merge(hHair), M.hair, `hockhair-${d.key}`));
      }
      this.root.add(L.upper, L.lower, L.joint, L.pawRig);
      this.limbs[d.key] = L;
    }
  }

  _buildShadow() {
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
    g.addColorStop(0, 'rgba(0,0,0,0.78)');
    g.addColorStop(0.5, 'rgba(0,0,0,0.48)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    const tex = new THREE.CanvasTexture(c);
    const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.8, depthWrite: false, color: 0x000000 });
    mat.polygonOffset = true;
    mat.polygonOffsetFactor = -1;
    const geo = new THREE.PlaneGeometry(1.55, 2.9);
    geo.rotateX(-Math.PI / 2);
    const m = new THREE.Mesh(geo, mat);
    m.position.set(0, 0.012, 0.06);
    m.renderOrder = 1;
    m.name = 'houndShadow';
    this.root.add(m);
    this.shadow = m;
  }

  // World position of the head (used for eye contact, camera aim and sighting).
  headWorld(out = new THREE.Vector3()) {
    this.root.updateMatrixWorld(true);
    return out.set(0, 0.0, 0.30).applyMatrix4(this.headRig.matrixWorld);
  }

  // params: { speed, rear, jaw, headYaw, headPitch, lunge, attacking, direct }
  update(dt, time, params = {}) {
    this.time = time;
    const c = this.cur;
    const speed = params.speed ?? 0;
    const moveBlend = clamp(speed / 0.5, 0, 1);
    const stride = clamp(0.22 + speed * 0.085, 0.22, 0.52);
    if (speed > 0.03) {
      const omega = (speed * Math.PI) / (2 * stride);
      this.phase += omega * dt;
    }
    const ph = this.phase;
    const direct = !!params.direct;
    const set = (key, v, rate) => { c[key] = direct ? v : damp(c[key], v, rate, dt); };
    set('rear', params.rear ?? 0, 6.5);
    set('jaw', params.jaw ?? 0.18, 9);
    set('headYaw', params.headYaw ?? 0, 5);
    set('headPitch', params.headPitch ?? 0.12, 6);
    set('lunge', params.lunge ?? 0, 8);
    const rear = c.rear;
    const lunge = c.lunge;

    // Occasional sharp, unnatural head twitch.
    const tick = Math.floor(time * 1.7 + this.seed);
    const tw = (Math.sin(tick * 12.9898 + this.seed * 78.233) * 43758.5453) % 1;
    const twitchTarget = tw > 0.82 ? (tw - 0.905) * 5.0 : 0;
    this.twitch = damp(this.twitch, twitchTarget, 22, dt);

    const strideAmp = stride * moveBlend;
    const crouch = (1 - moveBlend) * (1 - rear);
    const bob = Math.sin(ph * 2) * 0.028 * moveBlend + Math.sin(time * 1.7) * 0.006 - 0.075 * crouch;
    const pitch = -0.035 - 0.70 * rear + 0.06 * lunge * (1 - 0.4 * rear) + Math.sin(ph * 2 + 0.4) * 0.022 * moveBlend;
    const roll = Math.sin(ph) * 0.04 * moveBlend + Math.sin(time * 0.8) * 0.006 * (1 - moveBlend) + Math.sin(time * 2.4) * 0.012 * rear;
    const yawSway = Math.sin(ph) * 0.06 * moveBlend;

    const body = this.bodyRig;
    body.position.set(0, BODY_Y + bob - 0.095 * rear, BODY_Z - 0.10 * rear + 0.10 * lunge);
    body.rotation.set(pitch, yawSway, roll);
    body.updateMatrix();
    _qBody.setFromEuler(body.rotation);
    const bodyPos = body.position;

    // Neck and head: the neck takes most of the body pitch so the skull keeps
    // aiming at the player while the body rears.
    const neck = this.neckRig;
    neck.position.set(0, 0.05 + 0.02 * rear, 0.42 + 0.10 * lunge);
    neck.rotation.set(
      -pitch * 0.62 + 0.16 * crouch + 0.05 * Math.sin(time * 1.4) * (1 - moveBlend),
      c.headYaw * 0.55 + Math.sin(ph) * 0.06 * moveBlend + this.twitch * 0.25,
      roll * 0.35
    );
    const head = this.headRig;
    head.rotation.set(
      c.headPitch - pitch * 0.38 + this.twitch * 0.18 + 0.02 * Math.sin(time * 1.9),
      c.headYaw * 0.45 + this.twitch * 0.6,
      Math.sin(ph + 0.8) * 0.05 * moveBlend + this.twitch * 0.35 - roll * 0.2
    );

    // Jaw, tongue, eyes, ears.
    const chatter = rear > 0.35 ? Math.sin(time * 39) * 0.018 * rear : 0;
    const ja = 0.05 + c.jaw * 0.66 + chatter;
    this.jawRig.rotation.x = ja;
    this.jawRig.rotation.z = Math.sin(time * 2.1) * 0.018 * rear;
    this.tongueRig.rotation.set(
      0.15 + 0.22 * Math.sin(time * 2.7) * c.jaw,
      Math.sin(time * 2.2 + 1.0) * 0.18 * c.jaw,
      0.08 * Math.sin(time * 3.9)
    );
    const eyeScale = 1 + 0.10 * rear;
    for (const r of this.eyeRigs) r.scale.setScalar(eyeScale);
    this.materials.iris.emissiveIntensity = 1.5 + 0.8 * rear + 0.08 * Math.sin(time * 9.0) * rear;
    for (let i = 0; i < 2; i++) {
      const s = i === 0 ? -1 : 1;
      const er = this.earRigs[i];
      er.rotation.x = -2.05 - 0.50 * rear + this.twitch * 0.35;
      er.rotation.y = s * (0.42 + 0.16 * rear);
      er.rotation.z = s * (-0.22 - 0.08 * rear);
    }

    // Saliva threads.
    const cj = Math.cos(ja), sj = Math.sin(ja);
    for (const sd of this.saliva) {
      const ly = -0.022 + sd.l.y * cj - sd.l.z * sj;
      const lz = 0.005 + sd.l.y * sj + sd.l.z * cj;
      _v1.set(sd.u.x - sd.l.x, sd.u.y - ly, sd.u.z - lz);
      const len = _v1.length();
      const show = c.jaw > 0.28 && len > 0.02;
      sd.mesh.visible = show;
      if (show) {
        sd.mesh.position.set((sd.u.x + sd.l.x) * 0.5, (sd.u.y + ly) * 0.5, (sd.u.z + lz) * 0.5);
        sd.mesh.quaternion.setFromUnitVectors(UP, _v1.multiplyScalar(1 / len));
        sd.mesh.scale.set(1, len, 1);
      }
    }

    // Hair sway and tail.
    this.bodyHairGroup.rotation.x = 0.025 * Math.sin(time * 1.5) - 0.03 * moveBlend + 0.03 * rear;
    this.headHairGroup.rotation.x = 0.03 * Math.sin(time * 1.8 + 0.6) + 0.05 * rear;
    this.tailRig.rotation.x = -0.50 + 0.35 * rear + Math.sin(ph) * 0.08 * moveBlend + Math.sin(time * 1.3) * 0.04;
    this.tailRig.rotation.y = Math.sin(time * 1.7) * 0.20 + Math.sin(ph) * 0.14 * moveBlend;
    this.tailB.rotation.x = -0.22 + 0.18 * Math.sin(time * 1.5 - 0.9) + 0.2 * rear;
    this.tailB.rotation.y = Math.sin(time * 1.7 - 0.8) * 0.28;

    // ---- IK limbs ----
    for (const key of ['FL', 'FR', 'BL', 'BR']) {
      const L = this.limbs[key];
      const d = L.def;
      const s = d.side;
      _vA.copy(L.anchor).applyQuaternion(_qBody).add(bodyPos);
      let tx, ty, tz, pawRotX = 0, pawRotY = s * 0.07;

      if (d.front) {
        const p = ph + (s > 0 ? Math.PI : 0);
        const swing = Math.cos(p) * strideAmp * (1 - 0.25 * rear);
        const lift = Math.max(0, -Math.sin(p)) * 0.15 * moveBlend;
        const liftK = lift / 0.15;
        const gx = s * 0.165;
        const gy = PAW_SOLE + lift;
        const gz = 0.40 + swing;
        let gRotX = liftK * 0.55 + 0.05 * Math.sin(p) * moveBlend;
        if (rear > 0.001) {
          // Rearing: forelegs lift and claw at the air.
          const ph2 = time * 3.1 + (s > 0 ? 1.4 : 0);
          const rx = s * (0.245 + 0.055 * Math.sin(time * 2.3 + s * 0.8));
          const ry = 0.66 + 0.11 * Math.sin(ph2) + 0.05 * rear;
          const rz = 0.34 + 0.11 * Math.sin(ph2 * 0.63 + 0.7) + 0.10 * Math.sin(p) * moveBlend;
          tx = lerp(gx, rx, rear);
          ty = lerp(gy, ry, rear);
          tz = lerp(gz, rz, rear);
          gRotX = lerp(gRotX, 0.85 + 0.18 * Math.sin(ph2 - 0.6), rear);
          pawRotY = lerp(pawRotY, s * (0.12 + 0.10 * rear), rear);
        } else {
          tx = gx; ty = gy; tz = gz;
        }
        pawRotX = gRotX;
      } else {
        const p = ph + (s < 0 ? Math.PI : 0);
        const swing = Math.cos(p) * strideAmp * 0.95 * (1 - 0.30 * rear);
        const lift = Math.max(0, -Math.sin(p)) * 0.14 * moveBlend * (1 - 0.7 * rear);
        const liftK = lift / 0.14;
        tx = s * (0.152 + 0.025 * rear);
        tz = -0.505 + 0.04 * rear + swing;
        ty = L.hockY + lift;
        pawRotX = 0.55 * liftK;
      }

      // Two-bone IK from anchor A to target T.
      _vD.set(tx, ty, tz).sub(_vA);
      let dist = _vD.length();
      const L1 = L.L1, L2 = L.L2;
      const maxD = L1 + L2 - 0.015;
      const minD = Math.abs(L1 - L2) + 0.04;
      if (dist < 1e-4) { _vD.set(0, -1, 0); dist = 1e-4; }
      _vD.multiplyScalar(1 / dist);
      const cl = clamp(dist, minD, maxD);
      const along = (L1 * L1 - L2 * L2 + cl * cl) / (2 * cl);
      const h = Math.sqrt(Math.max(0, L1 * L1 - along * along));
      if (d.front) _vP.set(s * 0.62, lerp(0.18, -0.55, rear), lerp(-0.95, -0.55, rear));
      else _vP.set(s * 0.40, 0.28, 1.0);
      _vB.copy(_vP).sub(_v1.copy(_vD).multiplyScalar(_vP.dot(_vD)));
      if (_vB.lengthSq() < 1e-6) _vB.set(s, 0.3, -0.2);
      _vB.normalize();
      _vE.copy(_vA).addScaledVector(_vD, along).addScaledVector(_vB, h);
      _vN.copy(_vA).addScaledVector(_vD, cl);

      _v1.copy(_vE).sub(_vA).normalize();
      _qU.setFromUnitVectors(UP, _v1);
      L.upper.position.copy(_vA);
      L.upper.quaternion.copy(_qU);
      _v2.copy(_vN).sub(_vE).normalize();
      _qL.setFromUnitVectors(UP, _v2);
      L.lower.position.copy(_vE);
      L.lower.quaternion.copy(_qL);
      L.joint.position.copy(_vE);
      L.pawRig.position.copy(_vN);
      L.pawRig.rotation.set(pawRotX, pawRotY, 0);
    }
  }
}
