/** Narrative content for LAST RETURN. Everything here is deterministic and local. */

import { pick, type RNG } from './rng';

export type Theme = 'intake' | 'lab' | 'hydro' | 'dorm' | 'chapel' | 'utility';

/** Structural feature that gives each room a different silhouette and behaviour. */
export type RoomFeature = 'pillars' | 'suspended' | 'flooded' | 'catwalk' | 'stairwell' | 'collapsed' | 'deadend';

export const THEMES: Theme[] = ['intake', 'lab', 'hydro', 'dorm', 'chapel', 'utility'];

export const FEATURE_LABEL: Record<RoomFeature, string> = {
  pillars: 'PILLAR HALL',
  suspended: 'DROPPED CEILING',
  flooded: 'FLOODED FLOOR',
  catwalk: 'CATWALK',
  stairwell: 'STAIRWELL',
  collapsed: 'COLLAPSED WALL',
  deadend: 'SEALED DOOR',
};

export const THEME_LABEL: Record<Theme, string> = {
  intake: 'INTAKE',
  lab: 'CONTAINMENT LAB',
  hydro: 'HYDROPONICS',
  dorm: 'DORMITORIES',
  chapel: 'CHAPEL',
  utility: 'UTILITY',
};

export const THEME_NAMES: Record<Theme, string[]> = {
  intake: ['Reception', 'Triage', 'Waiting Hall', 'Decon Lobby', 'Records Desk', 'Staff Entrance'],
  lab: ['Containment Lab', 'Cold Room', 'Sample Prep', 'Observation', 'Ward C', 'Imaging'],
  hydro: ['Hydroponics', 'Grow Bay', 'Mist House', 'Cistern', 'Seed Vault', 'North Bed'],
  dorm: ['Dormitory', 'Bunk Room', 'Quiet Room', 'Staff Quarters', 'Night Room', 'Bunk Four'],
  chapel: ['Chapel', 'Vigil Room', 'Reading Room', 'Side Chapel', 'Reliquary', 'Still Room'],
  utility: ['Pump Room', 'Power Room', 'Bus Room', 'Plant', 'Boiler', 'Substation'],
};

const SITE_PREFIXES = [
  'Blackwater',
  'Hollis',
  'Marrow',
  'Quiet Lake',
  'Cinder',
  'Ashby',
  'Cold Harbor',
  'Mercer',
  'Ostend',
  'Vale',
];

const SITE_SUFFIXES = ['Annex', 'Relay Station', 'Research Annex', 'Deep Station', 'Field Station', 'Listening Post'];

const SITE_CODES = ['BW', 'HL', 'MR', 'QL', 'CR', 'AB', 'CH', 'MC', 'OS', 'VL'];

export interface SiteMeta {
  siteName: string;
  siteCode: string;
  closedYear: number;
  caseNumber: number;
}

export function buildSiteMeta(rng: RNG): SiteMeta {
  const i = Math.floor(rng() * SITE_PREFIXES.length) % SITE_PREFIXES.length;
  const suffix = pick(rng, SITE_SUFFIXES);
  const num = 2 + Math.floor(rng() * 7);
  return {
    siteName: `${SITE_PREFIXES[i]} ${suffix}`,
    siteCode: `${SITE_CODES[i]}-${String(num).padStart(2, '0')}`,
    closedYear: 1993 + Math.floor(rng() * 6),
    caseNumber: 4 + Math.floor(rng() * 5),
  };
}

export type NoteType =
  | 'protocol'
  | 'history'
  | 'incident'
  | 'still'
  | 'survive'
  | 'archive_code'
  | 'handwritten'
  | 'archive_core';

export interface NoteContent {
  title: string;
  body: string;
  kicker: string;
}

