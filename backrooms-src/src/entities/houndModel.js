import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { clamp, lerp, damp, TAU } from '../core/utils.js';

// ---------------------------------------------------------------------------
// Entity 8 — "Hound". A procedurally built, IK-driven quadruped that switches
// between a low prowl and a rearing threat display. Skin, hair and eyes are
// all generated in-browser; no external creature model is loaded.
// ---------------------------------------------------------------------------

const UP = new THREE.Vector3(0, 1, 0);

function xf(geo, pos = [0, 0, 0], rot = [0, 0, 0], scale = [1, 1, 1]) {
  geo.scale(scale[0], scale[1], scale[2]);
  if (rot[0]) geo.rotateX(rot[0]);
  if (rot[1]) geo.rotateY(rot[1]);
  if (rot[2]) geo.rotateZ(rot[2]);
  geo.translate(pos[0], pos[1], pos[2]);
  return geo;
}

function ellipsoid(pos, scale, seg = 14) {
  const g = new THREE.SphereGeometry(1, seg, Math.max(8, Math.round(seg * 0.65)));
  g.scale(scale[0], scale[1], scale[2]);
  g.translate(pos[0], pos[1], pos[2]);
  return g;
}

function merge(geos) {
  if (!geos.length) return null;
  const merged = mergeGeometries(geos, false);
  if (!merged) throw new Error('hound geometry merge failed');
  merged.computeBoundingSphere();
  return merged;
}

function makeTeethRow({ count, zStart, zEnd, arcHalf, baseY, dirDown, fangSet, seed = 1, scale = 1 }) {
  const geos = [];
  const rand = (i) => {
    const v = Math.sin(i * 127.1 + seed * 311.7) * 43758.5453;
    return v - Math.floor(v);
  };
  for (let i = 0; i < count; i++) {
    const t = i / (count - 1);
    const ang = (t * 2 - 1) * 1.3;
    const x = Math.sin(ang) * arcHalf + (rand(i + 14) - 0.5) * 0.006;
    const z = zStart + (zEnd - zStart) * (0.5 + 0.5 * Math.cos(ang)) + (rand(i + 17) - 0.5) * 0.01;
    const isFang = fangSet.includes(i);
    // Long needle fangs mixed with crooked, uneven smaller teeth.
    const len = (isFang ? 0.12 : 0.034 + rand(i) * 0.042) * (0.86 + rand(i + 20) * 0.32) * scale;
    const rad = (isFang ? 0.017 : 0.01 + rand(i + 5) * 0.0045) * Math.sqrt(scale);
    const g = new THREE.ConeGeometry(rad, len, 5);
    // Cone points +Y by default. Rotate to point down/up, add irregular splay.
    g.rotateX(dirDown ? Math.PI : 0);
    g.rotateZ(-Math.sign(x || 1) * (0.06 + rand(i + 3) * 0.2));
    g.rotateX((rand(i + 9) - 0.5) * 0.36 + (rand(i + 23) - 0.5) * 0.22);
    g.translate(x, baseY + (dirDown ? -len * 0.42 : len * 0.42), z);
    geos.push(g);
  }
  return merge(geos);
}

function hairCard({ x, y, z, w, h, rx = 0, ry = 0, rz = 0, curl = 0.08, phase = 0 }) {
  const geo = new THREE.PlaneGeometry(w, h, 2, 5);
  geo.translate(0, -h / 2, 0);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const yy = pos.getY(i); // -h .. 0
    const f = -yy / h;
    // Pinch the root of the card so its top reads as a clump of wet strands
    // hidden in the skull, never as a flat cut edge.
    const rootK = Math.min(1, f / 0.16);
    const xx = pos.getX(i) * (0.22 + 0.78 * rootK);
    pos.setZ(i, pos.getZ(i) + curl * f * f + Math.sin(f * 6.0 + phase) * 0.022);
    pos.setX(i, xx * (0.82 + 0.26 * f) + Math.sin(f * 3.3 + phase) * 0.018 * rootK);
  }
  geo.rotateX(rx);
  geo.rotateY(ry);
  geo.rotateZ(rz);
  geo.translate(x, y, z);
  return geo;
}

// Tapered limb spanning +Y from 0 to length, with a slight organic bow.
function makeBone(length, r0, r1, bow = 0.02) {
  const g = new THREE.CylinderGeometry(r1, r0, length, 10, 6, false);
  g.translate(0, length / 2, 0);
  const pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i);
    const f = y / length;
    const bend = Math.sin(f * Math.PI) * bow;
    pos.setZ(i, pos.getZ(i) + bend);
    // Thicken just below the joint, pinch above it.
    const k = 1 + 0.08 * Math.sin(f * Math.PI * 3);
    pos.setX(i, pos.getX(i) * k);
  }
  g.computeVertexNormals();
  return g;
}

