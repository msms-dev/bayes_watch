import { test } from 'node:test';
import assert from 'node:assert/strict';
import { concepts, conceptById, cardsFor, prereqsOf, layers } from '../src/content/index.ts';
import { extraPrereqs } from '../src/content/prereqs.ts';
import { cases } from '../src/content/cases.ts';

test('concept ids are unique', () => {
  const ids = concepts.map((c) => c.id);
  assert.equal(new Set(ids).size, ids.length);
});

test('every layer has concepts', () => {
  for (const l of layers) assert.ok(concepts.some((c) => c.layer === l.id), l.id);
});

test('every prerequisite points at a real concept', () => {
  for (const [id, ps] of Object.entries(extraPrereqs)) {
    assert.ok(conceptById[id], `unknown concept ${id}`);
    for (const p of ps) assert.ok(conceptById[p], `${id} → unknown prereq ${p}`);
  }
  for (const c of concepts) for (const p of c.prereqs ?? []) assert.ok(conceptById[p], `${c.id} → unknown prereq ${p}`);
});

test('no concept is its own prerequisite', () => {
  for (const c of concepts) assert.ok(!prereqsOf(c.id).includes(c.id), c.id);
});

test('every card has a valid answer and distinct options', () => {
  for (const c of concepts) {
    for (const card of cardsFor(c)) {
      assert.ok(card.answer >= 0 && card.answer < card.options.length, `${c.id}: ${card.q}`);
      assert.equal(new Set(card.options).size, card.options.length, `${c.id}: duplicate options in "${card.q}"`);
      assert.ok(card.options.length >= 2, `${c.id}: too few options`);
    }
  }
});

test('full concepts have the parts their steps need', () => {
  for (const c of concepts.filter((x) => x.plain)) {
    if (c.tryIt) {
      assert.equal(c.tryIt.yourTurn.fields.length, c.tryIt.yourTurn.hints.length, `${c.id}: one hint per field`);
    }
    if (c.formula) for (const t of c.formula.tokens) if (t.part) assert.ok(c.formula.parts.some((p) => p.key === t.part), `${c.id}: token part ${t.part}`);
  }
});

test('case files are well formed', () => {
  for (const cf of cases) {
    for (const ch of cf.chapters) {
      assert.equal(ch.choices.filter((x) => x.correct).length, 1, `${cf.id}/${ch.title}: exactly one correct choice`);
      for (const id of ch.concepts) assert.ok(conceptById[id], `${cf.id}: unknown concept ${id}`);
    }
    for (const id of cf.concepts) assert.ok(conceptById[id], `${cf.id}: unknown concept ${id}`);
  }
});

test('every concept has a Prove it section with content', () => {
  for (const c of concepts) {
    assert.ok(c.prove && c.prove.length > 0, `${c.id} has no Prove it`);
    for (const s of c.prove!) assert.ok(s.heading && s.body.length > 0, `${c.id}: empty section`);
  }
});

test('every concept has Overview & mechanics detail, and formulas are introduced', () => {
  const missing: string[] = [];
  const noLead: string[] = [];
  const thin: string[] = [];
  for (const c of concepts) {
    const d = c.detail;
    if (!d?.mechanics || !d.purpose) {
      missing.push(c.id);
      continue;
    }
    const sections = [d.steps, d.choices, d.tradeoffs, d.evaluate, d.assumptions, d.practice].filter((x) => x?.length).length;
    if (sections < 3) thin.push(c.id);
    if (c.formula && !/formula below/i.test(d.mechanics)) noLead.push(c.id);
  }
  assert.deepEqual(missing, [], `missing detail: ${missing.join(', ')}`);
  assert.deepEqual(noLead, [], `formula not introduced: ${noLead.join(', ')}`);
  assert.deepEqual(thin, [], `fewer than 3 detail sections: ${thin.join(', ')}`);
});
