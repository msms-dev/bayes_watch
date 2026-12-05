import type { Concept } from '../../engine/types.ts';

/**
 * A rewritten concept in the app's plain, human voice (see docs/voice.md).
 * Replaces the original text fields; formula explanations are keyed by formula part.
 */
export type Rewrite = Partial<
  Pick<Concept, 'hook' | 'why' | 'oneLiner' | 'plain' | 'useWhen' | 'watchOut' | 'notWhen' | 'inWork' | 'tryIt' | 'prove' | 'cards' | 'explain' | 'detail'>
> & { formulaExplain?: Record<string, string> };
