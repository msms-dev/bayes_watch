import type { LabSpec } from './types.ts';
import { binomPmf, normalCdf } from '../../engine/maths.ts';

// Labs for foundations, describing data, probability, Bayes, distributions and inference.

export const pct = (v: number, dp = 0) => (v * 100).toFixed(dp) + '%';
export const n0 = (v: number) => v.toFixed(0);
export const n1 = (v: number) => v.toFixed(1);
export const n2 = (v: number) => v.toFixed(2);
const choose = (n: number, k: number) => {
  let r = 1;
  for (let i = 0; i < k; i++) r = (r * (n - i)) / (i + 1);
  return r;
};

export const labs1: Record<string, LabSpec> = {
  functions: {
    title: '// f(x) = a·x + b, then squared',
    params: [
      { k: 'x', label: 'input x', min: -5, max: 5, step: 0.5, init: 3, role: 'hyper' },
      { k: 'a', label: 'a (multiply by)', min: -3, max: 3, step: 0.5, init: 2, role: 'param' },
      { k: 'b', label: 'b (then add)', min: -5, max: 5, step: 1, init: 1, role: 'param' },
    ],
    numbers: (v) => [['f(', 'plain'], [n1(v.x), 'hyper'], [') = ', 'plain'], [n1(v.a), 'param'], [' × ', 'op'], [n1(v.x), 'hyper'], [' + ', 'op'], [n1(v.b), 'param'], [' = ', 'plain'], [n1(v.a * v.x + v.b), 'gradient']],
    outputs: (v) => [
      { label: 'f(x) = a·x + b', value: v.a * v.x + v.b, role: 'gradient', dp: 1 },
      { label: 'g(f(x)) = f(x)²', value: (v.a * v.x + v.b) ** 2, role: 'param', dp: 1 },
      { label: 'f(g(x)) = a·x² + b', value: v.a * v.x * v.x + v.b, role: 'hyper', dp: 1 },
    ],
    chart: { x: 'x', xLabel: 'x', yLabel: 'output', series: [{ label: 'f(x)', role: 'gradient', y: (x, v) => v.a * x + v.b }, { label: 'g(f(x))', role: 'param', dashed: true, y: (x, v) => (v.a * x + v.b) ** 2 }], yMin: -20, yMax: 60 },
    insight: (v) => `Composing in a different order gives a different answer: g(f(${n1(v.x)})) = ${n1((v.a * v.x + v.b) ** 2)} but f(g(${n1(v.x)})) = ${n1(v.a * v.x * v.x + v.b)}. Neural networks are long chains like this.`,
  },
  sigma: {
    title: '// Σ i from 1 to n',
    params: [{ k: 'n', label: 'n (how many terms)', min: 1, max: 100, step: 1, init: 10, role: 'hyper', show: n0 }],
    numbers: (v) => [['Σ i = 1 + 2 + … + ', 'plain'], [n0(v.n), 'hyper'], [' = ', 'plain'], [n0((v.n * (v.n + 1)) / 2), 'param']],
    outputs: (v) => [
      { label: 'Σ i', value: (v.n * (v.n + 1)) / 2, dp: 0, role: 'param' },
      { label: 'Σ i² ', value: (v.n * (v.n + 1) * (2 * v.n + 1)) / 6, dp: 0, role: 'gradient' },
      { label: 'average term', value: (v.n + 1) / 2, dp: 1 },
    ],
    chart: { x: 'n', xLabel: 'n', yLabel: 'sum', series: [{ label: 'Σ i = n(n+1)/2', role: 'param', y: (n) => (n * (n + 1)) / 2 }] },
    insight: (v) => `Pair the first and last terms: each pair adds to ${n0(v.n + 1)}, and there are ${n1(v.n / 2)} pairs, giving ${n0((v.n * (v.n + 1)) / 2)}. The sum grows like n², not n.`,
  },
  'counting-sets': {
    title: '// |A or B| = |A| + |B| − |both|',
    params: [
      { k: 'a', label: 'watched drama |A|', min: 0, max: 1000, step: 10, init: 600, role: 'hyper', show: n0 },
      { k: 'b', label: 'watched comedy |B|', min: 0, max: 1000, step: 10, init: 400, role: 'gradient', show: n0 },
      { k: 'both', label: 'watched both', min: 0, max: 400, step: 10, init: 150, role: 'op', show: n0 },
    ],
    numbers: (v) => [[n0(v.a), 'hyper'], [' + ', 'op'], [n0(v.b), 'gradient'], [' − ', 'op'], [n0(Math.min(v.both, v.a, v.b)), 'op'], [' = ', 'plain'], [n0(v.a + v.b - Math.min(v.both, v.a, v.b)), 'param']],
    outputs: (v) => {
      const both = Math.min(v.both, v.a, v.b);
      return [
        { label: 'watched at least one', value: v.a + v.b - both, dp: 0, role: 'param' },
        { label: 'drama only', value: v.a - both, dp: 0 },
        { label: 'comedy only', value: v.b - both, dp: 0 },
      ];
    },
    chart: { x: 'both', xLabel: 'overlap', yLabel: 'at least one', series: [{ label: '|A or B|', role: 'param', y: (x, v) => v.a + v.b - Math.min(x, v.a, v.b) }] },
    insight: (v) => `Simply adding ${n0(v.a)} and ${n0(v.b)} counts the ${n0(Math.min(v.both, v.a, v.b))} people in both groups twice. The bigger the overlap, the smaller the true total.`,
  },
  percentiles: {
    title: '// percentiles of a skewed sample',
    params: [
      { k: 'p', label: 'percentile p', min: 1, max: 99, step: 1, init: 50, role: 'hyper', show: n0 },
      { k: 'out', label: 'size of the biggest value', min: 50, max: 1000, step: 10, init: 100, role: 'op', show: n0 },
    ],
    numbers: (v) => {
      const xs = sample(v.out);
      return [['P', 'plain'], [n0(v.p), 'hyper'], [' = ', 'plain'], [n1(quantile(xs, v.p / 100)), 'param']];
    },
    outputs: (v) => {
      const xs = sample(v.out);
      return [
        { label: `P${n0(v.p)}`, value: quantile(xs, v.p / 100), dp: 1, role: 'param' },
        { label: 'median (P50)', value: quantile(xs, 0.5), dp: 1 },
        { label: 'IQR (P75 − P25)', value: quantile(xs, 0.75) - quantile(xs, 0.25), dp: 1 },
        { label: 'mean', value: xs.reduce((s, x) => s + x, 0) / xs.length, dp: 1, role: 'op' },
      ];
    },
    chart: { x: 'p', xLabel: 'percentile', yLabel: 'value', series: [{ label: 'value at percentile', role: 'param', y: (p, v) => quantile(sample(v.out), p / 100) }] },
    insight: (v) => `Drag the biggest value: the median and IQR don’t move, because percentiles only depend on order. The mean, now ${n1(sample(v.out).reduce((s, x) => s + x, 0) / 20)}, is dragged along.`,
  },
  'simpsons-paradox': {
    title: '// overall rate depends on the mix',
    params: [
      { k: 'mix', label: 'share of A’s cases that are hard', min: 0, max: 1, step: 0.05, init: 0.75, role: 'hyper', show: pct },
      { k: 'easyA', label: 'A’s success on easy cases', min: 0.5, max: 1, step: 0.01, init: 0.93, role: 'param', show: pct },
      { k: 'hardA', label: 'A’s success on hard cases', min: 0.3, max: 1, step: 0.01, init: 0.73, role: 'param', show: pct },
    ],
    numbers: (v) => [['A overall = ', 'plain'], [pct(1 - v.mix), 'hyper'], [' × ', 'op'], [pct(v.easyA), 'param'], [' + ', 'op'], [pct(v.mix), 'hyper'], [' × ', 'op'], [pct(v.hardA), 'param'], [' = ', 'plain'], [pct((1 - v.mix) * v.easyA + v.mix * v.hardA), 'gradient']],
    outputs: (v) => [
      { label: 'A overall', value: ((1 - v.mix) * v.easyA + v.mix * v.hardA) * 100, dp: 1, suffix: '%', role: 'gradient' },
      { label: 'B overall (B: 87% easy, 69% hard, 23% of cases hard)', value: (0.77 * 0.87 + 0.23 * 0.69) * 100, dp: 1, suffix: '%' },
    ],
    chart: { x: 'mix', xLabel: 'A’s share of hard cases', yLabel: 'overall rate', series: [{ label: 'A overall', role: 'gradient', y: (m, v) => (1 - m) * v.easyA + m * v.hardA }, { label: 'B overall', role: 'plain', dashed: true, y: () => 0.77 * 0.87 + 0.23 * 0.69 }], yMin: 0.5, yMax: 1 },
    insight: (v) => {
      const a = (1 - v.mix) * v.easyA + v.mix * v.hardA;
      const b = 0.77 * 0.87 + 0.23 * 0.69;
      const winsBoth = v.easyA > 0.87 && v.hardA > 0.69;
      return winsBoth && a < b ? 'A beats B on easy and hard cases, yet loses overall, because A took on far more hard cases. That’s Simpson’s paradox.' : 'Slide A’s share of hard cases up: A keeps winning within each group but its overall rate sinks below B’s.';
    },
  },
  'probability-rules': {
    title: '// at least one success in n tries',
    params: [
      { k: 'p', label: 'chance on each try', min: 0.01, max: 0.5, step: 0.01, init: 0.1, role: 'hyper', show: pct },
      { k: 'n', label: 'number of tries', min: 1, max: 30, step: 1, init: 4, role: 'gradient', show: n0 },
    ],
    numbers: (v) => [['P(at least one) = 1 − (1 − ', 'plain'], [n2(v.p), 'hyper'], [')', 'plain'], [n0(v.n), 'gradient'], [' = ', 'plain'], [pct(1 - (1 - v.p) ** v.n, 1), 'param']],
    outputs: (v) => [
      { label: 'P(at least one)', value: (1 - (1 - v.p) ** v.n) * 100, dp: 1, suffix: '%', role: 'param' },
      { label: 'naive sum n × p', value: Math.min(v.n * v.p, 9.99) * 100, dp: 1, suffix: '%', role: 'op' },
    ],
    chart: { x: 'n', xLabel: 'tries', yLabel: 'P(≥1)', series: [{ label: '1 − (1 − p)ⁿ', role: 'param', y: (n, v) => 1 - (1 - v.p) ** n }, { label: 'n × p (wrong)', role: 'op', dashed: true, y: (n, v) => n * v.p }], yMin: 0, yMax: 1 },
    insight: (v) => `Adding the chances gives ${pct(v.n * v.p)}, which overcounts the times you’d succeed more than once (and can exceed 100%). The complement rule gives the right answer: ${pct(1 - (1 - v.p) ** v.n, 1)}.`,
  },
  combinatorics: {
    title: '// choosing k titles from n',
    params: [
      { k: 'n', label: 'n titles', min: 2, max: 20, step: 1, init: 10, role: 'hyper', show: n0 },
      { k: 'k', label: 'k picked', min: 1, max: 10, step: 1, init: 3, role: 'gradient', show: n0 },
    ],
    numbers: (v) => {
      const k = Math.min(v.k, v.n);
      return [[n0(v.n), 'hyper'], ['C', 'op'], [n0(k), 'gradient'], [' = ', 'plain'], [n0(choose(v.n, k)), 'param']];
    },
    outputs: (v) => {
      const k = Math.min(v.k, v.n);
      return [
        { label: 'combinations (order ignored)', value: choose(v.n, k), dp: 0, role: 'param' },
        { label: 'arrangements (order matters)', value: choose(v.n, k) * fact(k), dp: 0, role: 'gradient' },
        { label: 'orders per combination (k!)', value: fact(k), dp: 0 },
      ];
    },
    chart: { x: 'k', xLabel: 'k', yLabel: 'combinations', series: [{ label: 'nCk', role: 'param', y: (k, v) => (k <= v.n ? choose(v.n, Math.round(k)) : 0) }] },
    insight: (v) => `Combinations peak when you pick about half (k ≈ ${n0(v.n / 2)}). Every combination can be ordered k! ways, which is the only difference between the two counts.`,
  },
  'conditional-probability': {
    title: '// zooming in on mobile users',
    params: [
      { k: 'mob', label: 'mobile users', min: 50, max: 900, step: 10, init: 400, role: 'gradient', show: n0 },
      { k: 'conv', label: 'mobile users who converted', min: 0, max: 200, step: 1, init: 40, role: 'hyper', show: n0 },
    ],
    numbers: (v) => [['P(convert | mobile) = ', 'plain'], [n0(Math.min(v.conv, v.mob)), 'hyper'], [' ÷ ', 'op'], [n0(v.mob), 'gradient'], [' = ', 'plain'], [pct(Math.min(v.conv, v.mob) / v.mob, 1), 'param']],
    outputs: (v) => [
      { label: 'P(convert | mobile)', value: (Math.min(v.conv, v.mob) / v.mob) * 100, dp: 1, suffix: '%', role: 'param' },
      { label: 'P(mobile and convert), of 1,000', value: (Math.min(v.conv, v.mob) / 1000) * 100, dp: 1, suffix: '%' },
    ],
    chart: { x: 'mob', xLabel: 'mobile users', yLabel: 'P(convert | mobile)', series: [{ label: 'conditional rate', role: 'param', y: (m, v) => Math.min(v.conv, m) / m }], yMin: 0, yMax: 1 },
    insight: (v) => `Conditioning shrinks the world to the ${n0(v.mob)} mobile users. The same ${n0(Math.min(v.conv, v.mob))} conversions are a bigger share of a smaller group.`,
  },
  independence: {
    title: '// is P(A and B) = P(A) × P(B)?',
    params: [
      { k: 'pa', label: 'P(on TV)', min: 0.05, max: 0.95, step: 0.05, init: 0.3, role: 'hyper', show: pct },
      { k: 'pb', label: 'P(finishes season)', min: 0.05, max: 0.95, step: 0.05, init: 0.2, role: 'gradient', show: pct },
      { k: 'both', label: 'P(both) observed', min: 0, max: 0.5, step: 0.01, init: 0.06, role: 'op', show: pct },
    ],
    numbers: (v) => [[pct(v.pa), 'hyper'], [' × ', 'op'], [pct(v.pb), 'gradient'], [' = ', 'plain'], [pct(v.pa * v.pb, 1), 'param'], [' vs observed ', 'plain'], [pct(v.both), 'op']],
    outputs: (v) => [
      { label: 'expected if independent', value: v.pa * v.pb * 100, dp: 1, suffix: '%', role: 'param' },
      { label: 'P(finish | TV)', value: (Math.min(v.both, v.pa) / v.pa) * 100, dp: 1, suffix: '%', role: 'op' },
      { label: 'P(finish) overall', value: v.pb * 100, dp: 0, suffix: '%', role: 'gradient' },
    ],
    chart: { x: 'both', xLabel: 'observed P(both)', yLabel: 'P(finish | TV)', series: [{ label: 'P(finish | TV)', role: 'op', y: (b, v) => Math.min(b, v.pa) / v.pa }, { label: 'P(finish)', role: 'gradient', dashed: true, y: (_b, v) => v.pb }], yMin: 0, yMax: 1 },
    insight: (v) => {
      const ratio = v.both / (v.pa * v.pb);
      return Math.abs(ratio - 1) < 0.08 ? 'The observed overlap matches the product: knowing someone watches on TV tells you nothing about whether they finish. Independent.' : `TV viewers finish ${n1(ratio)}× as often as you’d expect by chance. Not independent.`;
    },
  },
  'total-probability': {
    title: '// finish rate across devices',
    params: [
      { k: 'tv', label: 'share on TV', min: 0, max: 1, step: 0.05, init: 0.4, role: 'hyper', show: pct },
      { k: 'ftv', label: 'finish rate on TV', min: 0, max: 1, step: 0.05, init: 0.7, role: 'gradient', show: pct },
      { k: 'fm', label: 'finish rate on mobile', min: 0, max: 1, step: 0.05, init: 0.3, role: 'gradient', show: pct },
    ],
    numbers: (v) => [[n2(v.tv), 'hyper'], [' × ', 'op'], [n2(v.ftv), 'gradient'], [' + ', 'op'], [n2(1 - v.tv), 'hyper'], [' × ', 'op'], [n2(v.fm), 'gradient'], [' = ', 'plain'], [n2(v.tv * v.ftv + (1 - v.tv) * v.fm), 'param']],
    outputs: (v) => [{ label: 'P(finish) overall', value: (v.tv * v.ftv + (1 - v.tv) * v.fm) * 100, dp: 1, suffix: '%', role: 'param' }],
    chart: { x: 'tv', xLabel: 'share on TV', yLabel: 'P(finish)', series: [{ label: 'overall finish rate', role: 'param', y: (t, v) => t * v.ftv + (1 - t) * v.fm }], yMin: 0, yMax: 1 },
    insight: () => 'The overall rate is a weighted average of the scenario rates, so it always lies between them. Shifting the device mix moves it, even if neither device’s rate changes.',
  },
  'joint-marginal': {
    title: '// one table, three probabilities',
    params: [
      { k: 'mc', label: 'mobile & converted (of 1,000)', min: 0, max: 200, step: 5, init: 40, role: 'hyper', show: n0 },
      { k: 'dc', label: 'desktop & converted', min: 0, max: 200, step: 5, init: 90, role: 'hyper', show: n0 },
      { k: 'mob', label: 'mobile users', min: 200, max: 800, step: 10, init: 400, role: 'gradient', show: n0 },
    ],
    numbers: (v) => [['P(conv) = (', 'plain'], [n0(v.mc), 'hyper'], [' + ', 'op'], [n0(v.dc), 'hyper'], [') ÷ 1,000 = ', 'plain'], [n2((v.mc + v.dc) / 1000), 'param']],
    outputs: (v) => [
      { label: 'joint P(mobile, converted)', value: v.mc / 1000, dp: 3, role: 'hyper' },
      { label: 'marginal P(converted)', value: (v.mc + v.dc) / 1000, dp: 3, role: 'param' },
      { label: 'conditional P(converted | mobile)', value: v.mc / v.mob, dp: 3, role: 'gradient' },
      { label: 'conditional P(mobile | converted)', value: v.mc / Math.max(1, v.mc + v.dc), dp: 3 },
    ],
    chart: { x: 'mc', xLabel: 'mobile & converted', yLabel: 'probability', series: [{ label: 'P(conv | mobile)', role: 'gradient', y: (m, v) => m / v.mob }, { label: 'P(mobile | conv)', role: 'plain', dashed: true, y: (m, v) => m / Math.max(1, m + v.dc) }], yMin: 0, yMax: 1 },
    insight: () => 'Same cell, different denominators. Dividing by the mobile row answers one question; dividing by the converted column answers a completely different one.',
  },
  'sample-spaces': {
    title: '// two dice: chance of each total',
    params: [{ k: 't', label: 'target total', min: 2, max: 12, step: 1, init: 7, role: 'hyper', show: n0 }],
    numbers: (v) => [['P(total = ', 'plain'], [n0(v.t), 'hyper'], [') = ', 'plain'], [n0(6 - Math.abs(v.t - 7)), 'param'], [' ÷ 36 = ', 'plain'], [n2((6 - Math.abs(v.t - 7)) / 36), 'gradient']],
    outputs: (v) => [
      { label: 'ordered pairs giving this total', value: 6 - Math.abs(v.t - 7), dp: 0, role: 'param' },
      { label: 'probability', value: ((6 - Math.abs(v.t - 7)) / 36) * 100, dp: 1, suffix: '%', role: 'gradient' },
      { label: 'if totals were equally likely (wrong)', value: 100 / 11, dp: 1, suffix: '%', role: 'op' },
    ],
    chart: { x: 't', xLabel: 'total', yLabel: 'probability', series: [{ label: 'correct', role: 'gradient', y: (t) => (6 - Math.abs(Math.round(t) - 7)) / 36 }, { label: '1/11 (wrong)', role: 'op', dashed: true, y: () => 1 / 11 }], yMin: 0, yMax: 0.2 },
    insight: (v) => `There are 36 equally likely ordered pairs, and ${n0(6 - Math.abs(v.t - 7))} of them make ${n0(v.t)}. Totals aren’t equally likely; ordered pairs are.`,
  },
  'inverse-conditional': {
    title: '// P(hit | big budget) from P(big | hit)',
    params: [
      { k: 'bh', label: 'P(big budget | hit)', min: 0.1, max: 1, step: 0.05, init: 0.85, role: 'gradient', show: pct },
      { k: 'h', label: 'P(hit)', min: 0.01, max: 0.5, step: 0.01, init: 0.1, role: 'hyper', show: pct },
      { k: 'b', label: 'P(big budget)', min: 0.1, max: 0.9, step: 0.05, init: 0.4, role: 'op', show: pct },
    ],
    numbers: (v) => [['P(hit | big) = ', 'plain'], [n2(v.bh), 'gradient'], [' × ', 'op'], [n2(v.h), 'hyper'], [' ÷ ', 'op'], [n2(v.b), 'op'], [' = ', 'plain'], [n2(Math.min(1, (v.bh * v.h) / v.b)), 'param']],
    outputs: (v) => [{ label: 'P(hit | big budget)', value: Math.min(1, (v.bh * v.h) / v.b) * 100, dp: 1, suffix: '%', role: 'param' }],
    chart: { x: 'h', xLabel: 'P(hit)', yLabel: 'P(hit | big)', series: [{ label: 'P(hit | big)', role: 'param', y: (h, v) => Math.min(1, (v.bh * h) / v.b) }, { label: 'P(big | hit)', role: 'gradient', dashed: true, y: (_h, v) => v.bh }], yMin: 0, yMax: 1 },
    insight: (v) => `Most hits had big budgets (${pct(v.bh)}), but only ${pct(Math.min(1, (v.bh * v.h) / v.b))} of big budgets became hits. The two only match when P(hit) = P(big).`,
  },
  'bayes-odds': {
    title: '// prior odds × likelihood ratio',
    params: [
      { k: 'prior', label: 'prior probability', min: 0.01, max: 0.99, step: 0.01, init: 0.2, role: 'hyper', show: pct },
      { k: 'lr', label: 'likelihood ratio of the evidence', min: 0.1, max: 20, step: 0.1, init: 6, role: 'gradient', show: n1 },
    ],
    numbers: (v) => {
      const o = v.prior / (1 - v.prior);
      return [['odds ', 'plain'], [n2(o), 'hyper'], [' × ', 'op'], [n1(v.lr), 'gradient'], [' = ', 'plain'], [n2(o * v.lr), 'param']];
    },
    outputs: (v) => {
      const po = (v.prior / (1 - v.prior)) * v.lr;
      return [
        { label: 'posterior odds', value: po, dp: 2, role: 'param' },
        { label: 'posterior probability', value: (po / (1 + po)) * 100, dp: 1, suffix: '%', role: 'param' },
      ];
    },
    chart: { x: 'prior', xLabel: 'prior probability', yLabel: 'posterior', series: [{ label: 'posterior probability', role: 'param', y: (p, v) => { const po = (p / (1 - p)) * v.lr; return po / (1 + po); } }, { label: 'no evidence', role: 'plain', dashed: true, y: (p) => p }], yMin: 0, yMax: 1 },
    insight: (v) => (v.lr > 1 ? `Evidence ${n1(v.lr)} times more likely under the hypothesis multiplies the odds by ${n1(v.lr)}. It moves a sceptic further, in percentage points, than someone already convinced.` : 'A likelihood ratio below 1 is evidence against the hypothesis: it shrinks the odds.'),
  },
  'sequential-updating': {
    title: '// belief after each batch of data',
    params: [
      { k: 'batches', label: 'batches seen', min: 0, max: 10, step: 1, init: 3, role: 'hyper', show: n0 },
      { k: 'rate', label: 'true click rate', min: 0.05, max: 0.6, step: 0.01, init: 0.3, role: 'gradient', show: pct },
      { k: 'size', label: 'views per batch', min: 5, max: 100, step: 5, init: 20, role: 'param', show: n0 },
    ],
    numbers: (v) => {
      const s = Math.round(v.batches * v.size * v.rate);
      const f = v.batches * v.size - s;
      return [['Beta(1 + ', 'plain'], [n0(s), 'hyper'], [', 1 + ', 'plain'], [n0(f), 'hyper'], [')', 'plain']];
    },
    outputs: (v) => {
      const s = Math.round(v.batches * v.size * v.rate);
      const n = v.batches * v.size;
      const a = 1 + s;
      const b = 1 + n - s;
      const m = a / (a + b);
      return [
        { label: 'posterior mean', value: m * 100, dp: 1, suffix: '%', role: 'param' },
        { label: '± 2 SD', value: 2 * Math.sqrt((m * (1 - m)) / (a + b + 1)) * 100, dp: 1, suffix: ' pts', role: 'op' },
      ];
    },
    chart: { x: 'batches', xLabel: 'batches', yLabel: 'uncertainty (±2 SD)', series: [{ label: 'width of belief', role: 'op', y: (k, v) => { const n = k * v.size; const s = Math.round(n * v.rate); const a = 1 + s; const b = 1 + n - s; const m = a / (a + b); return 2 * Math.sqrt((m * (1 - m)) / (a + b + 1)); } }], yMin: 0 },
    insight: () => 'Each batch’s posterior becomes the next prior. Uncertainty shrinks fast at first, then slowly: it falls with the square root of the total data.',
  },
  'thompson-sampling': {
    title: '// how often each artwork gets shown',
    params: [
      { k: 'na', label: 'views of A so far', min: 2, max: 500, step: 2, init: 20, role: 'hyper', show: n0 },
      { k: 'nb', label: 'views of B so far', min: 2, max: 500, step: 2, init: 20, role: 'gradient', show: n0 },
      { k: 'gap', label: 'B’s true lead (points)', min: 0, max: 10, step: 0.5, init: 3, role: 'param', show: n1 },
    ],
    numbers: (v) => [['P(show B) ≈ P(draw_B > draw_A) = ', 'plain'], [pct(pB(v)), 'param']],
    outputs: (v) => [
      { label: 'chance B is shown next', value: pB(v) * 100, dp: 1, suffix: '%', role: 'param' },
      { label: 'chance A is shown next', value: (1 - pB(v)) * 100, dp: 1, suffix: '%', role: 'hyper' },
    ],
    chart: { x: 'nb', xLabel: 'views of B', yLabel: 'P(show B)', series: [{ label: 'P(show B)', role: 'param', y: (nb, v) => pB({ ...v, nb }) }], yMin: 0, yMax: 1, ref: { y: 0.5, label: 'coin flip' } },
    insight: (v) => `With little data the draws overlap a lot, so both artworks keep being tried. As evidence piles up, the better one wins nearly every draw. Right now B is shown ${pct(pB(v))} of the time.`,
  },
  'bayesian-networks': {
    title: '// explaining away: rain, sprinkler, wet grass',
    params: [
      { k: 'pr', label: 'P(rain)', min: 0.05, max: 0.8, step: 0.05, init: 0.2, role: 'hyper', show: pct },
      { k: 'ps', label: 'P(sprinkler on)', min: 0.05, max: 0.8, step: 0.05, init: 0.3, role: 'gradient', show: pct },
    ],
    numbers: (v) => [['P(sprinkler | wet) = ', 'plain'], [pct(sprinkler(v, false)), 'param'], ['   P(sprinkler | wet, rain) = ', 'plain'], [pct(sprinkler(v, true)), 'op']],
    outputs: (v) => [
      { label: 'P(sprinkler)', value: v.ps * 100, dp: 0, suffix: '%', role: 'gradient' },
      { label: 'P(sprinkler | wet grass)', value: sprinkler(v, false) * 100, dp: 1, suffix: '%', role: 'param' },
      { label: 'P(sprinkler | wet grass, rain)', value: sprinkler(v, true) * 100, dp: 1, suffix: '%', role: 'op' },
    ],
    chart: { x: 'pr', xLabel: 'P(rain)', yLabel: 'P(sprinkler | wet)', series: [{ label: 'given wet', role: 'param', y: (r, v) => sprinkler({ ...v, pr: r }, false) }, { label: 'given wet and rain', role: 'op', dashed: true, y: (r, v) => sprinkler({ ...v, pr: r }, true) }], yMin: 0, yMax: 1 },
    insight: () => 'Wet grass raises the chance the sprinkler was on. Learning it also rained pulls it back down: the rain already explains the wet grass. (Grass is wet 90% of the time with either cause, 99% with both, 1% with neither.)',
  },
  'random-variables': {
    title: '// X = heads in n coin flips',
    params: [
      { k: 'n', label: 'flips n', min: 1, max: 20, step: 1, init: 2, role: 'hyper', show: n0 },
      { k: 'k', label: 'value x', min: 0, max: 20, step: 1, init: 1, role: 'gradient', show: n0 },
    ],
    numbers: (v) => [['P(X = ', 'plain'], [n0(Math.min(v.k, v.n)), 'gradient'], [') = ', 'plain'], [n2(binomPmf(Math.min(v.k, v.n), v.n, 0.5)), 'param']],
    outputs: (v) => [
      { label: `P(X = ${n0(Math.min(v.k, v.n))})`, value: binomPmf(Math.min(v.k, v.n), v.n, 0.5), dp: 3, role: 'param' },
      { label: 'E[X]', value: v.n / 2, dp: 1 },
      { label: 'E[X²]', value: v.n / 4 + (v.n / 2) ** 2, dp: 2 },
    ],
    chart: { x: 'k', xLabel: 'x', yLabel: 'P(X = x)', series: [{ label: 'distribution of X', role: 'param', y: (k, v) => (k <= v.n ? binomPmf(Math.round(k), v.n, 0.5) : 0) }], yMin: 0 },
    insight: (v) => `E[X²] = ${n2(v.n / 4 + (v.n / 2) ** 2)} but (E[X])² = ${n2((v.n / 2) ** 2)}. Applying a function to the average isn’t the same as averaging the function.`,
  },
  'expected-value': {
    title: '// expected value of a bet',
    params: [
      { k: 'p', label: 'chance of winning', min: 0, max: 1, step: 0.01, init: 0.2, role: 'hyper', show: pct },
      { k: 'win', label: 'payout if you win (£)', min: 0, max: 50, step: 1, init: 10, role: 'gradient', show: n0 },
      { k: 'cost', label: 'cost to play (£)', min: 0, max: 20, step: 0.5, init: 2.5, role: 'op', show: n2 },
    ],
    numbers: (v) => [['E = ', 'plain'], [n2(v.p), 'hyper'], [' × ', 'op'], [n0(v.win), 'gradient'], [' − ', 'op'], [n2(v.cost), 'op'], [' = ', 'plain'], [n2(v.p * v.win - v.cost), 'param']],
    outputs: (v) => [
      { label: 'expected gain per play (£)', value: v.p * v.win - v.cost, dp: 2, role: 'param' },
      { label: 'over 1,000 plays (£)', value: (v.p * v.win - v.cost) * 1000, dp: 0 },
    ],
    chart: { x: 'p', xLabel: 'chance of winning', yLabel: 'expected gain', series: [{ label: 'E[gain]', role: 'param', y: (p, v) => p * v.win - v.cost }], ref: { y: 0, label: 'break even' } },
    insight: (v) => (v.p * v.win - v.cost >= 0 ? `On average you gain £${n2(v.p * v.win - v.cost)} per play. Any single play is still a gamble; the average only shows up over many.` : `On average you lose £${n2(v.cost - v.p * v.win)} per play. Break-even needs a win chance of ${pct(v.cost / Math.max(1e-9, v.win))}.`),
  },
  'variance-rv': {
    title: '// spread of aX + b',
    params: [
      { k: 'a', label: 'multiply by a', min: -3, max: 3, step: 0.5, init: 2, role: 'param' },
      { k: 'b', label: 'add b', min: -10, max: 10, step: 1, init: 5, role: 'hyper' },
    ],
    numbers: (v) => [['Var(aX + b) = ', 'plain'], [n1(v.a), 'param'], ['² × 2.92 = ', 'plain'], [n2(v.a * v.a * (35 / 12)), 'gradient']],
    outputs: (v) => [
      { label: 'mean of aX + b (die: E[X] = 3.5)', value: v.a * 3.5 + v.b, dp: 2, role: 'hyper' },
      { label: 'variance', value: v.a * v.a * (35 / 12), dp: 2, role: 'gradient' },
      { label: 'standard deviation', value: Math.abs(v.a) * Math.sqrt(35 / 12), dp: 2 },
    ],
    chart: { x: 'a', xLabel: 'a', yLabel: 'variance', series: [{ label: 'a² Var(X)', role: 'gradient', y: (a) => a * a * (35 / 12) }] },
    insight: () => 'Adding b slides every value along, so the spread doesn’t change. Multiplying by a stretches distances by |a| and squared distances by a².',
  },
  'linearity-expectation': {
    title: '// expected songs left in place after a shuffle',
    params: [{ k: 'n', label: 'songs in the playlist', min: 1, max: 200, step: 1, init: 50, role: 'hyper', show: n0 }],
    numbers: (v) => [['E[fixed] = ', 'plain'], [n0(v.n), 'hyper'], [' × 1/', 'plain'], [n0(v.n), 'hyper'], [' = ', 'plain'], ['1', 'param']],
    outputs: (v) => [
      { label: 'expected songs in their original slot', value: 1, dp: 2, role: 'param' },
      { label: 'P(no song stays put)', value: derange(v.n) * 100, dp: 1, suffix: '%' },
    ],
    chart: { x: 'n', xLabel: 'playlist length', yLabel: 'expected fixed', series: [{ label: 'E[fixed points]', role: 'param', y: () => 1 }], yMin: 0, yMax: 2 },
    insight: () => 'Each song has a 1/n chance of staying put, and there are n songs. The indicators are dependent, but expectations add anyway, so the answer is always exactly 1.',
  },
  geometric: {
    title: '// tries until the first success',
    params: [
      { k: 'p', label: 'success chance per try', min: 0.02, max: 0.9, step: 0.01, init: 0.25, role: 'hyper', show: pct },
      { k: 'k', label: 'try number k', min: 1, max: 20, step: 1, init: 2, role: 'gradient', show: n0 },
    ],
    numbers: (v) => [['P(K = ', 'plain'], [n0(v.k), 'gradient'], [') = (1 − ', 'plain'], [n2(v.p), 'hyper'], [')', 'plain'], [String(v.k - 1), 'gradient'], [' × ', 'op'], [n2(v.p), 'hyper'], [' = ', 'plain'], [n2((1 - v.p) ** (v.k - 1) * v.p), 'param']],
    outputs: (v) => [
      { label: `P(first success on try ${n0(v.k)})`, value: (1 - v.p) ** (v.k - 1) * v.p, dp: 3, role: 'param' },
      { label: 'mean tries 1/p', value: 1 / v.p, dp: 1 },
      { label: `P(still waiting after ${n0(v.k)})`, value: (1 - v.p) ** v.k, dp: 3 },
    ],
    chart: { x: 'k', xLabel: 'try', yLabel: 'probability', series: [{ label: 'P(K = k)', role: 'param', y: (k, v) => (1 - v.p) ** (Math.round(k) - 1) * v.p }], yMin: 0 },
    insight: (v) => `The single most likely try is always the first, yet the average is ${n1(1 / v.p)} tries: a long tail of unlucky waits pulls it up.`,
  },
  uniform: {
    title: '// waiting for a bus that comes in the next b minutes',
    params: [
      { k: 'b', label: 'range: 0 to b minutes', min: 2, max: 30, step: 1, init: 10, role: 'hyper', show: n0 },
      { k: 't', label: 'wait less than t', min: 0, max: 30, step: 1, init: 3, role: 'gradient', show: n0 },
    ],
    numbers: (v) => [['P(wait < ', 'plain'], [n0(v.t), 'gradient'], [') = ', 'plain'], [n0(Math.min(v.t, v.b)), 'gradient'], [' ÷ ', 'op'], [n0(v.b), 'hyper'], [' = ', 'plain'], [n2(Math.min(v.t, v.b) / v.b), 'param']],
    outputs: (v) => [
      { label: 'P(wait < t)', value: (Math.min(v.t, v.b) / v.b) * 100, dp: 1, suffix: '%', role: 'param' },
      { label: 'mean wait', value: v.b / 2, dp: 1, suffix: ' min' },
      { label: 'SD of wait', value: v.b / Math.sqrt(12), dp: 2, suffix: ' min' },
    ],
    chart: { x: 't', xLabel: 't (minutes)', yLabel: 'P(wait < t)', series: [{ label: 'CDF', role: 'param', y: (t, v) => Math.min(t, v.b) / v.b }], yMin: 0, yMax: 1 },
    insight: () => 'Flat density means probability is just length: the CDF is a straight line up to b, then flat at 1.',
  },
  'exponential-dist': {
    title: '// waiting time between events',
    params: [
      { k: 'lam', label: 'rate λ (per hour)', min: 0.2, max: 6, step: 0.1, init: 2, role: 'hyper', show: n1 },
      { k: 't', label: 'time t (hours)', min: 0, max: 3, step: 0.05, init: 1, role: 'gradient', show: n2 },
    ],
    numbers: (v) => [['P(wait > ', 'plain'], [n2(v.t), 'gradient'], [') = e^(−', 'plain'], [n1(v.lam), 'hyper'], [' × ', 'op'], [n2(v.t), 'gradient'], [') = ', 'plain'], [n2(Math.exp(-v.lam * v.t)), 'param']],
    outputs: (v) => [
      { label: 'P(wait longer than t)', value: Math.exp(-v.lam * v.t) * 100, dp: 1, suffix: '%', role: 'param' },
      { label: 'mean wait 1/λ', value: 60 / v.lam, dp: 0, suffix: ' min' },
    ],
    chart: { x: 't', xLabel: 'hours', yLabel: 'P(wait > t)', series: [{ label: 'survival e^(−λt)', role: 'param', y: (t, v) => Math.exp(-v.lam * t) }], yMin: 0, yMax: 1 },
    insight: () => 'Each extra stretch of waiting multiplies the chance of still waiting by the same factor, so how long you’ve already waited doesn’t matter: the memoryless property.',
  },
  mixtures: {
    title: '// a blend of casual and binge viewers',
    params: [
      { k: 'pi', label: 'share casual π', min: 0, max: 1, step: 0.05, init: 0.7, role: 'hyper', show: pct },
      { k: 'm1', label: 'casual mean (min)', min: 5, max: 60, step: 5, init: 20, role: 'gradient', show: n0 },
      { k: 'm2', label: 'binge mean (min)', min: 60, max: 240, step: 10, init: 120, role: 'gradient', show: n0 },
    ],
    numbers: (v) => [[n2(v.pi), 'hyper'], [' × ', 'op'], [n0(v.m1), 'gradient'], [' + ', 'op'], [n2(1 - v.pi), 'hyper'], [' × ', 'op'], [n0(v.m2), 'gradient'], [' = ', 'plain'], [n0(v.pi * v.m1 + (1 - v.pi) * v.m2), 'param']],
    outputs: (v) => [
      { label: 'overall mean (min)', value: v.pi * v.m1 + (1 - v.pi) * v.m2, dp: 1, role: 'param' },
      { label: 'extra variance from the groups being apart', value: v.pi * (1 - v.pi) * (v.m1 - v.m2) ** 2, dp: 0, role: 'op' },
    ],
    chart: { x: 'pi', xLabel: 'share casual', yLabel: 'overall mean', series: [{ label: 'mixture mean', role: 'param', y: (p, v) => p * v.m1 + (1 - p) * v.m2 }] },
    insight: (v) => `The mean of ${n0(v.pi * v.m1 + (1 - v.pi) * v.m2)} minutes sits between the two groups and describes almost nobody. Report the groups separately.`,
  },
  'regression-to-mean': {
    title: '// predicting season two from season one',
    params: [
      { k: 'x', label: 'season one score', min: 0, max: 100, step: 1, init: 90, role: 'hyper', show: n0 },
      { k: 'r', label: 'r (share that is skill)', min: 0, max: 1, step: 0.05, init: 0.5, role: 'gradient', show: n2 },
    ],
    numbers: (v) => [['50 + ', 'plain'], [n2(v.r), 'gradient'], [' × (', 'plain'], [n0(v.x), 'hyper'], [' − 50) = ', 'plain'], [n1(50 + v.r * (v.x - 50)), 'param']],
    outputs: (v) => [{ label: 'expected season two', value: 50 + v.r * (v.x - 50), dp: 1, role: 'param' }],
    chart: { x: 'x', xLabel: 'season one', yLabel: 'expected season two', series: [{ label: 'prediction', role: 'param', y: (x, v) => 50 + v.r * (x - 50) }, { label: 'no regression (r = 1)', role: 'plain', dashed: true, y: (x) => x }], yMin: 0, yMax: 100 },
    insight: (v) => `Only the skill share (${pct(v.r)}) of an extreme result carries over; the luck doesn’t repeat. A "slump" from ${n0(v.x)} to ${n0(50 + v.r * (v.x - 50))} needs no explanation.`,
  },
  'markov-chains': {
    title: '// watching ↔ left, step by step',
    params: [
      { k: 'a', label: 'P(watching → left)', min: 0.05, max: 0.95, step: 0.05, init: 0.3, role: 'op', show: pct },
      { k: 'b', label: 'P(left → watching)', min: 0.05, max: 0.95, step: 0.05, init: 0.4, role: 'gradient', show: pct },
      { k: 't', label: 'steps', min: 0, max: 15, step: 1, init: 2, role: 'hyper', show: n0 },
    ],
    numbers: (v) => [['long run: ', 'plain'], [n2(v.b), 'gradient'], [' ÷ (', 'plain'], [n2(v.a), 'op'], [' + ', 'op'], [n2(v.b), 'gradient'], [') = ', 'plain'], [n2(v.b / (v.a + v.b)), 'param']],
    outputs: (v) => [
      { label: `P(watching) after ${n0(v.t)} steps`, value: watching(v, v.t) * 100, dp: 1, suffix: '%', role: 'hyper' },
      { label: 'long-run share watching', value: (v.b / (v.a + v.b)) * 100, dp: 1, suffix: '%', role: 'param' },
    ],
    chart: { x: 't', xLabel: 'step', yLabel: 'P(watching)', series: [{ label: 'start watching', role: 'hyper', y: (t, v) => watching(v, Math.round(t)) }], yMin: 0, yMax: 1, ref: { y: (v) => v.b / (v.a + v.b), label: 'stationary' } },
    insight: () => 'Wherever you start, the chain settles to the same mix, set only by the transition probabilities.',
  },
  entropy: {
    title: '// uncertainty of a yes/no outcome',
    params: [{ k: 'p', label: 'P(yes)', min: 0.01, max: 0.99, step: 0.01, init: 0.5, role: 'hyper', show: pct }],
    numbers: (v) => [['H = −', 'plain'], [n2(v.p), 'hyper'], [' log₂ ', 'gradient'], [n2(v.p), 'hyper'], [' − ', 'op'], [n2(1 - v.p), 'hyper'], [' log₂ ', 'gradient'], [n2(1 - v.p), 'hyper'], [' = ', 'plain'], [n2(h2(v.p)), 'param']],
    outputs: (v) => [{ label: 'entropy (bits)', value: h2(v.p), dp: 3, role: 'param' }],
    chart: { x: 'p', xLabel: 'P(yes)', yLabel: 'bits', series: [{ label: 'entropy', role: 'param', y: (p) => h2(p) }], yMin: 0, yMax: 1 },
    insight: (v) => (Math.abs(v.p - 0.5) < 0.02 ? 'A 50/50 outcome is as uncertain as it gets: exactly 1 bit.' : `At ${pct(v.p)} you can usually guess right, so there’s only ${n2(h2(v.p))} bits of surprise on average.`),
  },
  'cross-entropy-kl': {
    title: '// log-loss for one prediction',
    params: [
      { k: 'q', label: 'predicted P(positive)', min: 0.01, max: 0.99, step: 0.01, init: 0.8, role: 'hyper', show: n2 },
      { k: 'y', label: 'actual outcome (1 = positive)', min: 0, max: 1, step: 1, init: 1, role: 'gradient', show: n0 },
    ],
    numbers: (v) => [['loss = −ln(', 'plain'], [n2(v.y ? v.q : 1 - v.q), 'hyper'], [') = ', 'plain'], [n2(-Math.log(v.y ? v.q : 1 - v.q)), 'param']],
    outputs: (v) => [{ label: 'log-loss', value: -Math.log(v.y ? v.q : 1 - v.q), dp: 3, role: 'param' }],
    chart: { x: 'q', xLabel: 'predicted probability', yLabel: 'loss', series: [{ label: 'if positive', role: 'gradient', y: (q) => -Math.log(q) }, { label: 'if negative', role: 'op', dashed: true, y: (q) => -Math.log(1 - q) }], yMin: 0, yMax: 4.6 },
    insight: () => 'The loss is gentle for mild mistakes and explodes for confident ones. That’s why cross-entropy punishes overconfidence.',
  },
  'sampling-bias': {
    title: '// survey with response rates that differ',
    params: [
      { k: 'ry', label: 'response rate, happy users', min: 0.05, max: 1, step: 0.05, init: 0.6, role: 'hyper', show: pct },
      { k: 'ru', label: 'response rate, unhappy users', min: 0.05, max: 1, step: 0.05, init: 0.2, role: 'op', show: pct },
      { k: 'h', label: 'true share happy', min: 0.1, max: 0.9, step: 0.05, init: 0.5, role: 'gradient', show: pct },
    ],
    numbers: (v) => [['surveyed happy = ', 'plain'], [n2(v.h), 'gradient'], ['×', 'op'], [n2(v.ry), 'hyper'], [' ÷ (', 'plain'], [n2(v.h * v.ry), 'plain'], [' + ', 'op'], [n2((1 - v.h) * v.ru), 'plain'], [') = ', 'plain'], [pct(surveyed(v), 1), 'param']],
    outputs: (v) => [
      { label: 'survey says happy', value: surveyed(v) * 100, dp: 1, suffix: '%', role: 'param' },
      { label: 'truth', value: v.h * 100, dp: 0, suffix: '%', role: 'gradient' },
      { label: 'bias', value: (surveyed(v) - v.h) * 100, dp: 1, suffix: ' pts', role: 'op' },
    ],
    chart: { x: 'ru', xLabel: 'unhappy response rate', yLabel: 'share happy', series: [{ label: 'survey estimate', role: 'param', y: (ru, v) => surveyed({ ...v, ru }) }, { label: 'truth', role: 'gradient', dashed: true, y: (_r, v) => v.h }], yMin: 0, yMax: 1 },
    insight: () => 'Whenever response depends on the answer, the survey is biased, and surveying more people only makes you more confident in the wrong number.',
  },
  mle: {
    title: '// likelihood of k heads in n flips',
    params: [
      { k: 'p', label: 'candidate p', min: 0.01, max: 0.99, step: 0.01, init: 0.5, role: 'hyper', show: n2 },
      { k: 'k', label: 'heads observed k', min: 0, max: 20, step: 1, init: 7, role: 'gradient', show: n0 },
    ],
    numbers: (v) => [['log L = ', 'plain'], [n0(v.k), 'gradient'], [' ln ', 'plain'], [n2(v.p), 'hyper'], [' + ', 'op'], [n0(20 - v.k), 'gradient'], [' ln(1 − ', 'plain'], [n2(v.p), 'hyper'], [') = ', 'plain'], [n2(v.k * Math.log(v.p) + (20 - v.k) * Math.log(1 - v.p)), 'param']],
    outputs: (v) => [
      { label: 'likelihood at this p', value: binomPmf(v.k, 20, v.p), dp: 4, role: 'param' },
      { label: 'MLE p̂ = k/n', value: v.k / 20, dp: 2, role: 'gradient' },
    ],
    chart: { x: 'p', xLabel: 'p', yLabel: 'likelihood', series: [{ label: 'L(p) for n = 20', role: 'param', y: (p, v) => binomPmf(v.k, 20, p) }], yMin: 0 },
    insight: (v) => `The likelihood peaks at p = ${n2(v.k / 20)}, the observed share. Move the candidate p away and the data becomes less probable.`,
  },
  'errors-power': {
    title: '// power to detect an effect',
    params: [
      { k: 'd', label: 'true effect ÷ standard error', min: 0, max: 5, step: 0.1, init: 2.8, role: 'hyper', show: n1 },
      { k: 'a', label: 'significance level α', min: 0.01, max: 0.2, step: 0.01, init: 0.05, role: 'op', show: n2 },
    ],
    numbers: (v) => [['power ≈ Φ(', 'plain'], [n1(v.d), 'hyper'], [' − ', 'op'], [n2(zcrit(v.a)), 'op'], [') = ', 'plain'], [pct(power(v.d, v.a)), 'param']],
    outputs: (v) => [
      { label: 'power (1 − β)', value: power(v.d, v.a) * 100, dp: 1, suffix: '%', role: 'param' },
      { label: 'miss rate β', value: (1 - power(v.d, v.a)) * 100, dp: 1, suffix: '%' },
      { label: 'false-alarm rate α', value: v.a * 100, dp: 0, suffix: '%', role: 'op' },
    ],
    chart: { x: 'd', xLabel: 'effect ÷ SE', yLabel: 'power', series: [{ label: 'power', role: 'param', y: (d, v) => power(d, v.a) }], yMin: 0, yMax: 1, ref: { y: 0.8, label: '80%' } },
    insight: (v) => `To get 80% power the effect must be about ${n1(zcrit(v.a) + 0.84)} standard errors. Since SE shrinks with √n, halving the effect you want to detect needs four times the sample.`,
  },
  'common-tests': {
    title: '// t = difference ÷ standard error',
    params: [
      { k: 'd', label: 'difference in means', min: 0, max: 2, step: 0.05, init: 0.6, role: 'hyper', show: n2 },
      { k: 's', label: 'SD within each group', min: 1, max: 20, step: 0.5, init: 10, role: 'op', show: n1 },
      { k: 'n', label: 'users per group', min: 100, max: 20000, step: 100, init: 3200, role: 'gradient', show: n0 },
    ],
    numbers: (v) => {
      const se = v.s * Math.sqrt(2 / v.n);
      return [['t = ', 'plain'], [n2(v.d), 'hyper'], [' ÷ ', 'op'], [n2(se), 'op'], [' = ', 'plain'], [n2(v.d / se), 'param']];
    },
    outputs: (v) => {
      const t = v.d / (v.s * Math.sqrt(2 / v.n));
      return [
        { label: 't', value: t, dp: 2, role: 'param' },
        { label: 'two-sided p-value', value: 2 * (1 - normalCdf(Math.abs(t))), dp: 4 },
      ];
    },
    chart: { x: 'n', xLabel: 'users per group', yLabel: 't', series: [{ label: 't statistic', role: 'param', y: (n, v) => v.d / (v.s * Math.sqrt(2 / n)) }], yMin: 0, ref: { y: 1.96, label: 'p = 0.05' } },
    insight: () => 'Same difference, more data: the standard error shrinks and the statistic grows. Every common test is signal over noise.',
  },
  bootstrapping: {
    title: '// where the 95% interval cuts fall',
    params: [{ k: 'B', label: 'number of resamples B', min: 200, max: 10000, step: 100, init: 1000, role: 'hyper', show: n0 }],
    numbers: (v) => [['positions ', 'plain'], [n0(v.B * 0.025), 'param'], [' and ', 'plain'], [n0(v.B * 0.975), 'param'], [' of ', 'plain'], [n0(v.B), 'hyper']],
    outputs: (v) => [
      { label: 'lower cut position', value: v.B * 0.025, dp: 0, role: 'param' },
      { label: 'upper cut position', value: v.B * 0.975, dp: 0, role: 'param' },
      { label: 'share of original points in each resample', value: (1 - (1 - 1 / 100) ** 100) * 100, dp: 1, suffix: '%' },
    ],
    chart: { x: 'B', xLabel: 'B', yLabel: 'resamples in each tail', series: [{ label: '2.5% of B', role: 'param', y: (B) => B * 0.025 }], yMin: 0 },
    insight: () => 'More resamples make the interval’s edges less wobbly, because each tail holds more draws. They can’t fix a sample that wasn’t representative in the first place.',
  },
  'bayesian-inference': {
    title: '// fair coin or biased (80% heads)?',
    params: [
      { k: 'prior', label: 'prior P(biased)', min: 0.01, max: 0.99, step: 0.01, init: 0.5, role: 'hyper', show: pct },
      { k: 'heads', label: 'heads in a row', min: 0, max: 15, step: 1, init: 3, role: 'gradient', show: n0 },
    ],
    numbers: (v) => [['0.8', 'gradient'], [n0(v.heads), 'gradient'], [' × ', 'op'], [n2(v.prior), 'hyper'], [' ÷ (… + 0.5', 'plain'], [n0(v.heads), 'gradient'], [' × ', 'op'], [n2(1 - v.prior), 'hyper'], [') = ', 'plain'], [pct(postBiased(v), 1), 'param']],
    outputs: (v) => [{ label: 'P(biased | data)', value: postBiased(v) * 100, dp: 1, suffix: '%', role: 'param' }],
    chart: { x: 'heads', xLabel: 'heads in a row', yLabel: 'P(biased)', series: [{ label: 'posterior', role: 'param', y: (h, v) => postBiased({ ...v, heads: Math.round(h) }) }], yMin: 0, yMax: 1 },
    insight: (v) => `Each head multiplies the odds of "biased" by 0.8 ÷ 0.5 = 1.6. Even a sceptical prior of ${pct(v.prior)} gets overwhelmed after enough heads.`,
  },
  'frequentist-vs-bayesian': {
    title: '// p-value vs probability of an effect',
    params: [
      { k: 'z', label: 'observed z-score', min: 0, max: 4, step: 0.1, init: 2, role: 'hyper', show: n1 },
      { k: 'prior', label: 'prior P(real effect)', min: 0.05, max: 0.95, step: 0.05, init: 0.5, role: 'gradient', show: pct },
    ],
    numbers: (v) => [['p = ', 'plain'], [n2(2 * (1 - normalCdf(v.z))), 'op'], ['   P(effect | data) ≈ ', 'plain'], [pct(pEffect(v), 0), 'param']],
    outputs: (v) => [
      { label: 'two-sided p-value', value: 2 * (1 - normalCdf(v.z)), dp: 3, role: 'op' },
      { label: 'P(real effect | data), effect size 2.8 SE if real', value: pEffect(v) * 100, dp: 1, suffix: '%', role: 'param' },
    ],
    chart: { x: 'z', xLabel: 'z', yLabel: 'probability', series: [{ label: 'P(effect | data)', role: 'param', y: (z, v) => pEffect({ ...v, z }) }, { label: 'p-value', role: 'op', dashed: true, y: (z) => 2 * (1 - normalCdf(z)) }], yMin: 0, yMax: 1 },
    insight: (v) => `A p-value of ${n2(2 * (1 - normalCdf(v.z)))} is not "a ${pct(2 * (1 - normalCdf(v.z)))} chance of no effect". With a ${pct(v.prior)} prior, the chance there’s really an effect is about ${pct(pEffect(v))}.`,
  },
};

