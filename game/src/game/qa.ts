/**
 * QA-only hooks and camera/positioning solvers for LAST RETURN.
 * Loaded as a separate chunk only when the page is opened with ?qa=1, so none of this
 * code is part of the main production bundle or exposed to normal players.
 */
import * as THREE from 'three';
import {
  TILE,
  Tile,
  cellCenter,
  hasLineOfSight,
  planRoomProps,
  tileAt,
  type EchoSpec,
  type NoteSpec,
} from './generator';
import { audio } from './audio';
import { addArchiveEntry, writeSave, type Difficulty, type Quality } from './save';
import { clamp } from './rng';
import { ENDINGS, THEME_LABEL } from './lore';
import {
  beaconInteractPos,
  breakerInteractPos,
  cacheInteractPos,
  coreInteractPos,
  echoInteractPos,
  liftInteractPos,
  lockerDoorPos,
  noteInteractPos,
} from './props';

const SCARE_DURATION = 1.12;
type EndingKey = keyof typeof ENDINGS;

function tileWalkable(x: number, z: number, grid: Uint8Array): boolean {
  const t = tileAt(grid, x, z);
  return t === Tile.Room || t === Tile.Corridor;
}

export function debugStandAndFace(g: any, tx: number, tz: number, ty: number, spotRot?: number): boolean {
    const p = g.player;
    const world = g.world;
    if (!p || !world) return false;
    const base = spotRot ?? Math.atan2(tx - p.x, tz - p.z);
    let sx = tx;
    let sz = tz;
    let found = false;
    const radii = [1.45, 1.15, 1.75, 0.95, 2.0];
    const offsets = [0, 0.4, -0.4, 0.8, -0.8, 1.25, -1.25, Math.PI];
    for (const r of radii) {
      for (const o of offsets) {
        const a = base + o;
        const cx = tx + Math.sin(a) * r;
        const cz = tz + Math.cos(a) * r;
        const t = tileAt(world.grid, Math.floor(cx / TILE), Math.floor(cz / TILE));
        if (t !== Tile.Room && t !== Tile.Corridor) continue;
        if (p.canStand(world, cx, cz)) {
          sx = cx;
          sz = cz;
          found = true;
          break;
        }
      }
      if (found) break;
    }
    if (!found) {
      const cc = cellCenter(Math.floor(tx / TILE), Math.floor(tz / TILE));
      sx = cc.x;
      sz = cc.z;
    }
    p.teleport(sx, sz);
    debugLookAt(g, tx, ty, tz);
    return found;
  }

export function debugLookAt(g: any, x: number, y: number, z: number): void {
    const p = g.player;
    if (!p) return;
    const dx = x - p.x;
    const dz = z - p.z;
    const eye = p.hidden ? 1.3 : p.crouching ? 1.08 : 1.68;
    const yaw = Math.atan2(-dx, -dz);
    const pitch = Math.atan2(y - eye, Math.max(0.05, Math.hypot(dx, dz)));
    p.yaw = yaw;
    p.pitch = clamp(pitch, -1.3, 1.3);
    p.applyCamera(0, g.simNow);
  }

  /** Stand in a free corner looking diagonally across the room, framed for its structural feature. */
