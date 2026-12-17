# LAST RETURN — Technical Plan

## Stack

- **TypeScript + Vite** static build, relative base `./`, output copied to `gh-pages` at `/last-return/`.
- **Three.js** (WebGL 2) for the 3D world, with EffectComposer passes.
- No runtime network calls. Fonts bundled with `@fontsource` packages. All textures, meshes and audio are generated in the browser from the seed.
- Tests with **Vitest** for pure generation and rules logic and the `buildProps` fallback record (with a minimal canvas stub in Node); Playwright-driven real-input checks for the built page.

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
  src/game/world.ts        scene assembly, lights, lamp halos/shafts, wet reflector, ripples, sampling
  src/game/pulse.ts        PulseField: pure-math pulse wavefront + charge/cooldown state (no geometry)
  src/game/lookGuard.ts    PointerLookGuard: mouse spike rejection, queue and exponential smoothing
  src/game/stillModel.ts   shared procedural Still rig (anatomy, skin material, wet rim shader)
  src/game/entity.ts       The Still AI, observation, navigation and animation (uses stillModel.ts)
  src/game/player.ts       input, pointer lock, movement, collision, touch
  src/game/audio.ts        WebAudio graph, adaptive score, ambience scatter and synth SFX
  src/game/effects.ts      dust, low mist, additive beam shader (torch, beacons, lamp shafts), apparitions, particles
  src/game/postfx.ts       PMREM environment, composer, AO, bloom, halation, film grade, FXAA, sharpness, quality
  src/game/ui.ts           HUD, title, pause, map, notes, keypad, summary
  src/game/game.ts         orchestrator and rules
  src/game/qa.ts           QA hooks and camera solver; lazy chunk loaded only when ?qa=1
  src/game/save.ts         localStorage archive/settings
  src/main.ts              boot
  src/styles.css           authored UI
  tests/generator.test.ts  generation invariants
  tests/props.test.ts      real buildProps fallback record and geometry match (canvas stub)
  tests/lookGuard.test.ts  mouse spike rejection, queued motion, smoothing, drag/touch pass-through
evidence/                  screenshots, bench JSON, test records
```

## World generation

- Grid 25 × 25. BSP splits until leaves are 5–8 tiles or depth 4, then a room is inset inside each leaf. Corridors carve L paths between sibling rooms. 2–3 extra links create loops.
- Tile kinds: `VOID`, `WALL`, `ROOM`, `CORRIDOR`, `DOOR`, `ARCHIVE_DOOR`.
- Doorway tiles are derived wherever room and corridor cells touch. Archive room selection requires a single doorway tile where possible; all its doorways become `ARCHIVE_DOOR`.
- Objectives: extraction = start room; breaker = room with greatest BFS distance from start; beacons = three well-separated rooms by graph distance; archive = non-objective leaf room; echoes/notes/caches fill remaining rooms.
- Every seed is validated before returning (all required rooms reachable, archive unlockable, no key object on a wall). Tests cover 600 seeds.
- Room identity: every room gets a unique base shell (`WxH:shape:ceiling:carved`), full geometry signature, layout seed, prop plan and event line (`deriveRoomIdentity` throws on a collision and the generator retries).
- Feature feasibility and space: `doorClearanceCells(rooms)` reserves the door cell and its wall-lateral neighbours (not a 3×3 block). `Placer` keeps `PROPS_KEEP_OPEN = 5` open cells per room (`canFit`); optional anchors filter by `canFit`, and echo hosts fall back to all theme hosts. After placement, `resolveRoomFeatures` checks each room's feature against `featureClaimCount` (a mirror of the builder claims) and requires at least one free kit cell after claims; if a feature is infeasible or leaves no kit space, it picks another feasible feature in `FEATURE_PREFS` order with theme preference and a diversity pass, then re-derives the identity. If no feasible feature exists, or fewer than six distinct features remain, it throws `GenerationError` and `generateLayout` retries with a deterministic sub-seed (up to 24 attempts). Tests assert buildable claims and free kit cells over 150 seeds.
- Built records: `props.ts` tries the declared feature, then the other features in `FEATURE_PREFS` order; a fallback is recorded in `featureFallbackFrom` (never a silent substitution). Kits are placed right after the feature and recorded in `placedKits`; `builtFeature` and `builtSignature` (`WxH:shape:ceiling:carved:builtFeature`) are stored on the room and exposed in `roomList` and `debug.roomIdentities()`. Unit test `tests/props.test.ts` forces a real builder failure in a copied BLACKWATER-01 layout (declared `catwalk` at ceiling 3.20), checks `featureFallbackFrom`, `builtFeature` and `builtSignature`, and asserts the merged geometry equals a build where the substitute feature (`flooded`) was declared directly; it also checks the `none` record when no builder can place geometry. Browser check `qa-rooms.mjs` asserts distinct built signatures, base shells and placed kit sets for BLACKWATER-01, NIGHT-SHIFT-99 and AUDIT-777.

## Rendering pipeline

```
scene (HDR linear)
  → RenderPass (HalfFloat target + depth texture)
  → LiDARWavePass (depth ring + screen-space return dither, linear HDR)
  → SSAOPass (high/ultra)
  → UnrealBloomPass (threshold 0.72, radius 0.72, strength by tier 0.62 / 0.56 / 0.47 / 0.34)
  → FinalGradePass (halation from 8 taps, exposure 1.22, ACES, sRGB, grade, grain, vignette 0.44, chromatic aberration, glitch, dither, jumpscare `uScare` warp)
  → canvas