export function noteContent(type: NoteType, code: string): NoteContent {
  switch (type) {
    case 'protocol':
      return {
        kicker: 'MERIDIAN SURVEY · PROTOCOL 7C',
        title: 'Survey protocol',
        body: 'Three beacons. One pulse at a time. Your LiDAR does not decorate the dark; it measures it. Whatever the return shows is there. Whatever it does not show is only late.\n\nKeep the scanner charged. Press Q or right mouse to fire a pulse. It costs 8% charge.',
      };
    case 'history':
      return {
        kicker: 'REGIONAL ARCHIVE · SEALED FILE',
        title: 'The deep return',
        body: 'The annex was closed after the 1994 deep return. The official report says structural collapse. The attachment is a floor plan with one room more than the builders drew.\n\nNobody has surveyed the site since. The lights are still on in some rooms.',
      };
    case 'incident':
      return {
        kicker: 'PERSONNEL LOG · FINAL ENTRY',
        title: 'Forty-one returns',
        body: 'We scanned Ward C after evacuation. Forty-one returns. We evacuated thirty-nine people.\n\nI am not writing this down to frighten anyone. I am writing it because the count is the only part that makes sense.',
      };
    case 'still':
      return {
        kicker: 'FIELD NOTE · UNSIGNED',
        title: 'It moves when unmeasured',
        body: 'It does not blink and it does not breathe. It moves only while it is outside the return.\n\nKeep it measured. Keep the beam on it. If you look away, it closes the gap.',
      };
    case 'survive':
      return {
        kicker: 'SAFETY CARD · TORN CORNER',
        title: 'If it gets close',
        body: 'If the pulse finds it, the pulse throws it back. A stare holds it, but only at distance. If it is already close, do not stare. Run, hide, pulse again.\n\nThe lockers are louder than they look. So are you.',
      };
    case 'archive_code':
      return {
        kicker: 'ARCHIVIST SLIP · TAPED INSIDE',
        title: 'Sealed archive code',
        body: `The sealed room is on the keypad by the east-side corridors. Code ${code}.\n\nThere is an anomaly core inside. Do not let the Still stand between you and the lift once the third beacon wakes.`,
      };
    case 'handwritten':
      return {
        kicker: 'BACK OF SUPPLY MANIFEST',
        title: 'Scrawled warning',
        body: 'It cannot close a gap you keep measured. It learns your footsteps. Walk softly. Hide in the lockers. Leave the lights off if you want to hear it first.\n\nWhen the lamps turn red, it has stopped pretending.',
      };
    case 'archive_core':
      return {
        kicker: 'ANOMALY CORE · INTAKE',
        title: 'What the core remembers',
        body: 'The core is the part of the site that remembers being surveyed. It is not a ghost. It is the measurement left over after the thing measured is gone.\n\nTake it, and the next survey will look back.',
      };
  }
}

export interface EchoContent {
  title: string;
  log: string;
  prompt: string;
}

export const ECHO_CONTENT: Record<Theme, EchoContent> = {
  intake: {
    title: 'Forty-One Seconds',
    prompt: 'Answer the intercom',
    log: 'The intercom clicks on. A voice reads forty-one names. You count the desks: forty. The last name is yours, pronounced in a tense you have not heard before.',
  },
  lab: {
    title: 'Subject Nine',
    prompt: 'Touch the specimen log',
    log: 'The tank is dry. The scanner says something inside is breathing. Three slow returns. Then one that is too tall.',
  },
  hydro: {
    title: 'Root Memory',
    prompt: 'Listen at the planter',
    log: 'Every vine in the bed bends toward your scanner. When the pulse dies, they stay bent toward you.',
  },
  dorm: {
    title: 'Lullaby',
    prompt: 'Lift the music box',
    log: 'A music box plays three notes. The mattress dips in the shape of a child. It asks you to turn the light off.',
  },
  chapel: {
    title: 'Vigil',
    prompt: 'Stand at the altar',
    log: 'The candles are cold. A congregation of shadows kneels in the return. One by one, they turn their heads toward the door.',
  },
  utility: {
    title: 'Last Broadcast',
    prompt: 'Tune the dead radio',
    log: 'The radio finds a frequency. It is your own breathing, one second early.',
  },
};

