/** Scene assembly: architecture, props, practical lights, wet-floor reflector, archive door and point cloud. */

import * as THREE from 'three';
import { Reflector } from 'three/addons/objects/Reflector.js';
import {
  CORRIDOR_H,
  GRID,
  ROOM_H,
  TILE,
  Tile,
  cellCenter,
  type Layout,
  type Room,
  tileAt,
} from './generator';
import type { Theme } from './lore';
import {
  WorldBuilder,
  getBucketDef,
  mergePointSamples,
  sampleGeometryPoints,
  type BucketKey,
  type PointSample,
  type SampleRegion,
} from './geometry';
import {
  beaconLampPosition,
  buildArchitecture,
  buildProps,
  coreInteractPos,
  archiveKeypadLed,
} from './props';
import type { TextureLibrary } from './textures';
import { makeBeamMaterial } from './effects';
import { LidarSystem } from './lidar';
import { clamp, hashString, mulberry32, smoothstep } from './rng';
import type { Quality } from './save';

export interface WorldFrameState {
  lockdown: boolean;
  beaconsOn: boolean[];
  coreTaken: boolean;
  archiveUnlocked: boolean;
  pulseRadius: number;
  pulseIntensity: number;
  reducedFlashes: boolean;
}

const WetFloorShader = {
  name: 'WetFloorShader',
  uniforms: {
    color: { value: null as THREE.Color | null },
    tDiffuse: { value: null as THREE.Texture | null },
    textureMatrix: { value: null as THREE.Matrix4 | null },
    tFloorMap: { value: null as THREE.Texture | null },
    uTime: { value: 0 },
    uWet: { value: 0.82 },
    uPulseRadius: { value: 0 },
    uPulse: { value: 0 },
    uLockdown: { value: 0 },
    uPulseOrigin: { value: new THREE.Vector3(0, 1.6, 0) },
  },
  vertexShader: /* glsl */ `
    uniform mat4 textureMatrix;
    varying vec4 vUv;
    varying vec3 vWorldPos;
    void main() {
      vUv = textureMatrix * vec4(position, 1.0);
      vec4 wp = modelMatrix * vec4(position, 1.0);
      vWorldPos = wp.xyz;
      gl_Position = projectionMatrix * viewMatrix * wp;
    }
  `,
  fragmentShader: /* glsl */ `
    uniform vec3 color;
    uniform sampler2D tDiffuse;
    uniform sampler2D tFloorMap;
    uniform float uTime;
    uniform float uWet;
    uniform float uPulseRadius;
    uniform float uPulse;
    uniform float uLockdown;
    varying vec4 vUv;
    varying vec3 vWorldPos;

    float hash21(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }
    float vnoise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      float a = hash21(i);
      float b = hash21(i + vec2(1.0, 0.0));
      float c = hash21(i + vec2(0.0, 1.0));
      float d = hash21(i + vec2(1.0, 1.0));
      return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
    }
    float fbm(vec2 p) {
      float s = 0.0;
      float a = 0.5;
      for (int i = 0; i < 4; i++) {
        s += vnoise(p) * a;
        p = p * 2.03 + vec2(13.1, 7.7);
        a *= 0.5;
      }
      return s;
    }

    void main() {
      vec3 floorCol = texture2D(tFloorMap, vWorldPos.xz * 0.245).rgb;
      floorCol = pow(max(floorCol, vec3(0.0)), vec3(2.2));
      vec2 xz = vWorldPos.xz;
      float macro = fbm(xz * 0.145 + vec2(3.7, 1.3));
      float detail = fbm(xz * 0.58 + vec2(8.1, 2.4));
      float grain = vnoise(xz * 5.3);
      float puddle = smoothstep(0.4, 0.635, macro * 0.72 + detail * 0.28) * uWet;
      // A little damp film always remains even in the dry areas.
      float damp = 0.12 + 0.2 * smoothstep(0.35, 0.6, detail);
      vec3 dry = floorCol * color * (0.7 + grain * 0.34) * 0.86;

      vec2 proj = vUv.xy / max(vUv.w, 0.0001);
      vec2 rip = vec2(
        fbm(xz * 1.9 + vec2(uTime * 0.06, 0.0)),
        fbm(xz * 1.9 + vec2(4.2, -uTime * 0.05))
      ) - 0.5;
      // Slow drip rings spread across the standing water; each cell fires on its own cycle.
      vec2 rcell = xz * 0.42;
      vec2 rc = floor(rcell);
      float rh = hash21(rc + 11.3);
      float rcyc = fract(uTime * (0.085 + rh * 0.055) + rh * 5.0);
      vec2 rcen = rc + 0.5 + (vec2(hash21(rc + 3.7), hash21(rc + 9.1)) - 0.5) * 0.55;
      vec2 rv = rcell - rcen;
      float rd = length(rv);
      float rrad = rcyc * 0.58;
      float rq = (rd - rrad) / 0.05;
      float rring = exp(-rq * rq) * (1.0 - rcyc) * smoothstep(0.0, 0.07, rcyc);
      float rmask = step(0.52, rh) * puddle;
      vec2 rdir = rv / max(rd, 0.0001);
      float blur = mix(0.017, 0.0016, puddle);
      vec3 refl = vec3(0.0);
      float wsum = 0.0;
      for (int i = 0; i < 7; i++) {
        float fi = float(i);
        float ang = fi * 2.399 + 0.4;
        float rr = sqrt((fi + 0.5) / 7.0);
        vec2 off = vec2(cos(ang), sin(ang)) * rr * blur;
        off += rip * mix(0.016, 0.0025, puddle);
        off += rdir * rring * rmask * 0.0042;
        float w = 1.0 - rr * 0.32;
        vec2 suv = clamp(proj + off, vec2(0.004), vec2(0.996));
        refl += texture2D(tDiffuse, suv).rgb * w;
        wsum += w;
      }
      refl /= wsum;

      float edge = smoothstep(0.0, 0.055, proj.x) * smoothstep(1.0, 0.945, proj.x)
                 * smoothstep(0.0, 0.055, proj.y) * smoothstep(1.0, 0.945, proj.y);
      vec3 V = normalize(cameraPosition - vWorldPos);
      float fres = pow(1.0 - clamp(V.y, 0.0, 1.0), 2.5);
      float reflAmt = mix(damp, 0.94, puddle) * mix(0.42, 1.0, fres) * edge;
      vec3 base = mix(dry, dry * 0.3, puddle);
      // Slight cold tint in the water, then add real reflected scene light.
      vec3 col = base + refl * reflAmt * vec3(0.9, 0.97, 1.0);
      col += refl * (1.0 - puddle) * 0.045 * fres * edge;
      col += vec3(0.42, 0.68, 0.78) * rring * rmask * 0.02 * (0.35 + 0.65 * fres);
      col *= mix(vec3(1.0), vec3(1.0, 0.88, 0.86), uLockdown * 0.35);

      // Scanner pulse ring and orthogonal sample grid across the floor.
      float dist = distance(vWorldPos, cameraPosition);
      float bw = 0.32 + uPulseRadius * 0.02;
      float pf = (dist - uPulseRadius) / bw;
      float front = exp(-pf * pf) * uPulse;
      vec2 g = abs(fract(vWorldPos.xz * 0.82) - 0.5);
      float lines = smoothstep(0.46, 0.492, max(g.x, g.y));
      float hash = hash21(floor(vWorldPos.xz * 7.0));
      col += vec3(0.28, 0.85, 1.0) * front * (0.16 + puddle * 0.8 + lines * (0.35 + hash * 1.5));

      gl_FragColor = vec4(col, 1.0);
    }
  `,
};