function buildHandGeo(side, isFoot) {
  const skin = [];
  const claws = [];
  const palm = ellipsoid([0, 0.028, 0.03], isFoot ? [0.072, 0.034, 0.115] : [0.068, 0.03, 0.088]);
  skin.push(palm);
  if (isFoot) {
    // Heel pad and knuckles.
    skin.push(ellipsoid([0, 0.04, -0.055], [0.048, 0.038, 0.06]));
  } else {
    skin.push(ellipsoid([0, 0.048, -0.04], [0.042, 0.035, 0.055]));
  }
  const fingers = isFoot
    ? [
        { x: -0.05, ang: -0.34, len: 0.09, r: 0.023, down: 0.08 },
        { x: 0.0, ang: 0.0, len: 0.112, r: 0.025, down: 0.08 },
        { x: 0.05, ang: 0.34, len: 0.09, r: 0.023, down: 0.08 },
      ]
    : [
        { x: -0.055, ang: -0.42, len: 0.085, r: 0.017, down: 0.1 },
        { x: -0.02, ang: -0.15, len: 0.102, r: 0.018, down: 0.1 },
        { x: 0.02, ang: 0.15, len: 0.105, r: 0.018, down: 0.1 },
        { x: 0.055, ang: 0.42, len: 0.086, r: 0.017, down: 0.1 },
      ];
  for (const f of fingers) {
    const sx = side * f.x; // mirror for left/right
    const base = new THREE.Vector3(sx, 0.026, isFoot ? 0.095 : 0.098);
    // proximal segment
    const p1 = makeBone(f.len, f.r, f.r * 0.78, 0.0);
    // makeBone extends +Y. Rotate +Y onto the outward/forward finger direction.
    p1.rotateX(Math.PI / 2 + f.down);
    p1.rotateY(-f.ang);
    p1.translate(base.x, base.y, base.z);
    skin.push(p1);
    // knuckle
    const knuckle = ellipsoid([0, 0, 0], [f.r * 1.15, f.r * 1.05, f.r * 1.15], 8);
    knuckle.translate(
      base.x + Math.sin(f.ang) * f.len,
      base.y + Math.cos(f.down) * 0.0 + 0.002,
      base.z + Math.cos(f.ang) * f.len * 0.98
    );
    skin.push(knuckle);
    // distal segment, bending down toward the floor
    const dLen = f.len * 0.92;
    const p2 = makeBone(dLen, f.r * 0.8, f.r * 0.5, 0.0);
    const ang2 = Math.PI / 2 + f.down + 0.22;
    p2.rotateX(ang2);
    p2.rotateY(-f.ang);
    const dx = base.x + Math.sin(f.ang) * (f.len + dLen * 0.78) * 1.02;
    const dz = base.z + Math.cos(f.ang) * (f.len + dLen * 0.78) * 0.98;
    p2.translate(dx, 0.012, dz);
    skin.push(p2);
    // long curved black claw
    const cLen = isFoot ? 0.12 : 0.108;
    const claw = new THREE.ConeGeometry(isFoot ? 0.014 : 0.011, cLen, 6);
    claw.translate(0, cLen / 2, 0);
    claw.rotateX(Math.PI / 2 + 0.55);
    claw.rotateY(-f.ang);
    claw.translate(
      base.x + Math.sin(f.ang) * (f.len + dLen + cLen * 0.45) * 1.02,
      0.022,
      base.z + Math.cos(f.ang) * (f.len + dLen + cLen * 0.45) * 0.98
    );
    claws.push(claw);
  }
  if (!isFoot) {
    // Thumb, splayed inward.
    const tAng = side * -0.95;
    const th = makeBone(0.075, 0.017, 0.011, 0.0);
    th.rotateX(Math.PI / 2 + 0.12);
    th.rotateY(-tAng);
    th.translate(side * 0.052, 0.03, 0.0);
    skin.push(th);
    const tc = new THREE.ConeGeometry(0.012, 0.068, 6);
    tc.translate(0, 0.034, 0);
    tc.rotateX(Math.PI / 2 + 0.5);
    tc.rotateY(-tAng);
    tc.translate(side * 0.052 + Math.sin(tAng) * 0.105, 0.02, Math.cos(tAng) * 0.105);
    claws.push(tc);
  }
  return { skin: merge(skin), claws: merge(claws) };
}

