import type { ProveSection } from '../../engine/types.ts';

// "Prove it": unsupervised (8), deep learning (9), causal inference (10A).

const S = (heading: string, ...body: string[]): ProveSection => ({ heading, body });

export const prove4: Record<string, ProveSection[]> = {
  'k-means': [
    S('What it minimises', 'Within-cluster sum of squares:', '$ W = Σₖ Σ_{i ∈ k} ‖xᵢ − μₖ‖²'),
    S('Why each step helps', 'Assignment step: moving each point to its nearest centre can only lower its term. Update step: for a fixed group, the point minimising the sum of squared distances is the mean (same argument as for the mean in one dimension). Neither step increases W, and there are finitely many assignments, so the algorithm stops.', 'It stops at a local minimum, which is why several random starts are used.'),
  ],
  'hierarchical-clustering': [
    S('Linkage rules', 'The distance between clusters A and B can be the closest pair (single), the farthest pair (complete), the average pair (average), or the increase in within-cluster sum of squares from merging them (Ward).'),
    S('Ward’s merge cost', '$ Δ = (|A||B| ÷ (|A| + |B|)) ‖μ_A − μ_B‖²', 'Merging far-apart or large clusters costs more, so Ward builds compact, similar-sized groups, like a step-by-step k-means.'),
  ],
  dbscan: [
    S('Core, border and noise', 'With radius ε and minimum count m: a core point has at least m points within ε (including itself). A border point is within ε of a core point but isn’t one. Everything else is noise.'),
    S('Clusters as connected regions', 'Two core points are linked if they’re within ε. A cluster is a set of linked core points plus their border points. Because linking chains through dense regions, clusters can be any shape.'),
  ],
  gmm: [
    S('The model', '$ p(x) = Σₖ πₖ N(x | μₖ, Σₖ)'),
    S('EM updates', 'E-step: responsibilities by Bayes, rᵢₖ = πₖN(xᵢ | μₖ, Σₖ) ÷ Σⱼ πⱼN(xᵢ | μⱼ, Σⱼ).', 'M-step: with Nₖ = Σᵢ rᵢₖ,', '$ πₖ = Nₖ ÷ n        μₖ = Σᵢ rᵢₖxᵢ ÷ Nₖ', 'Each round never decreases the likelihood. k-means is the limit where every responsibility is forced to 0 or 1.'),
  ],
  'choosing-k': [
    S('Silhouette', 'For point i, a = mean distance to its own cluster, b = mean distance to the nearest other cluster:', '$ s = (b − a) ÷ max(a, b)', 'Average over points; higher is better.'),
    S('Why W can’t choose k alone', 'Within-cluster sum of squares always falls as k rises: with k = n it’s zero. The elbow looks for where extra clusters stop buying much. Gap statistics compare the drop with what random, structureless data would give.'),
  ],
  pca: [
    S('Maximise variance along a direction', 'For centred data with covariance matrix C, the variance along unit vector u is uᵀCu. Maximise it subject to uᵀu = 1. Using a Lagrange multiplier:', '$ Cu = λu', 'So the best direction is an eigenvector, and the variance it captures is its eigenvalue. The first principal component has the largest eigenvalue.'),
    S('Variance explained', 'The eigenvalues add up to the total variance. Component k explains λₖ ÷ Σλ of it. Keep enough components to cover, say, 90%.'),
  ],
  'tsne-umap': [
    S('t-SNE’s objective', 'Convert high-dimensional distances into neighbour probabilities P (Gaussian kernels) and low-dimensional ones into Q (a heavy-tailed t-distribution). Move the 2D points to minimise:', '$ KL(P ‖ Q) = Σ pᵢⱼ log(pᵢⱼ ÷ qᵢⱼ)'),
    S('Why far distances aren’t kept', 'KL heavily punishes putting true neighbours far apart (large p, small q) but barely punishes putting distant points close or far (small p). So local structure is preserved and global distances are not.'),
  ],
  'anomaly-detection': [
    S('Isolation forest scores', 'Random trees split on random features at random thresholds. An unusual point gets isolated after few splits. The score compares average path length h(x) with that expected for n points, c(n):', '$ s = 2^(−E[h(x)] ÷ c(n))', 'Scores near 1 are anomalies; well below 0.5 are normal.'),
    S('Mahalanobis distance', 'For correlated features, measure distance in units of the covariance:', '$ D² = (x − μ)ᵀ Σ⁻¹ (x − μ)', 'A point can be ordinary on every feature separately but unusual in combination.'),
  ],
  'association-rules': [
    S('Support, confidence, lift', '$ support(A→B) = P(A and B)        confidence = P(B | A)        lift = P(B | A) ÷ P(B)', 'Lift = P(A and B) ÷ (P(A)P(B)), so lift 1 means independence.'),
    S('Apriori pruning', 'If {A, B} is rare, every larger set containing it is at least as rare. So only extend itemsets that already meet the support threshold, which cuts the search enormously.'),
  ],
  perceptron: [
    S('The rule', '$ ŷ = 1 if w·x + b > 0, else 0', 'On a mistake, nudge the weights towards the right answer: w ← w + η(y − ŷ)x.'),
    S('Convergence and its limit', 'If the classes can be separated by a line with margin γ, and all ‖x‖ ≤ R, the perceptron makes at most (R ÷ γ)² mistakes. But no single line separates XOR (two diagonally opposite classes), which is why hidden layers were needed.'),
  ],
  activations: [
    S('Slopes for backprop', '$ ReLU′(z) = 1 if z > 0, else 0        σ′(z) = σ(z)(1 − σ(z))', 'σ′ is at most 0.25 (at z = 0).'),
    S('Vanishing gradients', 'Backprop multiplies one activation slope per layer. With sigmoid, ten layers multiply by at most 0.25¹⁰ ≈ 10⁻⁶, so early layers barely learn. ReLU’s slope of 1 for active units avoids that shrinkage.'),
    S('Softmax', '$ softmax(z)ᵢ = e^(zᵢ) ÷ Σⱼ e^(zⱼ)', 'Positive and summing to 1. Adding the same constant to every z leaves it unchanged.'),
  ],
  mlp: [
    S('Layers as composed functions', '$ h = f(W₁x + b₁)        ŷ = W₂h + b₂', 'Without f, ŷ = W₂W₁x + (W₂b₁ + b₂): just another linear model. The non-linearity is what adds power.'),
    S('Universal approximation', 'One hidden layer with enough units can approximate any continuous function on a bounded range as closely as you like. Two ReLUs make a "bump"; many bumps can trace any curve. Depth makes this far more efficient for real-world patterns.'),
  ],
  backprop: [
    S('Chain rule through a network', 'For ŷ = w₂·f(w₁x) with loss L = ½(ŷ − y)², let h = f(w₁x):', '$ ∂L/∂w₂ = (ŷ − y) h        ∂L/∂w₁ = (ŷ − y) w₂ f′(w₁x) x'),
    S('Why it’s efficient', 'The term (ŷ − y) is computed once and passed backwards, multiplied by one local slope per layer. All gradients cost about as much as one forward pass, instead of re-running the network once per weight.'),
  ],
  optimisers: [
    S('Momentum', '$ v ← βv + g        w ← w − ηv', 'With a steady gradient g, v grows to g ÷ (1 − β): with β = 0.9, steps become ten times larger along consistent directions, while zig-zags cancel out.'),
    S('Adam', 'Keeps a running mean of gradients (m) and of squared gradients (v), each bias-corrected, then steps:', '$ w ← w − η m̂ ÷ (√v̂ + ε)', 'Dividing by √v̂ gives each weight its own step size: weights with large, noisy gradients take smaller steps.'),
  ],
  'deep-regularisation': [
    S('Dropout keeps the expected signal', 'Each unit survives with probability 1 − p and survivors are divided by 1 − p:', '$ E[output] = (1 − p) × a ÷ (1 − p) + p × 0 = a', 'So no rescaling is needed at prediction time. Training is like averaging an ensemble of many thinned networks.'),
    S('Weight decay', 'Adding λ‖w‖² to the loss adds 2λw to the gradient, shrinking each weight by a constant fraction every step: ridge regression for networks.'),
  ],
  cnns: [
    S('Convolution', 'Slide a k × k filter across the image; each output is the dot product of the filter with the patch under it:', '$ out(i, j) = Σₐ Σ_b W(a, b) · X(i + a, j + b)', 'Output width without padding: (n − k) ÷ s + 1.'),
    S('Why far fewer weights', 'A fully connected layer from a 100 × 100 image to 100 × 100 outputs needs 10⁸ weights. A 3 × 3 convolution needs 9, reused everywhere. The same edge detector works anywhere in the image.'),
  ],
  rnns: [
    S('Recurrence', '$ hₜ = tanh(W hₜ₋₁ + U xₜ + b)', 'The same W and U are reused at every step, so the network handles any sequence length.'),
    S('Vanishing over time', 'The gradient from step t back to step t − k multiplies k copies of W and tanh slopes. If those are below 1, early inputs stop affecting learning. LSTMs add a cell state updated by addition (cₜ = fₜcₜ₋₁ + iₜc̃ₜ), so gradients can flow back without repeated shrinking.'),
  ],
  embeddings: [
    S('Learning by prediction', 'Word2vec trains vectors so that a word’s vector dotted with its context words’ vectors is high, and with random words is low. Words appearing in similar contexts end up pointing in similar directions.'),
    S('Cosine similarity', '$ sim(a, b) = a·b ÷ (‖a‖‖b‖)', 'Direction carries meaning; length often tracks frequency. Normalising removes the length effect.'),
  ],
  transformers: [
    S('Scaled dot-product attention', 'Each token makes a query q, key k and value v (learned linear maps of its embedding):', '$ Attention(Q, K, V) = softmax(QKᵀ ÷ √d) V', 'Each output is a weighted average of all value vectors, weighted by how well queries match keys.'),
    S('Why divide by √d', 'If q and k have d independent components with variance 1, their dot product has variance d. Dividing by √d keeps scores around variance 1, so softmax doesn’t saturate into one-hot weights with tiny gradients.'),
  ],
  llms: [
    S('Next-token probability', '$ P(sequence) = Π P(tokenₜ | tokens before t)', 'Training minimises the cross-entropy of each next token. Perplexity = e^(average loss): a loss of 2.3 means perplexity 10, as uncertain as choosing among 10 equally likely tokens.'),
    S('Temperature', '$ P(token) = e^(z ÷ T) ÷ Σ e^(z′ ÷ T)', 'T → 0 always picks the top token; T = 1 samples the model’s own distribution; T > 1 flattens it.'),
  ],
  'generative-models': [
    S('Diffusion in one paragraph', 'Gradually add Gaussian noise to data over many steps until it’s pure noise. Train a network to predict the noise added at each step (a simple squared-error objective). To generate, start from noise and repeatedly subtract the predicted noise.'),
    S('VAEs and the ELBO', 'A VAE maximises a lower bound on log p(x):', '$ ELBO = E[log p(x | z)] − KL(q(z | x) ‖ p(z))', 'The first term rewards good reconstructions; the KL term keeps the latent codes close to a simple prior, so you can sample new z and decode them.'),
  ],
  'potential-outcomes': [
    S('The fundamental problem', 'Each unit has two potential outcomes, Yᵢ(1) and Yᵢ(0), but we only see one:', '$ Yᵢ = Tᵢ Yᵢ(1) + (1 − Tᵢ) Yᵢ(0)', 'Individual effects Yᵢ(1) − Yᵢ(0) can never be observed directly.'),
    S('Why naive comparisons mislead', 'The observed difference in means splits into the effect plus selection bias:', '$ E[Y | T=1] − E[Y | T=0] = ATT + (E[Y(0) | T=1] − E[Y(0) | T=0])', 'The second term is how different the treated would have been anyway. Randomisation makes it zero.'),
  ],
  'ate-att-cate': [
    S('Definitions', '$ ATE = E[Y(1) − Y(0)]        ATT = E[Y(1) − Y(0) | T = 1]        CATE(x) = E[Y(1) − Y(0) | X = x]'),
    S('How they connect', 'ATE is the average of CATE over everyone’s x; ATT averages CATE over the treated people’s x. If people who benefit more are more likely to opt in, ATT > ATE.'),
  ],
  dags: [
    S('Backdoor paths', 'A backdoor path from T to Y starts with an arrow into T, such as T ← Z → Y. It creates association without causation. Adjusting for Z blocks it.'),
    S('The backdoor adjustment', 'If a set Z blocks every backdoor path and contains no descendants of T:', '$ P(Y | do(T = t)) = Σ_z P(Y | T = t, Z = z) P(Z = z)', 'Compare within each Z group, then average with the population’s Z weights.'),
    S('Colliders', 'In T → C ← Y, the path is already blocked. Adjusting for the collider C opens it and creates a spurious association. Don’t control for everything.'),
  ],
  rcts: [
    S('Randomisation removes selection bias', 'If T is assigned at random, it’s independent of the potential outcomes, so E[Y(0) | T = 1] = E[Y(0) | T = 0]. The naive difference is then unbiased for the ATE.'),
    S('Uncertainty', '$ SE = √(s₁²/n₁ + s₀²/n₀)', 'A 95% interval is the difference ± 1.96 SE.'),
    S('Sample ratio mismatch', 'If 50/50 was planned, the treated count is Binomial(n, 0.5). With n = 1,000,000, the SD is 500, so 520,000 vs 480,000 is 40 SDs away: certainly a bug, not chance.'),
  ],
  'propensity-matching': [
    S('The balancing score', '$ e(x) = P(T = 1 | X = x)', 'Rosenbaum and Rubin showed that if treatment is unconfounded given X, it’s also unconfounded given e(X) alone. So matching on one number balances all the measured confounders.'),
    S('Checking it worked', 'After matching, compare each covariate between groups using the standardised mean difference (difference in means ÷ pooled SD). Below about 0.1 is usually considered balanced.'),
  ],
  cem: [
    S('The estimator', 'Coarsen each confounder into bins and form strata s from every combination. Keep strata with both groups. Then:', '$ ATT = Σₛ (n_T,s ÷ n_T) × (ȳ_T,s − ȳ_C,s)'),
    S('What it guarantees', 'Within a stratum, treated and controls share the same coarsened values, so imbalance is bounded by the bin width. Narrower bins mean less bias but fewer matches.'),
  ],
  ipw: [
    S('Why weighting by 1/e(x) works', 'E[T·Y ÷ e(X)] = E[E[T | X] E[Y(1) | X] ÷ e(X)] = E[Y(1)], because E[T | X] = e(X) cancels. The same trick with (1 − T) ÷ (1 − e(X)) recovers E[Y(0)].', '$ ATE = E[TY ÷ e(X)] − E[(1 − T)Y ÷ (1 − e(X))]', 'This needs no unmeasured confounding and e(X) between 0 and 1.'),
    S('Stabilising', 'Propensities near 0 or 1 produce huge weights and noisy estimates. Normalising the weights to sum to 1 within each group, or trimming extreme propensities, trades a little bias for much less variance.'),
  ],
  'diff-in-diff': [
    S('The estimator', '$ DiD = (Ȳ_T,after − Ȳ_T,before) − (Ȳ_C,after − Ȳ_C,before)', 'Treated went from 40 to 55 (+15); control from 38 to 46 (+8). DiD = 7.'),
    S('The parallel trends assumption', 'Without treatment, the treated group would have changed by the same amount as the control. Then the control’s change removes everything except the treatment effect. As a regression: y = a + b·treated + c·after + δ·(treated × after), where δ is the DiD estimate.'),
  ],
  'synthetic-control': [
    S('Choosing the weights', 'Find non-negative weights w summing to 1 that make the donors’ blend match the treated unit before treatment:', '$ minimise Σ_{t < T₀} (y₁ₜ − Σⱼ wⱼ yⱼₜ)²'),
    S('The effect and inference', 'After treatment, effectₜ = y₁ₜ − Σwⱼyⱼₜ. To judge significance, run the same method pretending each donor was treated (placebos). If the real gap is larger than nearly all placebo gaps, it’s unlikely to be chance.'),
  ],
  rdd: [
    S('Continuity is the assumption', 'If everything except treatment changes smoothly at the cut-off c, then just above and just below are comparable:', '$ τ = lim_{x↓c} E[Y | x] − lim_{x↑c} E[Y | x]'),
    S('Estimating the jump', 'Fit separate lines (local linear regression) to points within a bandwidth h on each side, and take the difference at c. Narrow h means less bias, but fewer points and more noise. A density test checks that people aren’t piling up just above the cut-off.'),
  ],
  'instrumental-variables': [
    S('The Wald estimator', 'For a binary instrument Z:', '$ effect = (E[Y | Z=1] − E[Y | Z=0]) ÷ (E[T | Z=1] − E[T | Z=0])', 'Reduced form ÷ first stage.'),
    S('Why it works', 'Z changes Y only through T. If Z raises treatment by 0.2 and Y by 6, and each unit moved into treatment gains τ, then 6 = 0.2 × τ, so τ = 30. That’s the effect for "compliers": the people Z actually moved.'),
    S('Two-stage least squares', 'Stage 1: regress T on Z to get predicted T̂. Stage 2: regress Y on T̂. T̂ only contains the variation in T driven by Z, which is free of confounding.'),
  ],
  'interrupted-time-series': [
    S('Segmented regression', '$ yₜ = β₀ + β₁t + β₂·postₜ + β₃·(t − T₀)·postₜ + εₜ', 'β₂ is the immediate jump at the change; β₃ is the change in slope afterwards.'),
    S('Assumption', 'Without the intervention, the pre-period trend would have continued. Autocorrelated errors are common, so use standard errors that allow for them.'),
  ],
  'double-ml': [
    S('Partialling out', 'Model y = θT + g(X) + noise and T = m(X) + noise. Predict y and T from X with flexible ML, take the residuals ỹ = y − ŷ(X) and T̃ = T − T̂(X), then regress ỹ on T̃:', '$ θ̂ = Σ T̃ᵢỹᵢ ÷ Σ T̃ᵢ²'),
    S('Why cross-fitting', 'If the same data both fits ŷ(X) and estimates θ, overfitting leaks into θ. Splitting the data (predict each fold with models trained on the others) removes that bias. The residual-on-residual step makes θ̂ insensitive to small errors in the ML models, so its confidence interval is valid.'),
  ],
  'heterogeneous-effects': [
    S('T-learner and X-learner', 'T-learner: fit μ₁(x) on treated, μ₀(x) on controls, CATE = μ₁(x) − μ₀(x).', 'X-learner: impute each treated unit’s effect as yᵢ − μ₀(xᵢ) and each control’s as μ₁(xᵢ) − yᵢ, fit models to those, then blend them weighted by the propensity. It does better when one group is much smaller.'),
    S('Validating without true effects', 'Rank people by predicted CATE on a held-out experiment, then compare actual treated-vs-control differences in the top and bottom groups. A good model shows the biggest real lift where it predicted it (an uplift or Qini curve).'),
  ],
  uplift: [
    S('Uplift is a difference of probabilities', '$ uplift(x) = P(y = 1 | T = 1, x) − P(y = 1 | T = 0, x)', 'Persuadables have positive uplift, sleeping dogs negative, and sure things and lost causes about zero.'),
    S('Targeting value', 'Contacting n people with uplift u at contact cost c and value V per conversion gains n(uV − c). Target only where u > c ÷ V. Ranking by risk instead of uplift wastes budget on sure things and lost causes.'),
  ],
  'sensitivity-analysis': [
    S('The E-value', 'For an observed risk ratio RR > 1:', '$ E = RR + √(RR × (RR − 1))', 'An unmeasured confounder would need a risk ratio of at least E with both treatment and outcome to fully explain the effect away. RR = 2 gives E ≈ 3.41.'),
    S('Benchmarking', 'Compare E with the strength of measured confounders. If even the strongest measured confounder has a risk ratio of 1.5, a hidden one of 3.4 would be surprising, so the finding is fairly robust.'),
  ],
};
