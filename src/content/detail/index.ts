import type { ConceptDetail } from '../../engine/types.ts';
import { detail1 } from './detail1.ts';
import { detail2 } from './detail2.ts';
import { detail3 } from './detail3.ts';
import { detail4 } from './detail4.ts';
import { detail5 } from './detail5.ts';
import { detail6 } from './detail6.ts';
import { detail7 } from './detail7.ts';
import { detail8 } from './detail8.ts';
import { detail9 } from './detail9.ts';

/** "How it works" and "More detail" for every concept, by concept id. */
export const details: Record<string, ConceptDetail> = { ...detail1, ...detail2, ...detail3, ...detail4, ...detail5, ...detail6, ...detail7, ...detail8, ...detail9 };
