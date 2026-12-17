# LAST RETURN — Verification Report

Date: 2026-12-16. Seed for scripted checks: `BLACKWATER-01` unless stated. Evidence is in `evidence/last-return/`. Raw QA transcripts are saved as `evidence/last-return/qa-*.log`.

> Current build: 2026-12-17 pass that removes the LiDAR visuals, rebuilds lighting/materials/post, and fixes mouse snapping. Its results, evidence list and limits are in the final section, **“LiDAR removal, lighting overhaul and mouse-look fix”**. Earlier sections are kept as history; old-look screenshots they mention (point-cloud comparisons, card candidates, earlier still starts) were removed from the evidence folder.

## Adaptive score, soundscape and atmosphere pass (latest; supersedes the bundle, audio and render details below)

Date: 2026-12-16. Seed `BLACKWATER-01` unless stated. Live URL: `https://qynl.github.io/GamesFreebuff/last-return/`.

### Bundle size before / after

| Item | Before (live `dbd8e95`) | After (this pass) |
| --- | --- | --- |
| Main JS | `assets/index-DF8Hf-_z.js` 906,946 bytes; 247,887 bytes `gzip -9` | `assets/index-CC2g6SF5.js` 937,716 bytes; 255,974 bytes `gzip -9` (Vite: 937.71 kB / 259.89 kB gzip) |
| QA-only JS | `assets/qa-C1yNuCeh.js` 12,003 bytes; 4,808 bytes `gzip -9` | `assets/qa-BYJoswl0.js` 12,124 bytes; 4,859 bytes `gzip -9` (Vite: 12.12 kB / 4.89 kB gzip) |
| CSS | `assets/index-BBRWMhX2.css` 46,379 bytes | same file, unchanged |

- Main bundle: 30,770 bytes larger raw and 8,087 bytes larger `gzip -9`. The growth is the adaptive score, the ambience scatter, the new one-shot SFX, lamp halos and shafts, water ripples, low mist and the halation block.
- Main bundle strings: `__LR` 0, `debugViewRoom` 0. The QA chunk is requested only when the URL has `?qa=1`. New hooks (`debug.audio()`, `debug.audioInit()`, `debug.titleGhost()`) exist only in the QA chunk.
- SHA-256 of `index-CC2g6SF5.js`: `4276d7ea602ea49431701bc13f46c538095d1cc40bfecb4ccc84535067fa328f`.

### What changed

- **Adaptive original score (`audio.ts`):** a D minor motif family with modes `off`, `title`, `explore`, `chase`, `ended-good` and `ended-bad`. Title is 64 BPM (low pad, cello line, sparse felt piano and glass bell); explore is 60 BPM (Dm–Bbmaj7–Gm–Asus4 pad, cello, felt piano, glass bell; lockdown shifts to Dm–Bb–Ebmaj7–A with a distant toll); chase is 126 BPM (low ostinato, kick, tick, wail, riser); endings play a Picardy D major bloom (escape) or a low cluster with falling notes (failure). Tension (0..1) and chase (0..1) fade the layers. `musicPump()` runs on a 40 ms wall-clock timer and schedules 0.28 s ahead. Each mode change opens a fresh section gain and fades the previous mode's scheduled voices out over 0.22 s, so old pads and chase wails do not bleed into the next mode. The score has its own convolver hall after the section gain; both dry and wet pass through the `music` bus (gain 0.68 × duck × silence factor), so silence and pause duck the reverb tail too. In director silence the score and its tail drop to 0.022 (about −33 dB); pause/read modals duck to 0.42; both release in step with the sim. Bell and piano velocities are clamped positive (the good-ending bloom first passed two negative bell velocities; this is fixed).
- **Room scene and ambience (`audio.ts`, `game.ts`):** `setRoomScene(theme, feature)` mixes a soft drone per room theme and feature. A scatter timer fires distant one-shots chosen from the room's theme and feature: water lap, lab hum, glass ping, wood creak, choir swell, bell toll, pipe knock, electric buzz, intercom static, wind gust and a rare far whisper.
- **New SFX:** `jumpscareHit` (sub slam, metal shriek and noise burst), `growl` (entity proximity), `stunBurst` (close-pulse stun), richer two-layer `whisper` (lower formant and breath tail), `footstep` variants (sprint, crouch, flooded), breaker relay clicks, lockdown klaxon tail, entity bone clicks.
- **Light (`world.ts`):** each working lamp gets a soft halo sprite and an additive cone shaft mesh. Halos and shafts follow lamp flicker, blackout and lockdown colour, and the shafts add to bloom and the wet-floor reflection.
- **Water (`world.ts`):** the wet-floor shader draws slow expanding drip ripple rings in puddles and a crisper reflection.
- **Film (`postfx.ts`):** the final grade adds a halation block: 8 clamped neighbouring taps over 0.82, tinted `(1.0, 0.8, 0.64)` and scaled by tier (ultra 1.15, high 0.95, medium 0.65, low 0). Bloom radius 0.72, threshold 0.72, strength 0.62 / 0.56 / 0.47 / 0.34; exposure 1.22; vignette 0.44.
- **Shader hardening (`world.ts`, `postfx.ts`):** the new ripple ring and the existing floor and screen pulse ring fronts use squared falloff `exp(-q*q)` instead of `pow(q, 2.0)`, which is undefined for negative bases on some drivers.
- **Air and title (`effects.ts`, `game.ts`):** low mist billboards wrap around the camera and fade near the lens (counts 5 low, 8 medium, 11 high, 14 ultra). The title screen now and then shows a pale smoky apparition in the live corridor beside the title panel.

### Checks (final bundle, local)

| Check | Result |
| --- | --- |
| `npx tsc --noEmit` | clean |
| `npx vitest run` | 9 / 9 pass |
| `qa-core.mjs` | 34 PASS, 0 FAIL, 0 logs (`qa-core.log`) |
| `qa-ui.mjs` | 25 PASS, 0 FAIL, 0 logs (`qa-ui.log`) |
| `qa-still.mjs` | 12 PASS, 0 FAIL, 0 logs (`qa-still.log`) |
| `qa-mobile.mjs` | 11 PASS, 0 FAIL, 0 logs (`qa-mobile.log`) |
| `qa-scan.mjs` | 24 PASS, 0 FAIL, 0 logs (`qa-scan.log`) |
| `qa-rooms.mjs` | 50 PASS, 0 FAIL, 0 logs (`qa-rooms.log`) |
| `qa-hub.mjs` (local, `.live` on :4174) | 15 PASS, 0 FAIL, 0 logs (`qa-hub-local.log`) |
| `qa-dread.mjs` | 11 PASS, 0 FAIL, 0 logs (`qa-dread.log`) |
| `qa-audio.mjs` (new) | 27 PASS, 0 FAIL, 0 logs (`qa-audio.log`) |
| `qa-hub.mjs` (live) | 15 PASS, 0 FAIL, 0 logs (`qa-hub-live.log`) |
| `qa-rooms.mjs` (live) | 50 PASS, 0 FAIL, 0 logs (`qa-rooms-live.log`) |
| `qa-audio.mjs` (live) | 27 PASS, 0 FAIL, 0 logs (`qa-audio-live.log`) |

Audio meter readings from the saved `qa-audio.mjs` run (`AnalyserNode` after the master compressor, linear RMS; 0 logs; readings vary a little between runs): title rms 0.0333 / peak 0.1019; explore rms 0.0386 / peak 0.0958, music bus 0.68; chase rms 0.0857 / peak 0.2914; silence rms 0.0050 against explore 0.0386, music bus 0.0341; release rms 0.0435, music bus 0.6761; ended-good rms 0.0375 / peak 0.1145, fresh section, bus 0.6799; ended-bad rms 0.0403 / peak 0.1067; title returns on a fresh section at bus 0.6799. Scheduled notes: title 14, explore 29, chase 45, ending cues +14 and +28, title +13. The new checks also confirm the score section count rises on every mode change (chase, ending, retry, title). The live run (`qa-audio-live.log`) passed all 27 checks with matching readings: explore rms 0.0429, silence 0.0047 / bus 0.0341, release 0.0403 / bus 0.6758, ended-good 0.0393, ended-bad 0.0409.

### Frame-time evidence (SwiftShader, relative only)

`evidence/last-return/bench.json` (`adaptive=0`, 4 s per tier; captured earlier in this pass before the shader-falloff rewrite, with the same meshes and draw calls): low 4.1 fps / 246.86 ms avg / 142 draw calls (before 2.5 / 393.15 / 91); medium 1.3 / 771.27 / 143 (before 1.6 / 632.4 / 91); high 0.7 / 1356.27 / 492 (before 0.8 / 1230.7 / 280). SwiftShader timings are noisy (0.7–4 fps) and are not hardware FPS. Draw calls rise because lamp halos, cone shafts and mist sprites add meshes, and the wet-floor reflector draws them a second time. Low keeps halation off and uses fewer mist puffs.

### Evidence (viewed)

`evidence/last-return/`: `av-title.png` (894 KiB), `av-title-ghost.png` (901 KiB; pale smoky figure right of the title panel, 1 ghost), `av-start.png` (763 KiB), `av-hydro-pulse.png` (1420 KiB), `av-chapel-pulse.png` (1494 KiB; bright cyan pulse with halation and lamp shafts), `av-still.png` (1286 KiB), `av-jumpscare.png` (1417 KiB), `av-summary.png` (87 KiB), `qa-audio.log`, refreshed `qa-*.log`, refreshed suite screenshots (`40-title.png`, `50-locker.png`, `51-still.png`, `52-jumpscare.png`, `10-keypad.png`, `13-map.png`, `60-hub-desktop.png`, `new-room-0..8-*.png` and others) and `bench.json`. The AV frames were re-captured on the final bundle with `scripts/shots-av.mjs` (`AV_SET=title|rooms|scare|summary`), each run reporting `LOGS count=0`.

### Live publication

Published to `gh-pages` as `b1c08c1` (committed in `.live`, rebased over the HADAL commits `ae073e6` and `2e698ea`, pushed without force; parent chain includes `dbd8e95`). Live `https://qynl.github.io/GamesFreebuff/last-return/` serves `assets/index-CC2g6SF5.js` (HTTP 200); the previous `index-DF8Hf-_z.js` returns HTTP 404; `qa-BYJoswl0.js` and `index-BBRWMhX2.css` return HTTP 200. The hub lists five games: HADAL, LAST RETURN, PARADISE VICE, PORTOVELA, RIVALS. Live checks on the published bundle: `qa-hub.mjs` 15 PASS (`qa-hub-live.log`), `qa-rooms.mjs` 50 PASS (`qa-rooms-live.log`), `qa-audio.mjs` 27 PASS (`qa-audio-live.log`), all 0 FAIL and 0 console logs. Local full suite on the same bundle: typecheck clean, vitest 9/9, qa-core 34, qa-ui 25, qa-still 12, qa-mobile 11, qa-scan 24, qa-rooms 50, qa-hub local 15, qa-dread 11, qa-audio 27. Work-branch commits: `ca87a54` (score, soundscape and atmosphere pass) and `ab481a5` (audit hardening), plus this docs and evidence record.

### Limits

- The audio was not heard by ear here. Structure (mode, scheduled notes, bus ducking) and post-compressor RMS/peak were measured; mix balance and musical taste are not judged by ear.
- Headless Chromium uses SwiftShader software WebGL. Frame times are relative only; real-GPU cost of halation, shafts and the second reflector pass is not measured.
- No real phone, tablet or Safari is available here.
- The title apparition frame was captured with the QA timer hook (`debug.titleGhost()`); the natural timer uses the same code path.

## Built distinctness, natural-timer dread, docs and production hygiene (previous pass; superseded by the section above)

Date: 2026-12-16. Seed `BLACKWATER-01` unless stated. Live URL: `https://qynl.github.io/GamesFreebuff/last-return/`.

### Bundle size before / after

| Item | Before (live `a1270ee`) | After (live `dbd8e95`) |
| --- | --- | --- |
| Main JS | `assets/index-HR-MbbIh.js` 913,002 bytes; 249,591 bytes `gzip -9` | `assets/index-DF8Hf-_z.js` 906,946 bytes; 247,887 bytes `gzip -9` (Vite: 906.94 kB / 251.64 kB gzip) |
| QA-only JS | inside the main bundle | separate lazy chunk `assets/qa-C1yNuCeh.js` 12,003 bytes; 4,808 bytes `gzip -9` (Vite: 12.00 kB / 4.84 kB gzip) |
| CSS | `assets/index-BBRWMhX2.css` 46,379 bytes | same file, unchanged |

