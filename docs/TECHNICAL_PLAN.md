# LAST RETURN — Technical Plan

## Stack

- **TypeScript + Vite** static build, relative base `./`, output copied to `gh-pages` at `/last-return/`.
- **Three.js** (WebGL 2) for the 3D world, with EffectComposer passes.
- No runtime network calls. Fonts bundled with `@fontsource` packages. All textures, meshes, point clouds and audio are generated in the browser from the seed.
- Tests with **Vitest** for pure generation and rules logic; Playwright-driven real-input checks for the built page.

## Source layout (working branch)

```
docs/                      planning and verification records
game/                      Vite project
  src/game/rng.ts          seeded hash + PRNG
  src/game/generator.ts    pure BSP facility generator (Node-testable)
  src/game/lore.ts         names, notes, echoes, comms, scare copy
  src/game/textures.ts     procedural albedo/bump/roughness canvases
  src/game/geometry.ts     buffered geometry buckets + helpers
  src/game/props.ts        theme prop kits, colliders, interactables
  src/game/world.ts        scene assembly, lights, wet reflector, sampling
  src/game/lidar.ts        pulse state + 3D point cloud + depth-ring pass
  src/game/stillModel.ts   shared procedural Still rig (anatomy, skin material, rim shader, cloud points)
  src/game/entity.ts       The Still AI, observation, navigation and animation (uses stillModel.ts)
  src/game/player.ts       input, pointer lock, movement, collision, touch
  src/game/audio.ts        WebAudio synth graph
  src/game/effects.ts      dust, additive beam shader (torch + beacons), apparitions, particles
  src/game/postfx.ts       composer, AO, bloom, film grade, quality
  src/game/ui.ts           HUD, title, pause, map, notes, keypad, summary
  src/game/game.ts         orchestrator and rules
  src/game/save.ts         localStorage archive/settings
  src/main.ts              boot
  src/styles.css           authored UI
  tests/generator.test.ts  generation invariants
evidence/                  screenshots, bench JSON, test records
```

## World generation

- Grid 25 × 25. BSP splits until leaves are 5–8 tiles or depth 4, then a room is inset inside each leaf. Corridors carve L paths between sibling rooms. 2–3 extra links create loops.
- Tile kinds: `VOID`, `WALL`, `ROOM`, `CORRIDOR`, `DOOR`, `ARCHIVE_DOOR`.
- Doorway tiles are derived wherever room and corridor cells touch. Archive room selection requires a single doorway tile where possible; all its doorways become `ARCHIVE_DOOR`.
- Objectives: extraction = start room; breaker = room with greatest BFS distance from start; beacons = three well-separated rooms by graph distance; archive = non-objective leaf room; echoes/notes/caches fill remaining rooms.
- Every seed is validated before returning (all required rooms reachable, archive unlockable, no key object on a wall). Tests cover 600 seeds.

## Rendering pipeline

```
scene (HDR linear)
  → RenderPass (HalfFloat target + depth texture)
  → LiDARWavePass (depth ring + screen-space return dither, linear HDR)
  → SSAOPass (high/ultra)
  → UnrealBloomPass (threshold ~0.82, low strength)
  → FinalGradePass (ACES, sRGB, grade, grain, vignette, chromatic aberration, glitch, dither, jumpscare `uScare` warp)
  → canvas
```

Wet floor: custom planar reflector plane (modified Three Reflector shader) mixing procedural concrete albedo, puddle mask, rough blur taps, Fresnel and HDR scene reflection. Ultra/High enable it at 0.5× resolution; Medium/Low use a material-only wet floor.

Point cloud: static world geometry is area-sampled into 11,000–48,000 points depending on the quality tier (`POINT_BUDGET`: low 11k, medium 20k, high 34k, ultra 48k) with normals and material-tinted colours. Each point has an attribute `seen` updated when the expanding pulse reaches it. The shader draws:
- a white-hot wavefront band at `uRadius`,
- mapped samples behind it with twinkle,
- a slow decay of `seen`, so scanned rooms partly persist as points.

