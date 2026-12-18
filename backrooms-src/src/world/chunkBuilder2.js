import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { CHUNK, CHUNK_CELLS, edgeChunk } from '../levels/level0.js';
import { makeBuckets2, ownedBy2 } from './l2Kit.js';
import {
  buildL2Floor2, buildL2Ceil2, dressL2Cell2, buildFixture2, buildL2CornerRib, buildSteamVents2,
} from './l2Dress.js';
import { buildL2ClosedWall, buildL2Portal, buildL2Arch } from './l2Walls.js';
import { L2_ROOM_PIECES } from './l2Rooms.js';

// Level 2 chunk assembly. Independent of chunkBuilder1.js: it uses Level 2's
// own buckets, its own set pieces, its own fixtures and its own edge rules
// (threshold arches between zones, wall machines, sealed doors, the Level 3
// fire exit).

const _c = new THREE.Vector3();

function owned(geo, cx, cz) {
  geo.computeBoundingBox();
  geo.boundingBox.getCenter(_c);
  return ownedBy2(_c.x, _c.z, cx, cz);
}

function route(tmp, dst, cx, cz) {
  for (const key of Object.keys(tmp)) {
    if (key === 'panels') {
      for (const g of tmp.panels) {
        if (owned(g, cx, cz)) dst.panels.push(g);
        else g.dispose();
      }
      continue;
    }
    for (const g of tmp[key]) {
      if (owned(g, cx, cz)) dst[key].push(g);
      else g.dispose();
    }
  }
}

export function buildChunkGroup2(world, cx, cz) {
  const { layout, materials } = world;
  if (layout.hasChunk && !layout.hasChunk(cx, cz)) return null;

  const buckets = makeBuckets2();
  buckets.panels = [];
  const X0 = cx * CHUNK, Z0 = cz * CHUNK;
  const group = new THREE.Group();
  group.name = `chunk:${cx},${cz}`;
  group.matrixAutoUpdate = false;

  const cellX0 = cx * CHUNK_CELLS, cellZ0 = cz * CHUNK_CELLS;
  const fixtures = [];

  // Cells: own floor, ceiling, ceiling pipe nest, clutter and fixtures.
  for (let dz = 0; dz < CHUNK_CELLS; dz++) {
    for (let dx = 0; dx < CHUNK_CELLS; dx++) {
      const gx = cellX0 + dx, gz = cellZ0 + dz;
      const type = layout.cellType(gx, gz);
      if (type === 'void') continue;
      buildL2Floor2(buckets, world, gx, gz, type);
      buildL2Ceil2(buckets, world, gx, gz, type);
      dressL2Cell2(buckets, world, gx, gz, type);
      for (const f of layout.fixturesForCell(gx, gz)) {
        if (f.x < X0 || f.x >= X0 + CHUNK || f.z < Z0 || f.z >= Z0 + CHUNK) continue;
        fixtures.push(f);
        buildFixture2(buckets, f, world);
      }
    }
  }

  // Chamfered corner ribs whose cell lies in this chunk.
  for (const rib of layout.cornerRibs || []) {
    if (Math.floor(rib.x / CHUNK_CELLS) !== cx || Math.floor(rib.z / CHUNK_CELLS) !== cz) continue;
    if (layout.cellType(rib.x, rib.z) === 'void') continue;
    buildL2CornerRib(buckets, world, rib);
  }

  // Steam leaks, floor vents and vapour wisps owned by this chunk.
  buildSteamVents2(buckets, world, cx, cz);

  // Set pieces: built into a scratch bucket set and split by part centre.
  const key = `${cx},${cz}`;
  for (const piece of L2_ROOM_PIECES) {
    if (!piece.chunks.includes(key)) continue;
    const tmp = makeBuckets2();
    tmp.panels = [];
    piece.build(tmp, world);
    route(tmp, buckets, cx, cz);
  }

  // Edges owned by this chunk: closed walls, portal doors, open thresholds.
  for (let k = cellX0 - 1; k <= cellX0 + CHUNK_CELLS; k++) {
    for (let i = cellZ0 - 1; i <= cellZ0 + CHUNK_CELLS; i++) {
      const ec = edgeChunk('v', k, i);
      if (ec.cx !== cx || ec.cz !== cz) continue;
      if (layout.isOpenEdge('v', k, i)) {
        const portal = layout.portalAt('v', k, i);
        if (portal) buildL2Portal(buckets, world, 'v', k, i, portal);
        else buildL2Arch(buckets, world, 'v', k, i);
      } else {
        buildL2ClosedWall(buckets, world, 'v', k, i);
      }
    }
  }
  for (let k = cellZ0 - 1; k <= cellZ0 + CHUNK_CELLS; k++) {
    for (let i = cellX0 - 1; i <= cellX0 + CHUNK_CELLS; i++) {
      const ec = edgeChunk('h', k, i);
      if (ec.cx !== cx || ec.cz !== cz) continue;
      if (layout.isOpenEdge('h', k, i)) {
        const portal = layout.portalAt('h', k, i);
        if (portal) buildL2Portal(buckets, world, 'h', k, i, portal);
        else buildL2Arch(buckets, world, 'h', k, i);
      } else {
        buildL2ClosedWall(buckets, world, 'h', k, i);
      }
    }
  }

  // Merge the buckets into a few meshes.
  const meshRefs = [];
  const add = (geos, material, name) => {
    if (!geos.length || !material) return;
    const merged = mergeGeometries(geos, false);
    if (!merged) {
      console.warn('L2 merge failed', name, cx, cz);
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
  add(buckets.steam, materials.steam, 'steam');
  add(buckets.exitSign, materials.exitSign, 'exitSign');
  add(buckets.glow, materials.glow, 'glow');
  add(buckets.board, materials.board, 'board');

  if (buckets.panels.length) {
    const merged = mergeGeometries(buckets.panels, false);
    if (merged) {
      merged.computeBoundingSphere();
      const panelMesh = new THREE.Mesh(merged, materials.panels);
      panelMesh.name = 'panels';
      panelMesh.frustumCulled = true;
      panelMesh.renderOrder = 1;
      group.add(panelMesh);
      meshRefs.push(panelMesh);
    }
    for (const g of buckets.panels) g.dispose();
  }

  for (const mesh of meshRefs) {
    if (mesh.name === 'exitSign' || mesh.name === 'glow') mesh.renderOrder = 2;
    if (mesh.name === 'decals') mesh.renderOrder = 3;
    if (mesh.name === 'puddles') mesh.renderOrder = 4;
    if (mesh.name === 'board') mesh.renderOrder = 3;
    if (mesh.name === 'steam') mesh.renderOrder = 5;
  }

  return {
    cx, cz, group, fixtures, breach: null,
    disposables: meshRefs.map((m) => m.geometry),
  };
}