- Main bundle: 6,056 bytes smaller raw and 1,704 bytes smaller gzip. Total deployed JS is 5,947 bytes larger raw because QA code moved to a separate chunk, not deleted.
- Main bundle string counts: `__LR` 0, `debugViewRoom` 0. The QA chunk is requested only when the URL has `?qa=1`.
- Work-branch commits: `812580d` and `640b056` (built rooms, natural-timer QA, hygiene, docs), then `7fb9eee` (strict feature feasibility, stronger built-kit assertions, plan wording fixes), then `89fc942` and `7adc1e0` (live record and HADAL note). A later test-and-docs-only pass added `tests/props.test.ts` (fallback proof) without touching production source: the main bundle stayed byte-identical to the live `index-DF8Hf-_z.js` (SHA-256 `559a52d883d977b257ad30626506b36eb9f91bc814e56d949d3db1e2f6853f02`), so nothing was pushed for that pass. Local browser QA was re-run on this byte-identical bundle with refreshed logs: qa-core 34, qa-ui 25, qa-still 12, qa-mobile 11, qa-scan 24, qa-rooms 50, qa-hub local 15, all 0 failures and 0 console logs; `npx tsc --noEmit` is clean and `vitest` passes 9/9 (the build step is the byte-identical live bundle, not rebuilt over). Published to `gh-pages` as `afca975` and then `dbd8e95` (the final LAST RETURN publish commit; on top of `a1270ee`), pushed without force. HADAL commits `a10fad1`, `c1977b7` and `2697cb9` later landed on top without changing `last-return/`; the remote `gh-pages` tip at this proof pass is `2697cb9`. Hub lists all five games (HADAL, LAST RETURN, PARADISE VICE, PORTOVELA, RIVALS). Live `/last-return/` serves `index-DF8Hf-_z.js` (HTTP 200), `qa-C1yNuCeh.js` (HTTP 200) and `index-BBRWMhX2.css` (HTTP 200); the previous bundle returns HTTP 404; live hub title is "QYNL Games — five browser games, no installs" (HTTP 200).

| Check (final bundle) | Result |
| --- | --- |
| `npx tsc --noEmit` | clean |
| `npx vitest run` (`tests/generator.test.ts` + `tests/props.test.ts`) | 9 / 9 pass |
| `qa-core.mjs` (local) | 34 PASS, 0 FAIL, 0 logs (`qa-core.log`) |
| `qa-ui.mjs` (local) | 25 PASS, 0 FAIL, 0 logs (`qa-ui.log`) |
| `qa-still.mjs` (local) | 12 PASS, 0 FAIL, 0 logs (`qa-still.log`) |
| `qa-mobile.mjs` (local) | 11 PASS, 0 FAIL, 0 logs (`qa-mobile.log`) |
| `qa-scan.mjs` (local) | 24 PASS, 0 FAIL, 0 logs (`qa-scan.log`) |
| `qa-rooms.mjs` (local) | 50 PASS, 0 FAIL, 0 logs, 91 s (`qa-rooms.log`) |
| `qa-hub.mjs` (local, `.live` on :4174) | 15 PASS, 0 FAIL, 0 logs, 54 s (`qa-hub-local.log`) |
| `qa-rooms.mjs` (live) | 50 PASS, 0 FAIL, 0 logs, 109 s (`qa-rooms-live.log`) |
| `qa-hub.mjs` (live) | 15 PASS, 0 FAIL, 0 logs, 55 s (`qa-hub-live.log`) |
| `qa-dread.mjs` (local) | 11 PASS, 0 FAIL, 0 logs, 118 s (`qa-dread.log`) |
| `qa-dread.mjs` (live) | 11 PASS, 0 FAIL, 0 logs, 115 s (`qa-dread-live.log`) |

### 1. Scanner maps every room with persistent clouds (root cause rewritten from the old code)

- **What the old code actually did (verified in `game.ts` at `a4bb5dd`):** `updateRooms` mapped only the room the player stood in (`world.roomAt(player.x, player.z)`). It marked that room mapped only while a LiDAR pulse was active and the pulse origin was within 30 m of the player, or after the player stayed in the room for 4.2 s. A pulse fired toward a doorway did not map the room beyond, and a room passed near or entered briefly stayed unmeasured. `markRoomSurveyed` then called `primeRect(..., 0.9)` with persistence off, so the brightness of the mapped points decayed; the survey memory did not persist. Point sampling used one global budget, so small rooms got thin clouds.
- **What fixed it:** `pulse()` calls `surveyReachableRooms(player, 5)`: a walkable BFS through Room, Corridor and ArchiveDoor tiles over at most five grid steps (about 16 m). The comment in `game.ts` now states this real reach limit ("within five walkable tiles (about 16 m)") instead of "any room directly reachable". The room under the player always maps and produces the toast, scanner line and chirp; other reached rooms are stored silently and summarised in one `+N ADJACENT ROOMS MAPPED` line, so the toast never names a neighbour as the current room. `markRoomSurveyed` calls `world.surveyRoom(id)`, which marks the room rectangle (padding `ROOM_SURVEY_PAD` = 0.42 m) through `LidarSystem.surveyRect` (`primeRect(..., 1, true)`): `aSeen = 1` and `aPersist = 1`. `aPersist` points never decay and are restored after a quality rebuild. `samplePointCloud` gives 84% of the budget to rooms (72% by area, 28% equal share) with region-filtered sampling, 16% to corridors. Standing in a room for 3.4 s also maps it.
- **Single owner of survey state:** `World` owns the surveyed set (a private map) and exposes `surveyRoom`, `isRoomSurveyed`, `surveyedCount`, `surveyedRoomIds`, `roomPointStats` and `roomSurveyRect`. HUD, map labels, modal count, snapshot and debug hooks all read these methods. The second `Game.surveyedRooms` set was removed, so the two sets cannot drift.
- **Result (low tier, final bundle, `qa-rooms.log` and `qa-rooms-live.log`):** all 9 rooms mapped, 9/9 on the map, HUD `NAME · MEASURED`, map label `NAME`, toast names the current room. Measured points = persistent points: Hydroponics 4,055; Staff Quarters 3,853; Power & Bus 2,341; Reliquary 2,801; Bunk Room 3,255; Ward C 2,445; Sealed Archive 3,141; Intake · Lift 3,286; Cistern 3,723 (total 29,429). After the low → medium quality rebuild: 3,297–5,670 per room, still 100% persistent and 9/9 surveyed. Clouds stay persistent after leaving and further pulses.
- `qa-rooms.mjs` (50 checks) checks every room (HUD, map label, toast, counted points, persistence), the quality rebuild, modal-during-silence audio sync, the rhythm and release, and the built tables.

### 2. Room distinctness is proven on built rooms, not only planned data

- **Built records per room:** `Room` now carries `builtFeature`, `featureFallbackFrom` (`null` when the declared feature was built), `placedKits` (kit IDs actually placed, in order) and `builtSignature` = `WxH:shape:ceiling:carved:builtFeature`. `feature` keeps the declared value. `layoutSummary.roomList` and `debug.roomIdentities()` expose them; `qa-rooms` prints the built table.
- **Generation now guarantees a feasible, distinct build:**
  - `doorClearanceCells(rooms)` reserves the door cell and its wall-lateral neighbours instead of a 3×3 block around every doorway; small multi-door rooms no longer lose all floor space to door keep-outs.
  - `Placer` keeps `PROPS_KEEP_OPEN = 5` open cells in every room (`openCount > 5` for `canFit`), and optional anchors are filtered by `canFit`; echo hosts fall back to all theme hosts so the echo count is preserved.
  - `resolveRoomFeatures(grid, rooms, reserved, seedNum, rng)` runs after prop placement. `featureClaimCount` mirrors the claims of the seven feature builders and `fits()` requires a non-null claim count and at least one kit cell left after claims. If a declared feature is infeasible or leaves no kit space, the resolver picks another feasible feature in `FEATURE_PREFS` order with theme-preference scoring and a diversity pass, then re-derives the room identity. If no feasible feature exists, or fewer than six distinct features remain, it throws `GenerationError` and `generateLayout` retries with a deterministic sub-seed (up to 24 attempts); there is no infeasible escape hatch.
  - `deriveRoomIdentity` now enforces a unique base shell `WxH:shape:ceiling:carved` (feature excluded) in addition to unique full signature, seed, prop plan and event line.
  - `props.ts` tries the declared feature first, then the other features in `FEATURE_PREFS` order. If it must fall back, it records `featureFallbackFrom` rather than substituting silently. If no builder can place a feature (unreachable after generator feasibility), it records `builtFeature = null` (`none` in the signature) instead of claiming pillars. Kits are placed right after the feature (before poster and archive shelf) and recorded in `placedKits`; `builtSignature` is written from what was built.
- **Built table, BLACKWATER-01 (default seed; `kits` = placed kit IDs; `(n/m)` = placed/planned):**

| # | Room | Shell (WxH shape) | Built feature (declared) | Fallback | Kits | Ceiling | Built signature |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | Hydroponics | 7x6 waist | stairwell (stairwell) | — | `31` (2/2) | 4.71 | `7x6:waist:4.71:2,0;3,0;3,5:stairwell` |
| 1 | Staff Quarters | 8x4 alcove | flooded (flooded) | — | `302` (3/3) | 3.19 | `8x4:alcove:3.19:3,0;3,1;4,0;4,1:flooded` |
| 2 | Power & Bus | 4x5 alcove | deadend (deadend) | — | `42` (2/5) | 3.14 | `4x5:alcove:3.14:1,0;1,1;2,0;2,1:deadend` |
| 3 | Reliquary | 4x6 clipped | pillars (pillars) | — | `23` (2/3) | 4.66 | `4x6:clipped:4.66:0,0;3,5:pillars` |
| 4 | Bunk Room | 5x7 hall | deadend (deadend) | — | `0321` (4/4) | 3.17 | `5x7:hall:3.17::deadend` |
| 5 | Ward C | 5x4 l-wing | collapsed (collapsed) | — | `21` (2/4) | 3.51 | `5x4:l-wing:3.51:0,0;1,0;1,1:collapsed` |
| 6 | Sealed Archive | 4x6 hall | suspended (suspended) | — | `20` (2/2) | 3.52 | `4x6:hall:3.52::suspended` |
| 7 | Intake · Lift | 5x6 l-wing | catwalk (catwalk) | — | `32510` (5/5) | 4.59 | `5x6:l-wing:4.59:0,0;0,1;1,0;1,1:catwalk` |
| 8 | Cistern | 7x6 waist | collapsed (collapsed) | — | `0213` (4/4) | 3.48 | `7x6:waist:3.48:2,0;2,5;3,5:collapsed` |

- **Distinctness result and assertion:** BLACKWATER-01: 9/9 unique built signatures, 9/9 unique base shells, 9/9 unique placed kit sets, 7 distinct built features, 0 fallbacks. Extra seeds `NIGHT-SHIFT-99` and `AUDIT-777`: each 9/9 unique built signatures, base shells and placed kit sets, 7 distinct built features, 0 fallbacks. `qa-rooms.mjs` requires all of these: `kitSets.size === 9` on the default seed (previously `>= 7`), `kits === 9` in the extra-seed pass condition (previously logged only), and at least six distinct built features on every seed.
- **Tests:** `tests/generator.test.ts` has 7 tests. The overclaiming test was renamed to what it really tests: "gives every room a unique seed, signature, prop plan and event line, with varied shapes, features, heights and atmospheres" (150 seeds; now also asserts unique base shells; observed averages 4.84 shapes, 7.00 features, 8.82 ceilings). A new test, "keeps every planned feature buildable and keeps floor space free for props over 150 seeds", asserts `featureClaimCount` is non-null for every room and at least one kit cell remains free after feature claims (observed minimum 1). `tests/props.test.ts` (2 tests) drives the real `buildProps` in Node with a minimal canvas stub for wall labels. It forces a real builder failure: a hydro room is copied with declared feature `catwalk` and ceiling 3.20 (catwalk needs ceiling >= 4.02), so `featCatwalk` returns false. The test asserts `featureFallbackFrom === 'catwalk'`, `builtFeature === 'flooded'` and `builtSignature` ending in `:flooded`. It then builds the same copied layout with `flooded` declared directly and asserts that every merged geometry bucket (vertex count and position digest) is identical, including the flooded glass water sheet; the recorded feature and signature therefore describe the geometry that was really placed. A second test clears all floor tiles of a room and asserts that when no builder can place geometry, `builtFeature` is `null` and the signature ends in `:none`. The browser `qa-rooms` check proves the built rooms on three real seeds: for every room the built feature matches the declared feature or records `featureFallbackFrom`; the signature uses the built feature; built signatures, base shells and placed kit sets are unique across all nine rooms (9/9 on each seed); and at least six distinct built features are present (7 observed on each seed).
- **Screenshots (retaken after the room build changes on bundle `index-D6McIIfY.js` and viewed; the final bundle `index-DF8Hf-_z.js` builds the identical BLACKWATER-01 table and differs only in strict generator rejection and the null-record guard):** `new-room-0..8-*.png` at 1152×648 high, each after a `q` pulse and `debug.viewRoom(id)`, each with its own room name in the header, toast and HUD as `· MEASURED`: #0 Hydroponics (teal stairwell with railing), #1 Staff Quarters (warm flooded dorm with lamp reflection), #2 Power & Bus (warm breaker box and lamp), #3 Reliquary (dim hazard-striped pillars), #4 Bunk Room (warm dead-end corridor with bunk sign), #5 Ward C (cyan-white collapsed wall with fallen beams), #6 Sealed Archive (suspended ceiling panels over the glowing core), #7 Intake · Lift (warm catwalk, ladder and desk), #8 Cistern (teal collapsed wall and wet floor). All 9 shots passed on vantage 0 with 0 logs.

