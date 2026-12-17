# LAST RETURN — Game Design

## Pitch

**LAST RETURN** is a first-person procedural survival horror game. You are a contract surveyor entering a facility that is missing from every map. Your field pulse is the only instrument that can map the place. It is also the only thing that can hold back what walks there.

The dark is not empty. It is unmeasured.

## Route and collection fit

- Live route: `https://qynl.github.io/GamesFreebuff/last-return/`
- Hub: fifth card in the QYNL library on `https://qynl.github.io/GamesFreebuff/` (shown in the centred second row of a 3 + 2 grid on wide screens)
- Title: **LAST RETURN** — *Procedural Survival Horror*
- One run: 8–15 minutes. No install, no account, no network calls at runtime.

## Player verbs

| Input | Action |
| --- | --- |
| `W A S D` | Walk |
| Mouse | Look (click canvas to capture pointer) |
| `Shift` | Sprint (noisy, wakes the Still faster) |
| `C` or `Ctrl` | Crouch (quiet) |
| `F` | Flashlight on/off |
| `Q` or right mouse | Fire a field pulse (costs charge, cooldown) |
| `E` | Interact, hold for beacons/breaker/lift, hide in lockers |
| `M` or `Tab` | Survey map and objectives |
| `Escape` | Pause, settings, quit to hub |
| `1` / `2` / `3` | Difficulty on title screen |

Touch devices get a left stick, right swipe look, and buttons for pulse, interact, torch, sprint and map.

## Main loop

1. **Enter the annex.** The entry room contains the extraction lift, one note and one supply cache.
2. **Reset the distribution board.** Find the power room. Before this, beacons report *NO BUS POWER*.
3. **Align three survey beacons.** Each sits in a different generated room. Aligning one restores 35% charge, 40 composure, turns on a room lamp, and wakes the Still further.
4. **Measure or avoid the Still.** It closes distance only while unobserved. Looking at it or catching it in a field pulse freezes it. A close pulse staggers and pushes it back. Lockers hide you.
5. **Complete optional work.** Recover echoes, read field notes, open the sealed archive, collect caches.
6. **Reach the extraction lift.** The third beacon starts lockdown. Hold `E` at the entry lift to finish the survey and see which ending you earned.

## Generated sites

- 25 × 25 logical tile grid, 3.2 m per tile. Generator produces 9 themed rooms joined by 1-tile corridors plus extra loops. Generator tests enforce exactly 9 rooms across 600 seeds.
- Every seed produces a site name, station code, survey date, room graph, props, lights, hazards, echoes, notes, caches, archive room, breaker room, three beacon rooms and extraction room.
- Six room themes: **Intake**, **Containment Lab**, **Hydroponics**, **Dormitories**, **Chapel**, **Utility**. A run uses at least five of them where room count allows.
- The sealed **Survey Archive** has a closed keypad door. Its 4-digit code is written on a random field note. Opening it yields the **Anomaly Core** and a unique archive note. The core upgrades the ending.
- Modes: **Daily site** (date seed), **New site** (random seed), **Custom seed** (typed code). Seed is shown in HUD pause and summary so runs can be shared.

## Optional objectives and rewards

| Thing | Per run | What it does |
| --- | --- | --- |
| Echo traces | 5–6 | Short recovered audio log and vignette, apparition flash, score, ending quality |
| Field notes | 7–8 | Lore, practical hints, one carries the archive code |
| Supply caches | 3–4 | Restore battery and composure, one may be a spare fuse for the archive panel |
| Survey Archive | 1 room | Keypad puzzle, Anomaly Core, rare note, extra cache |
| Lockers | 5–8 | Enter with `E`; the Still loses you if it did not see you enter |
| Survey map | Always | Blueprint of scanned layout, player heading, known objectives, legend |

## Echoes (one per theme, chosen for the run)

- **Intake — "Forty-One Seconds"**: the intercom keeps calling a name that is not yours.
- **Containment — "Subject Nine"**: a tank breathes when the scanner is off.
- **Hydroponics — "Root Memory"**: something learned to grow towards the pulse.
- **Dormitory — "Lullaby"**: a bed still holds the shape of someone measured.
- **Chapel — "Vigil"**: the candles burn cold when you enter the return.
- **Utility — "Last Broadcast"**: a dead radio repeats your own footsteps.

Each echo shows a short vignette, then adds its title to the survey archive.

## Field notes (lore threads)

1. Survey protocol: scanner, pulse, observation rule.
2. Blackwater Annex history: closed after the 1994 "deep return".
3. Incident: personnel imaged *after* their last heartbeat.
4. The Still: it closes distance while outside the return.
5. How to survive: pulse repels, gaze holds, lockers hide.
6. Archive notice plus the 4-digit code.
7. Handwritten addendum: "It cannot close a gap you keep measured."
8. Archive-only: what the anomaly core really is.

## The Still — rules and AI

