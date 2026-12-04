import type { LabSpec } from './types.ts';
import { n0, n1, n2, pct } from './labs1.ts';

// Labs for linear algebra, calculus, ML foundations, models, evaluation, unsupervised and deep learning.

const relu = (z: number) => Math.max(0, z);
const sig = (z: number) => 1 / (1 + Math.exp(-z));
const deg = (r: number) => (r * 180) / Math.PI;
const rad = (d: number) => (d * Math.PI) / 180;

export const labs2: Record<string, LabSpec> = {
  'matrices-data': {
    title: '// one row of X times the weights',
    params: [
      { k: 'x1', label: 'tenure (months)', min: 0, max: 36, step: 1, init: 12, role: 'hyper', show: n0 },
      { k: 'x2', label: 'hours last week', min: 0, max: 30, step: 1, init: 5, role: 'hyper', show: n0 },
      { k: 'w1', label: 'weight on tenure', min: -1, max: 1, step: 0.05, init: 0.2, role: 'gradient', show: n2 },
      { k: 'w2', label: 'weight on hours', min: -1, max: 1, step: 0.05, init: 0.5, role: 'gradient', show: n2 },
    ],
    numbers: (v) => [['ŷ = ', 'plain'], [n0(v.x1), 'hyper'], ['×', 'op'], [n2(v.w1), 'gradient'], [' + ', 'op'], [n0(v.x2), 'hyper'], ['×', 'op'], [n2(v.w2), 'gradient'], [' = ', 'plain'], [n1(v.x1 * v.w1 + v.x2 * v.w2), 'param']],
    outputs: (v) => [{ label: 'prediction ŷ for this row', value: v.x1 * v.w1 + v.x2 * v.w2, dp: 2, role: 'param' }],
    chart: { x: 'x1', xLabel: 'tenure', yLabel: 'ŷ', series: [{ label: 'ŷ as tenure changes', role: 'param', y: (x, v) => x * v.w1 + v.x2 * v.w2 }] },
    insight: () => 'Each row is multiplied by the same weights. Doing it for every row at once is the matrix product Xw.',
  },
  'matrix-multiplication': {
    title: '// one entry = row · column',
    params: [
      { k: 'a', label: 'row: a₁', min: -3, max: 3, step: 0.5, init: 2, role: 'hyper', show: n1 },
      { k: 'b', label: 'row: a₂', min: -3, max: 3, step: 0.5, init: 1, role: 'hyper', show: n1 },
      { k: 'c', label: 'column: b₁', min: -3, max: 3, step: 0.5, init: 1, role: 'gradient', show: n1 },
      { k: 'd', label: 'column: b₂', min: -3, max: 3, step: 0.5, init: 3, role: 'gradient', show: n1 },
    ],
    numbers: (v) => [['(AB)ᵢⱼ = ', 'plain'], [n1(v.a), 'hyper'], ['×', 'op'], [n1(v.c), 'gradient'], [' + ', 'op'], [n1(v.b), 'hyper'], ['×', 'op'], [n1(v.d), 'gradient'], [' = ', 'plain'], [n1(v.a * v.c + v.b * v.d), 'param']],
    outputs: (v) => [{ label: 'entry of AB', value: v.a * v.c + v.b * v.d, dp: 2, role: 'param' }],
    chart: { x: 'a', xLabel: 'a₁', yLabel: 'entry', series: [{ label: 'row · column', role: 'param', y: (a, v) => a * v.c + v.b * v.d }] },
    insight: () => 'Every entry of a matrix product is a dot product: one row of the first matrix with one column of the second.',
  },
  rank: {
    title: '// near-duplicate features make weights wobble',
    params: [{ k: 'r', label: 'correlation between two features', min: 0, max: 0.99, step: 0.01, init: 0.9, role: 'hyper', show: n2 }],
    numbers: (v) => [['VIF = 1 ÷ (1 − ', 'plain'], [n2(v.r), 'hyper'], ['²) = ', 'plain'], [n1(1 / (1 - v.r * v.r)), 'param']],
    outputs: (v) => [
      { label: 'variance inflation factor', value: 1 / (1 - v.r * v.r), dp: 1, role: 'param' },
      { label: 'standard error multiplied by', value: Math.sqrt(1 / (1 - v.r * v.r)), dp: 2 },
    ],
    chart: { x: 'r', xLabel: 'correlation', yLabel: 'VIF', series: [{ label: '1 ÷ (1 − r²)', role: 'param', y: (r) => 1 / (1 - r * r) }], yMin: 0, yMax: 50, ref: { y: 10, label: 'worry' } },
    insight: (v) => (v.r > 0.95 ? 'The two columns are almost the same direction: the matrix is close to losing rank, and the model can barely tell their weights apart.' : 'As features become more correlated, coefficient uncertainty grows like 1 ÷ (1 − r²). At r = 1 the rank drops and the weights aren’t defined.'),
  },
  projections: {
    title: '// shadow of b on a line at angle θ',
    params: [
      { k: 't', label: 'line angle θ (degrees)', min: 0, max: 180, step: 5, init: 30, role: 'hyper', show: n0 },
      { k: 'bx', label: 'b across', min: -4, max: 4, step: 0.5, init: 3, role: 'gradient', show: n1 },
      { k: 'by', label: 'b up', min: -4, max: 4, step: 0.5, init: 2, role: 'gradient', show: n1 },
    ],
    numbers: (v) => [['b · u = ', 'plain'], [n1(v.bx), 'gradient'], ['×', 'op'], [n2(Math.cos(rad(v.t))), 'hyper'], [' + ', 'op'], [n1(v.by), 'gradient'], ['×', 'op'], [n2(Math.sin(rad(v.t))), 'hyper'], [' = ', 'plain'], [n2(v.bx * Math.cos(rad(v.t)) + v.by * Math.sin(rad(v.t))), 'param']],
    outputs: (v) => {
      const p = v.bx * Math.cos(rad(v.t)) + v.by * Math.sin(rad(v.t));
      return [
        { label: 'length of the shadow', value: p, dp: 2, role: 'param' },
        { label: 'distance from b to the line', value: Math.sqrt(Math.max(0, v.bx ** 2 + v.by ** 2 - p * p)), dp: 2, role: 'op' },
      ];
    },
    chart: { x: 't', xLabel: 'angle θ', yLabel: 'shadow', series: [{ label: 'b · u', role: 'param', y: (t, v) => v.bx * Math.cos(rad(t)) + v.by * Math.sin(rad(t)) }] },
    insight: (v) => `The shadow is longest when the line points the same way as b (θ ≈ ${n0((deg(Math.atan2(v.by, v.bx)) + 360) % 180)}°) and zero when they’re perpendicular. Regression projects y onto the space of the features in exactly this way.`,
  },
  svd: {
    title: '// keeping the top k layers',
    params: [
      { k: 'k', label: 'layers kept k', min: 1, max: 20, step: 1, init: 3, role: 'hyper', show: n0 },
      { k: 'dec', label: 'how fast singular values fall', min: 0.3, max: 0.95, step: 0.05, init: 0.6, role: 'gradient', show: n2 },
    ],
    numbers: (v) => [['kept = Σ σᵢ² (i ≤ ', 'plain'], [n0(v.k), 'hyper'], [') ÷ Σ σᵢ² = ', 'plain'], [pct(kept(v.k, v.dec), 1), 'param']],
    outputs: (v) => [{ label: 'share of the matrix’s energy kept', value: kept(v.k, v.dec) * 100, dp: 1, suffix: '%', role: 'param' }],
    chart: { x: 'k', xLabel: 'layers kept', yLabel: 'energy kept', series: [{ label: 'share kept', role: 'param', y: (k, v) => kept(Math.round(k), v.dec) }], yMin: 0, yMax: 1, ref: { y: 0.9, label: '90%' } },
    insight: () => 'When singular values fall quickly, a handful of layers capture almost everything. That’s why recommender factors and image compression work.',
  },
  gradient: {
    title: '// slope of f = x² + 3y²',
    params: [
      { k: 'x', label: 'x', min: -3, max: 3, step: 0.1, init: 1, role: 'hyper', show: n1 },
      { k: 'y', label: 'y', min: -3, max: 3, step: 0.1, init: 1, role: 'hyper', show: n1 },
    ],
    numbers: (v) => [['∇f = (', 'plain'], [n1(2 * v.x), 'gradient'], [', ', 'plain'], [n1(6 * v.y), 'gradient'], [')', 'plain']],
    outputs: (v) => [
      { label: '∂f/∂x', value: 2 * v.x, dp: 2, role: 'gradient' },
      { label: '∂f/∂y', value: 6 * v.y, dp: 2, role: 'gradient' },
      { label: 'steepness ‖∇f‖', value: Math.hypot(2 * v.x, 6 * v.y), dp: 2, role: 'param' },
    ],
    chart: { x: 'x', xLabel: 'x', yLabel: 'steepness', series: [{ label: '‖∇f‖', role: 'param', y: (x, v) => Math.hypot(2 * x, 6 * v.y) }], yMin: 0 },
    insight: () => 'The y-direction is three times as steep for the same distance, so the gradient leans towards y. At the bottom (0, 0) it’s zero: nowhere left to go downhill.',
  },
  'chain-rule': {
    title: '// y = (m·x + 1)²',
    params: [
      { k: 'x', label: 'x', min: -2, max: 2, step: 0.1, init: 1, role: 'hyper', show: n1 },
      { k: 'm', label: 'inner slope m', min: -4, max: 4, step: 0.5, init: 3, role: 'gradient', show: n1 },
    ],
    numbers: (v) => [['dy/dx = 2(', 'plain'], [n1(v.m * v.x + 1), 'hyper'], [') × ', 'op'], [n1(v.m), 'gradient'], [' = ', 'plain'], [n1(2 * (v.m * v.x + 1) * v.m), 'param']],
    outputs: (v) => [
      { label: 'outer slope dy/du = 2u', value: 2 * (v.m * v.x + 1), dp: 2, role: 'hyper' },
      { label: 'inner slope du/dx', value: v.m, dp: 2, role: 'gradient' },
      { label: 'dy/dx (multiplied)', value: 2 * (v.m * v.x + 1) * v.m, dp: 2, role: 'param' },
    ],
    chart: { x: 'x', xLabel: 'x', yLabel: 'dy/dx', series: [{ label: 'dy/dx', role: 'param', y: (x, v) => 2 * (v.m * x + 1) * v.m }] },
    insight: () => 'A small nudge in x is scaled by the inner slope, then scaled again by the outer slope. Slopes along a chain multiply, which is all backpropagation does.',
  },
  convexity: {
    title: '// f(x) = x² + c·sin(3x)',
    params: [
      { k: 'c', label: 'bumpiness c', min: 0, max: 2, step: 0.05, init: 0.1, role: 'hyper', show: n2 },
      { k: 'x', label: 'x', min: -3, max: 3, step: 0.1, init: 1, role: 'gradient', show: n1 },
    ],
    numbers: (v) => [['f″(x) = 2 − 9×', 'plain'], [n2(v.c), 'hyper'], [' × sin(3×', 'plain'], [n1(v.x), 'gradient'], [') = ', 'plain'], [n2(2 - 9 * v.c * Math.sin(3 * v.x)), 'param']],
    outputs: (v) => [
      { label: 'curvature f″ here', value: 2 - 9 * v.c * Math.sin(3 * v.x), dp: 2, role: 'param' },
      { label: 'convex everywhere?', value: v.c <= 2 / 9 ? 1 : 0, dp: 0, suffix: v.c <= 2 / 9 ? ' (yes)' : ' (no)' },
      { label: 'local minima on [−3, 3]', value: minima(v.c), dp: 0 },
    ],
    chart: { x: 'x', xLabel: 'x', yLabel: 'f(x)', series: [{ label: 'f(x)', role: 'param', y: (x, v) => x * x + v.c * Math.sin(3 * x) }] },
    insight: (v) => (v.c <= 2 / 9 ? 'Curvature never goes negative, so there’s one valley and gradient descent can’t get stuck.' : 'Past c = 0.22 the curve gains dips. Gradient descent can now settle in a local minimum that isn’t the lowest.'),
  },
  'what-is-learning': {
    title: '// training vs new-data error as data grows',
    params: [
      { k: 'n', label: 'training examples n', min: 20, max: 2000, step: 10, init: 200, role: 'hyper', show: n0 },
      { k: 'p', label: 'model parameters p', min: 1, max: 100, step: 1, init: 20, role: 'gradient', show: n0 },
    ],
    numbers: (v) => [['new-data error ≈ σ²(1 + ', 'plain'], [n0(v.p), 'gradient'], ['/', 'op'], [n0(v.n), 'hyper'], [') = ', 'plain'], [n2(1 + v.p / v.n), 'param']],
    outputs: (v) => [
      { label: 'training error (× noise)', value: Math.max(0, 1 - v.p / v.n), dp: 3, role: 'gradient' },
      { label: 'new-data error (× noise)', value: 1 + v.p / v.n, dp: 3, role: 'param' },
    ],
    chart: { x: 'n', xLabel: 'examples', yLabel: 'error ÷ noise', series: [{ label: 'new data', role: 'param', y: (n, v) => 1 + v.p / n }, { label: 'training', role: 'gradient', dashed: true, y: (n, v) => Math.max(0, 1 - v.p / n) }], yMin: 0, yMax: 2 },
    insight: () => 'Training error flatters the model; error on new data is what counts. Both converge to the noise level as examples outnumber parameters.',
  },
  'learning-types': {
    title: '// reinforcement: value of future rewards',
    params: [
      { k: 'g', label: 'discount γ', min: 0, max: 0.99, step: 0.01, init: 0.9, role: 'hyper', show: n2 },
      { k: 'T', label: 'steps ahead', min: 1, max: 100, step: 1, init: 20, role: 'gradient', show: n0 },
    ],
    numbers: (v) => [['Σ γᵗ = (1 − ', 'plain'], [n2(v.g), 'hyper'], ['^', 'op'], [n0(v.T), 'gradient'], [') ÷ (1 − ', 'plain'], [n2(v.g), 'hyper'], [') = ', 'plain'], [n2((1 - v.g ** v.T) / (1 - v.g)), 'param']],
    outputs: (v) => [{ label: 'value of reward 1 every step', value: (1 - v.g ** v.T) / (1 - v.g), dp: 2, role: 'param' }],
    chart: { x: 'T', xLabel: 'horizon', yLabel: 'total value', series: [{ label: 'discounted sum', role: 'param', y: (T, v) => (1 - v.g ** T) / (1 - v.g) }], yMin: 0 },
    insight: (v) => `A reinforcement learner maximises discounted reward. With γ = ${n2(v.g)}, rewards beyond about ${n0(1 / Math.max(0.01, 1 - v.g))} steps barely count.`,
  },
  'features-labels': {
    title: '// how much a feature can explain',
    params: [{ k: 'r', label: 'correlation of feature with label', min: 0, max: 1, step: 0.01, init: 0.5, role: 'hyper', show: n2 }],
    numbers: (v) => [['R² = ', 'plain'], [n2(v.r), 'hyper'], ['² = ', 'plain'], [n2(v.r * v.r), 'param']],
    outputs: (v) => [
      { label: 'share of variance explained', value: v.r * v.r * 100, dp: 1, suffix: '%', role: 'param' },
      { label: 'typical error vs. predicting the mean', value: Math.sqrt(1 - v.r * v.r) * 100, dp: 1, suffix: '%' },
    ],
    chart: { x: 'r', xLabel: 'correlation', yLabel: 'R²', series: [{ label: 'R² = r²', role: 'param', y: (r) => r * r }], yMin: 0, yMax: 1 },
    insight: () => 'A feature with r = 0.5 explains only 25% of the variance. Good features matter more than clever algorithms.',
  },
  'loss-functions': {
    title: '// best single guess for 2, 3, 4, 5, X',
    params: [
      { k: 'out', label: 'the last value X', min: 5, max: 100, step: 1, init: 40, role: 'op', show: n0 },
      { k: 'c', label: 'your guess c', min: 0, max: 50, step: 0.5, init: 4, role: 'hyper', show: n1 },
    ],
    numbers: (v) => [['mean = ', 'plain'], [n1((14 + v.out) / 5), 'gradient'], ['   median = ', 'plain'], ['4', 'param']],
    outputs: (v) => {
      const xs = [2, 3, 4, 5, v.out];
      return [
        { label: 'squared loss at c', value: xs.reduce((s, x) => s + (x - v.c) ** 2, 0), dp: 0, role: 'gradient' },
        { label: 'absolute loss at c', value: xs.reduce((s, x) => s + Math.abs(x - v.c), 0), dp: 1, role: 'param' },
        { label: 'squared loss is lowest at the mean', value: (14 + v.out) / 5, dp: 1, role: 'gradient' },
        { label: 'absolute loss is lowest at the median', value: 4, dp: 0, role: 'param' },
      ];
    },
    chart: { x: 'c', xLabel: 'guess c', yLabel: 'loss (scaled)', series: [{ label: 'squared ÷ 100', role: 'gradient', y: (c, v) => [2, 3, 4, 5, v.out].reduce((s, x) => s + (x - c) ** 2, 0) / 100 }, { label: 'absolute ÷ 10', role: 'param', dashed: true, y: (c, v) => [2, 3, 4, 5, v.out].reduce((s, x) => s + Math.abs(x - c), 0) / 10 }], yMin: 0 },
    insight: () => 'Push X up: the squared-loss minimum (the mean) chases it, while the absolute-loss minimum (the median) stays at 4.',
  },
  'train-test': {
    title: '// how precise is a test-set score?',
    params: [
      { k: 'n', label: 'test set size', min: 50, max: 10000, step: 50, init: 500, role: 'hyper', show: n0 },
      { k: 'acc', label: 'accuracy', min: 0.5, max: 0.99, step: 0.01, init: 0.85, role: 'gradient', show: pct },
    ],
    numbers: (v) => [['± 1.96 × √(', 'plain'], [n2(v.acc), 'gradient'], [' × ', 'op'], [n2(1 - v.acc), 'gradient'], [' ÷ ', 'op'], [n0(v.n), 'hyper'], [') = ± ', 'plain'], [pct(1.96 * Math.sqrt((v.acc * (1 - v.acc)) / v.n), 1), 'param']],
    outputs: (v) => [{ label: '95% margin on the score', value: 1.96 * Math.sqrt((v.acc * (1 - v.acc)) / v.n) * 100, dp: 1, suffix: ' pts', role: 'param' }],
    chart: { x: 'n', xLabel: 'test set size', yLabel: 'margin', series: [{ label: '95% margin', role: 'param', y: (n, v) => 1.96 * Math.sqrt((v.acc * (1 - v.acc)) / n) }], yMin: 0 },
    insight: (v) => `With ${n0(v.n)} test examples, two models within ${pct(1.96 * Math.sqrt((v.acc * (1 - v.acc)) / v.n), 1)} of each other may not really differ.`,
  },
  regularisation: {
    title: '// ridge shrinks a weight towards zero',
    params: [
      { k: 'lam', label: 'penalty λ', min: 0, max: 200, step: 1, init: 20, role: 'hyper', show: n0 },
      { k: 'sxx', label: 'how much data supports it (Σx²)', min: 10, max: 500, step: 10, init: 100, role: 'gradient', show: n0 },
    ],
    numbers: (v) => [['w = Σxy ÷ (', 'plain'], [n0(v.sxx), 'gradient'], [' + ', 'op'], [n0(v.lam), 'hyper'], [') = ', 'plain'], [n2((2 * v.sxx) / (v.sxx + v.lam)), 'param']],
    outputs: (v) => [
      { label: 'ridge weight (unpenalised = 2)', value: (2 * v.sxx) / (v.sxx + v.lam), dp: 3, role: 'param' },
      { label: 'shrunk by', value: (v.lam / (v.sxx + v.lam)) * 100, dp: 0, suffix: '%' },
    ],
    chart: { x: 'lam', xLabel: 'λ', yLabel: 'weight', series: [{ label: 'ridge weight', role: 'param', y: (l, v) => (2 * v.sxx) / (v.sxx + l) }], yMin: 0, yMax: 2.2, ref: { y: 2, label: 'least squares' } },
    insight: () => 'The penalty acts like extra data saying "the weight is zero". Weights backed by lots of data barely move; weakly supported ones shrink a lot.',
  },
  'curse-dimensionality': {
    title: '// how wide is a "local" neighbourhood?',
    params: [
      { k: 'd', label: 'number of features d', min: 1, max: 100, step: 1, init: 10, role: 'hyper', show: n0 },
      { k: 'f', label: 'share of data to capture', min: 0.01, max: 0.5, step: 0.01, init: 0.1, role: 'gradient', show: pct },
    ],
    numbers: (v) => [['side = ', 'plain'], [n2(v.f), 'gradient'], ['^(1/', 'plain'], [n0(v.d), 'hyper'], [') = ', 'plain'], [n2(v.f ** (1 / v.d)), 'param']],
    outputs: (v) => [{ label: 'share of each feature’s range needed', value: v.f ** (1 / v.d) * 100, dp: 1, suffix: '%', role: 'param' }],
    chart: { x: 'd', xLabel: 'features', yLabel: 'side length', series: [{ label: 'side of the sub-cube', role: 'param', y: (d, v) => v.f ** (1 / d) }], yMin: 0, yMax: 1 },
    insight: (v) => `To hold ${pct(v.f)} of the data in ${n0(v.d)} dimensions you need ${pct(v.f ** (1 / v.d))} of every feature’s range. "Nearby" stops meaning anything.`,
  },
  'no-free-lunch': {
    title: '// two models on two kinds of problem',
    params: [{ k: 'mix', label: 'share of problems that are smooth', min: 0, max: 1, step: 0.05, init: 0.5, role: 'hyper', show: pct }],
    numbers: (v) => [['linear: ', 'plain'], [pct(0.9 * v.mix + 0.6 * (1 - v.mix)), 'gradient'], ['   trees: ', 'plain'], [pct(0.75 * v.mix + 0.75 * (1 - v.mix)), 'param']],
    outputs: (v) => [
      { label: 'linear model accuracy', value: (0.9 * v.mix + 0.6 * (1 - v.mix)) * 100, dp: 1, suffix: '%', role: 'gradient' },
      { label: 'tree model accuracy', value: 75, dp: 1, suffix: '%', role: 'param' },
    ],
    chart: { x: 'mix', xLabel: 'share smooth', yLabel: 'accuracy', series: [{ label: 'linear (great when smooth)', role: 'gradient', y: (m) => 0.9 * m + 0.6 * (1 - m) }, { label: 'trees (steady)', role: 'param', dashed: true, y: () => 0.75 }], yMin: 0.5, yMax: 1 },
    insight: () => 'Which model wins depends entirely on which problems you face. An illustration with made-up accuracies: there’s no winner across every possible problem.',
  },
  'distribution-shift': {
    title: '// error when the device mix shifts',
    params: [
      { k: 'live', label: 'share of mobile users today', min: 0, max: 1, step: 0.05, init: 0.7, role: 'hyper', show: pct },
      { k: 'em', label: 'model error on mobile', min: 0.02, max: 0.4, step: 0.01, init: 0.2, role: 'op', show: pct },
    ],
    numbers: (v) => [['error = ', 'plain'], [n2(v.live), 'hyper'], ['×', 'op'], [n2(v.em), 'op'], [' + ', 'op'], [n2(1 - v.live), 'hyper'], ['×0.10 = ', 'plain'], [pct(v.live * v.em + (1 - v.live) * 0.1, 1), 'param']],
    outputs: (v) => [
      { label: 'error at training mix (30% mobile)', value: (0.3 * v.em + 0.7 * 0.1) * 100, dp: 1, suffix: '%', role: 'gradient' },
      { label: 'error today', value: (v.live * v.em + (1 - v.live) * 0.1) * 100, dp: 1, suffix: '%', role: 'param' },
      { label: 'weight for each mobile training row', value: v.live / 0.3, dp: 2 },
    ],
    chart: { x: 'live', xLabel: 'mobile share today', yLabel: 'error', series: [{ label: 'live error', role: 'param', y: (l, v) => l * v.em + (1 - l) * 0.1 }], yMin: 0, ref: { y: (v) => 0.3 * v.em + 0.7 * 0.1, label: 'validated' } },
    insight: () => 'The model didn’t change, but the mix did. Reweighting training rows by live share ÷ training share makes validation reflect today.',
  },
  knn: {
    title: '// choosing k: noise vs blur',
    params: [
      { k: 'k', label: 'neighbours k', min: 1, max: 50, step: 1, init: 5, role: 'hyper', show: n0 },
      { k: 's', label: 'label noise σ', min: 0.1, max: 2, step: 0.1, init: 1, role: 'op', show: n1 },
      { k: 'c', label: 'how fast the truth curves', min: 0, max: 0.1, step: 0.005, init: 0.03, role: 'gradient', show: (x) => x.toFixed(3) },
    ],
    numbers: (v) => [['error ≈ ', 'plain'], [n1(v.s), 'op'], ['²/', 'plain'], [n0(v.k), 'hyper'], [' + (', 'plain'], [n2(v.c), 'gradient'], ['×', 'op'], [n0(v.k), 'hyper'], [')² = ', 'plain'], [n2((v.s * v.s) / v.k + (v.c * v.k) ** 2), 'param']],
    outputs: (v) => [
      { label: 'variance part σ²/k', value: (v.s * v.s) / v.k, dp: 3, role: 'op' },
      { label: 'bias² part', value: (v.c * v.k) ** 2, dp: 3, role: 'gradient' },
      { label: 'total', value: (v.s * v.s) / v.k + (v.c * v.k) ** 2, dp: 3, role: 'param' },
    ],
    chart: { x: 'k', xLabel: 'k', yLabel: 'error', series: [{ label: 'total', role: 'param', y: (k, v) => (v.s * v.s) / k + (v.c * k) ** 2 }, { label: 'variance', role: 'op', dashed: true, y: (k, v) => (v.s * v.s) / k }], yMin: 0, yMax: 2 },
    insight: (v) => `Small k copies noisy neighbours; large k averages over points too far away. The best k here is about ${n0(Math.cbrt((v.s * v.s) / (2 * v.c * v.c + 1e-9)))}.`,
  },
  'naive-bayes': {
    title: '// spam score as suspicious words pile up',
    params: [
      { k: 'prior', label: 'prior P(spam)', min: 0.01, max: 0.9, step: 0.01, init: 0.2, role: 'hyper', show: pct },
      { k: 'lr', label: 'each word is this many times likelier in spam', min: 1, max: 20, step: 0.5, init: 10, role: 'gradient', show: n1 },
      { k: 'n', label: 'suspicious words in the email', min: 0, max: 6, step: 1, init: 1, role: 'op', show: n0 },
    ],
    numbers: (v) => [['odds = ', 'plain'], [n2(v.prior / (1 - v.prior)), 'hyper'], [' × ', 'op'], [n1(v.lr), 'gradient'], ['^', 'op'], [n0(v.n), 'op'], [' = ', 'plain'], [n2((v.prior / (1 - v.prior)) * v.lr ** v.n), 'param']],
    outputs: (v) => {
      const o = (v.prior / (1 - v.prior)) * v.lr ** v.n;
      return [{ label: 'P(spam | words)', value: (o / (1 + o)) * 100, dp: 1, suffix: '%', role: 'param' }];
    },
    chart: { x: 'n', xLabel: 'suspicious words', yLabel: 'P(spam)', series: [{ label: 'posterior', role: 'param', y: (n, v) => { const o = (v.prior / (1 - v.prior)) * v.lr ** Math.round(n); return o / (1 + o); } }], yMin: 0, yMax: 1 },
    insight: () => 'Naive Bayes treats each word as independent evidence, so likelihood ratios multiply. That’s also why it’s often overconfident: real words aren’t independent.',
  },
  'decision-trees': {
    title: '// how good is this split?',
    params: [
      { k: 'a', label: 'churn rate in the left branch', min: 0, max: 1, step: 0.05, init: 0.8, role: 'hyper', show: pct },
      { k: 'b', label: 'churn rate in the right branch', min: 0, max: 1, step: 0.05, init: 0.2, role: 'gradient', show: pct },
    ],
    numbers: (v) => {
      const g = (p: number) => 1 - p * p - (1 - p) * (1 - p);
      const parent = (v.a + v.b) / 2;
      return [['gain = ', 'plain'], [n2(g(parent)), 'plain'], [' − (', 'plain'], [n2(g(v.a)), 'hyper'], [' + ', 'op'], [n2(g(v.b)), 'gradient'], [')/2 = ', 'plain'], [n2(g(parent) - (g(v.a) + g(v.b)) / 2), 'param']];
    },
    outputs: (v) => {
      const g = (p: number) => 1 - p * p - (1 - p) * (1 - p);
      return [
        { label: 'Gini before the split', value: g((v.a + v.b) / 2), dp: 3 },
        { label: 'Gini after (average)', value: (g(v.a) + g(v.b)) / 2, dp: 3 },
        { label: 'impurity removed', value: g((v.a + v.b) / 2) - (g(v.a) + g(v.b)) / 2, dp: 3, role: 'param' },
      ];
    },
    chart: { x: 'a', xLabel: 'left churn rate', yLabel: 'gain', series: [{ label: 'Gini gain', role: 'param', y: (a, v) => { const g = (p: number) => 1 - p * p - (1 - p) * (1 - p); return g((a + v.b) / 2) - (g(a) + g(v.b)) / 2; } }], yMin: 0, yMax: 0.5 },
    insight: () => 'The more the split separates churners from stayers, the more impurity it removes. The tree tries every split and keeps the best.',
  },
  'random-forests': {
    title: '// variance of an average of trees',
    params: [
      { k: 'rho', label: 'correlation between trees ρ', min: 0, max: 1, step: 0.05, init: 0.3, role: 'hyper', show: n2 },
      { k: 'B', label: 'number of trees B', min: 1, max: 500, step: 1, init: 100, role: 'gradient', show: n0 },
    ],
    numbers: (v) => [[n2(v.rho), 'hyper'], [' + (1 − ', 'plain'], [n2(v.rho), 'hyper'], [') ÷ ', 'op'], [n0(v.B), 'gradient'], [' = ', 'plain'], [n2(v.rho + (1 - v.rho) / v.B), 'param']],
    outputs: (v) => [{ label: 'forest variance (one tree = 1)', value: v.rho + (1 - v.rho) / v.B, dp: 3, role: 'param' }],
    chart: { x: 'B', xLabel: 'trees', yLabel: 'variance', series: [{ label: 'forest variance', role: 'param', y: (B, v) => v.rho + (1 - v.rho) / B }], yMin: 0, yMax: 1, ref: { y: (v) => v.rho, label: 'floor = ρ' } },
    insight: () => 'Adding trees only removes the second term. The floor is set by how alike the trees are, which is why forests randomise features at each split.',
  },
  'gradient-boosting': {
    title: '// residual left after m boosting rounds',
    params: [
      { k: 'eta', label: 'learning rate η', min: 0.01, max: 1, step: 0.01, init: 0.1, role: 'hyper', show: n2 },
      { k: 'f', label: 'share of residual each tree can fit', min: 0.1, max: 1, step: 0.05, init: 0.6, role: 'gradient', show: pct },
      { k: 'm', label: 'rounds m', min: 1, max: 300, step: 1, init: 50, role: 'op', show: n0 },
    ],
    numbers: (v) => [['left = (1 − ', 'plain'], [n2(v.eta), 'hyper'], ['×', 'op'], [n2(v.f), 'gradient'], [')^', 'plain'], [n0(v.m), 'op'], [' = ', 'plain'], [pct((1 - v.eta * v.f) ** v.m, 1), 'param']],
    outputs: (v) => [{ label: 'training residual left', value: (1 - v.eta * v.f) ** v.m * 100, dp: 1, suffix: '%', role: 'param' }],
    chart: { x: 'm', xLabel: 'rounds', yLabel: 'residual left', series: [{ label: 'remaining', role: 'param', y: (m, v) => (1 - v.eta * v.f) ** m }], yMin: 0, yMax: 1 },
    insight: () => 'Each tree fixes part of what’s left. A small learning rate needs more rounds but takes cautious steps that generalise better; use early stopping on validation data to pick m.',
  },
  'class-imbalance': {
    title: '// balanced class weights',
    params: [{ k: 'p', label: 'share of positives', min: 0.005, max: 0.5, step: 0.005, init: 0.02, role: 'hyper', show: (x) => pct(x, 1) }],
    numbers: (v) => [['positive weight = 1 ÷ (2 × ', 'plain'], [n2(v.p), 'hyper'], [') = ', 'plain'], [n1(1 / (2 * v.p)), 'param']],
    outputs: (v) => [
      { label: 'weight per positive', value: 1 / (2 * v.p), dp: 2, role: 'param' },
      { label: 'weight per negative', value: 1 / (2 * (1 - v.p)), dp: 3 },
      { label: 'accuracy of "always no"', value: (1 - v.p) * 100, dp: 1, suffix: '%', role: 'op' },
    ],
    chart: { x: 'p', xLabel: 'positive share', yLabel: 'positive weight', series: [{ label: 'weight', role: 'param', y: (p) => 1 / (2 * p) }], yMin: 0, yMax: 50 },
    insight: (v) => `"Always no" scores ${pct(1 - v.p, 1)} accuracy and catches nothing. Weighting makes each positive count ${n0(1 / (2 * v.p) / (1 / (2 * (1 - v.p))))}× a negative, so both classes matter equally.`,
  },
  baselines: {
    title: '// skill over "always predict the majority"',
    params: [
      { k: 'rate', label: 'share of positives', min: 0.01, max: 0.5, step: 0.01, init: 0.05, role: 'hyper', show: pct },
      { k: 'err', label: 'model error rate', min: 0, max: 0.5, step: 0.005, init: 0.04, role: 'gradient', show: (x) => pct(x, 1) },
    ],
    numbers: (v) => [['skill = 1 − ', 'plain'], [pct(v.err, 1), 'gradient'], [' ÷ ', 'op'], [pct(v.rate), 'hyper'], [' = ', 'plain'], [n2(1 - v.err / v.rate), 'param']],
    outputs: (v) => [
      { label: 'model accuracy', value: (1 - v.err) * 100, dp: 1, suffix: '%', role: 'gradient' },
      { label: 'baseline accuracy', value: (1 - v.rate) * 100, dp: 1, suffix: '%', role: 'hyper' },
      { label: 'skill score', value: 1 - v.err / v.rate, dp: 2, role: 'param' },
    ],
    chart: { x: 'err', xLabel: 'model error', yLabel: 'skill', series: [{ label: 'skill', role: 'param', y: (e, v) => 1 - e / v.rate }], yMin: -1, yMax: 1, ref: { y: 0, label: 'no better than baseline' } },
    insight: (v) => `${pct(1 - v.err, 1)} accuracy sounds great, but the baseline already gets ${pct(1 - v.rate, 1)}. The skill score shows how much of the baseline’s error the model actually removes.`,
  },
  'regression-metrics': {
    title: '// one big miss among small ones',
    params: [
      { k: 'E', label: 'size of the big miss', min: 1, max: 50, step: 1, init: 9, role: 'op', show: n0 },
      { k: 'n', label: 'number of predictions', min: 2, max: 50, step: 1, init: 4, role: 'hyper', show: n0 },
    ],
    numbers: (v) => [['MAE = ', 'plain'], [n2((v.n - 1 + v.E) / v.n), 'gradient'], ['   RMSE = ', 'plain'], [n2(Math.sqrt((v.n - 1 + v.E * v.E) / v.n)), 'param']],
    outputs: (v) => [
      { label: 'MAE', value: (v.n - 1 + v.E) / v.n, dp: 2, role: 'gradient' },
      { label: 'RMSE', value: Math.sqrt((v.n - 1 + v.E * v.E) / v.n), dp: 2, role: 'param' },
    ],
    chart: { x: 'E', xLabel: 'big miss', yLabel: 'error', series: [{ label: 'RMSE', role: 'param', y: (E, v) => Math.sqrt((v.n - 1 + E * E) / v.n) }, { label: 'MAE', role: 'gradient', dashed: true, y: (E, v) => (v.n - 1 + E) / v.n }], yMin: 0 },
    insight: () => 'All the other errors are 1. RMSE squares before averaging, so one big miss dominates it; MAE treats every unit of error the same.',
  },
  calibration: {
    title: '// an overconfident model',
    params: [
      { k: 's', label: 'overconfidence (1 = calibrated)', min: 0.5, max: 3, step: 0.1, init: 2, role: 'op', show: n1 },
      { k: 'p', label: 'predicted probability', min: 0.01, max: 0.99, step: 0.01, init: 0.9, role: 'hyper', show: n2 },
    ],
    numbers: (v) => [['actual rate ≈ ', 'plain'], [n2(sig(Math.log(v.p / (1 - v.p)) / v.s)), 'param'], [' when it says ', 'plain'], [n2(v.p), 'hyper']],
    outputs: (v) => [{ label: 'what actually happens', value: sig(Math.log(v.p / (1 - v.p)) / v.s) * 100, dp: 1, suffix: '%', role: 'param' }],
    chart: { x: 'p', xLabel: 'predicted', yLabel: 'observed', series: [{ label: 'reliability curve', role: 'param', y: (p, v) => sig(Math.log(p / (1 - p)) / v.s) }, { label: 'perfect', role: 'plain', dashed: true, y: (p) => p }], yMin: 0, yMax: 1 },
    insight: (v) => (v.s > 1.05 ? 'The curve is flatter than the diagonal: when the model says 90%, it happens less often. Platt scaling would fit exactly this curve and undo it.' : v.s < 0.95 ? 'Underconfident: the model hedges towards 50% more than it should.' : 'Calibrated: predicted and observed rates match.'),
  },
  'cross-validation': {
    title: '// k-fold: data used vs effort',
    params: [
      { k: 'k', label: 'folds k', min: 2, max: 20, step: 1, init: 5, role: 'hyper', show: n0 },
      { k: 'n', label: 'rows', min: 100, max: 10000, step: 100, init: 1000, role: 'gradient', show: n0 },
    ],
    numbers: (v) => [['train on ', 'plain'], [n0(((v.k - 1) / v.k) * v.n), 'param'], [' rows, ', 'plain'], [n0(v.k), 'hyper'], [' times', 'plain']],
    outputs: (v) => [
      { label: 'rows each model trains on', value: ((v.k - 1) / v.k) * v.n, dp: 0, role: 'param' },
      { label: 'rows in each test fold', value: v.n / v.k, dp: 0 },
      { label: 'models to train', value: v.k, dp: 0, role: 'hyper' },
    ],
    chart: { x: 'k', xLabel: 'folds', yLabel: 'share used for training', series: [{ label: '(k − 1) / k', role: 'param', y: (k) => (k - 1) / k }], yMin: 0.4, yMax: 1 },
    insight: () => 'More folds means each model sees more data (less pessimistic estimates) but costs more training runs. 5 or 10 is the usual compromise.',
  },
  'data-leakage': {
    title: '// a leaked feature inflates validation',
    params: [
      { k: 'f', label: 'share of validation rows with the leak', min: 0, max: 1, step: 0.05, init: 0.4, role: 'op', show: pct },
      { k: 'a', label: 'honest model accuracy', min: 0.5, max: 0.95, step: 0.01, init: 0.72, role: 'gradient', show: pct },
    ],
    numbers: (v) => [['validation = ', 'plain'], [n2(v.f), 'op'], [' + ', 'op'], [n2(1 - v.f), 'op'], ['×', 'op'], [n2(v.a), 'gradient'], [' = ', 'plain'], [pct(v.f + (1 - v.f) * v.a), 'param']],
    outputs: (v) => [
      { label: 'validation accuracy', value: (v.f + (1 - v.f) * v.a) * 100, dp: 1, suffix: '%', role: 'param' },
      { label: 'live accuracy (no leak)', value: v.a * 100, dp: 1, suffix: '%', role: 'gradient' },
    ],
    chart: { x: 'f', xLabel: 'rows with the leak', yLabel: 'accuracy', series: [{ label: 'validation', role: 'param', y: (f, v) => f + (1 - f) * v.a }, { label: 'live', role: 'gradient', dashed: true, y: (_f, v) => v.a }], yMin: 0.5, yMax: 1 },
    insight: () => 'The leaked feature (say, a cancellation date) gives the answer away wherever it’s filled in. Validation looks brilliant; live performance doesn’t change.',
  },
  interpretability: {
    title: '// one feature’s SHAP push',
    params: [
      { k: 'w', label: 'model weight on tenure', min: -0.05, max: 0.05, step: 0.001, init: -0.01, role: 'gradient', show: (x) => x.toFixed(3) },
      { k: 'x', label: 'this user’s tenure (months)', min: 0, max: 48, step: 1, init: 3, role: 'hyper', show: n0 },
    ],
    numbers: (v) => [['φ = ', 'plain'], [v.w.toFixed(3), 'gradient'], [' × (', 'plain'], [n0(v.x), 'hyper'], [' − 18) = ', 'plain'], [(v.w * (v.x - 18)).toFixed(3), 'param']],
    outputs: (v) => [
      { label: 'tenure’s push on churn risk', value: v.w * (v.x - 18), dp: 3, role: 'param' },
      { label: 'base risk + push', value: 0.2 + v.w * (v.x - 18), dp: 3 },
    ],
    chart: { x: 'x', xLabel: 'tenure', yLabel: 'SHAP value', series: [{ label: 'φ for tenure', role: 'param', y: (x, v) => v.w * (x - 18) }], ref: { y: 0, label: 'average user' } },
    insight: () => 'For a linear model, a feature’s SHAP value is its weight times how far this user is from average (here 18 months). It explains the model, not what would happen if tenure changed.',
  },
  'hierarchical-clustering': {
    title: '// Ward’s cost of merging two clusters',
    params: [
      { k: 'na', label: 'size of cluster A', min: 1, max: 100, step: 1, init: 10, role: 'hyper', show: n0 },
      { k: 'nb', label: 'size of cluster B', min: 1, max: 100, step: 1, init: 10, role: 'hyper', show: n0 },
      { k: 'd', label: 'distance between their centres', min: 0, max: 10, step: 0.1, init: 2, role: 'gradient', show: n1 },
    ],
    numbers: (v) => [['Δ = ', 'plain'], [n0(v.na), 'hyper'], ['×', 'op'], [n0(v.nb), 'hyper'], ['/', 'op'], [n0(v.na + v.nb), 'hyper'], [' × ', 'op'], [n1(v.d), 'gradient'], ['² = ', 'plain'], [n1(((v.na * v.nb) / (v.na + v.nb)) * v.d * v.d), 'param']],
    outputs: (v) => [{ label: 'increase in within-cluster spread', value: ((v.na * v.nb) / (v.na + v.nb)) * v.d * v.d, dp: 1, role: 'param' }],
    chart: { x: 'd', xLabel: 'distance', yLabel: 'merge cost', series: [{ label: 'Ward cost', role: 'param', y: (d, v) => ((v.na * v.nb) / (v.na + v.nb)) * d * d }], yMin: 0 },
    insight: () => 'Merging is cheap for small, close clusters and expensive for big, distant ones, so Ward’s method builds compact groups and joins the far-apart ones last.',
  },
  dbscan: {
    title: '// is a point a core point?',
    params: [
      { k: 'eps', label: 'radius ε', min: 0.05, max: 1, step: 0.01, init: 0.3, role: 'hyper', show: n2 },
      { k: 'rho', label: 'points per unit area', min: 5, max: 200, step: 5, init: 40, role: 'gradient', show: n0 },
      { k: 'm', label: 'min points m', min: 2, max: 20, step: 1, init: 5, role: 'op', show: n0 },
    ],
    numbers: (v) => [['expected neighbours = ', 'plain'], [n0(v.rho), 'gradient'], [' × π × ', 'plain'], [n2(v.eps), 'hyper'], ['² = ', 'plain'], [n1(v.rho * Math.PI * v.eps * v.eps), 'param']],
    outputs: (v) => [
      { label: 'expected points within ε', value: v.rho * Math.PI * v.eps * v.eps, dp: 1, role: 'param' },
      { label: 'typical point is core?', value: v.rho * Math.PI * v.eps * v.eps >= v.m ? 1 : 0, dp: 0, suffix: v.rho * Math.PI * v.eps * v.eps >= v.m ? ' (yes)' : ' (no: noise)' },
    ],
    chart: { x: 'eps', xLabel: 'ε', yLabel: 'neighbours', series: [{ label: 'expected neighbours', role: 'param', y: (e, v) => v.rho * Math.PI * e * e }], yMin: 0, ref: { y: (v) => v.m, label: 'm' } },
    insight: () => 'Neighbour counts grow with the square of ε. Too small and everything is noise; too big and separate clusters merge. One ε can’t suit regions of very different density.',
  },
  'tsne-umap': {
    title: '// why t-SNE pushes far points further',
    params: [{ k: 'd', label: 'distance between two points', min: 0, max: 5, step: 0.1, init: 2, role: 'hyper', show: n1 }],
    numbers: (v) => [['Gaussian ', 'plain'], [n2(Math.exp(-v.d * v.d)), 'gradient'], ['   t-dist ', 'plain'], [n2(1 / (1 + v.d * v.d)), 'param']],
    outputs: (v) => [
      { label: 'high-dimensional similarity (Gaussian)', value: Math.exp(-v.d * v.d), dp: 4, role: 'gradient' },
      { label: '2D similarity (t-distribution)', value: 1 / (1 + v.d * v.d), dp: 4, role: 'param' },
    ],
    chart: { x: 'd', xLabel: 'distance', yLabel: 'similarity', series: [{ label: 't-distribution (2D)', role: 'param', y: (d) => 1 / (1 + d * d) }, { label: 'Gaussian (original)', role: 'gradient', dashed: true, y: (d) => Math.exp(-d * d) }], yMin: 0, yMax: 1 },
    insight: () => 'The t-distribution’s heavy tail means moderately distant points must be placed much further apart in 2D to match. Clusters separate clearly, but gaps between them are exaggerated and not to scale.',
  },
  'association-rules': {
    title: '// support, confidence and lift',
    params: [
      { k: 'pa', label: 'P(watched A)', min: 0.05, max: 0.8, step: 0.01, init: 0.2, role: 'hyper', show: pct },
      { k: 'pb', label: 'P(watched B)', min: 0.05, max: 0.8, step: 0.01, init: 0.25, role: 'gradient', show: pct },
      { k: 'pab', label: 'P(watched both)', min: 0, max: 0.5, step: 0.01, init: 0.1, role: 'op', show: pct },
    ],
    numbers: (v) => {
      const both = Math.min(v.pab, v.pa, v.pb);
      return [['lift = ', 'plain'], [n2(both / v.pa), 'op'], [' ÷ ', 'op'], [n2(v.pb), 'gradient'], [' = ', 'plain'], [n2(both / v.pa / v.pb), 'param']];
    },
    outputs: (v) => {
      const both = Math.min(v.pab, v.pa, v.pb);
      return [
        { label: 'support', value: both * 100, dp: 0, suffix: '%' },
        { label: 'confidence A → B', value: (both / v.pa) * 100, dp: 1, suffix: '%', role: 'op' },
        { label: 'lift', value: both / v.pa / v.pb, dp: 2, role: 'param' },
      ];
    },
    chart: { x: 'pab', xLabel: 'P(both)', yLabel: 'lift', series: [{ label: 'lift', role: 'param', y: (x, v) => Math.min(x, v.pa, v.pb) / v.pa / v.pb }], yMin: 0, ref: { y: 1, label: 'independent' } },
    insight: () => 'Confidence can look high just because B is popular. Lift compares with B’s normal rate: above 1 means A viewers really are more likely to watch B.',
  },
  perceptron: {
    title: '// a perceptron’s decision',
    params: [
      { k: 'x1', label: 'input x₁', min: -3, max: 3, step: 0.1, init: 1, role: 'hyper', show: n1 },
      { k: 'w1', label: 'weight w₁', min: -2, max: 2, step: 0.1, init: 1, role: 'gradient', show: n1 },
      { k: 'b', label: 'bias b', min: -3, max: 3, step: 0.1, init: -0.5, role: 'param', show: n1 },
    ],
    numbers: (v) => [['score = ', 'plain'], [n1(v.w1), 'gradient'], ['×', 'op'], [n1(v.x1), 'hyper'], [' + ', 'op'], [n1(v.b), 'param'], [' = ', 'plain'], [n2(v.w1 * v.x1 + v.b), 'param'], [v.w1 * v.x1 + v.b > 0 ? ' → yes' : ' → no', 'op']],
    outputs: (v) => [
      { label: 'score', value: v.w1 * v.x1 + v.b, dp: 2, role: 'param' },
      { label: 'output (1 = yes)', value: v.w1 * v.x1 + v.b > 0 ? 1 : 0, dp: 0, role: 'op' },
    ],
    chart: { x: 'x1', xLabel: 'x₁', yLabel: 'output', series: [{ label: 'step(w·x + b)', role: 'op', y: (x, v) => (v.w1 * x + v.b > 0 ? 1 : 0) }, { label: 'score ÷ 4', role: 'param', dashed: true, y: (x, v) => (v.w1 * x + v.b) / 4 }], yMin: -1, yMax: 1.2, ref: { y: 0, label: 'threshold' } },
    insight: () => 'A perceptron draws one straight boundary: weights tilt it, the bias shifts it. Anything needing a curved boundary needs more layers.',
  },
  mlp: {
    title: '// two ReLUs make a bump',
    params: [
      { k: 'c', label: 'bump centre', min: -2, max: 2, step: 0.1, init: 0, role: 'hyper', show: n1 },
      { k: 'w', label: 'bump half-width', min: 0.2, max: 2, step: 0.1, init: 1, role: 'gradient', show: n1 },
      { k: 'x', label: 'input x', min: -3, max: 3, step: 0.1, init: 0.5, role: 'param', show: n1 },
    ],
    numbers: (v) => [['f(x) = (ReLU(x−', 'plain'], [n1(v.c - v.w), 'hyper'], [') − 2·ReLU(x−', 'plain'], [n1(v.c), 'hyper'], [') + ReLU(x−', 'plain'], [n1(v.c + v.w), 'hyper'], [')) ÷ ', 'plain'], [n1(v.w), 'gradient'], [' = ', 'plain'], [n2(bump(v.x, v.c, v.w)), 'param']],
    outputs: (v) => [{ label: 'network output f(x)', value: bump(v.x, v.c, v.w), dp: 2, role: 'param' }],
    chart: { x: 'x', xLabel: 'x', yLabel: 'f(x)', series: [{ label: 'sum of three ReLUs', role: 'param', y: (x, v) => bump(x, v.c, v.w) }], yMin: 0, yMax: 2 },
    insight: () => 'Three ReLU neurons combine into a tent-shaped bump you can place anywhere. Add enough bumps and you can trace any curve: the idea behind universal approximation.',
  },
  backprop: {
    title: '// gradient after passing back through L layers',
    params: [
      { k: 's', label: 'slope per layer', min: 0.1, max: 1.5, step: 0.05, init: 0.25, role: 'gradient', show: n2 },
      { k: 'L', label: 'layers L', min: 1, max: 30, step: 1, init: 10, role: 'hyper', show: n0 },
    ],
    numbers: (v) => [['gradient × ', 'plain'], [n2(v.s), 'gradient'], ['^', 'op'], [n0(v.L), 'hyper'], [' = ', 'plain'], [(v.s ** v.L).toExponential(1), 'param']],
    outputs: (v) => [{ label: 'gradient reaching the first layer', value: v.s ** v.L, dp: 6, role: 'param' }],
    chart: { x: 'L', xLabel: 'layers', yLabel: 'gradient (capped at 2)', series: [{ label: 'sᴸ', role: 'param', y: (L, v) => Math.min(2, v.s ** L) }], yMin: 0, yMax: 2, ref: { y: 1, label: 'unchanged' } },
    insight: (v) => (v.s < 0.95 ? `Each layer multiplies the gradient by ${n2(v.s)}. Sigmoid’s slope is at most 0.25, so deep sigmoid networks barely train early layers: vanishing gradients.` : v.s > 1.05 ? 'Slopes above 1 make the gradient explode instead. Careful initialisation, normalisation and clipping keep it near 1.' : 'A slope near 1 (like an active ReLU) passes the gradient back intact.'),
  },
  rnns: {
    title: '// how much of an early word is remembered',
    params: [
      { k: 'f', label: 'share kept per step', min: 0.5, max: 0.99, step: 0.01, init: 0.8, role: 'gradient', show: n2 },
      { k: 'k', label: 'steps later', min: 1, max: 50, step: 1, init: 10, role: 'hyper', show: n0 },
    ],
    numbers: (v) => [['memory = ', 'plain'], [n2(v.f), 'gradient'], ['^', 'op'], [n0(v.k), 'hyper'], [' = ', 'plain'], [pct(v.f ** v.k, 1), 'param']],
    outputs: (v) => [{ label: 'influence left', value: v.f ** v.k * 100, dp: 2, suffix: '%', role: 'param' }],
    chart: { x: 'k', xLabel: 'steps later', yLabel: 'memory', series: [{ label: 'share remembered', role: 'param', y: (k, v) => v.f ** k }], yMin: 0, yMax: 1 },
    insight: () => 'Memory fades geometrically. LSTM forget gates can learn to keep almost everything (close to 1) for long-range dependencies; transformers skip the chain entirely with attention.',
  },
  embeddings: {
    title: '// cosine similarity of two vectors',
    params: [
      { k: 't', label: 'angle between them (degrees)', min: 0, max: 180, step: 1, init: 30, role: 'hyper', show: n0 },
      { k: 'L', label: 'length of the second vector', min: 0.2, max: 5, step: 0.1, init: 2, role: 'gradient', show: n1 },
    ],
    numbers: (v) => [['cos = ', 'plain'], [n2(Math.cos(rad(v.t))), 'param'], ['   dot = ', 'plain'], [n1(v.L), 'gradient'], [' × ', 'op'], [n2(Math.cos(rad(v.t))), 'param'], [' = ', 'plain'], [n2(v.L * Math.cos(rad(v.t))), 'gradient']],
    outputs: (v) => [
      { label: 'cosine similarity', value: Math.cos(rad(v.t)), dp: 3, role: 'param' },
      { label: 'dot product (length 1 × L)', value: v.L * Math.cos(rad(v.t)), dp: 3, role: 'gradient' },
    ],
    chart: { x: 't', xLabel: 'angle', yLabel: 'similarity', series: [{ label: 'cosine', role: 'param', y: (t) => Math.cos(rad(t)) }], yMin: -1, yMax: 1, ref: { y: 0, label: 'unrelated' } },
    insight: () => 'Cosine depends only on direction; the raw dot product also grows with length. That’s why embeddings are usually compared by cosine.',
  },
  transformers: {
    title: '// attention on the best-matching token',
    params: [
      { k: 's', label: 'raw match score of the best token', min: 0, max: 40, step: 0.5, init: 8, role: 'hyper', show: n1 },
      { k: 'd', label: 'vector size d', min: 1, max: 256, step: 1, init: 64, role: 'gradient', show: n0 },
    ],
    numbers: (v) => [['weight = e^(', 'plain'], [n1(v.s), 'hyper'], ['/√', 'plain'], [n0(v.d), 'gradient'], [') ÷ (… + 3) = ', 'plain'], [pct(att(v.s, v.d)), 'param']],
    outputs: (v) => [
      { label: 'attention on the best token (4 tokens)', value: att(v.s, v.d) * 100, dp: 1, suffix: '%', role: 'param' },
      { label: 'without dividing by √d', value: att(v.s, 1) * 100, dp: 1, suffix: '%', role: 'op' },
    ],
    chart: { x: 's', xLabel: 'raw score', yLabel: 'attention', series: [{ label: 'scaled', role: 'param', y: (s, v) => att(s, v.d) }, { label: 'unscaled', role: 'op', dashed: true, y: (s) => att(s, 1) }], yMin: 0, yMax: 1 },
    insight: () => 'Dot products of long vectors are large. Without dividing by √d, softmax snaps to 100% on one token and gradients vanish; scaling keeps attention soft and trainable.',
  },
  llms: {
    title: '// temperature and the top token',
    params: [{ k: 'T', label: 'temperature T', min: 0.1, max: 3, step: 0.05, init: 1, role: 'hyper', show: n2 }],
    numbers: (v) => [['P(top) = e^(2/', 'plain'], [n2(v.T), 'hyper'], [') ÷ Σ = ', 'plain'], [pct(soft([2, 1, 0], v.T)[0], 1), 'param']],
    outputs: (v) => {
      const p = soft([2, 1, 0], v.T);
      return [
        { label: '"twist" (score 2)', value: p[0] * 100, dp: 1, suffix: '%', role: 'param' },
        { label: '"ending" (score 1)', value: p[1] * 100, dp: 1, suffix: '%', role: 'gradient' },
        { label: '"cast" (score 0)', value: p[2] * 100, dp: 1, suffix: '%' },
      ];
    },
    chart: { x: 'T', xLabel: 'temperature', yLabel: 'probability', series: [{ label: 'top token', role: 'param', y: (T) => soft([2, 1, 0], T)[0] }, { label: 'third token', role: 'plain', dashed: true, y: (T) => soft([2, 1, 0], T)[2] }], yMin: 0, yMax: 1 },
    insight: () => 'Low temperature makes the model nearly always pick its top word (focused, repetitive). High temperature spreads probability to less likely words (varied, riskier).',
  },
  'generative-models': {
    title: '// diffusion: how much signal survives the noise',
    params: [
      { k: 'beta', label: 'noise added per step β', min: 0.001, max: 0.05, step: 0.001, init: 0.01, role: 'hyper', show: (x) => x.toFixed(3) },
      { k: 't', label: 'step t', min: 0, max: 500, step: 5, init: 100, role: 'gradient', show: n0 },
    ],
    numbers: (v) => [['signal = √((1 − ', 'plain'], [v.beta.toFixed(3), 'hyper'], [')^', 'plain'], [n0(v.t), 'gradient'], [') = ', 'plain'], [n2(Math.sqrt((1 - v.beta) ** v.t)), 'param']],
    outputs: (v) => [
      { label: 'share of the image left', value: Math.sqrt((1 - v.beta) ** v.t) * 100, dp: 1, suffix: '%', role: 'param' },
      { label: 'share that is noise', value: Math.sqrt(1 - (1 - v.beta) ** v.t) * 100, dp: 1, suffix: '%', role: 'op' },
    ],
    chart: { x: 't', xLabel: 'step', yLabel: 'amount', series: [{ label: 'signal', role: 'param', y: (t, v) => Math.sqrt((1 - v.beta) ** t) }, { label: 'noise', role: 'op', dashed: true, y: (t, v) => Math.sqrt(1 - (1 - v.beta) ** t) }], yMin: 0, yMax: 1 },
    insight: () => 'Training teaches a network to undo one small noising step. Generation runs this film backwards: start from pure noise and remove a little at each step until an image appears.',
  },
};

function kept(k: number, dec: number): number {
  let top = 0;
  let all = 0;
  for (let i = 0; i < 40; i++) {
    const s2 = dec ** (2 * i);
    all += s2;
    if (i < k) top += s2;
  }
  return top / all;
}
function minima(c: number): number {
  let count = 0;
  const f = (x: number) => x * x + c * Math.sin(3 * x);
  for (let i = 1; i < 600; i++) {
    const x = -3 + (6 * i) / 600;
    const h = 6 / 600;
    if (f(x) < f(x - h) && f(x) < f(x + h)) count++;
  }
  return count;
}
function bump(x: number, c: number, w: number): number {
  return (relu(x - (c - w)) - 2 * relu(x - c) + relu(x - (c + w))) / w;
}
function att(s: number, d: number): number {
  const e = Math.exp(s / Math.sqrt(d));
  return e / (e + 3);
}
function soft(z: number[], T: number): number[] {
  const e = z.map((x) => Math.exp(x / T));
  const t = e.reduce((a, b) => a + b, 0);
  return e.map((x) => x / t);
}
