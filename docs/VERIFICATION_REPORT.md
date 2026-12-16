# LAST RETURN — Verification Report

Date: 2026-12-16. Seed for scripted checks: `BLACKWATER-01` unless stated. Evidence is in `evidence/last-return/`. Raw QA transcripts are saved as `evidence/last-return/qa-*.log`.

## Automated tests and build

| Check | Command | Result |
| --- | --- | --- |
| Generator + invariant tests | `cd game && npm test` | 4 tests pass (600 seeds, 200-seed statistics, determinism, grid invariants) |
| TypeScript | `cd game && npm run typecheck` | Pass, 0 errors |
| Production build | `cd game && npm run build` | Pass. `index-Cxa3c8m3.js` is 845.03 kB (226.10 kB gzip), `index-BBRWMhX2.css` is 46.38 kB (10.39 kB gzip); assets use relative paths |
| Browser console | All Playwright scripts | 0 errors and 0 warnings. `harness.mjs` records both `error` and `warning` console events; `qa-hub.mjs` now records both on desktop and mobile |

Generator statistics over 200 seeds: exactly 9 rooms, 6 themes on every seed, average 5.72 echoes, 7.80 field notes. Counts stay in range: echoes 5–6, notes 7–8, caches 3–4, lockers 5–8. Archive code is 4 digits.

## Scripted browser checks

All scripts launch headless Chromium with software WebGL2 (SwiftShader). Counts below match the saved logs.

| Script | Area | Result |
| --- | --- | --- |
| `scripts/qa-core.mjs` | Title button start, WASD, Q pulse, breaker hold, 3 beacon holds, lockdown, keypad wrong + correct code, archive, core, first echo, note, cache, map, pause/resume, lift hold, extraction, Last Return summary, rank, localStorage save | 34 / 34 checks pass (`qa-core.log`) |
| `scripts/qa-still.mjs` | Locker enter/exit, Still reveal, gaze freeze, pulse stun, chase + attack damage, in-engine jumpscare activation, zero-composure failure summary | 12 / 12 checks pass (`qa-still.log`), re-run after the Still / jumpscare model change |
| `scripts/qa-ui.mjs` | Boot overlay, boot/title case match, field manual, settings, dialog accessible name, Tab focus trap, accessibility settings, archive, seed rebuild, deep mode, pause → settings → quality switch → pause → resume, return to title, persistence | 25 / 25 checks pass (`qa-ui.log`) |
| `scripts/qa-mobile.mjs` | 390 × 844 coarse-pointer context: title, start, touch controls in viewport, touch controls exposed to assistive tech, touch pulse, touch map, panel width, overflow | 11 / 11 checks pass (`qa-mobile.log`) |
| `scripts/qa-hub.mjs` | Hub has 5 cards, FIVE WORLDS / 05 / 5 PLAYABLE copy, HADAL card preserved, LAST RETURN is the fifth card, all images loaded, LAST RETURN card navigates to `/last-return/`, game boots there, desktop and mobile no horizontal overflow | 13 / 13 checks pass on the staged tree (`qa-hub-local.log`) and 13 / 13 again on the published site (`qa-hub-live.log`) |
| `scripts/bench.mjs` | Frame-time and render-stat capture across low, medium, high | Completed, 0 console issues (`bench.json`) |
| `scripts/shots-realism.mjs before|after` | Before/after captures of a normal view, Still at mid range, Still at close range and the jumpscare frame at high 1280 x 720 | Both runs completed, 0 console issues; after run took 26-40 s per frame on SwiftShader |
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

## Performance evidence (software renderer only)

From `evidence/last-return/bench.json`. Renderer: `ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver)`. `?adaptive=0` used so render scale stayed at 1.0. These numbers are CPU renderer regression data and must not be read as real-GPU frame rates.

| Tier | Viewport | Frames in 4 s | Avg frame | p95 frame | Draw calls | Triangles | World points |
| --- | --- | --- | --- | --- | --- | --- | --- |
| low | 960 x 540 | 14 | 345.0 ms | 1,216.6 ms | 83 | 71,471 | 12,189 |
| medium | 1280 x 720 | 7 | 657.7 ms | 1,550.0 ms | 83 | 71,471 | 19,234 |
| high | 1280 × 720 | 4 | 1,089.4 ms | 2,050.0 ms | 254 | 223,990 | 30,460 |

