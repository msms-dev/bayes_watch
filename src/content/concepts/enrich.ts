import type { Formula, TryIt } from '../../engine/types.ts';
import type { FormulaRole } from '../../theme/tokens.ts';
import type { Full } from './helpers.ts';

// Formulas and worked "Try it" steps layered on top of compact walkthroughs.
// Merged field by field in ./index.ts, so the base walkthrough stays intact.

type Tok = [text: string, role: FormulaRole | 'plain', part?: string];
type Part = [key: string, label: string, role: FormulaRole, explain: string];

const F = (tokens: Tok[], parts: Part[]): Formula => ({
  tokens: tokens.map(([text, role, part]) => ({ text, role, ...(part ? { part } : {}) })) as Formula['tokens'],
  parts: parts.map(([key, label, role, explain]) => ({ key, label, role, explain })),
});

const T = (
  setup: [string, string, FormulaRole?][],
  worked: [string[], string],
  prompt: string,
  fields: [string, number, number?, FormulaRole?][],
  hints: string[],
  solution: string,
  success: string,
): TryIt => ({
  setup: setup.map(([label, value, role]) => ({ label, value, ...(role ? { role } : {}) })),
  worked: { title: 'Worked example', steps: worked[0], result: worked[1] },
  yourTurn: {
    prompt,
    fields: fields.map(([label, answer, tolerance, role]) => ({ label, answer, ...(tolerance !== undefined ? { tolerance } : {}), ...(role ? { role } : {}) })),
    hints,
    solution,
    success,
  },
});