- **Physical:** about 2.7 m tall, gaunt and hunched, grey-green mottled skin with ribs, a scoliotic spine and joint creases, a low skull-like head with a heavy brow, deep sockets, a nasal cavity and a wide torn maw, dark wet eyes that catch light instead of glowing, long arms with clawed fingers, and a pale cyan fresnel rim with a soft halo that brightens under scan, when stunned, when close or in chase. No point cloud, no gore.
- **Observation:** frozen while inside the central 26° of the camera view with clear line of sight, or while a recent field pulse is on it. When not observed, it navigates the grid toward the player.
- **Stalk state:** speed 0.9–1.3 m/s (mode-dependent), prefers edge-of-fog appearances. It periodically relocates to an unseen cell 8–14 m from the player.
- **Chase state:** triggered within 6.5 m or by loud sprinting at close range. Speed 2.9–3.8 m/s, slowed to 0.7 m/s while observed until it is within 3.2 m.
- **Field pulse:** a pulse with a line of sight and within 15 m freezes it for 3–4 s and teleports it to a retreat cell 9–14 m away. Cooldown prevents stun-locking.
- **Flashlight:** does not stop it. It only helps you see.
- **Lockers:** entering hides the player. The Still knows the player entered when it is active, not stunned, within 14 m with line of sight and either observing the player or chasing within 6 m; it then attacks the locker. Otherwise it searches near the locker for about 4 s and relocates away.
- **Attack:** within 1.15 m. Jumpscare, screen tear, stinger, −45 composure, entity retreats 10–16 m, 8 s grace. At 0 composure the survey fails.
- **Composure:** 0–100. Drains near the Still, regenerates after 8 s away from it. Beacons restore 40. At low composure the image warps, the heartbeat rises and the HUD loses signal.
- **Escalation:** breaker wakes it; first beacon starts stalking; second beacon adds relocations and a scripted apparition; third beacon starts lockdown with faster movement, red lamps and louder audio.

## Field survey

- The field pulse reaches 42 m. It is a pure-math wavefront (`PulseField` in `pulse.ts`) with no points, rasters or dots. Visually it drives a cyan wavefront highlight on the geometry, a brief flash light in the world, a pale rim in the wet floor and a short screen flash. Room survey state persists for the rest of the run, including after quality changes.
- Each room starts **UNMEASURED**. A pulse surveys the room the player stands in and every room reachable within five walkable tiles (about 16 m) through doors and corridors; staying in a room for about 3.4 s also maps it. A mapped room adds `· MEASURED` to the HUD, is named on the map, and is announced by the survey comms. Only the room under the player produces the toast and chirp; other reached rooms are reported in one `+N ADJACENT ROOMS MAPPED` line.
- Survey state has one owner, `World` (`surveyRoom`, `surveyedRooms`, `roomSurveyStats`). No point budget exists; quality tiers change resolution, AO, shadow lights, bloom and halation only.

## Score, soundscape and atmosphere pass (latest)

- **Adaptive original score:** every run now has a score in D minor. Title: 64 BPM, low pad, cello, sparse felt piano and glass bell. Explore: 60 BPM, Dm–Bbmaj7–Gm–Asus4, with layers that rise with tension (sub swell, tremolo minor-second strings, heartbeat subs) and leaner notes while calm. Lockdown shifts the progression to Dm–Bb–Ebmaj7–A and adds a distant bell toll. Chase: 126 BPM ostinato, kick, tick, wail and riser. Endings: a Picardy D major bloom for escape, a low cluster with falling notes for failure. Each mode change fades out the previous mode's voices over about a fifth of a second, and the score has its own reverb hall behind the music bus. The score ducks to near silence during the director's hard silence and under pause/read modals, reverb tail included, and returns in step with play.
- **Room scene:** each room theme and feature sets a drone colour and a pool of distant one-shots (water lap, lab hum, glass ping, wood creak, choir swell, bell toll, pipe knock, electric buzz, intercom static, wind gust, rare far whisper) scattered every few seconds.
- **New sounds:** jumpscare hit, Still growl when close, close-pulse stun burst, flooded/sprint/crouch footsteps, relay clicks on the breaker, klaxon tail, bone clicks, two-layer whisper.
- **Light and air:** warm lamp halos and cone shafts in wet air, ripple rings in flooded floors, low drifting mist, film halation on the brightest returns, rounder bloom. Title screen: a pale smoky apparition sometimes stands in the corridor beside the menu.
- **Measured:** `qa-audio.mjs` checks mode changes, scheduling, silence ducking and post-compressor RMS. See `docs/VERIFICATION_REPORT.md`.

## Scare direction

- Opening 30 s: no threat, only wind, drips, distant metal, flickering tube, and small scanner tells. One early chair/object shift when the player looks away.
- Scripted beats: breaker blackout, first beacon silhouette, second beacon corridor apparition with whisper, third beacon red lockdown and announcement.
- Ambient scares pop from a shuffle-bag of nine kinds: lights-blackout, lamp kill, ahead shape, gaze shape, rush, whisper sweep, a scripted Still apparition, HUD ghost text and footsteps behind. The bag avoids an immediate repeat, and a kind that cannot fire goes back for a later cycle.
- First visit to a room can fire one theme event: intercom and a watching shape (intake), three knocks (lab), lamp flicker and a crouched shape (hydro), a music box and lamp kill (dorm), a whisper, stinger and glitch (chapel), steam and a rush (utility).
- The scripted apparition stands in clear view and stays frozen while stared at; it vanishes when a pulse lands, attention breaks or a few seconds pass. Mapping a room can also reveal a shape or the apparition.
- Sound is the primary scare: synthesised wind, room drone, adaptive heartbeat, directional entity footsteps, scanner chirp, pulse echo, distant bangs, stinger cluster, knocks, music box, steam, rustle, intercom crackle and footsteps behind.