Final scanner pass: `POINT_BUDGET` is low 24k, medium 40k, high 62k, ultra 88k. The pulse lasts 1.08 s and reaches 42 m. `aSeen` is gained fast inside the pulse (3.4/s), built slowly in a forward fan (dot > 0.9, under 11 m, 0.55/s) and decays at 0.0045/s, so measured rooms persist. A per-cloud `uGain = clamp(sqrt(24000 / points), 0.42, 1.15)` scales point brightness and size down at higher tiers to prevent white-outs. `LidarSystem.countInRect()` and `primeRect()` back the room survey: `Game.updateRooms()` marks a room measured when a pulse is fired inside it or the player stays 4.2 s, primes its points, adds `room:<id>` to discoveries, shows a scanner line with the return count, updates the HUD suffix and the map labels, and adds `surveyed` to the snapshot.

Lights: 1 flashlight spot (1024 px shadow map, shadow caster), 5 pooled point light slots assigned to the nearest practical lamps, and 1 hemisphere light. Practicals flicker with seeded noise. Lockdown shifts lamp colour and beacon emissive. A subtle additive torch cone is parented to the camera, and each aligned beacon turns on a cyan additive cone (`makeBeamMaterial` in `effects.ts`). Low hemisphere fill, wet-floor reflections and the ACES grade are unchanged in structure.

The Still (`stillModel.ts`): `createStillRig(seed, { density, jumpscare })` builds one continuous implicit body: a signed distance field of smooth-blended ellipsoids and tapered capsules sculpts head, neck, torso, pelvis, arms, hands, legs and feet, with smooth subtraction for eye sockets, cheek hollows, mouth cavity and nostrils. `buildBody()` meshes it with surface nets at 0.015 m voxels (cached once per session and shared by both rigs), computes SDF-gradient normals, SDF ambient occlusion into vertex colours, box-projected UVs and skin weights. A 14-bone skeleton (torso, neck, head, jaw, arms, elbows, hands, legs, knees, under an unanimated root bone) drives a `SkinnedMesh`; the lower face blends from head to jaw by a head-local falloff, so opening the jaw stretches the cheeks. Fingers, recessed wet eyes (sclera, emissive iris, pupil), teeth, gums, tongue and mouth interior are small meshes parented to the owning bone. Surface cloud points are sampled from the body and parented to their dominant bone. The body uses one `MeshPhysicalMaterial` with generated albedo, bump (0.115) and wet-patch roughness maps; `onBeforeCompile` adds low-amplitude vertex noise along the normal and a fresnel cyan emissive rim driven by `uStillShimmer` / `uStillRim`. The world entity scales the rig to 0.92 and drives jaw, head tilt, walk cycle, rim and cloud from the existing AI state. The jumpscare rig is created per run, hidden until needed, and driven in camera space: root position/quaternion follow the camera, two-bone IK poses both arms toward wrist targets near the lens (torso-space targets subtract the torso bone position), jaw and head animate with asymmetric head-scale swelling, two local point lights ride the rig, the torch is dimmed to 3.5%, the camera FOV is punched +4.5 degrees and the post grade receives `uScare` (radial breathing warp, row slips, red/cyan ghost, interlace darkening, extra chromatic aberration). `stopJumpscare()` is the only owner of the overlay close (no fallback timer in `ui.ts`); reduced motion or reduced flashes lowers the `uScare` strength to 25% and disables the CSS shake.

