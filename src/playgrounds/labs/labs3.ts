import type { LabSpec } from './types.ts';
import { n0, n1, n2, pct } from './labs1.ts';

// Labs for causal inference (10A), forecasting (10B) and specialist topics (10C).

export const labs3: Record<string, LabSpec> = {
  'potential-outcomes': {
    title: '// naive difference = effect + selection bias',
    params: [
      { k: 'tau', label: 'true effect of the offer', min: -5, max: 10, step: 0.5, init: 2, role: 'param', show: n1 },
      { k: 'b', label: 'how much better the treated would have done anyway', min: -5, max: 10, step: 0.5, init: 4, role: 'op', show: n1 },
    ],
    numbers: (v) => [['naive = ', 'plain'], [n1(v.tau), 'param'], [' + ', 'op'], [n1(v.b), 'op'], [' = ', 'plain'], [n1(v.tau + v.b), 'gradient']],
    outputs: (v) => [
      { label: 'naive treated − untreated', value: v.tau + v.b, dp: 1, role: 'gradient' },
      { label: 'true effect', value: v.tau, dp: 1, role: 'param' },
    ],
    chart: { x: 'b', xLabel: 'selection bias', yLabel: 'estimate', series: [{ label: 'naive comparison', role: 'gradient', y: (b, v) => v.tau + b }, { label: 'true effect', role: 'param', dashed: true, y: (_b, v) => v.tau }] },
    insight: (v) => (Math.abs(v.b) < 0.25 ? 'With no selection bias (as in a randomised test), the naive comparison is the causal effect.' : `The treated group would have scored ${n1(v.b)} higher anyway, so the naive comparison credits the offer with ${n1(v.tau + v.b)} instead of ${n1(v.tau)}.`),
  },
  'ate-att-cate': {
    title: '// when people who benefit most opt in',
    params: [
      { k: 'ph', label: 'opt-in rate among high-benefit users', min: 0.05, max: 1, step: 0.05, init: 0.8, role: 'hyper', show: pct },
      { k: 'eh', label: 'effect for high-benefit users', min: 0, max: 20, step: 0.5, init: 10, role: 'gradient', show: n1 },
    ],
    numbers: (v) => [['ATE = 0.3×', 'plain'], [n1(v.eh), 'gradient'], [' + 0.7×2 = ', 'plain'], [n2(0.3 * v.eh + 1.4), 'param']],
    outputs: (v) => [
      { label: 'ATE (everyone)', value: 0.3 * v.eh + 0.7 * 2, dp: 2, role: 'param' },
      { label: 'ATT (those who opted in)', value: att(v.ph, v.eh), dp: 2, role: 'hyper' },
    ],
    chart: { x: 'ph', xLabel: 'opt-in rate, high-benefit', yLabel: 'effect', series: [{ label: 'ATT', role: 'hyper', y: (p, v) => att(p, v.eh) }, { label: 'ATE', role: 'param', dashed: true, y: (_p, v) => 0.3 * v.eh + 1.4 }], yMin: 0 },
    insight: () => '30% of users are high-benefit; the rest gain 2 and opt in 20% of the time. When high-benefit users opt in more, the effect on the treated (ATT) exceeds the effect if you rolled it out to everyone (ATE).',
  },
  dags: {
    title: '// a confounder biases the raw slope',
    params: [
      { k: 'tau', label: 'true effect of T on Y', min: -2, max: 2, step: 0.1, init: 0.5, role: 'param', show: n1 },
      { k: 'a', label: 'Z → T strength', min: -2, max: 2, step: 0.1, init: 1, role: 'op', show: n1 },
      { k: 'b', label: 'Z → Y strength', min: -2, max: 2, step: 0.1, init: 1, role: 'op', show: n1 },
    ],
    numbers: (v) => [['raw slope = ', 'plain'], [n1(v.tau), 'param'], [' + ', 'op'], [n1(v.a), 'op'], ['×', 'op'], [n1(v.b), 'op'], [' ÷ (', 'plain'], [n1(v.a), 'op'], ['² + 1) = ', 'plain'], [n2(v.tau + (v.a * v.b) / (v.a * v.a + 1)), 'gradient']],
    outputs: (v) => [
      { label: 'raw slope (ignoring Z)', value: v.tau + (v.a * v.b) / (v.a * v.a + 1), dp: 2, role: 'gradient' },
      { label: 'slope adjusting for Z', value: v.tau, dp: 2, role: 'param' },
    ],
    chart: { x: 'b', xLabel: 'Z → Y strength', yLabel: 'slope', series: [{ label: 'raw', role: 'gradient', y: (b, v) => v.tau + (v.a * b) / (v.a * v.a + 1) }, { label: 'adjusted for Z', role: 'param', dashed: true, y: (_b, v) => v.tau }] },
    insight: () => 'The backdoor path T ← Z → Y adds association that isn’t causation. Adjusting for Z blocks it, leaving the true effect. Set either arrow to 0 and the bias disappears.',
  },
  'propensity-matching': {
    title: '// matching removes measured bias only',
    params: [
      { k: 'tau', label: 'true effect', min: 0, max: 10, step: 0.5, init: 3, role: 'param', show: n1 },
      { k: 'bx', label: 'bias from measured confounders', min: 0, max: 10, step: 0.5, init: 5, role: 'hyper', show: n1 },
      { k: 'bu', label: 'bias from unmeasured confounders', min: -5, max: 5, step: 0.5, init: 1, role: 'op', show: n1 },
    ],
    numbers: (v) => [['matched = ', 'plain'], [n1(v.tau), 'param'], [' + ', 'op'], [n1(v.bu), 'op'], [' = ', 'plain'], [n1(v.tau + v.bu), 'gradient']],
    outputs: (v) => [
      { label: 'naive estimate', value: v.tau + v.bx + v.bu, dp: 1 },
      { label: 'matched estimate', value: v.tau + v.bu, dp: 1, role: 'gradient' },
      { label: 'truth', value: v.tau, dp: 1, role: 'param' },
    ],
    chart: { x: 'bu', xLabel: 'unmeasured bias', yLabel: 'estimate', series: [{ label: 'matched', role: 'gradient', y: (u, v) => v.tau + u }, { label: 'naive', role: 'plain', dashed: true, y: (u, v) => v.tau + v.bx + u }] },
    insight: () => 'Matching on the propensity score removes the bias from everything you measured. Whatever you didn’t measure is still there; run a sensitivity analysis.',
  },
  cem: {
    title: '// combining bucket comparisons',
    params: [
      { k: 'w', label: 'share of treated users who are new', min: 0, max: 1, step: 0.05, init: 0.25, role: 'hyper', show: pct },
      { k: 'd1', label: 'difference among new users', min: -5, max: 10, step: 0.5, init: 4, role: 'gradient', show: n1 },
      { k: 'd2', label: 'difference among long-standing users', min: -5, max: 10, step: 0.5, init: 2, role: 'gradient', show: n1 },
    ],
    numbers: (v) => [['ATT = ', 'plain'], [n2(v.w), 'hyper'], ['×', 'op'], [n1(v.d1), 'gradient'], [' + ', 'op'], [n2(1 - v.w), 'hyper'], ['×', 'op'], [n1(v.d2), 'gradient'], [' = ', 'plain'], [n2(v.w * v.d1 + (1 - v.w) * v.d2), 'param']],
    outputs: (v) => [{ label: 'effect on the treated', value: v.w * v.d1 + (1 - v.w) * v.d2, dp: 2, role: 'param' }],
    chart: { x: 'w', xLabel: 'share new', yLabel: 'ATT', series: [{ label: 'weighted effect', role: 'param', y: (w, v) => w * v.d1 + (1 - w) * v.d2 }] },
    insight: () => 'Within each bucket, treated and untreated users match on the coarsened variables, so each difference is like-for-like. The overall answer weights buckets by where the treated users are.',
  },
  ipw: {
    title: '// weight for a treated user',
    params: [{ k: 'e', label: 'their propensity e(x)', min: 0.01, max: 0.99, step: 0.01, init: 0.25, role: 'hyper', show: n2 }],
    numbers: (v) => [['weight = 1 ÷ ', 'plain'], [n2(v.e), 'hyper'], [' = ', 'plain'], [n1(1 / v.e), 'param']],
    outputs: (v) => [
      { label: 'weight', value: 1 / v.e, dp: 2, role: 'param' },
      { label: 'similar untreated people they stand for', value: 1 / v.e - 1, dp: 2 },
    ],
    chart: { x: 'e', xLabel: 'propensity', yLabel: 'weight', series: [{ label: '1 ÷ e', role: 'param', y: (e) => 1 / e }], yMin: 0, yMax: 25, ref: { y: 10, label: 'consider trimming' } },
    insight: (v) => (v.e < 0.1 ? 'A user who was very unlikely to be treated gets a huge weight: one person can swing the estimate. Trimming or stabilising weights trades a little bias for much less noise.' : 'Treated people who looked unlikely to be treated get bigger weights, rebuilding a population where treatment is unrelated to the measured confounders.'),
  },
  'synthetic-control': {
    title: '// blending two donor markets',
    params: [
      { k: 'w', label: 'weight on donor A', min: 0, max: 1, step: 0.05, init: 0.5, role: 'hyper', show: n2 },
      { k: 'post', label: 'treated market after launch', min: 120, max: 220, step: 1, init: 170, role: 'gradient', show: n0 },
    ],
    numbers: (v) => [['synthetic = ', 'plain'], [n2(v.w), 'hyper'], ['×100 + ', 'plain'], [n2(1 - v.w), 'hyper'], ['×200 = ', 'plain'], [n0(100 * v.w + 200 * (1 - v.w)), 'param']],
    outputs: (v) => {
      const pre = 100 * v.w + 200 * (1 - v.w);
      const post = 105 * v.w + 210 * (1 - v.w);
      return [
        { label: 'pre-launch fit error (treated was 150)', value: Math.abs(pre - 150), dp: 0, role: 'op' },
        { label: 'synthetic after launch', value: post, dp: 1, role: 'param' },
        { label: 'estimated effect', value: v.post - post, dp: 1, role: 'gradient' },
      ];
    },
    chart: { x: 'w', xLabel: 'weight on A', yLabel: 'pre-launch error', series: [{ label: '|blend − treated| before launch', role: 'op', y: (w) => Math.abs(100 * w + 200 * (1 - w) - 150) }], yMin: 0 },
    insight: (v) => (Math.abs(100 * v.w + 200 * (1 - v.w) - 150) < 3 ? 'The blend matches the treated market before launch, so its post-launch path is a credible "what would have happened". The gap afterwards is the effect.' : 'Choose the weight that makes the blend match the treated market before launch (error near 0). Only then is the gap afterwards believable.'),
  },
  rdd: {
    title: '// choosing the bandwidth',
    params: [
      { k: 'h', label: 'bandwidth h (points either side)', min: 1, max: 30, step: 1, init: 8, role: 'hyper', show: n0 },
      { k: 'c', label: 'how curved the outcome is', min: 0, max: 0.5, step: 0.01, init: 0.1, role: 'op', show: n2 },
    ],
    numbers: (v) => [['error² ≈ bias² ', 'plain'], [n2((v.c * v.h) ** 2), 'op'], [' + variance ', 'plain'], [n2(16 / v.h), 'gradient'], [' = ', 'plain'], [n2((v.c * v.h) ** 2 + 16 / v.h), 'param']],
    outputs: (v) => [
      { label: 'bias from curvature', value: v.c * v.h, dp: 2, role: 'op' },
      { label: 'standard error', value: 4 / Math.sqrt(v.h), dp: 2, role: 'gradient' },
      { label: 'total error (root mean square)', value: Math.sqrt((v.c * v.h) ** 2 + 16 / v.h), dp: 2, role: 'param' },
    ],
    chart: { x: 'h', xLabel: 'bandwidth', yLabel: 'error', series: [{ label: 'total', role: 'param', y: (h, v) => Math.sqrt((v.c * h) ** 2 + 16 / h) }, { label: 'noise only', role: 'gradient', dashed: true, y: (h) => 4 / Math.sqrt(h) }], yMin: 0 },
    insight: () => 'A narrow window compares nearly identical people but has little data. A wide one has more data but straight lines miss the curve. The best bandwidth balances the two (an illustrative model).',
  },
  'instrumental-variables': {
    title: '// weak instruments blow up',
    params: [
      { k: 'rf', label: 'instrument’s effect on outcome (min)', min: 0, max: 15, step: 0.5, init: 6, role: 'gradient', show: n1 },
      { k: 'f', label: 'instrument’s effect on treatment', min: 0.02, max: 1, step: 0.01, init: 0.2, role: 'hyper', show: pct },
    ],
    numbers: (v) => [['effect = ', 'plain'], [n1(v.rf), 'gradient'], [' ÷ ', 'op'], [n2(v.f), 'hyper'], [' = ', 'plain'], [n1(v.rf / v.f), 'param']],
    outputs: (v) => [
      { label: 'effect for compliers', value: v.rf / v.f, dp: 1, role: 'param' },
      { label: '± margin (reduced form ± 2 min)', value: 2 / v.f, dp: 1, role: 'op' },
    ],
    chart: { x: 'f', xLabel: 'first-stage strength', yLabel: '± margin', series: [{ label: '2 ÷ first stage', role: 'op', y: (f) => 2 / f }], yMin: 0, yMax: 60 },
    insight: () => 'Dividing by a small first stage magnifies every bit of noise in the numerator. A weak instrument gives estimates too uncertain to use, even with lots of data.',
  },
  'double-ml': {
    title: '// raw regression vs residual-on-residual',
    params: [
      { k: 'tau', label: 'true effect θ', min: -1, max: 2, step: 0.1, init: 0.5, role: 'param', show: n1 },
      { k: 'a', label: 'how strongly confounders drive treatment', min: 0, max: 3, step: 0.1, init: 1.5, role: 'op', show: n1 },
    ],
    numbers: (v) => [['raw = ', 'plain'], [n1(v.tau), 'param'], [' + ', 'op'], [n1(v.a), 'op'], [' ÷ (', 'plain'], [n1(v.a), 'op'], ['² + 1) = ', 'plain'], [n2(v.tau + v.a / (v.a * v.a + 1)), 'gradient']],
    outputs: (v) => [
      { label: 'raw slope', value: v.tau + v.a / (v.a * v.a + 1), dp: 2, role: 'gradient' },
      { label: 'double ML estimate', value: v.tau, dp: 2, role: 'param' },
    ],
    chart: { x: 'a', xLabel: 'confounding strength', yLabel: 'estimate', series: [{ label: 'raw', role: 'gradient', y: (a, v) => v.tau + a / (a * a + 1) }, { label: 'double ML', role: 'param', dashed: true, y: (_a, v) => v.tau }] },
    insight: () => 'Double ML uses flexible models to strip out what the confounders explain from both treatment and outcome, then regresses the leftovers. With good nuisance models, the confounding bias disappears.',
  },
  'heterogeneous-effects': {
    title: '// how many users should get the offer?',
    params: [
      { k: 'q', label: 'share targeted (highest predicted uplift first)', min: 0.05, max: 1, step: 0.05, init: 0.4, role: 'hyper', show: pct },
      { k: 'emax', label: 'uplift for the most responsive users', min: 0.02, max: 0.3, step: 0.01, init: 0.12, role: 'gradient', show: pct },
      { k: 'cost', label: 'cost per offer ÷ value per retained user', min: 0, max: 0.2, step: 0.005, init: 0.04, role: 'op', show: (x) => x.toFixed(3) },
    ],
    numbers: (v) => [['net = ', 'plain'], [n2(v.emax), 'gradient'], ['×(', 'plain'], [n2(v.q), 'hyper'], [' − ', 'op'], [n2(v.q), 'hyper'], ['²/2) − ', 'plain'], [n2(v.cost), 'op'], ['×', 'op'], [n2(v.q), 'hyper'], [' = ', 'plain'], [(net(v.q, v.emax, v.cost)).toFixed(4), 'param']],
    outputs: (v) => [
      { label: 'net value per user in the base', value: net(v.q, v.emax, v.cost) * 1000, dp: 1, suffix: ' per 1,000', role: 'param' },
      { label: 'best share to target', value: Math.max(0, 1 - v.cost / v.emax) * 100, dp: 0, suffix: '%', role: 'hyper' },
    ],
    chart: { x: 'q', xLabel: 'share targeted', yLabel: 'net value', series: [{ label: 'net value', role: 'param', y: (q, v) => net(q, v.emax, v.cost) }], ref: { y: 0, label: 'break even' } },
    insight: () => 'Uplift falls as you go down the ranking. Stop targeting where the next user’s uplift no longer covers the cost of the offer.',
  },
  uplift: {
    title: '// who you reach when you contact everyone',
    params: [
      { k: 'pers', label: 'share persuadable', min: 0, max: 0.4, step: 0.01, init: 0.1, role: 'gradient', show: pct },
      { k: 'dogs', label: 'share sleeping dogs', min: 0, max: 0.4, step: 0.01, init: 0.04, role: 'op', show: pct },
    ],
    numbers: (v) => [['net uplift = ', 'plain'], [pct(v.pers), 'gradient'], [' − ', 'op'], [pct(v.dogs), 'op'], [' = ', 'plain'], [pct(v.pers - v.dogs), 'param']],
    outputs: (v) => [
      { label: 'net change from contacting everyone', value: (v.pers - v.dogs) * 100, dp: 0, suffix: ' pts', role: 'param' },
      { label: 'from contacting only persuadables', value: v.pers * 100, dp: 0, suffix: ' pts', role: 'gradient' },
    ],
    chart: { x: 'dogs', xLabel: 'sleeping dogs', yLabel: 'net uplift', series: [{ label: 'contact everyone', role: 'param', y: (d, v) => v.pers - d }, { label: 'persuadables only', role: 'gradient', dashed: true, y: (_d, v) => v.pers }], ref: { y: 0, label: 'no effect' } },
    insight: () => 'Sure things and lost causes don’t change, so contacting them only costs money. Sleeping dogs actively get worse. An uplift model targets the persuadables and leaves the rest alone.',
  },
  'sensitivity-analysis': {
    title: '// how strong would a hidden confounder need to be?',
    params: [{ k: 'rr', label: 'observed risk ratio', min: 1, max: 6, step: 0.05, init: 2, role: 'hyper', show: n2 }],
    numbers: (v) => [['E = ', 'plain'], [n2(v.rr), 'hyper'], [' + √(', 'plain'], [n2(v.rr), 'hyper'], ['×', 'op'], [n2(v.rr - 1), 'hyper'], [') = ', 'plain'], [n2(v.rr + Math.sqrt(v.rr * (v.rr - 1))), 'param']],
    outputs: (v) => [{ label: 'E-value', value: v.rr + Math.sqrt(v.rr * (v.rr - 1)), dp: 2, role: 'param' }],
    chart: { x: 'rr', xLabel: 'risk ratio', yLabel: 'E-value', series: [{ label: 'E-value', role: 'param', y: (r) => r + Math.sqrt(r * (r - 1)) }], yMin: 1 },
    insight: (v) => `A hidden confounder would need a risk ratio of at least ${n2(v.rr + Math.sqrt(v.rr * (v.rr - 1)))} with both treatment and outcome to explain this away. Compare that with your strongest measured confounder.`,
  },
  stationarity: {
    title: '// a random walk wanders more and more',
    params: [
      { k: 't', label: 'steps t', min: 1, max: 365, step: 1, init: 30, role: 'hyper', show: n0 },
      { k: 's', label: 'daily step size σ', min: 0.5, max: 10, step: 0.5, init: 2, role: 'gradient', show: n1 },
    ],
    numbers: (v) => [['SD after t = ', 'plain'], [n1(v.s), 'gradient'], [' × √', 'plain'], [n0(v.t), 'hyper'], [' = ', 'plain'], [n1(v.s * Math.sqrt(v.t)), 'param']],
    outputs: (v) => [
      { label: 'spread of the level', value: v.s * Math.sqrt(v.t), dp: 1, role: 'param' },
      { label: 'spread of the daily change', value: v.s, dp: 1, role: 'gradient' },
    ],
    chart: { x: 't', xLabel: 'steps', yLabel: 'spread', series: [{ label: 'level (non-stationary)', role: 'param', y: (t, v) => v.s * Math.sqrt(t) }, { label: 'differences (stationary)', role: 'gradient', dashed: true, y: (_t, v) => v.s }], yMin: 0 },
    insight: () => 'The level’s spread keeps growing, so averages from one period don’t describe the next. The differences have a fixed spread: that’s why we model changes.',
  },
  'ts-baselines': {
    title: '// naive forecast error grows with horizon',
    params: [
      { k: 'h', label: 'days ahead h', min: 1, max: 60, step: 1, init: 7, role: 'hyper', show: n0 },
      { k: 's', label: 'daily wobble σ', min: 1, max: 20, step: 1, init: 5, role: 'gradient', show: n0 },
    ],
    numbers: (v) => [['error SD = ', 'plain'], [n0(v.s), 'gradient'], [' × √', 'plain'], [n0(v.h), 'hyper'], [' = ', 'plain'], [n1(v.s * Math.sqrt(v.h)), 'param']],
    outputs: (v) => [{ label: 'typical miss of "same as today"', value: v.s * Math.sqrt(v.h), dp: 1, role: 'param' }],
    chart: { x: 'h', xLabel: 'horizon', yLabel: 'error SD', series: [{ label: 'naive forecast error', role: 'param', y: (h, v) => v.s * Math.sqrt(h) }], yMin: 0 },
    insight: () => 'For a random walk, "same as today" is the best forecast possible, and its error grows with the square root of the horizon. Any model must beat this.',
  },
  arima: {
    title: '// AR(1) forecasts glide back to the mean',
    params: [
      { k: 'phi', label: 'memory φ', min: -0.95, max: 0.99, step: 0.01, init: 0.7, role: 'hyper', show: n2 },
      { k: 'y', label: 'today’s value (mean is 100)', min: 50, max: 150, step: 1, init: 130, role: 'gradient', show: n0 },
      { k: 'h', label: 'steps ahead', min: 0, max: 20, step: 1, init: 3, role: 'op', show: n0 },
    ],
    numbers: (v) => [['ŷ = 100 + ', 'plain'], [n2(v.phi), 'hyper'], ['^', 'op'], [n0(v.h), 'op'], [' × (', 'plain'], [n0(v.y), 'gradient'], [' − 100) = ', 'plain'], [n1(100 + v.phi ** v.h * (v.y - 100)), 'param']],
    outputs: (v) => [{ label: `forecast ${n0(v.h)} steps ahead`, value: 100 + v.phi ** v.h * (v.y - 100), dp: 1, role: 'param' }],
    chart: { x: 'h', xLabel: 'steps ahead', yLabel: 'forecast', series: [{ label: 'forecast', role: 'param', y: (h, v) => 100 + v.phi ** Math.round(h) * (v.y - 100) }], yMin: 50, yMax: 150, ref: { y: 100, label: 'mean' } },
    insight: (v) => (v.phi < 0 ? 'Negative φ makes forecasts zig-zag around the mean while shrinking.' : `Each step keeps ${pct(v.phi)} of today’s distance from the mean. High φ means long memory; low φ snaps back fast.`),
  },
  'ml-forecasting': {
    title: '// feeding predictions back in (recursive forecasting)',
    params: [
      { k: 'phi', label: 'weight on yesterday’s value', min: 0, max: 1, step: 0.05, init: 0.8, role: 'hyper', show: n2 },
      { k: 'h', label: 'days ahead', min: 1, max: 30, step: 1, init: 7, role: 'gradient', show: n0 },
    ],
    numbers: (v) => [['error SD = σ × √(Σ ', 'plain'], [n2(v.phi), 'hyper'], ['^(2i), i < ', 'plain'], [n0(v.h), 'gradient'], [') = ', 'plain'], [n2(recErr(v.phi, v.h)), 'param'], ['σ', 'plain']],
    outputs: (v) => [{ label: 'forecast error (× one-step error)', value: recErr(v.phi, v.h), dp: 2, role: 'param' }],
    chart: { x: 'h', xLabel: 'days ahead', yLabel: 'error', series: [{ label: 'recursive error', role: 'param', y: (h, v) => recErr(v.phi, Math.round(h)) }], yMin: 0 },
    insight: () => 'Each predicted value becomes an input for the next, so errors accumulate. Direct models (one per horizon) avoid feeding errors back, at the cost of training more models.',
  },
  'global-local': {
    title: '// one model per series or one for all?',
    params: [
      { k: 'n', label: 'weeks of history for this title', min: 2, max: 200, step: 1, init: 12, role: 'hyper', show: n0 },
      { k: 'b', label: 'how different this title is from the rest', min: 0, max: 1, step: 0.05, init: 0.3, role: 'op', show: n2 },
    ],
    numbers: (v) => [['local error ', 'plain'], [n2(1 / v.n), 'gradient'], ['  vs global ', 'plain'], [n2(v.b * v.b + 0.005), 'param']],
    outputs: (v) => [
      { label: 'local model error (noise ÷ n)', value: 1 / v.n, dp: 3, role: 'gradient' },
      { label: 'global model error (difference² + small noise)', value: v.b * v.b + 0.005, dp: 3, role: 'param' },
    ],
    chart: { x: 'n', xLabel: 'weeks of history', yLabel: 'error', series: [{ label: 'local', role: 'gradient', y: (n) => 1 / n }, { label: 'global', role: 'param', dashed: true, y: (_n, v) => v.b * v.b + 0.005 }], yMin: 0, yMax: 0.5 },
    insight: () => 'Short histories are noisy, so borrowing patterns from other series wins. Long, unusual series can afford their own model. Global models with series features get the best of both.',
  },
  'hierarchical-forecasting': {
    title: '// adding up correlated title errors',
    params: [
      { k: 'k', label: 'titles summed', min: 1, max: 50, step: 1, init: 10, role: 'hyper', show: n0 },
      { k: 'rho', label: 'correlation of their errors', min: -0.05, max: 1, step: 0.05, init: 0.2, role: 'op', show: n2 },
    ],
    numbers: (v) => [['SD(total) = √(', 'plain'], [n0(v.k), 'hyper'], [' + ', 'op'], [n0(v.k), 'hyper'], ['×', 'op'], [n0(v.k - 1), 'hyper'], ['×', 'op'], [n2(v.rho), 'op'], [') = ', 'plain'], [n2(sdSum(v.k, v.rho)), 'param']],
    outputs: (v) => [
      { label: 'bottom-up total error SD (each title = 1)', value: sdSum(v.k, v.rho), dp: 2, role: 'param' },
      { label: 'if errors were independent', value: Math.sqrt(v.k), dp: 2 },
    ],
    chart: { x: 'rho', xLabel: 'error correlation', yLabel: 'SD of total', series: [{ label: 'bottom-up error', role: 'param', y: (r, v) => sdSum(v.k, r) }], yMin: 0 },
    insight: () => 'Independent errors partly cancel when added; correlated ones (a missed holiday effect hits every title) pile up. Reconciliation uses the top-level forecast to catch these shared errors.',
  },
  'probabilistic-forecasts': {
    title: '// prediction interval width',
    params: [
      { k: 'cov', label: 'coverage', min: 0.5, max: 0.99, step: 0.01, init: 0.8, role: 'hyper', show: pct },
      { k: 'h', label: 'weeks ahead', min: 1, max: 26, step: 1, init: 4, role: 'gradient', show: n0 },
    ],
    numbers: (v) => [['± ', 'plain'], [n2(zq(v.cov)), 'hyper'], [' × σ × √', 'plain'], [n0(v.h), 'gradient'], [' = ± ', 'plain'], [n1(zq(v.cov) * Math.sqrt(v.h)), 'param'], ['σ', 'plain']],
    outputs: (v) => [{ label: 'half-width (× weekly σ)', value: zq(v.cov) * Math.sqrt(v.h), dp: 2, role: 'param' }],
    chart: { x: 'h', xLabel: 'weeks ahead', yLabel: 'half-width', series: [{ label: 'interval half-width', role: 'param', y: (h, v) => zq(v.cov) * Math.sqrt(h) }], yMin: 0 },
    insight: () => 'Ranges widen with the horizon and with the coverage you want. An 80% range is often more useful for planning than a very wide 99% one.',
  },
  'forecast-evaluation': {
    title: '// MASE: compared with the naive forecast',
    params: [
      { k: 'm', label: 'your model’s MAE', min: 1, max: 40, step: 0.5, init: 10, role: 'hyper', show: n1 },
      { k: 'nv', label: 'naive forecast’s MAE', min: 5, max: 40, step: 0.5, init: 20, role: 'gradient', show: n1 },
    ],
    numbers: (v) => [['MASE = ', 'plain'], [n1(v.m), 'hyper'], [' ÷ ', 'op'], [n1(v.nv), 'gradient'], [' = ', 'plain'], [n2(v.m / v.nv), 'param']],
    outputs: (v) => [{ label: 'MASE', value: v.m / v.nv, dp: 2, role: 'param' }],
    chart: { x: 'm', xLabel: 'model MAE', yLabel: 'MASE', series: [{ label: 'MASE', role: 'param', y: (m, v) => m / v.nv }], yMin: 0, ref: { y: 1, label: 'as good as naive' } },
    insight: (v) => (v.m < v.nv ? `Your model removes ${pct(1 - v.m / v.nv)} of the naive forecast’s error.` : 'Your model is no better than "same as last period". Back to the drawing board, or ship the baseline.'),
  },
  backtesting: {
    title: '// how many honest tests do you get?',
    params: [
      { k: 'N', label: 'weeks of history', min: 52, max: 260, step: 1, init: 104, role: 'hyper', show: n0 },
      { k: 'init', label: 'first training window', min: 26, max: 104, step: 1, init: 52, role: 'gradient', show: n0 },
      { k: 'step', label: 'move forward by', min: 1, max: 13, step: 1, init: 4, role: 'op', show: n0 },
    ],
    numbers: (v) => [['folds = (', 'plain'], [n0(v.N), 'hyper'], [' − ', 'op'], [n0(v.init), 'gradient'], [') ÷ ', 'op'], [n0(v.step), 'op'], [' = ', 'plain'], [n0(Math.max(0, Math.floor((v.N - v.init) / v.step))), 'param']],
    outputs: (v) => [{ label: 'backtest folds', value: Math.max(0, Math.floor((v.N - v.init) / v.step)), dp: 0, role: 'param' }],
    chart: { x: 'step', xLabel: 'step size', yLabel: 'folds', series: [{ label: 'folds', role: 'param', y: (s, v) => Math.max(0, Math.floor((v.N - v.init) / Math.round(s))) }], yMin: 0 },
    insight: () => 'More folds give a steadier estimate of forecast error. Every fold trains only on the past and tests on what came next, just like live use.',
  },
  changepoints: {
    title: '// can you detect a shift in the average?',
    params: [
      { k: 'd', label: 'size of the shift', min: 0, max: 20, step: 0.5, init: 5, role: 'hyper', show: n1 },
      { k: 's', label: 'day-to-day noise σ', min: 1, max: 30, step: 1, init: 10, role: 'op', show: n0 },
      { k: 'n', label: 'days on each side', min: 2, max: 60, step: 1, init: 14, role: 'gradient', show: n0 },
    ],
    numbers: (v) => [['z = ', 'plain'], [n1(v.d), 'hyper'], [' ÷ (', 'plain'], [n0(v.s), 'op'], [' × √(2/', 'plain'], [n0(v.n), 'gradient'], [')) = ', 'plain'], [n2(v.d / (v.s * Math.sqrt(2 / v.n))), 'param']],
    outputs: (v) => [{ label: 'signal-to-noise z', value: v.d / (v.s * Math.sqrt(2 / v.n)), dp: 2, role: 'param' }],
    chart: { x: 'n', xLabel: 'days each side', yLabel: 'z', series: [{ label: 'z', role: 'param', y: (n, v) => v.d / (v.s * Math.sqrt(2 / n)) }], yMin: 0, ref: { y: 3, label: 'clear shift' } },
    insight: () => 'Small shifts in noisy data need many days on each side before they stand out. That’s why changepoint methods confirm shifts with a delay.',
  },
  nowcasting: {
    title: '// estimating the weekend total on Saturday morning',
    params: [
      { k: 'p', label: 'views so far (thousands)', min: 5, max: 100, step: 1, init: 42, role: 'hyper', show: n0 },
      { k: 'c', label: 'usual share in by now', min: 0.1, max: 0.9, step: 0.01, init: 0.35, role: 'gradient', show: pct },
    ],
    numbers: (v) => [['nowcast = ', 'plain'], [n0(v.p), 'hyper'], [' ÷ ', 'op'], [n2(v.c), 'gradient'], [' = ', 'plain'], [n0(v.p / v.c), 'param']],
    outputs: (v) => [
      { label: 'nowcast (thousands)', value: v.p / v.c, dp: 0, role: 'param' },
      { label: 'if the usual share is 5 pts lower', value: v.p / Math.max(0.05, v.c - 0.05), dp: 0, role: 'op' },
    ],
    chart: { x: 'c', xLabel: 'usual share by now', yLabel: 'nowcast', series: [{ label: 'nowcast', role: 'param', y: (c, v) => v.p / c }], yMin: 0 },
    insight: () => 'Early in the period the share is small, so a small error in it swings the nowcast a lot. Nowcasts sharpen as more of the data arrives.',
  },
  'deep-forecasting': {
    title: '// pinball loss for a quantile forecast',
    params: [
      { k: 'q', label: 'quantile q', min: 0.05, max: 0.95, step: 0.05, init: 0.9, role: 'hyper', show: n2 },
      { k: 'f', label: 'your forecast (actual = 100)', min: 50, max: 150, step: 1, init: 110, role: 'gradient', show: n0 },
    ],
    numbers: (v) => [['loss = ', 'plain'], [v.f >= 100 ? n2(1 - v.q) : n2(v.q), 'hyper'], [' × |100 − ', 'plain'], [n0(v.f), 'gradient'], ['| = ', 'plain'], [n1(pin(v.q, v.f)), 'param']],
    outputs: (v) => [{ label: 'pinball loss', value: pin(v.q, v.f), dp: 2, role: 'param' }],
    chart: { x: 'f', xLabel: 'forecast', yLabel: 'loss', series: [{ label: 'pinball loss', role: 'param', y: (f, v) => pin(v.q, f) }], yMin: 0 },
    insight: (v) => `For the ${n0(v.q * 100)}th percentile, forecasting too low costs ${n2(v.q / (1 - v.q))}× as much as too high, so the loss pushes the forecast up to where ${pct(v.q)} of outcomes fall below it.`,
  },
  mcmc: {
    title: '// proposal size vs acceptance rate',
    params: [{ k: 's', label: 'proposal step size (× posterior SD)', min: 0.1, max: 10, step: 0.1, init: 2.4, role: 'hyper', show: n1 }],
    numbers: (v) => [['accept ≈ (2/π) arctan(2 / ', 'plain'], [n1(v.s), 'hyper'], [') = ', 'plain'], [pct((2 / Math.PI) * Math.atan(2 / v.s)), 'param']],
    outputs: (v) => [{ label: 'share of proposals accepted', value: (2 / Math.PI) * Math.atan(2 / v.s) * 100, dp: 1, suffix: '%', role: 'param' }],
    chart: { x: 's', xLabel: 'step size', yLabel: 'acceptance', series: [{ label: 'acceptance rate', role: 'param', y: (s) => (2 / Math.PI) * Math.atan(2 / s) }], yMin: 0, yMax: 1 },
    insight: (v) => (v.s < 0.8 ? 'Tiny steps are almost always accepted but crawl, so the chain explores slowly.' : v.s > 5 ? 'Huge steps are usually rejected, so the chain sits still.' : 'Moderate steps balance moving far with being accepted. For a 1D normal posterior, about 2.4 SDs works well.'),
  },
  'collaborative-filtering': {
    title: '// predicted interest = taste · title',
    params: [
      { k: 'u1', label: 'your taste for action', min: -2, max: 2, step: 0.1, init: 1, role: 'hyper', show: n1 },
      { k: 'u2', label: 'your taste for drama', min: -2, max: 2, step: 0.1, init: 2, role: 'hyper', show: n1 },
      { k: 'v1', label: 'title’s action content', min: -2, max: 2, step: 0.1, init: 0.5, role: 'gradient', show: n1 },
    ],
    numbers: (v) => [['score = ', 'plain'], [n1(v.u1), 'hyper'], ['×', 'op'], [n1(v.v1), 'gradient'], [' + ', 'op'], [n1(v.u2), 'hyper'], ['×2.0 = ', 'plain'], [n1(v.u1 * v.v1 + v.u2 * 2), 'param']],
    outputs: (v) => [{ label: 'predicted interest', value: v.u1 * v.v1 + v.u2 * 2, dp: 2, role: 'param' }],
    chart: { x: 'v1', xLabel: 'title’s action content', yLabel: 'score', series: [{ label: 'u · v', role: 'param', y: (x, v) => v.u1 * x + v.u2 * 2 }] },
    insight: () => 'Both vectors are learned from viewing data alone. Titles whose factors line up with your taste vector score highest and get recommended.',
  },
  'content-based': {
    title: '// similarity from shared tags',
    params: [
      { k: 'k', label: 'tags shared with what you watched', min: 0, max: 5, step: 1, init: 3, role: 'hyper', show: n0 },
      { k: 'n', label: 'tags on the new title', min: 1, max: 10, step: 1, init: 5, role: 'gradient', show: n0 },
    ],
    numbers: (v) => [['cos = ', 'plain'], [n0(Math.min(v.k, v.n)), 'hyper'], [' ÷ √(5 × ', 'plain'], [n0(v.n), 'gradient'], [') = ', 'plain'], [n2(Math.min(v.k, v.n) / Math.sqrt(5 * v.n)), 'param']],
    outputs: (v) => [{ label: 'cosine similarity', value: Math.min(v.k, v.n) / Math.sqrt(5 * v.n), dp: 3, role: 'param' }],
    chart: { x: 'k', xLabel: 'shared tags', yLabel: 'similarity', series: [{ label: 'cosine', role: 'param', y: (k, v) => Math.min(k, v.n) / Math.sqrt(5 * v.n) }], yMin: 0, yMax: 1 },
    insight: () => 'Your profile has 5 tags. A new title is scored the moment it’s tagged, with no viewing data needed: that’s how content-based methods handle new releases.',
  },
  bandits: {
    title: '// UCB exploration bonus',
    params: [
      { k: 't', label: 'total plays so far', min: 10, max: 10000, step: 10, init: 1000, role: 'hyper', show: n0 },
      { k: 'n', label: 'plays of this option', min: 1, max: 1000, step: 1, init: 20, role: 'gradient', show: n0 },
    ],
    numbers: (v) => [['bonus = √(2 ln ', 'plain'], [n0(v.t), 'hyper'], [' ÷ ', 'op'], [n0(v.n), 'gradient'], [') = ', 'plain'], [n2(Math.sqrt((2 * Math.log(v.t)) / v.n)), 'param']],
    outputs: (v) => [{ label: 'optimism added to this option’s estimate', value: Math.sqrt((2 * Math.log(v.t)) / v.n), dp: 3, role: 'param' }],
    chart: { x: 'n', xLabel: 'plays of this option', yLabel: 'bonus', series: [{ label: 'exploration bonus', role: 'param', y: (n, v) => Math.sqrt((2 * Math.log(v.t)) / n) }], yMin: 0, yMax: 1.5 },
    insight: () => 'Rarely tried options get a big bonus, so they get explored; the bonus fades as evidence builds. A clearly worse option stops being chosen once its bonus can’t close the gap.',
  },
  'nlp-basics': {
    title: '// TF-IDF of a word',
    params: [
      { k: 'tf', label: 'times in this review', min: 1, max: 10, step: 1, init: 3, role: 'hyper', show: n0 },
      { k: 'df', label: 'reviews containing it (of 1,000)', min: 1, max: 1000, step: 1, init: 10, role: 'gradient', show: n0 },
    ],
    numbers: (v) => [[n0(v.tf), 'hyper'], [' × log₁₀(1,000 ÷ ', 'plain'], [n0(v.df), 'gradient'], [') = ', 'plain'], [n2(v.tf * Math.log10(1000 / v.df)), 'param']],
    outputs: (v) => [{ label: 'TF-IDF weight', value: v.tf * Math.log10(1000 / v.df), dp: 2, role: 'param' }],
    chart: { x: 'df', xLabel: 'reviews containing the word', yLabel: 'weight', series: [{ label: 'TF-IDF', role: 'param', y: (d, v) => v.tf * Math.log10(1000 / d) }], yMin: 0 },
    insight: () => 'Rare words that appear repeatedly in a review get high weights; words found everywhere score zero, however often they appear.',
  },
  'survival-analysis': {
    title: '// share still subscribed under a constant hazard',
    params: [
      { k: 'h', label: 'monthly cancellation hazard', min: 0.01, max: 0.5, step: 0.01, init: 0.1, role: 'hyper', show: pct },
      { k: 't', label: 'months', min: 0, max: 36, step: 1, init: 12, role: 'gradient', show: n0 },
    ],
    numbers: (v) => [['S(t) = e^(−', 'plain'], [n2(v.h), 'hyper'], [' × ', 'op'], [n0(v.t), 'gradient'], [') = ', 'plain'], [pct(Math.exp(-v.h * v.t), 1), 'param']],
    outputs: (v) => [
      { label: 'still subscribed', value: Math.exp(-v.h * v.t) * 100, dp: 1, suffix: '%', role: 'param' },
      { label: 'median lifetime ln 2 ÷ h', value: Math.log(2) / v.h, dp: 1, suffix: ' months' },
    ],
    chart: { x: 't', xLabel: 'months', yLabel: 'survival', series: [{ label: 'S(t)', role: 'param', y: (t, v) => Math.exp(-v.h * t) }], yMin: 0, yMax: 1 },
    insight: () => 'A constant hazard gives a smooth exponential decline. Real churn usually has a high early hazard and spikes at renewal dates, which Kaplan–Meier curves reveal.',
  },
};