### 3. Dread on the natural timer and one silence state

- `qa-dread.mjs` (new) opens the built page at 320×180 low with `adaptive=0&mute=1&seed=BLACKWATER-01`, clicks Start, sets `setTimeScale(3)` and never calls `debug.dreadNow()`: it waits for the real opening quiet to expire, then checks the real sequence quiet → build (Still glimpse at the edge of the beam) → silence (sim and audio) → exactly one hit → release → quiet.
- **Live run (`qa-dread-live.log`, 115 s, 11 PASS, 0 logs):** opening quiet with `nextScareIn` 39.3 s, `cycles 0`; quiet expires on its own into build at 45 s (build 6.81 s); Still glimpse seen at 49 s; silence at 54 s with `silence=true` and `audioSilence=true`; one hit `ghostGaze` at 56 s; release starts with 49.9 s remaining, `audioSilence=false`, `nextScareIn=0`; release runs 50.1 sim s with 0 extra hits and ends in quiet at 109 s; next quiet schedules the next scare 38.1 s away; no hit during the following quiet (checked at 112 s, next scare 35.1 s away).
- **Local run (`qa-dread.log`, 118 s, 11 PASS, 0 logs):** opening quiet `nextScareIn` 40.2 s; quiet expires on its own into build at 45 s (build 6.81 s); Still glimpse seen at 48 s; silence at 54 s with `silence=true`, `audioSilence=true`; one hit `ghostGaze` at 56 s; release starts with 49.9 s remaining, `audioSilence=false`, `nextScareIn=0`; release runs 50.0 sim s with 0 extra hits and ends in quiet at 112 s; next scare 38.1 s away; no hit during the following quiet (checked at 115 s, next scare 35.0 s away).
- **One silence state for sim and audio:** `Audio` no longer owns a silence timer; `Audio.silence()` and `silenceUntil` are removed. Each frame `Game.updateAudio` passes `silence: this.dreadSilenceActive()` to `audio.update(dt, opts)`. `dreadSilenceActive()` is true only when a run is playing, no modal is open, the run is not dead, extracting or in chase, and either `dreadPhase === 'silence'` or an armed theme event waits for its 0.85 s gap. If a chase or modal interrupts a silence, the phase clocks freeze and `dreadSilenceActive()` goes false, so the audio duck releases; when play resumes the remaining silence is still in the one `dreadPhaseUntil` clock and the audio ducks again in step. `qa-rooms` checks this modal case (`silence audioSilence=false` with the modal open, `true` again after close).
- **Dead code removed:** `dreadBusyFrozen` re-arm, duplicate `dreadLastKind` (now uses `lastScareKind`), the dead `nextScareAt = dreadPhaseUntil` assignment in `fireDreadHit`, and the dead audio silence fields. `snapshot().dread.nextScareIn` is 0 unless the phase is quiet; `debug.dread()` reports `phaseRemaining` and `audioSilence`.

### 4. Production hygiene, docs and evidence

- **QA hooks out of the main bundle:** `installTestHooks`, the camera solver `debugViewRoom`, `debugTeleportTo`, `debugStandAndFace`, `debugLookAt`, `debugPlaceStillAhead`, `debugCollectEchoSilent` and `debugCollectNoteSilent` moved from `game.ts` to `game/src/game/qa.ts` (694 lines). `Game.init` loads it only when `new URLSearchParams(window.location.search).get('qa') === '1'`: `void import('./qa').then((m) => m.installQaHooks(this))`. Vite emits the lazy chunk `qa-C1yNuCeh.js`. `harness.mjs` appends `qa=1` for QA runs. `qa-hub.mjs` opens the live game without `qa=1` and asserts that `window.__LR` is undefined and that no `qa-*.js` chunk is requested (15 checks total, local and live).
- **Dead code removed:** unused `geometryAreaInRegion` export in `geometry.ts`; two copied `0.42` wall paddings in `world.ts` replaced by `ROOM_SURVEY_PAD`; dead dread/audio fields listed above.
- **Docs corrected:** this root-cause section is rewritten from the old code at `a4bb5dd`; `game.ts` survey comment now gives the real 5-tile (about 16 m) reach limit; `TECHNICAL_PLAN.md` hook section describes `?qa=1` and the lazy `qa.ts` chunk, its outdated `countInRect()`/`primeRect()` survey description is replaced with the World-owned survey, and all script names in the docs match files in `game/scripts/` (`qa-dread.mjs` added).

### Honest limits of this pass

- Built distinctness is asserted in the browser for three seeds (BLACKWATER-01, NIGHT-SHIFT-99, AUDIT-777) and in Node for feasibility over 150 seeds; it is not asserted in Node for all 600 generator seeds because those 600-seed checks cover generator data only, not built props (the forced-failure fallback test does run the real `buildProps` in Node with a small canvas stub).
- `featureClaimCount` in `generator.ts` mirrors the claims of the seven builders in `props.ts`. A change to a builder's footprint must update the mirror; the 150-seed feasibility test and the 3-seed browser check would catch a mismatch.
- Normal seeds still build 0 fallbacks (generator feasibility prevents them). The fallback branch is now proven deterministically by `tests/props.test.ts` through the real `buildProps` on a copied layout with a minimal canvas stub, for one forced substitution (`catwalk` -> `flooded` at ceiling 3.20) and the all-fail (`none`) case; it does not try a second substitution pair. The test runs in the normal `vitest` suite, outside the browser and without QA hooks, and does not change live game rules.
- `qa-dread.mjs` runs on SwiftShader at 320×180 low with time scale 3 and covers one full cycle per run. Audio silence is verified as state (`audioSilence`), not by ear.
- The QA chunk is published and `?qa=1` still unlocks hooks on the live site; the hooks are excluded from normal play, not access-controlled.

## Room coverage, room identity and dread pass (previous pass; superseded by the section above)

Final bundle: `assets/index-HR-MbbIh.js` (913.0 kB) and `assets/index-BBRWMhX2.css` (46.37 kB). Source commits `7f2bbcb` then `4339149` on the work branch (this report update follows them); published to `gh-pages` as `8d82eeb` then `a1270ee`; live URL `https://qynl.github.io/GamesFreebuff/last-return/` serves the final bundle (verified `assets/index-HR-MbbIh.js` 200 and hub 200 with five cards). All local checks below ran on this build; `qa-rooms` (40 PASS) and `qa-hub` (13 PASS) also ran against the live URL (`qa-rooms-live.log`, `qa-hub-live.log`, 0 console logs).

| Check | Result |
| --- | --- |
| `tsc --noEmit` + `vite build` | clean; `index-HR-MbbIh.js` 913.0 kB |
| `npx vitest run` (`tests/generator.test.ts`) | 6 / 6 passed |
| `qa-core.mjs` | 34 PASS, 0 FAIL, 0 console logs |
| `qa-ui.mjs` | 25 PASS, 0 FAIL, 0 logs; quality rebuild low 29,376 → high 58,045 points (ratio 1.98) |
| `qa-still.mjs` | 12 PASS, 0 FAIL, 0 logs |
| `qa-mobile.mjs` | 11 PASS, 0 FAIL, 0 logs |
| `qa-scan.mjs` | 24 PASS, 0 FAIL, 0 logs |
| `qa-rooms.mjs` (new) | 40 PASS, 0 FAIL, 0 logs; all 9 rooms measured, dense, persistent, HUD + map label, toast names the current room, edge-of-beam peek, quiet release |
| `qa-rooms.mjs` on live URL | 40 PASS, 0 FAIL, 0 logs (`qa-rooms-live.log`) |
| `qa-hub.mjs` on live URL | 13 PASS, 0 FAIL, 0 logs; hub lists five games, LAST RETURN card opens `/last-return/` (`qa-hub-live.log`) |

### 1. Every room is measured by the LiDAR scanner

- **Root cause (old code at `a4bb5dd`):** `updateRooms` checked only the room under the player's feet and mapped it only while a LiDAR pulse was still active (`lidar.pulse.active`, pulse origin within 30 m of the player) or after 4.2 s of standing in that room. Rooms the player passed near, entered briefly or pulsed toward from a doorway never mapped. Also, `markRoomSurveyed` used the non-persistent `primeRect`, so mapped points decayed back down, and point sampling was global, so small rooms got a thin share of the cloud.
- **Fix:** `pulse()` now calls `surveyReachableRooms(player, 5)`: a walkable BFS through doors and corridors (5 tiles ≈ 16 m), so the current room always maps and adjacent rooms map through open doorways. The room under the player gets the toast, comms line and scanner chirp; other reached rooms are stored silently and summarised in one `+N ADJACENT ROOMS MAPPED` line, so the toast never names a neighbour as the current room. `markRoomSurveyed` calls `world.surveyRoom(id)`, which marks the room rectangle (padded 0.42 m) as seen and sets a new per-point `aPersist` flag. Persistent points never decay and are restored after a quality rebuild (`World.surveyedRooms`). HUD, map labels, the map count and the modal all read the same `surveyedRooms` set.
- **Spatial cloud budget:** low 34k / medium 48k / high 68k / ultra 92k points; 84% is split across rooms (72% area share + 28% equal share) with each room sampled from its own geometry bucket by region-filtered `sampleGeometryPoints`; 16% covers corridors. Low-tier measured counts from `qa-rooms`: Hydroponics 4,128; Staff Quarters 3,802; Power & Bus 2,314; Reliquary 2,706; Bunk Room 3,478; Ward C 2,344; Sealed Archive 3,161; Intake · Lift 3,205; Cistern 3,753 — every point persistent. After a low → medium rebuild: 3,273–5,791 per room, still 100% persistent.
- **Automated check:** `game/scripts/qa-rooms.mjs` pulses inside unmapped rooms until all 9 map (7 first mapped by their own pulse, 2 by pulse reach), then, for every room, teleports in, fires a real `q` key pulse and asserts: mapped, ≥1,500 points with ≥95% persistent, HUD `NAME · MEASURED` (not UNMEASURED), map label `NAME`, and `surveyedRooms` contains the room. Every first pulse also checks the visible `#toast` text: it must show the room under the player (`NAME · MEASURED`), never a neighbour. It then checks that the clouds survive leaving and firing another pulse, and survive a quality change (low → medium → low) via `debug.setQuality`. Measured point counts are printed as a table.
- **Feedback fix after review:** an earlier build of this pass let a pulse report whichever newly mapped room sorted first, so `POWER & BUS`, `RELIQUARY` and `BUNK ROOM` screenshots showed another room's toast. Now only the room under the player produces the toast, scanner line and chirp; other rooms reached through doorways are stored silently and summarised in one `+N ADJACENT ROOMS MAPPED` scanner line. All nine screenshots were retaken and reviewed on the final bundle and each shows its own room name in the toast, header and top label.

### 2. Room identity (no two rooms alike)

