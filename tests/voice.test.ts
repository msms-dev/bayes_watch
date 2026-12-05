import { test } from 'node:test';
import assert from 'node:assert/strict';
import { concepts } from '../src/content/index.ts';
import { rewrites } from '../src/content/rewrite/index.ts';
import { answersBefore } from '../src/content/concepts/index.ts';

const prose = (c: (typeof concepts)[number]): string[] => [
  c.oneLiner ?? '',
  ...(c.plain ?? []),
  ...(c.useWhen ?? []),
  ...(c.watchOut ?? []),
  ...(c.notWhen ?? []),
  c.inWork ?? '',
  ...(c.formula?.parts.map((p) => p.explain) ?? []),
  ...(c.tryIt ? [...c.tryIt.worked.steps, c.tryIt.yourTurn.prompt, ...c.tryIt.yourTurn.hints, c.tryIt.yourTurn.success] : []),
  ...(c.prove?.flatMap((s) => s.body.filter((l) => !l.startsWith('$ '))) ?? []),
  ...(c.cards?.map((x) => x.why) ?? []),
  ...(c.detail ? [c.detail.mechanics, c.detail.purpose, ...(['steps', 'choices', 'tradeoffs', 'evaluate', 'assumptions', 'practice'] as const).flatMap((k) => c.detail?.[k] ?? [])] : []),
];

const rewritten = concepts.filter((c) => rewrites[c.id]);

test('rewritten concepts follow the voice rules', () => {
  const problems: string[] = [];
  for (const c of rewritten) {
    for (const t of prose(c)) {
      const plainText = t.replace(/`[^`]*`/g, '');
      if (/^Nothing\b/.test(plainText)) problems.push(`${c.id}: filler "${t.slice(0, 60)}"`);
      if (plainText.includes(';')) problems.push(`${c.id}: semicolon in "${t.slice(0, 60)}"`);
      if (/\b(leverage|robust|crucial|delve|seamless|powerful|workhorse|superpower|under the hood)\b/i.test(plainText)) problems.push(`${c.id}: banned word in "${t.slice(0, 60)}"`);
      for (const sentence of plainText.split(/(?<=[.!?])\s+/)) {
        const words = sentence.split(/\s+/).filter(Boolean).length;
        if (words > 34) problems.push(`${c.id}: ${words}-word sentence "${sentence.slice(0, 60)}"`);
      }
    }
  }
  assert.deepEqual(problems, []);
});

test('rewrites keep every Your turn answer', () => {
  for (const c of rewritten) {
    if (!answersBefore[c.id]) continue;
    assert.deepEqual(c.tryIt?.yourTurn.fields.map((f) => f.answer), answersBefore[c.id], c.id);
    assert.equal(c.tryIt?.yourTurn.hints.length, c.tryIt?.yourTurn.fields.length, `${c.id}: one hint per field`);
  }
});

test('formula explanations in rewrites match real formula parts', () => {
  for (const [id, r] of Object.entries(rewrites)) {
    const c = concepts.find((x) => x.id === id);
    assert.ok(c, `unknown concept ${id}`);
    for (const key of Object.keys(r.formulaExplain ?? {})) assert.ok(c.formula?.parts.some((p) => p.key === key), `${id}: no formula part "${key}"`);
    if (c.formula) for (const p of c.formula.parts) assert.ok(r.formulaExplain?.[p.key], `${id}: formula part "${p.key}" not rewritten`);
  }
});