// Practical lamps are weak pools in the dark: the torch and the LiDAR pulse carry the scene.
const ROOM_LIGHT: Record<Theme, { color: number; intensity: number; distance: number }> = {
  intake: { color: 0xffc58a, intensity: 46, distance: 16 },
  lab: { color: 0xc4e4ff, intensity: 35, distance: 15 },
  hydro: { color: 0x9de8ce, intensity: 33, distance: 14 },
  dorm: { color: 0xffbb80, intensity: 36, distance: 14 },
  chapel: { color: 0xffb15c, intensity: 33, distance: 13 },
  utility: { color: 0xffd08a, intensity: 31, distance: 14 },
};
const FOG_DEFAULT_COLOR = 0x04080b;
const FOG_DEFAULT_DENSITY = 0.036;
/** Wall padding (metres) of the survey box that defines a room's cloud points. */
const ROOM_SURVEY_PAD = 0.42;

interface Lamp {
  kind: 'room' | 'corridor' | 'beacon' | 'core';
  x: number;
  y: number;
  z: number;
  baseColor: number;
  baseIntensity: number;
  distance: number;
  working: boolean;
  flicker: number;
  phase: number;
  roomId: number;
  index: number;
  glowMat: THREE.MeshStandardMaterial;
  glow: THREE.Mesh;
  glowSprite: THREE.Sprite | null;
  shaft: THREE.Mesh | null;
  shaftMat: THREE.ShaderMaterial | null;
  flickerUntil: number;
  effectiveOn: boolean;
  effectiveIntensity: number;
  effectiveColor: THREE.Color;
}

interface LampDef {
  kind: 'room' | 'corridor';
  x: number;
  y: number;
  z: number;
  axis: 'x' | 'z';
  color: number;
  intensity: number;
  distance: number;
  working: boolean;
  flicker: number;
  phase: number;
  roomId: number;
  width: number;
  depth: number;
}

interface ArchiveDoorRuntime {
  cx: number;
  cz: number;
  nx: number;
  nz: number;
  group: THREE.Group;
  baseX: number;
  baseZ: number;
  rot: number;
  openT: number;
  open: boolean;
  ledMat: THREE.MeshStandardMaterial;
}

interface EchoAura {
  id: string;
  points: THREE.Points;
  mat: THREE.PointsMaterial;
  phase: number;
  visible: boolean;
}

export class World {
  readonly scene: THREE.Scene;
  readonly layout: Layout;
  readonly grid: Uint8Array;
  readonly colliders: WorldBuilder['colliders'];
  lidar: LidarSystem;
  pointSample: PointSample;
  private readonly pointGeos: Array<[BucketKey, THREE.BufferGeometry]>;
  private pointBudget: number;
  readonly group: THREE.Group;
  readonly reflector: Reflector | null;
  readonly textures: TextureLibrary;
  readonly buildStats: { drawCalls: number; triangles: number; points: number; colliders: number };
  private readonly renderer: THREE.WebGLRenderer;
  private readonly camera: THREE.PerspectiveCamera;
  private readonly lamps: Lamp[] = [];
  private readonly pointLights: THREE.PointLight[] = [];
  private readonly hemisphere: THREE.HemisphereLight;
  private readonly doors: ArchiveDoorRuntime[] = [];
  private readonly echoAuras: EchoAura[] = [];
  private readonly collectedEchoes = new Set<string>();
  private readonly coreOrb: THREE.Mesh;
  private readonly coreShell: THREE.Mesh;
  private readonly coreMat: THREE.MeshStandardMaterial;
  private readonly coreLight: THREE.PointLight;
  private readonly beaconLeds: Array<{ mesh: THREE.Mesh; mat: THREE.MeshStandardMaterial }> = [];
  private readonly beaconBeams: Array<{ mesh: THREE.Mesh; mat: THREE.ShaderMaterial }> = [];
  private readonly rng: () => number;
  private tier: Quality;
  private lastState: WorldFrameState | null = null;
  private archiveUnlocked = false;
  private archiveUnlockTime = -100;
  private coreTaken = false;
  private now = 0;
  private beaconStates = [false, false, false];
  blackoutUntil = 0;
  /** Rooms that have been surveyed by the scanner: permanent in the cloud, restored after a quality rebuild. */
  private readonly surveyedRooms = new Map<number, { minX: number; maxX: number; minZ: number; maxZ: number }>();
  private fogColorCur = new THREE.Color(FOG_DEFAULT_COLOR);
  private fogDensityCur = FOG_DEFAULT_DENSITY;
  private fogColorTarget = new THREE.Color(FOG_DEFAULT_COLOR);
  private fogDensityTarget = FOG_DEFAULT_DENSITY;

