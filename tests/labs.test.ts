import { test } from 'node:test';
import assert from 'node:assert/strict';
import { labs } from '../src/playgrounds/labs/index.ts';
import { concepts } from '../src/content/index.ts';

const corners = (spec: (typeof labs)[string]) => {
  const base = Object.fromEntries(spec.params.map((p) => [p.k, p.init]));
  const out = [base];
  for (const p of spec.params) {
    out.push({ ...base, [p.k]: p.min });
    out.push({ ...base, [p.k]: p.max });
  }
  return out;
};

test('every lab belongs to a real concept', () => {
  const ids = new Set(concepts.map((c) => c.id));
  for (const id of Object.keys(labs)) assert.ok(ids.has(id), id);
});

test('every concept has a playground', () => {
  for (const c of concepts) assert.ok(c.playground, `${c.id} has no playground`);
});

test('labs compute finite numbers across their slider ranges', () => {
  for (const [id, spec] of Object.entries(labs)) {
    assert.ok(spec.params.some((p) => p.k === spec.chart.x), `${id}: chart x is not a parameter`);
    for (const p of spec.params) assert.ok(p.min <= p.init && p.init <= p.max, `${id}.${p.k}: init outside range`);
    for (const v of corners(spec)) {
      for (const o of spec.outputs(v)) assert.ok(Number.isFinite(o.value), `${id}: output "${o.label}" not finite at ${JSON.stringify(v)}`);
      for (const [t] of spec.numbers(v)) assert.ok(!/NaN|undefined/.test(t), `${id}: numbers line shows "${t}"`);
      assert.ok(spec.insight(v).length > 10, `${id}: empty insight`);
      for (const s of spec.chart.series) assert.ok(Number.isFinite(s.y(v[spec.chart.x], v)), `${id}: series "${s.label}" not finite`);
    }
  }
});