Final Still / jumpscare pass: the head SDF now has a low cranium with a right-side crown ridge, a heavy overhanging brow, deep eye sockets (smooth-cut, k 0.005), a nasal cavity, sunken cheeks, a wide mouth cavity and a hanging jaw; body parts gained subtraction lists (`subs`, `subCaps`) for belly, joint and neck creases, plus a scoliotic spine chain, five rib pairs, clavicles, hip bones, separate radius/ulna ridges and thicker forearm bones. The skin base is lighter (`0x8a9086`, emissive `0x08100e` at 0.3), the roughness map is drier, bump is 0.5 and specular is 0.22. Follow-up fix: eyes sit recessed at z 0.058 / 0.055 with radii 0.0164 / 0.0138; the sclera is dark matte (`0x0d1110`, roughness 0.86) and the iris low-gloss (`0x2a3530`, roughness 0.6) with low emissive values (0.07–0.26 world, 0.05–0.09 jumpscare). Teeth `0x7a7259` roughness 0.62, gums `0x3a1e1e` roughness 0.78, tongue `0x341b1c` roughness 0.8. The world rig scales to 0.94; the base pose is hunched and knock-kneed with forward-hanging arms, a slack jaw, head tilt, breath and hard head twitches; the surface cloud is 2,000 points at size 0.02 with `setCloud(0.12 + level * 0.5)`. The rig exports `STILL_METRICS` (arm lengths, hand drop) and `solveArmIK` uses them. The jumpscare key light is warm `0xffe0bf` at 2.0 and sits at `(0.55, 3.32, 1.2)` in rig space, rim `0x69d9ff` at 1.5, cloud 0.12 + 0.1 e, body emissive 0.03 + 0.05 e and eye emissive 0.05 + 0.04 e; the right claw target starts wider so it clears the cheek mid-lunge.

Scare director (`game.ts`): `nextAmbientScare()` pops from a shuffle-bag of nine kinds (`blackout`, `lightKill`, `ghostAhead`, `ghostGaze`, `rush`, `whisperSweep`, `glimpse`, `hudGhost`, `stepsBehind`); a kind that returns false goes back into the bag, `refillScareBag()` keeps the last-fired kind off the end of the bag (the first to be popped), and the `lightKill` fallback updates `lastScareKind`. `updateRooms()` schedules one 72% theme event per non-start room on first visit (`runThemeEvent`, copy in `ROOM_EVENTS`), and `markRoomSurveyed()` has a 22% scan-reveal chance. `StillEntity.forceGlimpse()` places the Still in a visible 6.5–10.5 m cell, freezes it while `dot > 0.86` with line of sight, counts the timer down only when unobserved, and ends on timeout, 3.4 s of observation, distance under 2.4 m or a pulse; `repel()` ignores the Still during a glimpse. `World.blackout(now, duration)` holds lamps dark for the window (reduced-flashes mode dims to 35% instead of 0).

Fonts and colours follow `docs/ART_BIBLE.md`. One tone map only (FinalGradePass, renderer tone mapping off).

## Geometry budget

- Static buckets merged per material: concrete, plaster, floor, metal, rust, wood, fabric, plastic, glass, emissive, foliage, paper, puddle. Target < 120 draw calls.
- Wall geometry generated per exposed room/corridor edge with panel seams, skirting, pipes and frames. Corridors get lower ceiling, beams and cable trays.
- Prop kits are parameterised per theme and add simple AABB colliders. Repeated small props are merged in the same buckets.
- Texture work: 512² canvas textures generated once and cached.

## Collision and navigation

- Player: circle radius 0.34 m against solid grid cells expanded by radius; then AABB resolve against prop colliders. Step along X/Z separately to slide. Eye height 1.68 m, crouch 1.05 m.
- Ray interactions: nearest interactable within reach and view cone with grid line-of-sight.
- Entity: BFS on walkable cells from the Still to a target cell every 0.45 s; moves toward next cell centre. Re-path on cell change. Locked archive door is a wall until unlocked.
- Line-of-sight: 2D DDA on the tile grid. Observation: angle test + LOS + scan window.

## Audio graph

`master → compressor → destination` with buses `ambience`, `sfx`, `fear`, `ui`; shared synthesized convolution reverb send. Oscillator/noise sources are created per event and stopped. Entities: wind (looped brown noise + LFO filter), room drone (two detuned oscillators), heartbeat scheduler, entity footsteps (panned, distance-attenuated), pulse chirp + ping echoes, UI ticks, whispers (band-passed noise bursts with formant sweep), bangs, doors, jump-scare stinger. Final pass added `knock`, `musicBox` (detuned minor phrase), `steam`, `rustle`, `intercomCrackle`, `stepsBehind`, `scanLock` and `glimpseOut`. No audio starts before the first user gesture; the title screen arms the context on click/key.

