import type { ProveSection } from '../../engine/types.ts';

// "Prove it" derivations: foundations (0), describing data (1), probability (2A) and Bayes (2B).
// Lines starting with "$ " render as centred maths.

const S = (heading: string, ...body: string[]): ProveSection => ({ heading, body });

export const prove1: Record<string, ProveSection[]> = {
  functions: [
    S('A function is a rule with one output per input', 'Write f(x) for "the output when the input is x". The rule can be a formula, a table or a lookup, as long as each input gives exactly one output.', '$ f(x) = 2x + 1   ⇒   f(3) = 7', 'A circle drawn on a graph fails this: one x gives two y values, so it isn’t a function of x.'),
    S('Composing functions', 'Feeding one function’s output into another is composition:', '$ (g ∘ f)(x) = g(f(x))', 'With f(x) = 2x + 1 and g(u) = u², g(f(3)) = 7² = 49 but f(g(3)) = 2 × 9 + 1 = 19. Order matters. Neural networks are long chains of composed functions.'),
  ],
  slope: [
    S('Slope between two points', 'Rise over run between (x₁, y₁) and (x₂, y₂):', '$ m = (y₂ − y₁) ÷ (x₂ − x₁)', 'Between (1, 3) and (4, 9): m = 6 ÷ 3 = 2.'),
    S('From average slope to slope at a point', 'On a curve the slope changes. Take a second point a tiny step h away and let h shrink:', '$ f′(x) = lim (h → 0) [f(x + h) − f(x)] ÷ h', 'For f(x) = x²: [(x + h)² − x²] ÷ h = (2xh + h²) ÷ h = 2x + h → 2x. So the slope of x² at x = 3 is 6.'),
  ],
  'area-under-curve': [
    S('Rectangles that get thinner', 'Split the range a to b into n strips of width Δx = (b − a) ÷ n. Each strip’s area is height × width:', '$ area ≈ Σ f(xᵢ) Δx', 'As n grows, the error shrinks. The limit is the integral ∫ f(x) dx from a to b.'),
    S('An exact example', 'Area under y = x from 0 to 4 is a triangle: ½ × 4 × 4 = 8. The integral gives the same:', '$ ∫₀⁴ x dx = [x² ÷ 2]₀⁴ = 16 ÷ 2 − 0 = 8', 'The fundamental theorem of calculus: integrating undoes differentiating, since d(x² ÷ 2)/dx = x.'),
  ],
  exponentials: [
    S('Growth by a constant factor', 'Start at a and multiply by (1 + r) each period:', '$ after 1: a(1 + r)   after 2: a(1 + r)²   after t: a(1 + r)ᵗ', '£100 at 5% for 10 years: 100 × 1.05¹⁰ ≈ £162.89, versus £150 with simple (non-compounding) interest.'),
    S('Doubling time', 'Solve (1 + r)ᵗ = 2 by taking logs:', '$ t = ln 2 ÷ ln(1 + r) ≈ 0.693 ÷ r   (for small r)', 'That’s the rule of 70: at 7% growth, doubling takes about 70 ÷ 7 = 10 periods.'),
    S('Where e comes from', 'Compound more and more often: (1 + 1/n)ⁿ approaches 2.718…, called e. Continuous growth at rate r gives a·eʳᵗ, and eˣ is the one function that is its own slope.'),
  ],
  logarithms: [
    S('Logs undo powers', 'log_b(x) asks: what power of b gives x?', '$ log₁₀(1,000) = 3   because   10³ = 1,000', 'So log_b(bˣ) = x and b^(log_b x) = x.'),
    S('Multiplying becomes adding', 'Since bᵐ × bⁿ = bᵐ⁺ⁿ, taking logs of both sides gives:', '$ log(xy) = log x + log y        log(xᵏ) = k log x', 'That’s why a log scale turns ×10 steps into equal spacing, and why multiplying many probabilities is done by adding their logs.'),
    S('Changing base', '$ log_b(x) = ln x ÷ ln b', 'log₂(8) = ln 8 ÷ ln 2 = 2.079 ÷ 0.693 = 3.'),
  ],
  sigma: [
    S('Reading Σ', 'Σ means "add up": Σᵢ₌₁ⁿ xᵢ = x₁ + x₂ + … + xₙ. The letter under it is the counter; the numbers say where to start and stop.', '$ Σᵢ₌₁⁴ i² = 1 + 4 + 9 + 16 = 30'),
    S('Rules that make it easy', 'Constants come out, and sums split:', '$ Σ c·xᵢ = c Σ xᵢ        Σ (xᵢ + yᵢ) = Σ xᵢ + Σ yᵢ        Σᵢ₌₁ⁿ c = n·c', 'Gauss’s trick: pair 1 with n, 2 with n − 1, and so on. Each pair sums to n + 1 and there are n ÷ 2 pairs, so Σᵢ₌₁ⁿ i = n(n + 1) ÷ 2. For n = 100: 5,050.'),
  ],
  'counting-sets': [
    S('Inclusion–exclusion', 'Adding the sizes of A and B counts the overlap twice, so subtract it once:', '$ |A ∪ B| = |A| + |B| − |A ∩ B|', '600 watched drama, 400 comedy, 150 both: 600 + 400 − 150 = 850 watched at least one.'),
    S('The multiplication principle', 'If a choice has m options and a second independent choice has n options, there are m × n combined outcomes. 3 shirts × 2 trousers = 6 outfits.'),
  ],
  distance: [
    S('Pythagoras gives straight-line distance', 'The horizontal gap Δx and vertical gap Δy form a right triangle with the straight line as the hypotenuse:', '$ d = √(Δx² + Δy²)', 'From (1, 2) to (4, 6): √(9 + 16) = √25 = 5.'),
    S('Any number of dimensions', 'Each extra feature adds another squared difference:', '$ d = √(Σ (aᵢ − bᵢ)²)        Manhattan: Σ |aᵢ − bᵢ|', 'Manhattan distance walks the grid, so it’s never shorter than the straight line: here 3 + 4 = 7 ≥ 5.'),
    S('Why scaling matters', 'If one feature is in thousands (income) and another in single digits (rating), the large one dominates every squared difference. Standardising each feature first gives them equal say.'),
  ],
  'mean-median-mode': [
    S('The mean minimises squared error', 'Choose a single number c to summarise the data. The total squared error Σ(xᵢ − c)² is smallest when its slope with respect to c is zero:', '$ −2 Σ(xᵢ − c) = 0   ⇒   c = Σxᵢ ÷ n', 'That’s the mean. Squaring punishes big gaps heavily, so one outlier can drag it a long way.'),
    S('The median minimises absolute error', 'For Σ|xᵢ − c|, moving c one step changes the total by (points below − points above). It stops improving when those counts are equal: the middle value.', 'Values 1, 2, 3, 100: the mean is 26.5, the median is 2.5. The outlier moves the mean but barely touches the median.'),
  ],
  spread: [
    S('Variance and standard deviation', 'Average the squared distances from the mean, then square-root to get back to the original units:', '$ s² = Σ(xᵢ − x̄)² ÷ (n − 1)        s = √s²', 'Values 2, 4, 6: mean 4, squared distances 4, 0, 4, so s² = 8 ÷ 2 = 4 and s = 2.'),
    S('Why divide by n − 1?', 'The deviations are measured from x̄, which was itself chosen to fit this data, so they come out slightly too small. Dividing by n − 1 instead of n exactly corrects that bias on average.', 'Another view: once you know n − 1 of the deviations, the last is fixed because they must sum to zero. Only n − 1 are free.'),
  ],
  percentiles: [
    S('Finding a percentile', 'Sort the data. The p-th percentile is the value below which p% of observations fall. One common rule takes position (n − 1) × p ÷ 100 + 1 and interpolates between neighbours.', 'For 1, 3, 5, 7, 9 the median (50th) is position 3: the value 5. The 25th percentile is position 2: the value 3.'),
    S('IQR and robustness', '$ IQR = Q3 − Q1', 'Percentiles depend only on order, so changing the largest value from 9 to 9,000 leaves the median and IQR unchanged. That robustness is why box plots use them.'),
  ],
  'distribution-shape': [
    S('Skewness measures lopsidedness', 'Average the cubed standardised distances:', '$ skew = (1/n) Σ ((xᵢ − x̄) ÷ s)³', 'Cubing keeps the sign, so a long right tail produces large positive terms. Symmetric data has skew 0.'),
    S('Why mean > median under right skew', 'A few large values add a lot to the sum but only shift the median by one position. With incomes of 20, 25, 30, 35, 500 (thousands), the median is 30 but the mean is 122.'),
  ],
  'z-scores': [
    S('Standardising', 'Subtract the mean and divide by the standard deviation:', '$ z = (x − μ) ÷ σ', 'The result has mean 0 and standard deviation 1, because subtracting μ shifts the centre to 0 and dividing by σ rescales the spread to 1.'),
    S('Comparing across scales', 'A 72 in a test with mean 60, SD 8 gives z = 1.5. A 65 with mean 50, SD 5 gives z = 3. The 65 is the more exceptional result.', 'For roughly normal data, about 68% of z-scores fall between −1 and 1, and 95% between −2 and 2.'),
  ],
  correlation: [
    S('Correlation is the average product of z-scores', '$ r = Σ zₓᵢ · z_yᵢ ÷ (n − 1)', 'When both are above average (or both below), the product is positive. When one is up while the other is down, it’s negative. Averaging gives r.'),
    S('Why r lies between −1 and 1', 'By the Cauchy–Schwarz inequality, |Σ aᵢbᵢ| ≤ √(Σ aᵢ²) √(Σ bᵢ²). Applied to the z-scores, both square-root terms equal √(n − 1), so |r| ≤ 1. Equality only happens when the points lie exactly on a line.'),
    S('r² and regression', 'In simple linear regression, r² is the share of the variance in y explained by the line. r = 0.7 explains 49% of the variance, not 70%.'),
  ],
  'simpsons-paradox': [
    S('How a reversal happens', 'The overall rate is a weighted average of group rates, weighted by how each option’s cases are spread across groups:', '$ overall_A = Σ_g w_A,g × rate_A,g', 'If A wins in every group but most of A’s cases sit in the hard group, A’s weights pull its overall rate down below B’s.'),
    S('A worked example', 'Treatment A: 81/87 (93%) small cases, 192/263 (73%) large. B: 234/270 (87%) small, 55/80 (69%) large. A wins both, yet overall A = 273/350 (78%) and B = 289/350 (83%). A had far more large, harder cases.', 'The fix: compare within groups, then combine using the same weights for both.'),
  ],
  'probability-rules': [
    S('The three building blocks', 'Probabilities lie between 0 and 1, the whole sample space has probability 1, and for outcomes that can’t happen together, probabilities add.', '$ P(not A) = 1 − P(A)', 'Since A and not A can’t both happen and one must: P(A) + P(not A) = 1.'),
    S('The addition rule', 'For events that can overlap, the overlap is counted twice:', '$ P(A or B) = P(A) + P(B) − P(A and B)', 'P(drama) = 0.6, P(comedy) = 0.4, P(both) = 0.15 gives P(either) = 0.85.'),
    S('"At least one"', 'The complement is often easier:', '$ P(at least one) = 1 − P(none)', 'Four independent 10% chances: 1 − 0.9⁴ = 0.344, not 0.4.'),
  ],
  combinatorics: [
    S('Arrangements (order matters)', 'Choosing k items in order from n: n choices for the first, n − 1 for the second, and so on:', '$ nPk = n! ÷ (n − k)!', 'Top 3 of 10 titles in order: 10 × 9 × 8 = 720.'),
    S('Combinations (order doesn’t)', 'Each set of k items appears in k! different orders, so divide them out:', '$ nCk = n! ÷ (k! (n − k)!)', 'Any 3 of 10 titles: 720 ÷ 6 = 120.'),
  ],
  'birthday-problem': [
    S('Count the complement', 'Work out the chance that all n birthdays differ. The first person can have any day, the second must avoid one day, the third two days:', '$ P(all differ) = (365/365)(364/365)(363/365)…((365 − n + 1)/365)', 'At n = 23 this product is about 0.493, so P(at least one shared) ≈ 0.507.'),
    S('Why it’s so few', 'What matters is the number of pairs, which grows like n²: 23 people make 23 × 22 ÷ 2 = 253 pairs. Each pair matches with chance 1/365, and with 253 chances, a match is more likely than not. A useful approximation: P(shared) ≈ 1 − e^(−n(n−1)/730).'),
  ],
  'conditional-probability': [
    S('Definition', 'Restrict attention to cases where B happened, and ask what share also have A:', '$ P(A | B) = P(A and B) ÷ P(B)', 'Of 400 mobile users, 40 converted: P(convert | mobile) = 40 ÷ 400 = 0.1.'),
    S('The multiplication rule', 'Rearranging the definition:', '$ P(A and B) = P(A | B) × P(B) = P(B | A) × P(A)', 'Setting the two right-hand sides equal is the whole of Bayes’ theorem.'),
  ],
  independence: [
    S('Definition', 'A and B are independent when knowing B doesn’t change the chance of A:', '$ P(A | B) = P(A)   ⇔   P(A and B) = P(A) × P(B)', 'Two fair coins: P(both heads) = ½ × ½ = ¼.'),
    S('Checking it with data', 'Compare the joint rate with the product of the separate rates. If 30% of users are on TV, 20% finish a season, and 6% do both, then 0.3 × 0.2 = 0.06: consistent with independence. If 12% did both, TV users finish twice as often as average.'),
  ],
  'total-probability': [
    S('Split by scenario', 'If scenarios B₁, …, Bₖ cover everything without overlapping, then A must happen within one of them:', '$ P(A) = Σ P(A | Bᵢ) P(Bᵢ)', 'TV 40% with 70% finishing, mobile 60% with 30%: P(finish) = 0.4 × 0.7 + 0.6 × 0.3 = 0.46.'),
    S('Why it’s Bayes’ denominator', 'In Bayes’ theorem, P(evidence) is exactly this weighted sum over hypotheses, which is why the posterior probabilities always add to 1.'),
  ],
  'joint-marginal': [
    S('Marginals by summing', 'Add the joint probabilities across the variable you don’t care about:', '$ P(A) = Σ_b P(A, B = b)', 'P(converted) = P(converted, mobile) + P(converted, desktop) = 0.04 + 0.09 = 0.13.'),
    S('Conditionals by dividing', '$ P(A | B) = P(A, B) ÷ P(B)', 'Joint → marginal by summing; joint → conditional by dividing by a marginal. Everything else in probability is built from these two moves.'),
  ],
  'prior-posterior': [
    S('Bayes for a whole distribution', 'Apply Bayes’ theorem to every possible value θ of an unknown at once:', '$ p(θ | data) = p(data | θ) p(θ) ÷ p(data)', 'p(data) is the same for every θ, so it only rescales. That’s why we write posterior ∝ likelihood × prior.'),
    S('A two-hypothesis example', 'Is a coin fair (0.5) or biased (0.8)? Prior 50/50. See 3 heads: likelihoods 0.125 and 0.512.', '$ P(biased | HHH) = 0.512 × 0.5 ÷ (0.512 × 0.5 + 0.125 × 0.5) ≈ 0.80'),
    S('Strong data overwhelms the prior', 'The log posterior is log prior + log likelihood. The log likelihood is a sum over observations, so it grows with n while the prior’s contribution stays fixed. With enough data, sensible priors lead to the same answer.'),
  ],
  'base-rate-fallacy': [
    S('Write out the four groups', 'Of 100,000 people with prevalence 0.1%: 100 have the condition, 99,900 don’t. A test with 99% sensitivity and a 1% false-positive rate gives:', '$ true positives = 99        false positives = 999', 'P(condition | positive) = 99 ÷ (99 + 999) ≈ 9%.'),
    S('Why the base rate dominates', 'The false-positive count is the false-positive rate × the large healthy group. When prevalence is tiny, even a small error rate applied to almost everyone outnumbers the true cases. Raising the prior (testing only people with symptoms) changes the answer far more than improving the test slightly.'),
  ],
  'inverse-conditional': [
    S('The two are linked by Bayes', '$ P(A | B) = P(B | A) × P(A) ÷ P(B)', 'They are only equal when P(A) = P(B).'),
    S('An example', '85% of hits had big budgets: P(big | hit) = 0.85. If 10% of titles are hits and 40% have big budgets:', '$ P(hit | big) = 0.85 × 0.10 ÷ 0.40 ≈ 0.21', 'Most hits had big budgets, but most big budgets don’t produce hits.'),
  ],
  'bayes-odds': [
    S('Divide Bayes by itself', 'Write Bayes’ theorem for H and for not H, then divide. The awkward P(E) cancels:', '$ P(H|E) ÷ P(¬H|E) = [P(H) ÷ P(¬H)] × [P(E|H) ÷ P(E|¬H)]', 'Posterior odds = prior odds × likelihood ratio.'),
    S('Chaining evidence', 'For independent pieces of evidence, the likelihood ratios multiply. In logs they add, so evidence can be scored like points: each clue adds its log likelihood ratio.', 'Prior odds 1 : 4, then evidence with ratio 6: posterior odds 6 : 4, so probability 6 ÷ 10 = 0.6.'),
  ],
  'sequential-updating': [
    S('Yesterday’s posterior is today’s prior', 'Update on data D₁, then on D₂:', '$ p(θ | D₁, D₂) ∝ p(D₂ | θ) p(θ | D₁) ∝ p(D₂ | θ) p(D₁ | θ) p(θ)', 'When D₁ and D₂ are independent given θ, that’s the same as updating on both at once. Order doesn’t matter.'),
    S('Beta example', 'Beta(1, 1), then 3 of 10, then 7 of 20: Beta(4, 8), then Beta(11, 21). Doing all 30 at once: Beta(1 + 10, 1 + 20) = Beta(11, 21). Identical.'),
  ],
  'conjugate-pairs': [
    S('Gamma–Poisson', 'A Gamma(α, β) prior on a rate λ is proportional to λ^(α−1) e^(−βλ). Observing k events in time t has likelihood proportional to λᵏ e^(−λt). Multiply:', '$ λ^(α+k−1) e^(−(β+t)λ)   ⇒   Gamma(α + k, β + t)', 'Posterior mean (α + k) ÷ (β + t): a blend of the prior rate α ÷ β and the observed rate k ÷ t.'),
    S('Normal–Normal', 'With a Normal(μ₀, τ²) prior on a mean and n observations with known variance σ², the posterior mean is a precision-weighted average:', '$ μ_post = (μ₀/τ² + n x̄/σ²) ÷ (1/τ² + n/σ²)', 'Precision (1 ÷ variance) adds up: each observation adds 1/σ² to your certainty.'),
  ],
  'choosing-priors': [
    S('A prior is equivalent data', 'A Beta(a, b) prior behaves like a + b earlier observations with a successes. Its weight against n real observations is (a + b) ÷ (a + b + n).', 'Beta(2, 18) (mean 10%, strength 20) against 200 real views: the prior gets 20 ÷ 220 ≈ 9% of the say.'),
    S('Checking sensitivity', 'Run the analysis with two or three reasonable priors. If the conclusion holds, the prior doesn’t matter much. If it flips, the data is too thin to decide and you should say so.'),
  ],
  'posterior-predictive': [
    S('Average over uncertainty', 'Predict the next outcome y by averaging the prediction for each possible θ, weighted by how plausible θ is:', '$ p(y | data) = ∫ p(y | θ) p(θ | data) dθ'),
    S('Beta–Binomial case', 'For a yes/no outcome, p(y = 1 | θ) = θ, so the integral is just the posterior mean:', '$ P(next = yes) = (a + k) ÷ (a + b + n)', 'For counts over several future trials, the spread is wider than a binomial with a fixed rate because θ itself is uncertain.'),
  ],
  'credible-intervals': [
    S('Read it off the posterior', 'A 95% credible interval [L, U] satisfies:', '$ P(L ≤ θ ≤ U | data) = 0.95', 'The equal-tailed version takes the 2.5th and 97.5th percentiles of the posterior.'),
    S('Normal approximation for a rate', 'A Beta(a, b) posterior has mean m = a ÷ (a + b) and variance m(1 − m) ÷ (a + b + 1). For Beta(41, 161): m ≈ 0.203, sd ≈ 0.028, so roughly 0.203 ± 1.96 × 0.028 = 0.15 to 0.26.'),
  ],
  'bayesian-ab': [
    S('Posteriors for each arm', 'With Beta(1, 1) priors, arm A with sᴬ successes from nᴬ has posterior Beta(1 + sᴬ, 1 + nᴬ − sᴬ), and the same for B.'),
    S('The chance B beats A', 'For large samples each posterior is close to normal with mean pᵢ and variance pᵢ(1 − pᵢ) ÷ nᵢ. The difference B − A is then normal with mean p_B − p_A and the variances added:', '$ P(B > A) ≈ Φ((p_B − p_A) ÷ √(var_A + var_B))', 'In practice, draw thousands of samples from each posterior and count how often B’s draw is larger.'),
    S('Expected loss', 'Choosing B risks losing max(p_A − p_B, 0). Averaging that over the posterior gives an expected loss in conversion points: a decision-friendly stopping rule is to ship when it falls below a threshold you care about.'),
  ],
  'thompson-sampling': [
    S('Probability matching', 'Thompson sampling picks each option with exactly the probability that it is the best, given current evidence. Drawing one sample per option from its posterior and choosing the largest does this automatically.'),
    S('Why exploration fades', 'As an option collects data, its posterior narrows. A clearly worse option’s draws rarely exceed the leader’s, so it gets chosen less and less. Its total regret grows only logarithmically with time, which is provably close to the best possible.'),
  ],
  'bayesian-networks': [
    S('Factorising the joint', 'A network says each variable depends directly only on its parents. The joint distribution is the product:', '$ P(R, S, W) = P(R) P(S) P(W | R, S)', 'With three yes/no variables, that needs 1 + 1 + 4 = 6 numbers instead of 7 for a full table. For big networks the saving is enormous.'),
    S('Explaining away', 'Rain and sprinkler are independent: P(R | S) = P(R). But once wet grass is observed, they become dependent: P(S | W, R) < P(S | W), because rain already explains the wet grass. Conditioning on a common effect links its causes.'),
  ],
};
