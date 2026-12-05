import type { Rewrite } from './types.ts';
import { r0 } from './r0.ts';

/** Rewritten concept text, by concept id (docs/voice.md). Applied over the original content. */
export const rewrites: Record<string, Rewrite> = { ...r0 };
