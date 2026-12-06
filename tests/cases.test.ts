import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cases } from '../src/content/cases.ts';
import { conceptById } from '../src/content/index.ts';
import { casesForYou, topicOf } from '../src/content/caseOrder.ts';
import { initialState } from '../src/engine/state.ts';

test('case files are well formed', () => {
  const ids = new Set<string>();
  for (const c of cases) {
    assert.ok(!ids.has(c.id), `duplicate case ${c.id}`);
    ids.add(c.id);
    for (const id of c.concepts) assert.ok(conceptById[id], `${c.id}: unknown concept ${id}`);
    for (const ch of c.chapters) {
      assert.equal(ch.choices.filter((x) => x.correct).length, 1, `${c.id} / ${ch.title}: exactly one right answer`);
      for (const id of ch.concepts) assert.ok(conceptById[id], `${c.id} / ${ch.title}: unknown concept ${id}`);
    }
  }
});

test('every interest has at least three cases', () => {
  for (const tp of ['entertainment', 'sport', 'finance', 'health', 'shopping', 'tech', 'gaming', 'general']) {
    assert.ok(cases.filter((c) => topicOf(c) === tp).length >= 3, tp);
  }
});

test('For you puts chosen interests first, then general', () => {
  const s = { ...initialState, profile: { goal: 'curious' as const, level: 'basics' as const, interests: ['sport' as const, 'gaming' as const], at: 0 } };
  const list = casesForYou(s);
  const firstGeneral = list.findIndex((c) => topicOf(c) === 'general');
  assert.ok(list.slice(0, firstGeneral).every((c) => ['sport', 'gaming'].includes(topicOf(c))));
  assert.equal(casesForYou(initialState).length, cases.length);
});
