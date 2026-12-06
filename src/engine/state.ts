// App state shape and pure reducers. Persisted to the phone by progress.tsx.
import type { StepId } from './types.ts';
import { dayKey, review, strength, type Memory, type Rating } from './srs.ts';
import type { Profile } from './profile.ts';

export interface ConceptProgress {
  steps: Partial<Record<StepId, number>>; // step → ms timestamp when completed
  memory?: Memory;
  /** Marked known from the learner's self-rating (not learned here). The Gym still reviews it. */
  known?: boolean;
}

export interface Settings {
  goal: 10 | 15 | 20 | 30;
  startAt: 'see' | 'try';
  proveDefault: boolean;
  code: boolean;
  codeLang: 'python' | 'sql' | 'both';
  reduceMotion: boolean;
  reminder: string; // 'off' or "HH:MM"
  monty: boolean; // show Monty, the guide
}

export interface AppState {
  version: 2;
  concepts: Record<string, ConceptProgress>;
  cases: Record<string, { chapter: number; answers: Record<number, number>; at?: Record<number, number> }>;
  activity: Record<string, number>; // dayKey → minutes
  reviews: { t: number; correct: boolean }[];
  settings: Settings;
  lastConcept?: string;
  onboarding: Onboarding;
  /** Goal, self-rated level and interests. Absent until the learner builds their path. */
  profile?: Profile;
}

/** First-run state: the intro, the Home pointer, and one-time tips per step. */
export interface Onboarding {
  introDone: boolean;
  pointer: boolean;
  tips: string[];
}

export const initialOnboarding: Onboarding = { introDone: false, pointer: false, tips: [] };

export const defaultSettings: Settings = {
  goal: 15,
  startAt: 'see',
  proveDefault: true,
  code: true,
  codeLang: 'python',
  reduceMotion: false,
  reminder: 'off',
  monty: true,
};

export const initialState: AppState = {
  version: 2,
  concepts: {},
  cases: {},
  activity: {},
  reviews: [],
  settings: defaultSettings,
  onboarding: initialOnboarding,
};

export type ConceptStatus = 'new' | 'learning' | 'mastered' | 'fading';

export const FADING_BELOW = 0.5;

export function statusOf(p: ConceptProgress | undefined, now: number): ConceptStatus {
  if (!p || Object.keys(p.steps).length === 0) return p?.memory ? statusFromMemory(p.memory, now) : 'new';
  if (!p.memory) return 'learning';
  return statusFromMemory(p.memory, now);
}

function statusFromMemory(m: Memory, now: number): ConceptStatus {
  return strength(m, now) < FADING_BELOW ? 'fading' : 'mastered';
}

function addActivity(state: AppState, minutes: number, now: number): Record<string, number> {
  const k = dayKey(now);
  return { ...state.activity, [k]: (state.activity[k] ?? 0) + minutes };
}

export function markStep(state: AppState, id: string, step: StepId, now: number, minutes = 3): AppState {
  const prev = state.concepts[id] ?? { steps: {} };
  if (prev.steps[step]) return { ...state, lastConcept: id };
  return {
    ...state,
    lastConcept: id,
    concepts: { ...state.concepts, [id]: { ...prev, steps: { ...prev.steps, [step]: now } } },
    activity: addActivity(state, minutes, now),
    // Starting a lesson retires the "try your first lesson" pointer on Home.
    onboarding: state.onboarding.pointer ? { ...state.onboarding, pointer: false } : state.onboarding,
  };
}

export function rateConcept(state: AppState, id: string, rating: Rating, correct: boolean | null, now: number): AppState {
  const prev = state.concepts[id] ?? { steps: {} };
  const memory = review(prev.memory, rating, now);
  const steps = prev.steps.lock ? prev.steps : { ...prev.steps, lock: now };
  const reviews = correct === null ? state.reviews : [...state.reviews, { t: now, correct }].slice(-300);
  return {
    ...state,
    concepts: { ...state.concepts, [id]: { ...prev, steps, memory } },
    reviews,
    activity: addActivity(state, 1, now),
  };
}

