import type { ProveSection } from '../../engine/types.ts';

// "Prove it": forecasting (10B), specialist (10C), applied (11), ML engineering (12), agents (13).

const S = (heading: string, ...body: string[]): ProveSection => ({ heading, body });

export const prove5: Record<string, ProveSection[]> = {
  'ts-components': [
    S('Additive and multiplicative', '$ additive: y = T + S + R        multiplicative: y = T × S × R', 'If seasonal swings grow with the level (December is always +30%, not +3,000), it’s multiplicative. Taking logs turns it additive: log y = log T + log S + log R.'),
  ],
  decomposition: [
    S('Classical decomposition', '1. Trend: a centred moving average over one full season (7 days) cancels the weekly pattern.', '2. Seasonal: average the detrended values y − T for each day of the week, then adjust so the seven add to zero.', '3. Remainder: R = y − T − S.'),
    S('STL', 'STL repeats steps like these using local regression (loess) and down-weights outliers on each pass, so one odd week doesn’t distort the seasonal pattern.'),
  ],
  autocorrelation: [
    S('Definition', '$ r_k = Σₜ (yₜ − ȳ)(yₜ₊ₖ − ȳ) ÷ Σₜ (yₜ − ȳ)²', 'The correlation between the series and itself shifted by k steps.'),
    S('Is a spike real?', 'For pure noise, r_k is roughly normal with SD 1 ÷ √n. Bars beyond ±2 ÷ √n are unlikely to be chance. With 400 days, that’s ±0.1.'),
  ],
  stationarity: [
    S('Random walks aren’t stationary', 'For yₜ = yₜ₋₁ + εₜ, the variance after t steps is tσ²: it keeps growing. Differencing gives Δyₜ = εₜ, which is stationary.'),
    S('Spurious regression', 'Regress one independent random walk on another and you’ll usually get a "significant" slope and high R², because both wander. Differencing first, or testing for cointegration, avoids the trap.'),
  ],
  'ts-baselines': [
    S('Three baselines', '$ naive: ŷₜ₊ₕ = yₜ        seasonal naive: ŷₜ₊ₕ = yₜ₊ₕ₋ₘ        mean: ŷ = ȳ', 'm is the season length, such as 7 for daily data with a weekly pattern.'),
    S('Why they’re hard to beat', 'For a random walk, the naive forecast is the best possible. For strongly seasonal series, seasonal naive captures most of the predictable pattern for free. MASE divides your error by the naive error, so it reads as "fraction of the baseline’s mistakes left".'),
  ],
  'exp-smoothing': [
    S('Unrolling the recursion', 'ŷₜ₊₁ = αyₜ + (1 − α)ŷₜ. Substitute repeatedly:', '$ ŷₜ₊₁ = αyₜ + α(1 − α)yₜ₋₁ + α(1 − α)²yₜ₋₂ + …', 'Weights fall off geometrically and add up to 1. The average age of the data used is (1 − α) ÷ α periods.'),
    S('Holt’s trend', 'Track a level ℓ and a trend b:', '$ ℓₜ = αyₜ + (1 − α)(ℓₜ₋₁ + bₜ₋₁)        bₜ = β(ℓₜ − ℓₜ₋₁) + (1 − β)bₜ₋₁', 'Forecast h steps ahead: ℓₜ + h·bₜ.'),
  ],
  arima: [
    S('AR(1) long-run behaviour', '$ yₜ = c + φyₜ₋₁ + εₜ', 'If |φ| < 1, the mean settles where μ = c + φμ, so μ = c ÷ (1 − φ). Forecasts h steps ahead approach μ geometrically: ŷ − μ = φʰ(yₜ − μ).'),
    S('MA and the "I"', 'An MA(1) term adds θεₜ₋₁: last period’s surprise. "I" means the model is fitted to differences, so ARIMA(1, 1, 0) is an AR(1) on Δy.'),
  ],
  'ts-regression': [
    S('A regression with time features', '$ yₜ = β₀ + β₁yₜ₋₇ + β₂·holidayₜ + β₃·spendₜ + εₜ', 'Coefficients read as before: a holiday adds β₂, holding the rest fixed.'),
    S('Autocorrelated errors', 'Errors in time series are often correlated, which makes ordinary standard errors too small. Use Newey–West standard errors, or model the error with an ARIMA term (regression with ARIMA errors).'),
  ],
  'ml-forecasting': [
    S('Direct vs recursive', 'Recursive: predict one step, feed the prediction back as a lag, repeat. Errors compound. Direct: train a separate model for each horizon h, using only lags available h steps before. More models, but no compounding.'),
    S('Rolling-origin evaluation', 'Train on data up to time t, test on t + 1 to t + h, move t forward, repeat. Every test uses only the past, exactly as in live forecasting.'),
  ],
  'global-local': [
    S('Partial pooling, again', 'A global model learns shared patterns from all series. For a short series, its own history is noisy, so borrowing strength from the others reduces variance, just as a hierarchical model shrinks small groups towards the overall mean.'),
    S('Scale first', 'Divide each series by its own mean or recent level before training, then multiply forecasts back. Otherwise the biggest series dominate the loss.'),
  ],
  'hierarchical-forecasting': [
    S('The summing matrix', 'Bottom-level forecasts b map to all levels through S:', '$ ŷ_all = S b', 'With 4 titles in 2 genres, S stacks one total row, two genre rows and four identity rows, so everything adds up.'),
    S('Optimal reconciliation (MinT)', 'Given base forecasts ŷ at every level, find the coherent set closest to them, weighting by forecast error covariance W:', '$ ỹ = S (Sᵀ W⁻¹ S)⁻¹ Sᵀ W⁻¹ ŷ', 'Bottom-up is the special case that ignores the upper levels. MinT uses all of them and gives the smallest total error variance among unbiased reconciled forecasts.'),
  ],
  'cold-start-forecasting': [
    S('Precision weighting', 'If the lookalike forecast has variance σ²_prior and the early-data estimate has variance σ²_data, the best blend weights each by its precision:', '$ w = (1/σ²_data) ÷ (1/σ²_data + 1/σ²_prior)', 'As more days arrive, σ²_data shrinks and w rises towards 1.'),
  ],
  'probabilistic-forecasts': [
    S('Prediction intervals', 'For normal errors with SD σₕ at horizon h:', '$ ŷ ± 1.28σₕ (80%)        ŷ ± 1.96σₕ (95%)', 'For a random walk, σₕ = σ√h: uncertainty grows with the square root of the horizon.'),
    S('Scoring quantiles: pinball loss', 'For quantile q and outcome y:', '$ L = q(y − ŷ) if y ≥ ŷ;   (1 − q)(ŷ − y) otherwise', 'Its expected value is minimised exactly at the true q-th quantile, so it rewards honest ranges.'),
  ],
  'forecast-evaluation': [
    S('Scale-free metrics', '$ MAPE = (100/n) Σ|eₜ ÷ yₜ|        MASE = MAE ÷ MAE_naive', 'MAPE breaks at yₜ = 0 and penalises over-forecasts more than under-forecasts. MASE is defined for any series with some variation and compares directly with the baseline.'),
    S('Comparing two forecasters', 'The Diebold–Mariano test takes the per-period difference in losses dₜ and tests whether its mean is zero, using a standard error that allows for autocorrelation.'),
  ],
  backtesting: [
    S('Expanding vs sliding windows', 'Expanding: training always starts at the beginning and grows. Sliding: a fixed-length window moves forward, which suits series whose behaviour changes. Folds = (N − initial) ÷ step.'),
    S('Average over origins', 'One test period can be lucky. Averaging errors over many forecast origins gives a stable estimate, and the spread across origins shows how variable performance is.'),
  ],
  changepoints: [
    S('Detecting a shift in mean', 'For a candidate split at time τ, compare the fit of one mean versus two:', '$ cost(τ) = Σ_{t≤τ}(yₜ − ȳ₁)² + Σ_{t>τ}(yₜ − ȳ₂)²', 'Choose the τ with the lowest cost. Add a penalty per changepoint (PELT does this efficiently) so noise isn’t mistaken for shifts.'),
  ],
  nowcasting: [
    S('Completion factors', 'From history, estimate the share of the final total usually reported by this point, c. Then:', '$ nowcast = partial ÷ c', 'If c varies, its uncertainty passes through: a 10% error in c gives roughly a 10% error in the nowcast.'),
  ],
  'ts-anomalies': [
    S('Standardised residuals', '$ zₜ = (yₜ − ŷₜ) ÷ σ̂', 'ŷₜ comes from a seasonal model, σ̂ from recent residuals. Flag |z| > 3.', 'Using the median absolute deviation (MAD × 1.4826) instead of σ̂ keeps one past anomaly from inflating the threshold.'),
  ],
  'deep-forecasting': [
    S('Quantile outputs', 'Many deep forecasters output several quantiles at once, trained with the summed pinball loss across quantiles and horizons. That gives probabilistic forecasts directly.'),
    S('Zero-shot as pooling', 'A foundation model pre-trained on huge collections of series has learned common shapes: trends, seasonality, decay. Forecasting a new series is like a global model with a very wide pool, so test it against simple baselines on your own data.'),
  ],
  'hierarchical-models': [
    S('Partial pooling formula', 'With group mean ȳⱼ from nⱼ points, within-group variance σ² and between-group variance τ²:', '$ θ̂ⱼ = wⱼȳⱼ + (1 − wⱼ)μ        wⱼ = (nⱼ/σ²) ÷ (nⱼ/σ² + 1/τ²)', 'Small nⱼ or large σ² push wⱼ towards 0 (pooling); large nⱼ push it towards 1 (no pooling).'),
    S('Why it beats no pooling', 'Stein’s paradox: when estimating three or more means at once, shrinking them all towards a common value gives lower total squared error than using each raw mean, even if the groups are unrelated.'),
  ],
  mcmc: [
    S('Metropolis rule', 'Propose θ′ near θ. Accept with probability:', '$ min(1, p(θ′ | data) ÷ p(θ | data))', 'Only the ratio is needed, so the unknown normalising constant p(data) cancels.'),
    S('Why it targets the posterior', 'The rule satisfies detailed balance: p(θ)P(θ → θ′) = p(θ′)P(θ′ → θ). Flows balance in every pair, so the posterior is the chain’s stationary distribution. Run long enough and the samples follow it.'),
  ],
  'collaborative-filtering': [
    S('Matrix factorisation objective', '$ minimise Σ_{(u,i) observed} (r_ui − p_u · q_i)² + λ(‖p_u‖² + ‖q_i‖²)', 'Only observed ratings count. The penalty stops users or items with few ratings getting extreme vectors.'),
    S('Alternating least squares', 'Fix the item vectors: each user’s vector is then an ordinary ridge regression. Fix the users and solve for items. Alternate. Each step lowers the objective.'),
  ],
  'content-based': [
    S('User profile as an average', 'Represent each item by a feature vector (tags, TF-IDF, embedding). A user profile is the weighted average of liked items’ vectors. Score new items by cosine similarity to the profile.', 'A new item can be scored the moment its features exist: no viewing data needed.'),
  ],
  bandits: [
    S('Regret', '$ regret(T) = T·μ* − Σₜ μ_{chosen at t}', 'The reward lost by not always picking the best arm.'),
    S('UCB', 'Pick the arm with the highest optimistic estimate:', '$ μ̂ₐ + √(2 ln t ÷ nₐ)', 'The bonus is large for rarely tried arms, so they get explored, and shrinks as nₐ grows. UCB’s regret grows only like log T, the best possible rate up to constants.'),
  ],
  'nlp-basics': [
    S('TF-IDF', '$ tfidf(w, d) = tf(w, d) × log(N ÷ df(w))', 'A word in every document has log(N ÷ N) = 0. A word in 1% of documents gets log 100.'),
    S('Why the log', 'Going from 1 in 10 documents to 1 in 1,000 should count as more informative, but not 100 times more. The log turns ratios into differences: each factor of 10 in rarity adds a fixed amount.'),
  ],
  'survival-analysis': [
    S('Kaplan–Meier', 'At each time a cancellation happens, multiply by the share who stayed among those still at risk:', '$ Ŝ(t) = Π_{tᵢ ≤ t} (1 − dᵢ ÷ nᵢ)', 'Censored people count in nᵢ while observed, then leave without being counted as events.'),
    S('Hazard and survival', 'The hazard h(t) is the event rate at time t among those still at risk. Survival is:', '$ S(t) = exp(−∫₀ᵗ h(u) du)', 'Constant hazard gives the exponential distribution. The Cox model assumes h(t | x) = h₀(t)e^(β·x): features multiply the hazard.'),
  ],
  'missing-data': [
    S('Three mechanisms', 'MCAR: missingness unrelated to anything, so dropping rows only costs data. MAR: related to observed variables, so imputing from them or reweighting can fix it. MNAR: related to the missing value itself, which no method fixes without extra assumptions.'),
    S('Why single imputation is overconfident', 'Filling gaps with one best guess treats guesses as known. Multiple imputation creates m filled datasets with random variation, analyses each and combines them (Rubin’s rules): total variance = within + (1 + 1/m) × between.'),
  ],
  'experiment-design': [
    S('Variance reduction with CUPED', 'Use each user’s pre-experiment value X as a control:', '$ Y_adj = Y − θ(X − X̄),   θ = Cov(X, Y) ÷ Var(X)', 'Var(Y_adj) = Var(Y)(1 − ρ²). With a pre/post correlation of ρ = 0.7, variance falls by 49%, so you need about half the sample.'),
    S('Cluster randomisation', 'If whole households are randomised, members’ outcomes are correlated with ICC ρ. The effective sample size shrinks by the design effect 1 + (m − 1)ρ for clusters of size m.'),
  ],
  goodhart: [
    S('Why optimising a proxy drifts', 'Suppose the proxy is the true goal plus error: proxy = value + e. Selecting the options with the highest proxy also selects those with the largest positive e. The harder you optimise, the more of the apparent gain is error rather than value: the "optimiser’s curse".'),
  ],
  drift: [
    S('Population stability index', '$ PSI = Σ_bins (aᵢ − eᵢ) ln(aᵢ ÷ eᵢ)', 'It’s the symmetric KL divergence between today’s bin shares a and training shares e: KL(a‖e) + KL(e‖a).'),
    S('Kolmogorov–Smirnov', 'The KS statistic is the largest gap between the two empirical CDFs. Unlike PSI it needs no bins, but with huge samples tiny, harmless differences become "significant", so look at the size of the gap too.'),
  ],
  fairness: [
    S('Common definitions', '$ demographic parity: P(ŷ = 1 | A) = P(ŷ = 1 | B)', '$ equal opportunity: P(ŷ = 1 | y = 1, A) = P(ŷ = 1 | y = 1, B)', 'Calibration within groups: among people scored p, a share p are positive in each group.'),
    S('They can’t all hold', 'If base rates differ between groups, a classifier that isn’t perfect can’t be both calibrated within groups and have equal false-positive and false-negative rates. You have to choose which kind of fairness matters for the decision.'),
  ],
  'communicating-uncertainty': [
    S('From standard error to a range', 'An estimate with standard error SE has a 95% range of about ±2 SE, and an 80% range of about ±1.3 SE. "About 1.4m, likely 0.9–2.3m" communicates both centre and spread.'),
    S('Natural frequencies', '"9%" is understood far less reliably than "about 9 in 100". Counts in a reference group make conditional probabilities, like Bayes problems, much easier to reason about.'),
  ],
  'feature-engineering': [
    S('Target encoding without leakage', 'Replace a category with the average outcome for that category, but compute it using only other folds, and shrink towards the overall mean:', '$ enc = (n·ȳ_cat + k·ȳ_all) ÷ (n + k)', 'Rare categories stay near the overall mean instead of getting extreme values.'),
    S('Logs for skewed features', 'A log turns multiplicative effects into additive ones: doubling hours watched adds a fixed amount instead of a growing one. That suits linear models and makes outliers less influential.'),
  ],
  sql: [
    S('Join row counts', 'Joining tables A and B on a key multiplies rows per key:', '$ rows = Σ_k n_A(k) × n_B(k)', 'A user with 1 row in users and 3 in sessions produces 3 rows. Summing a user-level column afterwards counts it 3 times. Aggregate to one row per key before joining.'),
    S('NULLs and three-valued logic', 'Comparisons with NULL give UNKNOWN, not TRUE or FALSE. WHERE keeps only TRUE, so x <> 5 silently drops rows where x is NULL. Use IS NULL, or COALESCE first.'),
  ],
  'data-quality': [
    S('Volume checks', 'Model daily row counts with a seasonal baseline. If counts are roughly Poisson with mean 100,000, the SD is about 316. A 5% jump (5,000) is 16 SDs: certainly not noise.'),
  ],
  serving: [
    S('Little’s law', '$ concurrent requests = arrival rate × average latency', '500 requests per second at 0.1 s means about 50 in flight. This holds for any stable system, regardless of the arrival pattern.'),
    S('Tail latency compounds', 'If one call is slow (above its p99) 1% of the time, a page that makes 20 independent calls hits at least one slow call with probability 1 − 0.99²⁰ ≈ 18%. Fan-out makes tails matter.'),
  ],
  monitoring: [
    S('Alerts and false alarms', 'With a 3-sigma threshold on normal data, each check has about a 0.27% false-alarm chance. Checking 100 metrics hourly gives about 0.27 × 24 ≈ 6.5 false alarms a day. Fewer, better-chosen metrics or a stricter threshold keep alerts trusted.'),
  ],
  'cost-latency': [
    S('Cost per useful outcome', '$ cost per success = cost per call ÷ success rate', 'A cheaper model at £0.01 with 80% accuracy costs £0.0125 per correct answer; a pricier one at £0.03 with 95% costs £0.032. Then compare with what a correct answer is worth.'),
  ],
  retraining: [
    S('When to retrain', 'If performance decays roughly linearly by d per week and retraining costs C, while each point of performance is worth V per week, retraining every T weeks loses an average of V·d·T/2 per week to decay, plus C/T in retraining costs. Minimising the sum gives:', '$ T* = √(2C ÷ (V·d))', 'Faster decay or cheaper retraining means retrain more often.'),
  ],
  rag: [
    S('Retrieval metrics', '$ precision@k = relevant retrieved ÷ k        recall@k = relevant retrieved ÷ all relevant', 'MRR averages 1 ÷ (rank of the first relevant passage) across queries, rewarding getting a good passage at the top.'),
    S('Why retrieval caps quality', 'If the needed passage is retrieved with probability r and the model answers correctly given it with probability a, overall accuracy is at most r × a (plus lucky guesses). A great model can’t exceed weak retrieval.'),
  ],
  'vector-search': [
    S('Cosine via dot product', 'If every vector is normalised to length 1, cosine similarity equals the dot product, so nearest-neighbour search becomes maximum inner product search.'),
    S('Approximate search', 'Exact search compares the query with all N vectors. Indexes like HNSW navigate a graph of neighbours and visit a tiny fraction of points, trading a small loss in recall for speed that grows roughly like log N.'),
  ],
  'agent-cost': [
    S('Compounding reliability', '$ P(all n steps succeed) = pⁿ', 'p = 0.95, n = 10: 0.60. To keep a 20-step task at 90% success, each step needs p = 0.9^(1/20) ≈ 0.995.'),
    S('Retries help', 'If a failed step can be detected and retried once, each step succeeds with 1 − (1 − p)². At p = 0.95 that’s 0.9975, and a 10-step task succeeds 97.5% of the time.'),
  ],
  'agent-evals': [
    S('Margin of error for a pass rate', '$ ± 1.96 √(p(1 − p) ÷ n)', 'At p = 0.8: ±7.8 points with 100 cases, ±3.9 with 400.'),
    S('Comparing two prompts fairly', 'Run both on the same cases and look at disagreements only (McNemar’s test). If prompt B wins 30 cases A lost and loses 15 that A won, the chance of a split at least that lopsided by luck is about 4%: likely a real improvement.'),
  ],
  guardrails: [
    S('Layers multiply', 'If an attack gets past an input filter with probability 0.1, past the model’s own judgement with 0.2, and past a permission check with 0.05, and these act independently, the chance of harm is 0.1 × 0.2 × 0.05 = 0.001. Independent layers are far stronger than any one, which is why permissions matter even with a good model.'),
  ],
  'multi-agent': [
    S('Parallel speed-up and its limit', 'If a fraction f of a task can be split across k agents, Amdahl’s law gives the best speed-up:', '$ speed-up = 1 ÷ ((1 − f) + f ÷ k)', 'With f = 0.8 and 4 agents: 2.5×, never more than 5× however many agents you add. Coordination overhead lowers it further.'),
  ],
};
