import type { ProveSection } from '../../engine/types.ts';

// "Prove it": distributions (2C), limit theorems and information (2D), inference (3).

const S = (heading: string, ...body: string[]): ProveSection => ({ heading, body });

export const prove2: Record<string, ProveSection[]> = {
  'sample-spaces': [
    S('Equally likely outcomes', 'When every outcome in the sample space is equally likely, probability is counting:', '$ P(event) = (outcomes in the event) ÷ (total outcomes)', 'Two dice: 36 ordered pairs. A total of 7 comes from (1,6), (2,5), (3,4), (4,3), (5,2), (6,1): 6 ÷ 36 = 1/6.'),
    S('Why order matters here', 'Treating totals 2–12 as 11 equally likely outcomes gives P(7) = 1/11, which is wrong. The ordered pairs are the equally likely units; totals are events made of different numbers of them.'),
  ],
  'random-variables': [
    S('A function from outcomes to numbers', 'A random variable X assigns a number to each outcome. Its distribution lists P(X = x) for each value (discrete) or a density (continuous).', 'Two coin flips, X = number of heads: P(X = 0) = ¼, P(X = 1) = ½, P(X = 2) = ¼.'),
    S('Functions of random variables', 'If Y = g(X), Y is also random. Its expected value is found by applying g to each value and weighting:', '$ E[g(X)] = Σ g(x) P(X = x)', 'In general E[g(X)] ≠ g(E[X]). For X above, E[X²] = 0 + ½ + 1 = 1.5, but (E[X])² = 1.'),
  ],
  'pmf-pdf-cdf': [
    S('Discrete: sum the PMF', '$ F(x) = P(X ≤ x) = Σ_{k ≤ x} P(X = k)', 'A die: F(4) = 4 × 1/6 = 2/3.'),
    S('Continuous: integrate the PDF', '$ F(x) = ∫_{−∞}^{x} f(t) dt        f(x) = F′(x)', 'A density can exceed 1 (Uniform on 0 to 0.5 has height 2) because only areas are probabilities.'),
    S('Probabilities of ranges', '$ P(a < X ≤ b) = F(b) − F(a)', 'For a continuous variable, P(X = a) = 0 exactly, so < and ≤ give the same answer.'),
  ],
  'expected-value': [
    S('Definition', 'Weight each value by its probability and add:', '$ E[X] = Σ x · P(X = x)        or   ∫ x f(x) dx', 'A bet paying £10 with chance 0.2 and £0 otherwise: E = 10 × 0.2 = £2. Worth paying up to £2 if you only care about the average.'),
    S('Long-run average', 'By the law of large numbers, the average of many independent copies of X approaches E[X]. That’s what makes expected value the right guide for repeated decisions, such as pricing or ad bidding.'),
  ],
  'variance-rv': [
    S('Two formulas for variance', '$ Var(X) = E[(X − μ)²] = E[X²] − μ²', 'Expand the square: E[X² − 2μX + μ²] = E[X²] − 2μ·μ + μ² = E[X²] − μ².', 'A die: E[X²] = (1 + 4 + 9 + 16 + 25 + 36) ÷ 6 = 91/6, μ = 3.5, so Var = 91/6 − 12.25 ≈ 2.92.'),
    S('Scaling and shifting', '$ Var(aX + b) = a² Var(X)', 'Adding b moves every value equally, so spread is unchanged. Multiplying by a stretches distances by a, and squared distances by a².'),
  ],
  'linearity-expectation': [
    S('Proof for two variables', '$ E[X + Y] = Σ_x Σ_y (x + y) P(x, y) = Σ_x x Σ_y P(x, y) + Σ_y y Σ_x P(x, y) = E[X] + E[Y]', 'The inner sums are just the marginals. No independence was used anywhere.'),
    S('Indicator trick', 'Write a count as a sum of 0/1 indicators. Fixed points of a shuffle: Iᵢ = 1 if song i stays put, with E[Iᵢ] = 1/n. Total expected fixed points = n × 1/n = 1, even though the Iᵢ are dependent.'),
  ],
  covariance: [
    S('Definition and shortcut', '$ Cov(X, Y) = E[(X − μₓ)(Y − μ_y)] = E[XY] − μₓμ_y', 'Positive when X and Y tend to be above their means together.'),
    S('Variance of a sum', 'Expand (X + Y − μₓ − μ_y)² and take expectations:', '$ Var(X + Y) = Var X + Var Y + 2 Cov(X, Y)', 'Independent variables have Cov = 0, so their variances simply add. That’s why averaging independent noise reduces it.'),
    S('Correlation', '$ ρ = Cov(X, Y) ÷ (σₓ σ_y)', 'Dividing by both standard deviations removes the units, giving a number between −1 and 1.'),
  ],
  binomial: [
    S('Counting the paths', 'k successes in n independent trials, each with chance p. Any particular sequence with k successes has probability pᵏ(1 − p)ⁿ⁻ᵏ, and there are nCk such sequences:', '$ P(X = k) = nCk · pᵏ (1 − p)ⁿ⁻ᵏ', '3 penalties scored out of 5 at 0.7: 10 × 0.343 × 0.09 ≈ 0.309.'),
    S('Mean and variance', 'X is a sum of n Bernoulli trials, each with mean p and variance p(1 − p). Linearity and independence give:', '$ E[X] = np        Var(X) = np(1 − p)'),
  ],
  geometric: [
    S('First success on try k', 'The first k − 1 tries fail and the k-th succeeds:', '$ P(K = k) = (1 − p)ᵏ⁻¹ p'),
    S('Why the mean is 1/p', 'Condition on the first try. With chance p you’re done in 1 try; otherwise you’ve used 1 try and face the same problem again:', '$ E = p·1 + (1 − p)(1 + E)   ⇒   E = 1/p', 'At p = 0.25, expect 4 tries.'),
    S('Memorylessness', 'P(K > m + n | K > m) = (1 − p)ⁿ = P(K > n). Past failures don’t make success more likely next time, which is the gambler’s fallacy in reverse.'),
  ],
  poisson: [
    S('From binomial to Poisson', 'Split a period into n tiny slots, each with an event with chance λ/n. The count is Binomial(n, λ/n). As n → ∞:', '$ P(X = k) = λᵏ e^(−λ) ÷ k!', 'Because (1 − λ/n)ⁿ → e^(−λ), and nCk (λ/n)ᵏ → λᵏ ÷ k!.'),
    S('Mean equals variance', 'The binomial’s mean n·(λ/n) = λ, and its variance n·(λ/n)(1 − λ/n) → λ. So a Poisson has E[X] = Var(X) = λ. Real counts with variance much bigger than the mean are "overdispersed", which suggests a negative binomial instead.'),
  ],
  uniform: [
    S('Density and probabilities', 'Uniform on [a, b] has constant density 1 ÷ (b − a), so the total area is 1.', '$ P(c < X < d) = (d − c) ÷ (b − a)'),
    S('Mean and variance', '$ E[X] = (a + b) ÷ 2        Var(X) = (b − a)² ÷ 12', 'For [0, 1]: mean ½, variance 1/12 ≈ 0.083.'),
    S('Making any distribution', 'If U is Uniform(0, 1) and F is a CDF, then F⁻¹(U) has distribution F. For the exponential, X = −ln(U) ÷ λ. This inverse-transform trick is how simulations generate random draws.'),
  ],
  normal: [
    S('The density', '$ f(x) = (1 ÷ (σ√(2π))) · e^(−(x − μ)² ÷ (2σ²))', 'The exponent is −½z², so density depends only on how many standard deviations x is from μ. The √(2π) makes the total area exactly 1.'),
    S('The 68–95–99.7 rule', 'Integrating the standard normal density gives P(|Z| < 1) ≈ 0.683, P(|Z| < 2) ≈ 0.954, P(|Z| < 3) ≈ 0.997.'),
    S('Sums stay normal', 'If X and Y are independent normals, X + Y is normal with means and variances added. Combined with the CLT, that’s why the normal shows up everywhere.'),
  ],
  'exponential-dist': [
    S('From Poisson to waiting times', 'If events arrive at rate λ, the chance of no event in time t is the Poisson probability of zero events in a period with mean λt:', '$ P(T > t) = e^(−λt)        f(t) = λe^(−λt)'),
    S('Mean and memorylessness', 'Integrating gives E[T] = 1/λ. And P(T > s + t | T > s) = e^(−λ(s+t)) ÷ e^(−λs) = e^(−λt): having waited s minutes tells you nothing about the rest of the wait.'),
  ],
  'gamma-beta': [
    S('Beta: a density for proportions', '$ f(p) ∝ p^(a−1) (1 − p)^(b−1)   on 0 ≤ p ≤ 1', '$ mean = a ÷ (a + b)        var = ab ÷ ((a + b)²(a + b + 1))', 'Bigger a + b means smaller variance: more confidence.'),
    S('Gamma: a density for positive rates', '$ f(λ) ∝ λ^(α−1) e^(−βλ)        mean = α ÷ β        var = α ÷ β²', 'The sum of α independent exponential waiting times with rate β has a Gamma(α, β) distribution.'),
  ],
  'heavy-tails': [
    S('How fast the tail falls', 'Normal tails fall like e^(−x²/2): a 5-sigma event has odds of about 1 in 3.5 million. Power-law tails fall like x^(−α): P(X > x) ∝ x^(−α). Doubling x only divides the chance by 2^α.'),
    S('When averages break', 'For a power law with α ≤ 2 the variance is infinite, and with α ≤ 1 even the mean is. Sample averages then never settle down: one new giant can dominate the total. The 80/20 rule corresponds to α ≈ 1.16.'),
  ],
  't-chi-squared': [
    S('Chi-squared: sums of squared normals', 'If Z₁, …, Z_k are independent standard normals:', '$ Z₁² + … + Z_k² ~ χ²_k        mean k, variance 2k', 'The sample variance follows a scaled χ² with n − 1 degrees of freedom: (n − 1)s² ÷ σ² ~ χ²_(n−1).'),
    S('t: a normal divided by an estimated spread', '$ T = Z ÷ √(V ÷ k),   V ~ χ²_k', 'Replacing σ with s in a z-statistic gives exactly this, with k = n − 1. The extra uncertainty in s fattens the tails. As k grows, s ≈ σ and T approaches the normal.'),
  ],
  'multivariate-normal': [
    S('The density in matrix form', '$ f(x) ∝ exp(−½ (x − μ)ᵀ Σ⁻¹ (x − μ))', 'The quadratic form replaces z². Its level sets (constant density) are ellipses.'),
    S('Shape from the covariance matrix', 'The ellipse axes point along the eigenvectors of Σ, with half-lengths proportional to √(eigenvalues). Zero covariance gives an axis-aligned ellipse; positive covariance tilts it.', 'Any linear combination aᵀX is normal with mean aᵀμ and variance aᵀΣa.'),
  ],
  mixtures: [
    S('Mean and variance of a mixture', 'With weights π and 1 − π, means μ₁, μ₂ and variances σ₁², σ₂²:', '$ mean = πμ₁ + (1 − π)μ₂', '$ variance = πσ₁² + (1 − π)σ₂² + π(1 − π)(μ₁ − μ₂)²', 'The last term is extra spread from the groups being apart. That’s why mixed populations look more variable than either group.'),
    S('Fitting with EM', 'E-step: for each point, compute the probability it came from each component (Bayes’ theorem). M-step: re-estimate each component’s weight, mean and variance from those weighted points. Repeat; each round never lowers the likelihood.'),
  ],
  'law-large-numbers': [
    S('The variance of an average', 'For n independent observations with variance σ²:', '$ Var(x̄) = Var(Σxᵢ) ÷ n² = nσ² ÷ n² = σ² ÷ n'),
    S('Chebyshev makes it a guarantee', 'For any distribution with finite variance, P(|x̄ − μ| ≥ ε) ≤ Var(x̄) ÷ ε² = σ² ÷ (nε²). For fixed ε, the right side goes to 0 as n grows: the average converges to μ.'),
  ],
  clt: [
    S('What it says', 'For independent draws with mean μ and finite variance σ², the standardised average approaches a standard normal, whatever the original shape:', '$ (x̄ − μ) ÷ (σ ÷ √n)  →  Normal(0, 1)'),
    S('Why the normal?', 'Adding independent variables combines their shapes. Each addition smooths away the original quirks (skew shrinks like 1 ÷ √n), and the normal is the one shape that stays the same when you add copies of it. Every sum drifts towards that fixed point.'),
    S('How big n needs to be', 'For mild skew, n ≈ 30 is plenty. For heavy skew (revenue per user), you may need thousands. With infinite variance, the CLT doesn’t apply at all.'),
  ],
  'regression-to-mean': [
    S('Observed = skill + luck', 'Let true skill have variance σ²_s and luck variance σ²_e. The correlation between two independent attempts is r = σ²_s ÷ (σ²_s + σ²_e).', 'Given a first score x, the best prediction for the second is:', '$ E[next | x] = μ + r (x − μ)'),
    S('Why extremes come back', 'An extreme first result was probably helped by luck. Luck doesn’t carry over, so on average only the skill share r of the extremeness persists. If r = 0.5, a result 40 above average predicts 20 above next time.'),
  ],
  'monte-carlo': [
    S('Estimating an expectation', 'Draw x₁, …, x_N independently and average:', '$ E[f(X)] ≈ (1/N) Σ f(xᵢ)', 'By the law of large numbers this converges. By the CLT, the error is about sd(f(X)) ÷ √N.'),
    S('Estimating π', 'Throw points uniformly in the unit square. The quarter circle has area π/4, so the share landing inside estimates π/4. With N = 10,000 the error is about √(0.785 × 0.215 ÷ 10,000) × 4 ≈ 0.016.'),
  ],
  'markov-chains': [
    S('Stepping forward', 'Put state probabilities in a row vector p and transition probabilities in a matrix P, where Pᵢⱼ = P(next = j | now = i). Then:', '$ pₜ₊₁ = pₜ P        pₜ = p₀ Pᵗ'),
    S('The stationary distribution', 'A distribution π that doesn’t change: π = πP. For two states with P(1 → 2) = a and P(2 → 1) = b, balance the flows a·π₁ = b·π₂:', '$ π₁ = b ÷ (a + b)        π₂ = a ÷ (a + b)', 'Watching ↔ left with a = 0.3, b = 0.4: π(watching) = 0.4 ÷ 0.7 ≈ 0.57.'),
  ],
  entropy: [
    S('Surprise and its average', 'An outcome with probability p carries −log₂ p bits of surprise. Entropy is the average:', '$ H = −Σ pᵢ log₂ pᵢ', 'A fair coin: −2 × ½ log₂ ½ = 1 bit.'),
    S('Uniform is the maximum', 'For k outcomes, H ≤ log₂ k, with equality only when all are equally likely. It’s the minimum average number of yes/no questions needed to identify the outcome, which is why it measures uncertainty.'),
    S('Information gain in trees', 'Gain = H(parent) − weighted average H(children). A split that sends all yeses one way and all nos the other drops entropy to 0: maximum gain.'),
  ],
  'cross-entropy-kl': [
    S('Cross-entropy', 'Using predicted q to encode outcomes that really follow p costs:', '$ H(p, q) = −Σ pᵢ log qᵢ', 'For a single labelled example, p is 1 on the true class, so this becomes −log q(true): the log-loss.'),
    S('KL divergence is the excess', '$ KL(p ‖ q) = H(p, q) − H(p) = Σ pᵢ log(pᵢ ÷ qᵢ) ≥ 0', 'It’s zero only when q = p (Gibbs’ inequality). Since H(p) doesn’t depend on the model, minimising cross-entropy is the same as minimising KL to the truth.'),
  ],
  'sampling-bias': [
    S('Where bias comes from', 'If each person i responds with probability rᵢ, the respondent average estimates:', '$ Σ rᵢ yᵢ ÷ Σ rᵢ   instead of   Σ yᵢ ÷ N', 'These differ whenever response rates are correlated with the answer. More respondents don’t help: the bias stays the same size while the noise shrinks.'),
    S('Reweighting', 'If you know rᵢ, or the group shares, weight each respondent by 1 ÷ rᵢ (or population share ÷ sample share). This removes bias from measured factors only.'),
  ],
  'standard-error': [
    S('Deriving σ ÷ √n', '$ Var(x̄) = Var((1/n) Σxᵢ) = (1/n²) × nσ² = σ²/n        SE = σ ÷ √n', 'Independence lets the variances add.'),
    S('For a proportion', 'A 0/1 outcome has variance p(1 − p), so:', '$ SE(p̂) = √(p(1 − p) ÷ n)', '1,000 users at 20%: √(0.16 ÷ 1,000) ≈ 0.013, so ±2.5 points at 95%.'),
  ],
  mle: [
    S('The idea', 'Choose the parameter that makes the observed data most probable. Because logs turn products into sums and don’t move the peak, maximise the log-likelihood.'),
    S('Coin example', 'k heads in n flips: ℓ(p) = k log p + (n − k) log(1 − p). Set the slope to zero:', '$ k/p − (n − k)/(1 − p) = 0   ⇒   p̂ = k/n', 'The MLE is the obvious answer: the observed share.'),
    S('Normal mean', 'For normal data with known σ, ℓ(μ) = −Σ(xᵢ − μ)² ÷ (2σ²) + const. Maximising it minimises the sum of squares, giving μ̂ = x̄. Least squares is MLE under normal noise.'),
  ],
  'confidence-intervals': [
    S('Building one', 'If x̄ is approximately normal around μ with standard error SE, then 95% of the time it lands within 1.96 SE of μ:', '$ P(μ − 1.96 SE < x̄ < μ + 1.96 SE) = 0.95', 'Rearranging the inequality around μ gives the interval x̄ ± 1.96 SE.'),
    S('What the 95% refers to', 'μ is fixed; the interval is what varies between samples. 95% of intervals built this way contain μ. A specific interval either does or doesn’t; the 95% describes the method.'),
  ],
  'hypothesis-tests': [
    S('The logic', 'Assume no effect (H₀). Work out how a test statistic would vary by chance alone. The p-value is the chance of a result at least as extreme as yours under H₀.', '$ p = P(|T| ≥ |t_observed| | H₀)'),
    S('A worked z-test', 'Observed difference 0.6 with SE 0.25: z = 2.4. Under H₀, P(|Z| ≥ 2.4) ≈ 0.016. Below 0.05, so reject H₀ at 5%.', 'A p-value is not P(H₀ is true). That needs Bayes and a prior.'),
  ],
  'errors-power': [
    S('The two error rates', 'α = P(reject H₀ | H₀ true), the false-alarm rate. β = P(fail to reject | real effect). Power = 1 − β.'),
    S('Power for a z-test', 'With true effect δ and standard error SE, reject when the estimate exceeds 1.96 SE. The estimate is centred at δ, so:', '$ power ≈ Φ(δ ÷ SE − 1.96)', 'For 80% power, δ ÷ SE must be about 1.96 + 0.84 = 2.8. Since SE ∝ 1/√n, halving the effect you want to detect needs four times the sample.'),
  ],
  'common-tests': [
    S('Two-sample t-test', '$ t = (x̄₁ − x̄₂) ÷ √(s₁²/n₁ + s₂²/n₂)', 'Compared with a t-distribution (Welch’s version allows unequal variances).'),
    S('Two proportions', 'Under H₀ both share a pooled rate p̂:', '$ z = (p̂₁ − p̂₂) ÷ √(p̂(1 − p̂)(1/n₁ + 1/n₂))'),
    S('Chi-squared for counts', '$ χ² = Σ (O − E)² ÷ E', 'Expected counts come from row total × column total ÷ grand total. Degrees of freedom: (rows − 1)(columns − 1).'),
  ],
  'multiple-testing': [
    S('False alarms add up', 'With m independent tests at α = 0.05 and no real effects:', '$ P(at least one false positive) = 1 − 0.95ᵐ', '20 tests: 1 − 0.95²⁰ ≈ 0.64.'),
    S('Corrections', 'Bonferroni: test each at α/m, so the total false-alarm chance is at most α (by the addition rule). Benjamini–Hochberg: sort p-values and accept those with p₍ᵢ₎ ≤ (i/m)α. It controls the expected share of false discoveries, which is less strict and keeps more power.'),
  ],
  bootstrapping: [
    S('The plug-in idea', 'We want the sampling distribution of a statistic but only have one sample. Treat the sample as a stand-in for the population and draw new samples of size n from it, with replacement. The spread of the statistic across resamples estimates its true spread.'),
    S('Why with replacement', 'Without replacement every resample is identical to the original. With replacement, each resample is a plausible alternative sample: about 63% of original points appear (since 1 − (1 − 1/n)ⁿ → 1 − 1/e), some repeated.'),
  ],
  'ab-testing': [
    S('The sample-size formula', 'To detect a lift δ at 5% significance with 80% power, δ must be about 2.8 standard errors. For two groups of size n with base rate p, the SE of the difference is √(2p(1 − p) ÷ n):', '$ δ = 2.8 √(2p(1 − p)/n)   ⇒   n = 7.84 × 2p(1 − p) ÷ δ² ≈ 16 p(1 − p) ÷ δ²'),
    S('Why peeking inflates false alarms', 'Checking a running test many times and stopping at the first p < 0.05 gives chance many opportunities to cross the line. With daily checks for a month, the false-positive rate can exceed 20%. Fix the sample size, or use sequential methods designed for continuous monitoring.'),
  ],
  'bayesian-inference': [
    S('Grid approximation', 'List candidate parameter values. For each, multiply prior × likelihood, then divide by the total so they sum to 1. That is the posterior, computed exactly up to the grid’s resolution.'),
    S('Posterior summaries', 'Posterior mean = Σ θ p(θ | data). A 95% credible interval cuts 2.5% from each tail. P(θ > 0.1 | data) is just the posterior mass above 0.1: questions you actually care about get direct answers.'),
  ],
  'frequentist-vs-bayesian': [
    S('Two different questions', 'Frequentist: P(data this extreme | hypothesis). Bayesian: P(hypothesis | data). Bayes links them:', '$ P(H | D) = P(D | H) P(H) ÷ P(D)', 'A p-value can only become a probability about H once you add a prior.'),
    S('When they agree', 'With a flat prior and plenty of data, a 95% credible interval for a mean is numerically almost identical to the 95% confidence interval. The difference is mostly in interpretation, and in small samples where the prior matters.'),
  ],
};