export function answerCase(state: AppState, caseId: string, chapter: number, choice: number, now: number): AppState {
  const prev = state.cases[caseId] ?? { chapter: 0, answers: {} };
  if (prev.answers[chapter] !== undefined) return state;
  return {
    ...state,
    cases: { ...state.cases, [caseId]: { ...prev, answers: { ...prev.answers, [chapter]: choice }, at: { ...(prev.at ?? {}), [chapter]: now } } },
    activity: addActivity(state, 2, now),
  };
}

export function setCaseChapter(state: AppState, caseId: string, chapter: number): AppState {
  const prev = state.cases[caseId] ?? { chapter: 0, answers: {} };
  return { ...state, cases: { ...state.cases, [caseId]: { ...prev, chapter: Math.max(prev.chapter, chapter) } } };
}

export function dueConcepts(state: AppState, now: number): string[] {
  return Object.entries(state.concepts)
    .filter(([, p]) => p.memory && p.memory.due <= now)
    .sort((a, b) => (a[1].memory!.due - b[1].memory!.due))
    .map(([id]) => id);
}

/** Pick concept ids for a Gym session: due first, then the weakest remembered ones. */
export function gymQueue(state: AppState, now: number, size = 8): string[] {
  const due = dueConcepts(state, now);
  if (due.length >= size) return due.slice(0, size);
  const rest = Object.entries(state.concepts)
    .filter(([id, p]) => p.memory && !due.includes(id))
    .sort((a, b) => strength(a[1].memory, now) - strength(b[1].memory, now))
    .map(([id]) => id);
  const learning = Object.entries(state.concepts)
    .filter(([id, p]) => !p.memory && Object.keys(p.steps).length > 0 && !due.includes(id))
    .map(([id]) => id);
  return [...due, ...rest, ...learning].slice(0, size);
}

export function recallAccuracy(state: AppState, now: number, days = 30): number | null {
  const since = now - days * 24 * 60 * 60 * 1000;
  const recent = state.reviews.filter((r) => r.t >= since);
  if (recent.length === 0) return null;
  return recent.filter((r) => r.correct).length / recent.length;
}

/** Accept saved state from older/newer versions without crashing. */
export function migrate(raw: unknown): AppState {
  if (!raw || typeof raw !== 'object') return initialState;
  const r = raw as Partial<Omit<AppState, 'version'>> & { version?: number };
  const settings = { ...defaultSettings, ...(r.settings ?? {}) };
  // Version 2 added "Prove it" for almost every concept, so it joins the flow by default.
  if ((r.version ?? 1) < 2) settings.proveDefault = true;
  return {
    version: 2,
    concepts: r.concepts ?? {},
    cases: r.cases ?? {},
    activity: r.activity ?? {},
    reviews: Array.isArray(r.reviews) ? r.reviews : [],
    settings,
    lastConcept: r.lastConcept,
    onboarding: { ...initialOnboarding, ...(r.onboarding ?? {}) },
    profile: r.profile,
  };
}

/**
 * Save a profile. Concepts in areas rated "confident" are marked known with a fresh memory, so they
 * leave the path but still come up in the Gym. Known marks from an earlier profile that no longer
 * apply are removed, as long as nothing was actually learned on them.
 */
export function setProfile(state: AppState, profile: Profile, knownIds: Set<string>, now: number): AppState {
  const next: Record<string, ConceptProgress> = { ...state.concepts };
  for (const [id, p] of Object.entries(next)) {
    if (p.known && !knownIds.has(id) && Object.keys(p.steps).length === 0) delete next[id];
  }
  for (const id of knownIds) {
    const p = next[id];
    if (!p) next[id] = { steps: {}, memory: review(undefined, 'good', now), known: true };
  }
  return { ...state, concepts: next, profile };
}
