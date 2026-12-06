import type { BandId, Concept, StepId } from './types.ts';
import { statusOf, type AppState, type ConceptStatus } from './state.ts';
import { dayKey, strength } from './srs.ts';
import { caseById } from '../content/cases.ts';
import { bands, concepts, conceptById, layerById, layers, prereqsOf } from '../content/index.ts';
import { hasVideo } from '../content/videos.ts';
import { pathFor } from './path.ts';

export const stepOrder: StepId[] = ['watch', 'see', 'try', 'play', 'prove', 'lock'];

export const stepMeta: Record<StepId, { name: string; sub: string; n: number }> = {
  watch: { name: 'Watch it', sub: 'a short video', n: 1 },
  see: { name: 'Unpack it', sub: 'picture and explanation', n: 2 },
  try: { name: 'Try it', sub: 'by hand', n: 3 },
  play: { name: 'Play with it', sub: 'interactive formula', n: 4 },
  prove: { name: 'Prove it', sub: 'full maths', n: 5 },
  lock: { name: 'Lock it in', sub: 'recall check', n: 6 },
};

/** A step's number for this concept (Watch it is step 1 only when there's a video). */
export function stepNumber(c: Concept, s: StepId): number {
  return s === 'watch' || hasVideo(c.id) ? stepMeta[s].n : stepMeta[s].n - 1;
}

export function availableSteps(c: Concept): StepId[] {
  return stepOrder.filter((s) =>
    s === 'see' || s === 'lock' ? true : s === 'watch' ? hasVideo(c.id) : s === 'try' ? !!c.tryIt : s === 'play' ? !!c.playground : !!c.prove,
  );
}

export function nextStepFor(c: Concept, state: AppState, startAt: 'see' | 'try' = 'see'): StepId {
  const done = state.concepts[c.id]?.steps ?? {};
  // Watch it comes first, but isn't pushed on concepts already under way.
  const started = Object.keys(done).some((s) => s !== 'watch');
  const steps = availableSteps(c).filter((s) => (state.settings.proveDefault || s !== 'prove') && !(s === 'watch' && started));
  const ordered = startAt === 'try' && steps.includes('try') && !done.see ? ['try' as StepId, ...steps.filter((s) => s !== 'try' && s !== 'watch')] : steps;
  return ordered.find((s) => !done[s]) ?? 'lock';
}

export function conceptStatus(state: AppState, id: string, now: number): ConceptStatus {
  return statusOf(state.concepts[id], now);
}

export function conceptStrength(state: AppState, id: string, now: number): number {
  return strength(state.concepts[id]?.memory, now);
}

export function fadingConcepts(state: AppState, now: number, limit = 3): Concept[] {
  return Object.entries(state.concepts)
    .filter(([, p]) => p.memory)
    .map(([id, p]) => ({ id, s: strength(p.memory, now) }))
    .filter((x) => x.s < 0.75)
    .sort((a, b) => a.s - b.s)
    .slice(0, limit)
    .map((x) => conceptById[x.id])
    .filter(Boolean);
}

/** The next concept to start: first in syllabus order that is new and whose prerequisites are underway. */
export function upNext(state: AppState, now: number, limit = 1, preferFull = true): Concept[] {
  // With a profile, the learner's path comes first; the rest of the syllabus follows once it's done.
  if (state.profile) {
    const onPath = pathFor(state.profile).filter((c) => conceptStatus(state, c.id, now) === 'new');
    if (onPath.length) return onPath.slice(0, limit);
  }
  const ready = concepts.filter((c) => {
    if (conceptStatus(state, c.id, now) !== 'new') return false;
    return prereqsOf(c.id).every((p) => conceptStatus(state, p, now) !== 'new');
  });
  const full = ready.filter((c) => !!c.plain);
  const list = preferFull && full.length ? [...full, ...ready.filter((c) => !c.plain)] : ready;
  return list.slice(0, limit);
}

export function continueConcept(state: AppState, now: number): Concept | undefined {
  const id = state.lastConcept;
  if (id && conceptStatus(state, id, now) === 'learning') return conceptById[id];
  const learning = Object.keys(state.concepts).find((cid) => conceptStatus(state, cid, now) === 'learning');
  return learning ? conceptById[learning] : undefined;
}

export function layerProgress(state: AppState, layerId: string, now: number): { done: number; total: number } {
  const ids = concepts.filter((c) => c.layer === layerId).map((c) => c.id);
  const done = ids.filter((id) => {
    const st = conceptStatus(state, id, now);
    return st === 'mastered' || st === 'fading';
  }).length;
  return { done, total: ids.length };
}

export function bandProgress(state: AppState, band: BandId, now: number): number {
  const ls = layers.filter((l) => l.band === band);
  let done = 0;
  let total = 0;
  ls.forEach((l) => {
    const p = layerProgress(state, l.id, now);
    done += p.done;
    total += p.total;
  });
  return total ? done / total : 0;
}

export function statusCounts(state: AppState, now: number): Record<ConceptStatus, number> {
  const out: Record<ConceptStatus, number> = { new: 0, learning: 0, mastered: 0, fading: 0 };
  concepts.forEach((c) => {
    out[conceptStatus(state, c.id, now)] += 1;
  });
  return out;
}

export const crumbFor = (c: Concept): string => `${c.layer} · ${layerById[c.layer]?.title ?? 'Atlas'}`;

export { bands, layerById };

export interface TodaySummary {
  concepts: { id: string; title: string; steps: StepId[]; completed: boolean }[];
  reviews: number;
  reviewsCorrect: number;
  caseChapters: { id: string; title: string; chapters: number }[];
  minutes: number;
}

/** What the user has done today, for the Home screen. */
export function todaySummary(state: AppState, now: number): TodaySummary {
  const today = dayKey(now);
  const isToday = (t?: number) => t !== undefined && dayKey(t) === today;
  const concepts: TodaySummary['concepts'] = [];
  for (const [id, p] of Object.entries(state.concepts)) {
    const c = conceptById[id];
    if (!c) continue;
    const steps = (Object.entries(p.steps) as [StepId, number][]).filter(([, t]) => isToday(t)).map(([st]) => st);
    if (steps.length) concepts.push({ id, title: c.title, steps: stepOrder.filter((st) => steps.includes(st)), completed: steps.includes('lock') });
  }
  concepts.sort((a, b) => Number(b.completed) - Number(a.completed));
  const reviewsToday = state.reviews.filter((r) => isToday(r.t));
  const caseChapters: TodaySummary['caseChapters'] = [];
  for (const [id, p] of Object.entries(state.cases)) {
    const n = Object.values(p.at ?? {}).filter((t) => isToday(t)).length;
    const cf = caseById[id];
    if (n && cf) caseChapters.push({ id, title: cf.title, chapters: n });
  }
  return { concepts, reviews: reviewsToday.length, reviewsCorrect: reviewsToday.filter((r) => r.correct).length, caseChapters, minutes: state.activity[today] ?? 0 };
}

export function didSomethingToday(t: TodaySummary): boolean {
  return t.concepts.length > 0 || t.reviews > 0 || t.caseChapters.length > 0;
}