// helpers
function sample(out: number): number[] {
  return [3, 4, 5, 5, 6, 7, 8, 8, 9, 10, 11, 12, 13, 15, 17, 20, 24, 30, 40, out];
}
function quantile(xs: number[], q: number): number {
  const s = [...xs].sort((a, b) => a - b);
  const pos = (s.length - 1) * q;
  const lo = Math.floor(pos);
  const hi = Math.ceil(pos);
  return s[lo] + (s[hi] - s[lo]) * (pos - lo);
}
function fact(k: number): number {
  let r = 1;
  for (let i = 2; i <= k; i++) r *= i;
  return r;
}
function pB(v: Record<string, number>): number {
  const pa = 0.1;
  const pb = 0.1 + v.gap / 100;
  const sa = Math.sqrt((pa * (1 - pa)) / v.na);
  const sb = Math.sqrt((pb * (1 - pb)) / v.nb);
  return normalCdf((pb - pa) / Math.sqrt(sa * sa + sb * sb));
}
function sprinkler(v: Record<string, number>, rainKnown: boolean): number {
  const pw = (r: number, s: number) => (r && s ? 0.99 : r || s ? 0.9 : 0.01);
  if (rainKnown) {
    const on = v.ps * pw(1, 1);
    const off = (1 - v.ps) * pw(1, 0);
    return on / (on + off);
  }
  let on = 0;
  let tot = 0;
  for (const r of [0, 1]) for (const s of [0, 1]) {
    const p = (r ? v.pr : 1 - v.pr) * (s ? v.ps : 1 - v.ps) * pw(r, s);
    tot += p;
    if (s) on += p;
  }
  return on / tot;
}
function derange(n: number): number {
  let s = 0;
  let term = 1;
  for (let k = 0; k <= Math.min(n, 30); k++) {
    if (k > 0) term = -term / k;
    s += term;
  }
  return s;
}
function watching(v: Record<string, number>, t: number): number {
  let w = 1;
  for (let i = 0; i < t; i++) w = w * (1 - v.a) + (1 - w) * v.b;
  return w;
}
function h2(p: number): number {
  return -(p * Math.log2(p) + (1 - p) * Math.log2(1 - p));
}
function surveyed(v: Record<string, number>): number {
  return (v.h * v.ry) / (v.h * v.ry + (1 - v.h) * v.ru);
}
function zcrit(a: number): number {
  // inverse normal for the upper a/2 tail, by bisection
  let lo = 0;
  let hi = 6;
  for (let i = 0; i < 50; i++) {
    const mid = (lo + hi) / 2;
    if (2 * (1 - normalCdf(mid)) > a) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}
function power(d: number, a: number): number {
  return normalCdf(d - zcrit(a));
}
function postBiased(v: Record<string, number>): number {
  const b = 0.8 ** v.heads * v.prior;
  const f = 0.5 ** v.heads * (1 - v.prior);
  return b / (b + f);
}
function pEffect(v: Record<string, number>): number {
  // likelihood of the observed |z| under "effect = 2.8 SE" vs "no effect"
  const npdf = (x: number) => Math.exp(-0.5 * x * x);
  const l1 = (npdf(v.z - 2.8) + npdf(v.z + 2.8)) / 2;
  const l0 = npdf(v.z);
  return (l1 * v.prior) / (l1 * v.prior + l0 * (1 - v.prior));
}
