import type { Full } from './helpers.ts';
import { F, T } from './enrichKit.ts';

// Second batch: causal inference, forecasting and model evaluation.
export const enrich2: Record<string, Full> = {
  'potential-outcomes': {
    formula: F(
      [['effectᵢ', 'param', 'e'], [' = ', 'plain'], ['Yᵢ(1)', 'hyper', 'y1'], [' − ', 'op', 'minus'], ['Yᵢ(0)', 'gradient', 'y0']],
      [
        ['y1', 'outcome if treated', 'hyper', 'What would happen to this person with the treatment.'],
        ['y0', 'outcome if not treated', 'gradient', 'What would happen to the same person without it.'],
        ['minus', '− · the difference', 'op', 'The causal effect for one person. We only ever see one of the two, which is why we need comparison groups.'],
        ['e', 'individual effect', 'param', 'Averaged over people, this gives the average treatment effect.'],
      ],
    ),
    tryIt: T(
      [['WITH RECS', '5 titles', 'hyper'], ['WITHOUT', '3 titles', 'gradient']],
      [['Ana would watch 5 titles with recommendations and 3 without.', 'Her effect: 5 − 3 = 2.'], 'effect = +2'],
      'Imagine you could see both worlds. A: 6 with, 4 without. B: 3 with, 3 without. C: 8 with, 5 without.',
      [['effect for C =', 3, undefined, 'param'], ['average effect =', 1.667, 0.01, 'param']],
      ['8 − 5.', 'Effects are 2, 0 and 3. Average them.'],
      'C: +3. Average: (2 + 0 + 3) ÷ 3 ≈ 1.67.',
      'In real data you only see one column per person. Every causal method is a way of filling in the other.',
    ),
  },
  'ate-att-cate': {
    formula: F(
      [['ATE', 'param', 'ate'], [' = ', 'plain'], ['avg', 'op', 'avg'], ['[Y(1) − Y(0)]', 'hyper', 'e'], ['   ATT', 'param', 'att'], [' = ', 'plain'], ['avg', 'op', 'avg'], ['[… | treated]', 'gradient', 'tr']],
      [
        ['e', 'individual effects', 'hyper', 'Each person’s difference between the two worlds.'],
        ['avg', 'average', 'op', 'Over everyone, or over a subgroup.'],
        ['ate', 'ATE', 'param', 'Average over everyone.'],
        ['tr', 'only the treated', 'gradient', 'Restrict the average to people who actually got the treatment.'],
        ['att', 'ATT', 'param', 'Average effect on the treated. CATE does the same for any segment.'],
      ],
    ),
    tryIt: T(
      [['TREATED', 'effects 4, 2', 'gradient'], ['UNTREATED', 'effects 0, 2']],
      [['ATE: (4 + 2 + 0 + 2) ÷ 4 = 2.', 'ATT: (4 + 2) ÷ 2 = 3.'], 'ATE 2, ATT 3'],
      'Five users. Treated: effects 6, 4, 2. Untreated: effects 0, 3.',
      [['ATE =', 3, undefined, 'param'], ['ATT =', 4, undefined, 'param']],
      ['Average all five: 15 ÷ 5.', 'Average the treated three: 12 ÷ 3.'],
      'ATE = 15 ÷ 5 = 3. ATT = 12 ÷ 3 = 4.',
      'The people who chose the treatment gained more than average, which is common when people opt in.',
    ),
  },
  rcts: {
    formula: F(
      [['effect', 'param', 'e'], [' = ', 'plain'], ['ȳ_T', 'hyper', 't'], [' − ', 'op', 'minus'], ['ȳ_C', 'gradient', 'c'], ['   SE', 'param', 'se'], [' = ', 'plain'], ['√(s²/n_T + s²/n_C)', 'hyper', 'root']],
      [
        ['t', 'treatment mean', 'hyper', 'Average outcome in the treated group.'],
        ['c', 'control mean', 'gradient', 'Average outcome in the control group.'],
        ['minus', '− · difference', 'op', 'Randomisation makes this difference causal.'],
        ['e', 'effect estimate', 'param', 'The headline result.'],
        ['root', 'noise in each group', 'hyper', 'Each group’s variance divided by its size, added, then square-rooted.'],
        ['se', 'standard error', 'param', 'About ±2 SE gives a 95% interval.'],
      ],
    ),
    tryIt: T(
      [['TREATMENT', '12.0', 'hyper'], ['CONTROL', '11.0', 'gradient']],
      [['Effect: 12.0 − 11.0 = 1.0.', 'With s = 5 and 2,500 per group: SE = √(25/2,500 × 2) ≈ 0.14.'], 'effect 1.0 ± 0.28'],
      'Treatment averages 12.4 minutes, control 11.8. Each group has 10,000 users with s = 10.',
      [['effect =', 0.6, undefined, 'param'], ['SE =', 0.141, 0.005, 'param']],
      ['12.4 − 11.8.', '√(100/10,000 + 100/10,000) = √0.02.'],
      'Effect 0.6. SE = √0.02 ≈ 0.141, so the 95% interval is about 0.32 to 0.88.',
      'The interval excludes zero, so the result is clear of noise.',
    ),
  },
  'propensity-matching': {
    formula: F(
      [['ATT', 'param', 'att'], [' = ', 'plain'], ['avg', 'op', 'avg'], ['(', 'plain'], ['y_treated', 'hyper', 't'], [' − ', 'op'], ['y_match', 'gradient', 'm'], [')', 'plain']],
      [
        ['t', 'treated person', 'hyper', 'Outcome for someone who got the treatment.'],
        ['m', 'their match', 'gradient', 'Outcome for an untreated person with a similar propensity score.'],
        ['avg', 'average over pairs', 'op', 'Average the within-pair differences.'],
        ['att', 'effect on the treated', 'param', 'Valid only if the propensity model captures the confounders.'],
      ],
    ),
    tryIt: T(
      [['PAIR 1', '8 vs 6', 'hyper'], ['PAIR 2', '5 vs 5', 'gradient']],
      [['Differences: 2 and 0.', 'ATT = (2 + 0) ÷ 2 = 1.'], 'ATT = 1'],
      'Three matched pairs (treated vs match): 10 vs 7, 6 vs 6, 9 vs 5.',
      [['ATT =', 2.333, 0.01, 'param']],
      ['Differences 3, 0, 4. Average them.'],
      '(3 + 0 + 4) ÷ 3 ≈ 2.33.',
      'Each treated person is compared with a lookalike, not with the whole untreated group.',
    ),
  },
  cem: {
    formula: F(
      [['effect', 'param', 'e'], [' = ', 'plain'], ['Σ', 'op', 'sum'], [' ', 'plain'], ['wₛ', 'hyper', 'w'], ['·', 'op'], ['diffₛ', 'gradient', 'd']],
      [
        ['d', 'difference within a bucket', 'gradient', 'Treated mean minus untreated mean among people in the same coarse bucket.'],
        ['w', 'bucket weight', 'hyper', 'Share of the treated people who fall in that bucket (for the ATT).'],
        ['sum', 'Σ · add up', 'op', 'Combine the buckets.'],
        ['e', 'effect estimate', 'param', 'A weighted average of like-for-like comparisons.'],
      ],
    ),
    tryIt: T(
      [['NEW USERS', '+4, 50% of treated', 'gradient'], ['LONG-STANDING', '+2, 50% of treated', 'hyper']],
      [['0.5 × 4 + 0.5 × 2 = 3.'], 'effect = +3'],
      'New users: 100 treated, difference +4. Long-standing users: 300 treated, difference +2.',
      [['weight for new users =', 0.25, undefined, 'hyper'], ['effect =', 2.5, undefined, 'param']],
      ['100 ÷ 400.', '0.25 × 4 + 0.75 × 2.'],
      'Weights 0.25 and 0.75. Effect = 1 + 1.5 = 2.5.',
      'The bucket with more treated people counts for more.',
    ),
  },
  'synthetic-control': {
    formula: F(
      [['synthetic', 'param', 's'], [' = ', 'plain'], ['Σ', 'op', 'sum'], [' ', 'plain'], ['wⱼ', 'hyper', 'w'], ['·', 'op'], ['yⱼ', 'gradient', 'y']],
      [
        ['y', 'each donor’s value', 'gradient', 'Outcome for an untreated market.'],
        ['w', 'donor weights', 'hyper', 'Chosen so the blend matches the treated market before the change. They add up to 1.'],
        ['sum', 'Σ · blend', 'op', 'Weighted sum of donors.'],
        ['s', 'synthetic clone', 'param', 'What the treated market would have looked like without the change. Effect = actual − synthetic.'],
      ],
    ),
    tryIt: T(
      [['WEIGHTS', '0.5 / 0.5', 'hyper'], ['DONORS', '100, 120', 'gradient']],
      [['0.5 × 100 + 0.5 × 120 = 110.', 'If the treated market hit 125, the effect is 125 − 110 = 15.'], 'effect = +15'],
      'Donors after launch: Ireland 100, Netherlands 200, Denmark 150, with weights 0.4, 0.35 and 0.25. The treated market reached 160.',
      [['synthetic value =', 147.5, undefined, 'param'], ['effect =', 12.5, undefined, 'param']],
      ['40 + 70 + 37.5.', '160 − 147.5.'],
      'Synthetic 147.5. Effect 12.5.',
      'Before trusting this, check that the blend matched the treated market before launch.',
    ),
  },
  'interrupted-time-series': {
    formula: F(
      [['effect', 'param', 'e'], [' = ', 'plain'], ['actual', 'hyper', 'a'], [' − ', 'op', 'minus'], ['(level + slope·t)', 'gradient', 'p']],
      [
        ['a', 'what happened', 'hyper', 'Observed value after the change.'],
        ['p', 'projected trend', 'gradient', 'The pre-change trend carried forward t periods.'],
        ['minus', '− · the gap', 'op', 'Difference between reality and the projection.'],
        ['e', 'effect estimate', 'param', 'Valid only if nothing else changed at the same time.'],
      ],
    ),
    tryIt: T(
      [['LEVEL AT CHANGE', '500', 'gradient'], ['TREND', '+10 / week', 'gradient'], ['ACTUAL WEEK 3', '560', 'hyper']],
      [['Projected: 500 + 10 × 3 = 530.', 'Effect: 560 − 530 = 30.'], 'effect = +30'],
      'Sign-ups were 1,200 a week and growing by 20 a week when the price changed. Five weeks later, sign-ups were 1,420.',
      [['projected =', 1300, undefined, 'gradient'], ['effect =', 120, undefined, 'param']],
      ['1,200 + 20 × 5.', '1,420 − 1,300.'],
      'Projected 1,300. Effect +120.',
      'A naive before/after would have claimed +220, wrongly crediting the existing growth.',
    ),
  },
  'double-ml': {
    formula: F(
      [['θ', 'param', 't'], [' = ', 'plain'], ['Σ d̃ỹ', 'hyper', 'num'], [' ÷ ', 'op', 'div'], ['Σ d̃²', 'gradient', 'den']],
      [
        ['num', 'residuals multiplied', 'hyper', 'd̃ is treatment minus what confounders predict; ỹ is outcome minus what confounders predict.'],
        ['den', 'treatment residuals squared', 'gradient', 'How much treatment varies beyond what confounders explain.'],
        ['div', '÷ · slope', 'op', 'A simple regression of ỹ on d̃.'],
        ['t', 'θ · effect', 'param', 'The treatment effect after ML has stripped out the confounders.'],
      ],
    ),
    tryIt: T(
      [['d̃', '1, −1', 'gradient'], ['ỹ', '2, −2', 'hyper']],
      [['Σ d̃ỹ = 2 + 2 = 4.', 'Σ d̃² = 1 + 1 = 2.', 'θ = 4 ÷ 2 = 2.'], 'θ = 2'],
      'Residuals for four users. d̃: 1, −1, 2, −2. ỹ: 3, −1, 4, −6.',
      [['Σ d̃ỹ =', 24, undefined, 'hyper'], ['Σ d̃² =', 10, undefined, 'gradient'], ['θ =', 2.4, undefined, 'param']],
      ['3 + 1 + 8 + 12.', '1 + 1 + 4 + 4.', '24 ÷ 10.'],
      'θ = 24 ÷ 10 = 2.4.',
      'All the ML happens in making the residuals. The final step is just a slope.',
    ),
  },
  'heterogeneous-effects': {
    formula: F(
      [['CATE(x)', 'param', 'c'], [' = ', 'plain'], ['μ₁(x)', 'hyper', 'm1'], [' − ', 'op', 'minus'], ['μ₀(x)', 'gradient', 'm0']],
      [
        ['m1', 'model trained on treated', 'hyper', 'Predicted outcome for someone like x if treated.'],
        ['m0', 'model trained on control', 'gradient', 'Predicted outcome for someone like x if not.'],
        ['minus', '− · difference', 'op', 'The T-learner: two models, one subtraction.'],
        ['c', 'effect for this segment', 'param', 'Target the people with the largest CATE.'],
      ],
    ),
    tryIt: T(
      [['μ₁', '0.50', 'hyper'], ['μ₀', '0.40', 'gradient']],
      [['CATE = 0.50 − 0.40 = 0.10.'], 'CATE = 0.10'],
      'A retention offer. New users: μ₁ = 0.30, μ₀ = 0.22. Long-tenure users: μ₁ = 0.85, μ₀ = 0.84.',
      [['CATE for new users =', 0.08, 0.005, 'param'], ['CATE for long-tenure =', 0.01, 0.005, 'param']],
      ['0.30 − 0.22.', '0.85 − 0.84.'],
      'New: 0.08. Long-tenure: 0.01.',
      'Long-tenure users retain best, but the offer barely changes them. Target new users.',
    ),
  },
  'sensitivity-analysis': {
    formula: F(
      [['E-value', 'param', 'e'], [' = ', 'plain'], ['RR', 'hyper', 'rr'], [' + ', 'op'], ['√(RR·(RR − 1))', 'gradient', 'root']],
      [
        ['rr', 'risk ratio', 'hyper', 'The estimated effect as a ratio, such as 2 = twice as likely.'],
        ['root', 'adjustment term', 'gradient', 'Grows with the effect size.'],
        ['e', 'E-value', 'param', 'How strongly a hidden confounder would need to relate to both treatment and outcome to explain the effect away.'],
      ],
    ),
    tryIt: T(
      [['RR', '3', 'hyper']],
      [['3 + √(3 × 2) = 3 + 2.45 = 5.45.'], 'E-value ≈ 5.45'],
      'Two observational studies found risk ratios of 2 and 1.5.',
      [['E-value for RR = 2 =', 3.414, 0.01, 'param'], ['E-value for RR = 1.5 =', 2.366, 0.01, 'param']],
      ['2 + √2.', '1.5 + √0.75.'],
      'RR 2: about 3.41. RR 1.5: about 2.37.',
      'Smaller effects can be explained away by weaker hidden confounders.',
    ),
  },
  decomposition: {
    formula: F(
      [['y', 'param', 'y'], [' = ', 'plain'], ['trend', 'hyper', 't'], [' + ', 'op'], ['seasonal', 'gradient', 's'], [' + ', 'op'], ['remainder', 'param', 'r']],
      [
        ['t', 'trend', 'hyper', 'The slow-moving level.'],
        ['s', 'seasonal', 'gradient', 'The repeating pattern, e.g. weekends up.'],
        ['r', 'remainder', 'param', 'Whatever is left: noise and one-off events.'],
        ['y', 'observed value', 'param', 'The number you actually see. For multiplicative seasonality, decompose the log instead.'],
      ],
    ),
    tryIt: T(
      [['OBSERVED', '500', 'param'], ['TREND', '450', 'hyper'], ['SEASONAL', '+40', 'gradient']],
      [['Remainder = 500 − 450 − 40 = 10.'], 'remainder = 10'],
      'Saturday views were 1,250. Trend 1,100. Saturday’s seasonal effect is +180.',
      [['remainder =', -30, undefined, 'param']],
      ['1,250 − 1,100 − 180.'],
      '1,250 − 1,100 − 180 = −30.',
      'A busy-looking Saturday was actually slightly below what you’d expect for a Saturday.',
    ),
  },
  arima: {
    formula: F(
      [['ŷₜ₊₁', 'param', 'y'], [' = ', 'plain'], ['c', 'hyper', 'c'], [' + ', 'op'], ['φ', 'hyper', 'phi'], ['·', 'op'], ['yₜ', 'gradient', 'prev']],
      [
        ['c', 'constant', 'hyper', 'Sets the long-run level together with φ.'],
        ['phi', 'φ · memory', 'hyper', 'How much of the current value carries into the next. Between −1 and 1 for a stable series.'],
        ['prev', 'current value', 'gradient', 'This is AR(1), the simplest autoregressive model.'],
        ['y', 'forecast', 'param', 'Over time forecasts drift towards the long-run mean c ÷ (1 − φ).'],
      ],
    ),
    tryIt: T(
      [['c', '20', 'hyper'], ['φ', '0.8', 'hyper'], ['yₜ', '100', 'gradient']],
      [['20 + 0.8 × 100 = 100.', 'Long-run mean: 20 ÷ 0.2 = 100, so it stays put.'], 'ŷ = 100'],
      'c = 10, φ = 0.5 and the current value is 40.',
      [['next forecast =', 30, undefined, 'param'], ['forecast two steps ahead =', 25, undefined, 'param'], ['long-run mean =', 20, undefined, 'param']],
      ['10 + 0.5 × 40.', '10 + 0.5 × 30.', '10 ÷ (1 − 0.5).'],
      '30, then 25, heading towards 20.',
      'Forecasts glide back to the long-run mean. φ sets how fast.',
    ),
  },
  'ts-regression': {
    formula: F(
      [['ŷ', 'param', 'y'], [' = ', 'plain'], ['b₀', 'hyper', 'b0'], [' + ', 'op'], ['b₁·lag7', 'gradient', 'lag'], [' + ', 'op'], ['b₂·holiday', 'gradient', 'hol']],
      [
        ['b0', 'intercept', 'hyper', 'Baseline level.'],
        ['lag', 'last week’s value', 'gradient', 'Same day last week, scaled by b₁.'],
        ['hol', 'holiday flag', 'gradient', '1 on a holiday, 0 otherwise. b₂ is the holiday uplift.'],
        ['y', 'forecast', 'param', 'Each term is an explicit, checkable effect.'],
      ],
    ),
    tryIt: T(
      [['b₀', '100', 'hyper'], ['b₁', '0.5', 'hyper'], ['b₂', '50', 'hyper']],
      [['Lag7 = 400, not a holiday: 100 + 0.5 × 400 + 0 = 300.'], 'ŷ = 300'],
      'b₀ = 50, b₁ = 0.8, b₂ = 120. Same day last week had 500 views.',
      [['forecast if a holiday =', 570, undefined, 'param'], ['forecast if not =', 450, undefined, 'param']],
      ['50 + 0.8 × 500 + 120.', '50 + 0.8 × 500.'],
      'Holiday: 570. Normal day: 450.',
      'The model says a holiday adds 120 views, an effect you can check against history.',
    ),
  },
  backtesting: {
    formula: F(
      [['folds', 'param', 'f'], [' = ', 'plain'], ['(N − initial)', 'hyper', 'n'], [' ÷ ', 'op', 'div'], ['step', 'gradient', 's']],
      [
        ['n', 'data after the first window', 'hyper', 'Total periods minus the first training window.'],
        ['s', 'step', 'gradient', 'How far the forecast origin moves each time.'],
        ['div', '÷', 'op', 'How many times you can roll forward.'],
        ['f', 'number of tests', 'param', 'Each fold trains on the past and tests on the next stretch.'],
      ],
    ),
    tryIt: T(
      [['N', '60', 'hyper'], ['INITIAL', '40'], ['STEP', '5', 'gradient']],
      [['(60 − 40) ÷ 5 = 4 folds.'], '4 folds'],
      '104 weeks of data. The first training window is 52 weeks, and the origin moves forward 4 weeks each time.',
      [['folds =', 13, undefined, 'param']],
      ['(104 − 52) ÷ 4.'],
      '52 ÷ 4 = 13 folds.',
      'Thirteen honest tests, each forecasting a future the model hasn’t seen.',
    ),
  },
  nowcasting: {
    formula: F(
      [['final', 'param', 'f'], [' ≈ ', 'plain'], ['so far', 'hyper', 'p'], [' ÷ ', 'op', 'div'], ['usual share by now', 'gradient', 's']],
      [
        ['p', 'partial count', 'hyper', 'What has arrived so far.'],
        ['s', 'completeness', 'gradient', 'The share of the final total usually in by this point.'],
        ['div', '÷ · scale up', 'op', 'Gross up the partial number.'],
        ['f', 'nowcast', 'param', 'Breaks down if reporting patterns change.'],
      ],
    ),
    tryIt: T(
      [['BY NOON', '3,000', 'hyper'], ['USUAL SHARE', '40%', 'gradient']],
      [['3,000 ÷ 0.4 = 7,500.'], 'nowcast ≈ 7,500'],
      'By 10am Saturday, a new title has 42,000 weekend views. Usually 35% of weekend viewing is in by then.',
      [['weekend nowcast =', 120000, 100, 'param']],
      ['42,000 ÷ 0.35.'],
      '42,000 ÷ 0.35 = 120,000.',
      'Simple scaling, but only as good as the "usual share" assumption.',
    ),
  },
  'ts-anomalies': {
    formula: F(
      [['z', 'param', 'z'], [' = ', 'plain'], ['(actual − expected)', 'hyper', 'd'], [' ÷ ', 'op', 'div'], ['σ', 'gradient', 's']],
      [
        ['d', 'gap from expectation', 'hyper', 'Expected comes from seasonality and trend, not a flat average.'],
        ['s', 'σ · usual noise', 'gradient', 'Typical size of the residuals.'],
        ['div', '÷ · standardise', 'op', 'Turns the gap into "how many usual wobbles".'],
        ['z', 'anomaly score', 'param', 'Beyond about ±3 is worth an alert.'],
      ],
    ),
    tryIt: T(
      [['EXPECTED', '1,000', 'hyper'], ['σ', '50', 'gradient'], ['ACTUAL', '900']],
      [['(900 − 1,000) ÷ 50 = −2.'], 'z = −2'],
      'Sunday streams are expected at 10,000 with σ = 400. This Sunday had 8,600.',
      [['z =', -3.5, undefined, 'param']],
      ['(8,600 − 10,000) ÷ 400.'],
      '−1,400 ÷ 400 = −3.5.',
      'Three and a half usual wobbles below: worth checking for an outage.',
    ),
  },
  'naive-bayes': {
    formula: F(
      [['P(class | words)', 'param', 'p'], [' ∝ ', 'op', 'prop'], ['P(class)', 'hyper', 'prior'], ['·', 'op'], ['∏ P(word | class)', 'gradient', 'like']],
      [
        ['prior', 'prior', 'hyper', 'How common the class is overall.'],
        ['like', 'word likelihoods', 'gradient', 'Multiplied as if words were independent: the "naive" part.'],
        ['prop', '∝ · then normalise', 'op', 'Compute a score for each class, then divide by their total.'],
        ['p', 'posterior', 'param', 'Bayes’ theorem applied to text.'],
      ],
    ),
    tryIt: T(
      [['P(spam)', '0.5', 'hyper'], ['P("win" | spam)', '0.4', 'gradient'], ['P("win" | ham)', '0.1', 'gradient']],
      [['Spam score: 0.5 × 0.4 = 0.2. Ham score: 0.5 × 0.1 = 0.05.', 'P(spam) = 0.2 ÷ 0.25 = 0.8.'], 'P(spam) = 0.8'],
      'P(spam) = 0.2. P("free" | spam) = 0.5. P("free" | ham) = 0.05. An email contains "free".',
      [['spam score =', 0.1, undefined, 'hyper'], ['ham score =', 0.04, 0.002, 'gradient'], ['P(spam | "free") =', 0.714, 0.01, 'param']],
      ['0.2 × 0.5.', '0.8 × 0.05.', '0.1 ÷ (0.1 + 0.04).'],
      'Scores 0.1 and 0.04, so P(spam) ≈ 0.71.',
      'A strong word can overcome a low prior, but not completely.',
    ),
  },
  'roc-auc': {
    formula: F(
      [['AUC', 'param', 'a'], [' = ', 'plain'], ['P(', 'plain'], ['score₊', 'hyper', 'pos'], [' > ', 'op', 'gt'], ['score₋', 'gradient', 'neg'], [')', 'plain']],
      [
        ['pos', 'a random positive’s score', 'hyper', 'Pick one real positive at random.'],
        ['neg', 'a random negative’s score', 'gradient', 'Pick one real negative at random.'],
        ['gt', '> · ranked higher', 'op', 'Did the model rank the positive above the negative?'],
        ['a', 'AUC', 'param', 'The share of positive–negative pairs ranked correctly. 0.5 is random; 1 is perfect.'],
      ],
    ),
    tryIt: T(
      [['POSITIVES', '0.9, 0.6', 'hyper'], ['NEGATIVES', '0.7, 0.2', 'gradient']],
      [['Pairs: 0.9 > 0.7 ✓, 0.9 > 0.2 ✓, 0.6 > 0.7 ✗, 0.6 > 0.2 ✓.', '3 of 4 correct.'], 'AUC = 0.75'],
      'Positive scores: 0.8, 0.4, 0.3. Negative scores: 0.5, 0.1.',
      [['pairs ranked correctly =', 4], ['AUC =', 0.667, 0.01, 'param']],
      ['Check all 6 positive–negative pairs.', '4 ÷ 6.'],
      '0.8 beats both, 0.4 and 0.3 beat only 0.1: 4 of 6, AUC ≈ 0.67.',
      'AUC only cares about ranking, not whether the scores are calibrated.',
    ),
  },
  'class-imbalance': {
    formula: F(
      [['weight', 'param', 'w'], [' = ', 'plain'], ['N', 'hyper', 'n'], [' ÷ ', 'op', 'div'], ['(k · n_class)', 'gradient', 'nc']],
      [
        ['n', 'total rows', 'hyper', 'All training examples.'],
        ['nc', 'classes × rows in this class', 'gradient', 'k is the number of classes.'],
        ['div', '÷ · balance', 'op', 'Rare classes get big weights.'],
        ['w', 'class weight', 'param', 'Makes each class contribute equally to the loss ("balanced" weighting).'],
      ],
    ),
    tryIt: T(
      [['ROWS', '1,000', 'hyper'], ['POSITIVES', '100', 'gradient']],
      [['Positive weight: 1,000 ÷ (2 × 100) = 5.', 'Negative weight: 1,000 ÷ (2 × 900) ≈ 0.56.'], 'weights 5 and 0.56'],
      '10,000 rows, 200 of them positive (churners).',
      [['positive weight =', 25, undefined, 'param'], ['negative weight =', 0.51, 0.01, 'param']],
      ['10,000 ÷ (2 × 200).', '10,000 ÷ (2 × 9,800).'],
      'Positives 25, negatives ≈ 0.51.',
      'Each churner now counts as much as about 50 non-churners.',
    ),
  },
  baselines: {
    formula: F(
      [['skill', 'param', 's'], [' = ', 'plain'], ['1 − ', 'plain'], ['error_model', 'hyper', 'm'], [' ÷ ', 'op', 'div'], ['error_baseline', 'gradient', 'b']],
      [
        ['m', 'your model’s error', 'hyper', 'MAE, RMSE or error rate.'],
        ['b', 'baseline’s error', 'gradient', 'The same metric for a simple rule: predict the mean, the majority class or last week’s value.'],
        ['div', '÷ · compare', 'op', 'Ratio of errors.'],
        ['s', 'skill score', 'param', '0 means no better than the baseline; 1 is perfect; negative is worse.'],
      ],
    ),
    tryIt: T(
      [['MODEL MAE', '8', 'hyper'], ['BASELINE MAE', '10', 'gradient']],
      [['1 − 8 ÷ 10 = 0.2.'], 'skill = 0.2'],
      'A churn model has a 4% error rate. 5% of users churn, so "nobody churns" has a 5% error rate. A forecast has RMSE 45 vs a baseline’s 50.',
      [['churn model skill =', 0.2, undefined, 'param'], ['forecast skill =', 0.1, undefined, 'param']],
      ['1 − 4 ÷ 5.', '1 − 45 ÷ 50.'],
      'Churn: 0.2. Forecast: 0.1.',
      '96% accuracy sounds great; the baseline shows it’s only a modest gain.',
    ),
  },
  'random-forests': {
    formula: F(
      [['Var(avg)', 'param', 'v'], [' = ', 'plain'], ['ρσ²', 'hyper', 'rho'], [' + ', 'op'], ['(1 − ρ)σ² ÷ B', 'gradient', 'b']],
      [
        ['rho', 'correlated part', 'hyper', 'ρ is how similar the trees are. This part never shrinks, however many trees.'],
        ['b', 'averaged-away part', 'gradient', 'Shrinks as you add trees (B).'],
        ['v', 'variance of the forest', 'param', 'Random feature choice lowers ρ, which is why forests beat plain bagging.'],
      ],
    ),
    tryIt: T(
      [['σ²', '1'], ['ρ', '0', 'hyper'], ['B', '100', 'gradient']],
      [['0 + 1 ÷ 100 = 0.01.', 'Independent trees: variance falls 100-fold.'], 'Var = 0.01'],
      'σ² = 1 and the trees have correlation ρ = 0.3.',
      [['with 100 trees =', 0.307, 0.005, 'param'], ['with endless trees =', 0.3, undefined, 'param']],
      ['0.3 + 0.7 ÷ 100.', 'The second term goes to 0.'],
      '100 trees: 0.307. Limit: 0.3.',
      'Past a point, more trees barely help. Making them less alike does.',
    ),
  },
  glms: {
    formula: F(
      [['rate', 'param', 'r'], [' = ', 'plain'], ['e', 'op', 'exp'], ['^(', 'plain'], ['b₀', 'hyper', 'b0'], [' + ', 'op'], ['b₁x', 'gradient', 'b1'], [')', 'plain']],
      [
        ['b0', 'intercept', 'hyper', 'Log of the baseline rate.'],
        ['b1', 'feature effect', 'gradient', 'On the log scale. Each 1-unit rise in x multiplies the rate by e^b₁.'],
        ['exp', 'e^ · log link', 'op', 'Keeps predicted counts positive.'],
        ['r', 'expected count', 'param', 'A Poisson GLM.'],
      ],
    ),
    tryIt: T(
      [['b₁', '0.1', 'gradient']],
      [['e^0.1 ≈ 1.105.', 'Each extra unit of x means about 10.5% more events.'], '× 1.105'],
      'Two Poisson models have coefficients b₁ = 0.2 and b₁ = −0.5.',
      [['multiplier for b₁ = 0.2 =', 1.221, 0.01, 'param'], ['multiplier for b₁ = −0.5 =', 0.607, 0.01, 'param']],
      ['e^0.2.', 'e^−0.5.'],
      'e^0.2 ≈ 1.22 (22% more). e^−0.5 ≈ 0.61 (39% fewer).',
      'Coefficients in log-link models are read as percentage changes.',
    ),
  },
};