function buildTorsoGeo() {
  const parts = [];
  // Pelvis -> pinched waist -> ribcage -> narrow shoulder girdle. Sickly thin.
  parts.push(ellipsoid([0, 0.01, 0.02], [0.205, 0.19, 0.26]));
  parts.push(ellipsoid([0, 0.045, 0.27], [0.15, 0.16, 0.24]));
  parts.push(ellipsoid([0, 0.1, 0.55], [0.235, 0.215, 0.34]));
  parts.push(ellipsoid([0, 0.15, 0.82], [0.275, 0.19, 0.22]));
  parts.push(ellipsoid([0, 0.18, 1.01], [0.13, 0.14, 0.19]));
  parts.push(ellipsoid([0, 0.2, 1.17], [0.1, 0.115, 0.17]));
  parts.push(ellipsoid([0, 0.18, 1.31], [0.095, 0.105, 0.15]));
  // Shoulder joint masses.
  parts.push(ellipsoid([-0.25, 0.15, 0.84], [0.085, 0.095, 0.1], 10));
  parts.push(ellipsoid([0.25, 0.15, 0.84], [0.085, 0.095, 0.1], 10));
  // Haunches.
  parts.push(ellipsoid([-0.16, 0.0, 0.01], [0.105, 0.12, 0.125], 10));
  parts.push(ellipsoid([0.16, 0.0, 0.01], [0.105, 0.12, 0.125], 10));

  // Ribs: six starved arches pushing through the flanks.
  for (let r = 0; r < 6; r++) {
    const z = 0.38 + r * 0.072;
    for (const side of [-1, 1]) {
      const pts = [
        new THREE.Vector3(0, 0.33 - r * 0.008, z),
        new THREE.Vector3(side * 0.12, 0.32 - r * 0.006, z + 0.012),
        new THREE.Vector3(side * 0.225, 0.245, z + 0.02),
        new THREE.Vector3(side * 0.275, 0.12, z + 0.022),
        new THREE.Vector3(side * 0.245, -0.01, z + 0.018),
        new THREE.Vector3(side * 0.15, -0.1, z + 0.01),
      ];
      const curve = new THREE.CatmullRomCurve3(pts);
      const tube = new THREE.TubeGeometry(curve, 10, 0.0165, 5, false);
      parts.push(tube);
    }
  }
  return merge(parts);
}

function buildSpineGeo() {
  const parts = [];
  for (let i = 0; i < 10; i++) {
    const t = i / 9;
    const z = lerp(0.0, 1.0, t);
    const y = lerp(0.23, 0.36, Math.sin(t * Math.PI * 0.9)) + 0.055 * t;
    const s = 0.046 * (0.78 + 0.5 * Math.sin(t * Math.PI));
    const knob = ellipsoid([0, y, z], [s * 0.8, s * 1.15, s * 1.3], 8);
    parts.push(knob);
  }
  // Neck vertebrae ridge: knuckles standing out of the nape.
  for (let i = 0; i < 5; i++) {
    const z = 1.07 + i * 0.078;
    const y = 0.33 + i * 0.004;
    parts.push(ellipsoid([0, y, z], [0.034, 0.04, 0.04], 8));
  }
  return merge(parts);
}

function buildUpperHeadGeo() {
  const parts = [];
  parts.push(ellipsoid([0, 0.06, 0.08], [0.155, 0.185, 0.22]));
  // Heavy brow and cheekbones.
  parts.push(ellipsoid([0, 0.11, 0.21], [0.15, 0.052, 0.08]));
  parts.push(ellipsoid([-0.088, -0.01, 0.2], [0.052, 0.07, 0.105], 10));
  parts.push(ellipsoid([0.088, -0.01, 0.2], [0.052, 0.07, 0.105], 10));
  // Long upper muzzle. Extends forward from the skull while the mouth gapes.
  parts.push(ellipsoid([0, 0.012, 0.3], [0.098, 0.07, 0.16]));
  parts.push(ellipsoid([0, -0.006, 0.165], [0.092, 0.056, 0.205]));
  // Cheek folds at the jaw hinge.
  parts.push(ellipsoid([-0.082, -0.02, 0.09], [0.045, 0.072, 0.085], 10));
  parts.push(ellipsoid([0.082, -0.02, 0.09], [0.045, 0.072, 0.085], 10));
  // Nasal ridge.
  parts.push(ellipsoid([0, 0.07, 0.37], [0.048, 0.04, 0.075], 10));
  return merge(parts);
}

function buildLowerJawGeo() {
  const parts = [];
  parts.push(ellipsoid([0, -0.028, 0.16], [0.086, 0.044, 0.225]));
  parts.push(ellipsoid([-0.064, -0.012, 0.115], [0.034, 0.034, 0.16], 10));
  parts.push(ellipsoid([0.064, -0.012, 0.115], [0.034, 0.034, 0.16], 10));
  parts.push(ellipsoid([0, -0.006, 0.335], [0.052, 0.032, 0.062], 10));
  return merge(parts);
}

// ---------------------------------------------------------------------------

