# LAST RETURN — Art Bible

**Fantasy:** One surveyor, one field pulse, and an abandoned Meridian Survey annex that only holds still where the pulse has reached.

**Signature frame:** Eye-level view down a flooded brutalist corridor. The handheld torch throws a warm, breathing cone over wet concrete and painted steel; a pale cyan field pulse expands through the air and flashes off the wet floor. At the far end, inside the last return, stands a tall humanoid silhouette, seen as a wet, bony body with a pale cyan rim. The fog is dark teal-black. The floor is a second, broken copy of the room.

**Palette**

| Token | Hex | Role |
| --- | --- | --- |
| Void | `#05080a` | Fog, unlit rooms, page ground |
| Wet concrete | `#aab5b4` | Walls, floors, neutral mid-tone |
| Field cyan | `#8cf3ff` | Pulse flash, echo wisps, instrument accent, Still rim |
| Sodium amber | `#ffa34d` | Emergency lamps, torch bounce, primary action |
| Lockdown red | `#ff5145` | Danger, third beacon, attack warning |
| Bone | `#ece6d6` | Titles, body copy, readable labels |

**Type**

- Display: **Big Shoulders Display** (condensed industrial signage). Sizes 20 / 28 / 40 / 64 / clamp(56–132) px.
- Instrument and body: **IBM Plex Mono** (readouts, labels, notes). Sizes 10 / 12 / 14 / 16 px. Uppercase only in true instrument labels, never in paragraphs.

**Light key:** Dark teal-black exponential fog with a low hemisphere fill and a PMREM environment map so metals and wet surfaces catch real reflections. A warm handheld torch (intensity 92, cone 0.5 rad, distance 26 m, 1024 shadow map, procedural beam cookie, short bounce light) is the primary light. Practical lamps are brighter and carry glow halos and soft view-facing beam shafts. Eight pooled point lights follow the nearest practicals; high adds one shadow-casting spot and ultra two. The pulse adds one physical flash spot and a brief screen flash. One ACES tone map at exposure 1.36 in the final pass.

**Material key:** Three families: (1) wet, puddled concrete with a planar reflection on high/ultra; (2) oxidised painted steel; (3) stained plaster with mould. Each family carries generated normal and roughness maps. Floor, walls and props are tinted brighter so shading reads under the warm torch. There are no point clouds, dots, grids or wireframe overlays anywhere.

**Camera:** 1.68 m eye height, 1.05 m crouched. Base FOV 68°, sprint 74°, damped. Subtle footstep bob and breathing sway. No camera roll beyond 0.7°. Title camera is a 0.25 m/s drift through the live site, not a static menu. Mouse look is smoothed: no snap on pointer lock, no jump on large spikes.

**The Still and the jumpscare:** The Still is a tall, gaunt, asymmetric figure: grey-green mottled skin with wet glints, a low skull-like head with a heavy brow, deep dark sockets and dark wet eyes that only catch light, a nasal cavity, a torn wide maw with long uneven teeth and a hinged jaw, a ribbed torso and scoliotic spine, long arms with clawed fingers and toes. A pale cyan fresnel rim brightens when it is scanned, stunned, close or chasing; a soft halo and wet-surface glints replace the old point cloud. It must never read as a glowing-eyed robot. The jumpscare is the same rig in-engine filling the lens: claws raised, maw open, warm key light and a cool rim, torch choked, hard frame and corner brackets, slipping rows, red/cyan ghosting and extra chromatic aberration. No 2D portrait, no flat illustration.

**Boldness:** The field pulse is the one loud thing. A bright cyan wavefront sweeps the geometry for 0.92 s, a real flash light rakes the walls and the wet floor answers with a pale rim. HUD, hub card and menus stay quiet around it.

**Never**

1. No cartoon gore, no synthesised "spooky" purple gradients, no neon synthwave palette.
2. No wall of equal rounded cards; HUD uses hairline rules, instrument type and open space.
3. No jump-scare-only design; the main scare is a rule the player can learn, test and survive.
4. No pure black frame without a readable exit, lamp or pulse return.
5. No point cloud, raster dots, scan grid or wireframe overlay.

**Quality bar:** Any paused frame should be screenshot-worthy: a warm pool of torch light, a dark place to rest, a warm practical halo, and a wet reflection.

## Visual overhaul (latest)

- **PBR surfaces:** every bucket material uses generated normal and roughness maps with environment-map reflections. Bucket tints are brighter and cleaner; plaster mould is desaturated.
- **Lighting:** warm torch with cookie map, shadow map, bounce light and a stronger view-facing beam cone with halo. Eight-light pool plus one shadow spot on high and two on ultra. PMREM environment built once from a small procedural room (`buildEnvironmentMap`), scene environment intensity 0.5 (0.35 in lockdown), hemisphere 0.38.
- **Post:** FXAA, unsharp mask, SSAO on high/ultra, gentler bloom, warm halation, ACES exposure 1.36, light vignette 0.3 and grain 0.022. No scanlines. 8×8 Bayer dithering only.
- **Air:** dust motes are instanced soft quads that flare in the torch cone (no `THREE.Points`). Echo wisps and pulse echoes are soft glow sprites with thin rings.
- **Pulse:** `PulseField` in `pulse.ts` is pure math: an expanding wavefront that stuns and maps rooms. Its visible side is a flash light, a wall-sweep wavefront highlight in the wet-floor shader and a screen flash. No points survive on geometry.
- **Wet floor:** planar reflector with puddle mask, ripple rings and a pulse-driven pale rim; no pulse ring graphic or scan grid.
- **Still:** no surface point cloud; pale cyan rim, soft glow sprite and wet highlights driven by `uStillRim`.
- **Title:** the camera drifts through the live site; at intervals a pale smoky apparition stands in the corridor beside the title panel.
- **Sound key:** unchanged from the score pass: D minor motif family, felt piano and glass bell over pad and cello, tremolo minor seconds under tension, 126 BPM ostinato in chase, Picardy third for escape, low cluster for failure.

## One identity per room

- **Per-room light:** each room keeps one dim practical lamp (flickering, warm in dorm/chapel/intake/utility, teal in hydro, cool white in lab). Extra lamps are mostly dead. Darkness stays the default; the breathing torch and the pulse carry the frame.
- **Per-room atmosphere:** fog colour and density, colour grade and lamp scale follow the room's theme and feature. Teal wet hydroponics (stairwell) and cistern (collapsed wall), warm flooded dorm, amber pillar chapel, cyan-white lab (collapsed wall), warm dead-end utility, dark dead-end bunk room, suspended-ceiling archive, warm intake with catwalk.
- **Screenshots:** room frames in `evidence/last-return/` show the nine BLACKWATER-01 rooms, each from a diagonal vantage with the HUD marked `· MEASURED`.
