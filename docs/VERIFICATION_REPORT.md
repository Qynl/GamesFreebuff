# LAST RETURN — Verification Report

Date: 2026-12-16. Seed for scripted checks: `BLACKWATER-01` unless stated. Evidence is in `evidence/last-return/`. Raw QA transcripts are saved as `evidence/last-return/qa-*.log`.

## Automated tests and build

| Check | Command | Result |
| --- | --- | --- |
| Generator + invariant tests | `cd game && npm test` | 4 tests pass (600 seeds, 200-seed statistics, determinism, grid invariants) |
| TypeScript | `cd game && npm run typecheck` | Pass, 0 errors |
| Production build | `cd game && npm run build` | Pass. `index-B1fmHKAy.js` is 825.93 kB (223.80 kB gzip), `index-DqMFd66T.css` is 46.10 kB; assets use relative paths |
| Browser console | All Playwright scripts | 0 errors and 0 warnings. `harness.mjs` records both `error` and `warning` console events; `qa-hub.mjs` now records both on desktop and mobile |

Generator statistics over 200 seeds: exactly 9 rooms, 6 themes on every seed, average 5.72 echoes, 7.80 field notes. Counts stay in range: echoes 5–6, notes 7–8, caches 3–4, lockers 5–8. Archive code is 4 digits.

## Scripted browser checks

All scripts launch headless Chromium with software WebGL2 (SwiftShader). Counts below match the saved logs.

| Script | Area | Result |
| --- | --- | --- |
| `scripts/qa-core.mjs` | Title button start, WASD, Q pulse, breaker hold, 3 beacon holds, lockdown, keypad wrong + correct code, archive, core, first echo, note, cache, map, pause/resume, lift hold, extraction, Last Return summary, rank, localStorage save | 34 / 34 checks pass (`qa-core.log`) |
| `scripts/qa-still.mjs` | Locker enter/exit, Still reveal, gaze freeze, pulse stun, chase + attack damage, jumpscare activation, zero-composure failure summary | 12 / 12 checks pass (`qa-still.log`) |
| `scripts/qa-ui.mjs` | Boot overlay, boot/title case match, field manual, settings, dialog accessible name, Tab focus trap, accessibility settings, archive, seed rebuild, deep mode, pause → settings → quality switch → pause → resume, return to title, persistence | 25 / 25 checks pass (`qa-ui.log`) |
| `scripts/qa-mobile.mjs` | 390 × 844 coarse-pointer context: title, start, touch controls in viewport, touch controls exposed to assistive tech, touch pulse, touch map, panel width, overflow | 11 / 11 checks pass (`qa-mobile.log`) |
| `scripts/qa-hub.mjs` | Hub has 5 cards, FIVE WORLDS / 05 / 5 PLAYABLE copy, HADAL card preserved, LAST RETURN is the fifth card, all images loaded, LAST RETURN card navigates to `/last-return/`, game boots there, desktop and mobile no horizontal overflow | 13 / 13 checks pass on the staged tree (`qa-hub-local.log`) and 13 / 13 again on the published site (`qa-hub-live.log`) |
| `scripts/bench.mjs` | Frame-time and render-stat capture across low, medium, high | Completed, 0 console issues (`bench.json`) |
| `scripts/shots*.mjs` | Visual capture sets | Completed, 0 console issues |

Earlier intermediate screenshots and scripts were pruned. `qa-still.mjs` now writes `50-locker.png`, `51-still.png`, `52-jumpscare.png` with the current `active` class; the curated `31-locker.png` and `32-jumpscare.png` were captured separately, with the jumpscare overlay held open so the slow software renderer can draw it.

### What the hooks do and do not cover

The automated scripts are not a substitute for a full human playthrough. Their exact hook use:

- `qa-core.mjs` uses real keyboard input for WASD, Q pulse, E holds (breaker, beacons, core, note, cache, lift), map and pause keys, and clicks the title start button. It uses `window.__LR.teleportTo()` to move between objectives, `keypadKey()` to enter keypad digits, `modalAction('pause-resume')` to resume, and `debug.collectEchoes(99)` to raise the echo count for the Last Return ending. Only the first echo is recovered with a real E press, so collecting five echoes one by one in normal play, the archive-only code note path and the locker entry rule are not covered end to end by this script.
- `qa-still.mjs` uses real E presses for locker enter/exit and checks gaze freeze, pulse stun, attack damage, jumpscare activation and failure summary. It uses debug hooks to complete the breaker and two beacons, activate and place the Still, set composure, and trigger the attack scare.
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

## Performance evidence (software renderer only)

From `evidence/last-return/bench.json`. Renderer: `ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver)`. `?adaptive=0` used so render scale stayed at 1.0. These numbers are CPU renderer regression data and must not be read as real-GPU frame rates.

