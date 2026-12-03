import type { Concept } from '../../engine/types.ts';

export type Full = Partial<Concept>;

/** Compact builder for a walkthrough without a worked example. */
export const c = (
  oneLiner: string,
  plain: [string, string],
  useWhen: string[],
  watchOut: string[],
  notWhen: string[],
  inWork: string,
  card: { q: string; options: string[]; answer: number; why: string; label?: string },
  explain: { prompt: string; model: string; check: string },
  extra: Full = {},
): Full => ({
  oneLiner,
  plain,
  useWhen,
  watchOut,
  notWhen,
  inWork,
  cards: [{ kind: 'mcq', label: card.label ?? 'APPLY IT', q: card.q, options: card.options, answer: card.answer, why: card.why }],
  explain,
  ...extra,
});