- Every room gets its own `layoutSeed`, geometry `signature` (`WxH:shape:feature:ceiling:carved cells`), prop plan (`theme:count:kit subset`), authored event line and caption, carved footprint (`hall`, `clipped`, `l-wing`, `alcove`, `waist`), structural feature (`pillars`, `suspended`, `flooded`, `catwalk`, `stairwell`, `collapsed`, `deadend`), feature-banded ceiling height, fog colour and density, colour grade and lamp scale. Seeds, signatures, prop plans and event lines are unique within a site (`applyRoomIdentity` throws `GenerationError('room identity collision')` on a duplicate and the generator retries); the generator guarantees at least 4 distinct shapes and 6 distinct features per site. Shapes and features may repeat across rooms; BLACKWATER-01 has 5 shapes, 7 features and 9 distinct ceilings, fog setups and grades.
- **Scope of the guarantee (superseded above: built records are stored and tested now):** in that pass, uniqueness was enforced only on the declared data (seed, signature, event line, planned kit subset). `buildProps` may place fewer kits than planned when a room has few free floor cells, and a feature builder that cannot fit its geometry falls back to pillars; placed kit subsets and built features are not separately recorded or tested. On BLACKWATER-01 the screenshots show each room's declared feature in frame (catwalk, flooded floor, dead end, pillars, stairwell, collapsed wall, suspended ceiling).
- `tests/generator.test.ts` adds a 150-seed uniqueness test and a BLACKWATER-01 room-table test (6 tests total). Over 200 seeds: 4.84 shapes, 7.00 features, 8.77 distinct ceilings, 8.67 distinct fog colours on average.
- `props.ts` builds per-cell ceilings and door lintels, runs per-room seeded `buildProps` with planned kit subsets, and adds seven feature builders. `lore.ts` has four unique event lines per theme and two captions per feature.
- BLACKWATER-01: #0 Hydroponics (hydro, waist, catwalk, h 4.71); #1 Staff Quarters (dorm, alcove, flooded, h 3.11); #2 Power & Bus (utility, alcove, deadend, h 3.29); #3 Reliquary (chapel, clipped, pillars, h 4.45); #4 Bunk Room (dorm, hall, stairwell, h 4.22); #5 Ward C (lab, l-wing, collapsed, h 3.51); #6 Sealed Archive (chapel, hall, suspended, h 3.48); #7 Intake · Lift (intake, l-wing, catwalk, h 4.59); #8 Cistern (hydro, waist, collapsed, h 3.74).
- **Screenshots (reviewed):** `evidence/last-return/new-room-0..8-*.png` (1152×648, high, each taken after a `q` pulse with `debug.viewRoom(id)`, HUD showing `· MEASURED`). Visual result: teal catwalk hydroponics; warm flooded dorm with lamp pool on the wet floor; warm breaker utility; amber pillar chapel; dark stairwell bunk room; cyan-white lab; suspended-ceiling archive with a glowing core; warm intake with lift frame, ladder and crates; green flooded cistern. All nine differ in structure, palette and atmosphere. `qa-room-shots.mjs` checks central-frame luminance and retries with the next ranked vantage when a frame is black (Cistern: attempt 0 luminance 2.19 → attempt 1 succeeded, luminance 32.98).
- Every room keeps one dim practical lamp (extra lamps ~50% and flicker; non-start first lamps flicker more) so its palette reads while darkness stays the default. Tall intake lamp brightened slightly.

### 3. Dread instead of constant random jump scares

- Tension director (`game.ts`): quiet (long) → build (6.5–9.5 s) → silence (1.05–1.45 s, audio ducked) → hit (exactly one scare drawn from the 9-kind shuffle bag) → release (38–62 s) → quiet. First quiet stretch is 32–48 s. Theme events fire only on a room's first visit, inside quiet beats, after a 0.85 s silence.
- During build the Still peeks at the edge of the beam (`forceGlimpse(..., {edge:true})`) and is dismissed at the hit. No random scan-reveal ghost, no random whisper loop.
- Audio: sub-bass dread bed, silence ducking, room-tone density per room, distant metal, breath and drip; drone/wind/heartbeat follow dread. Torch: tighter and warmer (intensity 128, cone 0.46 rad, penumbra 0.62, reach 5.6 m) with breathing modulation; beam-aware dust shader flares motes inside the cone. Post FX adds a room-tint uniform, vignette 0.46 and grain 0.05.
- `qa-rooms.mjs` rhythm checks: opening phase `quiet`, next scare 33.9–44.0 s away, zero cycles; `debug.dreadNow()` collapses the quiet stretch and the normal update path takes over: `build` (9.37 s) with the Still peeking at the edge of the beam (`still.glimpse` seen) → `silence` (1.16 s remaining) → `release` with one hit (`lightKill`) → next scare 92.5 s away. After 2 more sim seconds in release, cycles and hit kind are unchanged (no second hit). (Superseded: that audio re-arm timer was later removed; the current single silence state is described in the latest section.) The next quiet length is chosen when release ends.

### New evidence files

`new-room-0-hydroponics.png`, `new-room-1-staff-quarters.png`, `new-room-2-power-bus.png`, `new-room-3-reliquary.png`, `new-room-4-bunk-room.png`, `new-room-5-ward-c.png`, `new-room-6-sealed-archive.png`, `new-room-7-intake-lift.png`, `new-room-8-cistern.png`, `qa-rooms.log`, `qa-rooms-live.log`, `qa-hub-live.log`, plus refreshed `qa-core.log`, `qa-ui.log`, `qa-still.log`, `qa-mobile.log`, `qa-scan.log`.

## Final Still / scanner / scare pass (superseded in part by the section above)

Final bundle: `assets/index-D-h8CSZa.js` (876.03 kB, 240.02 kB gzip) and `assets/index-BBRWMhX2.css` (46.37 kB, 10.50 kB gzip). All checks and captures in this section ran against this bundle. An earlier build of this pass, `index-BDdkUOfT.js`, was published as `f8b9521`; the follow-up fixes below rebuilt the bundle and were published again.

### What changed

- **Still model:** the head SDF was rebuilt for a low skull-like cranium, heavy overhanging brow, deep eye sockets, a nasal cavity, sunken cheeks, a wide torn mouth cavity and a hanging lower jaw; the body is gaunter with a scoliotic spine, five uneven rib pairs, clavicles, hip bones, joint creases and separate radius/ulna ridges. **Follow-up fix:** the eyes were recessed (z 0.058 / 0.055, radii 0.0164 / 0.0138) and made dull so strong frontal light cannot turn them into white rings. The sclera is dark matte (`0x0d1110`, roughness 0.86, emissive 0.05) and the cloudy iris is low-gloss (`0x2a3530`, roughness 0.6, emissive 0.07–0.26); the earlier lighter sclera and glossy iris produced bright ping-pong-ball eyes in the jumpscare frame. Teeth are dull ivory (`0x7a7259`, roughness 0.62), gums dark red-brown (`0x3a1e1e`, roughness 0.78) and the tongue is matte (`0x341b1c`, roughness 0.8). The surface cloud is 2,000 points of 0.02 size at a lower per-point alpha, and the world Still's cloud, rim and cloud-level values were rebalanced so it reads in both dark and lit rooms. The rig exports `STILL_METRICS`, used by the jumpscare IK so the claw reach matches the longer arms. The jumpscare key light is warm `0xffe0bf` at 2.0, moved higher and further out (`0.55, 3.32, 1.2`), the rim is 1.5, cloud 0.12 + 0.1 e, body emissive 0.03 + 0.05 e and eye emissive 0.05 + 0.04 e; the first jumpscare build used a 3.8 front key that blew out the eyes and maw. The right claw target now starts wider so it clears the cheek during the lunge.
- **LiDAR:** point budgets in that pass were low 24k / medium 40k / high 62k / ultra 88k (later raised to the final low 34k / medium 48k / high 68k / ultra 92k); pulse radius 42 m and duration 1.08 s; scanned points persist and decay slowly; a forward scan fan builds a measured surface in front of the lens between pulses. A density gain (`uGain`) lowers per-point brightness as the point count rises, so high tiers do not white out. Rooms are tracked as measured/unmeasured: a pulse inside a room (or staying in it for 4.2 s) marks it mapped, fast-primes its points and fires a scanner comms line with the return count. The HUD shows `· MEASURED` / `· UNMEASURED`; the map names mapped rooms and shows `UNMEASURED` for the rest; the modal reports `x / 9 measured`.
- **Scares:** the random-only ambient scare is replaced by a shuffle-bag of nine distinct kinds (blackout, lamp kill, ahead ghost, gaze ghost, rush, whisper sweep, scripted Still apparition, HUD ghost, footsteps behind). A full cycle draws all nine kinds once when each can fire; a kind that cannot fire goes back into the bag for a later cycle, a refilled bag keeps the last-fired kind off its first draw, and the fallback sets `lastScareKind`. Each room theme has a one-shot event on first visit (intercom + gaze ghost, three knocks + stand ghost, lamp flicker + rustle + crouched ghost, music box + lamp kill + gaze ghost, whisper + stinger + gaze ghost + glitch, steam + knock + rush ghost). A scripted apparition (`StillEntity.forceGlimpse`) appears in view, stays while stared at and dissolves when a pulse lands or attention breaks. New synthesized cues: knock, music box, steam, rustle, intercom crackle, footsteps behind, scan lock, glimpse out. `World.blackout()` darks lamps for a short window.

### Final checks (all 0 console errors/warnings)

| Check | Result |
| --- | --- |
| `npm test` | 4 / 4 tests pass (9 rooms, 6 themes, generator statistics) |
| `npm run typecheck` | Pass, 0 errors |
| `npm run build` | Pass, bundle above |
| `qa-core.mjs` | 34 / 34 pass (`qa-core.log`) |
| `qa-still.mjs` | 12 / 12 pass (`qa-still.log`) |
| `qa-ui.mjs` | 25 / 25 pass (`qa-ui.log`; low 22,393 → high 53,092 points on a quality switch) |
| `qa-mobile.mjs` | 11 / 11 pass (`qa-mobile.log`) |
| `qa-scan.mjs` | 24 / 24 pass (`qa-scan.log`): start room measured and HUD `· MEASURED`; after a pulse in Hydroponics the HUD reads `HYDROPONICS · MEASURED` and the pulse is active; pulses map the hydro and chapel rooms; map lists 3 / 9 measured; `debug.mapLabels()` returns `UNMEASURED` for the 6 unmapped rooms and room names for the 3 mapped rooms; `surveyAll` maps 9 / 9; blackout; all six theme events; apparition holds while observed and dissolves under a pulse; a full bag draws 9 distinct kinds with 0 immediate repeats; new sound triggers respond |
| `bench.mjs` | Completed, 0 console issues (`bench.json`) |
| `qa-hub.mjs` (local `.live` on :4174 and live `qynl.github.io/GamesFreebuff`) | 13 / 13 each (`qa-hub-local.log`, `qa-hub-live.log`), 0 console entries; five cards, HADAL preserved, LAST RETURN fifth, card → `/last-return/`, game boots live, live title populated, hub images loaded, no overflow on desktop or mobile |

`qa-scan.mjs` is new in this pass and exercises the scanner survey, room mapping, apparition and scare-bag contracts; it uses debug hooks (`surveyAll`, `forceGlimpse`, `themeEvent`, `nextScare`, `mapLabels`, `clearGhosts`) and real `q` key presses. `mapRoomLabel()` is shared by the map drawing loop and `mapLabels()`, so the test checks the label decision, not the canvas pixels. The 72% first-visit theme-event roll and the 11–23 s ambient timer are not driven end to end by an automated test; the suite calls the event and scare functions directly.

### Bench (SwiftShader, `?adaptive=0`)

| Tier | Viewport | Frames in 4 s | Avg frame | p95 frame | Draw calls | Triangles | World points |
| --- | --- | --- | --- | --- | --- | --- | --- |
| low | 960 x 540 | 11 | 393.15 ms | 816.7 ms | 91 | 71,135 | 22,467 |
| medium | 1280 x 720 | 7 | 632.4 ms | 1450 ms | 91 | 71,135 | 35,309 |
| high | 1280 x 720 | 4 | 1230.7 ms | 1633.3 ms | 280 | 223,318 | 53,245 |

High is slower than the previous pass on this CPU renderer (53k points instead of 30k); this is not a real-GPU measurement.

### Evidence recaptured and viewed on the final bundle

- `after-corridor.png` (high 1280 x 720): intake/corridor, measured floor and wall points, wet reflection, `INTAKE · LIFT · MEASURED`.
- `after-still-mid.png` (high, 4.9 m): a thin skeletal cyan figure with a skull-like head and pale open maw standing in the dim intake room (passed on `try 1` at 1.62 MB, 07:40).
- `after-still-close.png` (high, 2.9 m, chase, chase glitch cleared): gaunt pale ribbed body with long arms and fingers, skull-like face with dark sockets and an open toothed maw, and a fine cyan point shroud; no white-out.
- `after-jumpscare.png` (high, held progress 0.42): pale skull-like face, dark sunken sockets with dim wet eyes, an open maw with dull ivory teeth and dark red gums, both claws clear of the face, glitch rows, chromatic fringing and the red frame caption. The upper gum still catches the warm key as a reddish-orange bar.
- `after-pulse-hydro.png` and `after-pulse-chapel.png` (high, final bundle): pulse wavefront plus measured walls in two different themed rooms, HUD `HYDROPONICS · MEASURED` and `RELIQUARY · MEASURED`. They were recaptured after the `uGain` fix (the first high-tier captures were white-outs) and again on the final bundle.
- `after-map.png` (high, final bundle): Reliquary, Hydroponics and Intake · Lift named; six rooms `UNMEASURED`; `3 / 9 measured`.
- `after-glimpse.png` (high, final bundle): the Still standing in the Staff Quarters doorway as a cyan point-cloud apparition; HUD `STAFF QUARTERS · UNMEASURED`.
- `after-theme-dorm.png` (high, final bundle): Staff Quarters with two pale point-cloud apparitions and the `A LULLABY FROM THE EMPTY BUNKS` toast.
- `50-locker.png`, `51-still.png`, `52-jumpscare.png` were regenerated by `qa-still` on the final bundle.
- `shots-realism.mjs` now passes a refreeze callback for the mid-range shot too; a cleared canvas at 937 kB was replaced by a 1.39 MB frame on try 2.

