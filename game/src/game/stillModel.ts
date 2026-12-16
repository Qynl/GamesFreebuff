/**
 * Procedural "Still" creature model, shared by the in-world entity and the in-engine jumpscare rig.
 * Everything is generated in code: wet mottled skin maps, articulated gaunt anatomy, fresnel rim
 * light, noise-perturbed vertices and a shimmering surface point cloud.
 */

import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { mulberry32, type RNG } from './rng';

export interface StillRig {
  root: THREE.Group;
  torso: THREE.Group;
  head: THREE.Group;
  jaw: THREE.Group;
  armL: THREE.Group;
  armR: THREE.Group;
  elbowL: THREE.Group;
  elbowR: THREE.Group;
  legL: THREE.Group;
  legR: THREE.Group;
  kneeL: THREE.Group;
  kneeR: THREE.Group;
  bodyMat: THREE.MeshPhysicalMaterial;
  eyeMat: THREE.MeshStandardMaterial;
  cloudMat: THREE.ShaderMaterial;
  setTime(now: number): void;
  setCloud(opacity: number, colorHex: number): void;
  setShimmer(v: number): void;
  setRim(v: number): void;
  dispose(): void;
}

type Vec3 = [number, number, number];

let cachedMaps: { map: THREE.CanvasTexture; bump: THREE.CanvasTexture } | null = null;

