/** Client-side Variant Daily progress — one attempt / day, streak, device board. */

export type VariantDailyBoardEntry = {
  id: string;
  name: string;
  score: number;
  points: number;
  tierLabel: string | null;
  acceptedLabel: string | null;
  submitted: string | null;
  at: string;
  date: string;
};

export type VariantDailyResult = {
  date: string;
  packId: string;
  score: number;
  points: number;
  tier: string | null;
  tierLabel: string | null;
  acceptedLabel: string | null;
  submitted: string | null;
  timedOut: boolean;
  passed: boolean;
  rankTitle: string;
  at: string;
};

export type VariantDailyStreakState = {
  count: number;
  lastDate: string | null;
  best: number;
};

const NAME_KEY = 'krillion.vdg.diverName';
const BOARD_KEY = 'krillion.vdg.board.v1';
const STREAK_KEY = 'krillion.vdg.streak.v1';
const COMPLETED_KEY = 'krillion.vdg.completed.v1';
const RESULT_KEY = 'krillion.vdg.results.v1';

const BOARD_EVENT = 'krillion:vdg-progress';

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function getVdgDiverName(): string {
  if (typeof window === 'undefined') return 'Player';
  const n = localStorage.getItem(NAME_KEY)?.trim();
  return n && n.length > 0 ? n.slice(0, 16) : 'Player';
}

export function setVdgDiverName(name: string) {
  if (typeof window === 'undefined') return;
  const cleaned = name.trim().slice(0, 16) || 'Player';
  localStorage.setItem(NAME_KEY, cleaned);
  notifyVdgProgress();
}

export function getVdgBoardEntries(date: string): VariantDailyBoardEntry[] {
  if (typeof window === 'undefined') return [];
  const all = safeParse<VariantDailyBoardEntry[]>(localStorage.getItem(BOARD_KEY), []);
  return all
    .filter((e) => e.date === date)
    .sort((a, b) => b.score - a.score || a.at.localeCompare(b.at));
}

export function submitVdgBoardEntry(input: {
  date: string;
  score: number;
  points: number;
  tierLabel: string | null;
  acceptedLabel: string | null;
  submitted: string | null;
}): VariantDailyBoardEntry {
  const entry: VariantDailyBoardEntry = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name: getVdgDiverName(),
    score: input.score,
    points: input.points,
    tierLabel: input.tierLabel,
    acceptedLabel: input.acceptedLabel,
    submitted: input.submitted,
    at: new Date().toISOString(),
    date: input.date,
  };

  const all = safeParse<VariantDailyBoardEntry[]>(localStorage.getItem(BOARD_KEY), []);
  const filtered = all.filter(
    (e) => !(e.date === entry.date && e.name.toLowerCase() === entry.name.toLowerCase())
  );
  const prev = all.find(
    (e) => e.date === entry.date && e.name.toLowerCase() === entry.name.toLowerCase()
  );
  // One official attempt — keep first submission only for that name/day
  if (!prev) {
    filtered.push(entry);
  } else {
    filtered.push(prev);
  }

  localStorage.setItem(BOARD_KEY, JSON.stringify(filtered.slice(-200)));
  markVdgCompleted(input.date);
  bumpVdgStreak(input.date);
  notifyVdgProgress();
  return entry;
}

export function saveVdgResult(result: VariantDailyResult) {
  if (typeof window === 'undefined') return;
  const all = safeParse<VariantDailyResult[]>(localStorage.getItem(RESULT_KEY), []);
  const filtered = all.filter((r) => r.date !== result.date);
  filtered.push(result);
  localStorage.setItem(RESULT_KEY, JSON.stringify(filtered.slice(-90)));
  notifyVdgProgress();
}

export function getVdgResult(date: string): VariantDailyResult | null {
  if (typeof window === 'undefined') return null;
  const all = safeParse<VariantDailyResult[]>(localStorage.getItem(RESULT_KEY), []);
  return all.find((r) => r.date === date) ?? null;
}

export function getVdgStreak(): VariantDailyStreakState {
  if (typeof window === 'undefined') return { count: 0, lastDate: null, best: 0 };
  return safeParse<VariantDailyStreakState>(localStorage.getItem(STREAK_KEY), {
    count: 0,
    lastDate: null,
    best: 0,
  });
}

function prevUtcDate(date: string): string {
  const d = new Date(`${date}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() - 1);
  return d.toISOString().slice(0, 10);
}

function bumpVdgStreak(date: string) {
  const cur = getVdgStreak();
  if (cur.lastDate === date) {
    localStorage.setItem(
      STREAK_KEY,
      JSON.stringify({ ...cur, best: Math.max(cur.best, cur.count) })
    );
    return;
  }

  let count = 1;
  if (cur.lastDate && cur.lastDate === prevUtcDate(date)) {
    count = cur.count + 1;
  }

  const next: VariantDailyStreakState = {
    count,
    lastDate: date,
    best: Math.max(cur.best, count),
  };
  localStorage.setItem(STREAK_KEY, JSON.stringify(next));
}

function markVdgCompleted(date: string) {
  const set = new Set(safeParse<string[]>(localStorage.getItem(COMPLETED_KEY), []));
  set.add(date);
  localStorage.setItem(COMPLETED_KEY, JSON.stringify([...set].slice(-90)));
}

export function hasVdgCompletedDate(date: string): boolean {
  if (typeof window === 'undefined') return false;
  const set = new Set(safeParse<string[]>(localStorage.getItem(COMPLETED_KEY), []));
  return set.has(date);
}

export function notifyVdgProgress() {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new Event(BOARD_EVENT));
}

export function onVdgProgress(cb: () => void) {
  if (typeof window === 'undefined') return () => undefined;
  window.addEventListener(BOARD_EVENT, cb);
  window.addEventListener('storage', cb);
  return () => {
    window.removeEventListener(BOARD_EVENT, cb);
    window.removeEventListener('storage', cb);
  };
}