### Live publication (final pass)

- `gh-pages` remote tip after this pass: `970b797` ("LAST RETURN: dull Still eyes and jumpscare lighting, scare bag and scan QA fixes"). It sits on `f8b9521` (the first build of this pass), which sits on the newest HADAL rebuild `54079bd` (which had landed on top of the previous LAST RETURN tip `7bb6743`); `.live` was fast-forwarded onto `54079bd`, the builds were copied into `last-return/`, committed as `f8b9521` and then `970b797`, and pushed without force. HADAL and the other four games are preserved.
- Working branch `freebuff/926e0463f7ed8990bc25a451` commits: `702cd3a` (first pass), `ac1f565` (live record), `a23d6e3` (follow-up fixes, bench, evidence and docs; this report update follows it).
- Live checks after the second push: hub `https://qynl.github.io/GamesFreebuff/` HTTP 200, game `https://qynl.github.io/GamesFreebuff/last-return/` HTTP 200, `/last-return/index.html` references `assets/index-D-h8CSZa.js` and `assets/index-BBRWMhX2.css`, both HTTP 200.
- `qa-hub-live.log`: 13 / 13 checks, 0 console entries on the live site; `60-hub-desktop.png`, `61-live-title.png` and `62-hub-mobile.png` were recaptured from that live run. `qa-hub-local.log`: 13 / 13 on the staged `.live` tree at `970b797`.

### Honest gaps after this pass

- The Still is still a stylised procedural sculpt, not photoreal: the skull-like head is smooth on the crown, the teeth are simple pegs, hands/fingers are thin tubes, the body surface is soft clay at 0.015 m voxels, and the torso cloud covers some rib detail at close range. The jumpscare reads as a pale ghoul with a toothed maw, not a photoreal corpse, and the upper gum catches the warm key as a reddish bar. At mid distance the Still is mostly a cyan point silhouette with a pale face.
- `qa-scan.mjs` drives the theme events and scare kinds through functions and hooks; the first-visit 72% roll and the 11–23 s ambient timer were not exercised end to end by a script, and the pacing was not judged in a full human playthrough.
- The scare director is deterministic in variety (shuffle bag, theme events), but the scripted apparition and theme events were verified through hooks, not by a full human playthrough. Whether the pacing feels right over 8–15 minutes was not measured.
- Audio was not listened to; the new cues run without console errors only.
- High quality on SwiftShader is about 0.6 fps; real-GPU performance, phones and a 60 fps jumpscare were not verified.
- The map `UNMEASURED` text and the new HUD suffix were checked in high-quality captures and QA snapshots, not on a phone-sized viewport after this change (the mobile layout suite itself passes 11 / 11).

Everything below this section is the prior pass's record and keeps its own bundle names, counts and evidence; where it differs from this section, this section is current.

## Automated tests and build

| Check | Command | Result |
| --- | --- | --- |
| Generator + invariant tests | `cd game && npm test` | 4 tests pass (600 seeds, 200-seed statistics, determinism, grid invariants) |
| TypeScript | `cd game && npm run typecheck` | Pass, 0 errors |
| Production build | `cd game && npm run build` | Pass. `index-DYDehcPt.js` is 858.61 kB (231.16 kB gzip), `index-BBRWMhX2.css` is 46.38 kB (10.39 kB gzip); assets use relative paths |
| Browser console | All Playwright scripts | 0 errors and 0 warnings. `harness.mjs` records both `error` and `warning` console events; `qa-hub.mjs` now records both on desktop and mobile |

Generator statistics over 200 seeds: exactly 9 rooms, 6 themes on every seed, average 5.72 echoes, 7.80 field notes. Counts stay in range: echoes 5–6, notes 7–8, caches 3–4, lockers 5–8. Archive code is 4 digits.

## Scripted browser checks

All scripts launch headless Chromium with software WebGL2 (SwiftShader). Counts below match the saved logs.

| Script | Area | Result |
| --- | --- | --- |
| `scripts/qa-core.mjs` | Title button start, WASD, Q pulse, breaker hold, 3 beacon holds, lockdown, keypad wrong + correct code, archive, core, first echo, note, cache, map, pause/resume, lift hold, extraction, Last Return summary, rank, localStorage save | 34 / 34 checks pass (`qa-core.log`) |
| `scripts/qa-still.mjs` | Locker enter/exit, Still reveal, gaze freeze, pulse stun, chase + attack damage, in-engine jumpscare activation, zero-composure failure summary | 12 / 12 checks pass (`qa-still.log`), re-run after every Still / jumpscare model change including the final build |
| `scripts/qa-ui.mjs` | Boot overlay, boot/title case match, field manual, settings, dialog accessible name, Tab focus trap, accessibility settings, archive, seed rebuild, deep mode, pause → settings → quality switch → pause → resume, return to title, persistence | 25 / 25 checks pass (`qa-ui.log`) |
| `scripts/qa-mobile.mjs` | 390 × 844 coarse-pointer context: title, start, touch controls in viewport, touch controls exposed to assistive tech, touch pulse, touch map, panel width, overflow | 11 / 11 checks pass (`qa-mobile.log`) |
| `scripts/qa-hub.mjs` | Hub has 5 cards, FIVE WORLDS / 05 / 5 PLAYABLE copy, HADAL card preserved, LAST RETURN is the fifth card, all images loaded, LAST RETURN card navigates to `/last-return/`, game boots there, desktop and mobile no horizontal overflow | 13 / 13 checks pass on the staged tree (`qa-hub-local.log`) and 13 / 13 again on the published site (`qa-hub-live.log`) |
| `scripts/bench.mjs` | Frame-time and render-stat capture across low, medium, high | Completed, 0 console issues (`bench.json`) |
| `scripts/shots-realism.mjs before / after` | Before/after captures of a normal view, Still at mid range, Still at close range and the jumpscare frame at high 1280 x 720 | Completed, 0 console issues; final after run took 29-41 s per frame on SwiftShader; shots below 1.1 MB are retried with a refreeze (SwiftShader occasionally returns a cleared canvas that still holds the HUD) |
| `scripts/shots*.mjs` | Other visual capture sets | Completed, 0 console issues |

Earlier intermediate screenshots and scripts were pruned. `qa-still.mjs` writes `50-locker.png`, `51-still.png` and `52-jumpscare.png`; since the realism pass, `52-jumpscare.png` holds the in-engine scare at 42% progress (world Still deactivated, player moved to the open intake room, two real frames waited) so the captured frame shows the 3D creature rig plus the overlay. `31-locker.png`, `32-jumpscare.png`, `30-still.png` and `card-c.png` are pre-pass captures kept for history and show the old Still and the old 2D jumpscare portrait.

### What the hooks do and do not cover

The automated scripts are not a substitute for a full human playthrough. Their exact hook use:

- `qa-core.mjs` uses real keyboard input for WASD, Q pulse, E holds (breaker, beacons, core, note, cache, lift), map and pause keys, and clicks the title start button. It uses `window.__LR.teleportTo()` to move between objectives, `keypadKey()` to enter keypad digits, `modalAction('pause-resume')` to resume, and `debug.collectEchoes(99)` to raise the echo count for the Last Return ending. Only the first echo is recovered with a real E press, so collecting five echoes one by one in normal play, the archive-only code note path and the locker entry rule are not covered end to end by this script.
- `qa-still.mjs` uses real E presses for locker enter/exit and checks gaze freeze, pulse stun, attack damage, jumpscare activation and failure summary. It uses debug hooks to complete the breaker and two beacons, activate and place the Still, set composure, trigger the attack scare, and (for the screenshot only) `teleportTo('spawn')` and `debug.holdScare(0.42)` to hold the in-engine jumpscare frame. The gaze-freeze, stun, attack-damage, retreat and failure checks were re-run after the Still model change and still pass. `debug.freezeSim(true/false)` and `debug.holdScare(progress|null)` were added in this pass for reliable evidence capture on the slow software renderer; neither hook is used by normal play.
- `qa-ui.mjs`, `qa-mobile.mjs` and `qa-hub.mjs` use real clicks, keys, typing and touch taps for the controls they test.

## Findings fixed during verification

