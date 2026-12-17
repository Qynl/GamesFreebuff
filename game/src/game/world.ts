/** Scene assembly: architecture, props, practical lights, wet-floor mirror, archive door and echo wisps. */

import * as THREE from 'three';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { CORRIDOR_H, GRID, TILE, Tile, cellCenter, type Layout, type Room, tileAt } from './generator';
import type { Theme } from './lore';
import { WorldBuilder } from './geometry';
import { beaconLampPosition, buildArchitecture, buildProps, coreInteractPos } from './props';
import { makeTorchCookie, type TextureLibrary } from './textures';
import { makeBeamMaterial } from './effects';
import { PulseField } from './pulse';
import { clamp, mulberry32, smoothstep } from './rng';
import type { Quality } from './save';

export interface WorldFrameState {
  lockdown: boolean;
  beaconsOn: boolean[];
  coreTaken: boolean;
  archiveUnlocked: boolean;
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
    uWet: { value: 0.84 },
    uLockdown: { value: 0 },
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
      // CanvasTexture with SRGBColorSpace decodes to linear in WebGL2, so no manual pow here.
      vec3 floorCol = texture2D(tFloorMap, vWorldPos.xz * 0.245).rgb;
      vec2 xz = vWorldPos.xz;
      float macro = fbm(xz * 0.145 + vec2(3.7, 1.3));
      float detail = fbm(xz * 0.58 + vec2(8.1, 2.4));
      float grain = vnoise(xz * 5.3);
      float puddle = smoothstep(0.38, 0.62, macro * 0.72 + detail * 0.28) * uWet;
      // A little damp film always remains even in the dry areas.
      float damp = 0.1 + 0.22 * smoothstep(0.32, 0.6, detail);
      vec3 dry = floorCol * color * (0.78 + grain * 0.34) * 1.02;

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
      float blur = mix(0.016, 0.0014, puddle);
      vec3 refl = vec3(0.0);
      float wsum = 0.0;
      for (int i = 0; i < 7; i++) {
        float fi = float(i);
        float ang = fi * 2.399 + 0.4;
        float rr = sqrt((fi + 0.5) / 7.0);
        vec2 off = vec2(cos(ang), sin(ang)) * rr * blur;
        off += rip * mix(0.015, 0.0022, puddle);
        off += rdir * rring * rmask * 0.004;
        float w = 1.0 - rr * 0.32;
        vec2 suv = clamp(proj + off, vec2(0.004), vec2(0.996));
        refl += texture2D(tDiffuse, suv).rgb * w;
        wsum += w;
      }
      refl /= wsum;

      float edge = smoothstep(0.0, 0.05, proj.x) * smoothstep(1.0, 0.95, proj.x)
                 * smoothstep(0.0, 0.05, proj.y) * smoothstep(1.0, 0.95, proj.y);
      vec3 V = normalize(cameraPosition - vWorldPos);
      float fres = pow(1.0 - clamp(V.y, 0.0, 1.0), 2.4);
      float reflAmt = mix(damp * 0.75, 0.9, puddle) * mix(0.36, 1.0, fres) * edge;
      vec3 base = mix(dry, dry * 0.34, puddle);
      vec3 col = base + refl * reflAmt * vec3(0.93, 0.98, 1.0);
      col += refl * (1.0 - puddle) * 0.04 * fres * edge;
      col += vec3(0.55, 0.72, 0.8) * rring * rmask * 0.016 * (0.35 + 0.65 * fres);
      col *= mix(vec3(1.0), vec3(1.0, 0.86, 0.82), uLockdown * 0.4);

