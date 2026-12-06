// Builds a learner's path from their profile: the goal's target concepts plus everything they depend on,
// in an order where every prerequisite comes first, minus what they said they already know.
// Worked out fresh each time (never stored), so new content and changed answers flow straight in.
import type { Concept } from './types.ts';
import type { AppState } from './state.ts';
import { statusOf } from './state.ts';
import { areaOfLayer, goalById, levelFor, type Profile } from './profile.ts';
import { concepts, conceptById, layerById, prereqsOf } from '../content/index.ts';

const order = new Map(concepts.map((c, i) => [c.id, i]));

/** Concepts the learner rated themselves confident in. */
export function knownByProfile(p: Profile | undefined): Set<string> {
  if (!p) return new Set();
  return new Set(concepts.filter((c) => levelFor(p, areaOfLayer[c.layer]) === 'confident').map((c) => c.id));
}

/** The full ordered path for a profile (before taking progress into account). */
export function pathFor(p: Profile | undefined): Concept[] {
  if (!p) return [];
  const goal = goalById[p.goal];
  const known = knownByProfile(p);
  const targets = goal.layers.length
    ? concepts.filter((c) => goal.layers.includes(c.layer) || (goal.extra ?? []).includes(c.id))
    : concepts;
  // Depth-first: visit prerequisites before the concept itself, in syllabus order.
  const seen = new Set<string>();
  const out: Concept[] = [];
  const visit = (id: string, stack: Set<string>) => {
    if (seen.has(id) || stack.has(id)) return;
    stack.add(id);
    [...prereqsOf(id)].sort((a, b) => (order.get(a) ?? 0) - (order.get(b) ?? 0)).forEach((pre) => visit(pre, stack));
    stack.delete(id);
    seen.add(id);
    if (!known.has(id) && conceptById[id]) out.push(conceptById[id]);
  };
  [...targets].sort((a, b) => (order.get(a.id) ?? 0) - (order.get(b.id) ?? 0)).forEach((c) => visit(c.id, new Set()));
  return out;
}

export interface PathSummary {
  total: number;
  done: number;
  /** The section the next unfinished concept is in, and how far through that section's path concepts you are. */
  milestone?: { layerId: string; title: string; done: number; total: number };
  next: Concept[];
}

export function pathSummary(state: AppState, now: number, limit = 3): PathSummary | undefined {
  const p = state.profile;
  if (!p) return undefined;
  const path = pathFor(p);
  const started = (id: string) => statusOf(state.concepts[id], now) !== 'new';
  const done = path.filter((c) => started(c.id)).length;
  const remaining = path.filter((c) => !started(c.id));
  const first = remaining[0];
  let milestone: PathSummary['milestone'];
  if (first) {
    const inLayer = path.filter((c) => c.layer === first.layer);
    milestone = { layerId: first.layer, title: layerById[first.layer]?.title ?? first.layer, done: inLayer.filter((c) => started(c.id)).length, total: inLayer.length };
  }
  return { total: path.length, done, milestone, next: remaining.slice(0, limit) };
}
