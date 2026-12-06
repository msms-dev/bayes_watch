import type { TryIt } from '../../engine/types.ts';
import { batchA } from './batchA.ts';
import { batchB } from './batchB.ts';

/** Try it exercises written after the main concept files, for concepts that didn't have one yet. */
export const extraTryIts: Record<string, TryIt> = { ...batchA, ...batchB };