export const COMMS = {
  intro: [
    'MARA · CONTROL // Feed is live. Find the distribution board. Reset it.',
    'MARA · CONTROL // Then align three survey beacons. Your pulse measures what the dark keeps.',
    'MARA · CONTROL // One thing. If you see a return that does not match a wall, do not walk toward it.',
  ],
  breaker: [
    'MARA · CONTROL // Bus is live. Beacons will take a charge now.',
    'MARA · CONTROL // ...Did something move on your feed just then?',
  ],
  beacon: [
    [
      'MARA · CONTROL // Beacon one aligned. Keep it measured.',
      'MARA · CONTROL // It has noticed you. Charge is restored to your scanner.',
    ],
    [
      'MARA · CONTROL // Beacon two aligned. Your signal is doubling.',
      'MARA · CONTROL // Surveyor. Who is standing behind you?',
    ],
    [
      'MARA · CONTROL // All three aligned. Lockdown is automatic.',
      'MARA · CONTROL // Get to the entry lift. Do not stop for anything.',
    ],
  ],
  noPower: ['SCANNER // Beacon has no bus power. Find the distribution board.'],
  lowBattery: ['SCANNER // Charge critical. Turn off the torch. Let the cell recover.'],
  lowComposure: ['SCANNER // Pulse irregular. Get distance. Breathe.'],
  hidden: ['SCANNER // Locker sealed. Stay quiet.'],
  archiveOpen: ['SCANNER // Archive pressure released. Core returned on your next scan.'],
  noCode: ['SCANNER // Keypad locked. The four-digit code is written on a field note.'],
  wrongCode: ['SCANNER // Code refused. The keypad chirp carried.'],
  seeStill: ['SCANNER // Unmatched return. Shape: humanoid. Subject is observed.'],
  pulseStun: ['SCANNER // Return disrupted. Subject displaced.'],
  liftLocked: ['SCANNER // Extraction lift interlocked until three beacons are aligned.'],
  extraction: ['MARA · CONTROL // Lift rising. Do not look back through the glass.'],
} as const;

export const WHISPERS = [
  '...still here...',
  '...turn it off...',
  '...you measured me...',
  '...forty-one...',
  '...behind the wall...',
  '...don’t blink...',
  '...one of us is late...',
  '...put the light down...',
  '...you missed a room...',
  '...count the returns...',
  '...it is already inside...',
  '...do not map me...',
];

export const GHOST_HUD = [
  '[RETURN 041] NOT IN MANIFEST',
  'COUNT AGAIN',
  'STOP SCANNING THE WALLS',
  'YOU ARE NOT THE FIRST SURVEYOR',
  'IT IS IN THE ROOM YOU JUST LEFT',
  'THE LIFT REMEMBERS YOU',
  'ROOM 0 DOES NOT EXIST',
  'THE SCANNER IS COUNTING YOU',
];

export const ENDINGS = {
  unaccounted: {
    code: 'ENDING 01 / 03',
    title: 'Unaccounted',
    tag: 'You left with a floor plan and nothing that could prove you were inside it.',
    note: 'The lift doors close. In the return behind you, one more silhouette stands where you were.',
  },
  witnessed: {
    code: 'ENDING 02 / 03',
    title: 'Witnessed',
    tag: 'You brought back voices the archive cannot explain.',
    note: 'Control plays the echoes twice. On the second pass, one of them says your name.',
  },
  lastReturn: {
    code: 'ENDING 03 / 03',
    title: 'Last Return',
    tag: 'You carried the core out. The next survey will look back.',
    note: 'The lift reaches the surface. Your scanner wakes on its own and measures the room behind you. It reads you twice.',
  },
} as const;

export const HANDLER_TIPS = [
  'Gaze freezes it. A pulse throws it back. Use the lockers.',
  'Charge recovers while your torch is off.',
  'Red lamps mean lockdown. The Still is faster now.',
  'A pulse pings every beacon and echo through the walls.',
];

export const SCARE_CAPTIONS = [
  'Something moved in the room you just left.',
  'The radio finds a channel between stations.',
  'A locker closes. You did not touch it.',
  'For one frame, the corridor has one more shadow.',
  'Footsteps. Not yours.',
  'The lamp forgets how to stay on.',
  'A door you closed is open again.',
  'The air pressure drops. Something entered the passage.',
];

