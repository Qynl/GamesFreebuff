import type { Layout, NoteSpec } from '../src/game/generator';

export const GRID = 25;
export { Tile, bfsGrid, hasLineOfSight, idx, isOpenWithDoors, isWalkableTile, tileAt } from '../src/game/generator';

export function archiveCodeNote(layout: Layout): NoteSpec | undefined {
  return layout.notes.find((n) => n.type === 'archive_code');
}

export function findRoomOfNote(layout: Layout, type: string): NoteSpec | undefined {
  return layout.notes.find((n) => n.type === type);
}