export class HoundModel {
  constructor(textures) {
    const tx = textures.hound;
    this.seed = 3.17;
    this.phase = 0;
    this.time = 0;
    this.cur = { rear: 0, jaw: 0.16, headYaw: 0, headPitch: 0.12, speed: 0, lunge: 0 };
    this.twitch = 0;
    this.pupilTarget = new THREE.Vector3(0, 0, 0);

    this.materials = {
      skin: new THREE.MeshStandardMaterial({
        map: tx.skinAlbedo,
        normalMap: tx.skinNormal,
        roughnessMap: tx.skinRough,
        roughness: 0.84,
        metalness: 0.0,
        normalScale: new THREE.Vector2(1.7, 1.7),
        envMapIntensity: 0.42,
        color: 0xffffff,
      }),
      bone: new THREE.MeshStandardMaterial({ color: 0x6b6459, roughness: 0.58, metalness: 0.0 }),
      gum: new THREE.MeshStandardMaterial({ color: 0x320b0e, roughness: 0.34, metalness: 0.0 }),
      mouth: new THREE.MeshStandardMaterial({ color: 0x090203, roughness: 0.3, metalness: 0.0 }),
      tongue: new THREE.MeshStandardMaterial({ color: 0x3d171d, roughness: 0.26, metalness: 0.0 }),
      teeth: new THREE.MeshStandardMaterial({ color: 0xc9bd9a, roughness: 0.3, metalness: 0.0, envMapIntensity: 0.6 }),
      claw: new THREE.MeshStandardMaterial({ color: 0x0b0907, roughness: 0.32, metalness: 0.0 }),
      hair: new THREE.MeshStandardMaterial({
        map: tx.hairCard,
        alphaTest: 0.16,
        side: THREE.DoubleSide,
        roughness: 0.48,
        metalness: 0.0,
        color: 0xffffff,
        depthWrite: true,
        envMapIntensity: 0.35,
      }),
      eye: new THREE.MeshStandardMaterial({
        color: 0xe9ecf2,
        emissive: 0xdce8ff,
        emissiveIntensity: 2.6,
        roughness: 0.12,
        metalness: 0.0,
      }),
      pupil: new THREE.MeshStandardMaterial({ color: 0x030202, roughness: 0.1, metalness: 0.0 }),
      socket: new THREE.MeshStandardMaterial({ color: 0x050302, roughness: 0.85, metalness: 0.0 }),
    };

    this.root = new THREE.Group();
    this.root.name = 'hound';
    this.root.visible = false;
    this.root.scale.setScalar(1.06);

    this._buildBody();
    this._buildHead();
    this._buildLimbs();
  }

  _mesh(geo, mat, name = '') {
    const m = new THREE.Mesh(geo, mat);
    m.name = name;
    m.frustumCulled = true;
    return m;
  }

  _buildBody() {
    const root = this.root;
    const M = this.materials;
    this.bodyRig = new THREE.Group();
    this.bodyRig.position.set(0, 0.82, -0.42);
    root.add(this.bodyRig);

    const torso = this._mesh(buildTorsoGeo(), M.skin, 'torso');
    this.bodyRig.add(torso);
    const spine = this._mesh(buildSpineGeo(), M.bone, 'spine');
    this.bodyRig.add(spine);

    // Matted hair draped off the shoulders, ribs and spine in long ropes.
    const hairParts = [
      hairCard({ x: -0.24, y: 0.34, z: 0.82, w: 0.26, h: 0.76, rx: 0.2, ry: -1.3, rz: 0.3, curl: 0.12, phase: 0.4 }),
      hairCard({ x: 0.24, y: 0.34, z: 0.82, w: 0.26, h: 0.8, rx: 0.18, ry: 1.3, rz: -0.3, curl: 0.14, phase: 1.7 }),
      hairCard({ x: -0.26, y: 0.3, z: 0.65, w: 0.22, h: 0.68, rx: 0.1, ry: -1.42, rz: 0.22, curl: 0.1, phase: 0.9 }),
      hairCard({ x: 0.26, y: 0.3, z: 0.65, w: 0.22, h: 0.72, rx: 0.1, ry: 1.42, rz: -0.22, curl: 0.1, phase: 2.4 }),
      hairCard({ x: -0.14, y: 0.42, z: 0.74, w: 0.28, h: 0.78, rx: -0.22, ry: 2.5, rz: 0.12, curl: 0.1, phase: 0.9 }),
      hairCard({ x: 0.14, y: 0.42, z: 0.72, w: 0.28, h: 0.74, rx: -0.2, ry: -2.55, rz: -0.12, curl: 0.1, phase: 2.4 }),
      hairCard({ x: 0, y: 0.44, z: 0.58, w: 0.32, h: 0.92, rx: -0.12, ry: Math.PI, rz: 0.03, curl: 0.09, phase: 1.2 }),
      hairCard({ x: -0.09, y: 0.42, z: 0.36, w: 0.26, h: 0.72, rx: -0.04, ry: 3.0, rz: 0.05, curl: 0.08, phase: 2.0 }),
      hairCard({ x: 0.09, y: 0.42, z: 0.36, w: 0.26, h: 0.7, rx: 0.02, ry: -3.0, rz: -0.05, curl: 0.08, phase: 0.3 }),
      hairCard({ x: 0, y: 0.5, z: 0.92, w: 0.24, h: 0.66, rx: 0.34, ry: Math.PI * 0.78, rz: 0.02, curl: 0.13, phase: 3.1 }),
      hairCard({ x: 0, y: 0.5, z: 0.72, w: 0.2, h: 0.6, rx: 0.3, ry: -2.4, rz: -0.02, curl: 0.12, phase: 0.7 }),
      hairCard({ x: 0, y: 0.48, z: 1.08, w: 0.22, h: 0.56, rx: 0.4, ry: Math.PI * 0.62, rz: 0.04, curl: 0.1, phase: 1.9 }),
      hairCard({ x: -0.1, y: 0.36, z: 0.16, w: 0.2, h: 0.58, rx: 0.03, ry: Math.PI, rz: -0.06, curl: 0.07, phase: 3.0 }),
      hairCard({ x: 0.11, y: 0.36, z: 0.14, w: 0.2, h: 0.56, rx: 0.03, ry: -2.9, rz: 0.06, curl: 0.07, phase: 1.5 }),
    ];
    this.bodyHairGroup = new THREE.Group();
    this.bodyHairGroup.position.set(0, 0, 0);
    this.bodyHairGroup.add(this._mesh(merge(hairParts), M.hair, 'bodyHair'));
    this.bodyRig.add(this.bodyHairGroup);
  }

