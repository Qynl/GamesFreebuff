import { createLevel0 } from './level0.js';
import { createLevel1 } from './level1.js';
import { createLevel2 } from './level2.js';

// The engine loads levels through this registry. Streaming, collision,
// lighting, HUD, notes, audio and entity rules are all driven by the level
// object.
export const LEVELS = [
  {
    id: 'level0',
    number: 0,
    name: 'The Lobby',
    alias: 'Threshold',
    tagline: 'The Yellow Hell',
    available: true,
    create: (seed) => createLevel0(seed),
  },
  {
    id: 'level1',
    number: 1,
    name: 'Habitable Zone',
    alias: 'The Habitable Zone',
    tagline: 'Endless concrete and dying lights',
    available: true,
    create: (seed) => createLevel1(seed),
  },
  {
    id: 'level2',
    number: 2,
    name: 'Abandoned Utility Halls',
    alias: 'Pipe Dreams',
    tagline: 'Hot pipes, dead machinery and the road to Level 3',
    available: true,
    create: (seed) => createLevel2(seed),
  },
  {
    id: 'level3',
    number: 3,
    name: 'Electrical Station',
    alias: 'Power Station',
    tagline: 'Registered — not yet mapped',
    available: false,
    create: null,
  },
];

export function getLevelEntry(id) {
  return LEVELS.find((l) => l.id === id) || null;
}

export function createLevel(id, seed) {
  const entry = getLevelEntry(id);
  if (!entry || !entry.available || !entry.create) return null;
  return entry.create(seed);
}
