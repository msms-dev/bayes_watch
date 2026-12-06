import type { Card, Concept, Layer, McqCard } from '../engine/types.ts';
import { shuffled } from '../engine/random.ts';
import { bands, layers, rows } from './syllabus.ts';
import { fullConcepts } from './concepts/index.ts';
import { extraPrereqs } from './prereqs.ts';
import { extraTryIts } from './tryits/index.ts';

export { bands, layers };

const layerOrder = layers.map((l) => l.id);

export const concepts: Concept[] = layerOrder.flatMap((layerId) =>
  (rows[layerId] ?? []).map(([id, title, hook, why]) => {
    const full = fullConcepts[id];
    const base: Concept = { id, layer: layerId, title, hook, why };
    const merged: Concept = full ? { ...base, ...full, id, layer: layerId } : base;
    // Try its written later live in tryits/ and fill only the gaps.
    return !merged.tryIt && extraTryIts[id] ? { ...merged, tryIt: extraTryIts[id] } : merged;
  }),
);

export const conceptById: Record<string, Concept> = Object.fromEntries(concepts.map((c) => [c.id, c]));
export const layerById: Record<string, Layer> = Object.fromEntries(layers.map((l) => [l.id, l]));

export function conceptsInLayer(layerId: string): Concept[] {
  return concepts.filter((c) => c.layer === layerId);
}

export function isFull(c: Concept): boolean {
  return !!c.plain && c.plain.length > 0;
}

export function prereqsOf(id: string): string[] {
  const c = conceptById[id];
  const ids = [...(c?.prereqs ?? []), ...(extraPrereqs[id] ?? [])];
  return Array.from(new Set(ids)).filter((p) => p !== id && conceptById[p]);
}

export function unlocksOf(id: string): string[] {
  return concepts.filter((c) => prereqsOf(c.id).includes(id)).map((c) => c.id);
}

/** Two auto-generated recall cards from the syllabus line, so every concept can be reviewed. */
function autoCards(c: Concept): McqCard[] {
  const band = layerById[c.layer].band;
  const pool = concepts.filter((o) => o.id !== c.id && layerById[o.layer].band === band);
  const others = (pool.length >= 3 ? pool : concepts.filter((o) => o.id !== c.id));
  const pick = (key: 'hook' | 'why', seed: string) => {
    const distractors = shuffled(others, c.id + seed)
      .map((o) => o[key])
      .filter((v, i, arr) => v !== c[key] && arr.indexOf(v) === i)
      .slice(0, 3);
    const options = shuffled([c[key], ...distractors], c.id + seed + 'order');
    return { options, answer: options.indexOf(c[key]) };
  };
  const a = pick('hook', 'hook');
  const b = pick('why', 'why');
  return [
    {
      kind: 'mcq',
      label: 'PICK THE PICTURE',
      q: `Which everyday picture best captures ${c.title.toLowerCase().startsWith('the ') ? c.title : '“' + c.title + '”'}?`,
      options: a.options,
      answer: a.answer,
      why: `${c.title}: ${c.hook}.`,
    },
    {
      kind: 'mcq',
      label: 'WHY IT MATTERS',
      q: `Where does “${c.title}” matter in your work?`,
      options: b.options,
      answer: b.answer,
      why: `${c.why}.`,
    },
  ];
}

export function cardsFor(c: Concept): Card[] {
  return [...(c.cards ?? []), ...autoCards(c)];
}

export function searchConcepts(query: string): Concept[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return concepts
    .map((c) => {
      const hay = [c.title, c.hook, c.why, ...(c.aliases ?? [])].join(' ').toLowerCase();
      let score = 0;
      if (c.title.toLowerCase().includes(q)) score += 3;
      if ((c.aliases ?? []).some((a) => a.toLowerCase().includes(q))) score += 3;
      if (hay.includes(q)) score += 1;
      return { c, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 12)
    .map((x) => x.c);
}

export const totalConcepts = concepts.length;
