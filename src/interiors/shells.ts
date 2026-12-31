import * as THREE from 'three';
import { shellSlabY, shellTopSlabY, shellTopY, stairShaftFor, storeyConfig } from './layout';

/**
 * Permanent interior shells.
 *
 * Every footprint in Midtown gets a real, hollow, multi-storey lining built
 * into the world at start-up: walls all the way up, a floor slab per storey
 * with a stair opening, a roof slab, and a front wall with a doorway gap
 * aligned to the street door. The shell sits directly behind the building
 * facade, a few centimetres outside the detailed room when that room is
 * streamed in, so:
 *
 *   - the building is genuinely hollow from the start, storey by storey (cut
 *     any wall and you would look into stacked rooms),
 *   - the detailed furniture, stairs and lights only add to rooms already
 *     there,
 *   - nothing is teleported or loaded off-map.
 *
 * Walls are merged into one vertex-coloured mesh; slabs (rendered double-sided)
 * form a second mesh. Two draw calls in total. Every storey slab carries the
 * stair opening, cut with the same `stairShaftFor` helpers as the detailed room,
 * so the real stair flight and room finish stream in through the opening when
 * the walker gets close; the shell alone keeps the hollow storeys and openings.
 */

export interface ShellEntry {
  /** Door anchor on the facade plane. */
  anchorX: number;
  anchorZ: number;
  /** Outward facade normal (unit). */
  nx: number;
  nz: number;
  /** Fitted interior plan, in metres. */
  width: number;
  depth: number;
  /** Ground-storey height. */
  height: number;
  /** Walkable storeys modelled inside the footprint (ground floor included). */
  storeys: number;
  /** Floor-to-floor height of the upper storeys. */
  upperHeight: number;
  /** Street-wall thickness of the room that sits inside this shell. */
  wallThickness: number;
  /** Half-width and height of the doorway gap in the shell's front wall. */
  doorHalf: number;
  doorHeight: number;
  /** Real street-wall window openings (room-local X, absolute Y), cut to match the detailed room. */
  windows?: Array<{ x: number; halfWidth: number; bottom: number; top: number }>;
  /** Shop-window openings behind the storefront glass, so streamed shop interiors show through. */
  bays?: Array<{ x0: number; x1: number; y0: number; y1: number }>;
  wall: THREE.ColorRepresentation;
  floor: THREE.ColorRepresentation;
  ceiling: THREE.ColorRepresentation;
}

export interface InteriorShells {
  group: THREE.Group;
  walls: THREE.Mesh;
  slabs: THREE.Mesh;
  count: number;
  /** Sum of modelled storeys across all shells. */
  storeys: number;
  triangles: number;
  /** Carve the active streamed shop halls (door-anchor frame) out of the lining. */
  setHallCuts(boxes: ReadonlyArray<{ ax: number; az: number; c: number; s: number; half: number; depth: number; height: number }>): void;
  dispose(): void;
}

/** Most shop halls drawn at once (matches the storefront hall streamer). */
const MAX_HALL_CUTS = 8;

/** Depth of the detailed room behind the facade plane (wall + 12 cm recess). */
export const ROOM_RECESS = 0.12;

