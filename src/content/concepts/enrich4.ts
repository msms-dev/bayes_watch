import type { Full } from './helpers.ts';
import { F, T } from './enrichKit.ts';

// Fourth batch: where a small calculation genuinely helps the intuition.
export const enrich4: Record<string, Full> = {
  'heavy-tails': {
    formula: F(
      [['top share', 'param', 's'], [' = ', 'plain'], ['Σ top k', 'hyper', 't'], [' ÷ ', 'op', 'div'], ['Σ all', 'gradient', 'a']],
      [
        ['t', 'total from the biggest few', 'hyper', 'E.g. the top 1% of titles.'],
        ['a', 'grand total', 'gradient', 'Everything.'],
        ['div', '÷', 'op', 'What share the giants take.'],
        ['s', 'concentration', 'param', 'In heavy-tailed data a tiny top slice holds most of the total, and the mean sits far above the median.'],
      ],
    ),
    tryIt: T(
      [['TOP TITLE', '50 hrs', 'hyper'], ['ALL 10 TITLES', '100 hrs', 'gradient']],
      [['50 ÷ 100 = 0.5: one title is half of everything.'], '0.5'],
      '1,000 titles total 10m viewing hours; the top 10 have 6m. The mean title has 10,000 hours, but the median has 800.',
      [['top-1% share =', 0.6, undefined, 'param'], ['mean ÷ median =', 12.5, undefined, 'param']],
      ['6m ÷ 10m.', '10,000 ÷ 800.'],
      '60%, and a mean 12.5 times the median.',
      'Report medians and percentiles; the mean describes almost no real title.',
    ),
  },
  'common-tests': {
    formula: F(
      [['t', 'param', 't'], [' = ', 'plain'], ['(x̄₁ − x̄₂)', 'hyper', 'd'], [' ÷ ', 'op', 'div'], ['SE', 'gradient', 'se']],
      [
        ['d', 'difference in means', 'hyper', 'The signal.'],
        ['se', 'standard error of the difference', 'gradient', 'The noise.'],
        ['div', '÷ · signal over noise', 'op', 'Every common test has this shape.'],
        ['t', 'test statistic', 'param', 'Beyond about ±2 is significant at 5% for decent sample sizes.'],
      ],
    ),
    tryIt: T(
      [['DIFFERENCE', '2', 'hyper'], ['SE', '1', 'gradient']],
      [['2 ÷ 1 = 2: borderline significant.'], 't = 2'],
      'The same 0.6-minute difference in two experiments: one with SE 0.25, one with SE 0.5.',
      [['t with SE 0.25 =', 2.4, undefined, 'param'], ['t with SE 0.5 =', 1.2, undefined, 'param']],
      ['0.6 ÷ 0.25.', '0.6 ÷ 0.5.'],
      '2.4 (significant) and 1.2 (not).',
      'The same effect can pass or fail depending only on the noise.',
    ),
  },
  bootstrapping: {
    formula: F(
      [['95% interval', 'param', 'ci'], [' = ', 'plain'], ['[', 'plain'], ['2.5th', 'hyper', 'lo'], [', ', 'plain'], ['97.5th', 'hyper', 'hi'], [']', 'plain'], [' percentile of ', 'plain'], ['B resampled means', 'gradient', 'b']],
      [
        ['b', 'B bootstrap results', 'gradient', 'Resample your data with replacement B times; compute the statistic each time.'],
        ['lo', 'lower cut', 'hyper', 'Sort them and take the value 2.5% of the way up.'],
        ['hi', 'upper cut', 'hyper', 'And the value 97.5% of the way up.'],
        ['ci', 'percentile interval', 'param', 'Works for medians, ratios, anything you can compute.'],
      ],
    ),
    tryIt: T(
      [['B', '1,000', 'gradient']],
      [['Sort the 1,000 means.', 'Take the 25th and 975th values.'], 'positions 25 and 975'],
      'You ran B = 2,000 resamples and sorted the results.',
      [['position of the lower 95% cut =', 50, undefined, 'hyper'], ['position of the upper 95% cut =', 1950, undefined, 'hyper']],
      ['2,000 × 0.025.', '2,000 × 0.975.'],
      'Positions 50 and 1,950.',
      'No formula for the standard error needed: the resamples show the wobble directly.',
    ),
  },
  integrals: {
    formula: F(
      [['total', 'param', 't'], [' = ', 'plain'], ['∫', 'op', 'int'], [' ', 'plain'], ['rate(t)', 'hyper', 'r'], [' dt', 'gradient', 'dt']],
      [
        ['r', 'rate at each moment', 'hyper', 'E.g. views per hour.'],
        ['dt', 'dt · a thin slice of time', 'gradient', 'Rate × slice = amount in that slice.'],
        ['int', '∫ · add every slice', 'op', 'The area under the rate curve.'],
        ['t', 'total amount', 'param', 'For straight-line pieces, rectangles and triangles do the job.'],
      ],
    ),
    tryIt: T(
      [['RATE', '20 / hour', 'hyper'], ['TIME', '3 hours', 'gradient']],
      [['A rectangle: 20 × 3 = 60 views.'], '60'],
      'Two launch curves. A: views per hour rise steadily from 0 to 100 over 4 hours. B: 30 per hour for 2 hours, then 50 per hour for 3 hours.',
      [['total for A =', 200, undefined, 'param'], ['total for B =', 210, undefined, 'param']],
      ['A triangle: ½ × 4 × 100.', '30 × 2 + 50 × 3.'],
      'A: 200. B: 210.',
      'Totals are areas under rates. AUC is the same idea.',
    ),
  },
  overfitting: {
    formula: F(
      [['gap', 'param', 'g'], [' = ', 'plain'], ['validation error', 'hyper', 'v'], [' − ', 'op', 'minus'], ['training error', 'gradient', 't']],
      [
        ['v', 'error on unseen data', 'hyper', 'What you’ll get in real use.'],
        ['t', 'error on data it learned from', 'gradient', 'Always flattering.'],
        ['minus', '−', 'op', 'How much it memorised.'],
        ['g', 'generalisation gap', 'param', 'Big gap: overfitting. Both errors high: underfitting.'],
      ],
    ),
    tryIt: T(
      [['TRAIN', '5', 'gradient'], ['VALIDATION', '6', 'hyper']],
      [['6 − 5 = 1: a healthy small gap.'], 'gap = 1'],
      'Deep tree: training error 2, validation 9. Shallow tree: training 6, validation 7.',
      [['gap for the deep tree =', 7, undefined, 'param'], ['gap for the shallow tree =', 1, undefined, 'param']],
      ['9 − 2.', '7 − 6.'],
      '7 and 1.',
      'The deep tree looks best in training and worst where it counts. Pick the shallow one.',
    ),
  },
  'regression-diagnostics': {
    formula: F(
      [['residual', 'param', 'e'], [' = ', 'plain'], ['y', 'hyper', 'y'], [' − ', 'op', 'minus'], ['ŷ', 'gradient', 'yh'], ['   standardised', 'param', 's'], [' = ', 'plain'], ['e ÷ σ', 'op', 'z']],
      [
        ['y', 'actual', 'hyper', 'What really happened.'],
        ['yh', 'predicted', 'gradient', 'What the model said.'],
        ['minus', '−', 'op', 'The miss.'],
        ['e', 'residual', 'param', 'Plot these against predictions: you want a shapeless band.'],
        ['z', 'scale by typical error σ', 'op', 'Makes residuals comparable.'],
        ['s', 'standardised residual', 'param', 'Beyond about ±3 is worth inspecting.'],
      ],
    ),
    tryIt: T(
      [['ACTUAL', '100', 'hyper'], ['PREDICTED', '96', 'gradient'], ['σ', '4']],
      [['Residual 4. Standardised 4 ÷ 4 = 1: ordinary.'], '1'],
      'A house sold for 250 (thousand) and the model predicted 230. Residuals have σ = 8.',
      [['residual =', 20, undefined, 'param'], ['standardised =', 2.5, undefined, 'param']],
      ['250 − 230.', '20 ÷ 8.'],
      '20, and 2.5 typical errors.',
      'Unusual but not extreme: check whether such misses cluster in one type of house.',
    ),
  },
  'anomaly-detection': {
    formula: F(
      [['upper fence', 'param', 'u'], [' = ', 'plain'], ['Q3', 'hyper', 'q3'], [' + ', 'op'], ['1.5 × IQR', 'gradient', 'iqr']],
      [
        ['q3', 'Q3 · 75th percentile', 'hyper', 'Three-quarters of values sit below it.'],
        ['iqr', 'IQR = Q3 − Q1', 'gradient', 'The spread of the middle half. Robust to the outliers you’re hunting.'],
        ['u', 'outlier threshold', 'param', 'The lower fence is Q1 − 1.5 × IQR. Points beyond either are flagged.'],
      ],
    ),
    tryIt: T(
      [['Q1', '20', 'hyper'], ['Q3', '40', 'hyper']],
      [['IQR = 20. Upper fence: 40 + 30 = 70. Lower: 20 − 30 = −10.'], '70 and −10'],
      'Daily sign-ups: Q1 = 100, Q3 = 160.',
      [['upper fence =', 250, undefined, 'param'], ['lower fence =', 10, undefined, 'param']],
      ['160 + 1.5 × 60.', '100 − 1.5 × 60.'],
      'Upper 250, lower 10.',
      'Unlike a mean-and-SD rule, a few huge outliers can’t inflate the fences.',
    ),
  },
  'missing-data': {
    formula: F(
      [['complete rows', 'param', 'c'], [' = ', 'plain'], ['(1 − p)', 'gradient', 'p'], ['ᵏ', 'hyper', 'k']],
      [
        ['p', 'chance a single value is missing', 'gradient', 'Assuming gaps are independent.'],
        ['k', 'k · number of columns', 'hyper', 'Every column must be present.'],
        ['c', 'share of rows with nothing missing', 'param', 'Why "just drop incomplete rows" can throw away most of your data.'],
      ],
    ),
    tryIt: T(
      [['p', '0.1', 'gradient'], ['k', '2', 'hyper']],
      [['0.9² = 0.81.'], '81%'],
      'Each feature is missing 5% of the time.',
      [['complete rows with 10 features =', 0.599, 0.01, 'param'], ['with 30 features =', 0.215, 0.01, 'param']],
      ['0.95¹⁰.', '0.95³⁰.'],
      'About 60% and 21%.',
      'Small gaps per column add up fast. Impute, or use models that handle missing values.',
    ),
  },
  'experiment-design': {
    formula: F(
      [['days', 'param', 'd'], [' = ', 'plain'], ['n per group × groups', 'hyper', 'n'], [' ÷ ', 'op', 'div'], ['eligible users per day', 'gradient', 'u']],
      [
        ['n', 'sample needed', 'hyper', 'From a power calculation.'],
        ['u', 'daily traffic', 'gradient', 'New eligible users entering each day.'],
        ['div', '÷', 'op', 'How long to collect them.'],
        ['d', 'test duration', 'param', 'Round up to whole weeks to cover weekday patterns.'],
      ],
    ),
    tryIt: T(
      [['n', '7,000 × 2', 'hyper'], ['USERS / DAY', '2,000', 'gradient']],
      [['14,000 ÷ 2,000 = 7 days.'], '7 days'],
      'You need 30,400 users per group, with two groups.',
      [['days at 5,000 users a day =', 12.16, 0.05, 'param'], ['days at 20,000 a day =', 3.04, 0.05, 'param']],
      ['60,800 ÷ 5,000.', '60,800 ÷ 20,000.'],
      'About 12 days (run 14), and about 3 days (still run a full 7).',
      'Fast traffic doesn’t remove weekly cycles: always cover at least one full week.',
    ),
  },
  drift: {
    formula: F(
      [['PSI', 'param', 'psi'], [' = ', 'plain'], ['Σ', 'op', 'sum'], [' (', 'plain'], ['a − e', 'hyper', 'd'], [') × ln(', 'plain'], ['a ÷ e', 'gradient', 'r'], [')', 'plain']],
      [
        ['d', 'change in each bin’s share', 'hyper', 'a: today’s share in a bin; e: the training share.'],
        ['r', 'ratio of shares', 'gradient', 'How many times bigger or smaller the bin is.'],
        ['sum', 'Σ · add over bins', 'op', 'Each bin contributes; all terms are positive.'],
        ['psi', 'population stability index', 'param', 'Rule of thumb: under 0.1 stable, 0.1–0.25 watch, above 0.25 investigate.'],
      ],
    ),
    tryIt: T(
      [['TRAINING', '50% / 50%', 'gradient'], ['TODAY', '60% / 40%', 'hyper']],
      [['0.1 × ln 1.2 + (−0.1) × ln 0.8 ≈ 0.018 + 0.022 = 0.04.'], 'PSI ≈ 0.04'],
      'Device mix in training was 50% mobile, 50% TV. Today it’s 70% mobile, 30% TV.',
      [['PSI =', 0.169, 0.005, 'param']],
      ['0.2 × ln(1.4) + 0.2 × ln(0.5 ÷ 0.3).'],
      '0.067 + 0.102 ≈ 0.17: worth watching.',
      'PSI turns "the inputs look different" into a number you can alert on.',
    ),
  },
  'agent-evals': {
    formula: F(
      [['± margin', 'param', 'm'], [' ≈ ', 'plain'], ['2', 'plain'], [' × ', 'op'], ['√(p(1 − p) ÷ n)', 'gradient', 'se']],
      [
        ['se', 'standard error of a pass rate', 'gradient', 'p is the pass rate, n the number of test cases.'],
        ['m', '95% margin of error', 'param', 'Two prompts within this margin of each other might not really differ.'],
      ],
    ),
    tryIt: T(
      [['p', '0.5'], ['n', '25', 'gradient']],
      [['2 × √(0.25 ÷ 25) = 2 × 0.1 = 0.2.'], '± 20 points'],
      'A prompt passes 80% of your eval cases.',
      [['margin with 100 cases =', 0.08, undefined, 'param'], ['margin with 400 cases =', 0.04, undefined, 'param']],
      ['2 × √(0.16 ÷ 100).', '2 × √(0.16 ÷ 400).'],
      '±8 points and ±4 points.',
      'With 100 cases, 80% vs 84% is noise. Size eval sets for the differences you care about.',
    ),
  },
  serving: {
    formula: F(
      [['in flight', 'param', 'l'], [' = ', 'plain'], ['requests per second', 'hyper', 'r'], [' × ', 'op'], ['seconds per request', 'gradient', 'w']],
      [
        ['r', 'throughput', 'hyper', 'How many predictions are asked for each second.'],
        ['w', 'latency', 'gradient', 'How long each one takes.'],
        ['l', 'concurrent requests', 'param', 'Little’s law: how many your service must handle at once.'],
      ],
    ),
    tryIt: T(
      [['THROUGHPUT', '200 / s', 'hyper'], ['LATENCY', '0.05 s', 'gradient']],
      [['200 × 0.05 = 10 at once.'], '10'],
      'A recommendation API gets 1,000 requests a second.',
      [['in flight at 200 ms latency =', 200, undefined, 'param'], ['at 50 ms =', 50, undefined, 'param']],
      ['1,000 × 0.2.', '1,000 × 0.05.'],
      '200, then 50.',
      'Cutting latency cuts the capacity you need by the same factor.',
    ),
  },
  spark: {
    formula: F(
      [['partitions', 'param', 'p'], [' ≈ ', 'plain'], ['data size', 'hyper', 'd'], [' ÷ ', 'op', 'div'], ['target partition size', 'gradient', 't']],
      [
        ['d', 'data size', 'hyper', 'How much you’re processing.'],
        ['t', 'target size', 'gradient', 'Often 100–200 MB so each task is neither tiny nor huge.'],
        ['div', '÷', 'op', 'How many pieces to split it into.'],
        ['p', 'partitions', 'param', 'Too few: workers idle. Too many: overhead.'],
      ],
    ),
    tryIt: T(
      [['DATA', '10 GB', 'hyper'], ['TARGET', '200 MB', 'gradient']],
      [['10,000 MB ÷ 200 = 50 partitions.'], '50'],
      'Use a 200 MB target.',
      [['partitions for 100 GB =', 500, undefined, 'param'], ['for 1 TB =', 5000, undefined, 'param']],
      ['100,000 MB ÷ 200.', '1,000,000 MB ÷ 200.'],
      '500 and 5,000.',
      'Skew still matters: one giant key can make one partition far bigger than the rest.',
    ),
  },
  'data-quality': {
    formula: F(
      [['duplicate rate', 'param', 'd'], [' = ', 'plain'], ['(rows − distinct keys)', 'hyper', 'x'], [' ÷ ', 'op', 'div'], ['rows', 'gradient', 'n']],
      [
        ['x', 'extra rows', 'hyper', 'Rows beyond one per key.'],
        ['n', 'all rows', 'gradient', 'The table’s size.'],
        ['div', '÷', 'op', 'As a share.'],
        ['d', 'duplicate rate', 'param', 'Should be exactly 0 for a table whose grain is one row per key.'],
      ],
    ),
    tryIt: T(
      [['ROWS', '10,000', 'gradient'], ['DISTINCT', '9,800', 'hyper']],
      [['200 ÷ 10,000 = 0.02.'], '2%'],
      'A viewing table should have one row per user per day. Today it has 2,000,000 rows and 1,900,000 distinct user-days.',
      [['duplicate rate =', 0.05, undefined, 'param']],
      ['100,000 ÷ 2,000,000.'],
      '5%: any sum from this table is inflated by about 5%.',
      'One test on the key would have caught it before the dashboard did.',
    ),
  },
};
