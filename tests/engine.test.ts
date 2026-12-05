import { test } from 'node:test';
import assert from 'node:assert/strict';
import { review, strength, streak, dayKey, msPerDay } from '../src/engine/srs.ts';
import { initialState, markStep, rateConcept, statusOf, gymQueue, migrate } from '../src/engine/state.ts';
import { betaPdf, binomPmf, normalCdf, birthdayProb, ppv, poissonPmf, median, sd, pearson } from '../src/engine/maths.ts';

const T0 = Date.UTC(2026, 11, 3, 12);

test('review schedules the four ratings at the advertised intervals the first time', () => {
  assert.equal(review(undefined, 'again', T0).due - T0, 10 * 60 * 1000);
  assert.equal(review(undefined, 'hard', T0).due - T0, 1 * msPerDay);
  assert.equal(review(undefined, 'good', T0).due - T0, 3 * msPerDay);
  assert.equal(review(undefined, 'easy', T0).due - T0, 7 * msPerDay);
});

test('good reviews grow the interval', () => {
  const a = review(undefined, 'good', T0);
  const b = review(a, 'good', a.due);
  assert.ok(b.stability > a.stability);
});

test('strength decays from 1 towards 0', () => {
  const m = review(undefined, 'good', T0);
  assert.equal(strength(m, T0), 1);
  assert.ok(Math.abs(strength(m, T0 + 3 * msPerDay) - Math.exp(-1)) < 1e-9);
  assert.equal(strength(undefined, T0), 0);
});

test('streak counts consecutive days back from today or yesterday', () => {
  const days = new Set([dayKey(T0), dayKey(T0 - msPerDay), dayKey(T0 - 2 * msPerDay)]);
  assert.equal(streak(days, T0), 3);
  assert.equal(streak(days, T0 + msPerDay), 3);
  assert.equal(streak(days, T0 + 2 * msPerDay), 0);
});

test('concept status moves new → learning → mastered → fading', () => {
  let s = initialState;
  assert.equal(statusOf(s.concepts.x, T0), 'new');
  s = markStep(s, 'x', 'see', T0);
  assert.equal(statusOf(s.concepts.x, T0), 'learning');
  s = rateConcept(s, 'x', 'good', true, T0);
  assert.equal(statusOf(s.concepts.x, T0), 'mastered');
  assert.equal(statusOf(s.concepts.x, T0 + 10 * msPerDay), 'fading');
});

test('gym queue puts due concepts first', () => {
  let s = initialState;
  s = rateConcept(s, 'a', 'easy', true, T0);
  s = rateConcept(s, 'b', 'again', false, T0);
  const q = gymQueue(s, T0 + 60 * 60 * 1000);
  assert.equal(q[0], 'b');
});

test('migrate survives junk', () => {
  assert.deepEqual(migrate(null), initialState);
  assert.equal(migrate({ settings: { goal: 20 } }).settings.goal, 20);
});

test('maths helpers match known values', () => {
  assert.ok(Math.abs(binomPmf(3, 10, 0.5) - 0.1171875) < 1e-9);
  assert.ok(Math.abs(poissonPmf(2, 3) - 0.22404180765538775) < 1e-9);
  assert.ok(Math.abs(normalCdf(1.96) - 0.975) < 1e-3);
  assert.ok(Math.abs(birthdayProb(23) - 0.5072972) < 1e-6);
  assert.ok(Math.abs(ppv(0.001, 0.99, 0.99) - 0.0901639) < 1e-6);
  assert.ok(Math.abs(betaPdf(0.5, 2, 2) - 1.5) < 1e-9);
  assert.equal(median([5, 1, 3]), 3);
  assert.equal(sd([2, 4, 4, 4, 5, 5, 7, 9]), 2);
  assert.ok(Math.abs(pearson([1, 2, 3], [2, 4, 6]) - 1) < 1e-12);
});

test('today summary lists today’s steps, reviews and case chapters only', async () => {
  const { todaySummary, didSomethingToday } = await import('../src/engine/selectors.ts');
  const { initialState, markStep, rateConcept, answerCase } = await import('../src/engine/state.ts');
  const day = 24 * 60 * 60 * 1000;
  const now = Date.UTC(2026, 11, 5, 14, 0);
  let s = markStep(initialState, 'mean-median-mode', 'see', now - 2 * day);
  s = markStep(s, 'bayes-theorem', 'see', now - 60_000);
  s = markStep(s, 'bayes-theorem', 'try', now - 30_000);
  s = rateConcept(s, 'bayes-theorem', 'good', true, now);
  s = answerCase(s, 'monty-hall', 0, 1, now);
  const t = todaySummary(s, now);
  assert.equal(t.concepts.length, 1);
  assert.deepEqual(t.concepts[0].steps, ['see', 'try', 'lock']);
  assert.equal(t.concepts[0].completed, true);
  assert.equal(t.reviews, 1);
  assert.equal(t.caseChapters[0]?.chapters, 1);
  assert.ok(didSomethingToday(t));
  assert.equal(didSomethingToday(todaySummary(initialState, now)), false);
});
