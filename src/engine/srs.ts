// Spaced-repetition scheduling and memory strength. Pure functions: no React, no storage.

export type Rating = 'again' | 'hard' | 'good' | 'easy';

export interface Memory {
  /** Days until recall probability falls to about 37% (e^-1). */
  stability: number;
  /** ms timestamp of the last review. */
  lastReview: number;
  /** ms timestamp when the next review is due. */
  due: number;
  reps: number;
  lapses: number;
}

const MIN = 60 * 1000;
const DAY = 24 * 60 * MIN;

export const ratingIntervals: Record<Rating, string> = {
  again: '10 min',
  hard: '1 day',
  good: '3 days',
  easy: '7 days',
};

/** Schedule the next review after a rating. */
export function review(prev: Memory | undefined, rating: Rating, now: number): Memory {
  const s0 = prev?.stability ?? 0;
  const reps = (prev?.reps ?? 0) + 1;
  let stability: number;
  let intervalMs: number;
  switch (rating) {
    case 'again':
      stability = Math.max(0.5, s0 * 0.5);
      intervalMs = 10 * MIN;
      break;
    case 'hard':
      stability = Math.max(1, s0 * 1.2);
      intervalMs = stability * DAY;
      break;
    case 'good':
      stability = Math.max(3, s0 * 2.5);
      intervalMs = stability * DAY;
      break;
    case 'easy':
      stability = Math.max(7, s0 * 4);
      intervalMs = stability * DAY;
      break;
  }
  return {
    stability,
    lastReview: now,
    due: now + intervalMs,
    reps,
    lapses: (prev?.lapses ?? 0) + (rating === 'again' && reps > 1 ? 1 : 0),
  };
}

/** Estimated recall probability now, between 0 and 1. */
export function strength(mem: Memory | undefined, now: number): number {
  if (!mem) return 0;
  const days = Math.max(0, (now - mem.lastReview) / DAY);
  return Math.exp(-days / Math.max(mem.stability, 0.01));
}

/** Human label for the next review time of a rating, given the current memory. */
export function nextLabel(prev: Memory | undefined, rating: Rating, now: number): string {
  const m = review(prev, rating, now);
  const ms = m.due - now;
  if (ms < DAY) return Math.round(ms / MIN) + ' min';
  const d = Math.round(ms / DAY);
  return d === 1 ? '1 day' : d + ' days';
}

export function isDue(mem: Memory | undefined, now: number): boolean {
  return !!mem && mem.due <= now;
}

export const dayKey = (t: number): string => {
  const d = new Date(t);
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
};

/** Consecutive days with activity, counting back from today (or yesterday if today is empty). */
export function streak(activeDays: Set<string>, now: number): number {
  let t = now;
  if (!activeDays.has(dayKey(t))) t -= DAY;
  let n = 0;
  while (activeDays.has(dayKey(t))) {
    n += 1;
    t -= DAY;
  }
  return n;
}

export const msPerDay = DAY;
