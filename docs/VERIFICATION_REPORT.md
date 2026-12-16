# LAST RETURN — Verification Report

Date: 2026-12-15. Seed for scripted checks: `BLACKWATER-01` unless stated. Evidence is in `evidence/last-return/`.

## Automated tests and build

| Check | Command | Result |
| --- | --- | --- |
| Generator + invariant tests | `cd game && npm test` | 4 tests pass (600 seeds, 200-seed statistics, determinism, grid invariants) |
| TypeScript | `cd game && npm run typecheck` | Pass, 0 errors |
| Production build | `cd game && npm run build` | Pass, `dist/` with relative asset URLs |
| Browser console | All Playwright scripts | 0 errors and 0 warnings in the final runs |

Generator statistics over 200 seeds: exactly 9 rooms, 6 themes on every seed, average 5.72 echoes, 7.80 field notes. Counts stay in range: echoes 5–6, notes 7–8, caches 3–4, lockers 5–8. Archive code is 4 digits.

## Scripted browser checks

All scripts launch headless Chromium with software WebGL2 (SwiftShader) against the built site.

| Script | Area | Result |
| --- | --- | --- |
| `scripts/qa-core.mjs` | Title button start, WASD, Q pulse, breaker hold, 3 beacon holds, lockdown, keypad wrong + correct code, archive, core, echo, note, cache, map, pause/resume, lift hold, extraction, Last Return summary, rank, localStorage save | 32 / 32 checks pass |
| `scripts/qa-still.mjs` | Locker enter/exit, Still reveal, gaze freeze, pulse stun, chase + attack damage, jumpscare activation, zero-composure failure summary | 13 / 13 checks pass |
| `scripts/qa-ui.mjs` | Boot overlay, field manual, settings (quality, reduced flashes, HUD scale), archive, seed rebuild, deep mode, pause → settings → pause → resume, return to title, persistence | 21 / 21 checks pass |
| `scripts/qa-mobile.mjs` | 390 × 844 coarse-pointer context: title, start, touch controls in viewport, touch pulse, touch map, panel width, overflow | 10 / 10 checks pass |
| `scripts/qa-hub.mjs` | Hub has 5 cards, FIVE WORLDS / 05 / 5 PLAYABLE copy, HADAL card preserved, LAST RETURN is the fifth card, all images loaded, LAST RETURN card navigates to `/last-return/`, game boots there, desktop and mobile no horizontal overflow | 13 / 13 checks pass against the staged tree and 13 / 13 again against the published `https://qynl.github.io/GamesFreebuff/` |
| `scripts/shots*.mjs` | Visual capture sets | Completed, 0 console issues |

Findings fixed during verification:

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

## Performance evidence (software renderer only)

From `evidence/last-return/bench.json`. Renderer: `ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver)`. `?adaptive=0` used so render scale stayed at 1.0. These numbers are CPU renderer regression data and must not be read as real-GPU frame rates.

| Tier | Viewport | Frames in 4 s | Avg frame | p95 frame | Draw calls | Triangles | World points |
| --- | --- | --- | --- | --- | --- | --- | --- |
| low | 960 × 540 | 11 | 399.7 ms | 633.3 ms | 82 | 71,255 | 12,189 |
| medium | 1280 × 720 | 6 | 841.0 ms | 1,533.3 ms | 82 | 71,255 | 19,234 |
| high | 1280 × 720 | 4 | 1,044.0 ms | 3,433.1 ms | 250 | 223,126 | 30,460 |

The triangle counts include the torch shadow pass; high also includes the wet-floor reflector and SSAO normal pass.

## Live publication

- `gh-pages` remote tip: `0e51aac` (parent `3f02232`, the HADAL hub update; no force push).
- Working branch commit: `261ad76` on `freebuff/926e0463f7ed8990bc25a451` (source, docs, tests, evidence).
- Live URLs checked: `https://qynl.github.io/GamesFreebuff/` and `https://qynl.github.io/GamesFreebuff/last-return/`.
- `https://qynl.github.io/GamesFreebuff/last-return/assets/index-CIdGz_vj.js` (824,294 bytes) and `index-DqMFd66T.css` (46,108 bytes) returned HTTP 200, as did `card.jpg`.
- The live browser run clicked the LAST RETURN card, reached `/last-return/`, booted the game and populated the title with seed `BLACKWATER-01`. `60-hub-desktop.png`, `61-live-title.png` and `62-hub-mobile.png` were captured from this live run.

## Visual evidence

| File | Content |
| --- | --- |
| `40-title.png` | Clean title screen over live 3D (1280 × 720) |
| `card-a.png`, `card-b.png`, `card-c.png` | Breaker room, LiDAR pulse, Still at 3.4 m |
| `01-start-medium.png`, `02-breaker-medium.png` | Opening frame and breaker room, medium |
| `01-start-high.png`, `02-breaker-high.png` | Same views with reflection + SSAO, high |
| `30-still.png` | Still observed in a corridor |
| `31-locker.png` | Locker interior overlay |
| `32-jumpscare.png` | Jumpscare frame (image frozen at full scale for the capture) |
| `10-keypad.png`, `11-echo.png`, `12-note.png`, `13-map.png`, `14-pause.png`, `15-summary.png`, `23-failure.png` | Core UI screens |
| `41-manual.png`, `42-settings.png`, `43-archive.png` | Title modals |
| `60-hub-desktop.png`, `60-hub-full.png`, `61-live-title.png`, `62-hub-mobile.png` | Updated five-card hub (viewport + full page) and live-path title |
| `63-mobile-title.png`, `64-mobile-game.png`, `65-mobile-map.png` | Mobile 390 × 844 screens |

## Not verified

- Real-GPU frame rate and thermals. This VM has no hardware GPU; only SwiftShader was available.
- Physical phones or tablets, iOS Safari, Android Chrome, Firefox, and pointer-lock capture in a headed browser. Mobile was checked through Chromium mobile emulation with touch events, not on a device.
- Audio by ear. Audio graph and calls run without console errors, but the synthesized mix was not listened to.
- A complete human playthrough for pacing/run length. Scripted runs used hooks to teleport between objectives, so a real 8–15 minute run was not timed.
- GitHub Pages caching in other regions or CDNs. After the push, the production hub and `/last-return/` were loaded from `https://qynl.github.io/GamesFreebuff/` in headless Chromium (13 / 13 checks, 0 console issues; all 5 card images and both built assets returned HTTP 200). A stale cache from another network was not tested.
- `generate_image` timed out repeatedly; every visual asset, including the jumpscare portrait, is generated procedurally in code.