1. Static world was empty because the bucket merge loop used `Object.keys(Map)`; changed to iterate map entries. Static geometry is 39,800 triangles on the test seed.
2. The LiDAR depth pass sampled a composer depth texture that was not the depth buffer used by `RenderPass`; now it samples `composer.readBuffer.depthTexture` each frame, removing WebGL feedback-loop warnings.
3. Wrong keypad codes did not clear the display, blocking the next correct entry; `keypadResult()` now clears after every attempt.
4. Lighting was too dark and dust particles rendered as square sprites; torch/lamp intensities, exposure, soft particle textures and torch shadows were tuned.
5. Locker overlay showed bright bands and HUD overlap; redesign uses a dark slatted interior and dims the HUD while hidden.
6. High-quality SSAO crushed the image; occlusion is softened to contact-shadow weight.
7. Jumpscare image blended away under `mix-blend-mode: screen`; switched to normal blending with brighter grade.
8. Mobile HUD overlapped touch buttons; collectibles and comms were moved above the control zone, and a touch-only footer hint was added.
9. Remote `gh-pages` had advanced with two HADAL commits while this work was in progress. The hub update was re-applied on top of `3f02232`: HADAL and all earlier files are kept, and LAST RETURN is added as a fifth card in a 3 + 2 centred grid (FIVE WORLDS, 05 GAMES, 5 PLAYABLE).
10. The forced jumpscare capture timed out of its overlay before the slow software renderer produced a frame; the capture script now holds the overlay open so the evidence frame shows the real portrait.
11. Changing quality mid-run only switched post-processing and reflector visibility. `World.setQuality()` now resamples the point cloud from the stored bucket geometries at the new budget, and `applySettings()` rebuilds the dust/ghost atmosphere in place. `qa-ui` verifies a low → high switch during pause changes both `world.points` and `render.points` (12,173 → 30,393 points).
12. The boot overlay hard-coded `CASE 04` while the title showed the seed-derived case. The boot label now uses the generated case number (`CASE 08` for `NIGHT-SHIFT-99`).
13. Touch controls stayed `aria-hidden="true"` while visible; the attribute now toggles with visibility. Dialogs now get an `aria-label` from their title and a Tab focus trap inside `#modal-panel`.
14. The merged hub used `GITHUB ↗`, which rendered as a missing-glyph box on this machine. The link now reads `GITHUB`.
15. `qa-still.mjs` wrote stale screenshot names and used the removed `on` class; fixed. `harness.mjs` no longer hard-codes the VM sysroot when `/tmp/lr-sysroot` or `/tmp/lr-fonts.conf` is absent and accepts `LR_LD_LIBRARY_PATH` / `LR_FONTCONFIG_FILE`.
16. **Still realism pass.** The old Still was a blocky capsule mannequin with glowing pinprick eyes. It is replaced by `src/game/stillModel.ts`, a shared procedural rig: gaunt asymmetric anatomy (skull, brow, nose, cheekbones, sockets, teeth, hinged jaw, crooked neck, ribcage, waist, pelvis, long-fingered hands, splayed feet, one arm longer than the other), procedural mottled skin albedo/bump maps, a matte wet-sheen `MeshPhysicalMaterial` with vertex noise and a fresnel cyan rim injected into the shader, recessed wet eyeballs with emissive irises and black pupils, and additive point-cloud shimmer attached to every limb. Both the world `StillEntity` and the jumpscare rig call `createStillRig(seed)`. The Still's AI, freeze, stun, locker, attack and retreat logic was not changed; `qa-still` re-verified all 12 checks after the change.
17. **Jumpscare realism pass.** The 2D canvas face (`makeScareDataUrl`, `#js-img`, `scare.jpg` fallback) was deleted. The jumpscare is now the creature rig placed in camera space with analytic two-bone IK arms clawing in from both sides, a held snarl, camera jitter, a 4.5 degree FOV punch and two local point lights. `#jumpscare` is a transparent overlay: corner-bracket frame, hard top/bottom bars, scanlines, vignette and `RETURN 041 // TOO CLOSE`; HUD, comms, touch and FX are hidden with `#app.scare-on`. `FinalGradeShader` gained `uScare`: radial breathing warp, slipping scan rows, red/cyan ghosting, interlace darkening and extra chromatic aberration. Actual attack calls `startJumpscare()`; the run ends with `stopJumpscare()`. Reduced-flashes mode lowers the grade strength and FOV punch and disables the CSS shake.
18. **Exposure and material tuning.** Early captures blew the creature out to white/silver under the 95 cd torch and the jumpscare key lights: the additive cloud, fresnel emissive and clearcoat/specular terms were reduced step by step (cloud alpha/size, rim multiplier, roughness/clearcoat, local jumpscare light intensities, torch dimmed to 3.5% during the scare) until both mid-range and close-range Still frames and the jumpscare frame kept visible form and shading.
19. **Evidence capture reliability.** At high quality SwiftShader takes ~30-40 s per screenshot, long enough for the Still to walk into the lens and for the camera to be attacked. `debug.freezeSim` pauses simulation while still rendering, `StillEntity.forcePlace` now writes the root transform immediately, and `shots-realism.mjs` waits two real frames before freezing. The jumpscare capture holds progress 0.42 via `debug.holdScare` with the world Still deactivated. `qa-still`'s `52-jumpscare.png` was first an occluded wall close-up; it now teleports to the open intake room before holding the scare.
20. **Light shafts and atmosphere.** The first torch cone read as a bright disc; the cone was widened and its alpha cut to roughly 3% peak, with rays/dust modulation in `makeBeamMaterial`. Dust motes were enlarged and brightened slightly, beacon lamps gained cyan volumetric cones when aligned, and the player camera gained a slow breathing sway/roll (suppressed by reduced motion).
21. **HADAL moved again on `gh-pages`.** Two HADAL commits (`f8d3942`, `1b23a94`) landed during this pass. The LAST RETURN live commit was rebased on top of `1b23a94` (`eaac2c9`), so HADAL's new build, card and hub are preserved; no force push.
22. **Review follow-up - Still finish and anatomy.** The first realism build still read as a glossy robot under the close torch: white specular blowout, clearcoat and sheen highlights, ball joints, a ball nose, a plate-like dark mouth and barely visible cloud. Changed: matte skin (`roughness` 0.72 -> 0.90, `specularIntensity` 0.32 -> 0.12, `clearcoat` 0.12 -> 0.03, `sheen` 0), lighter mottled albedo and stronger bump (0.085) so the form reads from diffuse light at 4.9 m, smaller temples/ears/nose, hidden torso shoulder balls under blended deltoid caps, larger ilium and thigh tops with gentler leg swing, eye whites that are dark and matte with smaller recessed glowing irises and pupils, a dark mouth cavity just proud of the lips with visible upper and lower teeth, larger/brighter cloud points (size 0.02, alpha up to 0.78, offset 0.015) and more of them. Jumpscare: key light 1.9, rim 2.9, rim uniform 0.9 + 0.3 e, eye emissive 1.25 + 0.55 e. A blank mid-range frame in the first re-capture came from screenshotting before the frozen frame was drawn; `shots-realism.mjs` now waits two more rendered frames after `freezeSim(true)` and the recapture is clean. All browser suites (core 34, Still 12, UI 25, mobile 11, hub local 13, live hub 13) and bench were re-run on the final build.
23. **Review follow-up - resources and jumpscare timing.** `StillRig.dispose()` now frees the merged geometries and the six rig materials; `StillEntity.dispose()` and `Game.disposeScareRig()` call it when a world or rig is torn down. The duplicate overlay fallback timer in `ui.ts` was removed, so `stopJumpscare()` is the only owner of the overlay close; before, the 1.5 s / 3.2 s fallback could hide the frame while the in-engine clock (capped at 0.25 s per frame) was still playing on slow renderers. Reduced motion now also scales the jumpscare grade to 25% and removes the CSS shake (previously only reduced flashes did).
24. **Continuous organic Still.** The merged-ellipsoid body was replaced in `stillModel.ts` by one implicit skin: a signed distance field (smooth-blended ellipsoids, tapered capsules, smooth subtractions for sockets, cheek hollows, mouth and nostrils) meshed with surface nets at 0.015 m voxels (80 x 192 x 30 samples, cached once per session and shared by the world Still and the jumpscare rig) and skinned to a 14-bone skeleton (torso, neck, head, jaw, arms, elbows, hands, legs, knees). Shoulders, neck, hips, elbows and knees are now fused soft tissue that bends with linear-blend skinning; there are no separate limb meshes or ball joints. Fingers, eyes (recessed wet sclera, glowing iris, pupil), teeth, gums, tongue and mouth interior are small bone-parented meshes; cloud points are generated from the body surface and parented to their dominant bone so the shimmer follows the deformation. Vertex colours bake SDF ambient occlusion into creases and sockets, a wet-patch roughness map adds glints, bump is 0.115, skin noise amplitude is up (0.014 / 0.005), and the limbs are leaner than the first SDF pass. `qa-still` re-verified freeze, stun, locker hide, attack, failure and jumpscare activation on the new rig; all 12 checks pass.
25. **Jumpscare flesh.** The jumpscare uses the same SDF head. The face is a continuous sculpt (cranium, brow, sunken sockets, cheekbones with hollows, blended nose, lips, mandible, chin) with a real mouth cavity between the lips; the lower jaw/chin vertices are weighted to the jaw bone, so opening the jaw stretches the cheeks and lips instead of splitting a mask plate, exposing a dark maw with irregular rounded teeth, gums and a tongue. The jumpscare adds asymmetric head-scale swelling (about 2%), a wider jaw drop (0.46 + 0.32 e), calmer key/rim lights (1.55 / 2.3) and lower eye glow (1.15 + 0.5 e) to keep the wet mottled skin readable instead of a blue wash.
26. **Evidence capture fixes.** High-quality SwiftShader screenshots occasionally returned a cleared canvas: a mostly black frame that still holds the DOM HUD and sometimes a sliver of the scene at one edge. The first 500 kB retry bar missed this (a broken dark frame weighed 909-948 kB), so `solidShot` in `shots-realism.mjs` now uses a 1.1 MB bar (solid high-quality frames measured 1.34-1.79 MB), retries up to 4 times, and for the frozen close frame runs a few live frames, reapplies `clearDread()` and freezes again before each retry, because a frozen simulation does not repaint after the first screenshot has consumed the WebGL buffer. The final captures passed on the first try and were viewed.
28. **Review follow-up - clean close evidence, softer joints, tighter hands.** `debug.clearDread()` in the first SDF build only reset `fear/glitch/forcedGlitch/screenFlash` fields; because `updateGrade()` only runs in a simulated frame and the capture froze simulation in the same tick, the post shader kept the stale chase glitch and the close evidence frame still had slipped horizontal rows across the wrists, hips, knees and doorway. `clearDread()` now calls `updateGrade(0, 0)` so the grade uniforms are written immediately; the recaptured `after-still-close.png` has no glitch slices or grain spikes. The skin material was also softened (`specularIntensity` 0.22 -> 0.12, `clearcoat` 0, rougher dry base in the roughness map, smaller patella bump) so specular hotspots on shoulders, elbows, hips and knees no longer read as shiny pivot pins at mid range, and the palms/knuckles/wrist were slimmed with narrower finger spacing so hands read less like slabs. Dead code from the first SDF pass (`HEAD_SUB_CAPS`, unused cloud weight) was removed. The full suite was re-run on the final bundle `index-CQ89e9pI.js`: unit 4/4, typecheck, build, core 34/34, Still 12/12, UI 25/25, mobile 11/11, hub local 13/13, live hub 13/13, bench, all with 0 console entries; `after-*` and `qa-still` screenshots were re-captured from that bundle and viewed.
29. **Final anatomy and exposure polish.** The two shoulder ellipsoids were reduced, moved inward and down, the trapezius caps pulled in to meet them, and a deltoid ellipsoid added at the top of each arm, with the torso-to-arm smooth union widened from 0.045 to 0.08. On the shoulder line the neck now slopes through the trapezius into the arm with no ball cap or crease ring. The skin base colour was darkened from `0xa9b0a9` to `0x7f8882` and the torch shadow `normalBias` raised from 0.035 to 0.05, so the torch-lit close figure stays dark grey-green instead of chalk white; dead material settings (`sheen`, `clearcoatRoughness` with `clearcoat: 0`) were removed. `shots-realism.mjs` now places the close Still in `chase` state and waits 0.7 s before freezing, so the close evidence frame catches a stride (arm swing, bent knee, one leg forward) and shows the fused skin bending rather than a rest pose. Every suite was re-run on the final bundle `index-DYDehcPt.js` (unit 4/4, typecheck, build, core 34/34, Still 12/12, UI 25/25, mobile 11/11, hub local 13/13, live hub 13/13, bench) with 0 console entries, and the evidence frames were re-captured and viewed.
27. **Skeleton plumbing.** `solveArmIK` now takes `THREE.Object3D`; the jumpscare's torso-space IK target subtracts the torso bone position (the torso bone sits at the waist now rather than at the root) and uses the new arm lengths (right 0.67 / 0.67, left 0.63 / 0.65). `stopJumpscare()` resets the head scale.

## Performance evidence (software renderer only)

From `evidence/last-return/bench.json`. Renderer: `ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver)`. `?adaptive=0` used so render scale stayed at 1.0. These numbers are CPU renderer regression data and must not be read as real-GPU frame rates.

| Tier | Viewport | Frames in 4 s | Avg frame | p95 frame | Draw calls | Triangles | World points |
| --- | --- | --- | --- | --- | --- | --- | --- |
| low | 960 x 540 | 8 | 510.2 ms | 966.5 ms | 83 | 71,471 | 12,189 |
| medium | 1280 x 720 | 6 | 879.0 ms | 1749.9 ms | 83 | 71,471 | 19,234 |
| high | 1280 x 720 | 6 | 718.0 ms | 1691.7 ms | 254 | 223,990 | 30,460 |

The triangle counts include the torch shadow pass; high also includes the wet-floor reflector and SSAO normal pass. Console issues: 0. The Still and jumpscare rigs are inactive during the bench run, so draw calls, triangles and world points are identical to the pre-pass baseline (82/82/250 -> 83/83/254 calls: one torch cone plus hidden beacon cones; 71,255 -> 71,471 and 223,126 -> 223,990 triangles). The SDF Still and jumpscare meshes are cached/hidden and do not add draw calls in the bench scene.

Software-renderer variance: across seven bench runs during this pass the averages ranged low 286-510 ms, medium 790-1,013 ms, high 718-1,526 ms (4 s windows of 3-8 frames; shared CPU load on this VM swings tier averages by 40% or more between runs, and the last run was the fastest for high). The pre-pass baseline was low 399.7 ms, medium 841.0 ms, high 1,044.0 ms. The final run above sits inside that band: low about 2 FPS, medium about 1.1 FPS, high about 1.4 FPS on SwiftShader; earlier runs in the pass were slower on medium/high and faster on low. No tier regressed into a new order of unplayability. Hardware GPUs were not available.

## Live publication

- `gh-pages` remote tip for this pass: `7bb6743` ("LAST RETURN: final Still shoulder, skin and stride polish"). It sits on the newest HADAL rebuild `28157f3` -> `dbca50d` -> `50b48ba` (the prior LAST RETURN live commit) -> `11811b3` -> `ee2f74a`; the `.live` commit was rebased onto the new HADAL tip and pushed without force. HADAL and the three earlier games are preserved.
- Working branch: `freebuff/926e0463f7ed8990bc25a451` (final source, test and evidence commit `503b8c0`; the report update that fills in this SHA follows it).
- Live URLs checked after the push: `https://qynl.github.io/GamesFreebuff/` (HTTP 200) and `https://qynl.github.io/GamesFreebuff/last-return/` (HTTP 200).
- GitHub Pages switches about 16 s after a push in earlier rounds. Final live check: `/last-return/` references `assets/index-DYDehcPt.js` and `assets/index-BBRWMhX2.css`; both return HTTP 200, as do `card.jpg` and the hub images.
- The live browser run (`qa-hub-live.log`) passed 13 / 13 checks with 0 console entries: five cards, HADAL card preserved, LAST RETURN fifth, card click -> `/last-return/`, game boots from the live path, live title populated with seed `BLACKWATER-01` and case `VL-04`, hub images loaded, no horizontal overflow on desktop or mobile. `60-hub-desktop.png`, `61-live-title.png` and `62-hub-mobile.png` were re-captured from this live run.
- Local staged-hub run (`qa-hub-local.log`, `.live` on :4174): 13 / 13 checks, 0 console entries, on the final bundle.
- Earlier live baselines: `f731a90` (pre-realism), `eaac2c9` / `ee2f74a` (earlier realism passes), `11811b3` and `50b48ba` (continuous-skin builds).