  _buildHead() {
    const M = this.materials;
    this.headRig = new THREE.Group();
    this.headRig.position.set(0, 0.18, 1.4);
    this.bodyRig.add(this.headRig);

    // Throat void sits behind both jaws.
    const throat = this._mesh(ellipsoid([0, -0.015, 0.12], [0.086, 0.092, 0.13], 12), M.mouth, 'throat');
    this.headRig.add(throat);

    const upper = this._mesh(buildUpperHeadGeo(), M.skin, 'headSkin');
    this.headRig.add(upper);

    // Eye sockets and small wet eyes.
    const socketGeo = merge([
      ellipsoid([-0.064, 0.058, 0.275], [0.042, 0.04, 0.036], 10),
      ellipsoid([0.064, 0.058, 0.275], [0.042, 0.04, 0.036], 10),
    ]);
    this.headRig.add(this._mesh(socketGeo, M.socket, 'sockets'));
    this.eyeL = this._mesh(new THREE.SphereGeometry(0.0135, 10, 8), M.eye, 'eyeL');
    this.eyeR = this._mesh(new THREE.SphereGeometry(0.0135, 10, 8), M.eye, 'eyeR');
    this.eyeL.position.set(-0.064, 0.058, 0.306);
    this.eyeR.position.set(0.064, 0.058, 0.306);
    this.headRig.add(this.eyeL, this.eyeR);
    this.pupils = [];
    for (const sx of [-1, 1]) {
      const p = this._mesh(new THREE.SphereGeometry(0.0048, 8, 6), M.pupil, 'pupil');
      p.position.set(sx * 0.064, 0.058, 0.317);
      this.headRig.add(p);
      this.pupils.push(p);
    }

    // Upper gum and two crowded rows of needle teeth.
    const upperGum = this._mesh(ellipsoid([0, -0.043, 0.2], [0.084, 0.03, 0.19], 12), M.gum, 'upperGum');
    this.headRig.add(upperGum);
    const upperTeethGeo = makeTeethRow({
      count: 20, zStart: 0.035, zEnd: 0.415, arcHalf: 0.088, baseY: -0.044, dirDown: true,
      fangSet: [2, 8, 9, 17], seed: 7,
    });
    const upperInnerGeo = makeTeethRow({
      count: 15, zStart: 0.06, zEnd: 0.36, arcHalf: 0.062, baseY: -0.03, dirDown: true,
      fangSet: [1, 13], seed: 27, scale: 0.7,
    });
    this.headRig.add(this._mesh(merge([upperTeethGeo, upperInnerGeo]), M.teeth, 'upperTeeth'));

    // Lower jaw, hinged just below the ears.
    this.jawRig = new THREE.Group();
    this.jawRig.position.set(0, -0.025, 0.045);
    this.headRig.add(this.jawRig);
    this.jawRig.add(this._mesh(buildLowerJawGeo(), M.skin, 'jawSkin'));
    const lowerGum = this._mesh(ellipsoid([0, 0.002, 0.16], [0.074, 0.026, 0.19], 12), M.gum, 'lowerGum');
    this.jawRig.add(lowerGum);
    const innerMouth = this._mesh(ellipsoid([0, -0.004, 0.13], [0.06, 0.03, 0.16], 10), M.mouth, 'lowerCavity');
    this.jawRig.add(innerMouth);
    const lowerTeethGeo = makeTeethRow({
      count: 18, zStart: 0.035, zEnd: 0.375, arcHalf: 0.072, baseY: 0.012, dirDown: false,
      fangSet: [2, 7, 15], seed: 19,
    });
    const lowerInnerGeo = makeTeethRow({
      count: 13, zStart: 0.06, zEnd: 0.32, arcHalf: 0.052, baseY: 0.012, dirDown: false,
      fangSet: [1, 11], seed: 33, scale: 0.68,
    });
    this.jawRig.add(this._mesh(merge([lowerTeethGeo, lowerInnerGeo]), M.teeth, 'lowerTeeth'));

    // Tongue.
    this.tongueRig = new THREE.Group();
    this.tongueRig.position.set(0, 0.016, 0.11);
    this.jawRig.add(this.tongueRig);
    const tongue = this._mesh(ellipsoid([0, 0.005, 0.1], [0.032, 0.015, 0.135], 10), M.tongue, 'tongue');
    this.tongueRig.add(tongue);

    // Long wet black hair: a heavy veil down the sides of the skull and neck,
    // ragged strands over the brow, and clumps behind the ears.
    this.hairGroup = new THREE.Group();
    const hc = [];
    const cards = [
      [-0.17, 0.2, 0.04, 0.24, 1.08, 0.05, -1.36, 0.06, 2.4],
      [0.17, 0.2, 0.03, 0.24, 1.1, 0.04, 1.36, -0.06, 0.9],
      [-0.155, 0.2, 0.17, 0.18, 0.86, -0.08, -0.62, 0.14, 0.4],
      [0.16, 0.2, 0.16, 0.17, 0.9, -0.07, 0.64, -0.14, 1.7],
      [-0.08, 0.24, -0.05, 0.28, 1.12, 0.03, 2.62, 0.05, 1.2],
      [0.09, 0.24, -0.04, 0.28, 1.08, 0.02, -2.6, -0.05, 3.05],
      [0.0, 0.26, -0.02, 0.32, 1.16, 0.02, Math.PI, 0.0, 0.2],
      [-0.12, 0.24, 0.08, 0.2, 0.98, 0.03, -2.2, 0.1, 1.45],
      [0.12, 0.24, 0.07, 0.2, 0.96, 0.02, 2.2, -0.1, 2.6],
      [-0.13, 0.26, 0.14, 0.15, 0.78, -0.14, -0.34, 0.12, 0.5],
      [0.135, 0.26, 0.13, 0.14, 0.8, -0.12, 0.36, -0.12, 1.8],
      [-0.03, 0.28, 0.19, 0.085, 0.4, -0.2, 0.08, 0.07, 1.1],
      [0.055, 0.28, 0.19, 0.075, 0.5, -0.2, -0.1, -0.06, 2.2],
      [-0.06, 0.29, 0.08, 0.2, 0.86, -0.02, 0.03, 0.03, 1.5],
      [-0.19, 0.24, 0.16, 0.14, 0.74, -0.06, -0.86, 0.2, 2.9],
      [0.19, 0.24, 0.15, 0.14, 0.76, -0.06, 0.88, -0.2, 0.25],
      [-0.1, 0.22, 0.24, 0.09, 0.62, -0.16, -0.2, 0.22, 1.0],
      [0.105, 0.22, 0.23, 0.085, 0.66, -0.14, 0.22, -0.22, 3.2],
      [-0.1, 0.2, -0.02, 0.24, 0.9, 0.05, -2.75, -0.04, 2.05],
      [0.1, 0.2, -0.01, 0.24, 0.88, 0.05, 2.75, 0.04, 0.6],
    ];
    for (const c of cards) {
      hc.push(hairCard({
        x: c[0], y: c[1] - 0.045, z: c[2], w: c[3], h: c[4] + 0.045, rx: c[5], ry: c[6], rz: c[7], phase: c[8], curl: 0.09,
      }));
    }
    this.hairGroup.add(this._mesh(merge(hc), M.hair, 'headHair'));
    this.headRig.add(this.hairGroup);
  }