  constructor(
    layout: Layout,
    renderer: THREE.WebGLRenderer,
    camera: THREE.PerspectiveCamera,
    textures: TextureLibrary,
    tier: Quality,
    width: number,
    height: number,
    pointBudget: number,
  ) {
    this.layout = layout;
    this.grid = layout.grid.slice();
    this.renderer = renderer;
    this.camera = camera;
    this.textures = textures;
    this.tier = tier;
    this.pointBudget = pointBudget;
    this.rng = mulberry32(layout.seedNum ^ 0x51f15e);

    const scene = new THREE.Scene();
    scene.name = `Site_${layout.meta.siteCode}`;
    scene.background = new THREE.Color(0x020405);
    scene.fog = new THREE.FogExp2(FOG_DEFAULT_COLOR, FOG_DEFAULT_DENSITY);
    this.scene = scene;

    this.hemisphere = new THREE.HemisphereLight(0x6d8494, 0x090b0d, 0.26);
    scene.add(this.hemisphere);

    for (let i = 0; i < 5; i++) {
      const l = new THREE.PointLight(0xffffff, 0, 10, 2);
      l.castShadow = false;
      scene.add(l);
      this.pointLights.push(l);
    }

    const builder = new WorldBuilder();
    const labels: THREE.Object3D[] = [];
    buildArchitecture(builder, layout);
    buildProps(builder, layout, layout.seedNum, labels);

    // Practical lamp fixtures.
    const lampDefs = this.collectLampDefs();
    for (const d of lampDefs) {
      if (d.kind === 'room') {
        builder.addBox('darkMetal', d.width, 0.1, d.depth, d.x, d.y + 0.2, d.z, { uv: 0.7 });
        builder.addBox('darkMetal', 0.06, 0.2, 0.06, d.x - d.width * 0.3, d.y + 0.3, d.z, { uv: 0.7 });
        builder.addBox('darkMetal', 0.06, 0.2, 0.06, d.x + d.width * 0.3, d.y + 0.3, d.z, { uv: 0.7 });
      } else {
        builder.addBox('darkMetal', d.width + 0.14, 0.09, d.depth + 0.1, d.x, d.y + 0.14, d.z, { uv: 0.7 });
        builder.addBox('darkMetal', 0.05, 0.24, 0.05, d.x, d.y + 0.3, d.z, { uv: 0.7 });
      }
    }

    const built = builder.build(textures);
    this.group = built.group;
    scene.add(this.group);
    for (const label of labels) scene.add(label);
    this.colliders = builder.colliders;

    for (const d of lampDefs) {
      const mat = new THREE.MeshStandardMaterial({
        color: 0x080a0a,
        emissive: new THREE.Color(d.color),
        emissiveIntensity: d.working ? 2.4 : 0.02,
        roughness: 0.5,
        metalness: 0.0,
      });
      const geo = d.kind === 'room' ? new THREE.BoxGeometry(d.width - 0.2, 0.035, d.depth - 0.12) : new THREE.BoxGeometry(d.width - 0.18, 0.035, d.depth - 0.08);
      const glow = new THREE.Mesh(geo, mat);
      glow.position.set(d.x, d.y, d.z);
      glow.frustumCulled = false;
      scene.add(glow);
      // Halo sprite + volumetric shaft: a working practical reads as a pool of light in wet air.
      const haloMat = new THREE.SpriteMaterial({
        map: lampGlowTexture(),
        color: d.color,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        fog: true,
      });
      const halo = new THREE.Sprite(haloMat);
      halo.position.set(d.x, d.y - 0.04, d.z);
      const haloSize = d.kind === 'room' ? 2.7 : 1.55;
      halo.scale.set(haloSize, haloSize * 0.74, 1);
      halo.renderOrder = 2;
      scene.add(halo);
      const shaftMat = makeBeamMaterial(d.color, d.kind === 'room' ? 1.25 : 0.95);
      const shaftH = d.kind === 'room' ? 2.3 : 1.7;
      const shaft = new THREE.Mesh(new THREE.ConeGeometry(d.kind === 'room' ? 1.36 : 0.72, shaftH, 20, 4, true), shaftMat);
      shaft.position.set(d.x, d.y - shaftH * 0.5 - 0.01, d.z);
      shaft.visible = false;
      shaft.frustumCulled = false;
      shaft.renderOrder = 2;
      scene.add(shaft);
      this.lamps.push({
        kind: d.kind,
        x: d.x,
        y: d.y,
        z: d.z,
        baseColor: d.color,
        baseIntensity: d.intensity,
        distance: d.distance,
        working: d.working,
        flicker: d.flicker,
        phase: d.phase,
        roomId: d.roomId,
        index: -1,
        glowMat: mat,
        glow,
        glowSprite: halo,
        shaft,
        shaftMat,
        flickerUntil: 0,
        effectiveOn: d.working,
        effectiveIntensity: d.intensity,
        effectiveColor: new THREE.Color(d.color),
      });
    }

    // Archive doors + keypad LEDs.
    const doorMat = new THREE.MeshStandardMaterial({
      map: textures.metal.map,
      bumpMap: textures.metal.bump,
      bumpScale: 0.6,
      color: 0x3e4a48,
      roughness: 0.45,
      metalness: 0.68,
    });
    const hazardMat = new THREE.MeshStandardMaterial({ map: textures.hazard.map, roughness: 0.7, metalness: 0.05 });
    for (const d of layout.archive.doors) {
      const group = new THREE.Group();
      group.position.set(d.x, 0, d.z);
      group.rotation.y = d.rot;
      const slab = new THREE.Mesh(new THREE.BoxGeometry(TILE - 0.32, 2.5, 0.13), doorMat);
      slab.position.y = 1.31;
      slab.castShadow = true;
      slab.receiveShadow = true;
      group.add(slab);
      for (const y of [0.18, 2.44]) {
        const band = new THREE.Mesh(new THREE.BoxGeometry(TILE - 0.36, 0.16, 0.14), hazardMat);
        band.position.y = y;
        group.add(band);
      }
      const seam = new THREE.Mesh(new THREE.BoxGeometry(0.035, 2.42, 0.15), doorMat);
      seam.position.set(0, 1.31, 0.005);
      group.add(seam);
      const handle = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.38, 0.06), doorMat);
      handle.position.set(0.16, 1.25, 0.095);
      group.add(handle);
      scene.add(group);