export function buildInteriorShells(entries: ShellEntry[]): InteriorShells {
  const wPos: number[] = [];
  const wNor: number[] = [];
  const wCol: number[] = [];
  const wIdx: number[] = [];
  let wCount = 0;

  const sPos: number[] = [];
  const sNor: number[] = [];
  const sCol: number[] = [];
  const sIdx: number[] = [];
  let sCount = 0;
  let storeyTotal = 0;

  const pushColor = (arr: number[], c: THREE.Color): void => {
    for (let k = 0; k < 4; k++) arr.push(c.r, c.g, c.b);
  };

  for (const e of entries) {
    const { storeys, upperHeight: upperH } = storeyConfig(e.storeys, e.upperHeight, e.width, e.depth);
    storeyTotal += storeys;
    // Local frame: origin behind the facade, +X along the wall, +Z out to the street.
    const c = e.nz; // cos(yaw)
    const s = e.nx; // sin(yaw)
    const outZ = e.depth / 2 + e.wallThickness + ROOM_RECESS;
    const ox = e.anchorX - e.nx * outZ;
    const oz = e.anchorZ - e.nz * outZ;
    const P = (lx: number, y: number, lz: number): [number, number, number] => [
      ox + lx * c + lz * s,
      y,
      oz - lx * s + lz * c,
    ];

    const hw = e.width / 2 + 0.18;
    const zBack = -e.depth / 2 - 0.18;
    const zFront = e.depth / 2 + e.wallThickness - 0.18;
    const top = shellTopY(storeys, e.height, upperH);
    const dh = Math.min(e.doorHalf, hw - 0.2);
    const dTop = Math.min(e.doorHeight, top - 0.2);

    const wallC = new THREE.Color(e.wall).multiplyScalar(0.74);
    const wallShade = wallC.clone().multiplyScalar(0.74);
    const floorC = new THREE.Color(e.floor).multiplyScalar(0.62);
    const ceilC = new THREE.Color(e.ceiling).multiplyScalar(0.8);
    const slabC = new THREE.Color(e.floor).lerp(new THREE.Color(e.ceiling), 0.55).multiplyScalar(0.82);

    const wallQuad = (
      a: [number, number, number],
      b: [number, number, number],
      cc: [number, number, number],
      d: [number, number, number],
      color: THREE.Color,
    ): void => {
      const e1x = b[0] - a[0];
      const e1y = b[1] - a[1];
      const e1z = b[2] - a[2];
      const e2x = d[0] - a[0];
      const e2y = d[1] - a[1];
      const e2z = d[2] - a[2];
      let nx = e1y * e2z - e1z * e2y;
      let ny = e1z * e2x - e1x * e2z;
      let nz = e1x * e2y - e1y * e2x;
      const l = Math.hypot(nx, ny, nz) || 1;
      nx /= l;
      ny /= l;
      nz /= l;
      wPos.push(a[0], a[1], a[2], b[0], b[1], b[2], cc[0], cc[1], cc[2], d[0], d[1], d[2]);
      for (let k = 0; k < 4; k++) wNor.push(nx, ny, nz);
      pushColor(wCol, color);
      const base = wCount;
      wIdx.push(base, base + 1, base + 2, base, base + 2, base + 3);
      wCount += 4;
    };

    // Walls are viewed from inside the room, so each quad faces inward.
    // Back wall (z = zBack), facing +Z.
    wallQuad(P(-hw, 0, zBack), P(hw, 0, zBack), P(hw, top, zBack), P(-hw, top, zBack), wallShade);
    // Right wall (x = +hw), facing -X.
    wallQuad(P(hw, 0, zBack), P(hw, 0, zFront), P(hw, top, zFront), P(hw, top, zBack), wallC);
    // Left wall (x = -hw), facing +X.
    wallQuad(P(-hw, 0, zFront), P(-hw, 0, zBack), P(-hw, top, zBack), P(-hw, top, zFront), wallC);

    // Front wall (z = zFront), facing -Z: one grid with the doorway and every
    // real window opening cut out, so the detailed room's windows see the street.
    interface ShellOpening { x0: number; x1: number; y0: number; y1: number; }
    const shellOpenings: ShellOpening[] = [{ x0: -dh, x1: dh, y0: 0, y1: dTop }];
    for (const w of e.windows ?? []) {
      shellOpenings.push({
        x0: Math.max(-hw, w.x - w.halfWidth), x1: Math.min(hw, w.x + w.halfWidth),
        y0: Math.max(0.02, w.bottom), y1: Math.min(top, w.top),
      });
    }
    for (const b of e.bays ?? []) {
      shellOpenings.push({
        x0: Math.max(-hw, b.x0), x1: Math.min(hw, b.x1),
        y0: Math.max(0.02, b.y0), y1: Math.min(top, b.y1),
      });
    }
    const frontOp = shellOpenings.filter((o) => o.x1 - o.x0 > 0.02 && o.y1 - o.y0 > 0.02);
    const frontXs = [-hw, hw];
    for (const o of frontOp) frontXs.push(o.x0, o.x1);
    frontXs.sort((p, q) => p - q);
    for (let i = 0; i + 1 < frontXs.length; i++) {
      const ax = frontXs[i];
      const bx = frontXs[i + 1];
      if (bx - ax < 0.01) continue;
      const mid = (ax + bx) / 2;
      const holes = frontOp.filter((o) => o.x0 <= mid && o.x1 >= mid).sort((p, q) => p.y0 - q.y0);
      let y = 0;
      for (const o of holes) {
        if (o.y0 > y + 0.01) wallQuad(P(bx, y, zFront), P(ax, y, zFront), P(ax, o.y0, zFront), P(bx, o.y0, zFront), wallC);
        y = Math.max(y, o.y1);
      }
      if (top > y + 0.01) wallQuad(P(bx, y, zFront), P(ax, y, zFront), P(ax, top, zFront), P(bx, top, zFront), wallC);
    }

    // Slabs: horizontal quads with an upward normal (DoubleSide handles ceilings).
    const slabQuad = (x0: number, z0: number, x1: number, z1: number, y: number, color: THREE.Color): void => {
      if (x1 - x0 < 1e-4 || z1 - z0 < 1e-4) return;
      const a = P(x0, y, z0);
      const b = P(x0, y, z1);
      const cc = P(x1, y, z1);
      const d = P(x1, y, z0);
      sPos.push(a[0], a[1], a[2], b[0], b[1], b[2], cc[0], cc[1], cc[2], d[0], d[1], d[2]);
      for (let k = 0; k < 4; k++) sNor.push(0, 1, 0);
      pushColor(sCol, color);
      const base = sCount;
      sIdx.push(base, base + 1, base + 2, base, base + 2, base + 3);
      sCount += 4;
    };

    // Ground slab.
    slabQuad(-hw, zBack, hw, zFront, 0.006, floorC);

    if (storeys > 1) {
      const shaft = stairShaftFor(e.width, e.depth, upperH);
      for (let k = 1; k < storeys; k++) {
        const y = shellSlabY(k, e.height, upperH);
        // Stair opening: floor strips around the shaft rectangle.
        slabQuad(-hw, zBack, hw, shaft.zBack, y, slabC);
        slabQuad(-hw, shaft.zBack, shaft.xTop, shaft.zFront, y, slabC);
        slabQuad(shaft.xBottom, shaft.zBack, hw, shaft.zFront, y, slabC);
        slabQuad(-hw, shaft.zFront, hw, zFront, y, slabC);
      }
    }
    // Roof slab.
    slabQuad(-hw, zBack, hw, zFront, shellTopSlabY(storeys, e.height, upperH), storeys > 1 ? slabC : ceilC);
  }

  const wallGeo = new THREE.BufferGeometry();
  wallGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(wPos), 3));
  wallGeo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(wNor), 3));
  wallGeo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(wCol), 3));
  wallGeo.setIndex(new THREE.BufferAttribute(new Uint32Array(wIdx), 1));
  wallGeo.computeBoundingSphere();

  const slabGeo = new THREE.BufferGeometry();
  slabGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(sPos), 3));
  slabGeo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(sNor), 3));
  slabGeo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(sCol), 3));
  slabGeo.setIndex(new THREE.BufferAttribute(new Uint32Array(sIdx), 1));
  slabGeo.computeBoundingSphere();

  const wallMat = new THREE.MeshStandardMaterial({
    name: 'NYC_InteriorShells',
    vertexColors: true,
    roughness: 0.94,
    metalness: 0.0,
    envMapIntensity: 0.25,
    emissive: new THREE.Color('#3a3026'),
    emissiveIntensity: 0.32,
  });
  const slabMat = new THREE.MeshStandardMaterial({
    name: 'NYC_InteriorShellSlabs',
    vertexColors: true,
    side: THREE.DoubleSide,
    roughness: 0.94,
    metalness: 0.0,
    envMapIntensity: 0.25,
    emissive: new THREE.Color('#3a3026'),
    emissiveIntensity: 0.32,
  });

  // A shell is only as wide as the walk-in room, while a streamed shop hall
  // spans the whole shop frontage. Discard shell lining that falls inside an
  // active hall box, so the hall is never cut by the pale shell walls behind it.
  const hallA = { value: Array.from({ length: MAX_HALL_CUTS }, () => new THREE.Vector4()) };
  const hallB = { value: Array.from({ length: MAX_HALL_CUTS }, () => new THREE.Vector4()) };
  const hallCount = { value: 0 };
  const applyHallCuts = (material: THREE.MeshStandardMaterial, key: string): void => {
    material.onBeforeCompile = (shader) => {
      shader.uniforms.uHallCount = hallCount;
      shader.uniforms.uHallA = hallA;
      shader.uniforms.uHallB = hallB;
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vShellPos;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvShellPos = (modelMatrix * vec4(transformed, 1.0)).xyz;');
      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <common>',
          `#include <common>\nvarying vec3 vShellPos;\nuniform int uHallCount;\nuniform vec4 uHallA[${MAX_HALL_CUTS}];\nuniform vec4 uHallB[${MAX_HALL_CUTS}];`,
        )
        .replace(
          '#include <clipping_planes_fragment>',
          `#include <clipping_planes_fragment>\nfor (int i = 0; i < ${MAX_HALL_CUTS}; i++) {\n  if (i >= uHallCount) break;\n  vec4 ha = uHallA[i];\n  vec4 hb = uHallB[i];\n  vec2 rel = vShellPos.xz - ha.xy;\n  float lx = rel.x * ha.z - rel.y * ha.w;\n  float lz = rel.x * ha.w + rel.y * ha.z;\n  if (abs(lx) < hb.x && lz < 0.08 && lz > -hb.y && vShellPos.y > 0.02 && vShellPos.y < hb.z) discard;\n}`,
        );
    };
    material.customProgramCacheKey = () => key;
  };
  applyHallCuts(wallMat, 'nyc-shell-hallcuts-v1');
  applyHallCuts(slabMat, 'nyc-shell-hallcuts-slab-v1');

  const walls = new THREE.Mesh(wallGeo, wallMat);
  walls.name = 'NYC_InteriorShellWalls';
  walls.castShadow = false;
  walls.receiveShadow = false;
  walls.matrixAutoUpdate = false;
  walls.updateMatrix();

  const slabs = new THREE.Mesh(slabGeo, slabMat);
  slabs.name = 'NYC_InteriorShellSlabs';
  slabs.castShadow = false;
  slabs.receiveShadow = false;
  slabs.matrixAutoUpdate = false;
  slabs.updateMatrix();

  const group = new THREE.Group();
  group.name = 'NYC_InteriorShellsGroup';
  group.add(walls, slabs);
  group.updateMatrix();
  group.matrixAutoUpdate = false;

  return {
    group,
    walls,
    slabs,
    count: entries.length,
    storeys: storeyTotal,
    triangles: (wIdx.length + sIdx.length) / 3,
    setHallCuts(boxes): void {
      const n = Math.min(boxes.length, MAX_HALL_CUTS);
      for (let i = 0; i < n; i++) {
        const b = boxes[i];
        hallA.value[i].set(b.ax, b.az, b.c, b.s);
        hallB.value[i].set(b.half, b.depth, b.height, 0);
      }
      hallCount.value = n;
    },
    dispose(): void {
      wallGeo.dispose();
      slabGeo.dispose();
      wallMat.dispose();
      slabMat.dispose();
    },
  };
}
