import type { LabSpec } from './types.ts';
import { labs1 } from './labs1.ts';
import { labs2 } from './labs2.ts';
import { labs3 } from './labs3.ts';
import { labs4 } from './labs4.ts';

/** Interactive formula labs by concept id. Each becomes playground "lab:<id>". */
export const labs: Record<string, LabSpec> = { ...labs1, ...labs2, ...labs3, ...labs4 };