/** Authored event lines per theme. Each room gets its own line and a feature-specific caption. */
const THEME_EVENT_LINES: Record<Theme, string[]> = {
  intake: [
    'INTERCOM // ...survey team, report to intake. Survey team, report.',
    'INTERCOM // This is a recording. Please do not respond.',
    'INTERCOM // Intake desk, line two. Intake desk, line two.',
    'INTERCOM // We counted nine rooms. The plan shows eight.',
  ],
  lab: [
    'SCANNER // Three impacts. Glass, or bone. Not yours.',
    'SCANNER // The specimen log has a new entry in your handwriting.',
    'SCANNER // Cold room pressure rising. The door is already open.',
    'SCANNER // Sample nine is breathing in time with you.',
  ],
  hydro: [
    'SCANNER // The growth moved against the fan. There is no wind.',
    'SCANNER // Nutrient pump running dry. Something is drinking.',
    'SCANNER // Every vine has turned toward your scanner.',
    'SCANNER // Roots found a pipe that is not on the plan.',
  ],
  dorm: [
    'SCANNER // A music box, winding down. The bunks are empty.',
    'SCANNER // Nine beds made. One is still warm.',
    'SCANNER // The quiet-hours bell rings from inside the wall.',
    'SCANNER // Someone hums three notes, then stops.',
  ],
  chapel: [
    'SCANNER // Four returns in the pews. You are alone.',
    'SCANNER // The candles are cold. The wax is fresh.',
    'SCANNER // A page turns in the register. No hand on it.',
    'SCANNER // The vigil has not ended. The chairs are still kneeling.',
  ],
  utility: [
    'SCANNER // Pressure spike. Something walked through the steam.',
    'SCANNER // Bus voltage is dropping in time with footsteps.',
    'SCANNER // A valve closes three rooms away.',
    'SCANNER // The generator is running. The fuel line is cut.',
  ],
};

/** Feature captions describe what physically moves in that kind of room. */
const FEATURE_EVENT_CAPTIONS: Record<RoomFeature, string[]> = {
  pillars: ['SOMETHING STEPS BETWEEN THE COLUMNS', 'A SHADOW HOLDS BEHIND THE PILLARS'],
  suspended: ['THE CEILING PANELS SETTLE ABOVE YOU', 'A CEILING TILE LIFTS, THEN DROPS BACK'],
  flooded: ['THE WATER MOVES AGAINST THE DRAIN', 'FOOTSTEPS CROSS THE FLOOD'],
  catwalk: ['SOMETHING CROSSES THE CATWALK', 'THE CATWALK RAILING RINGS ONCE'],
  stairwell: ['THREE KNOCKS FROM BELOW THE STAIRS', 'SOMETHING CLIMBS THE STAIRWELL'],
  collapsed: ['DUST FALLS FROM THE BROKEN WALL', 'THE RUBBLE SHIFTS ON ITS OWN'],
  deadend: ['THE SEALED DOOR BULGES, THEN STILLS', 'SOMETHING TRIES THE HANDLE'],
};

export function roomEventContent(theme: Theme, feature: RoomFeature, index: number): { line: string; caption: string } {
  const lines = THEME_EVENT_LINES[theme];
  const caps = FEATURE_EVENT_CAPTIONS[feature];
  const n = Math.max(1, index);
  return {
    line: lines[index % lines.length],
    caption: caps[Math.floor(n / lines.length) % caps.length],
  };
}

/** One scripted scare per room theme, fired once on the first visit. */
export const ROOM_EVENTS: Record<Theme, { line: string; caption: string }> = {
  intake: {
    line: 'INTERCOM // ...survey team, report to intake. Survey team, report.',
    caption: 'THE INTERCOM CLICKS ON BY ITSELF',
  },
  lab: {
    line: 'SCANNER // Three impacts. Glass, or bone. Not yours.',
    caption: 'SOMETHING KNOCKS FROM INSIDE THE COLD ROOM',
  },
  hydro: {
    line: 'SCANNER // The growth moved against the fan. There is no wind.',
    caption: 'SOMETHING CROUCHES BETWEEN THE BEDS',
  },
  dorm: {
    line: 'SCANNER // A music box, winding down. The bunks are empty.',
    caption: 'A LULLABY FROM THE EMPTY BUNKS',
  },
  chapel: {
    line: 'SCANNER // Four returns in the pews. You are alone.',
    caption: 'THE VIGIL IS STILL WATCHING',
  },
  utility: {
    line: 'SCANNER // Pressure spike. Something walked through the steam.',
    caption: 'THE PIPES SCREAM AND THEN STOP',
  },
};