function skinMaps(): { map: THREE.CanvasTexture; bump: THREE.CanvasTexture } {
  if (cachedMaps) return cachedMaps;
  const rng = mulberry32(0x571a1);

  // ---- Albedo: cold, bruised, mottled skin with veins, pores and drip stains.
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = 'rgb(60,68,66)';
  ctx.fillRect(0, 0, 512, 512);
  const palette: Array<[number, number, number]> = [
    [148, 154, 146],
    [38, 50, 54],
    [86, 100, 96],
    [74, 56, 48],
    [26, 34, 38],
    [162, 166, 154],
  ];
  for (let i = 0; i < 150; i++) {
    const x = rng() * 512;
    const y = rng() * 512;
    const r = 18 + rng() * 120;
    const col = palette[Math.floor(rng() * palette.length)];
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    const a = 0.12 + rng() * 0.26;
    g.addColorStop(0, `rgba(${col[0]},${col[1]},${col[2]},${a})`);
    g.addColorStop(1, `rgba(${col[0]},${col[1]},${col[2]},0)`);
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  // Vertical wet drips / decay streaks.
  for (let i = 0; i < 120; i++) {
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
  // Branching veins.
  for (let i = 0; i < 42; i++) {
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
  // Pores and micro-mottling.
  for (let i = 0; i < 9000; i++) {
    const x = rng() * 512;
    const y = rng() * 512;
    const dark = rng() < 0.6;
    ctx.fillStyle = dark ? `rgba(8,14,16,${0.08 + rng() * 0.2})` : `rgba(176,186,172,${0.04 + rng() * 0.12})`;
    const s = 0.6 + rng() * 1.7;
    ctx.fillRect(x, y, s, s);
  }
  // Short creases.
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
  // Overall multiply pass so the skin stays dark under the torch; the veins and mottling still read.
  ctx.fillStyle = 'rgba(5,9,10,0.03)';
  ctx.fillRect(0, 0, 512, 512);
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.anisotropy = 4;

  // ---- Bump: lumpy scar tissue, pores and creases.
  const b = document.createElement('canvas');
  b.width = 256;
  b.height = 256;
  const bctx = b.getContext('2d')!;
  bctx.fillStyle = 'rgb(128,128,128)';
  bctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 220; i++) {
    const x = rng() * 256;
    const y = rng() * 256;
    const r = 4 + rng() * 28;
    const g = bctx.createRadialGradient(x, y, 0, x, y, r);
    const v = rng() < 0.5 ? 70 : 190;
    g.addColorStop(0, `rgba(${v},${v},${v},0.22)`);
    g.addColorStop(1, `rgba(${v},${v},${v},0)`);
    bctx.fillStyle = g;
    bctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  for (let i = 0; i < 2400; i++) {
    const x = rng() * 256;
    const y = rng() * 256;
    bctx.fillStyle = rng() < 0.5 ? `rgba(40,40,40,${0.1 + rng() * 0.3})` : `rgba(220,220,220,${0.08 + rng() * 0.22})`;
    const s = 0.8 + rng() * 2.2;
    bctx.fillRect(x, y, s, s);
  }
  for (let i = 0; i < 260; i++) {
    const x = rng() * 256;
    const y = rng() * 256;
    bctx.strokeStyle = `rgba(30,30,30,${0.12 + rng() * 0.3})`;
    bctx.lineWidth = 0.8 + rng();
    bctx.beginPath();
    bctx.moveTo(x, y);
    bctx.lineTo(x + (rng() - 0.5) * 26, y + (rng() - 0.5) * 12);
    bctx.stroke();
  }
  const bump = new THREE.CanvasTexture(b);
  bump.wrapS = bump.wrapT = THREE.RepeatWrapping;
  cachedMaps = { map, bump };
  return cachedMaps;
}

// ---- Geometry helpers -------------------------------------------------------

function placed(geo: THREE.BufferGeometry, pos: Vec3, rot: Vec3 = [0, 0, 0], scale: Vec3 = [1, 1, 1]): THREE.BufferGeometry {
  const m = new THREE.Matrix4().compose(
    new THREE.Vector3(pos[0], pos[1], pos[2]),
    new THREE.Quaternion().setFromEuler(new THREE.Euler(rot[0], rot[1], rot[2])),
    new THREE.Vector3(scale[0], scale[1], scale[2]),
  );
  geo.applyMatrix4(m);
  return geo;
}

function ell(rx: number, ry: number, rz: number, x: number, y: number, z: number, rot: Vec3 = [0, 0, 0], seg = 18): THREE.BufferGeometry {
  const g = new THREE.SphereGeometry(1, seg, Math.max(8, Math.round(seg * 0.66)));
  return placed(g, [x, y, z], rot, [rx, ry, rz]);
}

/** Tapered bone segment from p0 (radius r0) to p1 (radius r1). */
function bone(p0: Vec3, p1: Vec3, r0: number, r1: number, radial = 12): THREE.BufferGeometry {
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

function chain(geos: THREE.BufferGeometry[], pts: Vec3[], radii: number[], radial = 7): void {
  for (let i = 0; i < pts.length - 1; i++) {
    geos.push(bone(pts[i], pts[i + 1], radii[i], radii[i + 1], radial));
    if (i > 0) geos.push(ell(radii[i] * 1.12, radii[i] * 1.12, radii[i] * 1.12, pts[i][0], pts[i][1], pts[i][2], [0, 0, 0], 8));
  }
}

function merge(geos: THREE.BufferGeometry[]): THREE.BufferGeometry {
  if (geos.length === 1) return geos[0];
  const merged = mergeGeometries(geos, false);
  for (const g of geos) g.dispose();
  if (!merged) throw new Error('Still geometry merge failed');
  return merged;
}

function cloudFromGeometry(geo: THREE.BufferGeometry, count: number, rng: RNG, offset = 0.015): THREE.BufferGeometry | null {
  const pos = geo.getAttribute('position');
  const nor = geo.getAttribute('normal');
  if (!pos || !nor || pos.count === 0) return null;
  const arr = new Float32Array(count * 3);
  const phases = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const idx = Math.floor(rng() * pos.count);
    const o = offset * (0.6 + rng() * 0.9);
    arr[i * 3] = pos.getX(idx) + nor.getX(idx) * o;
    arr[i * 3 + 1] = pos.getY(idx) + nor.getY(idx) * o;
    arr[i * 3 + 2] = pos.getZ(idx) + nor.getZ(idx) * o;
    phases[i] = rng();
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(arr, 3));
  g.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
  return g;
}

// ---- Rig construction -------------------------------------------------------

export interface StillRigOptions {
  /** Multiplier for surface cloud point counts. */
  density?: number;
  /** Brighter rim / cloud defaults for the jumpscare rig. */
  jumpscare?: boolean;
}

export function createStillRig(seed: number, opts: StillRigOptions = {}): StillRig {
  const rng = mulberry32(seed ^ 0x57a11);
  const density = opts.density ?? 1;
  const maps = skinMaps();

  const uniforms = {
    uStillTime: { value: 0 },
    uStillShimmer: { value: 0 },
    uStillRim: { value: opts.jumpscare ? 1.15 : 0.82 },
    uStillRimColor: { value: new THREE.Color(0x7fd3e6) },
  };

  const bodyMat = new THREE.MeshPhysicalMaterial({
    map: maps.map,
    bumpMap: maps.bump,
    bumpScale: 0.085,
    color: 0x9ca59f,
    roughness: 0.9,
    metalness: 0.0,
    specularIntensity: 0.12,
    clearcoat: 0.03,
    clearcoatRoughness: 0.5,
    sheen: 0.0,
    sheenRoughness: 0.85,
    sheenColor: new THREE.Color(0x5d858f),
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
         transformed += objectNormal * ((stillN1 * 0.0105 + stillN2 * 0.0038) * (0.4 + uStillShimmer * 1.25));`,
      );
    shader.fragmentShader =
      'uniform float uStillTime;\nuniform float uStillShimmer;\nuniform float uStillRim;\nuniform vec3 uStillRimColor;\n' +
      shader.fragmentShader.replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
         vec3 stillView = normalize(vViewPosition);
         float stillFres = pow(1.0 - clamp(abs(dot(normalize(normal), stillView)), 0.0, 1.0), 3.4);
         float stillScan = 0.84 + 0.16 * sin(stillView.y * 42.0 + uStillTime * 2.6);
         totalEmissiveRadiance += uStillRimColor * stillFres * uStillRim * stillScan * (0.15 + uStillShimmer * 0.12);`,
      );
  };
  bodyMat.customProgramCacheKey = () => 'stillSkinV1';

  const eyeMat = new THREE.MeshStandardMaterial({
    color: 0x9fb4ad,
    roughness: 0.28,
    metalness: 0.05,
    emissive: new THREE.Color(0x78aeb9),
    emissiveIntensity: 0.55,
  });
  const eyeWhiteMat = new THREE.MeshStandardMaterial({
    color: 0x343a36,
    roughness: 0.62,
    metalness: 0.0,
    emissive: new THREE.Color(0x05090a),
    emissiveIntensity: 0.25,
  });
  const voidMat = new THREE.MeshStandardMaterial({ color: 0x020303, roughness: 0.92, metalness: 0.0 });
  const teethMat = new THREE.MeshStandardMaterial({ color: 0x77725f, roughness: 0.46, metalness: 0.0 });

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

  const finish = (parent: THREE.Object3D, geos: THREE.BufferGeometry[], mat: THREE.Material, cloudCount: number, cast = true): THREE.Mesh => {
    const merged = merge(geos);
    const mesh = new THREE.Mesh(merged, mat);
    mesh.castShadow = cast;
    mesh.receiveShadow = true;
    parent.add(mesh);
    const n = Math.round(cloudCount * density);
    if (n > 0) {
      const cg = cloudFromGeometry(merged, n, rng);
      if (cg) {
        const pts = new THREE.Points(cg, cloudMat);
        pts.frustumCulled = false;
        pts.renderOrder = 5;
        pts.visible = false;
        parent.add(pts);
      }
    }
    return mesh;
  };

  // ---------------- Torso, pelvis, neck ----------------
  const torso = new THREE.Group();
  root.add(torso);
  const tg: THREE.BufferGeometry[] = [];
  // Pelvis and hip bones.
  tg.push(ell(0.158, 0.14, 0.112, 0, 1.52, 0));
  tg.push(ell(0.052, 0.058, 0.07, -0.145, 1.535, 0.012));
  tg.push(ell(0.05, 0.056, 0.068, 0.142, 1.53, 0.01));
  tg.push(ell(0.12, 0.085, 0.095, 0, 1.44, -0.005));
  // Iliac / hip connectors flowing into the thighs (no floating hip bones).
  tg.push(ell(0.076, 0.125, 0.085, -0.088, 1.462, 0.002));
  tg.push(ell(0.074, 0.12, 0.083, 0.086, 1.455, 0.002));
  // Sunken waist and belly.
  tg.push(ell(0.122, 0.16, 0.092, 0.005, 1.67, 0.005));
  tg.push(ell(0.13, 0.15, 0.098, 0, 1.8, 0.03));
  // Oblique muscles bridging ribcage and pelvis.
  tg.push(ell(0.058, 0.13, 0.075, -0.072, 1.62, 0.004, [0, 0, 0.12]));
  tg.push(ell(0.056, 0.125, 0.072, 0.07, 1.61, 0.004, [0, 0, -0.1]));
  // Ribcage: two overlapping masses, wider at the top.
  tg.push(ell(0.2, 0.24, 0.135, 0, 1.99, 0.0));
  tg.push(ell(0.225, 0.165, 0.145, 0.005, 2.12, 0.008));
  // Sternum.
  tg.push(bone([0.004, 2.235, 0.108], [0.002, 1.89, 0.112], 0.022, 0.024, 10));
  // Clavicles (left sits higher).
  tg.push(bone([-0.022, 2.262, 0.092], [-0.29, 2.285, 0.018], 0.02, 0.018, 10));
  tg.push(bone([0.022, 2.25, 0.092], [0.275, 2.235, 0.016], 0.02, 0.017, 10));
  // Trapezius slopes.
  tg.push(ell(0.14, 0.055, 0.075, -0.15, 2.295, -0.018, [0, 0, -0.16]));
  tg.push(ell(0.135, 0.05, 0.07, 0.14, 2.255, -0.02, [0, 0, 0.16]));
  // Shoulder joints (asymmetric: left higher and heavier).
  tg.push(ell(0.064, 0.066, 0.064, -0.3, 2.29, 0.0));
  tg.push(ell(0.058, 0.06, 0.058, 0.276, 2.225, 0.0));
  // Scapulae and back muscles.
  tg.push(ell(0.08, 0.12, 0.038, -0.13, 2.11, -0.108, [0.08, 0, 0.14]));
  tg.push(ell(0.078, 0.115, 0.036, 0.13, 2.09, -0.106, [0.08, 0, -0.14]));
  tg.push(ell(0.042, 0.27, 0.052, -0.062, 1.94, -0.095));
  tg.push(ell(0.042, 0.26, 0.05, 0.062, 1.93, -0.095));
  // Spine knobs.
  for (let i = 0; i < 8; i++) {
    const y = 1.57 + i * 0.09;
    tg.push(ell(0.024, 0.03, 0.03, 0.006 + Math.sin(i * 0.8) * 0.008, y, -0.132, [0, 0, 0], 10));
  }
  // Gaunt ribs under the skin.
  for (const s of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      const y = 2.115 - i * 0.072;
      tg.push(bone([s * 0.045, y, 0.118], [s * 0.172, y - 0.05, 0.072], 0.012, 0.011, 8));
      tg.push(bone([s * 0.172, y - 0.05, 0.072], [s * 0.19, y - 0.075, 0.0], 0.011, 0.009, 8));
    }
  }
  // Neck (long, crooked, slightly forward).
  tg.push(bone([0.004, 2.27, 0.012], [0.012, 2.43, 0.034], 0.06, 0.045, 14));
  tg.push(bone([0.012, 2.42, 0.034], [0.006, 2.545, 0.048], 0.046, 0.041, 14));
  // Neck tendons.
  tg.push(bone([-0.048, 2.3, 0.068], [-0.022, 2.52, 0.086], 0.013, 0.01, 8));
  tg.push(bone([0.05, 2.28, 0.066], [0.03, 2.5, 0.085], 0.013, 0.009, 8));
  finish(torso, tg, bodyMat, 260);

  // ---------------- Head ----------------
  const head = new THREE.Group();
  head.position.set(0, 2.535, 0.043);
  head.scale.set(1.32, 1.08, 1.2);
  torso.add(head);
  const hg: THREE.BufferGeometry[] = [];
  // Cranium: tall narrow dome, elongated back.
  hg.push(ell(0.086, 0.142, 0.104, 0, 0.148, -0.012));
  hg.push(ell(0.052, 0.066, 0.056, 0.004, 0.235, -0.012));
  // Face mass and midface.
  hg.push(ell(0.069, 0.118, 0.08, 0.002, 0.02, 0.034));
  hg.push(ell(0.055, 0.062, 0.056, 0.004, -0.008, 0.032));
  // Temples (kept low so the skull stays narrow).
  hg.push(ell(0.015, 0.044, 0.04, -0.062, 0.088, 0.01, [0, 0, 0.18]));
  hg.push(ell(0.014, 0.042, 0.038, 0.063, 0.082, 0.008, [0, 0, -0.16]));
  // Asymmetric brow ridge.
  hg.push(bone([-0.071, 0.108, 0.077], [0.066, 0.098, 0.085], 0.021, 0.017, 12));
  hg.push(ell(0.022, 0.018, 0.022, 0.002, 0.11, 0.096));
  // Cheekbones / zygomatic arches.
  hg.push(bone([-0.024, 0.016, 0.097], [-0.069, 0.033, 0.052], 0.015, 0.012, 9));
  hg.push(bone([0.025, 0.014, 0.097], [0.067, 0.03, 0.054], 0.014, 0.012, 9));
  hg.push(ell(0.017, 0.018, 0.024, -0.058, 0.026, 0.068));
  hg.push(ell(0.016, 0.017, 0.022, 0.058, 0.024, 0.068));
  // Eyelid ridges around sunken sockets.
  hg.push(bone([-0.068, 0.088, 0.083], [-0.017, 0.09, 0.088], 0.012, 0.011, 8));
  hg.push(bone([-0.063, 0.068, 0.084], [-0.021, 0.069, 0.089], 0.009, 0.008, 8));
  hg.push(bone([0.02, 0.081, 0.086], [0.066, 0.076, 0.082], 0.011, 0.011, 8));
  hg.push(bone([0.022, 0.061, 0.085], [0.062, 0.06, 0.084], 0.008, 0.008, 8));
  // Crooked nose bridge, small tip and low nostril wings (no ball nose).
  hg.push(bone([-0.005, 0.096, 0.088], [0.006, 0.004, 0.094], 0.009, 0.0085, 10));
  hg.push(ell(0.0055, 0.02, 0.009, -0.008, 0.044, 0.084, [0, 0, 0.12]));
  hg.push(ell(0.0055, 0.02, 0.009, 0.011, 0.042, 0.084, [0, 0, -0.12]));
  hg.push(ell(0.0065, 0.006, 0.0065, 0.006, -0.004, 0.095));
  hg.push(ell(0.0055, 0.005, 0.006, -0.008, -0.008, 0.094));
  hg.push(ell(0.0055, 0.005, 0.006, 0.02, -0.01, 0.093));
  // Upper lip plane and philtrum.
  hg.push(ell(0.049, 0.021, 0.024, 0.002, -0.052, 0.083));
  hg.push(bone([0.002, -0.028, 0.102], [0.002, -0.046, 0.104], 0.007, 0.006, 7));
  // Ears (flat, tight to the skull).
  hg.push(ell(0.008, 0.036, 0.02, -0.083, 0.03, -0.01, [0, 0.3, -0.12]));
  hg.push(ell(0.007, 0.032, 0.018, 0.082, 0.022, -0.01, [0, -0.3, 0.1]));
  finish(head, hg, bodyMat, 125);

  // Dark sockets, wet eyeballs, irises and pupils.
  const sockets: THREE.BufferGeometry[] = [
    ell(0.034, 0.028, 0.008, -0.042, 0.081, 0.089, [0, 0, 0.05], 14),
    ell(0.031, 0.025, 0.008, 0.044, 0.072, 0.088, [0, 0, -0.05], 14),
    // Mouth cavity (sits just proud of the lips so it reads as a dark maw from any angle) and nostrils.
    ell(0.036, 0.03, 0.017, 0.002, -0.064, 0.095, [0, 0, 0.02], 14),
    ell(0.0048, 0.0048, 0.005, -0.008, -0.02, 0.104, [0, 0, 0], 8),
    ell(0.0048, 0.0048, 0.005, 0.02, -0.021, 0.103, [0, 0, 0], 8),
    ell(0.006, 0.008, 0.006, -0.04, 0.08, 0.098, [0, 0, 0], 8),
    ell(0.0055, 0.007, 0.0055, 0.043, 0.071, 0.094, [0, 0, 0], 8),
  ];
  finish(head, sockets, voidMat, 0, false);
  const whites: THREE.BufferGeometry[] = [
    ell(0.0138, 0.0128, 0.0125, -0.042, 0.081, 0.087, [0, 0, 0], 14),
    ell(0.0122, 0.0108, 0.0115, 0.044, 0.072, 0.0855, [0, 0, 0], 14),
  ];
  finish(head, whites, eyeWhiteMat, 0, false);
  const irises: THREE.BufferGeometry[] = [
    ell(0.0066, 0.0072, 0.0036, -0.040, 0.081, 0.0975, [0, 0, 0.08], 12),
    ell(0.0056, 0.0061, 0.0034, 0.042, 0.0715, 0.095, [0, 0, -0.06], 12),
  ];
  finish(head, irises, eyeMat, 0, false);
  const pupils: THREE.BufferGeometry[] = [
    ell(0.0027, 0.0033, 0.0017, -0.0399, 0.0806, 0.1008, [0, 0, 0], 10),
    ell(0.0023, 0.003, 0.0016, 0.042, 0.0712, 0.098, [0, 0, 0], 10),
  ];
  finish(head, pupils, voidMat, 0, false);
  // Upper teeth, slightly irregular.
  const upperTeeth: THREE.BufferGeometry[] = [];
  const toothX = [-0.03, -0.019, -0.008, 0.004, 0.016, 0.028];
  toothX.forEach((x) => {
    const len = 0.009 + rng() * 0.0055;
    upperTeeth.push(ell(0.0052, len, 0.006, x, -0.06 - rng() * 0.003, 0.107 - Math.abs(x) * 0.18, [rng() * 0.25 - 0.12, 0, (rng() - 0.5) * 0.25], 8));
  });
  finish(head, upperTeeth, teethMat, 0, false);

  // ---------------- Jaw ----------------
  // Group pivot sits near the ear so opening rotates the chin down and back.
  const jaw = new THREE.Group();
  jaw.position.set(0, -0.028, -0.004);
  head.add(jaw);
  const jg: THREE.BufferGeometry[] = [];
  // Coordinates are in closed-head space shifted by -pivot = (+0, +0.028, +0.004).
  jg.push(ell(0.048, 0.044, 0.052, 0.003, -0.084, 0.064));
  jg.push(ell(0.036, 0.026, 0.042, 0.002, -0.06, 0.05));
  jg.push(bone([-0.064, 0.014, 0.004], [-0.038, -0.075, 0.052], 0.018, 0.014, 9));
  jg.push(bone([0.062, 0.014, 0.002], [0.04, -0.073, 0.052], 0.017, 0.013, 9));
  jg.push(ell(0.035, 0.013, 0.016, 0.002, -0.042, 0.083));
  // Chin cleft asymmetry.
  jg.push(ell(0.012, 0.014, 0.02, 0.014, -0.102, 0.078));
  finish(jaw, jg, bodyMat, 38);
  const lowerTeeth: THREE.BufferGeometry[] = [];
  const lowX = [-0.027, -0.016, -0.005, 0.007, 0.019, 0.029];
  lowX.forEach((x) => {
    const len = 0.008 + rng() * 0.005;
    lowerTeeth.push(ell(0.0048, len, 0.0055, x, -0.036 - rng() * 0.002, 0.103 - Math.abs(x) * 0.2, [rng() * 0.2 - 0.1, 0, (rng() - 0.5) * 0.3], 8));
  });
  finish(jaw, lowerTeeth, teethMat, 0, false);

  // ---------------- Arms ----------------
  const buildHand = (geos: THREE.BufferGeometry[], wristY: number, side: number, fingerScale: number): void => {
    geos.push(ell(0.045, 0.06, 0.022, 0, wristY - 0.055, 0.011));
    // Hand tendons on the back.
    for (let i = 0; i < 4; i++) {
      const x = -0.03 + i * 0.02;
      geos.push(bone([x * 0.5, wristY - 0.012, 0.006], [x, wristY - 0.095, 0.02], 0.006, 0.005, 6));
    }
    const xs = [-0.033, -0.011, 0.011, 0.033];
    xs.forEach((bx, i) => {
      const len = (0.205 + (i === 1 || i === 2 ? 0.035 : 0)) * fingerScale * (0.9 + rng() * 0.22);
      const splay = (i - 1.5) * 0.012;
      const pts: Vec3[] = [
        [bx, wristY - 0.108, 0.013],
        [bx + splay * 0.3, wristY - 0.108 - len * 0.4, 0.036],
        [bx + splay * 0.7, wristY - 0.108 - len * 0.72, 0.054],
        [bx + splay + (rng() - 0.2) * 0.018, wristY - 0.108 - len, 0.036 + (i % 2) * 0.016],
      ];
      chain(geos, pts, [0.0115, 0.0092, 0.007, 0.0042], 7);
      geos.push(ell(0.007, 0.012, 0.005, bx, wristY - 0.102, 0.03, [0.3, 0, 0], 8));
    });
    const tpts: Vec3[] = [
      [side * 0.04, wristY - 0.042, 0.018],
      [side * 0.078, wristY - 0.086, 0.044],
      [side * 0.097, wristY - 0.14, 0.062],
      [side * 0.085, wristY - 0.185, 0.05],
    ];
    chain(geos, tpts, [0.013, 0.0102, 0.008, 0.0046], 7);
  };

  const buildArm = (side: -1 | 1, upperLen: number, foreLen: number, fingerScale: number) => {
    const arm = new THREE.Group();
    arm.position.set(side * (side < 0 ? 0.335 : 0.305), side < 0 ? 2.302 : 2.235, 0);
    torso.add(arm);
    const ag: THREE.BufferGeometry[] = [];
    // Deltoid cap blends into the torso shoulder instead of reading as a ball joint.
    ag.push(ell(0.084, 0.15, 0.086, side * -0.018, -0.07, 0.002));
    ag.push(ell(0.064, 0.115, 0.068, side * 0.008, -0.165, 0.006));
    ag.push(bone([0, -0.045, 0], [0.004 * side, -(upperLen - 0.025), 0.004], 0.056, 0.042, 12));
    ag.push(ell(0.055, 0.19, 0.058, side * 0.006, -upperLen * 0.48, 0.014));
    ag.push(ell(0.046, 0.17, 0.05, -side * 0.004, -upperLen * 0.45, -0.016));
    finish(arm, ag, bodyMat, 78);

    const elbow = new THREE.Group();
    elbow.position.set(0, -upperLen, 0);
    arm.add(elbow);
    const eg: THREE.BufferGeometry[] = [];
    eg.push(ell(0.04, 0.044, 0.042, 0, 0, 0));
    eg.push(ell(0.018, 0.022, 0.018, side * 0.036, 0.005, -0.012));
    // Slightly bowed forearm.
    eg.push(bone([0, -0.012, 0], [side * 0.01, -foreLen * 0.5, 0.022], 0.043, 0.034, 12));
    eg.push(bone([side * 0.01, -foreLen * 0.5, 0.022], [0, -foreLen, 0.008], 0.034, 0.027, 12));
    eg.push(ell(0.048, 0.16, 0.05, side * 0.006, -foreLen * 0.34, 0.024));
    eg.push(ell(0.04, 0.13, 0.042, -side * 0.004, -foreLen * 0.3, -0.012));
    eg.push(bone([0, -0.03, -0.026], [0, -foreLen + 0.02, -0.018], 0.012, 0.009, 7));
    eg.push(ell(0.028, 0.03, 0.023, 0, -foreLen - 0.006, 0.006));
    buildHand(eg, -foreLen - 0.035, side, fingerScale);
    finish(elbow, eg, bodyMat, 130);
    return { arm, elbow };
  };
  const armL = buildArm(-1, 0.62, 0.64, 1.0);
  const armR = buildArm(1, 0.665, 0.665, 1.1);

  // ---------------- Legs ----------------
  const buildLeg = (side: -1 | 1, hipX: number, hipY: number) => {
    const leg = new THREE.Group();
    leg.position.set(hipX, hipY, 0);
    root.add(leg);
    const g: THREE.BufferGeometry[] = [];
    g.push(ell(0.094, 0.16, 0.09, 0.004 * side, -0.012, 0));
    g.push(ell(0.074, 0.125, 0.076, side * 0.012, -0.13, 0.014));
    g.push(bone([0, -0.05, 0], [side * 0.004, -0.77, 0.004], 0.077, 0.054, 14));
    g.push(ell(0.068, 0.215, 0.066, side * 0.004, -0.37, 0.02));
    g.push(ell(0.06, 0.195, 0.058, -side * 0.006, -0.4, -0.02));
    g.push(ell(0.036, 0.055, 0.026, 0, -0.74, 0.042));
    finish(leg, g, bodyMat, 95);

    const knee = new THREE.Group();
    knee.position.set(0, -0.78, 0);
    leg.add(knee);
    const kg: THREE.BufferGeometry[] = [];
    kg.push(ell(0.045, 0.044, 0.045, 0, 0, 0.003));
    kg.push(ell(0.036, 0.048, 0.026, 0, 0.004, 0.041));
    kg.push(bone([0, -0.022, 0], [0, -0.645, 0.002], 0.045, 0.03, 12));
    kg.push(ell(0.057, 0.16, 0.05, 0, -0.19, -0.034));
    kg.push(ell(0.048, 0.185, 0.048, side * 0.006, -0.32, 0.006));
    kg.push(bone([0, -0.06, 0.032], [0, -0.62, 0.02], 0.013, 0.01, 7));
    kg.push(ell(0.033, 0.036, 0.032, 0, -0.663, 0.002));
    // Long, bare foot with splayed toes.
    kg.push(ell(0.036, 0.032, 0.048, 0, -0.691, -0.04));
    kg.push(bone([0, -0.701, -0.032], [0, -0.705, 0.105], 0.036, 0.035, 10));
    kg.push(ell(0.047, 0.021, 0.072, 0, -0.704, 0.148));
    const toeX = [-0.031, -0.011, 0.01, 0.03];
    toeX.forEach((x, i) => {
      const len = 0.045 + (i === 0 ? 0.012 : 0) + rng() * 0.014;
      kg.push(bone([x, -0.709, 0.185], [x + (rng() - 0.5) * 0.012, -0.713, 0.185 + len], 0.011, 0.0075, 7));
      kg.push(ell(0.0085, 0.008, 0.014, x, -0.713, 0.185 + len, [0, 0, 0], 8));
    });
    finish(knee, kg, bodyMat, 90);
    return { leg, knee };
  };
  const legL = buildLeg(-1, -0.118, 1.505);
  const legR = buildLeg(1, 0.114, 1.498);

  root.traverse((o) => {
    if ((o as THREE.Mesh).isMesh) o.frustumCulled = false;
  });

  const rig: StillRig = {
    root,
    torso,
    head,
    jaw,
    armL: armL.arm,
    armR: armR.arm,
    elbowL: armL.elbow,
    elbowR: armR.elbow,
    legL: legL.leg,
    legR: legR.leg,
    kneeL: legL.knee,
    kneeR: legR.knee,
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
      root.traverse((obj) => {
        const m = obj as THREE.Mesh;
        if ((m.isMesh || (obj as THREE.Points).isPoints) && m.geometry) geos.add(m.geometry);
      });
      for (const g of geos) g.dispose();
      for (const m of [bodyMat, eyeMat, eyeWhiteMat, voidMat, teethMat, cloudMat]) m.dispose();
      root.removeFromParent();
    },
  };
  return rig;
}
