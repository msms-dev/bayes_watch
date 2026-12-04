import type { ProveSection } from '../../engine/types.ts';

// "Prove it": linear algebra (4A), calculus (4B), ML foundations (5), models (6), evaluation (7).

const S = (heading: string, ...body: string[]): ProveSection => ({ heading, body });

export const prove3: Record<string, ProveSection[]> = {
  vectors: [
    S('Length from Pythagoras', '$ ‖v‖ = √(v₁² + v₂² + … + vₙ²)', '(3, 4) has length √(9 + 16) = 5. Dividing by the length gives a unit vector: (0.6, 0.8).'),
    S('Adding and scaling', 'Add component by component; scaling multiplies each component. (1, 2) + (3, 1) = (4, 3), and 2 × (1, 2) = (2, 4). Geometrically, addition places arrows head to tail.'),
  ],
  'dot-product': [
    S('Two definitions that agree', '$ a · b = Σ aᵢbᵢ = ‖a‖ ‖b‖ cos θ', 'Why they match: expand ‖a − b‖² = ‖a‖² + ‖b‖² − 2a·b, and compare with the law of cosines, ‖a − b‖² = ‖a‖² + ‖b‖² − 2‖a‖‖b‖cos θ.'),
    S('Reading the sign', 'cos θ is positive for angles under 90°, zero at 90°, negative beyond. So a dot product of zero means perpendicular: the two directions share nothing. Cosine similarity is a·b ÷ (‖a‖‖b‖), the cosine on its own.'),
  ],
  'matrices-data': [
    S('Predictions for every row at once', 'With data matrix X (n × p) and weights w (p × 1), row i of Xw is xᵢ · w:', '$ ŷ = Xw', 'One multiplication replaces a loop over all n examples.'),
    S('Useful summaries', 'XᵀX (p × p) holds the sums of products between every pair of features. If the columns are centred, XᵀX ÷ (n − 1) is the covariance matrix.'),
  ],
  'matrices-transform': [
    S('Columns show where the axes go', 'A matrix multiplies a vector by mixing its columns: A(x, y) = x·(first column) + y·(second column). So the first column is where (1, 0) lands and the second is where (0, 1) lands.', '$ A = [[2, 1], [0, 1]]: (1, 0) → (2, 0), (0, 1) → (1, 1)', 'That stretches horizontally and shears upward.'),
    S('Area scaling is the determinant', 'For a 2 × 2 matrix [[a, b], [c, d]], areas are multiplied by |ad − bc|. Here 2 × 1 − 1 × 0 = 2: every shape doubles in area. A determinant of 0 squashes the plane onto a line.'),
  ],
  'matrix-multiplication': [
    S('Row times column', '$ (AB)ᵢⱼ = Σₖ Aᵢₖ Bₖⱼ', 'Entry (i, j) is row i of A dotted with column j of B. A must have as many columns as B has rows.'),
    S('Composition of transformations', 'ABx means "apply B, then A". That’s why order matters: AB ≠ BA in general. Rotating then stretching differs from stretching then rotating.'),
  ],
  rank: [
    S('Rank and redundancy', 'Rank is the number of linearly independent columns. If one column equals a combination of others (c₃ = 2.54 × c₁), it adds no new direction, so the rank drops.'),
    S('Why regression breaks', 'Least squares solves (XᵀX)w = Xᵀy. If X has rank below p, XᵀX can’t be inverted: infinitely many weight vectors fit equally well. Near-duplicates make XᵀX nearly singular, so tiny changes in data swing the weights wildly. Ridge adds λI, which makes it invertible.'),
  ],
  projections: [
    S('Projecting onto a direction', 'The shadow of b on the line through unit vector u is:', '$ proj = (b · u) u', 'The leftover b − proj is perpendicular to u, which is why the shadow is the closest point on the line.'),
    S('Regression is a projection', 'Least squares finds the point Xw in the space spanned by the features that is closest to y. The residual y − Xw is perpendicular to every feature column:', '$ Xᵀ(y − Xw) = 0   ⇒   w = (XᵀX)⁻¹Xᵀy'),
  ],
  eigen: [
    S('The defining equation', '$ Av = λv', 'v keeps its direction; λ says how much it’s stretched. Rewrite as (A − λI)v = 0. A non-zero v exists only if det(A − λI) = 0.'),
    S('A 2 × 2 example', 'A = [[2, 1], [1, 2]]: det = (2 − λ)² − 1 = 0, so λ = 3 or λ = 1. Eigenvectors (1, 1) and (1, −1). The matrix stretches along the diagonal by 3 and leaves the other diagonal alone.', 'For a covariance matrix, the eigenvectors are the principal components and the eigenvalues are the variances along them.'),
  ],
  svd: [
    S('Any matrix factorises', '$ A = U Σ Vᵀ', 'V rotates the input, Σ stretches along the axes (the singular values σ₁ ≥ σ₂ ≥ …), and U rotates the result. Every linear map is rotate–stretch–rotate.'),
    S('Best low-rank approximation', 'Keep only the top k singular values: A_k = Σᵢ₌₁ᵏ σᵢ uᵢvᵢᵀ. The Eckart–Young theorem says no rank-k matrix is closer to A in squared error. The error left is exactly σ²ₖ₊₁ + σ²ₖ₊₂ + …'),
  ],
  derivatives: [
    S('The power rule', 'From the limit definition with f(x) = xⁿ, expanding (x + h)ⁿ gives xⁿ + nxⁿ⁻¹h + (terms with h²). Subtract xⁿ, divide by h, let h → 0:', '$ d/dx xⁿ = n xⁿ⁻¹'),
    S('Rules worth knowing', '$ (f + g)′ = f′ + g′        (cf)′ = c f′        (eˣ)′ = eˣ        (ln x)′ = 1/x', 'Example: the slope of 3x² + 2x is 6x + 2. At x = 1 that’s 8.'),
    S('Finding a minimum', 'At a smooth minimum the slope is zero. For f(x) = (x − 3)² + 1, f′(x) = 2(x − 3) = 0 gives x = 3.'),
  ],
  gradient: [
    S('A vector of slopes', 'For f(x, y), the gradient collects the slope in each direction:', '$ ∇f = (∂f/∂x, ∂f/∂y)', 'f = x² + 3y²: ∇f = (2x, 6y). At (1, 1) it’s (2, 6).'),
    S('Why it points uphill fastest', 'The slope in a unit direction u is ∇f · u = ‖∇f‖ cos θ. That’s largest when θ = 0, so the gradient direction is steepest ascent, and −∇f is steepest descent.'),
  ],
  'chain-rule': [
    S('Slopes multiply', 'If y depends on u and u depends on x:', '$ dy/dx = (dy/du)(du/dx)', 'y = (3x + 1)²: let u = 3x + 1. dy/du = 2u, du/dx = 3, so dy/dx = 6(3x + 1).'),
    S('Why it works', 'A small change Δx causes Δu ≈ (du/dx)Δx, which causes Δy ≈ (dy/du)Δu. Substitute the first into the second. Backpropagation applies this rule layer by layer.'),
  ],
  convexity: [
    S('Definition', 'A function is convex if the straight line between any two points on its graph lies on or above the graph:', '$ f(tx + (1 − t)y) ≤ t f(x) + (1 − t) f(y)', 'For smooth functions in one variable: f″(x) ≥ 0 everywhere.'),
    S('Why it matters', 'If a convex function had a local minimum that wasn’t global, the line from it to the true minimum would dip below the graph, contradicting convexity. So any minimum gradient descent finds is the global one. Squared error in linear regression and log-loss in logistic regression are both convex.'),
  ],
  integrals: [
    S('Reversing the derivative', 'If F′(x) = f(x), then:', '$ ∫ₐᵇ f(x) dx = F(b) − F(a)', '∫₀² 3x² dx = [x³]₀² = 8.'),
    S('Probability as area', 'For an exponential waiting time with rate 2: P(T < 1) = ∫₀¹ 2e^(−2t) dt = [−e^(−2t)]₀¹ = 1 − e^(−2) ≈ 0.86.'),
  ],
  'loss-functions': [
    S('Squared loss targets the mean', 'Minimising Σ(y − c)² gives c = mean (set the slope −2Σ(y − c) to zero). So models trained on squared error predict conditional means.'),
    S('Absolute loss targets the median', 'The slope of Σ|y − c| is (number below c) − (number above c), zero at the median. That’s why MAE-trained models are robust to outliers.'),
    S('Log-loss from likelihood', 'For a yes/no label with predicted probability p, the likelihood is pʸ(1 − p)^(1−y). The negative log is:', '$ −[y log p + (1 − y) log(1 − p)]', 'Minimising log-loss is maximum likelihood.'),
  ],
  overfitting: [
    S('Training error is optimistic', 'The model’s parameters were chosen to fit the training data, including its noise. For linear regression with p parameters and noise variance σ², the expected training error is about σ²(1 − p/n), while error on new data is about σ²(1 + p/n). The gap grows with p/n.'),
    S('The fix', 'Estimate error on data the model never saw: a validation set or cross-validation. Then choose the complexity where that error is lowest.'),
  ],
  'bias-variance': [
    S('The decomposition', 'For a prediction f̂(x) of y = f(x) + noise, the expected squared error splits into three parts:', '$ E[(y − f̂)²] = (bias)² + variance + σ²', 'Bias = E[f̂] − f: systematic error. Variance = E[(f̂ − E[f̂])²]: wobble across training sets. σ² is noise nobody can remove.'),
    S('Why there’s a trade-off', 'Simple models change little between training sets (low variance) but miss shape (high bias). Flexible models capture the shape but chase each sample’s noise. Total error is U-shaped in complexity.'),
  ],
  regularisation: [
    S('Ridge (L2)', '$ minimise Σ(yᵢ − xᵢ·w)² + λ‖w‖²   ⇒   w = (XᵀX + λI)⁻¹Xᵀy', 'Adding λI shrinks the weights towards zero and keeps the inverse stable even with correlated features.'),
    S('Lasso (L1) makes zeros', 'The penalty λΣ|wⱼ| has a kink at 0. Near zero it pulls a weight with constant force λ, whereas the data pulls back with force proportional to how useful the feature is. Weak features lose and land exactly on 0.'),
    S('The Bayesian view', 'Ridge is MAP estimation with a normal prior on the weights; lasso uses a Laplace prior. λ sets how strong the prior is.'),
  ],
  'train-test': [
    S('Why a held-out set is unbiased', 'The test set played no part in choosing the model. For it, each prediction error is a fresh draw, so the average test error is an unbiased estimate of error on new data, with standard error about sd(error) ÷ √(test size).'),
    S('How reuse creates bias', 'Each time you check the test set and change the model, you select for luck on that set. After many rounds, its score is optimistic, just like training error.'),
  ],
  'curse-dimensionality': [
    S('Neighbours get far away', 'To capture 10% of uniformly spread data in d dimensions, a sub-cube needs side length 0.1^(1/d). In 1D that’s 0.1; in 10D, 0.79; in 100D, 0.98. "Local" neighbourhoods end up spanning almost the whole range.'),
    S('Distances become similar', 'In high dimensions, distances to the nearest and farthest points grow almost equal: their ratio tends to 1. Methods based on nearest neighbours lose their meaning without feature selection or projection.'),
  ],
  'distribution-shift': [
    S('Covariate shift and importance weights', 'If inputs shift from p_train(x) to p_live(x) but the relationship y | x stays the same, reweight training examples by:', '$ w(x) = p_live(x) ÷ p_train(x)', 'Then training on weighted data targets the live error. Weights are estimated by training a classifier to tell live from training data.'),
    S('Concept drift is harder', 'If p(y | x) itself changes, old labels are partly wrong for today. Only newer labelled data fixes that.'),
  ],
  'linear-regression': [
    S('Minimising squared error', 'With one feature, ŷ = a + bx. Setting the slopes of Σ(yᵢ − a − bxᵢ)² to zero gives:', '$ b = Σ(xᵢ − x̄)(yᵢ − ȳ) ÷ Σ(xᵢ − x̄)²        a = ȳ − b x̄', 'So b = Cov(x, y) ÷ Var(x), and the line always passes through (x̄, ȳ).'),
    S('Many features', 'In matrix form the same conditions are the normal equations:', '$ XᵀX w = Xᵀy   ⇒   w = (XᵀX)⁻¹ Xᵀy', 'Each weight is the effect of its feature holding the others fixed.'),
    S('R²', '$ R² = 1 − SS_residual ÷ SS_total', 'The share of the variation in y the model explains.'),
  ],
  'regression-diagnostics': [
    S('Residuals should look like noise', 'The standard errors on coefficients assume residuals have mean zero, constant variance and no pattern. A curve in residual vs fitted means a missing non-linear term; a funnel means variance grows with the level.'),
    S('Leverage and influence', 'A point far from the other x values has high leverage. If it also has a large residual, it can tilt the whole line. Cook’s distance combines both; above about 4 ÷ n is worth checking.'),
  ],
  'logistic-regression': [
    S('From log-odds to probability', 'Model the log-odds as linear and invert:', '$ log(p ÷ (1 − p)) = w·x   ⇒   p = 1 ÷ (1 + e^(−w·x))'),
    S('Fitting by maximum likelihood', 'The log-likelihood is Σ[yᵢ log pᵢ + (1 − yᵢ) log(1 − pᵢ)]. Its gradient has a neat form:', '$ ∂ℓ/∂w = Σ (yᵢ − pᵢ) xᵢ', 'Each example pushes the weights in proportion to its error. There’s no closed form, but the loss is convex, so gradient methods find the global optimum.'),
    S('Reading coefficients', 'A one-unit increase in feature j multiplies the odds by e^(wⱼ). w = 0.7 gives e^0.7 ≈ 2: twice the odds.'),
  ],
  glms: [
    S('Three ingredients', 'A distribution for y (normal, binomial, Poisson…), a linear score η = w·x, and a link g with g(E[y]) = η. For counts, g = log, so E[y] = e^η: always positive.'),
    S('Exposure as an offset', 'If counts are measured over different times tᵢ, model the rate: log E[yᵢ] = log tᵢ + w·xᵢ. The log tᵢ term enters with a fixed coefficient of 1, called an offset.'),
  ],
  knn: [
    S('The prediction', 'Find the k training points closest to x. For classification, take the majority class; for regression, average their y values:', '$ ŷ = (1/k) Σ_{i ∈ neighbours} yᵢ'),
    S('k sets the bias–variance trade-off', 'k = 1 copies the nearest label: low bias, high variance (it fits noise). Large k averages many points: smooth, but blurs real boundaries. The variance of the average of k noisy labels is σ² ÷ k.'),
  ],
  'naive-bayes': [
    S('Bayes plus an independence shortcut', '$ P(class | x₁ … xₙ) ∝ P(class) × Π P(xᵢ | class)', 'Assuming features are independent given the class turns one impossible-to-estimate joint distribution into many easy single-feature counts.'),
    S('Logs and smoothing', 'Multiplying many small probabilities underflows, so add log probabilities instead. A word never seen with a class would give probability 0 and veto everything, so add 1 to every count (Laplace smoothing).'),
  ],
  'decision-trees': [
    S('Choosing a split', 'For each feature and threshold, measure impurity before and after. Gini impurity for class shares pₖ:', '$ G = 1 − Σ pₖ²', 'A 50/50 node has G = 0.5; a pure node has G = 0. Pick the split with the largest drop in size-weighted impurity.'),
    S('Worked split', 'Parent: 50 churn, 50 stay (G = 0.5). Split into 40/10 and 10/40: each child has G = 1 − 0.64 − 0.04 = 0.32. Weighted: 0.32. Gain 0.18.'),
  ],
  'random-forests': [
    S('Averaging correlated trees', 'For B trees each with variance σ² and pairwise correlation ρ, the variance of their average is:', '$ ρσ² + (1 − ρ)σ² ÷ B', 'More trees kill the second term. Only less correlated trees shrink the first.'),
    S('How forests decorrelate', 'Each tree trains on a bootstrap sample and considers only a random subset of features at each split (often √p). Trees then make different mistakes, so ρ falls. Out-of-bag points, the ~37% left out of each bootstrap, give a free validation estimate.'),
  ],
  'gradient-boosting': [
    S('Fitting the residuals', 'Start with a constant F₀. At each step, fit a small tree h to the current residuals rᵢ = yᵢ − F(xᵢ), and add a damped version:', '$ F_new(x) = F(x) + η h(x)'),
    S('Why it’s gradient descent', 'For squared loss, the negative gradient of ½(y − F)² with respect to F is exactly y − F, the residual. For other losses, fit the tree to the negative gradient instead. Boosting is gradient descent in the space of functions, with trees as steps. The learning rate η trades speed for less overfitting.'),
  ],
  svm: [
    S('Margin width', 'The boundary is w·x + b = 0, with the closest points on each side satisfying w·x + b = ±1. The distance between those two parallel lines is 2 ÷ ‖w‖, so maximising the margin means minimising ‖w‖.'),
    S('Soft margin and hinge loss', '$ minimise ½‖w‖² + C Σ max(0, 1 − yᵢ(w·xᵢ + b))', 'Points safely outside the margin cost nothing. Points inside or misclassified pay in proportion to how far. C trades a wide margin against training errors.'),
  ],
  'class-imbalance': [
    S('Reweighting equals resampling', 'Giving positives weight w in the loss has the same expected effect as duplicating each positive w times. "Balanced" weights N ÷ (k · n_class) make every class contribute equally to the total loss.'),
    S('Correcting probabilities afterwards', 'If you trained with positives oversampled so the training rate was π_train but the real rate is π, adjust the odds:', '$ odds_real = odds_model × (π ÷ (1 − π)) ÷ (π_train ÷ (1 − π_train))'),
  ],
  baselines: [
    S('Skill scores', '$ skill = 1 − error_model ÷ error_baseline', 'With 95% negatives, "always no" has 5% error. A model with 4% error has skill 1 − 4/5 = 0.2: it removes 20% of the baseline’s mistakes, not 96%.'),
    S('The right baseline for the metric', 'For MAE, predict the median; for RMSE, the mean; for forecasting, last period or the same period last season. A model must beat the best simple rule for its own metric.'),
  ],
  'regression-metrics': [
    S('Definitions', '$ MAE = (1/n) Σ|yᵢ − ŷᵢ|        RMSE = √((1/n) Σ(yᵢ − ŷᵢ)²)', 'Errors 1, 1, 1, 9: MAE = 3, RMSE = √(84/4) ≈ 4.6. Squaring makes the one big miss dominate.'),
    S('RMSE ≥ MAE always', 'The root-mean-square of numbers is never less than their mean absolute value (a consequence of Jensen’s inequality). They’re equal only when all errors have the same size, so a big gap between them signals a few large misses.'),
  ],
  'confusion-matrix': [
    S('Every metric from four counts', '$ accuracy = (TP + TN) ÷ total        precision = TP ÷ (TP + FP)', '$ recall = TP ÷ (TP + FN)        specificity = TN ÷ (TN + FP)', 'TP 80, FP 20, FN 40, TN 860: accuracy 94%, precision 80%, recall 67%.'),
    S('Precision depends on the base rate', 'By Bayes: precision = recall × π ÷ (recall × π + FPR × (1 − π)). The same model applied to a population with fewer positives gets lower precision, even though recall and FPR don’t change.'),
  ],
  'precision-recall': [
    S('F1 is a harmonic mean', '$ F1 = 2PR ÷ (P + R)', 'The harmonic mean is pulled towards the smaller value: P = 0.9, R = 0.1 gives F1 = 0.18, not 0.5. You can’t hide a terrible recall behind great precision.'),
    S('Choosing a trade-off with costs', 'If a missed positive costs c_FN and a false alarm costs c_FP, the expected cost at a threshold is c_FN·FN + c_FP·FP. Pick the threshold that minimises it, rather than defaulting to F1.'),
  ],
  thresholds: [
    S('The cost-optimal threshold', 'For a calibrated probability p, flagging costs (1 − p)c_FP in expectation and not flagging costs p·c_FN. Flag when p·c_FN > (1 − p)c_FP:', '$ flag when p > c_FP ÷ (c_FP + c_FN)', 'If a missed churner costs £50 and a wasted offer £5, flag at p > 5/55 ≈ 0.09, far below 0.5.'),
  ],
  'roc-auc': [
    S('ROC curve', 'At each threshold, plot true-positive rate (recall) against false-positive rate. Lowering the threshold moves up and right. A random scorer follows the diagonal.'),
    S('AUC is a ranking probability', 'The area under the ROC curve equals the chance that a random positive scores higher than a random negative (ties count half). That’s the Mann–Whitney statistic divided by n₊n₋. It ignores calibration entirely: only order matters.'),
  ],
  'pr-curve': [
    S('Average precision', '$ AP = Σₖ (Rₖ − Rₖ₋₁) Pₖ', 'The area under the precision–recall curve, computed as precision at each threshold weighted by the step in recall.'),
    S('The random baseline', 'A random scorer has precision equal to the positive rate π at every recall, so its AP is π. With 1% positives, AP = 0.2 is twenty times better than chance, even though it looks small.'),
  ],
  calibration: [
    S('What calibrated means', '$ P(y = 1 | p̂ = p) = p   for every p', 'Among cases scored 0.3, about 30% should be positive.'),
    S('Measuring it', 'Bin predictions, then compare average prediction with observed rate per bin. Expected calibration error = Σ (bin size ÷ n) × |observed − predicted|. The Brier score, mean of (p̂ − y)², rewards both calibration and sharpness.'),
    S('Fixing it', 'Platt scaling fits a logistic regression on the model’s scores: p = σ(a·score + b). Isotonic regression fits any increasing step function. Both are fitted on held-out data.'),
  ],
  'cross-validation': [
    S('k-fold', 'Split data into k parts. Train on k − 1, test on the held-out part, rotate, then average the k scores. Every point is tested exactly once, and each model trains on (k − 1)/k of the data.'),
    S('Uncertainty in the estimate', 'The spread of the k fold scores gives a rough sense of variability. A rule of thumb: prefer the simplest model whose score is within one standard error of the best.'),
  ],
  'data-leakage': [
    S('Why leaked features look magical', 'If a feature is computed using the label or the future, it carries information that won’t exist at prediction time. The model learns to rely on it, so validation scores soar and live performance collapses.'),
    S('Leakage through preprocessing', 'Scaling, imputation or feature selection fitted on all data lets test-set statistics influence training. Put every fitted step inside the cross-validation loop so it only sees each fold’s training part.'),
  ],
  'hyperparameter-tuning': [
    S('Random search coverage', 'Each random trial lands in the best 5% of settings with chance 0.05, so with n trials:', '$ P(at least one in the top 5%) = 1 − 0.95ⁿ', '60 trials give 95%. Grids waste trials repeating values of unimportant parameters.'),
    S('Nested evaluation', 'Tuning picks the luckiest setting on the validation data, so its score is optimistic. Report performance on a separate test set, or use nested cross-validation (tuning inside each outer fold).'),
  ],
  interpretability: [
    S('Shapley values', 'Treat features as players sharing the prediction. A feature’s Shapley value is its average marginal contribution over every order of adding features:', '$ φⱼ = Σ_S (|S|!(p − |S| − 1)! ÷ p!) [f(S ∪ {j}) − f(S)]', 'They’re the only attribution that is efficient (adds up to the prediction minus the base value), symmetric and consistent.'),
    S('Linear model check', 'For ŷ = b + Σwⱼxⱼ with independent features, φⱼ = wⱼ(xⱼ − x̄ⱼ). SHAP reduces to "weight times how unusual this feature value is".'),
  ],
};