export function debugViewRoom(g: any, id: number, yawOffset = 0, pitch = 0, attempt = 0): boolean {
    const L = g.layout;
    const p = g.player;
    const w = g.world;
    if (!L || !p || !w) return false;
    const r = L.rooms.find((x: any) => x.id === id);
    if (!r) return false;
    const isArchive = id === L.archiveRoomId;
    // Aim at the centroid of the room's real floor cells: carved alcoves can put the rectangle centre
    // inside a wall or a notch, which would frame a bare wall two metres from the lens.
    let tx = r.wx;
    let tz = r.wz;
    if (isArchive) {
      tx = L.archive.core.x;
      tz = L.archive.core.z;
    } else {
      let n = 0;
      let ax = 0;
      let az = 0;
      for (let z = r.z; z < r.z + r.h; z++) {
        for (let x = r.x; x < r.x + r.w; x++) {
          if (tileAt(w.grid, x, z) !== Tile.Room) continue;
          const c = cellCenter(x, z);
          ax += c.x;
          az += c.z;
          n++;
        }
      }
      if (n > 0) {
        tx = ax / n;
        tz = az / n;
      }
    }
    const doorCells = r.doors.map((d: any) => cellCenter(d.x, d.z));
    // A valid vantage cell is clear of every prop collider (the player must not be pushed out by physics)
    // and has an unobstructed near sightline toward the room centre (no tank or pillar in the lens).
    const standClear = (x: number, z: number): boolean =>
      !w.colliders.some((c: any) => c.maxY > 0.25 && x > c.minX - 0.42 && x < c.maxX + 0.42 && z > c.minZ - 0.42 && z < c.maxZ + 0.42);
    const ray = new THREE.Raycaster();
    const originV = new THREE.Vector3();
    const dirV = new THREE.Vector3();
    const clearSight = (x: number, z: number): boolean => {
      const dx = tx - x;
      const dz = tz - z;
      const len = Math.hypot(dx, dz) || 1;
      const ux = dx / len;
      const uz = dz / len;
      // Mesh raycast (walls, tanks, shelves): carved alcoves create interior walls that no collider describes.
      originV.set(x, 1.58, z);
      dirV.set(ux, 0, uz);
      ray.set(originV, dirV);
      ray.near = 0;
      ray.far = Math.max(0.5, len * 0.92 - 0.4);
      if (ray.intersectObject(w.group, true).length > 0) return false;
      // Low forward ray: catches rubble, crates and tanks below eye height that fill the torch foreground.
      const ahead = Math.min(3.0, len * 0.55);
      originV.set(x, 1.5, z);
      dirV.set(ux * ahead, -1.1, uz * ahead).normalize();
      ray.set(originV, dirV);
      ray.far = Math.hypot(ahead, 1.1);
      return ray.intersectObject(w.group, true).length === 0;
    };
    // Corner bias + distance from doorways: a diagonal view shows both walls, floor, ceiling and feature,
    // never a flat wall two metres from the lens.
    // Rank every floor cell: tier 0 = one tile clear of the walls + clean sightline, then worse tiers.
    // A higher attempt index picks the next best vantage (QA uses it when a frame comes back black).
    const cands: Array<{ x: number; z: number; tier: number; score: number }> = [];
    for (let z = r.z; z < r.z + r.h; z++) {
      for (let x = r.x; x < r.x + r.w; x++) {
        if (tileAt(w.grid, x, z) !== Tile.Room) continue;
        const c = cellCenter(x, z);
        // One tile of wall clearance: tall wall-hugging props have no colliders.
        const edgeDist = Math.min(x - r.x, r.x + r.w - 1 - x, z - r.z, r.z + r.h - 1 - z);
        const clear = standClear(c.x, c.z);
        const sight = clear && clearSight(c.x, c.z);
        const tier = edgeDist >= 1 && sight ? 0 : sight ? 1 : edgeDist >= 1 && clear ? 2 : clear ? 3 : 4;
        const edge = edgeDist === 1 ? 1.8 : edgeDist === 0 ? 1.2 : 0;
        let minDoor = 50;
        for (const dc of doorCells) minDoor = Math.min(minDoor, Math.hypot(c.x - dc.x, c.z - dc.z));
        // Far cells win: a long diagonal sightline keeps the torch from blasting a near wall white.
        const score = Math.min(minDoor, 10) + edge + Math.min(11, Math.hypot(c.x - tx, c.z - tz) * 0.8);
        cands.push({ x: c.x, z: c.z, tier, score });
      }
    }
    cands.sort((a, b) => a.tier - b.tier || b.score - a.score);
    if (cands.length === 0) return false;
    const pick = cands[Math.min(cands.length - 1, Math.max(0, Math.floor(attempt)))];
    const sx = pick.x;
    const sz = pick.z;
    p.teleport(sx, sz);
    const eye = 1.68;
    const dist = Math.max(1, Math.hypot(tx - sx, tz - sz));
    // Aim at the height where the room's identity lives: catwalk steel, pillar capitals, hatch or flood water.
    let aimY = 1.55;
    if (isArchive) aimY = 2.0;
    else if (r.feature === 'catwalk') aimY = Math.min(r.ceiling - 1.1, 2.3);
    else if (r.feature === 'stairwell') aimY = 2.15;
    else if (r.feature === 'pillars') aimY = 2.25;
    else if (r.feature === 'suspended') aimY = Math.min(r.ceiling - 1.0, 2.45);
    else if (r.feature === 'flooded') aimY = 1.35;
    else if (r.feature === 'collapsed') aimY = 1.7;
    else if (r.feature === 'deadend') aimY = 1.85;
    p.yaw = Math.atan2(-(tx - sx), -(tz - sz)) + yawOffset;
    p.pitch = clamp(Math.atan2(aimY - eye, dist) + pitch, -0.5, 0.5);
    p.applyCamera(0, g.simNow);
    return true;
  }