  _buildLimbs() {
    const M = this.materials;
    const root = this.root;
    this.limbs = {};
    // Elongated, starved limbs: long thin bones with knuckles that stick out.
    const defs = [
      { key: 'FL', front: true, side: -1, anchor: new THREE.Vector3(-0.25, 0.15, 0.84), l1: 0.72, l2: 0.74, r0: 0.058, r1: 0.042, r2: 0.036, r3: 0.022 },
      { key: 'FR', front: true, side: 1, anchor: new THREE.Vector3(0.25, 0.15, 0.84), l1: 0.72, l2: 0.74, r0: 0.058, r1: 0.042, r2: 0.036, r3: 0.022 },
      { key: 'BL', front: false, side: -1, anchor: new THREE.Vector3(-0.17, 0.0, 0.0), l1: 0.68, l2: 0.7, r0: 0.075, r1: 0.05, r2: 0.044, r3: 0.028 },
      { key: 'BR', front: false, side: 1, anchor: new THREE.Vector3(0.17, 0.0, 0.0), l1: 0.68, l2: 0.7, r0: 0.075, r1: 0.05, r2: 0.044, r3: 0.028 },
    ];
    for (const d of defs) {
      const upper = this._mesh(makeBone(d.l1, d.r0, d.r1, 0.03), M.skin, `bone-${d.key}-u`);
      const lower = this._mesh(makeBone(d.l2, d.r2, d.r3, 0.026), M.skin, `bone-${d.key}-l`);
      upper.matrixAutoUpdate = true;
      lower.matrixAutoUpdate = true;
      const joint = this._mesh(new THREE.SphereGeometry(d.front ? 0.045 : 0.058, 10, 8), M.skin, `joint-${d.key}`);
      const hand = new THREE.Group();
      const hg = buildHandGeo(d.side, !d.front);
      hand.add(this._mesh(hg.skin, M.skin, `hand-${d.key}`));
      hand.add(this._mesh(hg.claws, M.claw, `claws-${d.key}`));
      root.add(upper, lower, joint, hand);
      this.limbs[d.key] = { def: d, upper, lower, joint, hand };
    }
  }

