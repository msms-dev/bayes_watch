import type { CaseFile } from '../engine/types.ts';
import type { AppState } from '../engine/state.ts';
import type { InterestId } from '../engine/profile.ts';
import { cases } from './cases.ts';

export type CaseTopic = NonNullable<CaseFile['topic']>;

export const topicOf = (c: CaseFile): CaseTopic => c.topic ?? (c.collection === 'entertainment' ? 'entertainment' : 'general');

export const topicTitle: Record<CaseTopic, string> = {
  entertainment: 'Entertainment and media',
  sport: 'Sport',
  finance: 'Finance',
  health: 'Health',
  shopping: 'Shopping and retail',
  tech: 'Tech and apps',
  gaming: 'Gaming',
  general: 'General',
};

export const topicOrder: CaseTopic[] = ['entertainment', 'sport', 'finance', 'health', 'shopping', 'tech', 'gaming', 'general'];

/**
 * Cases for this learner: their interests first, then general ones. With no particular interest
 * (or no profile yet), every topic takes turns, so the list is a good mix.
 */
export function casesForYou(state: AppState): CaseFile[] {
  const picked = (state.profile?.interests ?? []).filter((i): i is Exclude<InterestId, 'everything'> => i !== 'everything');
  if (picked.length) {
    const mine = cases.filter((c) => (picked as string[]).includes(topicOf(c)));
    const general = cases.filter((c) => topicOf(c) === 'general');
    return [...interleave(mine, picked), ...general];
  }
  return interleave(cases, topicOrder);
}

/** Take one case from each topic in turn, so no single topic crowds the top. */
function interleave(list: CaseFile[], topics: string[]): CaseFile[] {
  const queues = topics.map((tp) => list.filter((c) => topicOf(c) === tp));
  const out: CaseFile[] = [];
  for (let i = 0; out.length < list.length && i < 100; i++) for (const q of queues) if (q[i]) out.push(q[i]);
  return out;
}
