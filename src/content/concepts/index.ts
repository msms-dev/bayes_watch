import type { Concept } from '../../engine/types.ts';
import { calculus } from './calculus.ts';

export const fullConcepts: Record<string, Partial<Concept>> = {
  ...calculus,
};