      const ledPos = archiveKeypadLed(d);
      const ledMat = new THREE.MeshStandardMaterial({ color: 0x0c1112, emissive: new THREE.Color(0xff4638), emissiveIntensity: 2.2, roughness: 0.4 });
      const keypad = new THREE.Group();
      keypad.position.set(d.keypadX, 1.32, d.keypadZ);
      keypad.rotation.y = d.rot;
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.4, 0.09), new THREE.MeshStandardMaterial({ map: textures.plastic.map, color: 0x566260, roughness: 0.5, metalness: 0.35 }));
      keypad.add(box);
      const screen = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.07, 0.02), ledMat);
      screen.position.set(0, 0.1, 0.05);
      keypad.add(screen);
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          const key = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.035, 0.016), new THREE.MeshStandardMaterial({ color: 0x99a39d, roughness: 0.6 }));
          key.position.set(-0.06 + c * 0.06, -0.04 - r * 0.06, 0.05);
          keypad.add(key);
        }
      }
      scene.add(keypad);
      void ledPos;

      this.doors.push({
        cx: d.cx,
        cz: d.cz,
        nx: d.nx,
        nz: d.nz,
        group,
        baseX: d.x,
        baseZ: d.z,
        rot: d.rot,
        openT: 0,
        open: false,
        ledMat,
      });
    }

    // Dynamic beacon LEDs.
    layout.beacons.forEach((b, i) => {
      const [lx, ly, lz] = beaconLampPosition(b);
      const mat = new THREE.MeshStandardMaterial({ color: 0x0b0f10, emissive: new THREE.Color(0xffa34d), emissiveIntensity: 0.85, roughness: 0.35 });
      const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.085, 14, 10), mat);
      mesh.position.set(lx, ly, lz);
      scene.add(mesh);
      this.beaconLeds.push({ mesh, mat });
      // Volumetric shaft falling from the beacon lamp while the beacon is aligned.
      const beamMat = makeBeamMaterial(0x7be9ff, 2.2);
      const beam = new THREE.Mesh(new THREE.ConeGeometry(0.95, 2.15, 20, 4, true), beamMat);
      beam.position.set(lx, ly - 1.12, lz);
      beam.visible = false;
      beam.frustumCulled = false;
      beam.renderOrder = 3;
      scene.add(beam);
      this.beaconBeams.push({ mesh: beam, mat: beamMat });
      this.lamps.push({
        kind: 'beacon',
        x: lx,
        y: ly,
        z: lz,
        baseColor: 0x7be9ff,
        baseIntensity: 22,
        distance: 12,
        working: false,
        flicker: 0,
        phase: i * 2.1,
        roomId: b.roomId,
        index: i,
        glowMat: mat,
        glow: mesh,
        glowSprite: null,
        shaft: null,
        shaftMat: null,
        flickerUntil: 0,
        effectiveOn: false,
        effectiveIntensity: 0,
        effectiveColor: new THREE.Color(0x7be9ff),
      });
    });

    // Anomaly core orb.
    const corePos = coreInteractPos(layout.archive.core);
    const coreBase = new THREE.Vector3(layout.archive.core.x, 1.34, layout.archive.core.z);
    void corePos;
    this.coreMat = new THREE.MeshStandardMaterial({
      color: 0x071418,
      emissive: new THREE.Color(0x73e8ff),
      emissiveIntensity: 2.7,
      roughness: 0.2,
      metalness: 0.1,
    });
    this.coreOrb = new THREE.Mesh(new THREE.IcosahedronGeometry(0.21, 2), this.coreMat);
    this.coreOrb.position.copy(coreBase);
    scene.add(this.coreOrb);
    this.coreShell = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.31, 1),
      new THREE.MeshBasicMaterial({ color: 0x76e9ff, wireframe: true, transparent: true, opacity: 0.32, blending: THREE.AdditiveBlending, depthWrite: false }),
    );
    this.coreShell.position.copy(coreBase);
    scene.add(this.coreShell);
    this.coreLight = new THREE.PointLight(0x76e6ff, 24, 11, 2);
    this.coreLight.position.copy(coreBase);
    scene.add(this.coreLight);
    this.lamps.push({
      kind: 'core',
      x: coreBase.x,
      y: coreBase.y,
      z: coreBase.z,
      baseColor: 0x73e8ff,
      baseIntensity: 24,
      distance: 11,
      working: true,
      flicker: 0,
      phase: 0,
      roomId: layout.archiveRoomId,
      index: 0,
      glowMat: this.coreMat,
      glow: this.coreOrb,
      glowSprite: null,
      shaft: null,
      shaftMat: null,
      flickerUntil: 0,
      effectiveOn: true,
      effectiveIntensity: 24,
      effectiveColor: new THREE.Color(0x73e8ff),
    });

    // Echo residues (real point clusters that pulse with the scanner).
    layout.echoes.forEach((e, idx) => {
      const mat = new THREE.PointsMaterial({
        color: 0x86ebff,
        map: moteTexture(),
        size: 0.1,
        transparent: true,
        opacity: 0.58,
        alphaTest: 0.01,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        sizeAttenuation: true,
      });
      const n = 58;
      const arr = new Float32Array(n * 3);
      const r = mulberry32(layout.seedNum + idx * 977 + 13);
      for (let i = 0; i < n; i++) {
        const y = r() * 1.82;
        const narrow = y > 1.38 ? 0.15 : y > 1.05 ? 0.26 : 0.24;
        const ang = r() * Math.PI * 2;
        const rad = Math.sqrt(r()) * narrow * (y < 0.25 ? 0.45 : 1);
        arr[i * 3] = Math.cos(ang) * rad;
        arr[i * 3 + 1] = y + 0.08;
        arr[i * 3 + 2] = Math.sin(ang) * rad;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(arr, 3));
      const pts = new THREE.Points(geo, mat);
      pts.position.set(e.x, 0.26, e.z);
      pts.frustumCulled = false;
      scene.add(pts);
      this.echoAuras.push({ id: e.id, points: pts, mat, phase: idx * 1.37, visible: true });
    });

    // Wet floor planar reflection.
    const w = Math.max(1, Math.floor(width));
    const h = Math.max(1, Math.floor(height));
    const pr = Math.min(window.devicePixelRatio || 1, tier === 'ultra' ? 1.6 : 1.25);
    const reflector: Reflector = new Reflector(new THREE.PlaneGeometry(GRID * TILE, GRID * TILE), {
      clipBias: 0.003,
      textureWidth: Math.max(256, Math.floor(w * pr * 0.5)),
      textureHeight: Math.max(256, Math.floor(h * pr * 0.5)),
      color: 0xffffff,
      shader: WetFloorShader,
      multisample: 0,
    });
    reflector.name = 'WetFloorReflector';
    reflector.rotation.x = -Math.PI / 2;
    reflector.position.set((GRID * TILE) / 2, 0.016, (GRID * TILE) / 2);
    reflector.visible = tier === 'ultra' || tier === 'high';
    const rmat = reflector.material as THREE.ShaderMaterial;
    rmat.uniforms.tFloorMap.value = textures.floor.map;
    rmat.uniforms.uWet.value = 0.84;
    scene.add(reflector);
    this.reflector = reflector;

    // Point cloud samples from the merged static world. The bucket geometries stay alive so the
    // cloud can be resampled at a new density when the quality tier changes mid-run.
    this.pointGeos = Object.entries(built.geometries) as Array<[BucketKey, THREE.BufferGeometry]>;
    const sampled = this.samplePointCloud(pointBudget);
    this.pointSample = sampled.sample;
    this.lidar = new LidarSystem(this.pointSample, this.lidarOpts(this.pointSample));
    scene.add(this.lidar.points);
    this.buildStats = {
      drawCalls: 0,
      triangles: sampled.triangles,
      points: this.pointSample.count,
      colliders: this.colliders.length,
    };
  }

  /** Box (with wall padding) that defines a room's cloud points. */
  roomSurveyRect(room: Room): { minX: number; maxX: number; minZ: number; maxZ: number } {
    return {
      minX: room.minX - ROOM_SURVEY_PAD,
      maxX: room.maxX + ROOM_SURVEY_PAD,
      minZ: room.minZ - ROOM_SURVEY_PAD,
      maxZ: room.maxZ + ROOM_SURVEY_PAD,
    };
  }

  /**
   * Point cloud budgets: 84% of points are split between the rooms by their own surface area
   * (so small rooms are never thin), 16% cover corridors and anything outside rooms.
   */
  private samplePointCloud(pointBudget: number): { sample: PointSample; triangles: number } {
    const samples: PointSample[] = [];
    const entries = this.pointGeos;
    const areas = entries.map(([, geo]) => geometryArea(geo));
    const totalArea = areas.reduce((a, c) => a + c, 0) || 1;
    let triTotal = 0;
    for (const [, geo] of entries) triTotal += Math.floor(geo.getAttribute('position').count / 3);
    const rooms = this.layout.rooms;
    const regions: SampleRegion[] = rooms.map((room) => ({
      minX: room.minX - ROOM_SURVEY_PAD,
      maxX: room.maxX + ROOM_SURVEY_PAD,
      minZ: room.minZ - ROOM_SURVEY_PAD,
      maxZ: room.maxZ + ROOM_SURVEY_PAD,
      maxY: room.ceiling + 0.45,
    }));
    // One pass over every bucket: attribute each triangle's area to the room whose box holds it.
    const roomBucketAreas = rooms.map(() => new Array<number>(entries.length).fill(0));
    for (let bi = 0; bi < entries.length; bi++) {
      const [key, geo] = entries[bi];
      if (getBucketDef(key).samplePoints === false) continue;
      const pos = geo.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i + 2 < pos.count; i += 3) {
        const x1 = pos.getX(i + 1) - pos.getX(i);
        const y1 = pos.getY(i + 1) - pos.getY(i);
        const z1 = pos.getZ(i + 1) - pos.getZ(i);
        const x2 = pos.getX(i + 2) - pos.getX(i);
        const y2 = pos.getY(i + 2) - pos.getY(i);
        const z2 = pos.getZ(i + 2) - pos.getZ(i);
        const cx = y1 * z2 - z1 * y2;
        const cy = z1 * x2 - x1 * z2;
        const cz = x1 * y2 - y1 * x2;
        const area = 0.5 * Math.sqrt(cx * cx + cy * cy + cz * cz);
        if (!Number.isFinite(area) || area <= 0) continue;
        const tx = (pos.getX(i) + pos.getX(i + 1) + pos.getX(i + 2)) / 3;
        const ty = (pos.getY(i) + pos.getY(i + 1) + pos.getY(i + 2)) / 3;
        const tz = (pos.getZ(i) + pos.getZ(i + 1) + pos.getZ(i + 2)) / 3;
        for (let ri = 0; ri < regions.length; ri++) {
          const g = regions[ri];
          if (tx >= g.minX && tx <= g.maxX && tz >= g.minZ && tz <= g.maxZ && ty <= g.maxY) roomBucketAreas[ri][bi] += area;
        }
      }
    }
    const roomAreaTotals = roomBucketAreas.map((row) => row.reduce((a, c) => a + c, 0));
    const roomAreaSum = roomAreaTotals.reduce((a, c) => a + c, 0) || 1;
    const roomBudget = Math.floor(pointBudget * 0.84);
    const globalBudget = pointBudget - roomBudget;
    for (let ri = 0; ri < rooms.length; ri++) {
      const room = rooms[ri];
      const wRoom = roomAreaTotals[ri];
      if (wRoom <= 0) continue;
      // Blend area share with an equal share so the smallest room still gets a dense cloud.
      const share = 0.72 * (wRoom / roomAreaSum) + 0.28 / rooms.length;
      const budget = roomBudget * share;
      for (let bi = 0; bi < entries.length; bi++) {
        const area = roomBucketAreas[ri][bi];
        if (area <= 0) continue;
        const [key, geo] = entries[bi];
        const def = getBucketDef(key);
        let count = Math.max(16, Math.round((budget * area) / wRoom));
        if (key === 'ceiling') count = Math.max(12, Math.round(count * 0.45));
        samples.push(sampleGeometryPoints(geo, count, def.pointColor, hashString(`${this.layout.seed}|room${room.id}|${key}`), 0.035, regions[ri]));
      }
    }
    // Corridors and out-of-room geometry.
    for (let bi = 0; bi < entries.length; bi++) {
      const [key, geo] = entries[bi];
      const def = getBucketDef(key);
      if (def.samplePoints === false) continue;
      let count = Math.round((globalBudget * areas[bi]) / totalArea);
      if (count < 24) continue;
      if (key === 'ceiling') count = Math.round(count * 0.45);
      samples.push(sampleGeometryPoints(geo, count, def.pointColor, hashString(`${this.layout.seed}|global|${key}`)));
    }
    return { sample: mergePointSamples(samples), triangles: triTotal };
  }

  private rebuildPointCloud(pointBudget: number): void {
    const { sample } = this.samplePointCloud(pointBudget);
    this.scene.remove(this.lidar.points);
    this.lidar.dispose();
    this.pointSample = sample;
    this.lidar = new LidarSystem(sample, this.lidarOpts(sample));
    this.scene.add(this.lidar.points);
    // A quality change must never erase survey memory: re-apply every surveyed room as permanent.
    for (const [, rect] of this.surveyedRooms) this.lidar.surveyRect(rect.minX, rect.maxX, rect.minZ, rect.maxZ);
    this.buildStats.points = sample.count;
  }

  /** Permanently survey a room: its cloud points never decay and survive quality changes. */
  surveyRoom(roomId: number): { total: number; seen: number; persistent: number } {
    const room = this.layout.rooms.find((r) => r.id === roomId);
    if (!room) return { total: 0, seen: 0, persistent: 0 };
    const rect = this.roomSurveyRect(room);
    this.surveyedRooms.set(roomId, rect);
    this.lidar.surveyRect(rect.minX, rect.maxX, rect.minZ, rect.maxZ);
    return this.lidar.rectStats(rect.minX, rect.maxX, rect.minZ, rect.maxZ);
  }

  /** True when the scanner has permanently mapped this room. Single survey owner for HUD, map, labels and debug. */
  isRoomSurveyed(roomId: number): boolean {
    return this.surveyedRooms.has(roomId);
  }

  /** Number of rooms permanently mapped by the scanner. */
  surveyedCount(): number {
    return this.surveyedRooms.size;
  }

  /** Sorted ids of rooms permanently mapped by the scanner. */
  surveyedRoomIds(): number[] {
    return [...this.surveyedRooms.keys()].sort((a, b) => a - b);
  }

  /** Live measured point counts for a room's cloud box. */
  roomPointStats(roomId: number): { total: number; seen: number; persistent: number; surveyed: boolean; rect: { minX: number; maxX: number; minZ: number; maxZ: number } | null } {
    const room = this.layout.rooms.find((r) => r.id === roomId);
    if (!room) return { total: 0, seen: 0, persistent: 0, surveyed: false, rect: null };
    const rect = this.roomSurveyRect(room);
    const stats = this.lidar.rectStats(rect.minX, rect.maxX, rect.minZ, rect.maxZ);
    return { ...stats, surveyed: this.isRoomSurveyed(roomId), rect };
  }

  /** More points need less per-point energy: keep the surveyed/white-hot look readable at every tier. */
  private lidarOpts(sample: PointSample): { seed: number; pointSize: number; gain: number } {
    const gain = clamp(Math.sqrt(24000 / Math.max(1, sample.count)), 0.42, 1.15);
    return { seed: this.layout.seedNum, gain, pointSize: 2.9 * (0.62 + 0.38 * gain) };
  }

  private collectLampDefs(): LampDef[] {
    const defs: LampDef[] = [];
    const rng = mulberry32(this.layout.seedNum ^ 0x1a2b3c);
    for (const room of this.layout.rooms) {
      const light = ROOM_LIGHT[room.theme];
      const area = room.w * room.h;
      const positions: Array<{ x: number; z: number; axis: 'x' | 'z' }> = [];
      if (area >= 34) {
        const alongX = room.w >= room.h;
        const off = 0.23;
        if (alongX) {
          positions.push({ x: room.wx - room.w * TILE * off, z: room.wz, axis: 'x' });
          positions.push({ x: room.wx + room.w * TILE * off, z: room.wz, axis: 'x' });
        } else {
          positions.push({ x: room.wx, z: room.wz - room.h * TILE * off, axis: 'z' });
          positions.push({ x: room.wx, z: room.wz + room.h * TILE * off, axis: 'z' });
        }
      } else {
        positions.push({ x: room.wx, z: room.wz, axis: room.w >= room.h ? 'x' : 'z' });
      }
      positions.forEach((p, idx) => {
        const isStart = room.id === this.layout.startRoomId;
        // Every room keeps one dim practical lamp so its palette and props read in the dark;
        // extra lamps are mostly dead, and non-start rooms get a heavier flicker on that first lamp.
        const rollWork = rng();
        const working = isStart ? idx === 0 || rollWork < 0.7 : idx === 0 || rollWork < 0.52;
        const roll = rng();
        const flicker = !working ? 0 : idx === 0 && !isStart ? (roll < 0.3 ? 2 : roll < 0.72 ? 1 : 0) : roll < 0.24 ? 2 : roll < 0.62 ? 1 : 0;
        const maxW = room.w * TILE - 2.4;
        const maxD = room.h * TILE - 2.4;
        defs.push({
          kind: 'room',
          x: p.x,
          y: room.ceiling - 0.24,
          z: p.z,
          axis: p.axis,
          color: light.color,
          intensity: light.intensity * 0.84 * (area >= 34 ? 0.78 : 1) * room.lampScale,
          distance: light.distance,
          working,
          flicker: isStart && idx === 0 ? 0 : flicker,
          phase: rng() * 20,
          roomId: room.id,
          width: Math.min(1.3, Math.max(0.9, maxW)),
          depth: Math.min(0.32, Math.max(0.24, maxD)),
        });
      });
    }
    // Corridor lights, spread evenly along walkable corridor cells.
    const corridorCells: Array<{ x: number; z: number }> = [];
    for (let z = 0; z < GRID; z++) {
      for (let x = 0; x < GRID; x++) {
        if (tileAt(this.layout.grid, x, z) === Tile.Corridor) corridorCells.push({ x, z });
      }
    }
    const stride = Math.max(4, Math.floor(corridorCells.length / 9));
    for (let i = 2; i < corridorCells.length && defs.length < 40; i += stride) {
      const c = corridorCells[i];
      const p = cellCenter(c.x, c.z);
      const alongX = tileAt(this.layout.grid, c.x + 1, c.z) === Tile.Corridor || tileAt(this.layout.grid, c.x - 1, c.z) === Tile.Corridor;
      const working = rng() < 0.46;
      const roll = rng();
      const flicker = !working ? 0 : roll < 0.34 ? 2 : roll < 0.72 ? 1 : 0;
      defs.push({
        kind: 'corridor',
        x: p.x,
        y: CORRIDOR_H - 0.22,
        z: p.z,
        axis: alongX ? 'x' : 'z',
        color: 0xffc98b,
        intensity: 11,
        distance: 10.5,
        working,
        flicker,
        phase: rng() * 20,
        roomId: -1,
        width: alongX ? 0.95 : 0.2,
        depth: alongX ? 0.2 : 0.95,
      });
    }
    return defs;
  }

  unlockArchive(): void {
    if (this.archiveUnlocked) return;
    this.archiveUnlocked = true;
    this.archiveUnlockTime = this.now;
    for (const d of this.doors) {
      d.open = true;
      this.grid[d.cz * GRID + d.cx] = Tile.Room;
      d.ledMat.emissive.setHex(0x7be9ff);
      d.ledMat.emissiveIntensity = 2.8;
    }
  }

  get isArchiveUnlocked(): boolean {
    return this.archiveUnlocked;
  }

  takeCore(): void {
    this.coreTaken = true;
    this.coreOrb.visible = false;
    this.coreShell.visible = false;
  }

  setCoreTaken(taken: boolean): void {
    this.coreTaken = taken;
    this.coreOrb.visible = !taken;
    this.coreShell.visible = !taken;
  }

  collectEcho(id: string): void {
    this.collectedEchoes.add(id);
    const aura = this.echoAuras.find((a) => a.id === id);
    if (aura) {
      aura.visible = false;
      aura.points.visible = false;
    }
  }

  forceLampFlicker(roomId: number, now: number, duration = 1.4): void {
    for (const l of this.lamps) {
      if (roomId < 0 || l.roomId === roomId) {
        if (l.kind === 'room' || l.kind === 'corridor') l.flickerUntil = Math.max(l.flickerUntil, now + duration);
      }
    }
  }

  /** Cut every practical lamps for a moment. Beacons and the anomaly core keep burning. */
  blackout(now: number, duration = 2.2): void {
    this.blackoutUntil = Math.max(this.blackoutUntil, now + duration);
  }

  roomAt(x: number, z: number): Room | null {
    const cx = Math.floor(x / TILE);
    const cz = Math.floor(z / TILE);
    for (const r of this.layout.rooms) {
      if (cx >= r.x && cx < r.x + r.w && cz >= r.z && cz < r.z + r.h) return r;
    }
    return null;
  }

  resize(width: number, height: number, pixelRatio: number): void {
    if (this.reflector) {
      const w = Math.max(256, Math.floor(width * pixelRatio * 0.5));
      const h = Math.max(256, Math.floor(height * pixelRatio * 0.5));
      const rt = this.reflector.getRenderTarget();
      if (rt.width !== w || rt.height !== h) rt.setSize(w, h);
    }
  }

  setQuality(tier: Quality, pointBudget?: number): void {
    this.tier = tier;
    if (this.reflector) this.reflector.visible = tier === 'ultra' || tier === 'high';
    if (pointBudget !== undefined && pointBudget !== this.pointBudget && this.pointGeos.length > 0) {
      this.pointBudget = pointBudget;
      this.rebuildPointCloud(pointBudget);
    }
  }

  update(dt: number, now: number, cameraPos: THREE.Vector3, state: WorldFrameState): void {
    this.now = now;
    this.lastState = state;
    this.archiveUnlocked = state.archiveUnlocked;
    this.coreTaken = state.coreTaken;
    this.beaconStates = state.beaconsOn;
    const t = now;
    const r = this.rng;

    // Archive doors slide open when unlocked.
    for (const d of this.doors) {
      const target = d.open || state.archiveUnlocked ? 1 : 0;
      const speed = 0.9;
      d.openT = clamp(d.openT + Math.sign(target - d.openT) * dt * speed, 0, 1);
      const e = smoothstep(0, 1, d.openT);
      const off = e * (TILE - 0.18);
      d.group.position.x = d.baseX + Math.cos(d.rot) * off;
      d.group.position.z = d.baseZ - Math.sin(d.rot) * off;
      d.group.visible = d.openT < 0.995;
    }

    // Per-lamp state, flicker and emissive updates.
    const blackout = t < this.blackoutUntil;
    const candidates: Array<{ lamp: Lamp; dist2: number }> = [];
    for (const lamp of this.lamps) {
      let on = lamp.working;
      let colorHex = lamp.baseColor;
      let intensity = lamp.baseIntensity;
      let mult = 1;
      if (lamp.kind === 'beacon') {
        const active = !!state.beaconsOn[lamp.index];
        on = active;
        colorHex = active ? 0x7be9ff : state.lockdown ? 0xff4b3d : 0xffa34d;
        intensity = active ? lamp.baseIntensity : 0.9;
        mult = active ? 0.92 + 0.08 * Math.sin(t * 3.1 + lamp.phase) : 0.95;
      } else if (lamp.kind === 'core') {
        on = !state.coreTaken;
        colorHex = 0x73e8ff;
        mult = 0.85 + 0.15 * Math.sin(t * 2.2);
      } else {
        if (state.lockdown) {
          on = true;
          colorHex = 0xff3f34;
          intensity = lamp.baseIntensity * 0.88;
        }
        if (!on) mult = 0;
        else if (!state.reducedFlashes && now < lamp.flickerUntil) {
          const s = Math.sin(t * 56 + lamp.phase * 3.1) + Math.sin(t * 31.7 + lamp.phase);
          mult = s > 0.1 ? 0.12 + 0.45 * Math.abs(Math.sin(t * 19 + lamp.phase)) : 1.08;
        } else if (!state.reducedFlashes && lamp.flicker > 0) {
          const n = Math.sin(t * 6.7 + lamp.phase) * Math.sin(t * 11.3 + lamp.phase * 1.7);
          if (lamp.flicker > 1 ? n > 0.42 : n > 0.8) mult = 0.28;
          else if (n > 0.3) mult = 0.72;
        }
        if (state.lockdown) {
          // Lockdown lamps breathe together.
          mult *= 0.86 + 0.14 * Math.sin(t * 2.4);
        }
        if (blackout) {
          // Reduced-flash mode dims instead of cutting to full black.
          if (state.reducedFlashes) mult *= 0.35;
          else {
            on = false;
            mult = 0;
          }
        }
      }
      if (state.reducedFlashes && lamp.flicker > 0 && on) mult = Math.max(mult, 0.82);
      lamp.effectiveOn = on;
      lamp.effectiveIntensity = on ? intensity * mult : 0;
      lamp.effectiveColor.setHex(colorHex);
      if (lamp.glowSprite) {
        // Halo and shaft follow the real lamp output, including flicker, blackout and red lockdown.
        const ratio = clamp(lamp.effectiveIntensity / Math.max(1, lamp.baseIntensity), 0, 1.25);
        const gm = lamp.glowSprite.material as THREE.SpriteMaterial;
        gm.color.copy(lamp.effectiveColor);
        gm.opacity = clamp(ratio * (lamp.kind === 'corridor' ? 0.34 : 0.46), 0, 0.6);
        lamp.glowSprite.visible = ratio > 0.015;
        if (lamp.shaft && lamp.shaftMat) {
          lamp.shaft.visible = ratio > 0.02;
          lamp.shaftMat.uniforms.uPower.value = clamp(ratio, 0, 1.2);
          lamp.shaftMat.uniforms.uTime.value = t + lamp.phase;
          (lamp.shaftMat.uniforms.uColor.value as THREE.Color).copy(lamp.effectiveColor);
        }
      }
      if (lamp.kind === 'room' || lamp.kind === 'corridor') {
        const e = on ? (lamp.working || state.lockdown ? 2.5 * mult : 0) : 0;
        lamp.glowMat.emissive.setHex(colorHex);
        lamp.glowMat.emissiveIntensity = e;
      } else if (lamp.kind === 'beacon') {
        const active = !!state.beaconsOn[lamp.index];
        lamp.glowMat.emissive.setHex(colorHex);
        lamp.glowMat.emissiveIntensity = active ? 3.2 + 0.25 * Math.sin(t * 3.1 + lamp.phase) : state.lockdown ? 1.4 : 0.72;
      } else if (lamp.kind === 'core') {
        lamp.glowMat.emissiveIntensity = state.coreTaken ? 0 : 2.4 + 0.45 * Math.sin(t * 2.2);
      }
      if (lamp.effectiveIntensity > 0.05) {
        const dx = lamp.x - cameraPos.x;
        const dy = lamp.y - cameraPos.y;
        const dz = lamp.z - cameraPos.z;
        const d2 = dx * dx + dy * dy + dz * dz;
        if (d2 < 40 * 40) candidates.push({ lamp, dist2: d2 });
      }
    }
    candidates.sort((a, b) => a.dist2 - b.dist2);
    for (let i = 0; i < this.pointLights.length; i++) {
      const pl = this.pointLights[i];
      const c = candidates[i];
      if (!c) {
        pl.intensity = 0;
        continue;
      }
      const l = c.lamp;
      pl.position.set(l.x, l.y - 0.15, l.z);
      pl.color.copy(l.effectiveColor);
      pl.intensity = l.effectiveIntensity;
      pl.distance = l.distance;
      pl.decay = 2;
    }

    // Beacon light shafts.
    this.beaconBeams.forEach((b, i) => {
      const active = !!state.beaconsOn[i];
      b.mesh.visible = active;
      if (active) {
        b.mat.uniforms.uTime.value = t;
        b.mat.uniforms.uPower.value = 0.82 + 0.18 * Math.sin(t * 3.1 + i * 2.1);
      }
    });

    // Core orb motion.
    if (!state.coreTaken) {
      this.coreOrb.rotation.y = t * 0.35;
      this.coreOrb.rotation.x = t * 0.17;
      this.coreOrb.position.y = 1.34 + Math.sin(t * 1.6) * 0.045;
      this.coreShell.rotation.y = -t * 0.22;
      this.coreShell.rotation.z = t * 0.13;
      this.coreShell.position.y = this.coreOrb.position.y;
    }

    // Echo residue drift.
    for (const aura of this.echoAuras) {
      if (!aura.visible) continue;
      const boost = state.pulseIntensity * 0.55 + 0.05;
      aura.mat.opacity = 0.36 + 0.14 * Math.sin(t * 1.9 + aura.phase) + boost;
      aura.points.rotation.y = t * 0.16 + aura.phase;
      aura.points.position.y = 0.25 + Math.sin(t * 0.9 + aura.phase) * 0.04;
    }

    // Reflector uniforms.
    if (this.reflector) {
      const mat = this.reflector.material as THREE.ShaderMaterial;
      mat.uniforms.uTime.value = t;
      mat.uniforms.uPulseRadius.value = state.pulseRadius;
      mat.uniforms.uPulse.value = state.pulseIntensity;
      mat.uniforms.uLockdown.value = state.lockdown ? 1 : 0;
    }

    // Per-room atmosphere: fog colour and density blend as the camera crosses thresholds.
    const here = this.roomAt(cameraPos.x, cameraPos.z);
    if (here) {
      this.fogDensityTarget = here.fogDensity * (state.lockdown ? 1.12 : 1);
      this.fogColorTarget.setHex(here.fogColor);
    } else {
      this.fogDensityTarget = FOG_DEFAULT_DENSITY * (state.lockdown ? 1.12 : 1);
      this.fogColorTarget.setHex(FOG_DEFAULT_COLOR);
    }
    const k = Math.min(1, dt * 1.7);
    this.fogDensityCur += (this.fogDensityTarget - this.fogDensityCur) * k;
    this.fogColorCur.lerp(this.fogColorTarget, k);
    if (this.scene.fog instanceof THREE.FogExp2) {
      this.scene.fog.density = this.fogDensityCur;
      this.scene.fog.color.copy(this.fogColorCur);
    }
    this.scene.background = this.fogColorCur.clone().multiplyScalar(0.45);

    // Keep the hemisphere low in lockdown for stronger red contrast.
    this.hemisphere.intensity = state.lockdown ? 0.17 : 0.26;
    void r;
  }

  /** Current room atmosphere for post grade (null when in a corridor). */
  atmosphereAt(x: number, z: number): Room | null {
    return this.roomAt(x, z);
  }

  /** Number of active point-light slots (for debug / bench). */
  get activeLightCount(): number {
    return this.pointLights.reduce((n, l) => n + (l.intensity > 0 ? 1 : 0), 0);
  }

  get frameState(): WorldFrameState | null {
    return this.lastState;
  }

  get beaconLampMeshes(): Array<{ mesh: THREE.Mesh; mat: THREE.MeshStandardMaterial }> {
    return this.beaconLeds;
  }

  dispose(): void {
    this.lidar.dispose();
    if (this.reflector) {
      this.reflector.dispose();
      this.scene.remove(this.reflector);
    }
    this.scene.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      // Sprites share one internal geometry in three.js; disposing it would break every later sprite.
      if (mesh.geometry && !(obj as THREE.Sprite).isSprite) mesh.geometry.dispose();
    });
    this.scene.clear();
  }
}


