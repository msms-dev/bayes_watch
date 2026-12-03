import type { BandId, Concept, StepId } from './types.ts';
import { statusOf, type AppState, type ConceptStatus } from './state.ts';
import { strength } from './srs.ts';
import { bands, concepts, conceptById, layerById, layers, prereqsOf } from '../content/index.ts';

export const stepOrder: StepId[] = ['see', 'try', 'play', 'prove', 'lock'];

export const stepMeta: Record<StepId, { name: string; sub: string; n: number }> = {
  see: { name: 'See it', sub: 'picture and explanation', n: 1 },
  try: { name: 'Try it', sub: 'by hand', n: 2 },
  play: { name: 'Play with it', sub: 'interactive formula', n: 3 },
  prove: { name: 'Prove it', sub: 'full maths', n: 4 },
  lock: { name: 'Lock it in', sub: 'recall check', n: 5 },
};

export function availableSteps(c: Concept): StepId[] {
  return stepOrder.filter((s) =>
    s === 'see' || s === 'lock' ? true : s === 'try' ? !!c.tryIt : s === 'play' ? !!c.playground : !!c.prove,
  );
}

export function nextStepFor(c: Concept, state: AppState, startAt: 'see' | 'try' = 'see'): StepId {
  const done = state.concepts[c.id]?.steps ?? {};
  const steps = availableSteps(c).filter((s) => state.settings.proveDefault || s !== 'prove');
  const ordered = startAt === 'try' && steps.includes('try') && !done.see ? ['try' as StepId, ...steps.filter((s) => s !== 'try')] : steps;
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

export const crumbFor = (c: Concept): string => `atlas / layer ${c.layer.toLowerCase()} / ${c.title.toLowerCase()}`;

export { bands, layerById };
