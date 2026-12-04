import type { LabSpec } from './types.ts';
import { n0, n1, n2, pct } from './labs1.ts';

// Labs for applied practice (11), ML engineering (12), agents (13) and two data basics.

const money = (v: number) => (v < 0 ? '−£' : '£') + Math.abs(Math.round(v)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');

export const labs4: Record<string, LabSpec> = {
  'data-types': {
    title: '// one-hot columns for a category',
    params: [{ k: 'k', label: 'number of categories', min: 2, max: 30, step: 1, init: 6, role: 'hyper', show: n0 }],
    numbers: (v) => [[n0(v.k), 'hyper'], [' categories → ', 'plain'], [n0(v.k - 1), 'param'], [' columns + a baseline', 'plain']],
    outputs: (v) => [
      { label: 'columns for a model with an intercept', value: v.k - 1, dp: 0, role: 'param' },
      { label: 'if you wrongly used a single 1…k code', value: 1, dp: 0, role: 'op' },
    ],
    chart: { x: 'k', xLabel: 'categories', yLabel: 'columns', series: [{ label: 'one-hot (k − 1)', role: 'param', y: (k) => k - 1 }, { label: 'one numeric code', role: 'op', dashed: true, y: () => 1 }], yMin: 0 },
    insight: () => 'A single number code tells the model that genre 4 is "twice" genre 2. One-hot gives each category its own column, so no false order is implied.',
  },
  'visualising-data': {
    title: '// how a cut-off axis exaggerates',
    params: [
      { k: 'base', label: 'where the y-axis starts', min: 0, max: 95, step: 1, init: 90, role: 'op', show: n0 },
      { k: 'b', label: 'second bar’s value (first is 92)', min: 92, max: 100, step: 0.5, init: 96, role: 'hyper', show: n1 },
    ],
    numbers: (v) => [['looks ', 'plain'], [n1((v.b - v.base) / (92 - v.base)), 'param'], ['× bigger; really ', 'plain'], [n2(v.b / 92), 'gradient'], ['×', 'plain']],
    outputs: (v) => [
      { label: 'apparent ratio of bar lengths', value: (v.b - v.base) / Math.max(0.01, 92 - v.base), dp: 2, role: 'param' },
      { label: 'real ratio', value: v.b / 92, dp: 3, role: 'gradient' },
    ],
    chart: { x: 'base', xLabel: 'axis start', yLabel: 'apparent ratio', series: [{ label: 'how much bigger it looks', role: 'param', y: (s, v) => (v.b - s) / Math.max(0.01, 92 - s) }], yMin: 0, yMax: 10, ref: { y: (v) => v.b / 92, label: 'truth' } },
    insight: () => 'We judge bars by length, so bars must start at zero. A line chart, judged by position, can safely zoom in.',
  },
  'problem-framing': {
    title: '// is the churn model worth it?',
    params: [
      { k: 'found', label: 'extra churners correctly flagged', min: 0, max: 3000, step: 50, init: 1000, role: 'hyper', show: n0 },
      { k: 'wasted', label: 'offers sent to people who’d stay anyway', min: 0, max: 10000, step: 100, init: 4000, role: 'op', show: n0 },
      { k: 'save', label: 'share of flagged churners the offer saves', min: 0.05, max: 1, step: 0.05, init: 0.5, role: 'gradient', show: pct },
    ],
    numbers: (v) => [['value = ', 'plain'], [n0(v.found), 'hyper'], ['×', 'op'], [n2(v.save), 'gradient'], ['×£60 − ', 'plain'], [n0(v.found + v.wasted), 'op'], ['×£5 = ', 'plain'], [money(v.found * v.save * 60 - (v.found + v.wasted) * 5), 'param']],
    outputs: (v) => [{ label: 'net value per campaign (£k)', value: (v.found * v.save * 60 - (v.found + v.wasted) * 5) / 1000, dp: 1, role: 'param' }],
    chart: { x: 'save', xLabel: 'offer success rate', yLabel: 'net value', series: [{ label: 'net value', role: 'param', y: (s, v) => v.found * s * 60 - (v.found + v.wasted) * 5 }], ref: { y: 0, label: 'break even' } },
    insight: () => 'A retained customer is worth £60 and an offer costs £5 (illustrative). Framing the decision this way shows which lever matters most, often the offer itself rather than the model’s accuracy.',
  },
  goodhart: {
    title: '// optimising a noisy proxy',
    params: [
      { k: 'noise', label: 'how noisy the proxy is (× real signal)', min: 0, max: 3, step: 0.1, init: 1, role: 'op', show: n1 },
      { k: 'top', label: 'pick the top share by proxy', min: 0.01, max: 0.5, step: 0.01, init: 0.05, role: 'hyper', show: pct },
    ],
    numbers: (v) => [['real ÷ apparent = 1 ÷ (1 + ', 'plain'], [n1(v.noise), 'op'], ['²) = ', 'plain'], [pct(1 / (1 + v.noise * v.noise)), 'param']],
    outputs: (v) => {
      const z = zTop(v.top);
      return [
        { label: 'proxy score of what you picked (SDs)', value: z * Math.sqrt(1 + v.noise * v.noise), dp: 2, role: 'hyper' },
        { label: 'real value of what you picked (SDs)', value: z / Math.sqrt(1 + v.noise * v.noise), dp: 2, role: 'param' },
      ];
    },
    chart: { x: 'noise', xLabel: 'proxy noise', yLabel: 'real share of gain', series: [{ label: 'real ÷ apparent', role: 'param', y: (n) => 1 / (1 + n * n) }], yMin: 0, yMax: 1 },
    insight: () => 'The harder you select on a noisy proxy, the more of what you pick is selected for noise rather than value. When the measure becomes the target, it stops being a good measure.',
  },
  'missing-data': {
    title: '// rows left after dropping incomplete ones',
    params: [
      { k: 'p', label: 'chance each value is missing', min: 0, max: 0.3, step: 0.01, init: 0.05, role: 'op', show: pct },
      { k: 'k', label: 'number of columns', min: 1, max: 60, step: 1, init: 20, role: 'hyper', show: n0 },
    ],
    numbers: (v) => [['(1 − ', 'plain'], [n2(v.p), 'op'], [')^', 'plain'], [n0(v.k), 'hyper'], [' = ', 'plain'], [pct((1 - v.p) ** v.k, 1), 'param']],
    outputs: (v) => [{ label: 'rows with nothing missing', value: (1 - v.p) ** v.k * 100, dp: 1, suffix: '%', role: 'param' }],
    chart: { x: 'k', xLabel: 'columns', yLabel: 'complete rows', series: [{ label: 'complete-case share', role: 'param', y: (k, v) => (1 - v.p) ** k }], yMin: 0, yMax: 1 },
    insight: () => 'Small per-column gaps compound across columns. And if values are missing for a reason linked to the outcome, dropping rows biases the result as well as shrinking it.',
  },
  'feature-engineering': {
    title: '// target encoding with shrinkage',
    params: [
      { k: 'n', label: 'rows in this category', min: 1, max: 500, step: 1, init: 8, role: 'hyper', show: n0 },
      { k: 'rate', label: 'churn rate seen in this category', min: 0, max: 1, step: 0.01, init: 0.75, role: 'gradient', show: pct },
      { k: 'k', label: 'smoothing strength k', min: 0, max: 100, step: 1, init: 20, role: 'op', show: n0 },
    ],
    numbers: (v) => [['(', 'plain'], [n0(v.n), 'hyper'], ['×', 'op'], [n2(v.rate), 'gradient'], [' + ', 'op'], [n0(v.k), 'op'], ['×0.20) ÷ ', 'plain'], [n0(v.n + v.k), 'plain'], [' = ', 'plain'], [n2((v.n * v.rate + v.k * 0.2) / (v.n + v.k)), 'param']],
    outputs: (v) => [{ label: 'encoded value', value: (v.n * v.rate + v.k * 0.2) / Math.max(1, v.n + v.k), dp: 3, role: 'param' }],
    chart: { x: 'n', xLabel: 'rows in category', yLabel: 'encoding', series: [{ label: 'shrunk encoding', role: 'param', y: (n, v) => (n * v.rate + v.k * 0.2) / (n + v.k) }, { label: 'raw rate', role: 'gradient', dashed: true, y: (_n, v) => v.rate }], yMin: 0, yMax: 1, ref: { y: 0.2, label: 'overall' } },
    insight: () => 'Rare categories are pulled towards the overall churn rate (20%), so a category with 8 rows can’t get an extreme value by luck.',
  },
  'survivorship-bias': {
    title: '// holes seen on returning planes',
    params: [
      { k: 'hit', label: 'share of hits that strike the engine', min: 0.05, max: 0.5, step: 0.01, init: 0.25, role: 'hyper', show: pct },
      { k: 'surv', label: 'chance a plane survives an engine hit', min: 0, max: 1, step: 0.05, init: 0.2, role: 'op', show: pct },
    ],
    numbers: (v) => [['engine holes seen = ', 'plain'], [n2(v.hit), 'hyper'], ['×', 'op'], [n2(v.surv), 'op'], [' ÷ (… + ', 'plain'], [n2(1 - v.hit), 'hyper'], ['×0.9) = ', 'plain'], [pct(seen(v.hit, v.surv), 1), 'param']],
    outputs: (v) => [
      { label: 'engine share of all hits', value: v.hit * 100, dp: 0, suffix: '%', role: 'hyper' },
      { label: 'engine share of holes on returning planes', value: seen(v.hit, v.surv) * 100, dp: 1, suffix: '%', role: 'param' },
    ],
    chart: { x: 'surv', xLabel: 'survival after engine hit', yLabel: 'engine share seen', series: [{ label: 'seen on survivors', role: 'param', y: (s, v) => seen(v.hit, s) }, { label: 'true share of hits', role: 'hyper', dashed: true, y: (_s, v) => v.hit }], yMin: 0, yMax: 0.6 },
    insight: () => 'Planes hit elsewhere return 90% of the time. The deadlier engine hits are, the fewer engine holes you see on survivors: absence of evidence is the evidence.',
  },
  'experiment-design': {
    title: '// CUPED: using last month to cut noise',
    params: [{ k: 'r', label: 'correlation of pre- and post-period metric', min: 0, max: 0.95, step: 0.05, init: 0.7, role: 'hyper', show: n2 }],
    numbers: (v) => [['variance × (1 − ', 'plain'], [n2(v.r), 'hyper'], ['²) = ', 'plain'], [pct(1 - v.r * v.r), 'param']],
    outputs: (v) => [
      { label: 'variance left', value: (1 - v.r * v.r) * 100, dp: 0, suffix: '%', role: 'param' },
      { label: 'sample needed (vs without)', value: (1 - v.r * v.r) * 100, dp: 0, suffix: '%', role: 'gradient' },
    ],
    chart: { x: 'r', xLabel: 'correlation', yLabel: 'sample needed', series: [{ label: 'share of original sample', role: 'param', y: (r) => 1 - r * r }], yMin: 0, yMax: 1 },
    insight: () => 'Subtracting what each user’s history already predicts removes noise that has nothing to do with the treatment. Strong pre/post correlation can halve the test length.',
  },
  drift: {
    title: '// population stability index for two bins',
    params: [
      { k: 'e', label: 'training share in bin 1', min: 0.05, max: 0.95, step: 0.05, init: 0.5, role: 'gradient', show: pct },
      { k: 'a', label: 'today’s share in bin 1', min: 0.05, max: 0.95, step: 0.05, init: 0.7, role: 'hyper', show: pct },
    ],
    numbers: (v) => [['PSI = ', 'plain'], [n2(psi(v.a, v.e)), 'param']],
    outputs: (v) => [{ label: 'PSI', value: psi(v.a, v.e), dp: 3, role: 'param' }],
    chart: { x: 'a', xLabel: 'today’s share', yLabel: 'PSI', series: [{ label: 'PSI', role: 'param', y: (a, v) => psi(a, v.e) }], yMin: 0, yMax: 1, ref: { y: 0.25, label: 'investigate' } },
    insight: (v) => (psi(v.a, v.e) < 0.1 ? 'Below 0.1: stable.' : psi(v.a, v.e) < 0.25 ? 'Between 0.1 and 0.25: worth watching.' : 'Above 0.25: the inputs have shifted a lot; check the model’s live performance.'),
  },
  fairness: {
    title: '// selection rates for two groups',
    params: [
      { k: 'a', label: 'selection rate, group A', min: 0.05, max: 0.9, step: 0.01, init: 0.5, role: 'hyper', show: pct },
      { k: 'b', label: 'selection rate, group B', min: 0.05, max: 0.9, step: 0.01, init: 0.3, role: 'gradient', show: pct },
    ],
    numbers: (v) => [['ratio = ', 'plain'], [pct(Math.min(v.a, v.b)), 'gradient'], [' ÷ ', 'op'], [pct(Math.max(v.a, v.b)), 'hyper'], [' = ', 'plain'], [n2(Math.min(v.a, v.b) / Math.max(v.a, v.b)), 'param']],
    outputs: (v) => [{ label: 'disparate impact ratio', value: Math.min(v.a, v.b) / Math.max(v.a, v.b), dp: 2, role: 'param' }],
    chart: { x: 'b', xLabel: 'group B rate', yLabel: 'ratio', series: [{ label: 'lower ÷ higher', role: 'param', y: (b, v) => Math.min(v.a, b) / Math.max(v.a, b) }], yMin: 0, yMax: 1, ref: { y: 0.8, label: 'four-fifths' } },
    insight: () => 'Below 0.8 is a common red flag, not a verdict. Different fairness definitions can’t all hold at once when base rates differ, so choose the one that fits the decision.',
  },
  'communicating-uncertainty': {
    title: '// turning a standard error into a range',
    params: [
      { k: 'est', label: 'estimate (millions)', min: 0.5, max: 3, step: 0.1, init: 1.4, role: 'param', show: n1 },
      { k: 'se', label: 'standard error (millions)', min: 0.05, max: 1, step: 0.05, init: 0.35, role: 'op', show: n2 },
      { k: 'cov', label: 'how sure you want to be', min: 0.5, max: 0.95, step: 0.05, init: 0.8, role: 'hyper', show: pct },
    ],
    numbers: (v) => [['about ', 'plain'], [n1(v.est), 'param'], ['m, likely ', 'plain'], [n1(Math.max(0, v.est - zc(v.cov) * v.se)), 'op'], ['–', 'plain'], [n1(v.est + zc(v.cov) * v.se), 'op'], ['m', 'plain']],
    outputs: (v) => [
      { label: 'low end', value: Math.max(0, v.est - zc(v.cov) * v.se), dp: 2, role: 'op' },
      { label: 'high end', value: v.est + zc(v.cov) * v.se, dp: 2, role: 'op' },
    ],
    chart: { x: 'cov', xLabel: 'confidence', yLabel: 'range width', series: [{ label: 'width of the range', role: 'param', y: (c, v) => 2 * zc(c) * v.se }], yMin: 0 },
    insight: () => 'A single number hides the spread. "About X, likely between A and B" lets people plan for the downside and the upside.',
  },
  'when-not-ml': {
    title: '// does the model beat the simple rule?',
    params: [
      { k: 'rule', label: 'value captured by a simple rule', min: 0, max: 1, step: 0.05, init: 0.8, role: 'gradient', show: pct },
      { k: 'cost', label: 'model’s yearly cost ÷ total value at stake', min: 0, max: 0.5, step: 0.01, init: 0.1, role: 'op', show: pct },
    ],
    numbers: (v) => [['model gain = (1 − ', 'plain'], [n2(v.rule), 'gradient'], [') × 0.8 − ', 'plain'], [n2(v.cost), 'op'], [' = ', 'plain'], [n2((1 - v.rule) * 0.8 - v.cost), 'param']],
    outputs: (v) => [{ label: 'extra value from the model (share of total)', value: ((1 - v.rule) * 0.8 - v.cost) * 100, dp: 1, suffix: '%', role: 'param' }],
    chart: { x: 'rule', xLabel: 'value of the simple rule', yLabel: 'model’s net gain', series: [{ label: 'net gain of the model', role: 'param', y: (r, v) => (1 - r) * 0.8 - v.cost }], ref: { y: 0, label: 'not worth it' } },
    insight: () => 'Assume the model captures 80% of whatever the rule misses. When a rule already gets most of the value, the model’s running costs can easily outweigh what’s left.',
  },
  sql: {
    title: '// join fan-out inflates totals',
    params: [
      { k: 'sess', label: 'sessions per user', min: 1, max: 20, step: 1, init: 3, role: 'op', show: n0 },
      { k: 'users', label: 'users', min: 1, max: 1000, step: 1, init: 100, role: 'hyper', show: n0 },
    ],
    numbers: (v) => [['SUM(revenue) = ', 'plain'], [n0(v.users), 'hyper'], [' × £10 × ', 'plain'], [n0(v.sess), 'op'], [' = ', 'plain'], [money(v.users * 10 * v.sess), 'param']],
    outputs: (v) => [
      { label: 'rows after the join', value: v.users * v.sess, dp: 0 },
      { label: 'reported revenue (£k)', value: (v.users * 10 * v.sess) / 1000, dp: 2, role: 'param' },
      { label: 'true revenue (£k)', value: (v.users * 10) / 1000, dp: 2, role: 'gradient' },
    ],
    chart: { x: 'sess', xLabel: 'sessions per user', yLabel: 'reported ÷ true', series: [{ label: 'inflation', role: 'param', y: (s) => s }], yMin: 0 },
    insight: () => 'Each user row is repeated once per session, so summing a user-level column counts it that many times. Aggregate to one row per user before joining.',
  },
  'data-modelling': {
    title: '// summing an attribute at the wrong grain',
    params: [{ k: 'days', label: 'days a user was active this month', min: 1, max: 31, step: 1, init: 20, role: 'op', show: n0 }],
    numbers: (v) => [['plan price counted ', 'plain'], [n0(v.days), 'op'], [' times = ', 'plain'], [money(v.days * 9.99), 'param']],
    outputs: (v) => [
      { label: 'sum over daily rows', value: v.days * 9.99, dp: 2, role: 'param' },
      { label: 'correct monthly price', value: 9.99, dp: 2, role: 'gradient' },
    ],
    chart: { x: 'days', xLabel: 'active days', yLabel: 'over-count', series: [{ label: 'reported ÷ true', role: 'param', y: (d) => d }], yMin: 0 },
    insight: () => 'The table’s grain is one row per user per day, so a per-user attribute repeats on every row. Keep facts at their grain and look attributes up from a user dimension.',
  },
  pipelines: {
    title: '// chance the nightly pipeline completes',
    params: [
      { k: 'p', label: 'each step’s success rate', min: 0.9, max: 0.9999, step: 0.0005, init: 0.99, role: 'hyper', show: (x) => pct(x, 2) },
      { k: 'n', label: 'steps', min: 1, max: 50, step: 1, init: 10, role: 'gradient', show: n0 },
    ],
    numbers: (v) => [[(v.p).toFixed(4), 'hyper'], ['^', 'op'], [n0(v.n), 'gradient'], [' = ', 'plain'], [pct(v.p ** v.n, 1), 'param']],
    outputs: (v) => [
      { label: 'nights it completes', value: v.p ** v.n * 100, dp: 1, suffix: '%', role: 'param' },
      { label: 'failures per month', value: 30 * (1 - v.p ** v.n), dp: 1, role: 'op' },
    ],
    chart: { x: 'n', xLabel: 'steps', yLabel: 'completion', series: [{ label: 'pⁿ', role: 'param', y: (n, v) => v.p ** n }], yMin: 0, yMax: 1 },
    insight: () => 'Reliability multiplies along a chain. Retries for flaky steps and alerts for real failures matter more as pipelines grow.',
  },
  'data-quality': {
    title: '// is today’s row count normal?',
    params: [
      { k: 'mean', label: 'usual daily rows (thousands)', min: 10, max: 500, step: 10, init: 100, role: 'gradient', show: n0 },
      { k: 'today', label: 'today’s rows (thousands)', min: 10, max: 600, step: 1, init: 105, role: 'hyper', show: n0 },
      { k: 'sd', label: 'usual day-to-day SD (thousands)', min: 0.5, max: 30, step: 0.5, init: 3, role: 'op', show: n1 },
    ],
    numbers: (v) => [['z = (', 'plain'], [n0(v.today), 'hyper'], [' − ', 'op'], [n0(v.mean), 'gradient'], [') ÷ ', 'op'], [n1(v.sd), 'op'], [' = ', 'plain'], [n1((v.today - v.mean) / v.sd), 'param']],
    outputs: (v) => [{ label: 'how unusual (SDs)', value: (v.today - v.mean) / v.sd, dp: 1, role: 'param' }],
    chart: { x: 'today', xLabel: 'today’s rows', yLabel: '|z|', series: [{ label: '|z|', role: 'param', y: (t, v) => Math.abs((t - v.mean) / v.sd) }], yMin: 0, yMax: 20, ref: { y: 4, label: 'alert' } },
    insight: (v) => (Math.abs((v.today - v.mean) / v.sd) > 4 ? 'Far outside normal: likely duplicated or missing events. Stop the pipeline before dashboards use it.' : 'Within the normal range for this table.'),
  },
  warehouses: {
    title: '// data read by a one-column query',
    params: [
      { k: 'cols', label: 'columns in the table', min: 2, max: 300, step: 1, init: 100, role: 'hyper', show: n0 },
      { k: 'used', label: 'columns the query needs', min: 1, max: 20, step: 1, init: 2, role: 'gradient', show: n0 },
    ],
    numbers: (v) => [['columnar reads ', 'plain'], [n0(Math.min(v.used, v.cols)), 'gradient'], [' ÷ ', 'op'], [n0(v.cols), 'hyper'], [' = ', 'plain'], [pct(Math.min(v.used, v.cols) / v.cols, 1), 'param']],
    outputs: (v) => [
      { label: 'share read (column storage)', value: (Math.min(v.used, v.cols) / v.cols) * 100, dp: 1, suffix: '%', role: 'param' },
      { label: 'share read (row storage)', value: 100, dp: 0, suffix: '%', role: 'op' },
    ],
    chart: { x: 'cols', xLabel: 'table width', yLabel: 'share read', series: [{ label: 'columnar', role: 'param', y: (c, v) => Math.min(v.used, c) / c }], yMin: 0, yMax: 1 },
    insight: () => 'Analytics queries touch a few columns of wide tables. Column storage reads only those, and compresses them well, which is why warehouses are fast for this.',
  },
  spark: {
    title: '// a skewed key slows the whole job',
    params: [
      { k: 'w', label: 'workers', min: 2, max: 200, step: 1, init: 50, role: 'hyper', show: n0 },
      { k: 'hot', label: 'share of rows with the hottest key', min: 0, max: 0.5, step: 0.01, init: 0.2, role: 'op', show: pct },
    ],
    numbers: (v) => [['run time ∝ max(1/', 'plain'], [n0(v.w), 'hyper'], [', ', 'plain'], [n2(v.hot), 'op'], [') = ', 'plain'], [n2(Math.max(1 / v.w, v.hot) * v.w), 'param'], ['× ideal', 'plain']],
    outputs: (v) => [{ label: 'slower than a perfect split by', value: Math.max(1 / v.w, v.hot) * v.w, dp: 1, suffix: '×', role: 'param' }],
    chart: { x: 'w', xLabel: 'workers', yLabel: 'slowdown', series: [{ label: 'vs perfect split', role: 'param', y: (w, v) => Math.max(1 / w, v.hot) * w }], yMin: 0 },
    insight: () => 'One worker gets the whole hot key while others finish and wait. Adding workers doesn’t help; salting the hot key into several sub-keys does.',
  },
  reproducibility: {
    title: '// how many runs differ without a fixed seed?',
    params: [
      { k: 'sd', label: 'score spread between random seeds', min: 0, max: 0.03, step: 0.001, init: 0.008, role: 'op', show: (x) => x.toFixed(3) },
      { k: 'gain', label: 'claimed improvement', min: 0, max: 0.05, step: 0.001, init: 0.01, role: 'hyper', show: (x) => x.toFixed(3) },
    ],
    numbers: (v) => [['gain ÷ seed noise = ', 'plain'], [v.gain.toFixed(3), 'hyper'], [' ÷ ', 'op'], [(v.sd * Math.SQRT2).toFixed(3), 'op'], [' = ', 'plain'], [n1(v.gain / Math.max(1e-6, v.sd * Math.SQRT2)), 'param']],
    outputs: (v) => [{ label: 'signal-to-noise of the improvement', value: v.gain / Math.max(1e-6, v.sd * Math.SQRT2), dp: 2, role: 'param' }],
    chart: { x: 'sd', xLabel: 'seed-to-seed spread', yLabel: 'signal ÷ noise', series: [{ label: 'gain ÷ noise', role: 'param', y: (s, v) => v.gain / Math.max(1e-6, s * Math.SQRT2) }], yMin: 0, yMax: 10, ref: { y: 2, label: 'convincing' } },
    insight: () => 'If rerunning with another seed moves the score as much as your "improvement", you can’t tell them apart. Fix seeds, record versions, and compare over several runs.',
  },
  'feature-stores': {
    title: '// a "latest value" join leaks the future',
    params: [{ k: 'lag', label: 'days between prediction date and feature snapshot', min: -30, max: 30, step: 1, init: 7, role: 'op', show: n0 }],
    numbers: (v) => [[v.lag > 0 ? `uses ${n0(v.lag)} days of the future` : 'uses only the past', v.lag > 0 ? 'op' : 'gradient']],
    outputs: (v) => [
      { label: 'days of future information', value: Math.max(0, v.lag), dp: 0, role: 'op' },
      { label: 'validation AUC (illustrative)', value: Math.min(0.99, 0.72 + 0.01 * Math.max(0, v.lag)), dp: 2, role: 'param' },
    ],
    chart: { x: 'lag', xLabel: 'snapshot after prediction date', yLabel: 'validation AUC', series: [{ label: 'validation AUC', role: 'param', y: (l) => Math.min(0.99, 0.72 + 0.01 * Math.max(0, l)) }, { label: 'live AUC', role: 'gradient', dashed: true, y: () => 0.72 }], yMin: 0.6, yMax: 1 },
    insight: () => 'Joining today’s feature values onto last month’s labels lets the model peek ahead. Point-in-time joins use only values known at each prediction date, so validation matches live.',
  },
  serving: {
    title: '// requests in flight (Little’s law)',
    params: [
      { k: 'rps', label: 'requests per second', min: 10, max: 5000, step: 10, init: 1000, role: 'hyper', show: n0 },
      { k: 'lat', label: 'latency (ms)', min: 5, max: 1000, step: 5, init: 100, role: 'gradient', show: n0 },
    ],
    numbers: (v) => [[n0(v.rps), 'hyper'], [' × ', 'op'], [n2(v.lat / 1000), 'gradient'], ['s = ', 'plain'], [n0((v.rps * v.lat) / 1000), 'param']],
    outputs: (v) => [{ label: 'concurrent requests', value: (v.rps * v.lat) / 1000, dp: 0, role: 'param' }],
    chart: { x: 'lat', xLabel: 'latency (ms)', yLabel: 'in flight', series: [{ label: 'concurrency', role: 'param', y: (l, v) => (v.rps * l) / 1000 }], yMin: 0 },
    insight: () => 'Halve the latency and you halve the capacity you need. That’s why smaller or cached models can be cheaper to serve as well as faster.',
  },
  'ci-cd-ml': {
    title: '// is the new model really better?',
    params: [
      { k: 'wins', label: 'cases only the new model gets right', min: 0, max: 200, step: 1, init: 60, role: 'gradient', show: n0 },
      { k: 'losses', label: 'cases only the old model gets right', min: 0, max: 200, step: 1, init: 40, role: 'op', show: n0 },
    ],
    numbers: (v) => [['z = (', 'plain'], [n0(v.wins), 'gradient'], [' − ', 'op'], [n0(v.losses), 'op'], [') ÷ √', 'plain'], [n0(v.wins + v.losses), 'plain'], [' = ', 'plain'], [n2((v.wins - v.losses) / Math.sqrt(Math.max(1, v.wins + v.losses))), 'param']],
    outputs: (v) => [{ label: 'McNemar z', value: (v.wins - v.losses) / Math.sqrt(Math.max(1, v.wins + v.losses)), dp: 2, role: 'param' }],
    chart: { x: 'wins', xLabel: 'new-only wins', yLabel: 'z', series: [{ label: 'z', role: 'param', y: (w, v) => (w - v.losses) / Math.sqrt(Math.max(1, w + v.losses)) }], ref: { y: 1.96, label: 'significant' } },
    insight: () => 'Only the cases where the models disagree carry information. A release gate can require z above about 2 before promoting the new model.',
  },
  monitoring: {
    title: '// false alarms from many checks',
    params: [
      { k: 'metrics', label: 'metrics monitored', min: 1, max: 500, step: 1, init: 100, role: 'hyper', show: n0 },
      { k: 'z', label: 'alert threshold (SDs)', min: 2, max: 5, step: 0.1, init: 3, role: 'gradient', show: n1 },
    ],
    numbers: (v) => [['false alarms/day = ', 'plain'], [n0(v.metrics), 'hyper'], [' × 24 × ', 'plain'], [(2 * tail(v.z)).toFixed(4), 'gradient'], [' = ', 'plain'], [n1(v.metrics * 24 * 2 * tail(v.z)), 'param']],
    outputs: (v) => [{ label: 'false alarms per day (hourly checks)', value: v.metrics * 24 * 2 * tail(v.z), dp: 1, role: 'param' }],
    chart: { x: 'z', xLabel: 'threshold', yLabel: 'false alarms/day', series: [{ label: 'false alarms', role: 'param', y: (z, v) => v.metrics * 24 * 2 * tail(z) }], yMin: 0 },
    insight: () => 'Lots of metrics with loose thresholds bury real problems in noise, and people stop reading alerts. Monitor fewer, better-chosen metrics with stricter thresholds.',
  },
  retraining: {
    title: '// how often should you retrain?',
    params: [
      { k: 'C', label: 'cost of one retrain (£k)', min: 1, max: 50, step: 1, init: 8, role: 'op', show: n0 },
      { k: 'd', label: 'value lost per week of decay, growing weekly (£k)', min: 0.1, max: 5, step: 0.1, init: 1, role: 'hyper', show: n1 },
      { k: 'T', label: 'retrain every T weeks', min: 1, max: 26, step: 1, init: 4, role: 'gradient', show: n0 },
    ],
    numbers: (v) => [['weekly cost = ', 'plain'], [n0(v.C), 'op'], ['/', 'op'], [n0(v.T), 'gradient'], [' + ', 'op'], [n1(v.d), 'hyper'], ['×', 'op'], [n0(v.T), 'gradient'], ['/2 = ', 'plain'], [n1(v.C / v.T + (v.d * v.T) / 2), 'param']],
    outputs: (v) => [
      { label: 'average weekly cost (£k)', value: v.C / v.T + (v.d * v.T) / 2, dp: 2, role: 'param' },
      { label: 'best interval √(2C/d) (weeks)', value: Math.sqrt((2 * v.C) / v.d), dp: 1, role: 'gradient' },
    ],
    chart: { x: 'T', xLabel: 'weeks between retrains', yLabel: 'weekly cost', series: [{ label: 'total', role: 'param', y: (T, v) => v.C / T + (v.d * T) / 2 }], yMin: 0 },
    insight: () => 'Retraining often costs effort; retraining rarely lets performance decay. The sweet spot balances the two. Faster drift means retrain more often.',
  },
  'cost-latency': {
    title: '// cost per correct answer',
    params: [
      { k: 'c', label: 'cost per call (pence)', min: 0.1, max: 10, step: 0.1, init: 1, role: 'op', show: n1 },
      { k: 'acc', label: 'accuracy', min: 0.5, max: 0.99, step: 0.01, init: 0.8, role: 'gradient', show: pct },
    ],
    numbers: (v) => [[n1(v.c), 'op'], ['p ÷ ', 'plain'], [n2(v.acc), 'gradient'], [' = ', 'plain'], [n2(v.c / v.acc), 'param'], ['p', 'plain']],
    outputs: (v) => [{ label: 'cost per correct answer (pence)', value: v.c / v.acc, dp: 2, role: 'param' }],
    chart: { x: 'acc', xLabel: 'accuracy', yLabel: 'pence per success', series: [{ label: 'cost per success', role: 'param', y: (a, v) => v.c / a }], yMin: 0 },
    insight: () => 'A cheap model at 80% and a pricier one at 95% can be compared on cost per correct answer, then against what a correct answer is worth to you.',
  },
  'what-is-agent': {
    title: '// a loop that stops when done or out of budget',
    params: [
      { k: 'q', label: 'chance each loop finishes the task', min: 0.05, max: 0.9, step: 0.05, init: 0.3, role: 'gradient', show: pct },
      { k: 'k', label: 'step budget', min: 1, max: 30, step: 1, init: 8, role: 'hyper', show: n0 },
    ],
    numbers: (v) => [['P(done within budget) = 1 − (1 − ', 'plain'], [n2(v.q), 'gradient'], [')^', 'plain'], [n0(v.k), 'hyper'], [' = ', 'plain'], [pct(1 - (1 - v.q) ** v.k, 1), 'param']],
    outputs: (v) => [
      { label: 'finishes within the budget', value: (1 - (1 - v.q) ** v.k) * 100, dp: 1, suffix: '%', role: 'param' },
      { label: 'average loops needed', value: 1 / v.q, dp: 1 },
    ],
    chart: { x: 'k', xLabel: 'step budget', yLabel: 'success', series: [{ label: 'done within budget', role: 'param', y: (k, v) => 1 - (1 - v.q) ** k }], yMin: 0, yMax: 1 },
    insight: () => 'An agent keeps thinking, acting and observing until the goal is met or the budget runs out. The budget trades cost against the chance of finishing.',
  },
  prompting: {
    title: '// examples in the prompt (illustrative)',
    params: [{ k: 'k', label: 'labelled examples included', min: 0, max: 20, step: 1, init: 3, role: 'hyper', show: n0 }],
    numbers: (v) => [['accuracy ≈ 0.95 − 0.25 × 0.7^', 'plain'], [n0(v.k), 'hyper'], [' = ', 'plain'], [pct(0.95 - 0.25 * 0.7 ** v.k), 'param']],
    outputs: (v) => [{ label: 'tagging accuracy', value: (0.95 - 0.25 * 0.7 ** v.k) * 100, dp: 1, suffix: '%', role: 'param' }],
    chart: { x: 'k', xLabel: 'examples', yLabel: 'accuracy', series: [{ label: 'accuracy', role: 'param', y: (k) => 0.95 - 0.25 * 0.7 ** k }], yMin: 0.6, yMax: 1 },
    insight: () => 'A typical pattern, not a law: the first few good examples help a lot, then returns diminish. Measure it on your own eval set rather than assuming.',
  },
  'tool-use': {
    title: '// answering from memory vs with a tool',
    params: [
      { k: 'mem', label: 'accuracy recalling a figure from memory', min: 0.3, max: 0.99, step: 0.01, init: 0.7, role: 'op', show: pct },
      { k: 'call', label: 'accuracy choosing the right tool call', min: 0.5, max: 0.999, step: 0.005, init: 0.97, role: 'gradient', show: (x) => pct(x, 1) },
      { k: 'n', label: 'figures in one answer', min: 1, max: 10, step: 1, init: 3, role: 'hyper', show: n0 },
    ],
    numbers: (v) => [['all right: ', 'plain'], [pct(v.mem ** v.n), 'op'], [' vs ', 'plain'], [pct(v.call ** v.n), 'gradient']],
    outputs: (v) => [
      { label: 'answer fully right, from memory', value: v.mem ** v.n * 100, dp: 1, suffix: '%', role: 'op' },
      { label: 'answer fully right, with tools', value: v.call ** v.n * 100, dp: 1, suffix: '%', role: 'gradient' },
    ],
    chart: { x: 'n', xLabel: 'figures needed', yLabel: 'fully right', series: [{ label: 'with tools', role: 'gradient', y: (n, v) => v.call ** n }, { label: 'from memory', role: 'op', dashed: true, y: (n, v) => v.mem ** n }], yMin: 0, yMax: 1 },
    insight: () => 'Tools return exact values, so the model only has to choose the right call. The more figures an answer needs, the bigger the advantage.',
  },
  rag: {
    title: '// retrieval caps answer quality',
    params: [
      { k: 'r', label: 'chance the right passage is retrieved', min: 0.1, max: 1, step: 0.01, init: 0.7, role: 'hyper', show: pct },
      { k: 'a', label: 'chance the model answers right given it', min: 0.5, max: 1, step: 0.01, init: 0.95, role: 'gradient', show: pct },
    ],
    numbers: (v) => [['accuracy ≤ ', 'plain'], [n2(v.r), 'hyper'], [' × ', 'op'], [n2(v.a), 'gradient'], [' = ', 'plain'], [pct(v.r * v.a), 'param']],
    outputs: (v) => [{ label: 'answer accuracy (at most)', value: v.r * v.a * 100, dp: 1, suffix: '%', role: 'param' }],
    chart: { x: 'r', xLabel: 'retrieval recall', yLabel: 'accuracy', series: [{ label: 'r × a', role: 'param', y: (r, v) => r * v.a }], yMin: 0, yMax: 1 },
    insight: () => 'If the right text never reaches the prompt, the best model can’t use it. Improving retrieval usually beats swapping in a bigger model.',
  },
  'vector-search': {
    title: '// exact vs approximate search effort',
    params: [{ k: 'N', label: 'chunks in the index (thousands)', min: 1, max: 10000, step: 1, init: 1000, role: 'hyper', show: n0 }],
    numbers: (v) => [['exact: ', 'plain'], [n0(v.N) + 'k', 'op'], ['   approximate: ~', 'plain'], [n0(40 * Math.log2(v.N * 1000)), 'param'], [' comparisons', 'plain']],
    outputs: (v) => [
      { label: 'exact comparisons (thousands)', value: v.N, dp: 0, role: 'op' },
      { label: 'approximate (graph index, roughly)', value: 40 * Math.log2(v.N * 1000), dp: 0, role: 'param' },
    ],
    chart: { x: 'N', xLabel: 'index size (thousands)', yLabel: 'comparisons (log₁₀)', series: [{ label: 'exact', role: 'op', y: (n) => Math.log10(n * 1000) }, { label: 'approximate', role: 'param', dashed: true, y: (n) => Math.log10(40 * Math.log2(n * 1000)) }], yMin: 0 },
    insight: () => 'Comparing a query with every chunk grows with the index. Approximate indexes hop through a graph of neighbours, so effort grows roughly with log N, at the cost of occasionally missing a match.',
  },
  'agent-loops': {
    title: '// how often a step limit cuts the agent off',
    params: [
      { k: 'q', label: 'chance each loop finishes', min: 0.05, max: 0.9, step: 0.05, init: 0.2, role: 'gradient', show: pct },
      { k: 'k', label: 'step limit', min: 1, max: 40, step: 1, init: 10, role: 'hyper', show: n0 },
    ],
    numbers: (v) => [['P(cut off) = (1 − ', 'plain'], [n2(v.q), 'gradient'], [')^', 'plain'], [n0(v.k), 'hyper'], [' = ', 'plain'], [pct((1 - v.q) ** v.k, 1), 'param']],
    outputs: (v) => [
      { label: 'tasks cut off by the limit', value: (1 - v.q) ** v.k * 100, dp: 1, suffix: '%', role: 'param' },
      { label: 'average loops when it finishes', value: avgLoops(v.q, v.k), dp: 1 },
    ],
    chart: { x: 'k', xLabel: 'step limit', yLabel: 'cut off', series: [{ label: 'P(cut off)', role: 'param', y: (k, v) => (1 - v.q) ** k }], yMin: 0, yMax: 1 },
    insight: () => 'A higher limit cuts off fewer tasks but lets stuck agents burn more steps. Pick it from what a failure costs versus what extra steps cost.',
  },
  'agent-memory': {
    title: '// a memory only helps if it’s retrieved',
    params: [
      { k: 'rec', label: 'chance the relevant memory is retrieved', min: 0, max: 1, step: 0.05, init: 0.6, role: 'hyper', show: pct },
      { k: 'stale', label: 'share of stored memories that are out of date', min: 0, max: 0.5, step: 0.05, init: 0.1, role: 'op', show: pct },
    ],
    numbers: (v) => [['useful = ', 'plain'], [n2(v.rec), 'hyper'], [' × (1 − ', 'plain'], [n2(v.stale), 'op'], [') = ', 'plain'], [pct(v.rec * (1 - v.stale)), 'param']],
    outputs: (v) => [
      { label: 'helpful memory used', value: v.rec * (1 - v.stale) * 100, dp: 0, suffix: '%', role: 'param' },
      { label: 'stale memory used (misleads)', value: v.rec * v.stale * 100, dp: 0, suffix: '%', role: 'op' },
    ],
    chart: { x: 'rec', xLabel: 'retrieval rate', yLabel: 'share', series: [{ label: 'helpful', role: 'param', y: (r, v) => r * (1 - v.stale) }, { label: 'misleading', role: 'op', dashed: true, y: (r, v) => r * v.stale }], yMin: 0, yMax: 1 },
    insight: () => 'Better retrieval brings back stale memories too. Letting users review, update and expire memories matters as much as storing them.',
  },
  'multi-agent': {
    title: '// speed-up from parallel agents (Amdahl’s law)',
    params: [
      { k: 'f', label: 'share of the work that can be split', min: 0, max: 1, step: 0.05, init: 0.8, role: 'hyper', show: pct },
      { k: 'k', label: 'agents', min: 1, max: 32, step: 1, init: 4, role: 'gradient', show: n0 },
    ],
    numbers: (v) => [['1 ÷ ((1 − ', 'plain'], [n2(v.f), 'hyper'], [') + ', 'plain'], [n2(v.f), 'hyper'], ['/', 'op'], [n0(v.k), 'gradient'], [') = ', 'plain'], [n2(1 / (1 - v.f + v.f / v.k)), 'param'], ['×', 'plain']],
    outputs: (v) => [
      { label: 'speed-up', value: 1 / (1 - v.f + v.f / v.k), dp: 2, suffix: '×', role: 'param' },
      { label: 'ceiling with endless agents', value: v.f < 1 ? 1 / (1 - v.f) : 99, dp: 1, suffix: '×' },
    ],
    chart: { x: 'k', xLabel: 'agents', yLabel: 'speed-up', series: [{ label: 'speed-up', role: 'param', y: (k, v) => 1 / (1 - v.f + v.f / k) }], yMin: 0 },
    insight: () => 'The part that can’t be split (planning, merging) caps the gain, before counting coordination overhead. More agents help less than you’d hope.',
  },
  'agent-evals': {
    title: '// margin of error on a pass rate',
    params: [
      { k: 'p', label: 'pass rate', min: 0.5, max: 0.99, step: 0.01, init: 0.8, role: 'gradient', show: pct },
      { k: 'n', label: 'eval cases', min: 20, max: 2000, step: 10, init: 100, role: 'hyper', show: n0 },
    ],
    numbers: (v) => [['± 1.96 × √(', 'plain'], [n2(v.p), 'gradient'], ['×', 'op'], [n2(1 - v.p), 'gradient'], [' ÷ ', 'op'], [n0(v.n), 'hyper'], [') = ± ', 'plain'], [pct(1.96 * Math.sqrt((v.p * (1 - v.p)) / v.n), 1), 'param']],
    outputs: (v) => [{ label: '95% margin', value: 1.96 * Math.sqrt((v.p * (1 - v.p)) / v.n) * 100, dp: 1, suffix: ' pts', role: 'param' }],
    chart: { x: 'n', xLabel: 'eval cases', yLabel: 'margin', series: [{ label: '95% margin', role: 'param', y: (n, v) => 1.96 * Math.sqrt((v.p * (1 - v.p)) / n) }], yMin: 0 },
    insight: () => 'Small eval sets can’t separate prompts that differ by a few points. Size the set for the smallest difference you care about.',
  },
  guardrails: {
    title: '// independent layers of defence',
    params: [
      { k: 'a', label: 'attack gets past the input filter', min: 0, max: 1, step: 0.05, init: 0.1, role: 'op', show: pct },
      { k: 'b', label: 'gets past the model’s judgement', min: 0, max: 1, step: 0.05, init: 0.2, role: 'op', show: pct },
      { k: 'c', label: 'gets past permissions or approval', min: 0, max: 1, step: 0.01, init: 0.05, role: 'op', show: pct },
    ],
    numbers: (v) => [[n2(v.a), 'op'], [' × ', 'op'], [n2(v.b), 'op'], [' × ', 'op'], [n2(v.c), 'op'], [' = ', 'plain'], [pct(v.a * v.b * v.c, 2), 'param']],
    outputs: (v) => [{ label: 'chance an attack causes harm', value: v.a * v.b * v.c * 100, dp: 3, suffix: '%', role: 'param' }],
    chart: { x: 'c', xLabel: 'permission layer leak rate', yLabel: 'harm chance', series: [{ label: 'harm', role: 'param', y: (c, v) => v.a * v.b * c }], yMin: 0 },
    insight: () => 'Independent layers multiply. Even a strong model benefits from tight permissions, because they limit what any slip can actually do.',
  },
  'agent-cost': {
    title: '// whole-task success over many steps',
    params: [
      { k: 'p', label: 'per-step success', min: 0.8, max: 0.999, step: 0.001, init: 0.95, role: 'hyper', show: (x) => pct(x, 1) },
      { k: 'n', label: 'steps', min: 1, max: 50, step: 1, init: 10, role: 'gradient', show: n0 },
      { k: 'retry', label: 'retry a failed step once? (1 = yes)', min: 0, max: 1, step: 1, init: 0, role: 'op', show: (x) => (x ? 'yes' : 'no') },
    ],
    numbers: (v) => {
      const p = v.retry ? 1 - (1 - v.p) ** 2 : v.p;
      return [[(p).toFixed(4), 'hyper'], ['^', 'op'], [n0(v.n), 'gradient'], [' = ', 'plain'], [pct(p ** v.n, 1), 'param']];
    },
    outputs: (v) => {
      const p = v.retry ? 1 - (1 - v.p) ** 2 : v.p;
      return [{ label: 'whole task succeeds', value: p ** v.n * 100, dp: 1, suffix: '%', role: 'param' }];
    },
    chart: { x: 'n', xLabel: 'steps', yLabel: 'success', series: [{ label: 'success', role: 'param', y: (n, v) => (v.retry ? 1 - (1 - v.p) ** 2 : v.p) ** n }], yMin: 0, yMax: 1 },
    insight: () => 'Reliability compounds downwards over long tasks. Detecting and retrying failed steps changes the picture dramatically.',
  },
  'agents-for-ds': {
    title: '// how much checking catches',
    params: [
      { k: 'acc', label: 'agent’s query is right', min: 0.5, max: 0.99, step: 0.01, init: 0.85, role: 'gradient', show: pct },
      { k: 'catch', label: 'share of wrong queries your check catches', min: 0, max: 1, step: 0.05, init: 0.8, role: 'hyper', show: pct },
    ],
    numbers: (v) => [['wrong answers reaching a decision = ', 'plain'], [pct(1 - v.acc), 'op'], [' × ', 'op'], [n2(1 - v.catch), 'hyper'], [' = ', 'plain'], [pct((1 - v.acc) * (1 - v.catch), 1), 'param']],
    outputs: (v) => [{ label: 'wrong answers that slip through', value: (1 - v.acc) * (1 - v.catch) * 100, dp: 1, suffix: '%', role: 'param' }],
    chart: { x: 'catch', xLabel: 'check catch rate', yLabel: 'slips through', series: [{ label: 'errors reaching decisions', role: 'param', y: (c, v) => (1 - v.acc) * (1 - c) }], yMin: 0 },
    insight: () => 'Your review is where most of the reliability comes from: checking joins, filters and metric definitions turns a decent agent into a trustworthy one.',
  },
};

function zTop(top: number): number {
  // expected z-score of the top share of a standard normal (inverse Mills ratio)
  let lo = -5;
  let hi = 5;
  const cdf = (x: number) => 0.5 * (1 + erf(x / Math.SQRT2));
  for (let i = 0; i < 60; i++) {
    const m = (lo + hi) / 2;
    if (1 - cdf(m) > top) lo = m;
    else hi = m;
  }
  const c = (lo + hi) / 2;
  return Math.exp(-0.5 * c * c) / Math.sqrt(2 * Math.PI) / top;
}
function erf(x: number): number {
  const t = 1 / (1 + 0.3275911 * Math.abs(x));
  const y = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
  return x >= 0 ? y : -y;
}
function tail(z: number): number {
  return 1 - 0.5 * (1 + erf(z / Math.SQRT2));
}
function zc(cov: number): number {
  let lo = 0;
  let hi = 5;
  for (let i = 0; i < 50; i++) {
    const m = (lo + hi) / 2;
    if (1 - 2 * tail(m) < cov) lo = m;
    else hi = m;
  }
  return (lo + hi) / 2;
}
function seen(hit: number, surv: number): number {
  const e = hit * surv;
  const o = (1 - hit) * 0.9;
  return e / (e + o);
}
function psi(a: number, e: number): number {
  return (a - e) * Math.log(a / e) + (1 - a - (1 - e)) * Math.log((1 - a) / (1 - e));
}
function avgLoops(q: number, k: number): number {
  let num = 0;
  let den = 0;
  for (let i = 1; i <= k; i++) {
    const p = (1 - q) ** (i - 1) * q;
    num += i * p;
    den += p;
  }
  return den > 0 ? num / den : 0;
}
