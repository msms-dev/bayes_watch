import type { ProveSection } from '../../engine/types.ts';
import { prove1 } from './prove1.ts';
import { prove2 } from './prove2.ts';
import { prove3 } from './prove3.ts';
import { prove4 } from './prove4.ts';
import { prove5 } from './prove5.ts';
import { prove6 } from './prove6.ts';

/** "Prove it" sections by concept id. Concepts that wrote their own keep them. */
export const proofs: Record<string, ProveSection[]> = { ...prove1, ...prove2, ...prove3, ...prove4, ...prove5, ...prove6 };
