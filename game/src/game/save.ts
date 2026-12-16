/** Persistent settings and survey archive. Safe when storage is blocked. */

export type Quality = 'ultra' | 'high' | 'medium' | 'low';
export type Difficulty = 'guided' | 'field' | 'deep';

export interface Settings {
  quality: Quality;
  sensitivity: number;
  invertY: boolean;
  master: number;
  reducedMotion: boolean;
  reducedFlashes: boolean;
  hudScale: number;
}

export interface ArchiveEntry {
  id: string;
  kind: 'echo' | 'note';
  title: string;
  body: string;
  source: string;
  foundAt: string;
}

export interface RunRecord {
  seed: string;
  site: string;
  ended: 'extracted' | 'lost';
  ending: string;
  rank: string;
  timeSec: number;
  echoes: number;
  notes: number;
  caches: number;
  date: string;
}

export interface SaveData {
  version: number;
  settings: Settings;
  archive: ArchiveEntry[];
  bestRank: string;
  bestTimeSec: number | null;
  runs: RunRecord[];
  seenTips: boolean;
}

const KEY = 'last-return.save.v1';
const RANK_ORDER: Record<string, number> = { S: 5, A: 4, B: 3, C: 2, D: 1 };

export function defaultSettings(): Settings {
  const cores = typeof navigator !== 'undefined' ? navigator.hardwareConcurrency || 4 : 4;
  const coarse = typeof matchMedia !== 'undefined' && matchMedia('(pointer: coarse)').matches;
  const quality: Quality = coarse ? 'medium' : cores >= 8 ? 'high' : 'medium';
  return {
    quality,
    sensitivity: 1,
    invertY: false,
    master: 0.85,
    reducedMotion: false,
    reducedFlashes: false,
    hudScale: 1,
  };
}

export function defaultSave(): SaveData {
  return {
    version: 1,
    settings: defaultSettings(),
    archive: [],
    bestRank: '—',
    bestTimeSec: null,
    runs: [],
    seenTips: false,
  };
}

export function loadSave(): SaveData {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return defaultSave();
    const parsed = JSON.parse(raw) as Partial<SaveData>;
    const merged = { ...defaultSave(), ...parsed, settings: { ...defaultSettings(), ...(parsed.settings ?? {}) } };
    if (!Array.isArray(merged.archive)) merged.archive = [];
    if (!Array.isArray(merged.runs)) merged.runs = [];
    return merged;
  } catch {
    return defaultSave();
  }
}

export function writeSave(data: SaveData): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    // Storage can be blocked in private browsing; the game still runs.
  }
}

export function addArchiveEntry(data: SaveData, entry: Omit<ArchiveEntry, 'foundAt'>): boolean {
  if (data.archive.some((e) => e.id === entry.id)) return false;
  data.archive.push({ ...entry, foundAt: new Date().toISOString() });
  return true;
}

export function recordRun(data: SaveData, run: RunRecord): { newBest: boolean } {
  let newBest = false;
  if (run.ended === 'extracted') {
    const prev = data.bestTimeSec;
    const rankBetter = (RANK_ORDER[run.rank] ?? 0) > (RANK_ORDER[data.bestRank] ?? 0);
    const sameRankFaster = run.rank === data.bestRank && (prev === null || run.timeSec < prev);
    if (rankBetter || sameRankFaster || data.bestRank === '—') {
      data.bestRank = run.rank;
      data.bestTimeSec = run.timeSec;
      newBest = true;
    }
  }
  data.runs.unshift(run);
  data.runs = data.runs.slice(0, 12);
  writeSave(data);
  return { newBest };
}

export function formatTime(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}