| Tier | Viewport | Frames in 4 s | Avg frame | p95 frame | Draw calls | Triangles | World points |
| --- | --- | --- | --- | --- | --- | --- | --- |
| low | 960 × 540 | 11 | 399.7 ms | 633.3 ms | 82 | 71,255 | 12,189 |
| medium | 1280 × 720 | 6 | 841.0 ms | 1,533.3 ms | 82 | 71,255 | 19,234 |
| high | 1280 × 720 | 4 | 1,044.0 ms | 3,433.1 ms | 250 | 223,126 | 30,460 |

The triangle counts include the torch shadow pass; high also includes the wet-floor reflector and SSAO normal pass.

## Live publication

- `gh-pages` remote tip: `f731a90` (parents `0e51aac`, `3f02232`, `2131c34`, `e396ecd`; no force push). HADAL and the three earlier games are unchanged.
- Working branch: `freebuff/926e0463f7ed8990bc25a451` (source, docs, tests, evidence).
- Live URLs checked: `https://qynl.github.io/GamesFreebuff/` and `https://qynl.github.io/GamesFreebuff/last-return/`.
- After the final push, the live hub no longer contains the `↗` glyph, and `/last-return/` serves `assets/index-B1fmHKAy.js` (HTTP 200) and `assets/index-DqMFd66T.css` (HTTP 200), as do `card.jpg` and the five hub card images.
- The live browser run (`qa-hub-live.log`) passed 13 / 13 checks with 0 console entries: five cards, HADAL preserved, LAST RETURN fifth, card click → `/last-return/`, game boots, title populated with seed `BLACKWATER-01`. `60-hub-desktop.png`, `61-live-title.png` and `62-hub-mobile.png` were captured from this live run.

## Visual evidence

| File | Content |
| --- | --- |
| `40-title.png` | Title screen over live 3D (1280 × 720) |
| `card-a.png`, `card-b.png`, `card-c.png` | Breaker room, LiDAR pulse, Still at 3.4 m |
| `01-start-medium.png`, `02-breaker-medium.png` | Opening frame and breaker room, medium |
| `01-start-high.png`, `02-breaker-high.png` | Same views with reflection + SSAO, high |
| `30-still.png` | Still observed in a corridor |
| `31-locker.png` | Locker interior overlay |
| `32-jumpscare.png` | Jumpscare frame (image frozen at full scale for the capture) |
| `10-keypad.png`, `11-echo.png`, `12-note.png`, `13-map.png`, `14-pause.png`, `15-summary.png`, `23-failure.png` | Core UI screens |
| `41-manual.png`, `42-settings.png`, `43-archive.png` | Title modals |
| `60-hub-desktop.png`, `60-hub-full.png`, `61-live-title.png`, `62-hub-mobile.png` | Five-card hub (viewport + full page) and live-path title |
| `63-mobile-title.png`, `64-mobile-game.png`, `65-mobile-map.png` | Mobile 390 × 844 screens |

## Remaining gaps

- **Visual realism:** the look is a moody, stylised WebGL game, not photoreal. The Still is a simple built model, surfaces lean on procedural noise, and the jumpscare is a drawn face under scanlines. This is the largest gap against the original "does not look like web" goal. `generate_image` timed out repeatedly, so all art is code-generated.
- **Code structure:** `game.ts` (~3.4k lines) and `ui.ts` (~1.1k lines) are large controllers; `world.ts` (~1k) and `props.ts` (~1k) also hold several concerns. Still AI, ending selection and save ranking have browser coverage but no unit tests.
- **Test hooks ship in the production bundle:** `window.__LR` and `debug.*` are available in the live build. They are documented as verification hooks and do not run in normal play, but they are a cheat surface.
- **QA scope:** scripted runs rely on the hooks listed above; a full human run collecting every echo, note and cache was not done. Audio was not listened to.

## Not verified

- Real-GPU frame rate and thermals. This VM has no hardware GPU; only SwiftShader was available.
- Physical phones or tablets, iOS Safari, Android Chrome, Firefox, and pointer-lock capture in a headed browser. Mobile was checked through Chromium mobile emulation with touch events, not on a device.
- Audio by ear. Audio calls run without console errors, but the synthesized mix was not listened to.
- A complete human playthrough for pacing/run length. Scripted runs used hooks to reach objectives, so a real 8–15 minute run was not timed.
- GitHub Pages caching in other regions or CDNs. The production hub and `/last-return/` were loaded from `https://qynl.github.io/GamesFreebuff/` in headless Chromium after deploy; a stale cache from another network was not tested.
- `generate_image` timed out repeatedly; every visual asset, including the jumpscare portrait, is generated procedurally in code.
