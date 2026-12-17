# QYNL Games — GamesFreebuff

Live hub: <https://qynl.github.io/GamesFreebuff/>
LAST RETURN: <https://qynl.github.io/GamesFreebuff/last-return/>

This repository holds the QYNL Games browser arcade. The published site lives on the `gh-pages` branch and serves five games:

| Game | Path | Source |
| --- | --- | --- |
| RIVALS | `/rivals/` | published `gh-pages` tree |
| PARADISE VICE | `/paradise-vice/` | published `gh-pages` tree |
| PORTOVELA | `/portovela/` | published `gh-pages` tree |
| HADAL | `/hadal/` | published `gh-pages` tree |
| **LAST RETURN** | `/last-return/` | `game/` in this branch |

## LAST RETURN

A first-person procedural survival horror game. One surveyor, one field pulse, and an abandoned Meridian Survey annex rebuilt from a seed on every run. Pulse the dark to stun the Still and map the rooms, reset the distribution board, align three beacons, survive the lockdown, optionally recover echoes, notes, caches and the Anomaly Core behind the sealed archive keypad, then return to the lift.

The Still moves only while unobserved. Gaze or a field pulse freezes it; a close pulse stuns and displaces it; lockers hide you unless it watched you enter. Composure is your life.

The look is built for a warm handheld torch over PBR wet concrete, painted steel and stained plaster: normal and roughness maps, a PMREM environment, beam cookie shadows, lamp halos and shafts, a planar wet-floor reflector with ripples, instanced dust motes, FXAA and a film grade with warm halation. There are no point-cloud or LiDAR effects. Mouse look is filtered and smoothed so it does not snap on pointer lock or on large input spikes.

An adaptive D minor score (title, explore, chase, good and bad endings) and a themed room soundscape carry the atmosphere.

- Player build: `game/` (TypeScript, Vite 8, Three.js 0.187)
- Design + technical plan: `docs/GAME_DESIGN.md`, `docs/TECHNICAL_PLAN.md`, `docs/ART_BIBLE.md`
- Verification plan + actual results: `docs/VERIFICATION_PLAN.md`, `docs/VERIFICATION_REPORT.md`
- Screenshots, bench JSON: `evidence/last-return/`
- Staging worktree for `gh-pages`: `.live/` (not committed to this branch)

### Develop and check

```bash
cd game
npm install
npm run dev        # local dev server
npm run typecheck
npm test           # generator/invariant tests over 600 seeds + look guard tests
npm run build      # production build in game/dist
```

Browser QA scripts (Playwright, Chromium; software WebGL works in this VM with the `/tmp` sysroot setup used by `scripts/harness.mjs`):

```bash
cd game
node scripts/qa-core.mjs      # core loop, interactions, endings
node scripts/qa-still.mjs     # Still rules, lockers, jumpscare, failure
node scripts/qa-scan.mjs      # no point cloud, pulse, survey, scares
node scripts/qa-rooms.mjs     # room identity, survey persistence, dread rhythm
node scripts/qa-dread.mjs     # dread director cycle
node scripts/qa-ui.mjs        # title modals, settings, seed, pause
node scripts/qa-mobile.mjs    # 390x844 touch layout + controls
node scripts/qa-hub.mjs       # staged hub + navigation (serves .live on :4174)
node scripts/qa-audio.mjs     # adaptive score modes, scheduling, silence duck, RMS
node scripts/bench.mjs        # frame-time evidence -> evidence/last-return/bench.json
```

All art, textures and audio are generated in the browser. Fonts are bundled from `@fontsource`. The game makes no runtime network calls. Save data (archive, best rank/time, settings) stays in `localStorage`.