let cachedMote: THREE.CanvasTexture | null = null;
let cachedLampGlow: THREE.CanvasTexture | null = null;

/** Soft radial halo used by practical lamps; additive so it reads as light in wet air. */
function lampGlowTexture(): THREE.CanvasTexture {
  if (cachedLampGlow) return cachedLampGlow;
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d')!;
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,255,255,0.95)');
  g.addColorStop(0.1, 'rgba(255,255,255,0.6)');
  g.addColorStop(0.3, 'rgba(255,255,255,0.2)');
  g.addColorStop(0.62, 'rgba(255,255,255,0.05)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  cachedLampGlow = tex;
  return tex;
}

/** Soft radial glow sprite so additive point clusters read as light motes, not squares. */
function moteTexture(): THREE.CanvasTexture {
  if (cachedMote) return cachedMote;
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d')!;
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.22, 'rgba(255,255,255,0.92)');
  g.addColorStop(0.5, 'rgba(255,255,255,0.32)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  cachedMote = tex;
  return tex;
}

function geometryArea(geo: THREE.BufferGeometry): number {
  const pos = geo.getAttribute('position') as THREE.BufferAttribute | undefined;
  if (!pos) return 0;
  let area = 0;
  for (let i = 0; i + 2 < pos.count; i += 3) {
    const ax = pos.getX(i + 1) - pos.getX(i);
    const ay = pos.getY(i + 1) - pos.getY(i);
    const az = pos.getZ(i + 1) - pos.getZ(i);
    const bx = pos.getX(i + 2) - pos.getX(i);
    const by = pos.getY(i + 2) - pos.getY(i);
    const bz = pos.getZ(i + 2) - pos.getZ(i);
    const cx = ay * bz - az * by;
    const cy = az * bx - ax * bz;
    const cz = ax * by - ay * bx;
    area += 0.5 * Math.sqrt(cx * cx + cy * cy + cz * cz);
  }
  return area;
}