export function debugTeleportTo(g: any, kind: string, index = 0, _face = true): boolean {
    const p = g.player;
    const L = g.layout;
    if (!p || !L) return false;
    const idx = Math.max(0, Math.min(index, 99));
    let ok = true;
    switch (kind) {
      case 'spawn': {
        p.teleport(L.spawn.x, L.spawn.z, L.spawn.yaw);
        p.pitch = 0;
        p.applyCamera(0, g.simNow);
        break;
      }
      case 'breaker': {
        const [x, z] = breakerInteractPos(L.breaker);
        ok = debugStandAndFace(g, x, z, 1.45, L.breaker.rot + Math.PI);
        g.discovered.add('breaker');
        break;
      }
      case 'beacon': {
        const b = L.beacons[Math.min(index, L.beacons.length - 1)];
        const [x, z] = beaconInteractPos(b);
        ok = debugStandAndFace(g, x, z, 1.35, b.rot + Math.PI);
        g.discovered.add(`beacon:${b.index}`);
        break;
      }
      case 'lift': {
        const [x, z] = liftInteractPos(L.lift);
        ok = debugStandAndFace(g, x, z, 1.45, L.lift.rot + Math.PI);
        break;
      }
      case 'echo': {
        const e = L.echoes[Math.min(index, L.echoes.length - 1)];
        const [x, y, z] = echoInteractPos(e);
        ok = debugStandAndFace(g, x, z, y, e.rot + Math.PI);
        g.discovered.add(`echo:${e.id}`);
        break;
      }
      case 'note': {
        const n = L.notes[Math.min(index, L.notes.length - 1)];
        const [x, y, z] = noteInteractPos(n);
        ok = debugStandAndFace(g, x, z, y, n.rot + Math.PI);
        break;
      }
      case 'cache': {
        const c = L.caches[Math.min(index, L.caches.length - 1)];
        const [x, z] = cacheInteractPos(c);
        ok = debugStandAndFace(g, x, z, 0.8, c.rot + Math.PI);
        break;
      }
      case 'locker': {
        const l = L.lockers[Math.min(index, L.lockers.length - 1)];
        const [x, z] = lockerDoorPos(l);
        ok = debugStandAndFace(g, x, z, 1.3, l.rot + Math.PI);
        break;
      }
      case 'core': {
        const s = L.archive.core;
        const [x, y, z] = coreInteractPos(s);
        ok = debugStandAndFace(g, x, z, y, s.rot + Math.PI);
        g.discovered.add('core');
        break;
      }
      case 'archive': {
        const d = L.archive.doors[0];
        const cc = cellCenter(d.nx, d.nz);
        p.teleport(cc.x, cc.z);
        debugLookAt(g, d.keypadX, 1.35, d.keypadZ);
        g.discovered.add('archive');
        break;
      }
      case 'room': {
        const rooms = L.rooms.slice().sort((a: any, b: any) => b.w * b.h - a.w * a.h);
        const r = rooms[Math.min(index, rooms.length - 1)];
        const ccx = r.wx - Math.cos(0.6) * Math.min(r.w, r.h) * TILE * 0.24;
        const ccz = r.wz - Math.sin(0.6) * Math.min(r.w, r.h) * TILE * 0.24;
        if (p.canStand(g.world!, ccx, ccz)) p.teleport(ccx, ccz);
        else p.teleport(r.wx, r.wz);
        debugLookAt(g, r.wx, 1.45, r.wz);
        g.world?.forceLampFlicker(r.id, g.simNow, 0.1);
        break;
      }
      case 'still': {
        const still = g.still;
        if (!still || !still.active) return false;
        ok = debugStandAndFace(g, still.x, still.z, 1.7);
        debugLookAt(g, still.x, 1.75, still.z);
        break;
      }
      default:
        return false;
    }
    if (p) p.applyCamera(0, g.simNow);
    return ok;
  }

