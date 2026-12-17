import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { CHUNK, CHUNK_CELLS, edgeChunk } from '../levels/level0.js';
import { makeBuckets1 } from './l1Kit.js';
import {
  buildFloor1, buildCeiling1, buildPillars1, buildDecorCrates1, buildHallDressing1,
  buildCorridorDressing1, buildCellDressing1, buildFixtureMeshes1,
} from './l1Dress.js';
import { buildClosedWall1, buildHoleWall1, buildPortal1 } from './l1Walls.js';
import { buildRoomsFurniture1, buildLandmark1 } from './l1Rooms.js';
import { buildBaseAlpha1, buildExit2 } from './l1Base.js';

// Chunk assembly for Level 1 — concrete halls, corridors, rooms and Base Alpha.
export function buildChunkGroup1(world, cx, cz) {
  const { layout, materials } = world;
  if (layout.hasChunk && !layout.hasChunk(cx, cz)) return null;

  const buckets = makeBuckets1();
  const panelGeos = [];
  const X0 = cx * CHUNK, Z0 = cz * CHUNK;
  const group = new THREE.Group();
  group.name = `chunk:${cx},${cz}`;
  group.matrixAutoUpdate = false;

  // Fixtures belonging to the cells of this chunk.
  const fixtures = [];
  for (let dz = 0; dz < CHUNK_CELLS; dz++) {
    for (let dx = 0; dx < CHUNK_CELLS; dx++) {
      const list = layout.fixturesForCell(cx * CHUNK_CELLS + dx, cz * CHUNK_CELLS + dz);
      for (const f of list) {
        if (f.x < X0 || f.x >= X0 + CHUNK || f.z < Z0 || f.z >= Z0 + CHUNK) continue;
        fixtures.push(f);
      }
    }
  }

  // Ground, slab, structural dressing and set pieces.
  buildFloor1(buckets, world, cx, cz);
  buildCeiling1(buckets, world, cx, cz);
  buildHallDressing1(buckets, world, cx, cz);
  buildCorridorDressing1(buckets, world, cx, cz);
  buildCellDressing1(buckets, world, cx, cz);
  buildPillars1(buckets, world, cx, cz);
  buildDecorCrates1(buckets, world, cx, cz);
  buildFixtureMeshes1(buckets, panelGeos, world, fixtures);
  buildRoomsFurniture1(buckets, world, cx, cz);
  buildBaseAlpha1(buckets, world, cx, cz);
  buildLandmark1(buckets, world, cx, cz);
  buildExit2(buckets, world, cx, cz);

  // Walls, doors, smashed openings. Each edge is owned by exactly one chunk.
  const cellX0 = cx * CHUNK_CELLS, cellZ0 = cz * CHUNK_CELLS;
  for (let k = cellX0 - 1; k <= cellX0 + CHUNK_CELLS; k++) {
    for (let i = cellZ0 - 1; i <= cellZ0 + CHUNK_CELLS; i++) {
      const ec = edgeChunk('v', k, i);
      if (ec.cx !== cx || ec.cz !== cz) continue;
      const portal = layout.portalAt('v', k, i);
      const open = layout.isOpenEdge('v', k, i);
      const hole = layout.holeAt('v', k, i);
      if (open) {
        if (portal) buildPortal1(buckets, world, 'v', k, i, portal);
      } else if (hole) buildHoleWall1(buckets, world, 'v', k, i, hole);
      else buildClosedWall1(buckets, world, 'v', k, i);
    }
  }
  for (let k = cellZ0 - 1; k <= cellZ0 + CHUNK_CELLS; k++) {
    for (let i = cellX0 - 1; i <= cellX0 + CHUNK_CELLS; i++) {
      const ec = edgeChunk('h', k, i);
      if (ec.cx !== cx || ec.cz !== cz) continue;
      const portal = layout.portalAt('h', k, i);
      const open = layout.isOpenEdge('h', k, i);
      const hole = layout.holeAt('h', k, i);
      if (open) {
        if (portal) buildPortal1(buckets, world, 'h', k, i, portal);
      } else if (hole) buildHoleWall1(buckets, world, 'h', k, i, hole);
      else buildClosedWall1(buckets, world, 'h', k, i);
    }
  }

  // Merge buckets into a handful of meshes.
  const meshRefs = [];
  const add = (geos, material, name) => {
    if (!geos.length || !material) return;
    const merged = mergeGeometries(geos, false);
    if (!merged) {
      console.warn('L1 merge failed', name, cx, cz);
      return;
    }
    merged.computeBoundingSphere();
    const mesh = new THREE.Mesh(merged, material);
    mesh.name = name;
    group.add(mesh);
    meshRefs.push(mesh);
  };
  add(buckets.floor, materials.floor, 'floor');
  add(buckets.ceil, materials.ceil, 'ceil');
  add(buckets.wall, materials.wall, 'wall');
  add(buckets.brick, materials.brick, 'brick');
  add(buckets.detail, materials.detail, 'detail');
  add(buckets.metal, materials.metal, 'metal');
  add(buckets.decals, materials.decals, 'decals');
  add(buckets.puddles, materials.puddle, 'puddles');
  add(buckets.mist, materials.mist, 'mist');
  add(buckets.exitSign, materials.exitSign, 'exitSign');
  add(buckets.flag, materials.flag, 'flag');
  add(buckets.bulb, materials.bulb, 'bulb');

  if (panelGeos.length) {
    const merged = mergeGeometries(panelGeos, false);
    if (merged) {
      merged.computeBoundingSphere();
      const panelMesh = new THREE.Mesh(merged, materials.panels);
      panelMesh.name = 'panels';
      panelMesh.frustumCulled = true;
      panelMesh.renderOrder = 1;
      group.add(panelMesh);
      meshRefs.push(panelMesh);
    }
    for (const g of panelGeos) g.dispose();
  }

  for (const mesh of meshRefs) {
    if (mesh.name === 'exitSign' || mesh.name === 'bulb') mesh.renderOrder = 2;
    if (mesh.name === 'decals') mesh.renderOrder = 3;
    if (mesh.name === 'puddles') mesh.renderOrder = 4;
    if (mesh.name === 'mist') mesh.renderOrder = 6;
  }

  return {
    cx, cz, group, fixtures, breach: null,
    disposables: meshRefs.map((m) => m.geometry),
  };
}