## Realism pass - before / after evidence

Both sets were captured with `cd game && node scripts/shots-realism.mjs before|after` (1280 x 720, `quality=high`, `adaptive=0`, seed `BLACKWATER-01`, same Still placement calls and `lookAt` heights). `before-*` came from the pre-pass build `index-B1fmHKAy.js`; `after-*` came from the final continuous-skin build `index-DYDehcPt.js`. The Still frames freeze simulation with `debug.freezeSim(true)` and wait two rendered frames before the screenshot (high-quality SwiftShader frames take 28-45 s); The close frame also clears chase glitch and grain with `debug.clearDread()` (which writes the grade uniforms) in the same tick as the freeze. The jumpscare frame holds progress 0.42 via `debug.holdScare(0.42)` with the world Still deactivated. The files were opened and compared by eye.

| Beat | Before | After | What changed on screen |
| --- | --- | --- | --- |
| Normal view | `before-corridor.png` | `after-corridor.png` | Same intake room and corridor entry. The wet-floor reflection, sodium lamp, grime and fog remain; the after frame adds a faint warm torch shaft, visible drifting dust motes and slightly richer contrast. No regression in readability. |
| Still, mid range (4.9 m) | `before-still-mid.png` | `after-still-mid.png` | Before: a thin dark mannequin with two glowing pinprick eyes. After: one continuous grey humanoid (head, neck, sloping shoulders, arms, torso with ribs, hips, legs) at 4.9 m with no visible joints, separate parts or shiny pivot hotspots, cyan cloud points across the silhouette, the scanner reading `UNMATCHED RETURN - HUMANOID - OBSERVED`, dark corridor, doorway and wet floor intact. The figure is now darker and smaller against the dark room, and heavy film grain softens it at this distance. |
| Still, close range (2.9 m, mid-stride) | `before-still-close.png` | `after-still-close.png` | Before: a chrome capsule robot with tube ribs and bright dot eyes. After: a dark grey-green gaunt scanned figure at about 2.9 m in a clean frame (no chase glitch slices, no grain spike), frozen mid-stride in chase state. The neck slopes through the trapezius into the shoulders and arms with no ball caps; arms, torso, pelvis and legs are one fused matte skin with soft crease shading, ribs, subtle knee and ankle shaping, long fingers, a skull-like face with sunken dark sockets, glowing eyes and an open jaw with teeth, cyan cloud points around head, shoulders, hands and legs. No ball joints, no separate-part gaps, no chalk blowout. |
| Jumpscare | `before-jumpscare.png` | `after-jumpscare.png` | Before: a flat illustrated 2D face under scanlines. After: the 3D creature in the lens at the held mid-lunge: a long mottled skull-like head fused into hunched trapezius and shoulders, heavy brow, one bright and one shadowed eye, hollow cheeks, an open maw with irregular teeth and a lower jaw, a raised long-fingered clawed hand on the left and the reaching arm on the right, cut by slipping horizontal scanline rows across the eyes and doorway, red/cyan ghosting and chromatic fringing, inside the corner-bracket frame with the red `RETURN 041 // TOO CLOSE` plate; the room stays visible behind the right side. |

`qa-still.mjs` also regenerates `50-locker.png`, `51-still.png` and `52-jumpscare.png` on the final build (low quality, 960 x 540): `51-still.png` shows the new Still in the locker corridor (with the chase glitch slices that `after-still-close.png` deliberately clears), and `52-jumpscare.png` shows the held in-engine scare frame.

Honest limits of the visual result are listed under "Remaining gaps" below.

## Visual evidence

| File | Content |
| --- | --- |
| `40-title.png` | Title screen over live 3D (1280 × 720) |
| `card-a.png`, `card-b.png`, `card-c.png` | Breaker room, LiDAR pulse, Still at 3.4 m |
| `01-start-medium.png`, `02-breaker-medium.png` | Opening frame and breaker room, medium |
| `01-start-high.png`, `02-breaker-high.png` | Same views with reflection + SSAO, high |
| `before-corridor.png`, `after-corridor.png` | Normal intake/corridor view, high, before the pass and on the final continuous-skin build |
| `before-still-mid.png`, `after-still-mid.png` | The Still at 4.9 m, high, before the pass and on the final continuous-skin build |
| `before-still-close.png`, `after-still-close.png` | The Still at 2.6 m, high, before the pass and on the final continuous-skin build (close frame has chase glitch cleared) |
| `before-jumpscare.png`, `after-jumpscare.png` | Jumpscare frame, high, before the pass and on the final continuous-skin build (after = held in-engine rig at progress 0.42) |
| `50-locker.png`, `51-still.png`, `52-jumpscare.png` | Latest `qa-still` captures on the final build (960 x 540, low): locker overlay, Still in corridor, held in-engine jumpscare frame |
| `30-still.png`, `31-locker.png`, `32-jumpscare.png`, `card-c.png` | Pre-pass captures (old Still model and old 2D jumpscare portrait); kept for history, not current visuals |
| `10-keypad.png`, `11-echo.png`, `12-note.png`, `13-map.png`, `14-pause.png`, `15-summary.png`, `23-failure.png` | Core UI screens |
| `41-manual.png`, `42-settings.png`, `43-archive.png` | Title modals |
| `60-hub-desktop.png`, `60-hub-full.png`, `61-live-title.png`, `62-hub-mobile.png` | Five-card hub (viewport + full page) and live-path title |
| `63-mobile-title.png`, `64-mobile-game.png`, `65-mobile-map.png` | Mobile 390 × 844 screens |

## Remaining gaps

- **Visual realism:** the mannequin joints and hard mask look are gone from the final evidence frames, but the result is still not photoreal. The Still is one continuous SDF skin with baked crease shading and a wet roughness map, so it reads as a unified gaunt scanned figure at mid and close range, with shoulders that slope from the neck into the arms; however, its surface is soft and clay-like (0.015 m voxel detail, no fine anatomy such as knuckle folds, tendons or sagging skin), its proportions are stylised-long and skeletal (very thin limbs, long spindly fingers, a broad ribcage), the face still has a skull-like quality, and at 4.9 m the figure is small, dark and heavily grained. The jumpscare head is a fused organic sculpt that stretches with the jaw and blends into the neck and shoulders, with mottled wet skin and a real open maw; its silhouette is still more alien/creature than human, the teeth are simple rounded pegs, the skin reads smooth and glossy at the brow, and the designed scan-row tears pass through the face at some progress values. The low-quality 960 x 540 captures look softer than the high-quality frames. There is no depth of field or motion blur. Surrounding lift is modest: the wet floor already existed, the torch and beacon shafts are faint, and walls and props still rely on procedural noise textures. `generate_image` timed out repeatedly, so all art stays code-generated.
- **Code structure:** `game.ts` (3,750 lines) and `ui.ts` (1,169 lines) are large controllers; `world.ts` (1,143 lines), `props.ts` (1,617 lines) and `generator.ts` (1,633 lines) also hold several concerns, and `qa.ts` (694 lines) holds the QA-only hooks and camera solver. Still AI, ending selection and save ranking have browser coverage but no unit tests.
- **Test hooks and the QA chunk:** QA hooks and camera solvers live in `game/src/game/qa.ts` and load as the lazy chunk `assets/qa-*.js` only when the URL has `?qa=1`; the main bundle has no `window.__LR`, `debugViewRoom` or other QA helpers (0 matches). The chunk is still published, so `?qa=1` is a cheat surface for anyone who adds it to the URL; it is excluded from normal play, not access-controlled.
- **QA scope:** scripted runs rely on the hooks listed above; a full human run collecting every echo, note and cache was not done. Audio was not listened to.

## Not verified

- Real-GPU frame rate and thermals. This VM has no hardware GPU; only SwiftShader was available.
- Physical phones or tablets, iOS Safari, Android Chrome, Firefox, and pointer-lock capture in a headed browser. Mobile was checked through Chromium mobile emulation with touch events, not on a device.
- Audio by ear. Audio calls run without console errors, but the synthesized mix was not listened to.
- A complete human playthrough for pacing/run length. Scripted runs used hooks to reach objectives, so a real 8-15 minute run was not timed.
- The jumpscare as live motion at 60 fps. It was inspected only as held still frames (progress 0.42) plus the QA activation check; the 1.12 s lunge, the FOV punch, camera jitter and the CSS frame shake were not watched on a real display. Its clock advances in real time capped at 0.25 s per frame, so on the ~1 fps software renderer the full sequence takes several real seconds.
- The new Still and jumpscare lighting on a real GPU or a high-refresh monitor; brightness was judged only from SwiftShader captures.
- GitHub Pages caching in other regions or CDNs. The production hub and `/last-return/` were loaded from `https://qynl.github.io/GamesFreebuff/` in headless Chromium after deploy; a stale cache from another network was not tested. Pages served the previous JS for about 16 s after the push before switching.
- `generate_image` timed out repeatedly; every visual asset, including the reworked Still, point clouds, light shafts and jumpscare rig, is generated procedurally in code.
- Active disposal of Still/jumpscare GPU buffers on world teardown, and the no-fallback overlay close, were verified by typecheck, build and the QA suites (no console errors across repeated runs), not by GPU memory measurement.
- The one-time SDF meshing cost when a run starts (about 80 x 192 x 30 SDF samples, cached for the session and reused by the jumpscare rig) was not benchmarked on real hardware. On SwiftShader the click-to-playing wait was about 2.4 s including the first frames; the in-game bench runs after warm-up and does not show this cost.
- `qa-hub-live.log`, `qa-rooms-live.log` and `qa-dread-live.log` were produced on live commit `dbd8e95` (then followed on `gh-pages` by HADAL commits up to `2697cb9` at this proof pass; `last-return/` is unchanged) with bundle `index-DF8Hf-_z.js`; the screenshots `60-hub-desktop.png`, `61-live-title.png` and `62-hub-mobile.png` come from the live hub run. A real-hardware run of the whole suite was not possible in this VM (SwiftShader only).

## LiDAR removal, lighting overhaul and mouse-look fix (current build)

Date: 2026-12-17. Seed `BLACKWATER-01` unless stated. Final bundle: `assets/index-CKdhRU6c.js` (935,468 bytes; 254,894 bytes `gzip -9`; Vite 935.46 kB / 258.78 kB gzip), `assets/index-CXpWwk9m.css` (46,240 bytes; 10,346 bytes `gzip -9`), QA-only `assets/qa-DmStV1xI.js` (12,126 bytes; 4,875 bytes `gzip -9`).

### Bundle size

| Item | Before (live `b1c08c1`) | After |
| --- | --- | --- |
| Main JS | `assets/index-CC2g6SF5.js` 937,716 bytes; 255,974 bytes `gzip -9` | `assets/index-CKdhRU6c.js` 935,468 bytes; 254,894 bytes `gzip -9` |
| CSS | `assets/index-BBRWMhX2.css` 46,379 bytes | `assets/index-CXpWwk9m.css` 46,240 bytes; 10,346 bytes `gzip -9` |
| QA-only JS | `assets/qa-BYJoswl0.js` 12,124 bytes; 4,859 bytes `gzip -9` | `assets/qa-DmStV1xI.js` 12,126 bytes; 4,875 bytes `gzip -9` |

### What changed