export const enrich: Record<string, Full> = {
  ipw: {
    formula: F(
      [['weight', 'param', 'w'], [' = ', 'plain'], ['1', 'plain'], [' ÷ ', 'op', 'div'], ['p', 'hyper', 'p']],
      [
        ['p', 'chance of what they got', 'hyper', 'For a treated person, their propensity. For an untreated person, 1 − propensity.'],
        ['div', '÷ · inverse', 'op', 'Rare choices get big weights; common ones get small weights.'],
        ['w', 'weight', 'param', 'How many similar people this person stands in for.'],
      ],
    ),
    tryIt: T(
      [['TREATED, PROPENSITY', '0.5', 'hyper']],
      [['They got the treatment, and their chance of that was 0.5.', 'Weight = 1 ÷ 0.5 = 2.'], 'weight = 2'],
      'A treated user had propensity 0.25. An untreated user had propensity 0.8.',
      [['treated user’s weight =', 4, undefined, 'param'], ['untreated user’s weight =', 5, undefined, 'param']],
      ['1 ÷ 0.25.', 'Their chance of being untreated was 1 − 0.8 = 0.2, so 1 ÷ 0.2.'],
      'Treated: 1 ÷ 0.25 = 4. Untreated: 1 ÷ (1 − 0.8) = 5.',
      'The untreated user was unlikely to be untreated, so they speak for many similar people.',
    ),
  },
  'instrumental-variables': {
    formula: F(
      [['effect', 'param', 'e'], [' = ', 'plain'], ['Δ outcome', 'gradient', 'y'], [' ÷ ', 'op', 'div'], ['Δ treatment', 'hyper', 'd']],
      [
        ['y', 'instrument’s effect on the outcome', 'gradient', 'How much the outcome moved between encouraged and not encouraged groups.'],
        ['d', 'instrument’s effect on treatment', 'hyper', 'How much more often the encouraged group actually took the treatment.'],
        ['div', '÷ · scale up', 'op', 'Only some people were moved by the instrument, so scale the outcome change by that share.'],
        ['e', 'effect of the treatment', 'param', 'The effect for people whose behaviour the instrument changed (the Wald estimator).'],
      ],
    ),
    tryIt: T(
      [['Δ TREATMENT', '+0.5', 'hyper'], ['Δ OUTCOME', '+4 min', 'gradient']],
      [['An encouragement made 50 percentage points more people use a feature.', 'Average watch time rose by 4 minutes.', 'Effect per user moved = 4 ÷ 0.5 = 8 minutes.'], 'effect ≈ +8 min'],
      'A randomised email raised feature use by 20 percentage points (0.2) and average watch time by 6 minutes.',
      [['effect of using the feature (min) =', 30, undefined, 'param']],
      ['6 ÷ 0.2.'],
      '6 ÷ 0.2 = 30 minutes for each person the email moved into using the feature.',
      'The email only moved 1 in 5 people, so the small average change hides a big effect on those it moved.',
    ),
  },
  rdd: {
    formula: F(
      [['effect', 'param', 'e'], [' = ', 'plain'], ['just above', 'hyper', 'a'], [' − ', 'op', 'minus'], ['just below', 'gradient', 'b']],
      [
        ['a', 'outcome just above the cut-off', 'hyper', 'Average outcome for people who just qualified.'],
        ['b', 'outcome just below', 'gradient', 'Average outcome for people who just missed. Nearly identical people otherwise.'],
        ['minus', '− · the jump', 'op', 'The size of the jump at the threshold.'],
        ['e', 'local effect', 'param', 'The effect for people near the cut-off.'],
      ],
    ),
    tryIt: T(
      [['BELOW CUT-OFF', '30 hrs', 'gradient'], ['ABOVE CUT-OFF', '36 hrs', 'hyper']],
      [['Users just below a loyalty tier average 30 hours a month; just above, 36.', 'Effect = 36 − 30 = 6 hours.'], 'effect ≈ +6 hrs'],
      'Viewers just below a spend threshold watch 40 titles a year; those just above watch 52.',
      [['jump at the threshold =', 12, undefined, 'param']],
      ['52 − 40.'],
      '52 − 40 = 12 titles.',
      'Only valid if people can’t nudge themselves over the line.',
    ),
  },
  'exp-smoothing': {
    formula: F(
      [['ŷₜ₊₁', 'param', 'next'], [' = ', 'plain'], ['α', 'hyper', 'a'], ['·', 'op'], ['yₜ', 'gradient', 'y'], [' + ', 'op'], ['(1−α)', 'hyper', 'one'], ['·', 'op'], ['ŷₜ', 'param', 'f']],
      [
        ['a', 'α · smoothing weight', 'hyper', 'Between 0 and 1. High α reacts fast to new data; low α is steadier.'],
        ['y', 'latest actual', 'gradient', 'What really happened this period.'],
        ['one', '1 − α · weight on the past', 'hyper', 'The rest of the weight goes on the previous forecast, which already summarises older data.'],
        ['f', 'previous forecast', 'param', 'Your forecast for this period.'],
        ['next', 'new forecast', 'param', 'A blend of the latest actual and the old forecast.'],
      ],
    ),
    tryIt: T(
      [['α', '0.5', 'hyper'], ['ACTUAL', '100', 'gradient'], ['OLD FORECAST', '80', 'param']],
      [['0.5 × 100 + 0.5 × 80.', '= 50 + 40 = 90.'], 'next forecast = 90'],
      'Last forecast 100, actual 150. Work out the next forecast with α = 0.2, then with α = 0.8.',
      [['with α = 0.2 =', 110, undefined, 'param'], ['with α = 0.8 =', 140, undefined, 'param']],
      ['0.2 × 150 + 0.8 × 100.', '0.8 × 150 + 0.2 × 100.'],
      'α = 0.2: 30 + 80 = 110. α = 0.8: 120 + 20 = 140.',
      'Same surprise, very different reactions: α sets how much you trust the latest number.',
    ),
  },
  stationarity: {
    formula: F(
      [['Δy', 'param', 'd'], ['ₜ', 'plain'], [' = ', 'plain'], ['yₜ', 'gradient', 'y'], [' − ', 'op', 'minus'], ['yₜ₋₁', 'hyper', 'prev']],
      [
        ['y', 'this period', 'gradient', 'Today’s value.'],
        ['prev', 'previous period', 'hyper', 'Yesterday’s value.'],
        ['minus', '− · change', 'op', 'Subtracting removes the level, keeping only the movement.'],
        ['d', 'difference', 'param', 'A trending series often becomes stable once differenced.'],
      ],
    ),
    tryIt: T(
      [['SERIES', '100, 104, 110']],
      [['104 − 100 = 4.', '110 − 104 = 6.'], 'differences: 4, 6'],
      'Daily views: 120, 135, 130.',
      [['change on day 2 =', 15], ['change on day 3 =', -5]],
      ['135 − 120.', '130 − 135.'],
      'Day 2: +15. Day 3: −5.',
      'The levels kept drifting; the changes bounce around a stable middle.',
    ),
  },
  'forecast-evaluation': {
    formula: F(
      [['MASE', 'param', 'm'], [' = ', 'plain'], ['MAE model', 'hyper', 'mae'], [' ÷ ', 'op', 'div'], ['MAE naive', 'gradient', 'naive']],
      [
        ['mae', 'model’s mean absolute error', 'hyper', 'Average size of the misses, ignoring sign.'],
        ['naive', 'naive forecast’s error', 'gradient', 'The same metric for a simple baseline, such as "same as last week".'],
        ['div', '÷ · compare', 'op', 'Scales the error so it can be compared across series.'],
        ['m', 'MASE', 'param', 'Below 1 beats the naive baseline; above 1 loses to it.'],
      ],
    ),
    tryIt: T(
      [['ACTUAL', '10, 20', 'gradient'], ['FORECAST', '12, 17', 'hyper']],
      [['Errors: 2 and 3.', 'MAE = (2 + 3) ÷ 2 = 2.5.'], 'MAE = 2.5'],
      'Actuals 100, 200, 50, 150. Forecasts 110, 180, 60, 150. A naive forecast had MAE 20.',
      [['MAE =', 10, undefined, 'hyper'], ['MAPE (%) =', 10, 0.05], ['MASE =', 0.5, undefined, 'param']],
      ['Errors are 10, 20, 10, 0. Average them.', 'Percentage errors: 10%, 10%, 20%, 0%. Average them.', 'MAE ÷ naive MAE = 10 ÷ 20.'],
      'MAE = 40 ÷ 4 = 10. MAPE = 40% ÷ 4 = 10%. MASE = 10 ÷ 20 = 0.5.',
      'Half the naive error: a genuinely useful forecaster.',
    ),
  },
  'cold-start-forecasting': {
    formula: F(
      [['F', 'param', 'f'], [' = ', 'plain'], ['w', 'hyper', 'w'], ['·', 'op'], ['S', 'gradient', 's'], [' + ', 'op'], ['(1−w)', 'hyper', 'one'], ['·', 'op'], ['L', 'param', 'p']],
      [
        ['p', 'L · lookalike prior', 'param', 'What comparable titles did.'],
        ['s', 'S · early signal', 'gradient', 'What the first data implies, e.g. day one ÷ day one’s usual share of the week.'],
        ['w', 'weight on new data', 'hyper', 'Grows as more of the title’s own data arrives.'],
        ['one', '1 − w', 'hyper', 'The rest of the weight stays on the lookalikes.'],
        ['f', 'F · updated forecast', 'param', 'A blend that moves towards the evidence as it accumulates.'],
      ],
    ),
    tryIt: T(
      [['LOOKALIKES', '1.4m', 'param'], ['DAY ONE', '420k', 'gradient'], ['DAY-ONE SHARE', '25%']],
      [['Day one implies 420k ÷ 0.25 = 1.68m for the week.', 'With w = 0.5: 0.5 × 1.68 + 0.5 × 1.4 = 1.54m.'], 'forecast ≈ 1.54m'],
      'Lookalikes say 1.0m. Day one brings 300k, and day one is usually 25% of the week. Use w = 0.6.',
      [['week implied by day one (m) =', 1.2, undefined, 'gradient'], ['blended forecast (m) =', 1.12, undefined, 'param']],
      ['0.3 ÷ 0.25.', '0.6 × 1.2 + 0.4 × 1.0.'],
      'Implied: 1.2m. Blended: 0.72 + 0.4 = 1.12m.',
      'The forecast moves towards the evidence without throwing the lookalikes away.',
    ),
  },
  'survival-analysis': {
    formula: F(
      [['S(t)', 'param', 's'], [' = ', 'plain'], ['∏', 'op', 'prod'], [' (1 − ', 'plain'], ['d', 'gradient', 'd'], [' ÷ ', 'op'], ['n', 'hyper', 'n'], [')', 'plain']],
      [
        ['d', 'cancellations this period', 'gradient', 'How many left in this period.'],
        ['n', 'at risk', 'hyper', 'How many were still subscribed and observed at the start of the period. Censored people leave this count without counting as cancellations.'],
        ['prod', '∏ · multiply', 'op', 'Multiply the share who stayed in each period.'],
        ['s', 'survival', 'param', 'The share still subscribed after t periods (Kaplan–Meier).'],
      ],
    ),
    tryIt: T(
      [['WEEK 1', '10 of 100 cancel', 'gradient'], ['WEEK 2', '8 of 80 cancel', 'hyper']],
      [['Week 1: 1 − 10/100 = 0.9.', '10 more were censored, so 80 were at risk in week 2: 1 − 8/80 = 0.9.', 'S(2) = 0.9 × 0.9 = 0.81.'], 'S(2) = 0.81'],
      'Week 1: 200 at risk, 20 cancel. Week 2: 150 at risk (30 were censored), 30 cancel.',
      [['S(1) =', 0.9, undefined, 'param'], ['S(2) =', 0.72, undefined, 'param']],
      ['1 − 20 ÷ 200.', '0.9 × (1 − 30 ÷ 150).'],
      'S(1) = 0.9. S(2) = 0.9 × 0.8 = 0.72.',
      'Censored people count while they’re observed, then drop out without being counted as cancellations.',
    ),
  },
  'conjugate-pairs': {
    formula: F(
      [['Gamma(', 'plain'], ['α', 'hyper', 'a'], [' + ', 'op'], ['k', 'gradient', 'k'], [', ', 'plain'], ['β', 'hyper', 'b'], [' + ', 'op'], ['t', 'gradient', 't'], [')', 'plain']],
      [
        ['a', 'α · prior events', 'hyper', 'Like events you’d already seen before collecting data.'],
        ['b', 'β · prior time', 'hyper', 'Like the time those prior events took.'],
        ['k', 'events seen', 'gradient', 'Add the new count to α.'],
        ['t', 'time observed', 'gradient', 'Add the new exposure to β. The posterior mean rate is (α + k) ÷ (β + t).'],
      ],
    ),
    tryIt: T(
      [['PRIOR', 'Gamma(4, 2)', 'hyper'], ['DATA', '6 errors in 3 days', 'gradient']],
      [['α: 4 + 6 = 10. β: 2 + 3 = 5.', 'Posterior mean: 10 ÷ 5 = 2 errors a day.'], 'Gamma(10, 5), mean 2'],
      'Prior Gamma(6, 3) for sign-ups per day. You then see 14 sign-ups in 4 days.',
      [['new α =', 20, undefined, 'hyper'], ['new β =', 7, undefined, 'hyper'], ['posterior mean per day =', 2.857, 0.01, 'param']],
      ['6 + 14.', '3 + 4.', '20 ÷ 7.'],
      'Gamma(20, 7), with mean 20 ÷ 7 ≈ 2.86 a day.',
      'Count the events, count the time, add. That’s the whole update.',
    ),
  },
  covariance: {
    formula: F(
      [['Var(X + Y)', 'param', 'v'], [' = ', 'plain'], ['Var X', 'hyper', 'x'], [' + ', 'op'], ['Var Y', 'hyper', 'y'], [' + ', 'op'], ['2 Cov(X, Y)', 'gradient', 'c']],
      [
        ['x', 'variance of X', 'hyper', 'How much X spreads on its own.'],
        ['y', 'variance of Y', 'hyper', 'How much Y spreads on its own.'],
        ['c', 'twice the covariance', 'gradient', 'Positive if they rise together (more spread), negative if they offset (less).'],
        ['v', 'variance of the total', 'param', 'Only equals the plain sum when the covariance is zero.'],
      ],
    ),
    tryIt: T(
      [['Var X', '4', 'hyper'], ['Var Y', '9', 'hyper'], ['Cov', '0', 'gradient']],
      [['Independent: 4 + 9 + 0 = 13.'], 'Var(X + Y) = 13'],
      'Var X = 4, Var Y = 9. Work out the total’s variance when Cov = −2, then when Cov = +3.',
      [['with Cov = −2 =', 9, undefined, 'param'], ['with Cov = +3 =', 19, undefined, 'param']],
      ['4 + 9 + 2 × (−2).', '4 + 9 + 2 × 3.'],
      '−2: 13 − 4 = 9. +3: 13 + 6 = 19.',
      'Offsetting quantities make a steadier total. That’s diversification.',
    ),
  },
  geometric: {
    formula: F(
      [['P(K = k)', 'param', 'pk'], [' = ', 'plain'], ['(1 − p)', 'gradient', 'fail'], ['ᵏ⁻¹', 'op', 'pow'], [' · ', 'op'], ['p', 'hyper', 'p']],
      [
        ['p', 'success chance per try', 'hyper', 'The same on every try.'],
        ['fail', 'chance of failing a try', 'gradient', '1 − p.'],
        ['pow', 'k − 1 failures first', 'op', 'Every try before the k-th must fail.'],
        ['pk', 'chance the first success is try k', 'param', 'The mean number of tries is 1 ÷ p.'],
      ],
    ),
    tryIt: T(
      [['p', '0.5', 'hyper']],
      [['Mean tries: 1 ÷ 0.5 = 2.', 'First success on try 2: 0.5 × 0.5 = 0.25.'], 'mean 2, P(k = 2) = 0.25'],
      'Each reminder converts a trial user with probability 0.25.',
      [['expected reminders to first conversion =', 4, undefined, 'param'], ['P(first conversion on reminder 2) =', 0.1875, 0.011, 'param']],
      ['1 ÷ 0.25.', '0.75 × 0.25.'],
      'Mean 4. P(k = 2) = 0.75 × 0.25 ≈ 0.19.',
      'The most likely single outcome is still the first try, even though the average is 4.',
    ),
  },
  'exponential-dist': {
    formula: F(
      [['P(wait > t)', 'param', 'p'], [' = ', 'plain'], ['e', 'plain'], ['^(−', 'op'], ['λ', 'hyper', 'l'], ['t', 'gradient', 't'], [')', 'op']],
      [
        ['l', 'λ · rate', 'hyper', 'Average events per unit of time. The mean wait is 1 ÷ λ.'],
        ['t', 'time', 'gradient', 'How long you’ve waited so far.'],
        ['p', 'chance of still waiting', 'param', 'Falls off exponentially as t grows.'],
      ],
    ),
    tryIt: T(
      [['λ', '1 per hour', 'hyper']],
      [['Mean wait: 1 ÷ 1 = 1 hour.', 'P(wait > 1 hour) = e⁻¹ ≈ 0.37.'], 'P ≈ 0.37'],
      'Support tickets arrive at λ = 2 per hour.',
      [['mean wait (hours) =', 0.5, undefined, 'param'], ['P(no ticket for 1 hour) =', 0.135, 0.01, 'param']],
      ['1 ÷ 2.', 'e^(−2 × 1).'],
      'Mean 0.5 hours. e⁻² ≈ 0.135.',
      'Quiet hours happen about 1 time in 7, even at 2 tickets an hour.',
    ),
  },
  'association-rules': {
    formula: F(
      [['lift', 'param', 'l'], [' = ', 'plain'], ['P(B | A)', 'hyper', 'conf'], [' ÷ ', 'op', 'div'], ['P(B)', 'gradient', 'b']],
      [
        ['conf', 'confidence', 'hyper', 'Share of baskets with A that also contain B.'],
        ['b', 'base rate of B', 'gradient', 'Share of all baskets containing B.'],
        ['div', '÷ · compare', 'op', 'Is B more common alongside A than in general?'],
        ['l', 'lift', 'param', 'Above 1: a genuine association. Around 1: B is just popular.'],
      ],
    ),
    tryIt: T(
      [['A', '100 baskets'], ['A AND B', '60'], ['B', '300 of 1,000', 'gradient']],
      [['Confidence: 60 ÷ 100 = 0.6.', 'Base rate: 300 ÷ 1,000 = 0.3.', 'Lift = 0.6 ÷ 0.3 = 2.'], 'lift = 2'],
      'Of 1,000 viewers, 200 watched A, 100 watched both A and B, and 250 watched B.',
      [['confidence A → B =', 0.5, undefined, 'hyper'], ['lift =', 2, undefined, 'param']],
      ['100 ÷ 200.', '0.5 ÷ (250 ÷ 1,000).'],
      'Confidence 0.5. Lift 0.5 ÷ 0.25 = 2.',
      'A viewers are twice as likely as average to watch B.',
    ),
  },
  entropy: {
    formula: F(
      [['H', 'param', 'h'], [' = ', 'plain'], ['−Σ', 'op', 'sum'], [' ', 'plain'], ['p', 'hyper', 'p'], [' log₂ ', 'gradient', 'log'], ['p', 'hyper', 'p']],
      [
        ['p', 'probability of each outcome', 'hyper', 'Each outcome’s chance.'],
        ['log', 'log₂ p · surprise', 'gradient', '−log₂ p is how surprising an outcome is, in bits.'],
        ['sum', '−Σ · average', 'op', 'Weight each surprise by its probability and add.'],
        ['h', 'entropy', 'param', 'Average surprise. Highest when outcomes are equally likely.'],
      ],
    ),
    tryIt: T(
      [['FAIR COIN', '0.5 / 0.5', 'hyper']],
      [['Each outcome: −0.5 × log₂ 0.5 = 0.5.', 'Total: 0.5 + 0.5 = 1 bit.'], 'H = 1 bit'],
      'Work out the entropy of four equally likely genres, then of a coin that lands heads 90% of the time.',
      [['four equal outcomes (bits) =', 2, undefined, 'param'], ['90/10 coin (bits) =', 0.469, 0.01, 'param']],
      ['4 × (−0.25 × log₂ 0.25) = 4 × 0.5.', '−0.9 log₂ 0.9 − 0.1 log₂ 0.1 ≈ 0.137 + 0.332.'],
      'Four equal: 2 bits. 90/10: about 0.47 bits.',
      'Predictable outcomes carry little surprise.',
    ),
  },
  'cross-entropy-kl': {
    formula: F(
      [['loss', 'param', 'l'], [' = ', 'plain'], ['−ln', 'op', 'ln'], ['(', 'plain'], ['p', 'hyper', 'p'], [')', 'plain']],
      [
        ['p', 'probability given to the true outcome', 'hyper', 'If it was positive, your predicted probability. If negative, 1 minus it.'],
        ['ln', '−ln · penalty', 'op', 'Near 0 when p is near 1; shoots up as p approaches 0.'],
        ['l', 'log-loss', 'param', 'Averaged over all predictions, this is cross-entropy.'],
      ],
    ),
    tryIt: T(
      [['PREDICTED', '0.5', 'hyper'], ['ACTUAL', 'positive']],
      [['The true outcome got probability 0.5.', '−ln 0.5 ≈ 0.69.'], 'loss ≈ 0.69'],
      'A model predicts 0.8 for a case that is positive, and 0.99 for a case that turns out negative.',
      [['loss on the first case =', 0.223, 0.01, 'param'], ['loss on the second case =', 4.605, 0.02, 'param']],
      ['−ln 0.8.', 'The true outcome got 1 − 0.99 = 0.01, so −ln 0.01.'],
      '−ln 0.8 ≈ 0.22. −ln 0.01 ≈ 4.61.',
      'One confident mistake costs about 20 times a mild hit.',
    ),
  },
  'agent-cost': {
    formula: F(
      [['P(all succeed)', 'param', 's'], [' = ', 'plain'], ['p', 'hyper', 'p'], ['ⁿ', 'op', 'n']],
      [
        ['p', 'success per step', 'hyper', 'Chance each step goes right.'],
        ['n', 'number of steps', 'op', 'Every step must succeed, so the chances multiply.'],
        ['s', 'whole-task success', 'param', 'Falls fast as steps are added.'],
      ],
    ),
    tryIt: T(
      [['p', '0.95', 'hyper'], ['n', '10']],
      [['0.95¹⁰ ≈ 0.60.'], 'about 60%'],
      'Work out the whole-task success for 5 steps at 90% each, then 20 steps at 99% each.',
      [['5 steps at 0.9 =', 0.59, 0.01, 'param'], ['20 steps at 0.99 =', 0.818, 0.01, 'param']],
      ['0.9⁵.', '0.99²⁰.'],
      '0.9⁵ ≈ 0.59. 0.99²⁰ ≈ 0.82.',
      'Reliable steps matter more than clever ones in long tasks.',
    ),
  },
};