export function debugPlaceStillAhead(g: any, dist = 4.6, state: 'stalk' | 'chase' | 'stunned' = 'stalk', level = 2): { x: number; z: number } | null {
    const p = g.player;
    const world = g.world;
    const still = g.still;
    if (!p || !world || !still) return null;
    const fwd = p.forward;
    const base = Math.atan2(fwd.x, fwd.z);
    const pc = { x: Math.floor(p.x / TILE), z: Math.floor(p.z / TILE) };
    for (const off of [0, 0.18, -0.18, 0.36, -0.36, 0.55, -0.55]) {
      for (const d of [dist, dist + 0.8, dist - 0.8]) {
        if (d < 1.8) continue;
        const a = base + off;
        const x = p.x + Math.sin(a) * d;
        const z = p.z + Math.cos(a) * d;
        const cx = Math.floor(x / TILE);
        const cz = Math.floor(z / TILE);
        if (!tileWalkable(cx, cz, world.grid)) continue;
        if (g.pointBlocked(x, z, 0.35)) continue;
        if (!hasLineOfSight(world.grid, pc.x, pc.z, cx, cz)) continue;
        still.forcePlace(x, z, Math.atan2(p.x - x, p.z - z), state, Math.max(1, level));
        return { x, z };
      }
    }
    return null;
  }

export function debugCollectEchoSilent(g: any, spec: EchoSpec): void {
    if (g.collectedEchoes.has(spec.id)) return;
    g.collectedEchoes.add(spec.id);
    g.world?.collectEcho(spec.id);
    addArchiveEntry(g.save, { id: `echo:${spec.theme}`, kind: 'echo', title: spec.title, body: spec.log, source: THEME_LABEL[spec.theme] });
    g.discovered.add(`echo:${spec.id}`);
    writeSave(g.save);
  }

export function debugCollectNoteSilent(g: any, spec: NoteSpec): void {
    if (g.collectedNotes.has(spec.id)) return;
    g.collectedNotes.add(spec.id);
    if (spec.type === 'archive_code') {
      g.codeFound = true;
      g.discovered.add('archive');
    }
    addArchiveEntry(g.save, { id: `note:${spec.type}`, kind: 'note', title: spec.title, body: spec.body, source: spec.kicker });
  }