function att(ph: number, eh: number): number {
  const high = 0.3 * ph;
  const low = 0.7 * 0.2;
  return (high * eh + low * 2) / (high + low);
}
function net(q: number, emax: number, cost: number): number {
  return emax * (q - (q * q) / 2) - cost * q;
}
function recErr(phi: number, h: number): number {
  let s = 0;
  for (let i = 0; i < h; i++) s += phi ** (2 * i);
  return Math.sqrt(s);
}
function sdSum(k: number, rho: number): number {
  return Math.sqrt(Math.max(0, k + k * (k - 1) * rho));
}
function zq(cov: number): number {
  // two-sided normal quantile by bisection
  let lo = 0;
  let hi = 5;
  const cdf = (x: number) => 0.5 * (1 + erf(x / Math.SQRT2));
  for (let i = 0; i < 50; i++) {
    const m = (lo + hi) / 2;
    if (2 * cdf(m) - 1 < cov) lo = m;
    else hi = m;
  }
  return (lo + hi) / 2;
}
function erf(x: number): number {
  const t = 1 / (1 + 0.3275911 * Math.abs(x));
  const y = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
  return x >= 0 ? y : -y;
}
function pin(q: number, f: number): number {
  const y = 100;
  return y >= f ? q * (y - f) : (1 - q) * (f - y);
}