## Game state

`BOOT → TITLE → PLAYING ↔ PAUSED/MAP/NOTE/KEYPAD/ECHO → SUMMARY`. Simulation uses `dt` clamped to 0.05 s. Pointer lock loss opens pause. Touch controls appear on coarse pointers.

- Battery: 100 start, pulse −8, torch −0.22/s, solar trickle +0.5/s with torch off, caches +35, beacon +35. Pulse requires ≥ 8.
- Composure: 100 start. Proximity drain scales with Still distance and awareness. Regens +1.6/s after 8 s safe. Attack −45. Beacon +40. 0 = fail.
- Persistence: `last-return.save.v1` stores settings, best rank/time, archive of echoes/notes discovered. All access wrapped in try/catch.

## Quality tiers

| Tier | DPR cap | Reflector | Soft SSAO | Bloom strength | Wave strength | Point budget |
| --- | --- | --- | --- | --- | --- | --- |
| Ultra | 1.75 | half-res | yes | 0.58 | 1.0 | 88,000 |
| High | 1.35 | half-res | yes | 0.52 | 1.0 | 62,000 |
| Medium | 1.0 | off | no | 0.45 | 0.9 | 40,000 |
| Low | 0.8 | off | no | 0.32 | 0.7 | 24,000 |

Default tier is `high` when `navigator.hardwareConcurrency >= 8` on a fine pointer, otherwise `medium`; the user can override in Settings. There is no MSAA; antialiasing relies on resolution, bloom, film grain and dither.

Switching tier during a run calls `World.setQuality(tier, pointBudget)`, which resamples the LiDAR cloud from the merged bucket geometries (deterministic per bucket seed) and swaps it into the scene, and `applySettings()` recreates `Atmosphere` at the new dust/ghost density. Hidden state (witnessed points) resets on the new cloud.

Adaptive scale: with `?adaptive=0` absent, the game tracks a rolling FPS average. If the average of the last four windows (0.6 s each) is under 32 FPS, render scale drops by 0.12 (floor 0.68); above 57 FPS it rises by 0.06 toward 1.0. A toast is shown when it changes.

## Debug and test hooks

`window.__LR` exposes `ready`, `state`, `modal`, `seed`, `layout`, `snapshot()` (includes `jumpscare: { active, progress }`), `start(seed, mode)`, `title(seed)`, `pulse()`, `interactDown/Up`, `teleport(x, z, yaw)`, `teleportTo(kind, index)`, `lookAt(x, y, z)`, `setLook(yaw, pitch)`, `setTorch(on)`, `openPause()`, `openMap()`, `openSettings()`, `openArchive()`, `openHelp()`, `closeModal()`, `keypadKey(k)`, `modalAction(action)`, `pressHudButton(action)`, `setTimeScale(n)`, `setTouchMode(on)`, `triggerScare(name)`, `bench(seconds)`, `frameStats()`, `frame`, and `debug.*` helpers (`completeBreaker`, `completeBeacon(i)`, `unlockArchive`, `takeCore`, `collectEchoes`, `collectNotes`, `collectCaches`, `placeStillAhead`, `setStillActive`, `extract`, `finish`, `enterLocker`, `leaveLocker`, `freezeSim(on)` (pauses simulation while rendering continues), `holdScare(progress|null)` (pins the in-engine jumpscare at a given progress for evidence capture), `clearDread()` (zeroes fear, glitch, forced glitch and screen flash, then writes the grade uniforms immediately for clean evidence frames), and others). Additional hooks added in the final pass: `debug.surveyAll()`, `surveyRoom(id)`, `forceGlimpse(life)`, `themeEvent(theme)`, `nextScare()`, `mapLabels()`, `clearGhosts()`, `clearPulse()`, `setStillCloud(v|null)`, `stillFlat(on)` and `torchPower(scale)`; `triggerScare` accepts `blackout`, `glimpse`, `steps`, `musicbox`, `knock`, `steam`, `rustle`, `intercom` and `theme`. URL parameters: `?seed=CODE&mode=guided|field|deep&quality=low|medium|high|ultra&autostart=1&mute=1&adaptive=0&touch=1`. Hooks are for verification only; normal play never depends on them.