```

Wet floor: custom planar reflector plane (modified Three Reflector shader) mixing procedural concrete albedo, puddle mask, rough blur taps, Fresnel and HDR scene reflection. Ultra/High enable it at 0.5× resolution; Medium/Low use a material-only wet floor. The wet-floor shader also draws slow expanding drip ripple rings in puddles (`WetFloorShader`), and puddle reflections are crisper.

Point cloud: static world geometry is area-sampled into 34,000–92,000 points depending on the quality tier (`POINT_BUDGET`: low 34k, medium 48k, high 68k, ultra 92k) with normals and material-tinted colours. Each point has a slowly decaying `aSeen` attribute (set when the expanding pulse reaches it or the forward scan fan sees it) and a non-decaying `aPersist` attribute (set for surveyed rooms). The shader draws:
- a white-hot wavefront band at `uRadius`,
- mapped samples behind it with twinkle,
- persistent points from `aPersist` for surveyed rooms, plus slowly decaying `aSeen` for other scanned points.

Final scanner pass: `POINT_BUDGET` is low 34,000, medium 48,000, high 68,000, ultra 92,000. The pulse lasts 1.08 s and reaches 42 m. `aSeen` is gained fast inside the pulse and decays slowly, but `aPersist` points (surveyed rooms) never decay. A per-cloud `uGain = clamp(sqrt(24000 / points), 0.42, 1.15)` scales point brightness and size down at higher tiers to prevent white-outs. Survey state has one owner, `World`: `surveyRoom(id)` calls `LidarSystem.surveyRect` on the room rectangle padded by `ROOM_SURVEY_PAD` (0.42 m), which sets `aSeen = 1` and `aPersist = 1` (`primeRect(..., 1, true)`), and records the room in `World.surveyedRooms`. `isRoomSurveyed`, `surveyedCount`, `surveyedRoomIds` and `roomPointStats` are the only readers used by the HUD, map labels, modal, snapshot and debug hooks. `Game.pulse()` calls `surveyReachableRooms(player, 5)`: a walkable BFS over at most 5 grid tiles (about 16 m) through Room, Corridor and ArchiveDoor cells; the `game.ts` comment states this real reach limit. Only the room under the player shows the toast, scanner line and chirp; other reached rooms are stored silently and summarised as `+N ADJACENT ROOMS MAPPED`. `updateRooms()` also maps the current room after 3.4 s of standing in it. Surveyed clouds are restored from `World.surveyedRooms` after a quality rebuild.

Lights: 1 flashlight spot (1024 px shadow map, shadow caster), 5 pooled point light slots assigned to the nearest practical lamps, and 1 hemisphere light. Practicals flicker with seeded noise. Lockdown shifts lamp colour and beacon emissive. A subtle additive torch cone is parented to the camera, and each aligned beacon turns on a cyan additive cone (`makeBeamMaterial` in `effects.ts`). Every working lamp carries a halo sprite (`lampGlowTexture`) and an additive cone shaft mesh (`makeBeamMaterial`), in a larger room class and a smaller corridor class; both follow flicker, blackout and lockdown colour, and the shafts render into the wet-floor reflection. `Atmosphere` in `effects.ts` also draws low mist billboards (5 low, 8 medium, 11 high, 14 ultra) that wrap around the camera and fade near the lens; `world.dispose()` skips shared sprite geometry. Low hemisphere fill, wet-floor reflections and the ACES grade are unchanged in structure.

Film grade: `FinalGradePass` adds a halation block (8 clamped neighbouring taps above 0.82, warm tint `(1.0, 0.8, 0.64)`) scaled by `QUALITY_TIERS.halation` (ultra 1.15, high 0.95, medium 0.65, low 0; skipped when 0). Bloom threshold is 0.72, radius 0.72, strength 0.62 / 0.56 / 0.47 / 0.34; exposure 1.22; vignette 0.44.

The Still (`stillModel.ts`): `createStillRig(seed, { density, jumpscare })` builds one continuous implicit body: a signed distance field of smooth-blended ellipsoids and tapered capsules sculpts head, neck, torso, pelvis, arms, hands, legs and feet, with smooth subtraction for eye sockets, cheek hollows, mouth cavity and nostrils. `buildBody()` meshes it with surface nets at 0.015 m voxels (cached once per session and shared by both rigs), computes SDF-gradient normals, SDF ambient occlusion into vertex colours, box-projected UVs and skin weights. A 14-bone skeleton (torso, neck, head, jaw, arms, elbows, hands, legs, knees, under an unanimated root bone) drives a `SkinnedMesh`; the lower face blends from head to jaw by a head-local falloff, so opening the jaw stretches the cheeks. Fingers, recessed wet eyes (sclera, emissive iris, pupil), teeth, gums, tongue and mouth interior are small meshes parented to the owning bone. Surface cloud points are sampled from the body and parented to their dominant bone. The body uses one `MeshPhysicalMaterial` with generated albedo, bump (0.115) and wet-patch roughness maps; `onBeforeCompile` adds low-amplitude vertex noise along the normal and a fresnel cyan emissive rim driven by `uStillShimmer` / `uStillRim`. The world entity scales the rig to 0.92 and drives jaw, head tilt, walk cycle, rim and cloud from the existing AI state. The jumpscare rig is created per run, hidden until needed, and driven in camera space: root position/quaternion follow the camera, two-bone IK poses both arms toward wrist targets near the lens (torso-space targets subtract the torso bone position), jaw and head animate with asymmetric head-scale swelling, two local point lights ride the rig, the torch is dimmed to 3.5%, the camera FOV is punched +4.5 degrees and the post grade receives `uScare` (radial breathing warp, row slips, red/cyan ghost, interlace darkening, extra chromatic aberration). `stopJumpscare()` is the only owner of the overlay close (no fallback timer in `ui.ts`); reduced motion or reduced flashes lowers the `uScare` strength to 25% and disables the CSS shake.

Final Still / jumpscare pass: the head SDF now has a low cranium with a right-side crown ridge, a heavy overhanging brow, deep eye sockets (smooth-cut, k 0.005), a nasal cavity, sunken cheeks, a wide mouth cavity and a hanging jaw; body parts gained subtraction lists (`subs`, `subCaps`) for belly, joint and neck creases, plus a scoliotic spine chain, five rib pairs, clavicles, hip bones, separate radius/ulna ridges and thicker forearm bones. The skin base is lighter (`0x8a9086`, emissive `0x08100e` at 0.3), the roughness map is drier, bump is 0.5 and specular is 0.22. Follow-up fix: eyes sit recessed at z 0.058 / 0.055 with radii 0.0164 / 0.0138; the sclera is dark matte (`0x0d1110`, roughness 0.86) and the iris low-gloss (`0x2a3530`, roughness 0.6) with low emissive values (0.07–0.26 world, 0.05–0.09 jumpscare). Teeth `0x7a7259` roughness 0.62, gums `0x3a1e1e` roughness 0.78, tongue `0x341b1c` roughness 0.8. The world rig scales to 0.94; the base pose is hunched and knock-kneed with forward-hanging arms, a slack jaw, head tilt, breath and hard head twitches; the surface cloud is 2,000 points at size 0.02 with `setCloud(0.12 + level * 0.5)`. The rig exports `STILL_METRICS` (arm lengths, hand drop) and `solveArmIK` uses them. The jumpscare key light is warm `0xffe0bf` at 2.0 and sits at `(0.55, 3.32, 1.2)` in rig space, rim `0x69d9ff` at 1.5, cloud 0.12 + 0.1 e, body emissive 0.03 + 0.05 e and eye emissive 0.05 + 0.04 e; the right claw target starts wider so it clears the cheek mid-lunge.

Dread director (`game.ts`): a run starts in quiet (first quiet 32–48 s), then goes to build (6.5–9.5 s, Still peeks at the edge of the beam), silence (1.05–1.45 s), one hit drawn from a shuffle-bag of nine kinds, release (38–62 s) and back to quiet. `nextAmbientScare()` pops from the shuffle-bag of nine kinds (`blackout`, `lightKill`, `ghostAhead`, `ghostGaze`, `rush`, `whisperSweep`, `glimpse`, `hudGhost`, `stepsBehind`); a kind that returns false goes back into the bag, `refillScareBag()` keeps the last-fired kind off the end of the bag (the first to be popped), and the `lightKill` fallback updates `lastScareKind`. `updateRooms()` schedules one 72% theme event per non-start room on first visit, only inside a quiet beat (`runThemeEvent`, copy in `ROOM_EVENTS`). The silence is one state: `Game.dreadSilenceActive()` (playing, no modal, not dead, extracting or in chase, and either `dreadPhase === 'silence'` or an armed theme event waiting for its 0.85 s gap) is passed each frame to `audio.update(dt, { silence })`; the audio keeps no silence timer of its own. `fireDreadHit()` starts the release and does not set `nextScareAt`; the next quiet start sets it when release ends, and `nextScareIn` is 0 outside quiet. `StillEntity.forceGlimpse()` places the Still in a visible 6.5–10.5 m cell, freezes it while `dot > 0.86` with line of sight, counts the timer down only when unobserved, and ends on timeout, 3.4 s of observation, distance under 2.4 m or a pulse; `repel()` ignores the Still during a glimpse. `World.blackout(now, duration)` holds lamps dark for the window (reduced-flashes mode dims to 35% instead of 0).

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

`master → compressor → destination` with buses `ambience`, `sfx`, `fear`, `ui` and `music`; shared synthesized convolution reverb send for world, SFX and UI events. The score has its own convolver hall (3.2 s impulse) fed from a replaceable section gain; both the dry section output and the hall return pass through the `music` bus, so the bus gain ducks dry and wet together. Oscillator/noise sources are created per event and stopped. Entities: wind (looped brown noise + LFO filter), room drone, heartbeat scheduler, entity footsteps (panned, distance-attenuated), pulse chirp + ping echoes, UI ticks, whispers (two-layer band-passed noise bursts with formant sweep and breath tail), bangs, doors, jump-scare stinger. Earlier passes added `knock`, `musicBox`, `steam`, `rustle`, `intercomCrackle`, `stepsBehind`, `scanLock` and `glimpseOut`.

Adaptive score (latest pass): original D minor motif family, modes `off | title | explore | chase | ended-good | ended-bad`. Title is 64 BPM, explore 60 BPM, chase 126 BPM. Title layers: low pad, cello, sparse felt piano, glass bell. Explore progression: Dm–Bbmaj7–Gm–Asus4 (lockdown: Dm–Bb–Ebmaj7–A with a toll); layers fade with tension (sub swell, minor-second tremolo strings, heartbeat subs) and chase ostinato / kick / tick / wail / riser. Endings: Picardy D major bloom (escaped) or low cluster with falling notes (failed), scheduled once per finish. `musicPump()` runs on a 40 ms `window.setInterval` and schedules 0.28 s ahead, so slow frames do not drop beats. The `music` bus target gain is `0.68 × duck × silence`; `setMusicDuck(true)` = 0.42 under pause/read modals, and the director silence factor is 0.022 (about −33 dB), released in step with the sim. The post-compressor `AnalyserNode` feeds `meter()` for QA, which also reports the live `music` bus gain (`musicGain`) and the score section count (`sections`).

Room scene and one-shots: `setRoomScene(theme, feature)` sets a room-tinted drone; `updateScatter` fires theme/feature-specific distant one-shots (water lap, lab hum, glass ping, wood creak, choir swell, bell toll, pipe knock, electric buzz, intercom static, wind gust, far whisper). New SFX: `jumpscareHit`, `growl`, `stunBurst`, `footstep(sprinting, crouching, flooded)` variants, breaker relay clicks, lockdown klaxon tail, entity bone clicks. No audio starts before the first user gesture; the title screen arms the context on click/key.

## Game state

`BOOT → TITLE → PLAYING ↔ PAUSED/MAP/NOTE/KEYPAD/ECHO → SUMMARY`. Simulation uses `dt` clamped to 0.05 s. Pointer lock loss opens pause. Touch controls appear on coarse pointers.

- Battery: 100 start, pulse −8, torch −0.22/s, solar trickle +0.5/s with torch off, caches +35, beacon +35. Pulse requires ≥ 8.
- Composure: 100 start. Proximity drain scales with Still distance and awareness. Regens +1.6/s after 8 s safe. Attack −45. Beacon +40. 0 = fail.
- Persistence: `last-return.save.v1` stores settings, best rank/time, archive of echoes/notes discovered. All access wrapped in try/catch.

## Quality tiers

| Tier | DPR cap | Reflector | Soft SSAO | Bloom strength | Halation | Mist puffs | Wave strength | Point budget |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Ultra | 1.75 | half-res | yes | 0.62 | 1.15 | 14 | 1.0 | 92,000 |
| High | 1.35 | half-res | yes | 0.56 | 0.95 | 11 | 1.0 | 68,000 |
| Medium | 1.0 | off | no | 0.47 | 0.65 | 8 | 0.9 | 48,000 |
| Low | 0.8 | off | no | 0.34 | 0 | 5 | 0.7 | 34,000 |

Default tier is `high` when `navigator.hardwareConcurrency >= 8` on a fine pointer, otherwise `medium`; the user can override in Settings. There is no MSAA; antialiasing relies on resolution, bloom, film grain and dither.

Switching tier during a run calls `World.setQuality(tier, pointBudget)`, which resamples the LiDAR cloud from the merged bucket geometries (deterministic per bucket seed) and swaps it into the scene, and `applySettings()` recreates `Atmosphere` at the new dust/ghost density. Surveyed rooms are restored with `LidarSystem.surveyRect` after the new cloud is built; other `seen` state resets.

Adaptive scale: with `?adaptive=0` absent, the game tracks a rolling FPS average. If the average of the last four windows (0.6 s each) is under 32 FPS, render scale drops by 0.12 (floor 0.68); above 57 FPS it rises by 0.06 toward 1.0. A toast is shown when it changes.

## Debug and test hooks

The QA hooks live in `game/src/game/qa.ts` and load as a lazy chunk only when the URL has `?qa=1`:

```ts
if (new URLSearchParams(window.location.search).get('qa') === '1') void import('./qa').then((m) => m.installQaHooks(this));
```

Vite emits them as `assets/qa-*.js`; the main bundle contains no `__LR` or `debugViewRoom`. `scripts/harness.mjs` appends `qa=1` for QA runs. `qa-hub.mjs` checks that the live page without `qa=1` has no `window.__LR` and requests no QA chunk. With `qa=1`, `window.__LR` exposes `ready`, `state`, `modal`, `seed`, `layout`, `snapshot()` (includes `jumpscare: { active, progress }`), `start(seed, mode)`, `title(seed)`, `pulse()`, `interactDown/Up`, `teleport(x, z, yaw)`, `teleportTo(kind, index)`, `lookAt(x, y, z)`, `setLook(yaw, pitch)`, `setTorch(on)`, `openPause()`, `openMap()`, `openSettings()`, `openArchive()`, `openHelp()`, `closeModal()`, `keypadKey(k)`, `modalAction(action)`, `pressHudButton(action)`, `setTimeScale(n)`, `setTouchMode(on)`, `triggerScare(name)`, `bench(seconds)`, `frameStats()`, `frame`, and `debug.*` helpers (`completeBreaker`, `completeBeacon(i)`, `unlockArchive`, `takeCore`, `collectEchoes`, `collectNotes`, `collectCaches`, `placeStillAhead`, `setStillActive`, `extract`, `finish`, `enterLocker`, `leaveLocker`, `freezeSim(on)` (pauses simulation while rendering continues), `holdScare(progress|null)` (pins the in-engine jumpscare at a given progress for evidence capture), `clearDread()` (zeroes fear, glitch, forced glitch and screen flash, then writes the grade uniforms immediately for clean evidence frames), and others). Additional hooks added in the final pass: `debug.surveyAll()`, `surveyRoom(id)`, `forceGlimpse(life)`, `themeEvent(theme)`, `nextScare()`, `mapLabels()`, `clearGhosts()`, `clearPulse()`, `setStillRim(v|null)` (formerly `setStillCloud`, controls the rim level), `stillFlat(on)` and `torchPower(scale)`; `triggerScare` accepts `blackout`, `glimpse`, `steps`, `musicbox`, `knock`, `steam`, `rustle`, `intercom` and `theme`. Hooks added in the score/atmosphere pass: `debug.audio()` (context state, music mode, RMS/peak from the post-compressor analyser, beat, scheduled note count, tension, duck, live music bus gain and score section count), `debug.audioInit()` and `debug.titleGhost()`. URL parameters: `?seed=CODE&mode=guided|field|deep&quality=low|medium|high|ultra&autostart=1&mute=1&adaptive=0&touch=1&qa=1&fast=1`. Hooks are for verification: the main bundle loads no hook code, but the QA chunk is published and `?qa=1` unlocks it on the live site. `fast=1` (only together with `qa=1`) also activates a small test-only branch in the main bundle (`Game.qaFast`, `PostFX.fast`): 0.3 pixel-ratio cap, SSAO off and the shadow-map pass off, used only for logic tests on software WebGL; it does nothing without `qa=1`.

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

- **Survey reach:** `surveyReachableRooms(player, 5)` runs a walkable BFS over at most 5 grid tiles (about 16 m; Room, Corridor and ArchiveDoor cells) and calls `world.surveyRoom(id)` for each reached room. `surveyRoom` marks the room rectangle (padded `ROOM_SURVEY_PAD` = 0.42 m) via `LidarSystem.surveyRect()` (`seen = 1`, `persist = 1` on the per-point attribute `aPersist`). Persistent points skip decay and are restored through `World.surveyedRooms` after `rebuildPointCloud`. The comment in `game.ts` states this 5-tile (about 16 m) reach limit. `World` is the single owner of survey state; `Game.surveyedRooms` was removed.
- **Point budget:** low 34,000 / medium 48,000 / high 68,000 / ultra 92,000. `samplePointCloud` allocates 84% of the budget across rooms (72% by area, 28% equal share per room) using region-filtered `sampleGeometryPoints` on each room bucket, and 16% to a global bucket for corridors. Actual low total on the final bundle is 29,429 points; per-room low counts 2,341–4,055; after a low → medium rebuild 3,297–5,670 per room, all persistent.
- **Room identity and built data:** `Room` adds `layoutSeed, shape, feature, ceiling, carved, fogDensity, fogColor, grade, lampScale, eventLine, eventCaption, signature`, plus built records `builtFeature, featureFallbackFrom, placedKits, builtSignature`. `applyRoomIdentity` runs after room naming and before placement. `resolveRoomFeatures` runs after placement: `featureClaimCount` mirrors the builder claims and `fits()` requires a non-null claim count and at least one free kit cell; otherwise it picks another feasible feature and re-derives the identity; if none exists it throws `GenerationError` so `generateLayout` retries with a sub-seed, and it requires at least six distinct features before returning. `deriveRoomIdentity` enforces unique base shells `WxH:shape:ceiling:carved` as well as full signatures, seeds, plans and event lines. `doorClearanceCells(rooms)` reserves door cells and wall-lateral neighbours; `Placer` keeps `PROPS_KEEP_OPEN = 5` open cells (`canFit`). `props.ts` builds the declared feature or falls back in `FEATURE_PREFS` order recording `featureFallbackFrom`, places kits right after the feature, records `placedKits` and writes `builtSignature`; if no builder can place a feature it records `builtFeature = null` (`none` in the signature) instead of claiming pillars. `tests/props.test.ts` drives this branch with a forced failure (`catwalk` at ceiling 3.20 -> `flooded`) and compares whole-builder geometry digests against a build where `flooded` was declared. `roomList` exposes all fields plus `plan`.
- **Director fields:** `dreadPhase` (`quiet | build | silence | release`), `dreadBuildStart/Until`, `dreadPhaseUntil`, `dreadCycles`, `lastScareKind` (the duplicate `dreadLastKind` was removed), `nextScareAt` (quiet-end time; set when release ends, never in `fireDreadHit`, and `nextScareIn` is 0 outside quiet). `dreadSilenceActive()` is the single silence state for sim and audio. `debug.dread()` returns `{ phase, cycles, lastKind, buildStart, buildUntil, phaseUntil, phaseRemaining, nextScareIn, silence, audioSilence }`; `debug.dreadNow()`, `debug.clearDread()`.
- **New debug hooks (`window.__LR`, only with `?qa=1`):** top-level `setQuality(q)`; under `debug`: `roomPoints(id)` → `{id, name, total, seen, persistent, surveyed, rect, mapped, label}`, `roomIdentities()` (declared and built fields per room), `dread()` (includes `phaseRemaining` and `audioSilence`), `dreadNow()`, `viewRoom(id, yawOffset, pitch, attempt)` (camera solver in `qa.ts`). `snapshot()` adds `dread { phase, cycles, lastKind, nextScareIn }` and `world.roomPoints[]`.
- **QA scripts:** `scripts/qa-rooms.mjs` (50 checks: declared and built room identity, every-room mapping with measured point counts, persistence, quality rebuild, modal-during-silence sync, rhythm and release, built distinctness on BLACKWATER-01 plus NIGHT-SHIFT-99 and AUDIT-777 with 9/9 unique signatures, base shells and placed kit sets and at least 6 built features), `scripts/qa-dread.mjs` (11 checks: natural-timer quiet → build → silence → one hit → release → quiet), `scripts/qa-hub.mjs` (15 checks, including QA hooks absent and no QA chunk request without `qa=1`), `scripts/qa-room-shots.mjs` (high-quality screenshot per room with luminance check and vantage retry). Run `qa-rooms.mjs`, `qa-dread.mjs` and `qa-hub.mjs` with `LR_URL`/`LR_HUB` set to the live URLs to check the live build.

## Score, soundscape and atmosphere pass (latest)

- **Adaptive score (`audio.ts`):** original D minor motif family; modes `off | title | explore | chase | ended-good | ended-bad`; `title` 64 BPM, `explore` 60 BPM, `chase` 126 BPM. Explore progression is Dm–Bbmaj7–Gm–Asus4; lockdown shifts it to Dm–Bb–Ebmaj7–A with a toll. Layers: pad, cello, felt piano, glass bell; tension adds sub swell, minor-second tremolo strings and heartbeat subs; chase adds ostinato, kick, tick, wail and riser; `ended-good` plays a Picardy D major bloom and `ended-bad` a low cluster with falling notes. `musicPump()` runs on a 40 ms `setInterval` and schedules 0.28 s ahead, so slow frames do not drop beats. The score feeds a dedicated `music` bus (gain 0.68 × duck × silence factor 0.022) with its own convolution reverb send. `setMusicDuck(true)` (0.42) applies under pause and reading modals; `setMusicMode()` is called on boot, title, run start, chase change, finish and return to title. Each mode change calls `rotateMusicSection()`: the old section gain fades to zero over 0.22 s and disconnects, and new voices go to a fresh section, so scheduled pads, wails or ending cues of the previous mode cannot bleed into the next one. Bell and piano velocities are clamped to at least 0.01.
- **Soundscape:** `setRoomScene(theme, feature)` mixes a room-tinted drone and drives `updateScatter`, which fires theme/feature-specific one-shots (water lap, lab hum, glass ping, wood creak, choir swell, bell toll, pipe knock, electric buzz, intercom static, wind gust, far whisper). New one-shots: `jumpscareHit`, `growl`, `stunBurst`, flooded/sprint/crouch footstep variants, breaker relay clicks, lockdown klaxon tail, entity bone clicks, richer two-layer whisper.
- **Light and water (`world.ts`):** lamp halo sprites and additive cone shafts (room and corridor size classes), both modulated by flicker, blackout and lockdown colour; wet-floor shader ripple rings; `world.dispose()` now skips shared sprite geometry.
- **Film (`postfx.ts`):** halation block inside `FinalGradePass` (8 clamped neighbouring taps over 0.82, warm tint `(1.0, 0.8, 0.64)`) scaled by `QUALITY_TIERS.halation` (ultra 1.15, high 0.95, medium 0.65, low 0); bloom threshold 0.72, radius 0.72, strength 0.62 / 0.56 / 0.47 / 0.34; exposure 1.22; vignette 0.44.
- **Air and title (`effects.ts`, `game.ts`):** low mist billboards; title-screen apparition timer (`ghostTimer`) drifting right of the lens, exposed to QA as `debug.titleGhost(delay)`.
- **QA scripts:** `scripts/qa-audio.mjs` (27 checks: context running, title/explore/chase/ending modes, scheduled-note growth, measured RMS/peak, music bus level, section change per mode, silence bus duck and release restore, ending cue at full level, title restore, 0 logs; runs without `mute=1`) and `scripts/shots-av.mjs` (`AV_SET=title|rooms|scare|summary` evidence frames). `evidence/last-return/qa-audio.log` and `av-*.png` hold the records.

## No-LiDAR visual overhaul and mouse fix (latest)

Earlier sections of this plan describe the point-cloud era and are kept as history. The current build has no point cloud, scan fan, dot raster or scanline pass.

- **Pulse (`pulse.ts`):** `PulseField` is pure math: charge, cooldown, an expanding wavefront radius (42 m reach, 0.92 s), and `fire()/update()` state. It owns no Three.js objects. `World` reads the pulse to drive a single physical cyan flash light (`pulseFlash`), a pale wet rim and a wavefront term in the wet-floor shader, and the post grade reads a short screen flash. Echo wisps are glow sprites with thin rings, not points.
- **Survey state:** `World.surveyRoom(id)` marks a room surveyed, `surveyedRooms` is the only list, and `roomSurveyStats(id)` returns `{ areaM2, tiles, surveyed }` for HUD, map, comms, snapshot and QA. `Game.pulse()` runs the same 5-tile reachable-room BFS; `updateRooms()` maps the current room after 3.4 s. No survey data is stored on geometry.
- **Materials (`textures.ts`, `geometry.ts`):** generated normal and roughness maps per material family, environment-map intensity on bucket materials, brighter cleaner tints and brighter floor (`0xaab5b4`), desaturated plaster mould. `makeTorchCookie()` builds a radial beam cookie texture; `makeLabelTexture()` builds readable sign/label textures.
- **Lighting (`world.ts`, `game.ts`):** torch is a warm spot at intensity 92, angle 0.5 rad, distance 26 m, with a 1024 shadow map, cookie projection, bounce light (9× beam power) and a faded view-facing beam cone with halo. Pool of 8 point lights follows the nearest practical lamps; high keeps 1 shadow-casting spot and ultra 2 (`activeShadowCount`, snapshot `world.activeShadowLights`), both at 1024 map size. Lamp halos and shafts are brighter and fade at grazing angles.
- **Atmosphere (`effects.ts`):** `DustField` draws instanced soft quads that flare in the torch cone (no `THREE.Points`). Low mist billboards remain. Echo wisps use additive sprites and rings.
- **Post (`postfx.ts`):** pipeline is RenderPass → SSAOPass (high/ultra) → UnrealBloomPass → FinalGradePass (ACES exposure 1.36, vignette 0.3, grain 0.022, warm halation, chromatic aberration, dither, jumpscare warp) → FXAAPass. `buildEnvironmentMap(renderer)` builds one PMREM environment at boot (`scene.environmentIntensity` 0.5, 0.35 in lockdown). No scanline option.
- **Quality tiers:** ultra `{ dpr 1.75, ao, bloom 0.4, halation 0.72, fxaa, sharpness 0.34 }`; high `{ 1.35, ao, 0.34, 0.6, fxaa, 0.24 }`; medium `{ 1.0, no ao, 0.26, 0.42, fxaa, 0.24 }`; low `{ 0.82, no ao, 0.16, 0, fxaa, 0.16 }`. `PostFX.effects()` reports the active tier values in snapshot `render.effects` and `setQuality()`.
- **Still (`stillModel.ts`):** the surface point cloud is removed. A pale cyan fresnel rim (`uStillRim`, `uStillShimmer`), wet roughness glints and a soft glow sprite carry its presence when scanned, stunned or close.
- **Mouse look (`lookGuard.ts`, `player.ts`):** `PointerLookGuard` filters pointer-lock deltas before the camera reads them: it drops ghost events in the first 70 ms after lock, rejects single spikes over 420 px, rejects settle spikes over 130 px in the first 260 ms, clamps steps to 220 px, queues at most ±360 px, then `consume(dt)` returns an exponentially smoothed step (`rate 28`); residue below 0.015 rad snaps to zero so the queue drains. `requestPointerLock({ unadjustedMovement: true })` is tried first with a plain fallback. `reset()` runs on lock change, blur, teleport and locker enter/exit. Drag and touch input bypass the pointer-lock spike rules. Unit tests: `tests/lookGuard.test.ts`.
- **QA hooks:** `debug.roomSurvey(id)` returns `{ id, name, areaM2, tiles, surveyed }`; `debug.roomPoints` is gone. `snapshot()` adds `pulseFlash`, `look`, `render.points` (always 0), `render.effects`, `world.triangles`, `world.colliders`, `world.activeLights`, `world.activeShadowLights`, and `world.rooms[{ id, name, areaM2, surveyed }]`. `setQuality(q)` returns `{ quality, effects, shadowLights, lights, triangles }`; `clearPulse()` clears `world.pulse` and calls `resetPulseFlash()`.
- **QA fast mode:** only with `?qa=1&fast=1` (set by `LR_FAST=1` in `harness.mjs`), the renderer uses a 0.3 pixel-ratio cap, disables SSAO and the shadow-map pass. It is used for logic tests on software WebGL and is never active for players; screenshot and layout scripts run without it.