      gl_FragColor = vec4(col, 1.0);
    }
  `,
};

// Roomy practical lights: the torch is the hero, but each space now reads in its own palette.
const ROOM_LIGHT: Record<Theme, { color: number; intensity: number; distance: number }> = {
  intake: { color: 0xffc98f, intensity: 60, distance: 17 },
  lab: { color: 0xbfe0ff, intensity: 46, distance: 16 },
  hydro: { color: 0x9fe9d2, intensity: 48, distance: 15 },
  dorm: { color: 0xffbd85, intensity: 46, distance: 15 },
  chapel: { color: 0xffb464, intensity: 44, distance: 14 },
  utility: { color: 0xffd28f, intensity: 40, distance: 15 },
};
const FOG_DEFAULT_COLOR = 0x0a1014;
const FOG_DEFAULT_DENSITY = 0.03;
const POINT_LIGHT_POOL = 8;
const MAX_SHADOW_SPOTS = 2;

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
  group: THREE.Group;
  coreMat: THREE.SpriteMaterial;
  ringMats: THREE.MeshBasicMaterial[];
  phase: number;
  visible: boolean;
}

export class World {
  readonly scene: THREE.Scene;
  readonly layout: Layout;
  readonly grid: Uint8Array;
  readonly colliders: WorldBuilder['colliders'];
  readonly pulse = new PulseField();
  readonly group: THREE.Group;
  readonly reflector: Reflector | null;
  readonly textures: TextureLibrary;
  readonly buildStats: { drawCalls: number; triangles: number; colliders: number };
  private readonly renderer: THREE.WebGLRenderer;
  private readonly camera: THREE.PerspectiveCamera;
  private readonly lamps: Lamp[] = [];
  private readonly pointLights: THREE.PointLight[] = [];
  private readonly spots: Array<{ spot: THREE.SpotLight; target: THREE.Object3D }> = [];
  private readonly pulseLight: THREE.PointLight;
  private pulseFlash = 0;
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
  private readonly envIntensity = 0.5;
  private tier: Quality;
  private lastState: WorldFrameState | null = null;
  private archiveUnlocked = false;
  private archiveUnlockTime = -100;
  private coreTaken = false;
  private now = 0;
  private beaconStates = [false, false, false];
  blackoutUntil = 0;
  /** Rooms mapped by the field pulse: permanent survey memory across quality changes. */
  private readonly surveyedRooms = new Map<number, { areaM2: number; tiles: number }>();
  private fogColorCur = new THREE.Color(FOG_DEFAULT_COLOR);
  private fogDensityCur = FOG_DEFAULT_DENSITY;
  private fogColorTarget = new THREE.Color(FOG_DEFAULT_COLOR);
  private fogDensityTarget = FOG_DEFAULT_DENSITY;
  private readonly tmpVec = new THREE.Vector3();

  constructor(
    layout: Layout,
    renderer: THREE.WebGLRenderer,
    camera: THREE.PerspectiveCamera,
    textures: TextureLibrary,
    tier: Quality,
    width: number,
    height: number,
    envMap: THREE.Texture | null = null,
  ) {
    this.layout = layout;
    this.grid = layout.grid.slice();
    this.renderer = renderer;
    this.camera = camera;
    this.textures = textures;
    this.tier = tier;
    this.rng = mulberry32(layout.seedNum ^ 0x51f15e);

    const scene = new THREE.Scene();
    scene.name = `Site_${layout.meta.siteCode}`;
    scene.background = new THREE.Color(0x020405);
    scene.fog = new THREE.FogExp2(FOG_DEFAULT_COLOR, FOG_DEFAULT_DENSITY);
    if (envMap) {
      scene.environment = envMap;
      scene.environmentIntensity = this.envIntensity;
    }
    this.scene = scene;

    this.hemisphere = new THREE.HemisphereLight(0x8ba4b6, 0x0c0f11, 0.38);
    scene.add(this.hemisphere);

    for (let i = 0; i < POINT_LIGHT_POOL; i++) {
      const l = new THREE.PointLight(0xffffff, 0, 10, 2);
      l.castShadow = false;
      scene.add(l);
      this.pointLights.push(l);
    }
    // Dedicated pulse flash light (a real light, no point cloud, no raster overlay).
    this.pulseLight = new THREE.PointLight(0xd4e8ff, 0, 34, 2);
    this.pulseLight.position.set(0, 1.4, 0);
    scene.add(this.pulseLight);

    // Shadow-casting downlights for the nearest room/corridor practicals (high and ultra).
    for (let i = 0; i < MAX_SHADOW_SPOTS; i++) {
      const spot = new THREE.SpotLight(0xffffff, 0, 20, Math.PI / 3, 0.82, 1.8);
      spot.map = makeTorchCookie();
      spot.castShadow = false;
      spot.shadow.mapSize.set(1024, 1024);
      spot.shadow.camera.near = 0.15;
      spot.shadow.camera.far = 22;
      spot.shadow.focus = 1;
      spot.shadow.bias = -0.0009;
      spot.shadow.normalBias = 0.065;
      const target = new THREE.Object3D();
      target.position.set(0, 0, 0);
      scene.add(target);
      spot.target = target;
      scene.add(spot);
      this.spots.push({ spot, target });
    }
    this.applyShadowTier();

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
        color: 0x121414,
        emissive: new THREE.Color(d.color),
        emissiveIntensity: d.working ? 5.2 : 0.02,
        roughness: 0.4,
        metalness: 0.0,
      });
      const geo = d.kind === 'room' ? new THREE.BoxGeometry(d.width - 0.16, 0.04, d.depth - 0.1) : new THREE.BoxGeometry(d.width - 0.14, 0.04, d.depth - 0.06);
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
        fog: false,
      });
      const halo = new THREE.Sprite(haloMat);
      halo.position.set(d.x, d.y - 0.05, d.z);
      const haloSize = d.kind === 'room' ? 3.1 : 1.8;
      halo.scale.set(haloSize, haloSize * 0.74, 1);
      halo.renderOrder = 2;
      scene.add(halo);
      const shaftMat = makeBeamMaterial(d.color, d.kind === 'room' ? 1.5 : 1.05);
      const shaftH = d.kind === 'room' ? 2.5 : 1.85;
      const shaft = new THREE.Mesh(new THREE.ConeGeometry(d.kind === 'room' ? 1.5 : 0.8, shaftH, 22, 4, true), shaftMat);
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
      normalMap: textures.metal.normal,
      normalScale: new THREE.Vector2(0.8, 0.8),
      roughnessMap: textures.metal.roughness,
      color: 0x6e7c79,
      roughness: 1.0,
      metalness: 0.62,
      envMapIntensity: 1.0,
    });
    const hazardMat = new THREE.MeshStandardMaterial({
      map: textures.hazard.map,
      normalMap: textures.hazard.normal,
      normalScale: new THREE.Vector2(0.6, 0.6),
      roughnessMap: textures.hazard.roughness,
      roughness: 1.0,
      metalness: 0.05,
      envMapIntensity: 0.8,
    });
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

      const ledMat = new THREE.MeshStandardMaterial({ color: 0x0c1112, emissive: new THREE.Color(0xff4638), emissiveIntensity: 3.0, roughness: 0.4 });
      const keypad = new THREE.Group();
      keypad.position.set(d.keypadX, 1.32, d.keypadZ);
      keypad.rotation.y = d.rot;
      const box = new THREE.Mesh(
        new THREE.BoxGeometry(0.28, 0.4, 0.09),
        new THREE.MeshStandardMaterial({ map: textures.plastic.map, normalMap: textures.plastic.normal, color: 0x8d9a96, roughness: 0.55, metalness: 0.3 }),
      );
      keypad.add(box);
      const screen = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.07, 0.02), ledMat);
      screen.position.set(0, 0.1, 0.05);
      keypad.add(screen);
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          const key = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.035, 0.016), new THREE.MeshStandardMaterial({ color: 0xb9c2bb, roughness: 0.55 }));
          key.position.set(-0.06 + c * 0.06, -0.04 - r * 0.06, 0.05);
          keypad.add(key);
        }
      }
      scene.add(keypad);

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
      const mat = new THREE.MeshStandardMaterial({ color: 0x0b0f10, emissive: new THREE.Color(0xffa34d), emissiveIntensity: 1.4, roughness: 0.3 });
      const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.085, 14, 10), mat);
      mesh.position.set(lx, ly, lz);
      scene.add(mesh);
      this.beaconLeds.push({ mesh, mat });
      // Volumetric shaft falling from the beacon lamp while the beacon is aligned.
      const beamMat = makeBeamMaterial(0x7be9ff, 2.6);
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
        baseIntensity: 28,
        distance: 13,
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
    const coreBase = new THREE.Vector3(layout.archive.core.x, 1.34, layout.archive.core.z);
    void coreInteractPos;
    this.coreMat = new THREE.MeshStandardMaterial({
      color: 0x0a1c22,
      emissive: new THREE.Color(0x73e8ff),
      emissiveIntensity: 4.4,
      roughness: 0.16,
      metalness: 0.1,
      envMapIntensity: 1.2,
    });
    this.coreOrb = new THREE.Mesh(new THREE.IcosahedronGeometry(0.21, 2), this.coreMat);
    this.coreOrb.position.copy(coreBase);
    scene.add(this.coreOrb);
    this.coreShell = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.31, 1),
      new THREE.MeshBasicMaterial({ color: 0x76e9ff, wireframe: true, transparent: true, opacity: 0.34, blending: THREE.AdditiveBlending, depthWrite: false }),
    );
    this.coreShell.position.copy(coreBase);
    scene.add(this.coreShell);
    this.coreLight = new THREE.PointLight(0x76e6ff, 30, 12, 2);
    this.coreLight.position.copy(coreBase);
    scene.add(this.coreLight);
    this.lamps.push({
      kind: 'core',
      x: coreBase.x,
      y: coreBase.y,
      z: coreBase.z,
      baseColor: 0x73e8ff,
      baseIntensity: 30,
      distance: 12,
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
      effectiveIntensity: 30,
      effectiveColor: new THREE.Color(0x73e8ff),
    });

    // Echo residues: soft hovering wisps with slow rings (no point clusters).
    layout.echoes.forEach((e, idx) => {
      const group = new THREE.Group();
      group.position.set(e.x, 0.95, e.z);
      const glowTex = lampGlowTexture();
      const coreMat = new THREE.SpriteMaterial({
        map: glowTex,
        color: 0x86e8ff,
        transparent: true,
        opacity: 0.62,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        fog: false,
      });
      const core = new THREE.Sprite(coreMat);
      core.scale.set(0.82, 1.04, 1);
      core.renderOrder = 3;
      group.add(core);
      const innerMat = new THREE.SpriteMaterial({
        map: glowTex,
        color: 0xdff8ff,
        transparent: true,
        opacity: 0.7,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        fog: false,
      });
      const inner = new THREE.Sprite(innerMat);
      inner.scale.set(0.26, 0.34, 1);
      inner.position.y = 0.26;
      inner.renderOrder = 3;
      group.add(inner);
      const ringMats: THREE.MeshBasicMaterial[] = [];
      const ringDefs: Array<[number, number, number, number]> = [
        [0.33, 0.005, 0.02, 0.72],
        [0.22, 0.004, -0.045, -0.6],
      ];
      for (const [rad, thick, tilt, speed] of ringDefs) {
        const rm = new THREE.MeshBasicMaterial({
          color: 0x8feaff,
          transparent: true,
          opacity: 0.4,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          side: THREE.DoubleSide,
        });
        const ring = new THREE.Mesh(new THREE.TorusGeometry(rad, thick, 5, 40), rm);
        ring.rotation.x = Math.PI / 2 + tilt;
        ring.userData.spin = speed;
        ring.renderOrder = 3;
        group.add(ring);
        ringMats.push(rm);
      }
      scene.add(group);
      this.echoAuras.push({ id: e.id, group, coreMat, ringMats, phase: idx * 1.37, visible: true });
    });

    // Wet floor planar mirror (high and ultra).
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
    rmat.uniforms.uWet.value = 0.86;
    scene.add(reflector);
    this.reflector = reflector;

    this.buildStats = {
      drawCalls: 0,
      triangles: built.triangles,
      colliders: this.colliders.length,
    };
  }

  /** True when the field pulse has permanently mapped this room. */
  isRoomSurveyed(roomId: number): boolean {
    return this.surveyedRooms.has(roomId);
  }

  surveyedCount(): number {
    return this.surveyedRooms.size;
  }

  surveyedRoomIds(): number[] {
    return [...this.surveyedRooms.keys()].sort((a, b) => a - b);
  }

  private roomMetrics(room: Room): { areaM2: number; tiles: number } {
    let tiles = 0;
    for (let z = room.z; z < room.z + room.h; z++) {
      for (let x = room.x; x < room.x + room.w; x++) {
        if (tileAt(this.layout.grid, x, z) === Tile.Room) tiles++;
      }
    }
    return { areaM2: Math.round(tiles * TILE * TILE * 10) / 10, tiles };
  }

  /** Permanently map a room with the field pulse. Returns its surveyed floor area. */
  surveyRoom(roomId: number): { areaM2: number; surveyed: boolean } {
    const room = this.layout.rooms.find((r) => r.id === roomId);
    if (!room) return { areaM2: 0, surveyed: false };
    const metric = this.roomMetrics(room);
    this.surveyedRooms.set(roomId, metric);
    return { areaM2: metric.areaM2, surveyed: true };
  }

  /** Survey state and measured floor area for a room (HUD, map, QA). */
  roomSurveyStats(roomId: number): { areaM2: number; tiles: number; surveyed: boolean } {
    const room = this.layout.rooms.find((r) => r.id === roomId);
    if (!room) return { areaM2: 0, tiles: 0, surveyed: false };
    const metric = this.roomMetrics(room);
    return { ...metric, surveyed: this.isRoomSurveyed(roomId) };
  }

  private applyShadowTier(): void {
    const want = this.tier === 'ultra' ? 2 : this.tier === 'high' ? 1 : 0;
    this.spots.forEach(({ spot }, i) => {
      const on = i < want;
      if (spot.castShadow !== on) {
        spot.castShadow = on;
        spot.shadow.needsUpdate = true;
      }
      if (spot.shadow.mapSize.x !== 1024) {
        spot.shadow.mapSize.set(1024, 1024);
        if (spot.shadow.map) {
          spot.shadow.map.dispose();
          (spot.shadow as unknown as { map: null }).map = null;
        }
      }
      if (!on) spot.intensity = 0;
    });
  }

  /** Short physical light flash from the emitter: no overlay, no dots, just a bright bounce. */
  triggerPulseFlash(origin: THREE.Vector3): void {
    this.pulseLight.position.set(origin.x, origin.y + 0.35, origin.z);
    this.pulseFlash = 1;
  }

  get pulseFlashLevel(): number {
    return this.pulseFlash;
  }

  /** Debug helper: cancel the pulse flash immediately. */
  resetPulseFlash(): void {
    this.pulseFlash = 0;
    this.pulseLight.intensity = 0;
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
        // Every room keeps one practical lamp so its palette and props read; extra lamps are
        // mostly dead, and non-start rooms get a heavier flicker on that first lamp.
        const rollWork = rng();
        const working = isStart ? idx === 0 || rollWork < 0.7 : idx === 0 || rollWork < 0.56;
        const roll = rng();
        const flicker = !working ? 0 : idx === 0 && !isStart ? (roll < 0.26 ? 2 : roll < 0.68 ? 1 : 0) : roll < 0.22 ? 2 : roll < 0.6 ? 1 : 0;
        const maxW = room.w * TILE - 2.4;
        const maxD = room.h * TILE - 2.4;
        defs.push({
          kind: 'room',
          x: p.x,
          y: room.ceiling - 0.24,
          z: p.z,
          axis: p.axis,
          color: light.color,
          intensity: light.intensity * 0.86 * (area >= 34 ? 0.84 : 1) * room.lampScale,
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
    for (let i = 2; i < corridorCells.length && defs.length < 42; i += stride) {
      const c = corridorCells[i];
      const p = cellCenter(c.x, c.z);
      const alongX = tileAt(this.layout.grid, c.x + 1, c.z) === Tile.Corridor || tileAt(this.layout.grid, c.x - 1, c.z) === Tile.Corridor;
      const working = rng() < 0.52;
      const roll = rng();
      const flicker = !working ? 0 : roll < 0.3 ? 2 : roll < 0.7 ? 1 : 0;
      defs.push({
        kind: 'corridor',
        x: p.x,
        y: CORRIDOR_H - 0.22,
        z: p.z,
        axis: alongX ? 'x' : 'z',
        color: 0xffc48a,
        intensity: 17,
        distance: 12,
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
      this.grid[d.cz * GRID + d.cx] = Tile.Corridor;
      d.ledMat.emissive.setHex(0x7be9ff);
      d.ledMat.emissiveIntensity = 3.6;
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
      aura.group.visible = false;
    }
  }

  forceLampFlicker(roomId: number, now: number, duration = 1.4): void {
    for (const l of this.lamps) {
      if (roomId < 0 || l.roomId === roomId) {
        if (l.kind === 'room' || l.kind === 'corridor') l.flickerUntil = Math.max(l.flickerUntil, now + duration);
      }
    }
  }

  /** Cut every practical lamp for a moment. Beacons and the anomaly core keep burning. */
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

  setQuality(tier: Quality): void {
    this.tier = tier;
    if (this.reflector) this.reflector.visible = tier === 'ultra' || tier === 'high';
    this.applyShadowTier();
  }

  update(dt: number, now: number, cameraPos: THREE.Vector3, state: WorldFrameState): void {
    this.now = now;
    this.lastState = state;
    this.archiveUnlocked = state.archiveUnlocked;
    this.coreTaken = state.coreTaken;
    this.beaconStates = state.beaconsOn;
    const t = now;

    // Field pulse motion and its short light flash.
    this.pulse.update(dt);
    this.pulseFlash = Math.max(0, this.pulseFlash - dt * 2.7);
    const flash = Math.pow(this.pulseFlash, 1.6);
    this.pulseLight.intensity = flash * (state.lockdown ? 190 : 260);
    this.pulseLight.color.setHex(state.lockdown ? 0xffc2aa : 0xd6e9ff);
    this.pulseLight.visible = this.pulseFlash > 0.002;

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
          colorHex = 0xff4638;
          intensity = lamp.baseIntensity * 0.92;
        }
        if (!on) mult = 0;
        else if (!state.reducedFlashes && now < lamp.flickerUntil) {
          const s = Math.sin(t * 56 + lamp.phase * 3.1) + Math.sin(t * 31.7 + lamp.phase);
          mult = s > 0.1 ? 0.12 + 0.45 * Math.abs(Math.sin(t * 19 + lamp.phase)) : 1.08;
        } else if (!state.reducedFlashes && lamp.flicker > 0) {
          const n = Math.sin(t * 6.7 + lamp.phase) * Math.sin(t * 11.3 + lamp.phase * 1.7);
          if (lamp.flicker > 1 ? n > 0.42 : n > 0.8) mult = 0.34;
          else if (n > 0.3) mult = 0.76;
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
        gm.opacity = clamp(ratio * (lamp.kind === 'corridor' ? 0.3 : 0.38), 0, 0.6);
        lamp.glowSprite.visible = ratio > 0.015;
        if (lamp.shaft && lamp.shaftMat) {
          lamp.shaft.visible = ratio > 0.02;
          lamp.shaftMat.uniforms.uPower.value = clamp(ratio, 0, 1.2);
          lamp.shaftMat.uniforms.uTime.value = t + lamp.phase;
          (lamp.shaftMat.uniforms.uColor.value as THREE.Color).copy(lamp.effectiveColor);
        }
      }
      if (lamp.kind === 'room' || lamp.kind === 'corridor') {
        const e = on ? (lamp.working || state.lockdown ? 5.6 * mult : 0) : 0;
        lamp.glowMat.emissive.setHex(colorHex);
        lamp.glowMat.emissiveIntensity = e;
      } else if (lamp.kind === 'beacon') {
        const active = !!state.beaconsOn[lamp.index];
        lamp.glowMat.emissive.setHex(colorHex);
        lamp.glowMat.emissiveIntensity = active ? 4.2 + 0.3 * Math.sin(t * 3.1 + lamp.phase) : state.lockdown ? 2.2 : 1.1;
      } else if (lamp.kind === 'core') {
        lamp.glowMat.emissiveIntensity = state.coreTaken ? 0 : 4.2 + 0.7 * Math.sin(t * 2.2);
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

    // Shadow-casting downlights take the nearest room/corridor practicals that can cast.
    const spotLamp = new Map<Lamp, number>();
    let spotIdx = 0;
    for (const c of candidates) {
      if (spotIdx >= this.spots.length) break;
      if (!this.spots[spotIdx].spot.castShadow) break;
      const l = c.lamp;
      if (l.kind !== 'room' && l.kind !== 'corridor') continue;
      const { spot, target } = this.spots[spotIdx];
      spot.position.set(l.x, l.y - 0.18, l.z);
      target.position.set(l.x, 0.0, l.z);
      target.updateMatrixWorld();
      spot.color.copy(l.effectiveColor);
      spot.intensity = l.effectiveIntensity * 1.2;
      spot.distance = l.distance * 1.2;
      spot.angle = l.kind === 'room' ? 1.02 : 0.9;
      spot.penumbra = 0.8;
      spotLamp.set(l, spotIdx);
      spotIdx++;
    }
    for (let i = spotIdx; i < this.spots.length; i++) {
      this.spots[i].spot.intensity = 0;
    }

    // Point-light pool adds omni fill around the nearest practicals; sources with a shadow spot
    // give up some of their omni energy so lamp + spot together equal one physical downlight.
    for (let i = 0; i < this.pointLights.length; i++) {
      const pl = this.pointLights[i];
      const c = candidates[i];
      if (!c) {
        pl.intensity = 0;
        continue;
      }
      const l = c.lamp;
      const hasSpot = spotLamp.has(l) && this.spots[spotLamp.get(l)!].spot.castShadow;
      pl.position.set(l.x, l.y - 0.15, l.z);
      pl.color.copy(l.effectiveColor);
      pl.intensity = l.effectiveIntensity * (hasSpot ? 0.4 : 1);
      pl.distance = l.distance;
      pl.decay = 2;
    }

    // Beacon light shafts.
    this.beaconBeams.forEach((b, i) => {
      const active = !!state.beaconsOn[i];
      b.mesh.visible = active;
      if (active) {
        b.mat.uniforms.uTime.value = t;
        b.mat.uniforms.uPower.value = 0.86 + 0.16 * Math.sin(t * 3.1 + i * 2.1);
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

    // Echo residue drift: the wisp swells when the pulse wavefront passes it.
    for (const aura of this.echoAuras) {
      if (!aura.visible) continue;
      this.tmpVec.set(aura.group.position.x, 0.95, aura.group.position.z);
      const wave = this.pulse.strengthAt(this.tmpVec, t);
      const base = state.lockdown ? 0x9fd8ff : 0x86e8ff;
      aura.coreMat.color.setHex(base);
      aura.coreMat.opacity = clamp(0.42 + 0.1 * Math.sin(t * 1.9 + aura.phase) + wave * 0.4, 0, 1);
      aura.group.position.y = 0.92 + Math.sin(t * 0.9 + aura.phase) * 0.055;
      const sc = 1 + wave * 0.22 + Math.sin(t * 1.4 + aura.phase) * 0.04;
      aura.group.scale.setScalar(sc);
      aura.group.children.forEach((child, ci) => {
        if (child.userData.spin !== undefined) {
          child.rotation.z = t * (child.userData.spin as number) + aura.phase;
          child.rotation.y = Math.sin(t * 0.7 + aura.phase) * 0.25;
          const rm = aura.ringMats[ci - 2];
          if (rm) rm.opacity = clamp(0.22 + 0.1 * Math.sin(t * 1.3 + aura.phase + ci) + wave * 0.5, 0, 0.9);
        }
      });
    }

    // Reflector uniforms.
    if (this.reflector) {
      const mat = this.reflector.material as THREE.ShaderMaterial;
      mat.uniforms.uTime.value = t;
      mat.uniforms.uLockdown.value = state.lockdown ? 1 : 0;
    }

    // Per-room atmosphere: fog colour and density blend as the camera crosses thresholds.
    const here = this.roomAt(cameraPos.x, cameraPos.z);
    if (here) {
      this.fogDensityTarget = here.fogDensity * 0.82 * (state.lockdown ? 1.1 : 1);
      this.fogColorTarget.setHex(here.fogColor);
    } else {
      this.fogDensityTarget = FOG_DEFAULT_DENSITY * (state.lockdown ? 1.1 : 1);
      this.fogColorTarget.setHex(FOG_DEFAULT_COLOR);
    }
    const k = Math.min(1, dt * 1.7);
    this.fogDensityCur += (this.fogDensityTarget - this.fogDensityCur) * k;
    this.fogColorCur.lerp(this.fogColorTarget, k);
    if (this.scene.fog instanceof THREE.FogExp2) {
      this.scene.fog.density = this.fogDensityCur;
      this.scene.fog.color.copy(this.fogColorCur);
    }
    this.scene.background = this.fogColorCur.clone().multiplyScalar(0.5);

    // Keep the hemisphere low in lockdown for stronger red contrast.
    this.hemisphere.intensity = state.lockdown ? 0.19 : 0.38;
    this.scene.environmentIntensity = state.lockdown ? this.envIntensity * 0.7 : this.envIntensity;
  }

  /** Current room atmosphere for post grade (null in a corridor). */
  atmosphereAt(x: number, z: number): Room | null {
    return this.roomAt(x, z);
  }

  /** Number of active light slots (point + shadow spots) for debug / bench. */
  get activeLightCount(): number {
    return (
      this.pointLights.reduce((n, l) => n + (l.intensity > 0 ? 1 : 0), 0) +
      this.spots.reduce((n, s) => n + (s.spot.intensity > 0.05 ? 1 : 0), 0)
    );
  }

  get activeShadowCount(): number {
    return this.spots.reduce((n, s) => n + (s.spot.castShadow ? 1 : 0), 0);
  }

  get frameState(): WorldFrameState | null {
    return this.lastState;
  }

  get beaconLampMeshes(): Array<{ mesh: THREE.Mesh; mat: THREE.MeshStandardMaterial }> {
    return this.beaconLeds;
  }

  dispose(): void {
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