export function installQaHooks(g: any): void {
    const api: Record<string, unknown> = {
      get ready() {
        return g.phase === 'title' || g.phase === 'playing';
      },
      get state() {
        return g.phase;
      },
      get modal() {
        return g.ui.modalKind;
      },
      get seed() {
        return g.layout?.seed ?? g.titleSeed;
      },
      get layout() {
        return g.layoutSummary;
      },
      snapshot: () => g.snapshot(),
      start: (seed?: string, mode?: Difficulty) => g.startRun(seed ?? g.seed, mode ?? g.mode),
      title: (seed?: string) => g.returnToTitle(seed ?? g.seed),
      pulse: () => g.pulse(),
      interactDown: () => {
        g.eKeyDown = true;
        g.interactEdge = true;
      },
      interactUp: () => {
        g.eKeyDown = false;
        g.releaseInteractIfIdle();
      },
      teleport: (x: number, z: number, yaw?: number) => {
        g.player?.teleport(x, z, yaw);
        g.player?.applyCamera(0, g.simNow);
      },
      teleportTo: (kind: string, index = 0) => debugTeleportTo(g, kind, index),
      lookAt: (x: number, y: number, z: number) => debugLookAt(g, x, y, z),
      setLook: (yaw: number, pitch = 0) => {
        if (!g.player) return;
        g.player.yaw = yaw;
        g.player.pitch = clamp(pitch, -1.3, 1.3);
        g.player.applyCamera(0, g.simNow);
      },
      setTorch: (on: boolean) => {
        if (g.torchOn !== on) g.toggleTorch();
      },
      openPause: () => g.openPause(),
      openMap: () => g.toggleMap(),
      openSettings: () => {
        g.settingsFrom = g.phase === 'playing' ? 'pause' : 'title';
        g.ui.openSettings(g.settings);
      },
      openArchive: () => g.openArchiveFromTitle(),
      openHelp: () => g.ui.openHelp(),
      closeModal: () => g.onModalClose(),
      keypadKey: (k: string) => g.ui.keypadPress(k),
      modalAction: (action: string) => g.onModalAction(action),
      pressHudButton: (touchAction: string) => g.onTouchAction(touchAction),
      setTimeScale: (n: number) => {
        g.timeScale = clamp(n, 0.1, 3);
      },
      setTouchMode: (on: boolean) => {
        g.ui.setTouchVisible(on);
      },
      triggerScare: (name: string) => {
        switch (name) {
          case 'flicker':
            g.world?.forceLampFlicker(-1, g.simNow, 1.6);
            audio.flicker();
            return true;
          case 'ghost':
            return g.triggerGhostScare('ahead', 'stand');
          case 'gaze':
            return g.triggerGhostScare('ahead', 'gaze');
          case 'rush':
            return g.triggerGhostScare('ahead', 'rush');
          case 'whisper':
            audio.whisper(0.2, 0.12);
            return true;
          case 'jumpscare':
            g.startJumpscare();
            g.ui.flashHit();
            audio.scream(0);
            return true;
          case 'glitch':
            g.forcedGlitch = 1;
            return true;
          case 'blackout':
            return g.runScareKind('blackout');
          case 'glimpse':
            g.glimpseCooldownUntil = 0;
            return g.runScareKind('glimpse');
          case 'steps':
            return g.runScareKind('stepsBehind');
          case 'musicbox':
            audio.musicBox(0.1, 0.09);
            return true;
          case 'knock':
            audio.knock(0.1, 0.16, 0);
            audio.knock(-0.1, 0.14, 0.42);
            audio.knock(0.05, 0.17, 0.86);
            return true;
          case 'steam':
            audio.steam(0.1, 0.12);
            return true;
          case 'rustle':
            audio.rustle(0.1, 0.12);
            return true;
          case 'intercom':
            audio.intercomCrackle(0.1, 0.1);
            return true;
          case 'theme': {
            const r = g.world?.roomAt(g.player?.x ?? 0, g.player?.z ?? 0);
            if (!r) return false;
            g.runThemeEvent(r);
            return true;
          }
          case 'attack':
            g.onStillAttack(45);
            return true;
          default:
            return false;
        }
      },
      debug: {
        giveBattery: (v = 100) => {
          g.battery = clamp(v, 0, 100);
        },
        setComposure: (v: number) => {
          g.composure = clamp(v, 0, 100);
        },
        completeBreaker: () => {
          g.resetBreaker();
        },
        completeBeacon: (i: number) => {
          g.alignBeacon(i);
        },
        unlockArchive: () => {
          g.unlockArchiveNow();
        },
        takeCore: () => {
          g.takeCore();
        },
        collectEchoes: (n = 99) => {
          const L = g.layout;
          if (!L) return 0;
          let added = 0;
          for (const e of L.echoes) {
            if (added >= n) break;
            if (!g.collectedEchoes.has(e.id)) {
              debugCollectEchoSilent(g, e);
              added++;
            }
          }
          return added;
        },
        collectNotes: (n = 99) => {
          const L = g.layout;
          if (!L) return 0;
          let added = 0;
          for (const nt of L.notes) {
            if (added >= n) break;
            if (!g.collectedNotes.has(nt.id)) {
              debugCollectNoteSilent(g, nt);
              added++;
            }
          }
          writeSave(g.save);
          return added;
        },
        collectCaches: (n = 99) => {
          const L = g.layout;
          if (!L) return 0;
          let added = 0;
          for (const c of L.caches) {
            if (added >= n) break;
            if (!g.collectedCaches.has(c.id)) {
              g.collectedCaches.add(c.id);
              added++;
            }
          }
          return added;
        },
        enterLocker: (i = 0) => {
          const L = g.layout;
          if (L?.lockers[i]) g.enterLocker(L.lockers[i]);
        },
        leaveLocker: () => g.leaveLocker(),
        placeStillAhead: (dist = 4.6, state: 'stalk' | 'chase' | 'stunned' = 'stalk', level = 2) => debugPlaceStillAhead(g, dist, state, level),
        setStillActive: (on: boolean, level = 2) => {
          if (!g.still || !g.world || !g.player) return false;
          if (on) g.still.escalate(level, g.world, g.player, false);
          else g.still.deactivate(g.world.scene);
          return true;
        },
        stunStill: () => {
          if (g.still && g.world && g.player) {
            g.still.forcePlace(g.still.x, g.still.z, g.still.facing, 'stunned', Math.max(1, g.still.stalkLevel));
          }
        },
        setStillObserved: (on: boolean) => {
          g.still?.forceObserved(on);
        },
        setStillRim: (v: number | null) => {
          g.still?.setCloudOverride(v);
        },
        surveyAll: () => {
          const L = g.layout;
          if (!L) return 0;
          for (const r of L.rooms) g.markRoomSurveyed(r, true);
          return g.world?.surveyedCount() ?? 0;
        },
        surveyRoom: (id: number) => {
          const r = g.layout?.rooms.find((x: any) => x.id === id);
          if (r) g.markRoomSurveyed(r);
        },
        roomSurvey: (id: number) => {
          const room = g.layout?.rooms.find((r: any) => r.id === id);
          const st = g.world?.roomSurveyStats(id) ?? { areaM2: 0, tiles: 0, surveyed: false };
          return {
            id,
            name: room?.name ?? null,
            areaM2: st.areaM2,
            tiles: st.tiles,
            surveyed: st.surveyed,
            mapped: g.world?.isRoomSurveyed(id) ?? false,
            label: room ? g.mapRoomLabel(room) : null,
          };
        },
        roomIdentities: () =>
          (g.layout?.rooms ?? []).map((r: any) => ({
            id: r.id,
            name: r.name,
            theme: r.theme,
            shape: r.shape,
            feature: r.feature,
            ceiling: r.ceiling,
            fogDensity: r.fogDensity,
            fogColor: '#'.concat(r.fogColor.toString(16).padStart(6, '0')),
            grade: r.grade,
            layoutSeed: r.layoutSeed,
            signature: r.signature,
            carved: r.carved,
            eventLine: r.eventLine,
            eventCaption: r.eventCaption,
            plan: planRoomProps(r),
            builtFeature: r.builtFeature,
            featureFallbackFrom: r.featureFallbackFrom,
            placedKits: r.placedKits,
            builtSignature: r.builtSignature,
          })),
        dread: () => ({
          phase: g.dreadPhase,
          cycles: g.dreadCycles,
          lastKind: g.lastScareKind,
          buildStart: g.dreadBuildStart,
          buildUntil: g.dreadBuildUntil,
          phaseUntil: g.dreadPhaseUntil,
          phaseRemaining: Math.max(0, g.dreadPhaseUntil - g.simNow),
          nextScareIn: g.dreadPhase === 'quiet' ? Math.max(0, g.nextScareAt - g.simNow) : 0,
          silence: g.dreadPhase === 'silence',
          audioSilence: g.dreadSilenceActive(),
        }),
        dreadNow: () => {
          // Collapse the quiet stretch so QA can watch one complete build -> silence -> hit -> release cycle.
          if (g.dreadPhase === 'quiet') g.nextScareAt = g.simNow;
          return g.dreadPhase;
        },
        audio: () => audio.meter(),
        audioInit: () => g.initAudio().then(() => audio.meter()),
        titleGhost: () => {
          if (g.attract) g.attract.ghostTimer = 0;
        },
        viewRoom: (id: number, yawOffset = 0, pitch = -0.02, attempt = 0) => debugViewRoom(g, id, yawOffset, pitch, attempt),

        setQuality: (q: Quality) => {
          g.applySettings({ ...g.settings, quality: q });
          return {
            quality: g.settings.quality,
            effects: g.postfx?.effects() ?? null,
            shadowLights: g.world?.activeShadowCount ?? 0,
            lights: g.world?.activeLightCount ?? 0,
            triangles: g.world?.buildStats.triangles ?? 0,
          };
        },
        forceGlimpse: (life = 2.8) => {
          if (!g.still || !g.world || !g.player) return false;
          return g.still.forceGlimpse(g.world, g.player, life);
        },
        themeEvent: (theme?: string) => {
          const L = g.layout;
          if (!L) return false;
          const r = theme ? L.rooms.find((x: any) => x.theme === theme) : g.world?.roomAt(g.player?.x ?? 0, g.player?.z ?? 0);
          if (!r) return false;
          g.runThemeEvent(r);
          return true;
        },
        nextScare: () => {
          g.nextAmbientScare();
          return g.lastScareKind;
        },
        mapLabels: () => (g.layout?.rooms ?? []).map((r: any) => ({ id: r.id, label: g.mapRoomLabel(r) })),
        clearGhosts: () => {
          g.atmosphere?.clearGhosts();
        },
        clearPulse: () => {
          const p = g.world?.pulse.pulse;
          if (p) {
            p.active = false;
            p.radius = 0;
            p.age = 0;
            p.lastFiredAt = -100;
          }
          g.world?.resetPulseFlash();
          g.pulseCooldown = 0;
        },
        stillFlat: (on: boolean) => {
          g.still?.setFlatPreview(on);
        },
        torchPower: (v: number) => {
          g.torchDebugScale = clamp(v, 0, 2);
        },
        freezeSim: (on: boolean) => {
          g.simFrozen = on;
        },
        clearDread: () => {
          g.fear = 0.06;
          g.glitch = 0;
          g.forcedGlitch = 0;
          g.screenFlash = 0;
          // Push the cleared values into the grade uniforms now; the next simulate frame may be frozen.
          g.updateGrade(0, 0);
        },
        holdScare: (progress: number | null) => {
          if (progress === null) {
            g.stopJumpscare();
            return;
          }
          if (!g.scareRig) return;
          g.scareHold = clamp(progress, 0, 1);
          g.scareActive = true;
          g.scareEnergy = 1;
          g.scareClock = g.scareHold * SCARE_DURATION;
          g.scareRig.root.visible = true;
          g.ui.pinJumpscare(true);
        },
        extract: () => {
          if (!g.lockdown) {
            g.breakerOn = true;
            g.still?.wake(g.world!, g.player!);
            g.beaconsOn = [true, true, true];
            g.lockdown = true;
            g.still?.escalate(3, g.world!, g.player!, true);
          }
          g.startExtraction();
        },
        finish: (extracted = true) => {
          if (extracted) {
            const echoes = g.collectedEchoes.size;
            const ending: EndingKey = echoes >= 5 && g.hasCore ? 'lastReturn' : echoes >= 3 ? 'witnessed' : 'unaccounted';
            g.finishRun(true, ending);
          } else {
            g.finishRun(false);
          }
        },
      },
      bench: (seconds = 4) => g.runBench(seconds),
      frameStats: () => g.snapshot().perf,
      get frame() {
        return g.snapshot();
      },
    };
    (window as unknown as { __LR?: Record<string, unknown> }).__LR = api;
  }