// Real "not the right tool" advice where the first draft said "Nothing specific".
export const notWhenFix: Record<string, string[]> = {
  'pmf-pdf-cdf': ['You only need a single summary (a mean or a rate): the full distribution is overkill.'],
  entropy: ['You need to know which outcome is likely, not just how uncertain things are: look at the probabilities themselves.'],
  'cross-entropy-kl': ['You care about ranking rather than probabilities: AUC is the more direct measure.', 'Comparing distributions with no overlap: KL becomes infinite, so use a distance like Wasserstein.'],
  'matrices-data': ['Data with nested or irregular structure (sessions inside users, free text) doesn’t fit a flat grid without feature engineering first.'],
  'learning-types': ['A simple rule or SQL query already answers the question: no learning needed.'],
  'features-labels': ['There’s no reliable label: start with unsupervised exploration or create labels first.'],
  'no-free-lunch': ['You already have a strong, well-tested approach for this exact kind of data: don’t re-search from scratch.'],
  'choosing-k': ['Business rules already define the segments (plan type, region): use those instead of clustering.'],
  activations: ['Linear or tree models: there are no activation functions to choose.'],
  'deep-regularisation': ['The model already underfits: regularising makes it worse. Add capacity or features first.'],
  'ate-att-cate': ['There’s no credible way to estimate counterfactuals in your data: labelling the estimand won’t fix the design.'],
  autocorrelation: ['Data without a natural order in time: lags are meaningless.'],
  'forecast-evaluation': ['A single forecast for a one-off event: there’s no track record to score yet.'],
  'ts-anomalies': ['The cause of the spike is already known (a planned launch): annotate it rather than alerting.'],
  projections: ['Relationships are strongly curved: a flat projection misses them. Use non-linear models.'],
  convexity: ['Neural networks: their losses aren’t convex, so guarantees don’t apply, though gradient descent still works well in practice.'],
};