  // params: { speed, rear, jaw, headYaw, headPitch, lunge, attacking, dt }
  update(dt, time, params = {}) {
    this.time = time;
    const c = this.cur;
    const speed = params.speed ?? 0;
    const moveBlend = clamp(speed / 0.5, 0, 1);
    const stride = clamp(0.2 + speed * 0.075, 0.2, 0.5);
    if (speed > 0.03) {
      const omega = (speed * Math.PI) / (2 * stride);
      this.phase += omega * dt;
    }
    const ph = this.phase;
    const duty = 0.86; // fast lope when moving quickly
    const strideAmp = stride * moveBlend;

    c.rear = damp(c.rear, params.rear ?? 0, 6.5, dt);
    c.jaw = damp(c.jaw, params.jaw ?? 0.18, 9, dt);
    c.headYaw = damp(c.headYaw, params.headYaw ?? 0, 5, dt);
    c.headPitch = damp(c.headPitch, params.headPitch ?? 0.12, 6, dt);
    c.lunge = damp(c.lunge, params.lunge ?? 0, 8, dt);
    const rear = c.rear;

    // Occasional sharp, unnatural head twitch.
    const tick = Math.floor(time * 1.7 + this.seed);
    const tw = (Math.sin(tick * 12.9898 + this.seed * 78.233) * 43758.5453) % 1;
    const twitchTarget = tw > 0.82 ? (tw - 0.905) * 5.0 : 0;
    this.twitch = damp(this.twitch, twitchTarget, 22, dt);

    const bob = Math.sin(ph * 2) * 0.026 * moveBlend + Math.sin(time * 1.6) * 0.008 - 0.055 * clamp((speed - 2.4) / 1.8, 0, 1);
    const roll = Math.sin(ph) * 0.03 * moveBlend + Math.sin(time * 0.9) * 0.008;
    const pitch = -0.115 - rear * 0.93 + Math.sin(ph * 2 + 0.4) * 0.016 * moveBlend;
    const body = this.bodyRig;
    body.position.set(0, 0.82 + bob, -0.42 - 0.11 * rear);
    body.rotation.set(pitch, Math.sin(ph) * 0.035 * moveBlend, roll);
    body.updateMatrix();
    const bodyQ = new THREE.Quaternion().setFromEuler(new THREE.Euler(pitch, Math.sin(ph) * 0.035 * moveBlend, roll, 'XYZ'));
    const bodyPos = body.position;

    // Head counter-pitch keeps the face pointed at the camera while rearing.
    const head = this.headRig;
    head.position.set(0, 0.18 + 0.03 * rear, 1.4 + 0.24 * c.lunge);
    head.rotation.set(
      -pitch * 0.82 + c.headPitch + this.twitch * 0.22 - 0.05 * rear,
      c.headYaw + Math.sin(ph) * 0.08 * moveBlend + this.twitch,
      Math.sin(ph + 1.2) * 0.06 * moveBlend + this.twitch * 0.35 + roll * 0.5
    );
    head.updateMatrix();

    // Jaw + tongue + eyes.
    const chatter = rear > 0.4 ? Math.sin(time * 47) * 0.022 * rear : 0;
    this.jawRig.rotation.x = c.jaw * 1.12 + chatter;
    this.jawRig.rotation.z = Math.sin(time * 2.2) * 0.02 * rear;
    this.tongueRig.rotation.set(0.25 * Math.sin(time * 3.1) * c.jaw, 0.22 * Math.sin(time * 2.3 + 1.0), 0.1 * Math.sin(time * 4.2));
    this.tongueRig.position.z = 0.11 + 0.03 * c.jaw;
    // Hair sways with motion and rears away from the face.
    this.hairGroup.rotation.x = 0.06 * Math.sin(time * 1.9) + 0.16 * rear - 0.1 * moveBlend + 0.07 * Math.sin(ph * 1.0) * moveBlend;
    this.hairGroup.rotation.z = 0.035 * Math.sin(time * 2.35 + 0.4) + 0.05 * roll;
    this.bodyHairGroup.rotation.x = 0.04 * Math.sin(time * 1.6 + 1.2) - 0.08 * moveBlend;
    this.bodyHairGroup.rotation.z = 0.03 * Math.sin(time * 1.3) + roll * 0.4;

    // Visual pulse for anticipation: widen the eyes slightly during threat.
    const eyeScale = 1 + 0.32 * rear;
    this.eyeL.scale.setScalar(eyeScale);
    this.eyeR.scale.setScalar(eyeScale);

    // ---- IK feet ------------------------------------------------------------
    const phases = { FL: ph, FR: ph + Math.PI, BL: ph + Math.PI, BR: ph };
    const liftMax = { FL: 0.15, FR: 0.15, BL: 0.11, BR: 0.11 };
    const tmpA = new THREE.Vector3();
    const tmpT = new THREE.Vector3();
    const dirAT = new THREE.Vector3();
    const pole = new THREE.Vector3();
    const bend = new THREE.Vector3();
    const elbow = new THREE.Vector3();
    const end = new THREE.Vector3();
    const qUpper = new THREE.Quaternion();
    const qLower = new THREE.Quaternion();
    const v1 = new THREE.Vector3();
    const v2 = new THREE.Vector3();

    for (const key of ['FL', 'FR', 'BL', 'BR']) {
      const L = this.limbs[key];
      const d = L.def;
      const p = phases[key] + (key === 'FR' || key === 'BL' ? -0.25 * moveBlend : 0); // slight lope stagger
      // Anchor joint in root-local space.
      tmpA.copy(d.anchor).applyQuaternion(bodyQ).add(bodyPos);

      let footX;
      let footY;
      let footZ;
      let lift = 0;
      let handPitch = 0;
      if (d.front) {
        const swing = Math.cos(p) * strideAmp;
        lift = Math.max(0, -Math.sin(p)) * liftMax[key] * moveBlend;
        const groundX = d.side * 0.3;
        const groundZ = 0.86 + swing;
        const groundY = 0.04 + lift;
        // Rearing: front paws lift off the carpet and claw at chest height.
        const clawSway = Math.sin(time * 3.7 + d.side * 1.1) * 0.05 * rear;
        const rearX = d.side * (0.34 + 0.13 * rear + 0.03 * Math.sin(time * 2.6 + d.side));
        const rearY = 0.8 + 0.07 * Math.sin(time * 2.4 + d.side * 1.8) * rear + 0.08 * Math.max(0, Math.sin(ph + (d.side > 0 ? 0 : Math.PI))) * 0.4;
        const rearZ = 0.63 + clawSway + 0.08 * Math.sin(time * 1.9 + d.side * 0.9);
        footX = lerp(groundX, rearX, rear);
        footY = lerp(groundY, rearY, rear);
        footZ = lerp(groundZ, rearZ, rear);
        handPitch = -0.85 * rear + lift * 1.1 + 0.04 * Math.sin(time * 3 + d.side);
      } else {
        const swing = Math.cos(p) * strideAmp * (1 - 0.3 * rear);
        lift = Math.max(0, -Math.sin(p)) * liftMax[key] * moveBlend * (1 - 0.6 * rear);
        footX = d.side * (0.25 + 0.035 * rear);
        footZ = lerp(-0.78, -0.56, rear) + swing;
        footY = 0.04 + lift;
        handPitch = lift * 0.9 + 0.04;
      }
      tmpT.set(footX, footY, footZ);

      // Solve two-bone IK.
      dirAT.copy(tmpT).sub(tmpA);
      let dist = dirAT.length();
      const L1 = d.l1;
      const L2 = d.l2;
      const maxD = L1 + L2 - 0.012;
      const minD = Math.abs(L1 - L2) + 0.04;
      if (dist < 1e-4) {
        dirAT.set(0, -1, 0);
        dist = 1e-4;
      }
      dirAT.multiplyScalar(1 / dist);
      const clamped = clamp(dist, minD, maxD);
      const along = (L1 * L1 - L2 * L2 + clamped * clamped) / (2 * clamped);
      const h = Math.sqrt(Math.max(0, L1 * L1 - along * along));
      if (d.front) {
        pole.set(d.side * (0.72 + 0.28 * rear), lerp(0.55, -0.38, rear), lerp(-0.72, 0.12, rear));
      } else {
        pole.set(d.side * 0.48, 0.45, 0.82);
      }
      bend.copy(pole).sub(v1.copy(dirAT).multiplyScalar(pole.dot(dirAT)));
      if (bend.lengthSq() < 1e-6) bend.set(d.side, 0.4, -0.2);
      bend.normalize();
      elbow.copy(tmpA).addScaledVector(dirAT, along).addScaledVector(bend, h);
      end.copy(tmpA).addScaledVector(dirAT, clamped);

      v1.copy(elbow).sub(tmpA).normalize();
      qUpper.setFromUnitVectors(UP, v1);
      L.upper.position.copy(tmpA);
      L.upper.quaternion.copy(qUpper);
      v2.copy(end).sub(elbow).normalize();
      qLower.setFromUnitVectors(UP, v2);
      L.lower.position.copy(elbow);
      L.lower.quaternion.copy(qLower);
      L.joint.position.copy(elbow);
      L.hand.position.set(end.x, end.y, end.z);
      L.hand.rotation.set(handPitch, d.side * (0.1 + 0.08 * rear), d.side * (d.front ? 0.16 * rear : 0.04));
    }
  }
}