## Endings

| Ending | Requirement |
| --- | --- |
| **Unaccounted** | Escape with 0–2 echoes |
| **Witnessed** | Escape with 3–4 echoes, or 5 echoes without the core |
| **Last Return** | Escape with 5+ echoes and the Anomaly Core from the archive |

Failure state: composure reaches zero. Summary shows seed, time, echoes, notes, caches, pulses, distance and rank, with **Retry site**, **New site**, **Return to title**.

## Accessibility and settings

- Quality: Ultra / High / Medium / Low (reflection, AO, bloom, render scale).
- Mouse sensitivity, invert Y, master volume, reduced camera motion, reduced flashes, HUD scale.
- All menus keyboard-operable with visible focus; `prefers-reduced-motion` respected on the hub and menus.
- Colour is never the only signal: icons and labels accompany cyan/amber/red states.
- Pause on Escape; pointer-lock loss opens pause after a short grace.

## Cut list (not shipped)

- Multiplayer, accounts, cloud saves, voice acting, open-world exterior, weapon combat, procedural narrative generation beyond seeded templates, bespoke controller remapping. These would dilute the single-surveyor scanner fantasy.

## Final pass: room identity, scanner coverage and dread (latest)

- **Scanner coverage:** a pulse now surveys the room the player is in and every room reachable within 5 walkable tiles (about 16 m) through doors and corridors. Entering a room and pulsing always measures it; the HUD shows `NAME · MEASURED`, the map and labels name it, and its dense point cloud stays lit for the rest of the run and across quality changes.
- **Room identity:** every room gets its own carved footprint, structural feature, ceiling height, fog colour and density, colour grade, prop set, event text, layout seed and geometry signature. Features: pillars, suspended ceiling, flooded floor, catwalk, stairwell, collapsed wall, dead end. No two rooms in a site share a base shell or a full signature, seed, prop plan or event line; a site always has at least four shapes and six features (enforced in the generator). After props are placed, a feature that cannot be built or leaves no floor space for kits is replaced with a feasible one. Each room records what was built: the built feature, any fallback, the placed kit IDs and the built signature.
- **Survey feedback:** a pulse names the room the player stands in (toast, scanner line, chirp). Other rooms reached through nearby doorways are mapped silently and reported in one extra scanner line.
- **Horror rhythm:** long quiet stretches, then a build (6.5–9.5 s) where the Still peeks at the edge of the beam, a hard silence (about 1.2 s) with ducked audio, one scare from the 9-kind shuffle bag, then a 38–62 s release. The opening quiet is 32–48 s. Theme events fire only on first visit during a quiet beat. No whisper loop, no random scan-reveal ghost. The silence is one state shared by the game clock and the audio: a chase or modal releases the audio duck and restores it in step when play resumes.
- **Light and atmosphere (earlier pass):** tighter warm breathing torch, beam-aware dust, per-room practical lamp (dim, flickering), room-tinted grade, vignette and grain.

## Visual overhaul and mouse fix (latest)

- **No LiDAR visuals:** point clouds, scan fans, dot rasters and scanlines are removed. The field pulse is still gameplay (stun, survey, room mapping) and now reads as a physical cyan wavefront, a flash light, a wet-floor rim and a screen flash. All player-facing text says field pulse, survey or pulse; the scanner comms prefix is `SURVEY //`.
- **Surfaces and light:** generated normal and roughness maps on every material bucket, PMREM environment reflections, brighter cleaner tints, warm torch (intensity 92, cone 0.5 rad, cookie map, 1024 shadow map, bounce light), eight-light pool with one shadow spot on high and two on ultra, brighter practicals with halos and view-facing faded beam shafts.
- **Air and floor:** instanced soft-quad dust motes that flare in the torch cone, echo wisps as glow sprites with thin rings, planar wet-floor mirror with ripple rings and a pulse-driven pale rim, no pulse ring graphic or grid.
- **Film:** FXAA on every tier, unsharp mask, SSAO on high/ultra, gentler bloom, warm halation, ACES exposure 1.36, vignette 0.3, grain 0.022. No scanlines.
- **Still:** the surface cloud is gone; a pale cyan rim, soft glow sprite and wet highlights carry its presence.
- **Mouse look:** `PointerLookGuard` drops post-lock ghost events (70 ms), rejects hard spikes over 420 px and early settle spikes over 130 px in the first 260 ms, clamps single steps to 220 px, queues up to ±360 px, and consumes an exponentially smoothed delta (`rate 28`) each frame in `Player.update`. Pointer lock requests `unadjustedMovement: true` with a plain fallback. Buffers clear on lock change, blur, teleport and locker enter/exit. This removes the snap when turning.
