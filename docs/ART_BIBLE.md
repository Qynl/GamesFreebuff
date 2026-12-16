# LAST RETURN — Art Bible

**Fantasy:** One surveyor, one scanner, and an abandoned relay annex that only exists where the pulse has reached.

**Signature frame:** Eye-level view down a flooded brutalist corridor. Wet concrete mirrors a single amber emergency lamp and the cyan rings of a LiDAR pulse. At the far end, just inside the last return, stands a tall humanoid silhouette, half dissolved into measured points of light. The fog is black. The floor is a second, broken copy of the room.

**Palette**

| Token | Hex | Role |
| --- | --- | --- |
| Void | `#05080a` | Fog, unlit rooms, page ground |
| Wet concrete | `#5f6b6c` | Walls, floors, neutral mid-tone |
| Return cyan | `#8cf3ff` | Scanner points, measured edges, primary instrument accent |
| Sodium amber | `#ffa34d` | Emergency lamps, warm practical light, primary action |
| Lockdown red | `#ff5145` | Danger, third beacon, attack warning |
| Bone | `#ece6d6` | Titles, body copy, readable labels |

**Type**

- Display: **Big Shoulders Display** (condensed industrial signage). Sizes 20 / 28 / 40 / 64 / clamp(56–132) px.
- Instrument and body: **IBM Plex Mono** (readouts, labels, notes). Sizes 10 / 12 / 14 / 16 px. Uppercase only in true instrument labels, never in paragraphs.

**Light key:** Near-black exponential fog. Low hemisphere fill so silhouettes survive. A tight handheld spot for the flashlight. Sparse warm sodium lamps for rest points. Emissive-only cyan for scan returns and beacon screens. Lockdown moves all practicals to red. Single tone map (ACES) in the final composite pass.

**Material key:** Three families: (1) wet, puddled concrete with planar reflection; (2) oxidised steel, painted and chipped; (3) stained plaster and mould. Every prop uses one of these families plus imported colour. Glass, cloth and paper are exceptions with their own roughness. LiDAR points use additive cyan on top of real light, never replace it.

**Camera:** 1.68 m eye height, 1.05 m crouched. Base FOV 68°, sprint 74°, damped. Subtle footstep bob and breathing sway. No camera roll beyond 0.7°. Title camera is a 0.25 m/s drift through the live site, not a static menu.

**The Still and the jumpscare:** The Still is a tall, gaunt, asymmetric scanned figure: grey-green mottled skin with wet glints, a low skull-like head with a heavy brow, deep dark sockets and dark wet eyes that only catch light, a nasal cavity, a permanently torn wide maw with long uneven teeth and a hinged jaw, a ribbed torso and scoliotic spine, long arms with clawed fingers and toes, a cyan fresnel rim and a point cloud shimmering on its surface when scanned, stunned or close. It must never read as a glowing-eyed robot. Close up it stays readable as a wet, bony body under the points, not a blizzard of light. The jumpscare is the same rig in-engine filling the lens: claws raised, maw open, warm key light and a cool rim, torch choked, hard frame and corner brackets, slipping scan rows, red/cyan ghosting and extra chromatic aberration. No 2D portrait, no flat illustration.

**Boldness:** The LiDAR pulse is the one loud thing. It is a real 3D point cloud lit by an expanding sphere, a depth wavefront rim, and a matching reflection in the wet floor. HUD, hub card and menus stay quiet around it.

**Never**

1. No cartoon gore, no synthesised "spooky" purple gradients, no neon synthwave palette.
2. No wall of equal rounded cards; HUD uses hairline rules, instrument type and open space.
3. No jump-scare-only design; the main scare is a rule the player can learn, test and survive.
4. No pure black frame without a readable exit, lamp or scan return.

**Quality bar:** Any paused frame should be screenshot-worthy: a bright measured edge, a dark place to rest, a warm practical, and a wet reflection.

## Light, water and film pass (latest)

- **Practical lamps:** every working lamp gets a soft halo sprite and an additive cone shaft; room lamps use the larger class, corridor lamps the smaller. Both follow flicker, blackout and lockdown colour; shafts add volume to wet air and double in the floor reflection.
- **Water:** flooded floors carry slow expanding drip ripple rings in puddles and a crisper reflection.
- **Film:** a halation block in the final grade bleeds a warm tint `(1.0, 0.8, 0.64)` out of values above 0.82 (ultra 1.15, high 0.95, medium 0.65, low off). Bloom radius 0.72, threshold 0.72; exposure 1.22; vignette 0.44.
- **Air:** low mist billboards (5 / 8 / 11 / 14 by tier) drift around the camera and fade near the lens.
- **Title:** the camera drifts through the live site; at intervals a pale smoky apparition stands in the corridor to the right of the title panel.
- **Sound key:** D minor motif family — felt piano and glass bell over pad and cello, tremolo minor seconds under tension, 126 BPM ostinato in chase, Picardy third for escape, low cluster for failure.

## One identity per room (previous pass)

- **Per-room light:** each room keeps one dim practical lamp (flickering, warm in dorm/chapel/intake/utility, teal in hydro, cool white in lab). Extra lamps are mostly dead. Darkness stays the default; the breathing torch and the pulse carry the frame.
- **Per-room atmosphere:** fog colour and density, colour grade and lamp scale follow the room's theme and feature. Teal wet hydroponics (stairwell) and cistern (collapsed wall), warm flooded dorm, amber pillar chapel, cyan-white lab (collapsed wall), warm dead-end utility, dark dead-end bunk room, suspended-ceiling archive, warm intake with catwalk.
- **Beam and dust:** the torch cone is tight (0.46 rad, reach 5.6 m) with breathing; dust motes flare inside the cone instead of glowing evenly. Vignette 0.46 and grain 0.05.
- **Screenshots:** `new-room-0..8-*.png` in `evidence/last-return/` show the nine BLACKWATER-01 rooms after a pulse, each from a diagonal vantage with the HUD marked `· MEASURED`.
