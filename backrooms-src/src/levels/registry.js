import { createLevel0 } from './level0.js';

// The engine loads levels through this registry. Adding Level 1 later means
// adding one module here; streaming, collision, lighting, HUD, notes, audio and
// entity rules are all driven by the level object.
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
    alias: 'Unmapped',
    tagline: 'Next descent',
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
