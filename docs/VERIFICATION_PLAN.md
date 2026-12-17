# LAST RETURN — Verification Plan

Every phase must pass its gate before the next phase. Evidence is stored under `evidence/last-return/`. Actual results and the honest coverage statement are recorded in [VERIFICATION_REPORT.md](./VERIFICATION_REPORT.md).

## 1. Static gates

- `npm run typecheck` — zero TypeScript errors.
- `npm run test` — generator and rules tests pass.
- `npm run build` — production build succeeds; assets use relative paths.
- Link/asset check on the published copy: no missing `/last-return/` assets, no absolute localhost URLs.

## 2. Generator invariants (at least 600 seeds, including daily/custom)

For every seed:

1. Start room, breaker room, archive room and all three beacon rooms exist and are distinct.
2. All required rooms are reachable from start through walkable tiles ignoring the archive door.
3. Archive room remains sealed by `ARCHIVE_DOOR` cells and becomes reachable when those cells are unlocked.
4. Breaker, beacons, echoes, notes, caches, archive keypad and lift each have a non-wall position inside their assigned room and are not inside a prop collider.
5. At least five themes are used when room count allows; at least three themes always.
6. Echo count 5–6, note count 7–8, cache count 3–4, locker count ≥ 4, archive code is 4 digits.
7. Corridor/door geometry is sane: no doorway cell can be isolated, every beacon room has ≥ 1 doorway.
8. Same seed → identical layout hash; different seed → different layout.

## 3. Real-browser scripted playtest (desktop)

Using Playwright against the locally served built site at the same path depth as production:

1. Hub loads, shows 05 games, fifth card links to `/last-return/`, existing RIVALS/PARADISE VICE/PORTOVELA/HADAL cards and their images remain; zero console errors; card opens the game.
2. Title screen renders live 3D, press Enter or click Begin; pointer lock or keyboard fallback enters play.
3. Real key presses move the player, sprint drains/does not break collision, crouch lowers camera.
4. Flashlight toggles; pulse fires, costs battery, shows the field pulse flash and wavefront, cooldown blocks spam. The scene contains no point cloud (`render.points === 0`, zero `Points` objects) and HUD/hub text never says LiDAR.
5. Map opens and closes; pause opens and resumes.
6. Teleport hooks place the player at each objective in turn; real interaction keys:
   - breaker hold completes → objective becomes beacons;
   - each beacon hold completes → power/composure restore and Still escalates;
   - note opens reader and adds to archive; echo triggers vignette and increments count;
   - cache restores battery; keypad accepts the generated code and opens archive;
   - hidden locker enter/exit works;
   - lift hold after third beacon finishes the run and summary matches state.
7. Entity rules: unobserved closes distance, gaze/scan freezes, close pulse stuns/retreats, attack lowers composure, 0 composure reaches fail summary.
8. Persistence: archive/settings survive reload.
9. No console errors or unhandled rejections through the run.

## 4. Visual review (fixed seed and time)

Capture and inspect at least:

- Title screen at 1280 × 720 over live 3D.
- Gameplay corridor and breaker room frames at medium and high, plus a field pulse frame.
- Title, a sample of rooms, the Still at mid and close range, locker, jumpscare, note, echo, keypad, map, pause and summary overlays. No frame may show point-cloud dots, rasters or scanlines.
- The Still observed at 5.2 m and 3.4 m.
- Note, echo, keypad, map, pause, summary and failure overlays.
- Locker overlay and the in-engine jumpscare frame (held at 42% progress for capture).
- Mobile layout at 390 × 844 (hub, title, HUD/touch, map).
- Updated hub at 1440 × 900 and 390 × 844.

Review each for: intentional composition, readable title, dark rest area, HDR bloom not blown out, text contrast, no overlaps/clipping, no default Three.js grey.

## 5. Performance protocol

- `scripts/bench.mjs`: opens the built game with `?adaptive=0&mute=1&quality=<tier>`, starts a run, warms up, calls `window.__LR.bench(4)` and records the renderer, tier, viewport, frame count, average/p95 frame time, draw calls, triangles and point counts in `evidence/last-return/bench.json`. Sample windows are short because software WebGL renders at roughly 1–2.5 FPS.
- Software renderer (SwiftShader) results are reported as relative evidence only, never as real-GPU FPS.
- Adaptive render scale drops by 0.12 when the rolling average FPS of the last four 0.6 s windows is under 32, with a floor of 0.68; it rises by 0.06 above 57 FPS. `?adaptive=0` disables it for fixed-scale captures.

## 6. Mouse feel checks

- Unit tests in `tests/lookGuard.test.ts`: no motion during the 70 ms post-lock grace, hard spikes over 420 px rejected, early settle spikes over 130 px rejected, large steps clamped to 220 px, queue capped at ±360 px, exponential smoothing without overshoot, queue snaps to zero below 0.015, `reset()` clears state, drag/touch pass through unfiltered.
- In-browser: pointer lock does not jump the view on acquire; a synthetic large move spike does not snap the camera; buffered motion is consumed over frames and drains to zero. `snapshot().look` exposes the current guard state for QA.

## 7. Honest coverage statement

Final report must say what was directly observed, what was measured, and what was not tested: real-GPU frame rate, physical phones, Safari/Firefox specifics, audio listening quality (synthesis verified structurally, not by ear), and GitHub Pages propagation time.