The triangle counts include the torch shadow pass; high also includes the wet-floor reflector and SSAO normal pass.

Comparison with the previous pass (same machine, SwiftShader): low average 399.7 -> 345.0 ms, medium 841.0 -> 657.7 ms, high 1,044.0 -> 1,089.4 ms (+4.4%). Draw calls rose by 1 (low/medium) and 4 (high: torch cone, plus beacon cone meshes that stay hidden unless a beacon is aligned); triangles rose by 216 and 864 (Still + jumpscare rigs; the jumpscare rig is hidden outside the scare and the world Still is inactive in the bench run). World point count is unchanged. Low-tier p95 is noisy on this CPU renderer (11-14 frames per 4 s window), so treat p95 swings as noise; average frame time did not regress, and low quality remains the same order of playability as before on SwiftShader (hardware GPUs were not available).

## Live publication

- `gh-pages` remote tip for this pass: `eaac2c9` ("LAST RETURN: in-engine Still and jumpscare realism pass"), rebased on HADAL tip `1b23a94` (history: `eaac2c9` -> `1b23a94` -> `f8d3942` -> `f731a90` -> ...; no force push). HADAL's new build `hadal/assets/index-E06WIcfJ.js` and the three earlier games are preserved.
- Working branch: `freebuff/926e0463f7ed8990bc25a451` (source, docs, tests, evidence); the previous source tip was `b6936a7`.
- Live URLs checked after the push: `https://qynl.github.io/GamesFreebuff/` (HTTP 200) and `https://qynl.github.io/GamesFreebuff/last-return/` (HTTP 200).
- GitHub Pages served the old `index-B1fmHKAy.js` for about 16 s after the push, then switched to the new build. `/last-return/` now references `assets/index-Cxa3c8m3.js` and `assets/index-BBRWMhX2.css`; both returned HTTP 200, as did `hadal/assets/index-E06WIcfJ.js`.
- The live browser run (`qa-hub-live.log`) passed 13 / 13 checks with 0 console entries: five cards, HADAL card preserved, LAST RETURN fifth, card click -> `/last-return/`, game boots from the live path, live title populated with seed `BLACKWATER-01` and case `VL-04`, hub images loaded, no horizontal overflow on desktop or mobile. `60-hub-desktop.png`, `61-live-title.png` and `62-hub-mobile.png` were re-captured from this live run.
- Earlier live baseline: `f731a90` (previous pass).

## Realism pass - before / after evidence

Both sets were captured with `cd game && node scripts/shots-realism.mjs before|after` (1280 x 720, `quality=high`, `adaptive=0`, seed `BLACKWATER-01`, same Still placement calls and `lookAt` heights). `before-*` came from build `index-B1fmHKAy.js`; `after-*` came from `index-Cxa3c8m3.js`. The Still frames were frozen with `debug.freezeSim(true)` just before the screenshot because a high-quality SwiftShader frame takes ~30 s; the jumpscare frame holds progress 0.42 via `debug.holdScare(0.42)` with the world Still deactivated. The files were opened and compared by eye.

| Beat | Before | After | What changed on screen |
| --- | --- | --- | --- |
| Normal view | `before-corridor.png` | `after-corridor.png` | Same intake room and corridor entry. The wet-floor reflection, sodium lamp, grime and fog remain; the after frame adds a faint warm torch shaft in the air, more visible drifting dust motes and slightly richer contrast. No regression in readability. |
| Still, mid range (4.9 m) | `before-still-mid.png` | `after-still-mid.png` | Before: a thin dark mannequin with two glowing pinprick eyes. After: a taller gaunt articulated figure with a readable skull-like head, hunched shoulders, ribcage, long arms and legs, lit grey by the torch with a cyan fresnel rim and a soft cloud of cyan points around the silhouette, standing in the same dark room with the wet floor and corridor intact. |
| Still, close range (2.6 m) | `before-still-close.png` | `after-still-close.png` | Before: a chrome capsule robot with tube ribs and bright dot eyes. After: a pale, matte, scanned-looking humanoid: elongated skull with asymmetric brow, nose, cheekbones, recessed eyes with glowing pale irises, open mouth with teeth, crooked neck, shoulder caps, ribcage, narrow waist, pelvis, long-fingered hands, thicker thighs/calves, toes, cyan cloud points wrapped around the torso and legs, wet specular glints on the head and shoulders. |
| Jumpscare | `before-jumpscare.png` | `after-jumpscare.png` | Before: a flat illustrated 2D face under scanlines. After: the 3D creature filling the lens - glowing pale eyes in dark sockets, open jaw, long-fingered clawed hands raised on both sides, clipped by slipping scanline rows, red/cyan ghosting and chromatic fringing, inside a corner-bracket film frame with the red `RETURN 041 // TOO CLOSE` plate; the room stays visible behind the right side, showing it is the live 3D scene. |

