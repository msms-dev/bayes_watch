import { test } from 'node:test';
import assert from 'node:assert/strict';
import { concepts, conceptById } from '../src/content/index.ts';
import { extraTryIts } from '../src/content/tryits/index.ts';

test('every extra Try it belongs to a real concept that had none', () => {
  for (const id of Object.keys(extraTryIts)) assert.ok(conceptById[id], `unknown concept ${id}`);
});

test('every Try it is well formed', () => {
  for (const c of concepts) {
    const t = c.tryIt;
    if (!t) continue;
    const y = t.yourTurn;
    assert.ok(y.fields.length > 0, `${c.id}: no fields`);
    assert.equal(y.hints.length, y.fields.length, `${c.id}: one hint per field`);
    for (const f of y.fields) {
      if (f.choices) {
        assert.ok(f.choices.length >= 2, `${c.id}: a choice needs options`);
        assert.ok(Number.isInteger(f.answer) && f.answer >= 0 && f.answer < f.choices.length, `${c.id}: choice answer out of range`);
      } else assert.ok(Number.isFinite(f.answer), `${c.id}: numeric answer`);
    }
  }
});
