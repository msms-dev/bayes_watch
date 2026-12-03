import type { Concept } from '../../engine/types.ts';
import { calculus } from './calculus.ts';
import { layer0 } from './layer0.ts';

export const fullConcepts: Record<string, Partial<Concept>> = {
  ...layer0,
  ...calculus,
};