- **LiDAR visuals removed:** `lidar.ts` and the 3D point cloud are deleted. `PulseField` (`pulse.ts`) is pure math and still drives pulse charge, cooldown, the wavefront touch test, Still stun/observe and room survey. Its visible side is a flash light, a wavefront highlight in the wet-floor shader and a short screen flash; echo wisps are glow sprites with rings. `THREE.Points` is not used. `render.points` is 0 on every tier and every snapshot.
- **Leftover scanline removed:** verification found the remaining 4 px banding in fresh captures came from a full-screen CSS overlay (`.fx-scan`, a 4 px `repeating-linear-gradient`). The element and CSS rule are deleted, so the final frames have no scanlines.
- **Copy:** player-facing “LiDAR” / “scanner” text is replaced by field pulse / survey / pulse. The scanner comms prefix is `SURVEY //`, the map legend, ghost text, echo line and archive line no longer mention a scanner, the map legend describes the survey, and the hub card, alt text and meta description say survival horror / field pulse / `PULSE`.
- **Materials and light:** generated normal and roughness maps on every bucket material with environment-map intensity, brighter cleaner tints, floor `0xaab5b4`, desaturated plaster mould; warm torch at intensity 92, cone 0.5 rad, distance 26 m, 1024 shadow map, cookie projection, bounce light and a stronger faded beam cone with halo; 8-light pool plus 1 shadow spot on high and 2 on ultra (1024 maps); brighter practicals with halos and shafts. PMREM environment built once at boot (`scene.environmentIntensity` 0.5, 0.35 in lockdown), hemisphere 0.38.
- **Atmosphere and post:** instanced soft-quad dust motes (`DustField`), wet-floor reflector with ripples and a pulse-driven pale rim; FXAA on every tier (now gated by `QUALITY_TIERS[*].fxaa`), unsharp mask, SSAO on high/ultra, gentler bloom (0.40 / 0.34 / 0.26 / 0.16), warm halation (0.72 / 0.6 / 0.42 / 0), ACES exposure 1.36, vignette 0.3, grain 0.022. The Still loses its point cloud; rim, glow sprite and wet glints remain.
- **Mouse look:** `PointerLookGuard` (`lookGuard.ts`) drops ghost events in the first 70 ms after pointer lock, rejects single spikes over 420 px and settle-window spikes over 130 px, clamps steps to 220 px, caps the queue at ±360 px per axis, and returns an exponentially smoothed delta (`rate 28`) to `Player.update`; residue below 0.015 px snaps to zero. Lock requests `unadjustedMovement: true` with a plain fallback. The queue clears on lock change, blur, teleport and locker enter/exit. Drag and touch input bypass the pointer-lock spike rules.
- **QA and tooling:** QA hooks renamed or replaced (`debug.roomSurvey(id)`, `setStillRim`, `clearPulse` through `world.pulse`); `qa-hub` updated for the six-card hub with THE BACKROOMS; new `qa-look.mjs` checks mouse look in a real headless pointer lock; new `final-shots.mjs`; stale `shots-*.mjs` scripts that regenerated old-look evidence removed. `?qa=1&fast=1` (used only by `LR_FAST=1` logic tests) caps pixel ratio at 0.3 and skips SSAO and the shadow pass; it has no effect without `qa=1` and is documented in `TECHNICAL_PLAN.md`.

### Static checks

- `npx tsc --noEmit`: pass.
- `npm test`: 3 files, 15 tests pass (generator invariants, prop fallback, 6 `PointerLookGuard` tests: grace window, hard/early spikes, clamp and buffer cap, smoothing without overshoot, reset, drag/touch pass-through).
- `npm run build`: pass (`index-CKdhRU6c.js`, `index-CXpWwk9m.css`, `qa-DmStV1xI.js`).
- Case-insensitive `lidar` count: 0 in the main JS, 0 in the CSS, 0 in the game `index.html`, 0 in `.live/index.html`. `THREE.Points` is absent from source.

### Browser QA (Playwright, Chromium headless, SwiftShader)

| Script | Render | Result | Key assertions |
| --- | --- | --- | --- |
| `qa-scan` | fast | 24 / 0 | world geometry built with no point cloud (triangles 48,920, points 0, lights 8); hydro/chapel pulses map rooms; pulse drives a real light flash (flash 0.28, points 0); survey, apparition, 9-kind scare bag with 0 repeats; 0 console errors |
| `qa-rooms` | fast | 50 / 0 | room identity fields, every room mapped with floor area, persistence, quality rebuild, modal/silence sync, dread rhythm, 9/9 unique signatures on three seeds |
| `qa-dread` | fast | 11 / 0 | natural quiet → build → silence → one hit → release → quiet cycle |
| `qa-audio` | fast | 27 / 0 | score modes, scheduling, silence duck and restore, ending cue, RMS/peak, 0 logs |
| `qa-core` | full | 36 / 0 | torch, WASD, pulse cost, breaker, beacons, Still wake, keypad, archive/core, echo, note, cache, map, pause, ending threshold |
| `qa-ui` | full | 26 / 0 | title, manual, settings, archive, focus trap, seed rebuild (`NIGHT-SHIFT-99`), deep start, low→high quality switch in place (ao false→true, shadow spots 0→1, triangles 46,312 unchanged, points 0 on both tiers), settings persist |
| `qa-still` | full | 12 / 0 | locker enter/exit, gaze freeze, pulse stun, attack drain, jumpscare, failure styling |
| `qa-mobile` | full | 11 / 0 | 390×844 touch title, controls, map fits (0 px overflow) |
| `qa-look` | full | 10 / 0 | pointer lock engages on start; 900 px and 700 px spikes rejected with yaw/pitch unchanged; 60 px move accepted, queued and turns the view; queue drains to 0.00 px; 30×20 px burst capped at 360.0 px and drains to 0.00 px; lock loss clears a 120 px queue |
| `qa-hub` (local staged `.live`) | full | 16 / 0 | six cards, BACKROOMS preserved, LAST RETURN fifth, heading/stats updated, all images loaded, 0 px overflow desktop and mobile, card opens `/last-return/`, title boots, no `__LR` and no QA chunk request without `qa=1` |
| `qa-hub` (live GitHub Pages) | full | 16 / 0 | same 16 checks on `https://qynl.github.io/GamesFreebuff/`; card opens `https://qynl.github.io/GamesFreebuff/last-return/`, live title site populated (`Vale Field Station`, 9 rooms), 0 console logs |

Total: 239 passing browser checks (223 local/pre-publish plus 16 on the live hub), 0 failures, 0 console errors across these runs.

Builds used: `qa-core` and `qa-still` ran on `index-C1J8Vy3P.js`; `qa-ui` and `qa-mobile` on `index-B_BZnvyz.js`; `qa-look` and `qa-hub` on the final `index-CKdhRU6c.js`. The changes between `B_BZnvyz`, `C1J8Vy3P` and the final build were the CSS scanline removal and copy edits (before `B_BZnvyz`) and, after `B_BZnvyz`, only the dead-ternary cleanup in `world.applyShadowTier`, gating the always-on FXAA pass by its tier flag, the QA-only `setStillCloud` → `setStillRim` rename, and comments. `13-map.png` and the hub screenshots were recaptured on the final build. Visual evidence frames `40-title`, `10-15`, `50-52` come from the full-render runs above; the high-quality frames come from `final-shots.mjs` and `qa-room-shots.mjs` on `B_BZnvyz`.

### Visual evidence (current folder)

| File | Content |
| --- | --- |
| `title-high.png`, `start-high.png` | High, 1280×720: title screen and opening Intake room. Start snapshot: 528 draw calls, 375,770 triangles including the shadow and reflector passes, 9 active lights, 1 shadow spot, 75 colliders, 0 points |
| `pulse-hydro.png` | High: field pulse in Hydroponics; `pulseFlash` 0.73, 2 rooms surveyed, 0 points, HUD toast `HYDROPONICS · MEASURED` |
| `still-dorm.png`, `still-close.png` | High: the Still at 5.2 m and 3.0 m in Staff Quarters; rim-lit wet figure, no point cloud. Hub card source: `still-close.png` (`.live/last-return/card.jpg`) |
| `new-room-0-hydroponics.png` … `new-room-8-cistern.png` | High, 1152×648: all nine BLACKWATER-01 rooms after a pulse, HUD `· MEASURED` on each; `qa-room-shots`, 0 console logs |
| `40-title.png`, `41-manual.png`, `42-settings.png`, `43-archive.png` | Medium, 1280×720 (`qa-ui`): title, field manual, settings, archive |
| `10-keypad.png`, `11-echo.png`, `12-note.png`, `13-map.png`, `14-pause.png`, `15-summary.png`, `23-failure.png` | Low, 960×540 (`qa-core`, `qa-still`): keypad, echo, note, map, pause, summary, failure |
| `50-locker.png`, `51-still.png`, `52-jumpscare.png` | Low (`qa-still`): locker overlay, Still in a corridor, held in-engine jumpscare frame |
| `60-hub-desktop.png`, `60-hub-last-return.png`, `61-live-title.png`, `62-hub-mobile.png`, `62-hub-mobile-last-return.png` | Hub at 1440×900 and 390×844: six-card hub, scrolled LAST RETURN card (captured from the local staged `.live` tree), live-path title captured from the published `gh-pages` URL |
| `63-mobile-title.png`, `64-mobile-game.png`, `65-mobile-map.png` | Mobile 390×844 (refreshed on the scanline-free build after the copy edit) |
| `bench.json`, `qa-*.log` | Frame bench and transcripts for the runs above |

Removed old-look files: `before-*.png`, `after-*.png`, `av-*.png`, `card-a/b/c.png`, `30-still.png`, `31-locker.png`, `32-jumpscare.png`, `01-start-medium.png`, `02-breaker-*.png`, `60-hub-full.png` (all showed the removed point cloud or two-digit card, or were duplicate comparisons). They remain in git history. `40-title.png` is the medium title; `title-high.png` is the high-quality title.

### Performance (SwiftShader, relative only)

| Tier | Viewport | Frames in 4 s | Avg / p95 frame | Draw calls | Triangles | Lights / shadow spots | Points |
| --- | --- | --- | --- | --- | --- | --- | --- |
| low | 960×540 | 6 | 935 / 1,917 ms | 142 | 93,475 | 8 / 0 | 0 |
| medium | 1280×720 | 3 | 1,697 / 2,783 ms | 143 | 93,877 | 8 / 0 | 0 |
| high | 1280×720 | 3 | 1,856 / 4,633 ms | 528 | 375,770 | 9 / 1 | 0 |

Console issues: 0. The previous pass on the same 2-vCPU SwiftShader VM measured 247 ms (low), 771 ms (medium) and 1,356 ms (high). The new pipeline is heavier in software (PBR maps, environment reflections, 8-light pool, cookie shadow, extra shadow spot, FXAA); these numbers are not real-GPU frame rates.

### Remaining gaps and limits

- **Real-GPU performance is unmeasured.** SwiftShader frame times regressed as above; adaptive render scale and quality tiers exist to protect real hardware, but neither a hardware GPU nor a phone was available to confirm frame rate or thermals.
- **Look was judged from software-rendered captures.** This pass viewed `title-high`, `start-high`, `pulse-hydro`, `still-dorm`, `still-close`, `40-title`, `41-manual`, `10-keypad`, `13-map`, `15-summary`, `50-locker`, `51-still`, `52-jumpscare`, `64-mobile-game`, `60-hub-desktop`, `60-hub-last-return`, `62-hub-mobile`, `62-hub-mobile-last-return` and `new-room-0-hydroponics` directly; the other room frames, `42-settings`, `43-archive`, `11-echo`, `12-note`, `14-pause`, `23-failure`, `61-live-title`, `63-mobile-title`, `65-mobile-map` and `new-room-1..8` were checked by automated status/luminance/file checks, not by eye. The Still remains a stylised SDF sculpt with soft, clay-like skin, not a photoreal human; walls use procedural plaster with visible blotch tiling at close range; there is no depth of field or motion blur.
- **Mouse feel:** covered by 6 unit tests and the 10-check in-browser pointer-lock test (`qa-look`); it was not tried with a physical mouse in a headed browser. `requestPointerLock({ unadjustedMovement: true })` fallback behavior on Safari/Firefox is unverified.
- **QA fast mode:** `qa-scan`, `qa-rooms`, `qa-dread` and `qa-audio` ran at a 0.3 pixel-ratio cap with the shadow pass off (`?qa=1&fast=1`), so they prove logic, survey state and audio scheduling, not pixel output. Full-render scripts (`qa-core`, `qa-ui`, `qa-still`, `qa-mobile`, `qa-look`, `qa-hub`) covered visuals, layout and the quality switch.
- **Audio** was verified structurally (modes, RMS, ducking), not by ear. No physical phone, tablet, Safari or Firefox run was possible.
- **Live publication check:** pushed to `gh-pages` as commit `e0644a0` on top of remote `f18cc33`, with source/docs/tests on the working branch at `221ae6e` (follow-up docs/evidence commit `HEAD` after this line is work-branch only and is not published). `curl` on the live hub and `/last-return/` showed the new HTML and `assets/index-CKdhRU6c.js` immediately, with 0 `lidar` matches in either page. `qa-hub` against `https://qynl.github.io/GamesFreebuff/` passed 16/16 checks with 0 console logs (`qa-hub-live.log`). Pages caching in other regions/CDNs was not tested, and the live game was exercised through the title and hub navigation, not by playing a full run on the live host.
- **Live hub screenshots:** `60-hub-desktop.png`, `61-live-title.png` and `62-hub-mobile.png` were overwritten by the live `qa-hub` run (the live title frame is `61-live-title.png`); `60-hub-last-return.png` and `62-hub-mobile-last-return.png` come from the local staged `.live` render of the same commit `e0644a0`.
