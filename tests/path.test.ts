import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pathFor, knownByProfile, pathSummary } from '../src/engine/path.ts';
import { goals, type Profile } from '../src/engine/profile.ts';
import { prereqsOf, concepts } from '../src/content/index.ts';
import { initialState, setProfile } from '../src/engine/state.ts';
import { upNext } from '../src/engine/selectors.ts';

const base = (over: Partial<Profile>): Profile => ({ goal: 'scientist', level: 'basics', interests: ['everything'], at: 0, ...over });

test('every goal gives a path where prerequisites come first', () => {
  for (const g of goals) {
    const path = pathFor(base({ goal: g.id }));
    assert.ok(path.length > 0, `${g.id} empty`);
    const pos = new Map(path.map((c, i) => [c.id, i]));
    for (const c of path) for (const p of prereqsOf(c.id)) if (pos.has(p)) assert.ok(pos.get(p)! < pos.get(c.id)!, `${g.id}: ${p} after ${c.id}`);
    assert.equal(new Set(path.map((c) => c.id)).size, path.length, `${g.id}: duplicates`);
  }
});

test('just curious covers the whole syllabus', () => {
  assert.equal(pathFor(base({ goal: 'curious' })).length, concepts.length);
});

test('confident areas leave the path, and are reviewed instead', () => {
  const p = base({ level: { maths: 'confident' } });
  const path = pathFor(p);
  assert.ok(!path.some((c) => ['0', '4A', '4B'].includes(c.layer)), 'maths still on the path');
  const known = knownByProfile(p);
  const s = setProfile(initialState, p, known, 1_000);
  assert.ok(known.size > 0 && [...known].every((id) => s.concepts[id]?.known && s.concepts[id]?.memory));
  // Changing your mind removes the marks again.
  const s2 = setProfile(s, base({}), knownByProfile(base({})), 2_000);
  assert.ok([...known].every((id) => !s2.concepts[id]));
});

test('up next follows the path', () => {
  const p = base({ goal: 'ai' });
  const s = setProfile(initialState, p, knownByProfile(p), 1_000);
  assert.equal(upNext(s, 1_000, 1)[0].id, pathFor(p)[0].id);
  const sum = pathSummary(s, 1_000)!;
  assert.equal(sum.done, 0);
  assert.ok(sum.milestone && sum.next.length === 3);
});
