import type { Full } from './helpers.ts';
import { F, T } from './enrichKit.ts';

// Third batch: probability, inference, models, deep learning, specialist and applied.
export const enrich3: Record<string, Full> = {
  'joint-marginal': {
    formula: F(
      [['P(A | B)', 'param', 'c'], [' = ', 'plain'], ['P(A and B)', 'hyper', 'j'], [' ÷ ', 'op', 'div'], ['P(B)', 'gradient', 'm']],
      [
        ['j', 'joint', 'hyper', 'One cell of the table: both things happening.'],
        ['m', 'marginal', 'gradient', 'A row or column total: B happening, whatever else.'],
        ['div', '÷ · zoom in', 'op', 'Restrict to the B row, then ask what share also has A.'],
        ['c', 'conditional', 'param', 'Dividing by a different total gives a different question.'],
      ],
    ),
    tryIt: T(
      [['TV & FINISHED', '30 of 100', 'hyper'], ['TV', '50 of 100', 'gradient']],
      [['P(finished | TV) = 30 ÷ 50 = 0.6.'], '0.6'],
      '1,000 users: 400 on mobile, 600 on desktop. 40 mobile users converted and 90 desktop users converted.',
      [['P(convert | mobile) =', 0.1, undefined, 'param'], ['P(convert) =', 0.13, undefined, 'gradient'], ['P(mobile | convert) =', 0.308, 0.01, 'param']],
      ['40 ÷ 400.', '(40 + 90) ÷ 1,000.', '40 ÷ 130.'],
      '0.1, 0.13 and about 0.31.',
      'Same table, three different questions. Always check which total you divide by.',
    ),
  },
  'posterior-predictive': {
    formula: F(
      [['P(next = yes)', 'param', 'p'], [' = ', 'plain'], ['(a + k)', 'hyper', 'num'], [' ÷ ', 'op', 'div'], ['(a + b + n)', 'gradient', 'den']],
      [
        ['num', 'prior + observed successes', 'hyper', 'a acts like successes you’d already seen; k is what you saw.'],
        ['den', 'prior + observed total', 'gradient', 'a + b prior trials plus n real ones.'],
        ['div', '÷', 'op', 'The posterior mean of a Beta–Binomial.'],
        ['p', 'chance the next one succeeds', 'param', 'Averaged over every plausible rate, not just one guess.'],
      ],
    ),
    tryIt: T(
      [['PRIOR', 'Beta(1, 1)', 'hyper'], ['DATA', '3 of 8', 'gradient']],
      [['(1 + 3) ÷ (1 + 1 + 8) = 4 ÷ 10 = 0.4.'], '0.4'],
      'Prior Beta(2, 8) for a trailer’s click rate. Then 30 clicks from 100 views.',
      [['P(next viewer clicks) =', 0.291, 0.005, 'param']],
      ['(2 + 30) ÷ (2 + 8 + 100).'],
      '32 ÷ 110 ≈ 0.29.',
      'The prior nudges the raw 30% slightly towards its own 20%.',
    ),
  },
  'bayesian-ab': {
    formula: F(
      [['P(B > A)', 'param', 'p'], [' ≈ ', 'plain'], ['Φ', 'op', 'phi'], ['(', 'plain'], ['(p_B − p_A)', 'hyper', 'd'], [' ÷ ', 'op'], ['√(s_A² + s_B²)', 'gradient', 's'], [')', 'plain']],
      [
        ['d', 'difference in posterior means', 'hyper', 'How far ahead B looks.'],
        ['s', 'combined uncertainty', 'gradient', 'Posterior standard deviations of each rate, combined.'],
        ['phi', 'Φ · normal CDF', 'op', 'Turns "how many uncertainties ahead" into a probability.'],
        ['p', 'chance B is better', 'param', 'A direct answer to the question stakeholders ask.'],
      ],
    ),
    tryIt: T(
      [['DIFFERENCE', '0.02', 'hyper'], ['COMBINED SD', '0.01', 'gradient']],
      [['z = 0.02 ÷ 0.01 = 2.', 'Φ(2) ≈ 0.977.'], '≈ 98% chance B is better'],
      'B’s conversion is 0.01 higher. Each rate has a posterior SD of 0.005.',
      [['z =', 1.414, 0.01, 'hyper'], ['P(B > A) =', 0.921, 0.01, 'param']],
      ['0.01 ÷ √(0.005² + 0.005²).', 'Φ(1.41).'],
      'z ≈ 1.41, so P(B > A) ≈ 0.92.',
      '92% sounds strong, but also check how big the gain is and what a wrong call would cost.',
    ),
  },
  'thompson-sampling': {
    formula: F(
      [['θ̃ₖ', 'param', 't'], [' ~ ', 'op', 'draw'], ['Beta(', 'plain'], ['1 + wins', 'hyper', 'w'], [', ', 'plain'], ['1 + losses', 'gradient', 'l'], [')', 'plain']],
      [
        ['w', 'successes for option k', 'hyper', 'Clicks so far, plus 1 from a flat prior.'],
        ['l', 'failures for option k', 'gradient', 'Non-clicks so far, plus 1.'],
        ['draw', '~ · draw at random', 'op', 'Draw one plausible rate per option from its posterior.'],
        ['t', 'sampled rate', 'param', 'Show the option with the highest draw. Uncertain options sometimes win, which is the exploring.'],
      ],
    ),
    tryIt: T(
      [['A', '3 wins, 1 loss', 'hyper']],
      [['Posterior Beta(4, 2), mean 4 ÷ 6 ≈ 0.67.'], 'mean ≈ 0.67'],
      'Artwork A: 5 clicks from 20 views. Artwork B: 2 clicks from 5 views. Flat Beta(1, 1) priors.',
      [['A’s posterior mean =', 0.273, 0.01, 'param'], ['B’s posterior mean =', 0.429, 0.01, 'param']],
      ['Beta(6, 16): 6 ÷ 22.', 'Beta(3, 4): 3 ÷ 7.'],
      'A ≈ 0.27, B ≈ 0.43.',
      'B looks better but rests on 5 views, so its draws vary a lot. A still wins some draws and keeps being tested.',
    ),
  },
  'pmf-pdf-cdf': {
    formula: F(
      [['F(x)', 'param', 'f'], [' = ', 'plain'], ['P(X ≤ x)', 'hyper', 'p'], ['   P(a < X ≤ b)', 'gradient', 'ab'], [' = ', 'plain'], ['F(b) − F(a)', 'op', 'diff']],
      [
        ['p', 'chance of at most x', 'hyper', 'Add up all the probability to the left of x.'],
        ['f', 'CDF', 'param', 'Rises from 0 to 1.'],
        ['ab', 'chance of landing between a and b', 'gradient', 'A range.'],
        ['diff', 'subtract two CDF values', 'op', 'Everything up to b minus everything up to a.'],
      ],
    ),
    tryIt: T(
      [['FAIR DIE', '1 to 6']],
      [['F(2) = P(roll ≤ 2) = 2 ÷ 6 ≈ 0.33.'], 'F(2) ≈ 0.33'],
      'A fair die again.',
      [['F(4) =', 0.667, 0.01, 'param'], ['P(2 < X ≤ 5) =', 0.5, undefined, 'gradient']],
      ['4 ÷ 6.', 'F(5) − F(2) = 5/6 − 2/6.'],
      'F(4) ≈ 0.67. P(2 < X ≤ 5) = 3/6 = 0.5.',
      'Percentiles, service levels and p-values are all read off a CDF.',
    ),
  },
  'linearity-expectation': {
    formula: F(
      [['E[X + Y]', 'param', 'e'], [' = ', 'plain'], ['E[X]', 'hyper', 'x'], [' + ', 'op', 'plus'], ['E[Y]', 'gradient', 'y']],
      [
        ['x', 'average of X', 'hyper', 'Expected value of the first quantity.'],
        ['y', 'average of Y', 'gradient', 'Expected value of the second.'],
        ['plus', '+ · always adds', 'op', 'True even when X and Y are dependent.'],
        ['e', 'average of the total', 'param', 'Split a hard total into easy pieces.'],
      ],
    ),
    tryIt: T(
      [['CAMPAIGN 1', '200'], ['CAMPAIGN 2', '300']],
      [['Expected total: 200 + 300 = 500.'], '500'],
      'Three campaigns expect 100, 250 and 150 sign-ups. Separately, a playlist of 50 songs is shuffled: each song has a 1/50 chance of staying in its slot.',
      [['expected total sign-ups =', 500, undefined, 'param'], ['expected songs in their original slot =', 1, undefined, 'param']],
      ['100 + 250 + 150.', '50 × 1/50.'],
      '500 sign-ups. Exactly 1 song on average, for any playlist length.',
      'The shuffled-playlist answer looks hard and is one line with linearity.',
    ),
  },
  uniform: {
    formula: F(
      [['P(a < X < b)', 'param', 'p'], [' = ', 'plain'], ['(b − a)', 'hyper', 'w'], [' ÷ ', 'op', 'div'], ['(max − min)', 'gradient', 'r']],
      [
        ['w', 'width of your interval', 'hyper', 'How much of the range you’re asking about.'],
        ['r', 'width of the whole range', 'gradient', 'Everything that can happen.'],
        ['div', '÷ · share', 'op', 'Probability is just the share of the range.'],
        ['p', 'probability', 'param', 'The mean is the midpoint, (min + max) ÷ 2.'],
      ],
    ),
    tryIt: T(
      [['RANGE', '0 to 1']],
      [['P(X < 0.3) = 0.3 ÷ 1 = 0.3.'], '0.3'],
      'A bus arrives at a uniformly random time in the next 10 minutes.',
      [['P(wait under 3 min) =', 0.3, undefined, 'param'], ['mean wait (min) =', 5, undefined, 'param']],
      ['3 ÷ 10.', '(0 + 10) ÷ 2.'],
      '0.3 and 5 minutes.',
      'Flat distributions make probability a matter of length.',
    ),
  },
  'gamma-beta': {
    formula: F(
      [['mean of Beta(a, b)', 'param', 'm'], [' = ', 'plain'], ['a', 'hyper', 'a'], [' ÷ ', 'op', 'div'], ['(a + b)', 'gradient', 'ab']],
      [
        ['a', 'a · successes-like', 'hyper', 'Pulls the curve towards 1.'],
        ['ab', 'a + b · strength', 'gradient', 'Larger totals mean a narrower, more confident curve.'],
        ['div', '÷', 'op', 'The share of "successes".'],
        ['m', 'expected rate', 'param', 'After data: a + successes, b + failures.'],
      ],
    ),
    tryIt: T(
      [['PRIOR', 'Beta(3, 7)', 'hyper']],
      [['Mean: 3 ÷ 10 = 0.3.'], '0.3'],
      'A completion-rate prior Beta(8, 12). Then 10 of 20 viewers complete.',
      [['prior mean =', 0.4, undefined, 'param'], ['posterior mean =', 0.45, undefined, 'param']],
      ['8 ÷ 20.', 'Beta(18, 22): 18 ÷ 40.'],
      '0.4, then 0.45.',
      'The data (50%) pulls the estimate halfway, because prior and data carry equal weight here.',
    ),
  },
  't-chi-squared': {
    formula: F(
      [['χ²', 'param', 'c'], [' = ', 'plain'], ['Σ', 'op', 'sum'], [' ', 'plain'], ['(O − E)²', 'hyper', 'o'], [' ÷ ', 'op'], ['E', 'gradient', 'e']],
      [
        ['o', 'squared gap', 'hyper', 'Observed count minus expected count, squared.'],
        ['e', 'expected count', 'gradient', 'What you’d see if there were no difference.'],
        ['sum', 'Σ · add across categories', 'op', 'One term per cell.'],
        ['c', 'chi-squared statistic', 'param', 'Bigger means the counts are less like the expectation. Compare with the chi-squared distribution.'],
      ],
    ),
    tryIt: T(
      [['OBSERVED', '30, 20', 'hyper'], ['EXPECTED', '25, 25', 'gradient']],
      [['(5² ÷ 25) + (5² ÷ 25) = 1 + 1 = 2.'], 'χ² = 2'],
      'Two cases. Observed 60 and 40 with expected 50 and 50. Then three genres observed 50, 30, 20 with expected 40, 40, 20.',
      [['first χ² =', 4, undefined, 'param'], ['second χ² =', 5, undefined, 'param']],
      ['100 ÷ 50 + 100 ÷ 50.', '100 ÷ 40 + 100 ÷ 40 + 0.'],
      '4 and 5.',
      'For 1 degree of freedom, χ² above 3.84 is significant at 5%.',
    ),
  },
  mixtures: {
    formula: F(
      [['f(x)', 'param', 'f'], [' = ', 'plain'], ['π', 'hyper', 'pi'], ['·f₁(x)', 'gradient', 'f1'], [' + ', 'op'], ['(1 − π)', 'hyper', 'pi2'], ['·f₂(x)', 'gradient', 'f2']],
      [
        ['pi', 'π · share of group 1', 'hyper', 'How much of the population is in the first group.'],
        ['f1', 'group 1’s distribution', 'gradient', 'E.g. casual viewers’ session lengths.'],
        ['pi2', '1 − π · share of group 2', 'hyper', 'The rest.'],
        ['f2', 'group 2’s distribution', 'gradient', 'E.g. binge viewers.'],
        ['f', 'the blend', 'param', 'The overall mean is the same weighted blend of group means.'],
      ],
    ),
    tryIt: T(
      [['π', '0.5', 'hyper'], ['MEANS', '10 and 30', 'gradient']],
      [['0.5 × 10 + 0.5 × 30 = 20.'], 'overall mean 20'],
      '70% of viewers are casual (mean session 20 min) and 30% are bingers (mean 120 min).',
      [['overall mean (min) =', 50, undefined, 'param']],
      ['0.7 × 20 + 0.3 × 120.'],
      '14 + 36 = 50 minutes.',
      'Almost nobody watches for 50 minutes: the average describes neither group.',
    ),
  },
  'law-large-numbers': {
    formula: F(
      [['error of x̄', 'param', 'e'], [' ≈ ', 'plain'], ['σ', 'hyper', 's'], [' ÷ ', 'op', 'div'], ['√n', 'gradient', 'n']],
      [
        ['s', 'σ · spread of single values', 'hyper', 'How variable one observation is.'],
        ['n', '√n · sample size', 'gradient', 'Error shrinks with the square root of n.'],
        ['div', '÷', 'op', 'More data, smaller wobble.'],
        ['e', 'typical error of the average', 'param', 'Quadruple n to halve it.'],
      ],
    ),
    tryIt: T(
      [['σ', '20', 'hyper'], ['n', '25', 'gradient']],
      [['20 ÷ 5 = 4.'], 'error ≈ 4'],
      'Session length has σ = 10 minutes.',
      [['typical error with n = 100 =', 1, undefined, 'param'], ['with n = 400 =', 0.5, undefined, 'param']],
      ['10 ÷ √100.', '10 ÷ √400.'],
      '1 minute, then 0.5.',
      'Four times the data for half the error: precision gets expensive.',
    ),
  },
  'regression-to-mean': {
    formula: F(
      [['expected next', 'param', 'n'], [' = ', 'plain'], ['mean', 'gradient', 'm'], [' + ', 'op'], ['r', 'hyper', 'r'], ['·', 'op'], ['(this − mean)', 'hyper', 'd']],
      [
        ['m', 'average', 'gradient', 'Where things tend to settle.'],
        ['r', 'r · how much is skill', 'hyper', 'Correlation between one period and the next. 1 = all skill; 0 = all luck.'],
        ['d', 'how extreme this result was', 'hyper', 'Distance from the average.'],
        ['n', 'best guess for next time', 'param', 'Only the skill share of the extremeness carries over.'],
      ],
    ),
    tryIt: T(
      [['MEAN', '50', 'gradient'], ['r', '0.6', 'hyper'], ['THIS SEASON', '80']],
      [['50 + 0.6 × 30 = 68.'], '68'],
      'The average title scores 50. A new show scored 90 in season one.',
      [['expected season two if r = 0.5 =', 70, undefined, 'param'], ['if r = 0.8 =', 82, undefined, 'param']],
      ['50 + 0.5 × 40.', '50 + 0.8 × 40.'],
      '70 and 82.',
      'A "slump" to 70 might just be luck not repeating.',
    ),
  },
  'monte-carlo': {
    formula: F(
      [['estimate', 'param', 'e'], [' = ', 'plain'], ['(1/N)', 'op', 'n'], [' Σ ', 'op'], ['f(random draw)', 'hyper', 'f']],
      [
        ['f', 'one simulated outcome', 'hyper', 'Run the model once with random inputs.'],
        ['n', 'average over N runs', 'op', 'Error shrinks like 1 ÷ √N.'],
        ['e', 'Monte Carlo estimate', 'param', 'Any average, probability or percentile you can simulate.'],
      ],
    ),
    tryIt: T(
      [['DARTS', '100'], ['INSIDE QUARTER CIRCLE', '78', 'hyper']],
      [['Area ratio is π ÷ 4, so π ≈ 4 × 0.78 = 3.12.'], 'π ≈ 3.12'],
      'Throw 1,000 darts at a unit square and 785 land inside the quarter circle. Then try 2,000 darts with 1,600 inside.',
      [['π estimate from 1,000 darts =', 3.14, 0.005, 'param'], ['from 2,000 darts =', 3.2, undefined, 'param']],
      ['4 × 785 ÷ 1,000.', '4 × 1,600 ÷ 2,000.'],
      '3.14, then 3.2.',
      'More darts don’t guarantee a closer answer each time, just a smaller typical error.',
    ),
  },
  'markov-chains': {
    formula: F(
      [['p', 'param', 'p'], ['ₜ₊₁', 'plain'], [' = ', 'plain'], ['pₜ', 'hyper', 'pt'], [' · ', 'op', 'times'], ['P', 'gradient', 'm']],
      [
        ['pt', 'today’s mix', 'hyper', 'Share of users in each state now.'],
        ['m', 'transition matrix', 'gradient', 'Chance of moving from each state to each other state.'],
        ['times', '· apply one step', 'op', 'Push today’s mix through the transitions.'],
        ['p', 'tomorrow’s mix', 'param', 'Repeat and it settles to a stationary mix.'],
      ],
    ),
    tryIt: T(
      [['STAY WATCHING', '0.5', 'gradient'], ['RETURN FROM LEFT', '0.5', 'gradient']],
      [['Start watching. Next: 0.5 watching.', 'After two: 0.5 × 0.5 + 0.5 × 0.5 = 0.5.'], '0.5'],
      'Watching → watching 0.7, watching → left 0.3. Left → watching 0.4, left → left 0.6. Everyone starts watching.',
      [['P(watching) after 1 step =', 0.7, undefined, 'param'], ['after 2 steps =', 0.61, undefined, 'param'], ['long run =', 0.571, 0.01, 'param']],
      ['Straight from the matrix.', '0.7 × 0.7 + 0.3 × 0.4.', 'Balance: 0.4 ÷ (0.3 + 0.4).'],
      '0.7, then 0.61, settling at 4/7 ≈ 0.57.',
      'The starting point fades; the transitions decide the long run.',
    ),
  },
  'sampling-bias': {
    formula: F(
      [['weight', 'param', 'w'], [' = ', 'plain'], ['population share', 'gradient', 'pop'], [' ÷ ', 'op', 'div'], ['sample share', 'hyper', 'samp']],
      [
        ['pop', 'share in the population', 'gradient', 'From a census or your full user base.'],
        ['samp', 'share in your sample', 'hyper', 'Who actually responded.'],
        ['div', '÷ · reweight', 'op', 'Over-represented groups count less; under-represented count more.'],
        ['w', 'survey weight', 'param', 'Only fixes biases you can measure.'],
      ],
    ),
    tryIt: T(
      [['POPULATION', '50% under 30', 'gradient'], ['SAMPLE', '25% under 30', 'hyper']],
      [['Under-30 weight: 0.5 ÷ 0.25 = 2.'], 'weight = 2'],
      'Your users are 50% under 35, but 80% of survey replies came from under-35s.',
      [['weight for under-35s =', 0.625, undefined, 'param'], ['weight for 35+ =', 2.5, undefined, 'param']],
      ['0.5 ÷ 0.8.', '0.5 ÷ 0.2.'],
      '0.625 and 2.5.',
      'Each older respondent now speaks for four younger ones.',
    ),
  },
  'ab-testing': {
    formula: F(
      [['n per group', 'param', 'n'], [' ≈ ', 'plain'], ['16', 'hyper', 'k'], [' · ', 'op'], ['p(1 − p)', 'gradient', 'v'], [' ÷ ', 'op'], ['δ²', 'hyper', 'd']],
      [
        ['k', '16 · rule of thumb', 'hyper', 'Gives about 80% power at 5% significance.'],
        ['v', 'p(1 − p) · noise', 'gradient', 'Variance of a conversion with base rate p.'],
        ['d', 'δ² · smallest effect', 'hyper', 'The minimum difference worth detecting, squared. Halving δ quadruples n.'],
        ['n', 'users needed per group', 'param', 'Plan this before starting.'],
      ],
    ),
    tryIt: T(
      [['p', '0.1', 'gradient'], ['δ', '0.01', 'hyper']],
      [['16 × 0.09 ÷ 0.0001 = 14,400 per group.'], 'n ≈ 14,400'],
      'Base conversion 5%. Work out n for a 0.5-point lift, then for a 1-point lift.',
      [['n for δ = 0.005 =', 30400, 100, 'param'], ['n for δ = 0.01 =', 7600, 50, 'param']],
      ['16 × 0.0475 ÷ 0.000025.', '16 × 0.0475 ÷ 0.0001.'],
      '30,400 and 7,600 per group.',
      'Small effects on rare events need big samples.',
    ),
  },
  'bayesian-inference': {
    formula: F(
      [['posterior', 'param', 'post'], [' ∝ ', 'op', 'prop'], ['likelihood', 'gradient', 'lik'], [' × ', 'op'], ['prior', 'hyper', 'prior']],
      [
        ['prior', 'prior', 'hyper', 'What you believed before the data.'],
        ['lik', 'likelihood', 'gradient', 'How probable the data is under each hypothesis.'],
        ['prop', '∝ · then normalise', 'op', 'Multiply, then divide by the total so it sums to 1.'],
        ['post', 'posterior', 'param', 'Your updated belief.'],
      ],
    ),
    tryIt: T(
      [['FAIR vs BIASED (0.8)', '50 / 50 prior', 'hyper'], ['DATA', '1 head', 'gradient']],
      [['Likelihoods: 0.5 and 0.8.', 'Posterior biased: 0.8 ÷ (0.5 + 0.8) ≈ 0.62.'], '≈ 0.62'],
      'Same two coins, same 50/50 prior. You see 3 heads in a row.',
      [['likelihood under biased coin =', 0.512, 0.005, 'gradient'], ['P(biased | 3 heads) =', 0.804, 0.01, 'param']],
      ['0.8³.', '0.512 ÷ (0.512 + 0.125).'],
      '0.512, and a posterior of about 0.80.',
      'Each head shifts belief further. Three already make "biased" four times likelier than "fair".',
    ),
  },
  'matrices-data': {
    formula: F(
      [['ŷ', 'param', 'y'], [' = ', 'plain'], ['X', 'hyper', 'x'], [' · ', 'op', 'dot'], ['w', 'gradient', 'w']],
      [
        ['x', 'X · data matrix', 'hyper', 'One row per example, one column per feature.'],
        ['w', 'w · weights', 'gradient', 'One weight per feature.'],
        ['dot', '· · row times weights', 'op', 'Each row’s features multiplied by the weights and added.'],
        ['y', 'all predictions at once', 'param', 'One number per row.'],
      ],
    ),
    tryIt: T(
      [['ROW', '(2, 1)', 'hyper'], ['w', '(3, 4)', 'gradient']],
      [['2 × 3 + 1 × 4 = 10.'], 'ŷ = 10'],
      'X has rows (1, 2) and (3, 1). Weights w = (2, 1).',
      [['prediction for row 1 =', 4, undefined, 'param'], ['prediction for row 2 =', 7, undefined, 'param']],
      ['1 × 2 + 2 × 1.', '3 × 2 + 1 × 1.'],
      '4 and 7.',
      'This one multiplication is what linear regression does to a whole table.',
    ),
  },
  svm: {
    formula: F(
      [['margin', 'param', 'm'], [' = ', 'plain'], ['2', 'plain'], [' ÷ ', 'op', 'div'], ['‖w‖', 'hyper', 'w']],
      [
        ['w', '‖w‖ · weight length', 'hyper', 'The length of the boundary’s weight vector.'],
        ['div', '÷', 'op', 'Smaller weights mean a wider street.'],
        ['m', 'margin width', 'param', 'The SVM finds the widest margin that separates the classes.'],
      ],
    ),
    tryIt: T(
      [['w', '(0, 2)', 'hyper']],
      [['‖w‖ = 2.', 'Margin = 2 ÷ 2 = 1.'], 'margin = 1'],
      'Two boundaries with weights w = (3, 4) and w = (0.6, 0.8).',
      [['margin for (3, 4) =', 0.4, undefined, 'param'], ['margin for (0.6, 0.8) =', 2, undefined, 'param']],
      ['‖(3, 4)‖ = 5, so 2 ÷ 5.', '‖(0.6, 0.8)‖ = 1, so 2 ÷ 1.'],
      '0.4 and 2.',
      'Same direction, smaller weights, five times the margin.',
    ),
  },
  'pr-curve': {
    formula: F(
      [['precision', 'param', 'p'], [' = ', 'plain'], ['TP ÷ (TP + FP)', 'hyper', 'pp'], ['   recall', 'param', 'r'], [' = ', 'plain'], ['TP ÷ (TP + FN)', 'gradient', 'rr']],
      [
        ['pp', 'of those flagged, how many were right', 'hyper', 'Trustworthiness of the flags.'],
        ['rr', 'of the real positives, how many were found', 'gradient', 'Completeness.'],
        ['p', 'precision', 'param', 'Usually rises as the threshold goes up.'],
        ['r', 'recall', 'param', 'Usually falls as the threshold goes up.'],
      ],
    ),
    tryIt: T(
      [['TP', '40', 'hyper'], ['FP', '40'], ['FN', '10', 'gradient']],
      [['Precision 40 ÷ 80 = 0.5. Recall 40 ÷ 50 = 0.8.'], 'P 0.5, R 0.8'],
      'Raise the threshold: now TP = 30, FP = 10, FN = 70.',
      [['precision =', 0.75, undefined, 'param'], ['recall =', 0.3, undefined, 'param']],
      ['30 ÷ 40.', '30 ÷ 100.'],
      'Precision 0.75, recall 0.3.',
      'Stricter flags are more trustworthy but miss far more. The PR curve shows every trade-off at once.',
    ),
  },
  'hyperparameter-tuning': {
    formula: F(
      [['P(hit top 5%)', 'param', 'p'], [' = ', 'plain'], ['1 − ', 'plain'], ['0.95', 'gradient', 'miss'], ['ⁿ', 'hyper', 'n']],
      [
        ['miss', 'chance one random trial misses the top 5%', 'gradient', 'Each random setting has a 95% chance of not being in the best 5%.'],
        ['n', 'n · number of trials', 'hyper', 'All n must miss for you to miss.'],
        ['p', 'chance at least one trial is near-best', 'param', 'Why random search works with modest budgets.'],
      ],
    ),
    tryIt: T(
      [['TRIALS', '10', 'hyper']],
      [['1 − 0.95¹⁰ ≈ 1 − 0.60 = 0.40.'], '≈ 40%'],
      'Work it out for 20 random trials, then 60.',
      [['20 trials =', 0.642, 0.01, 'param'], ['60 trials =', 0.954, 0.01, 'param']],
      ['1 − 0.95²⁰.', '1 − 0.95⁶⁰.'],
      'About 64% and 95%.',
      'Sixty random trials almost always land one in the top 5% of settings.',
    ),
  },
  interpretability: {
    formula: F(
      [['prediction', 'param', 'p'], [' = ', 'plain'], ['base value', 'gradient', 'b'], [' + ', 'op'], ['Σ φᵢ', 'hyper', 'phi']],
      [
        ['b', 'base value', 'gradient', 'The average prediction across the data.'],
        ['phi', 'SHAP values', 'hyper', 'Each feature’s push up or down for this one prediction.'],
        ['p', 'this prediction', 'param', 'The pushes always add up exactly to the prediction.'],
      ],
    ),
    tryIt: T(
      [['BASE', '0.30', 'gradient'], ['φ', '+0.20, −0.10', 'hyper']],
      [['0.30 + 0.20 − 0.10 = 0.40.'], '0.40'],
      'Base churn risk 0.2. For one user: tenure +0.15, recent viewing −0.05, payment failures +0.10.',
      [['predicted risk =', 0.4, undefined, 'param']],
      ['0.2 + 0.15 − 0.05 + 0.10.'],
      '0.4.',
      'Payment failures and tenure explain why this user scores twice the average.',
    ),
  },
  gmm: {
    formula: F(
      [['P(group 1 | x)', 'param', 'r'], [' = ', 'plain'], ['π₁f₁(x)', 'hyper', 'a'], [' ÷ ', 'op', 'div'], ['(π₁f₁(x) + π₂f₂(x))', 'gradient', 'b']],
      [
        ['a', 'group 1’s share × density', 'hyper', 'How well group 1 explains this point, weighted by its size.'],
        ['b', 'total over groups', 'gradient', 'The same for every group, added.'],
        ['div', '÷', 'op', 'Bayes’ theorem again.'],
        ['r', 'responsibility', 'param', 'The soft membership of this point in group 1.'],
      ],
    ),
    tryIt: T(
      [['π', '0.5 / 0.5', 'hyper'], ['DENSITIES', '0.3 / 0.1', 'gradient']],
      [['0.15 ÷ (0.15 + 0.05) = 0.75.'], '0.75'],
      'A viewer’s session has density 0.2 under "casual" and 0.6 under "binge".',
      [['P(casual) with π = 0.5 each =', 0.25, undefined, 'param'], ['P(casual) if 80% are casual =', 0.571, 0.01, 'param']],
      ['0.1 ÷ (0.1 + 0.3).', '0.16 ÷ (0.16 + 0.12).'],
      '0.25, then about 0.57.',
      'How common a group is matters as much as how well it fits.',
    ),
  },
  'choosing-k': {
    formula: F(
      [['s', 'param', 's'], [' = ', 'plain'], ['(b − a)', 'hyper', 'd'], [' ÷ ', 'op', 'div'], ['max(a, b)', 'gradient', 'm']],
      [
        ['d', 'b − a', 'hyper', 'a: average distance to own cluster. b: to the nearest other cluster.'],
        ['m', 'larger of the two', 'gradient', 'Scales the score to −1 … 1.'],
        ['div', '÷', 'op', 'Divide the gap by the larger distance.'],
        ['s', 'silhouette', 'param', 'Near 1: snug. Near 0: on the fence. Negative: probably in the wrong cluster.'],
      ],
    ),
    tryIt: T(
      [['a', '1', 'hyper'], ['b', '4', 'gradient']],
      [['(4 − 1) ÷ 4 = 0.75.'], 's = 0.75'],
      'Point P has a = 2, b = 5. Point Q has a = 4, b = 4.4.',
      [['s for P =', 0.6, undefined, 'param'], ['s for Q =', 0.091, 0.01, 'param']],
      ['3 ÷ 5.', '0.4 ÷ 4.4.'],
      'P ≈ 0.6 (clearly placed). Q ≈ 0.09 (on the fence).',
      'Average silhouettes across k values to compare segmentations.',
    ),
  },
  pca: {
    formula: F(
      [['explained', 'param', 'e'], [' = ', 'plain'], ['λₖ', 'hyper', 'l'], [' ÷ ', 'op', 'div'], ['Σ λ', 'gradient', 's']],
      [
        ['l', 'λₖ · component variance', 'hyper', 'The eigenvalue: how much spread lies along component k.'],
        ['s', 'total variance', 'gradient', 'All eigenvalues added.'],
        ['div', '÷ · share', 'op', 'The fraction of the data’s spread this direction captures.'],
        ['e', 'variance explained', 'param', 'Keep enough components to explain most of it.'],
      ],
    ),
    tryIt: T(
      [['λ', '8, 2', 'hyper']],
      [['PC1: 8 ÷ 10 = 0.8.'], '80%'],
      'Eigenvalues are 6, 3 and 1.',
      [['PC1 explains =', 0.6, undefined, 'param'], ['first two together =', 0.9, undefined, 'param']],
      ['6 ÷ 10.', '(6 + 3) ÷ 10.'],
      '60%, and 90% with two components.',
      'Three features compress to two with only 10% of the spread lost.',
    ),
  },
  activations: {
    formula: F(
      [['ReLU(z)', 'param', 'r'], [' = ', 'plain'], ['max(0, z)', 'hyper', 'm'], ['   σ(z)', 'param', 's'], [' = ', 'plain'], ['1 ÷ (1 + e⁻ᶻ)', 'gradient', 'sig']],
      [
        ['m', 'max(0, z)', 'hyper', 'Zero for negatives, unchanged for positives.'],
        ['r', 'ReLU', 'param', 'The default bend in hidden layers.'],
        ['sig', 'logistic squash', 'gradient', 'Maps any number into 0 … 1.'],
        ['s', 'sigmoid', 'param', 'Used for probabilities at the output.'],
      ],
    ),
    tryIt: T(
      [['z', '−1, 2', 'hyper']],
      [['ReLU(−1) = 0. ReLU(2) = 2.'], '0 and 2'],
      'Apply the activations.',
      [['ReLU(−2) =', 0, undefined, 'param'], ['ReLU(3) =', 3, undefined, 'param'], ['σ(0) =', 0.5, undefined, 'param']],
      ['max(0, −2).', 'max(0, 3).', '1 ÷ (1 + 1).'],
      '0, 3 and 0.5.',
      'Simple bends, stacked thousands of times, make curves.',
    ),
  },
  mlp: {
    formula: F(
      [['output', 'param', 'o'], [' = ', 'plain'], ['f', 'op', 'f'], ['(', 'plain'], ['w · x', 'hyper', 'wx'], [' + ', 'op'], ['b', 'gradient', 'b'], [')', 'plain']],
      [
        ['wx', 'weighted inputs', 'hyper', 'Each input times its weight, added up.'],
        ['b', 'bias', 'gradient', 'Shifts the threshold.'],
        ['f', 'activation', 'op', 'E.g. ReLU.'],
        ['o', 'one neuron’s output', 'param', 'Feeds the next layer.'],
      ],
    ),
    tryIt: T(
      [['x', '(2, 1)', 'hyper'], ['w', '(1, 1)', 'hyper'], ['b', '0', 'gradient']],
      [['w · x = 3. ReLU(3) = 3.'], '3'],
      'Inputs x = (1, 2). Neuron A: w = (0.5, −1), b = 1. Neuron B: w = (1, 1), b = −1. Both use ReLU.',
      [['neuron A =', 0, undefined, 'param'], ['neuron B =', 2, undefined, 'param']],
      ['0.5 − 2 + 1 = −0.5, then ReLU.', '1 + 2 − 1 = 2, then ReLU.'],
      'A = 0 (switched off). B = 2.',
      'Different neurons switch on for different input patterns.',
    ),
  },
  backprop: {
    formula: F(
      [['∂L/∂w', 'param', 'g'], [' = ', 'plain'], ['∂L/∂y', 'gradient', 'ly'], [' × ', 'op', 'chain'], ['∂y/∂w', 'hyper', 'yw']],
      [
        ['ly', 'how loss changes with the output', 'gradient', 'Passed back from the layer above.'],
        ['yw', 'how the output changes with this weight', 'hyper', 'Local: often just the input to this weight.'],
        ['chain', '× · chain rule', 'op', 'Multiply slopes along the path.'],
        ['g', 'this weight’s gradient', 'param', 'Then step: w ← w − η · gradient.'],
      ],
    ),
    tryIt: T(
      [['∂L/∂y', '4', 'gradient'], ['x', '0.5', 'hyper']],
      [['∂L/∂w = 4 × 0.5 = 2.'], '2'],
      'y = w·x with x = 3 and ∂L/∂y = 2. Currently w = 1 and the learning rate is 0.1.',
      [['∂L/∂w =', 6, undefined, 'param'], ['new w =', 0.4, undefined, 'param']],
      ['2 × 3.', '1 − 0.1 × 6.'],
      'Gradient 6, new weight 0.4.',
      'Backprop is this multiplication, repeated layer by layer.',
    ),
  },
  optimisers: {
    formula: F(
      [['v', 'param', 'v'], [' ← ', 'op'], ['β', 'hyper', 'b'], ['·v', 'param'], [' + ', 'op'], ['g', 'gradient', 'g'], ['   w', 'param'], [' ← ', 'op'], ['w − η·v', 'hyper', 'step']],
      [
        ['b', 'β · momentum', 'hyper', 'How much of the previous velocity carries on, often 0.9.'],
        ['g', 'gradient', 'gradient', 'This step’s slope.'],
        ['v', 'velocity', 'param', 'A running blend of recent gradients.'],
        ['step', 'update', 'hyper', 'Move against the velocity, scaled by the learning rate η.'],
      ],
    ),
    tryIt: T(
      [['β', '0.5', 'hyper'], ['g', '2, 2', 'gradient']],
      [['v₁ = 0 + 2 = 2. v₂ = 0.5 × 2 + 2 = 3.'], 'v₂ = 3'],
      'β = 0.9, starting v = 0, and the gradient is 1 on two steps in a row. Learning rate η = 0.1.',
      [['v after step 1 =', 1, undefined, 'param'], ['v after step 2 =', 1.9, undefined, 'param'], ['size of step 2 =', 0.19, undefined, 'hyper']],
      ['0.9 × 0 + 1.', '0.9 × 1 + 1.', '0.1 × 1.9.'],
      '1, 1.9 and a step of 0.19.',
      'Consistent gradients build up speed, like a ball rolling downhill.',
    ),
  },
  'deep-regularisation': {
    formula: F(
      [['kept value', 'param', 'k'], [' = ', 'plain'], ['a', 'hyper', 'a'], [' ÷ ', 'op', 'div'], ['(1 − p)', 'gradient', 'p']],
      [
        ['a', 'neuron’s activation', 'hyper', 'Its output before dropout.'],
        ['p', 'p · drop rate', 'gradient', 'Chance each neuron is switched off in training.'],
        ['div', '÷ · scale up survivors', 'op', 'Keeps the average signal the same.'],
        ['k', 'value passed on', 'param', 'At prediction time nothing is dropped.'],
      ],
    ),
    tryIt: T(
      [['p', '0.25', 'gradient'], ['a', '3', 'hyper']],
      [['3 ÷ 0.75 = 4.'], '4'],
      'A layer of 100 neurons with dropout.',
      [['scale factor with p = 0.5 =', 2, undefined, 'param'], ['expected neurons kept with p = 0.2 =', 80, undefined, 'param']],
      ['1 ÷ (1 − 0.5).', '100 × 0.8.'],
      'Scale 2. About 80 neurons on each step.',
      'A different random team each step: no neuron can carry the rest.',
    ),
  },
  cnns: {
    formula: F(
      [['output size', 'param', 'o'], [' = ', 'plain'], ['(n − k)', 'hyper', 'nk'], [' ÷ ', 'op', 'div'], ['s', 'gradient', 's'], [' + 1', 'plain']],
      [
        ['nk', 'input minus filter size', 'hyper', 'n pixels wide, k-pixel filter.'],
        ['s', 's · stride', 'gradient', 'How far the filter jumps each move.'],
        ['div', '÷', 'op', 'Number of positions the filter can take.'],
        ['o', 'output width', 'param', 'No padding assumed.'],
      ],
    ),
    tryIt: T(
      [['n', '10', 'hyper'], ['k', '3', 'hyper'], ['s', '1', 'gradient']],
      [['(10 − 3) ÷ 1 + 1 = 8.'], '8'],
      'Work out the output width for three cases.',
      [['n = 28, k = 3, s = 1 →', 26, undefined, 'param'], ['n = 32, k = 5, s = 1 →', 28, undefined, 'param'], ['n = 32, k = 4, s = 2 →', 15, undefined, 'param']],
      ['25 ÷ 1 + 1.', '27 ÷ 1 + 1.', '28 ÷ 2 + 1.'],
      '26, 28 and 15.',
      'Bigger strides shrink the picture fast.',
    ),
  },
  embeddings: {
    formula: F(
      [['cos θ', 'param', 'c'], [' = ', 'plain'], ['a · b', 'hyper', 'dot'], [' ÷ ', 'op', 'div'], ['(|a| |b|)', 'gradient', 'len']],
      [
        ['dot', 'dot product', 'hyper', 'Multiply matching entries and add.'],
        ['len', 'lengths', 'gradient', 'Divide out the sizes so only direction matters.'],
        ['div', '÷', 'op', 'Normalise.'],
        ['c', 'cosine similarity', 'param', '1 = same direction, 0 = unrelated, −1 = opposite.'],
      ],
    ),
    tryIt: T(
      [['a', '(1, 0)', 'hyper'], ['b', '(0, 1)', 'hyper']],
      [['Dot product 0, so cosine 0: unrelated.'], '0'],
      'Two pairs: a = (1, 0), b = (1, 1). Then a = (3, 4), b = (4, 3).',
      [['first pair =', 0.707, 0.01, 'param'], ['second pair =', 0.96, 0.005, 'param']],
      ['1 ÷ (1 × √2).', '24 ÷ (5 × 5).'],
      '0.71 and 0.96.',
      'Embedding search ranks items by exactly this number.',
    ),
  },
  llms: {
    formula: F(
      [['P(token)', 'param', 'p'], [' = ', 'plain'], ['e^(z ÷ T)', 'hyper', 'e'], [' ÷ ', 'op', 'div'], ['Σ e^(z ÷ T)', 'gradient', 's']],
      [
        ['e', 'exponentiated score', 'hyper', 'z is the model’s score for one token; T is the temperature.'],
        ['s', 'sum over all tokens', 'gradient', 'So the probabilities add to 1.'],
        ['div', '÷ · softmax', 'op', 'Turns scores into probabilities.'],
        ['p', 'next-token probability', 'param', 'Higher T flattens it (more varied); lower T sharpens it.'],
      ],
    ),
    tryIt: T(
      [['SCORES', '1, 1', 'hyper'], ['T', '1']],
      [['Equal scores give 0.5 each.'], '0.5 / 0.5'],
      'Three candidate tokens with scores 2, 1 and 0.',
      [['P(top token) at T = 1 =', 0.665, 0.01, 'param'], ['at T = 2 =', 0.506, 0.01, 'param']],
      ['e² ÷ (e² + e¹ + e⁰) = 7.39 ÷ 11.11.', 'Halve the scores: e¹ ÷ (e¹ + e⁰·⁵ + e⁰) = 2.72 ÷ 5.37.'],
      '0.67 at T = 1, 0.51 at T = 2.',
      'Raising temperature spreads probability to less likely words.',
    ),
  },
  'hierarchical-models': {
    formula: F(
      [['estimate', 'param', 'e'], [' = ', 'plain'], ['w', 'hyper', 'w'], ['·', 'op'], ['group mean', 'gradient', 'g'], [' + ', 'op'], ['(1 − w)', 'hyper', 'w2'], ['·', 'op'], ['overall mean', 'gradient', 'o']],
      [
        ['w', 'w = n ÷ (n + k)', 'hyper', 'Trust in the group’s own data grows with its size n. k sets how much data counts as "a lot".'],
        ['g', 'group’s own mean', 'gradient', 'Noisy for small groups.'],
        ['w2', 'weight on the overall mean', 'hyper', 'The rest.'],
        ['o', 'overall mean', 'gradient', 'Shared across groups.'],
        ['e', 'shrunk estimate', 'param', 'Partial pooling.'],
      ],
    ),
    tryIt: T(
      [['n', '30', 'hyper'], ['k', '30', 'hyper']],
      [['w = 30 ÷ 60 = 0.5.'], 'halfway'],
      'Catalogue completion is 55% and k = 30. A new title has 90% from 10 viewers; another has 90% from 90 viewers.',
      [['estimate for 10 viewers =', 0.6375, 0.005, 'param'], ['estimate for 90 viewers =', 0.8125, 0.005, 'param']],
      ['w = 10 ÷ 40 = 0.25: 0.25 × 0.9 + 0.75 × 0.55.', 'w = 90 ÷ 120 = 0.75: 0.75 × 0.9 + 0.25 × 0.55.'],
      'About 64% and 81%.',
      'Same raw rate, very different confidence.',
    ),
  },
  bandits: {
    formula: F(
      [['regret', 'param', 'r'], [' = ', 'plain'], ['n', 'hyper', 'n'], [' × ', 'op'], ['(p_best − p_chosen)', 'gradient', 'd']],
      [
        ['n', 'times shown', 'hyper', 'How often the weaker option was used.'],
        ['d', 'gap in rates', 'gradient', 'How much worse it is.'],
        ['r', 'regret', 'param', 'Rewards lost by not always choosing the best. Bandits aim to keep this small.'],
      ],
    ),
    tryIt: T(
      [['n', '500', 'hyper'], ['GAP', '0.02', 'gradient']],
      [['500 × 0.02 = 10 clicks lost.'], 'regret = 10'],
      'An A/B test sends 1,000 views to an artwork with a 4% click rate while the best one has 5%.',
      [['clicks lost =', 10, undefined, 'param']],
      ['1,000 × 0.01.'],
      '10 clicks.',
      'A bandit would have shifted most of those views to the winner sooner.',
    ),
  },
  'collaborative-filtering': {
    formula: F(
      [['predicted rating', 'param', 'r'], [' = ', 'plain'], ['u', 'hyper', 'u'], [' · ', 'op', 'dot'], ['v', 'gradient', 'v']],
      [
        ['u', 'user taste vector', 'hyper', 'Learned from what this user watched.'],
        ['v', 'title vector', 'gradient', 'Learned from who watched this title.'],
        ['dot', '· · dot product', 'op', 'High when tastes and title line up.'],
        ['r', 'predicted interest', 'param', 'Rank unseen titles by this.'],
      ],
    ),
    tryIt: T(
      [['u', '(2, 0)', 'hyper'], ['v', '(1, 3)', 'gradient']],
      [['2 × 1 + 0 × 3 = 2.'], '2'],
      'Your taste u = (1, 2) on (action, drama). Title A: v = (3, 0.5). Title B: v = (0.5, 2).',
      [['score for A =', 4, undefined, 'param'], ['score for B =', 4.5, undefined, 'param']],
      ['1 × 3 + 2 × 0.5.', '1 × 0.5 + 2 × 2.'],
      'A = 4, B = 4.5: recommend B first.',
      'The factors are learned automatically; naming them "action" and "drama" is just for intuition.',
    ),
  },
  'nlp-basics': {
    formula: F(
      [['TF-IDF', 'param', 't'], [' = ', 'plain'], ['tf', 'hyper', 'tf'], [' × ', 'op'], ['log₁₀(N ÷ df)', 'gradient', 'idf']],
      [
        ['tf', 'term frequency', 'hyper', 'How often the word appears in this document.'],
        ['idf', 'inverse document frequency', 'gradient', 'N documents in total, df contain the word. Rare words score high.'],
        ['t', 'word weight', 'param', 'Frequent here, rare elsewhere.'],
      ],
    ),
    tryIt: T(
      [['tf', '2', 'hyper'], ['N ÷ df', '10', 'gradient']],
      [['2 × log₁₀ 10 = 2.'], '2'],
      'In 1,000 reviews, "heist" appears in 10 reviews, and 3 times in this one. "The" appears in all 1,000.',
      [['TF-IDF of "heist" =', 6, undefined, 'param'], ['IDF of "the" =', 0, undefined, 'gradient']],
      ['3 × log₁₀(100).', 'log₁₀(1,000 ÷ 1,000).'],
      '"heist" scores 6; "the" scores 0.',
      'TF-IDF automatically ignores words that appear everywhere.',
    ),
  },
  mcmc: {
    formula: F(
      [['accept', 'param', 'a'], [' = ', 'plain'], ['min(1, ', 'op', 'min'], ['p(new)', 'hyper', 'new'], [' ÷ ', 'op'], ['p(current)', 'gradient', 'cur'], [')', 'op']],
      [
        ['new', 'posterior height at the proposal', 'hyper', 'How plausible the suggested step is.'],
        ['cur', 'height where you are', 'gradient', 'How plausible the current spot is.'],
        ['min', 'min(1, …)', 'op', 'Uphill moves always accepted; downhill sometimes.'],
        ['a', 'acceptance chance', 'param', 'Metropolis rule. The walk ends up spending time in proportion to the posterior.'],
      ],
    ),
    tryIt: T(
      [['p(new)', '0.2', 'hyper'], ['p(current)', '0.8', 'gradient']],
      [['0.2 ÷ 0.8 = 0.25: accept a quarter of the time.'], '0.25'],
      'The walker is at a spot with height 0.6. Two proposals: height 0.3, then height 0.8.',
      [['acceptance for 0.3 =', 0.5, undefined, 'param'], ['acceptance for 0.8 =', 1, undefined, 'param']],
      ['0.3 ÷ 0.6.', 'Uphill: min(1, 1.33).'],
      '0.5 and 1.',
      'Occasional downhill steps stop it getting stuck on one peak.',
    ),
  },
  fairness: {
    formula: F(
      [['ratio', 'param', 'r'], [' = ', 'plain'], ['rate for group A', 'hyper', 'a'], [' ÷ ', 'op', 'div'], ['rate for group B', 'gradient', 'b']],
      [
        ['a', 'selection rate, lower group', 'hyper', 'Share of group A given the positive outcome (offer, approval).'],
        ['b', 'selection rate, higher group', 'gradient', 'The same for group B.'],
        ['div', '÷', 'op', 'Compare as a ratio.'],
        ['r', 'disparate impact ratio', 'param', 'Below 0.8 (the "four-fifths rule") is a common red flag. One of several fairness measures, which can conflict.'],
      ],
    ),
    tryIt: T(
      [['A', '40%', 'hyper'], ['B', '50%', 'gradient']],
      [['0.4 ÷ 0.5 = 0.8: right at the line.'], '0.8'],
      'A retention offer goes to 30% of older users and 50% of younger users.',
      [['ratio =', 0.6, undefined, 'param']],
      ['0.3 ÷ 0.5.'],
      '0.6: well below 0.8.',
      'A flag, not a verdict: check whether the difference is justified and what it does to people.',
    ),
  },
  'cost-latency': {
    formula: F(
      [['cost', 'param', 'c'], [' = ', 'plain'], ['calls', 'hyper', 'n'], [' × ', 'op'], ['tokens', 'hyper', 't'], [' × ', 'op'], ['price', 'gradient', 'p']],
      [
        ['n', 'number of calls', 'hyper', 'E.g. one per review.'],
        ['t', 'tokens per call', 'hyper', 'Input plus output.'],
        ['p', 'price', 'gradient', 'Usually quoted per million tokens.'],
        ['c', 'total cost', 'param', 'Multiply it out before you build.'],
      ],
    ),
    tryIt: T(
      [['CALLS', '10,000', 'hyper'], ['TOKENS', '1,000', 'hyper'], ['PRICE', '£3 per million', 'gradient']],
      [['10 million tokens × £3 per million = £30.'], '£30'],
      'Tag 1 million reviews at 500 tokens each.',
      [['cost at £2 per million tokens (£) =', 1000, undefined, 'param'], ['cost at £0.25 per million (£) =', 125, undefined, 'param']],
      ['500 million tokens × £2 ÷ 1 million.', '500 × £0.25.'],
      '£1,000 vs £125.',
      'If the small model’s tags pass your evals, it’s eight times cheaper.',
    ),
  },
  rag: {
    formula: F(
      [['precision@k', 'param', 'p'], [' = ', 'plain'], ['relevant in top k', 'hyper', 'r'], [' ÷ ', 'op', 'div'], ['k', 'gradient', 'k']],
      [
        ['r', 'relevant retrieved', 'hyper', 'How many of the passages returned actually help answer.'],
        ['k', 'k · passages retrieved', 'gradient', 'How many you put in the prompt.'],
        ['div', '÷', 'op', 'Share of what you retrieved that was useful.'],
        ['p', 'retrieval precision', 'param', 'Recall@k = relevant retrieved ÷ all relevant passages.'],
      ],
    ),
    tryIt: T(
      [['k', '4', 'gradient'], ['RELEVANT', '3', 'hyper']],
      [['3 ÷ 4 = 0.75.'], '0.75'],
      'Retrieval returns 5 passages; 2 are relevant. There are 4 relevant passages in the whole collection.',
      [['precision@5 =', 0.4, undefined, 'param'], ['recall@5 =', 0.5, undefined, 'param']],
      ['2 ÷ 5.', '2 ÷ 4.'],
      'Precision 0.4, recall 0.5.',
      'Half the useful evidence never reached the model. Fix retrieval before blaming the LLM.',
    ),
  },
};