`qa-still.mjs` also regenerates `50-locker.png`, `51-still.png` and `52-jumpscare.png` on the final build (low quality, 960 x 540): `51-still.png` shows the new Still with its cyan cloud in the locker corridor, and `52-jumpscare.png` shows the held in-engine scare frame on the same build.

Honest limits of the visual result are listed under "Remaining gaps" below.

## Visual evidence

| File | Content |
| --- | --- |
| `40-title.png` | Title screen over live 3D (1280 × 720) |
| `card-a.png`, `card-b.png`, `card-c.png` | Breaker room, LiDAR pulse, Still at 3.4 m |
| `01-start-medium.png`, `02-breaker-medium.png` | Opening frame and breaker room, medium |
| `01-start-high.png`, `02-breaker-high.png` | Same views with reflection + SSAO, high |
| `before-corridor.png`, `after-corridor.png` | Normal intake/corridor view, high, before and after the realism pass |
| `before-still-mid.png`, `after-still-mid.png` | The Still at 4.9 m, high, before and after |
| `before-still-close.png`, `after-still-close.png` | The Still at 2.6 m, high, before and after |
| `before-jumpscare.png`, `after-jumpscare.png` | Jumpscare frame, high, before and after (after = held in-engine rig at progress 0.42) |
| `50-locker.png`, `51-still.png`, `52-jumpscare.png` | Latest `qa-still` captures on the new build (960 x 540, low): locker overlay, Still in corridor, held in-engine jumpscare frame |
| `30-still.png`, `31-locker.png`, `32-jumpscare.png`, `card-c.png` | Pre-pass captures (old Still model and old 2D jumpscare portrait); kept for history, not current visuals |
| `10-keypad.png`, `11-echo.png`, `12-note.png`, `13-map.png`, `14-pause.png`, `15-summary.png`, `23-failure.png` | Core UI screens |
| `41-manual.png`, `42-settings.png`, `43-archive.png` | Title modals |
| `60-hub-desktop.png`, `60-hub-full.png`, `61-live-title.png`, `62-hub-mobile.png` | Five-card hub (viewport + full page) and live-path title |
| `63-mobile-title.png`, `64-mobile-game.png`, `65-mobile-map.png` | Mobile 390 × 844 screens |

## Remaining gaps

- **Visual realism:** much improved for the two signature beats, but still not photoreal. The Still is a procedural union of smooth ellipsoids and tapered segments with generated skin maps, not a scanned human: at 2.6 m it reads as a pale matte statue/LiDAR-reconstruction figure, its shoulder, hip and waist joins still look somewhat mannequin-like, and its skin lacks the fine anatomical detail (realistic muscle transitions, wrinkles, wetness variation) of a film asset. The jumpscare is a true in-engine creature framing the lens, but its face reads as an uncanny android/skull mask rather than organic flesh, and there is no depth of field or motion blur. Walls and props still rely on procedural noise textures. `generate_image` timed out repeatedly, so all art stays code-generated.
- **Code structure:** `game.ts` (~3.4k lines) and `ui.ts` (~1.1k lines) are large controllers; `world.ts` (~1k) and `props.ts` (~1k) also hold several concerns. Still AI, ending selection and save ranking have browser coverage but no unit tests.
- **Test hooks ship in the production bundle:** `window.__LR` and `debug.*` are available in the live build. They are documented as verification hooks and do not run in normal play, but they are a cheat surface.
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