## Deployment

1. Build `game/` → `game/dist/` with relative asset URLs.
2. In `.live` (a worktree of `origin/gh-pages`), branch `gh-pages`, fast-forward to the latest remote hub (which already includes HADAL and the other games), copy the built files into `last-return/`, and update `index.html` (title, meta, stats, fifth card, hub copy, 3 + 2 card grid).
3. Verify the combined site locally from a static HTTP server rooted at `.live` (hub at `/`, game at `/last-return/`) with `scripts/qa-hub.mjs`.
4. Commit the published site to `gh-pages` (on top of the HADAL commits, never force-pushing) and push with `cloud_git`; commit source/docs/tests on the working branch. Do not rewrite existing game folders.

## Known constraints

- Headless Chromium here uses software WebGL (SwiftShader). Frame timings are relative evidence only, not real-GPU FPS.
- Phones and Safari are not available here; responsive CSS, touch controls and reduced effects are implemented but must be labelled unverified on real devices unless tested.
- Procedural audio varies by browser autoplay policy; first gesture unlocks it.

## Final pass notes: survey memory, spatial point budget, director

- **Survey reach:** `surveyReachableRooms(player, 5)` runs a walkable BFS over grid tiles (Room, Corridor, ArchiveDoor) and calls `world.surveyRoom(id)` for each reached room. `surveyRoom` marks the room rectangle (padded 0.42 m) in `LidarSystem` via `surveyRect()`: `seen = 1`, `persist = 1` on a second per-point attribute `aPersist`. Persistent points skip decay and are restored through `World.surveyedRooms` after `rebuildPointCloud`.
- **Point budget:** low 34,000 / medium 48,000 / high 68,000 / ultra 92,000. `samplePointCloud` allocates 84% of the budget across rooms (72% by area, 28% equal share per room) using region-filtered `sampleGeometryPoints` on each room bucket, and 16% to a global bucket for corridors. Actual low total is 29,425 points; high 58,045 points; per-room low counts 2,314–4,128; medium 3,273–5,791.
- **Room identity data:** `Room` adds `layoutSeed, shape, feature, ceiling, carved, fogDensity, fogColor, grade, lampScale, eventLine, eventCaption, signature`. `applyRoomIdentity` runs after room naming and before placement. `roomList` exposes all fields plus `plan`.
- **Director fields:** `dreadPhase` (`quiet | build | silence | hit | release`), `dreadBuildStart/Until`, `dreadPhaseUntil`, `dreadCycles`, `dreadLastKind`, `nextScareAt` (quiet-end time). `debug.dread()`, `debug.dreadNow()`, `debug.clearDread()`.
- **New debug hooks (`window.__LR`):** top-level `setQuality(q)`; under `debug`: `roomPoints(id)` → `{id, name, total, seen, persistent, surveyed, rect, mapped, label}`, `roomIdentities()`, `dread()`, `dreadNow()`, `viewRoom(id, yawOffset, pitch, attempt)`. `snapshot()` adds `dread { phase, cycles, lastKind, nextScareIn }` and `world.roomPoints[]`.
- **QA scripts:** `scripts/qa-rooms.mjs` (identity, every-room mapping with measured point counts, persistence, rhythm), `scripts/qa-rooms-shots.mjs` (high-quality screenshot per room with luminance check and vantage retry). Run `qa-rooms.mjs` with `LR_URL=https://qynl.github.io/GamesFreebuff/last-return/` to check the live build.
