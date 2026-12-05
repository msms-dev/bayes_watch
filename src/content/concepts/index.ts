import type { Concept } from '../../engine/types.ts';
import { calculus } from './calculus.ts';
import { layer0 } from './layer0.ts';
import { layer1 } from './layer1.ts';
import { layer2ab } from './layer2ab.ts';
import { layer2cd } from './layer2cd.ts';
import { layer3 } from './layer3.ts';
import { layer5_7 } from './layer5_7.ts';
import { layer4 } from './layer4.ts';
import { layer6_10 } from './layer6_10.ts';
import { layer8_9_11 } from './layer8_9_11.ts';
import { layer10c_12_13 } from './layer10c_12_13.ts';
import { remainingA } from './remainingA.ts';
import { remainingB } from './remainingB.ts';
import { enrich } from './enrich.ts';
import { enrich2, notWhenFix } from './enrich2.ts';
import { enrich3 } from './enrich3.ts';
import { enrich4 } from './enrich4.ts';
import { proofs } from '../proofs/index.ts';
import { details } from '../detail/index.ts';
import { rewrites } from '../rewrite/index.ts';
import { labs } from '../../playgrounds/labs/index.ts';

const base: Record<string, Partial<Concept>> = {
  ...layer0,
  ...layer1,
  ...layer2ab,
  ...layer2cd,
  ...layer3,
  ...layer5_7,
  ...layer4,
  ...layer6_10,
  ...layer8_9_11,
  ...layer10c_12_13,
  ...remainingA,
  ...remainingB,
  ...calculus,
};

// Layer formulas and worked examples onto existing walkthroughs.
export const fullConcepts: Record<string, Partial<Concept>> = { ...base };
for (const [id, extra] of Object.entries({ ...enrich, ...enrich2, ...enrich3, ...enrich4 })) fullConcepts[id] = { ...base[id], ...extra };
for (const [id, notWhen] of Object.entries(notWhenFix)) fullConcepts[id] = { ...fullConcepts[id], notWhen };
for (const [id, prove] of Object.entries(proofs)) if (!fullConcepts[id]?.prove) fullConcepts[id] = { ...fullConcepts[id], prove };
for (const [id, detail] of Object.entries(details)) fullConcepts[id] = { ...fullConcepts[id], detail };
/** Your-turn answers before rewriting, so tests can check the rewrite kept them correct. */
export const answersBefore: Record<string, number[]> = {};
for (const [id, r] of Object.entries(rewrites)) {
  const before = fullConcepts[id];
  if (before?.tryIt) answersBefore[id] = before.tryIt.yourTurn.fields.map((f) => f.answer);
  const { formulaExplain, ...rest } = r;
  // An empty list in a rewrite removes that section.
  const text = Object.fromEntries(Object.entries(rest).map(([k, v]) => [k, Array.isArray(v) && v.length === 0 ? undefined : v]));
  const formula = before?.formula && formulaExplain ? { ...before.formula, parts: before.formula.parts.map((p) => ({ ...p, explain: formulaExplain[p.key] ?? p.explain })) } : before?.formula;
  fullConcepts[id] = { ...before, ...text, formula };
}
for (const id of Object.keys(labs)) if (!fullConcepts[id]?.playground) fullConcepts[id] = { ...fullConcepts[id], playground: `lab:${id}` };
