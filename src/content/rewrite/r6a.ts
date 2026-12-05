import type { Rewrite } from './types.ts';

/** Layer 6, part 1: classic models, rewritten in the app's voice (docs/voice.md). */
export const r6a: Record<string, Rewrite> = {
  'linear-regression': {
    hook: 'A best-fit line through house price against floor area',
    oneLiner: 'The straight line that fits the data best.',
    plain: [
      "Plot house prices against floor area and draw the straight line that runs closest to all the dots. That is linear regression. It predicts a number by starting from a base value, the intercept, and adding a set amount for each feature. \"Closest\" means the line that makes the squared gaps between the dots and the line, called residuals, as small as possible overall.",
      "Each coefficient reads simply: \"holding the other features fixed, one more unit of this feature changes the prediction by this much\". That clarity is why it is still the first model most people try.",
    ],
    useWhen: ['You want a quick, explainable starting model for predicting any number.', 'You need effects you can explain to stakeholders.'],
    watchOut: [
      '**Outliers pull the line hard,** because the gaps are squared.',
      '**Closely related features make the coefficients unstable** and hard to interpret.',
      '**It only draws straight lines.** For curves, add transformed features or use a more flexible model.',
    ],
    notWhen: ['The relationship is strongly curved, with effects that depend on each other. Trees or boosting usually do better.'],
    inWork: 'Pricing models, marketing-mix models and countless first baselines.',
    formulaExplain: {
      b0: 'The intercept, β₀: the prediction when every feature is zero.',
      b1: 'A coefficient, β₁: how much the prediction changes for one more unit of x₁, holding the other features fixed.',
      x: 'The features: the inputs.',
      plus: "Each feature's contribution is simply added on.",
      y: 'The prediction, ŷ. The coefficients are chosen to make the squared gaps from the real values as small as possible.',
    },
    tryIt: {
      setup: [{ label: 'MODEL', value: 'price (£k) = 50 + 3 × size (in 10 m² units)', role: 'gradient' }],
      worked: {
        title: 'Worked example',
        steps: ['A 100 m² house has size 10, in units of 10 m².', 'Predicted price: 50 + 3 × 10 = £80k.', 'It actually sold for £75k. The residual is actual minus predicted: 75 − 80 = −5.', 'A negative residual means it sold below the line.'],
        result: 'predicted £80k, residual −£5k',
      },
      yourTurn: {
        prompt: 'A house of size 8 sold for £82k.',
        fields: [
          { label: 'predicted price (£k) =', answer: 74, role: 'param' },
          { label: 'residual = actual − predicted =', answer: 8 },
        ],
        hints: ['50 + 3 × 8.', '82 − 74.'],
        solution: 'Predicted £74k. Residual: 82 − 74 = +£8k, so it sold above the line.',
        success: 'Least squares chooses the intercept and slope that make all the squared residuals together as small as possible.',
      },
    },
    prove: [
      {
        heading: 'Where the best slope comes from',
        body: [
          'With one feature, the best slope is how much x and y move together, divided by how much x varies on its own. In symbols, it is the covariance of x and y divided by the variance of x.',
          'The best line also always passes through the point (average x, average y). Those two facts pin down the whole line.',
        ],
      },
      {
        heading: 'How much it explains',
        body: [
          'R² compares the model with just predicting the average for everyone. It is 1 minus (squared gaps from the line ÷ squared gaps from the average).',
          'An R² of 0.6 means the line explains 60% of the variation in y.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'READ IT',
        q: 'In a model predicting the chance of cancelling, the coefficient on "support tickets" is 0.04. What does it mean?',
        options: ['4% of users raise support tickets', 'Each extra ticket goes with a 4-point higher chance of cancelling, holding the other features fixed', 'Support tickets cause cancellations', 'The feature should be removed from the model'],
        answer: 1,
        why: "It is a link after allowing for the other features in the model. It doesn't prove that tickets cause cancellations.",
      },
    ],
    explain: {
      prompt: 'In one sentence: what makes the least-squares line "best"?',
      model: 'It makes the total of the squared vertical gaps between the points and the line as small as possible.',
      check: 'The squared gaps are as small as possible.',
    },
    detail: {
      mechanics: 'The prediction starts at the intercept, β₀, and adds each feature times its coefficient. That\'s the formula below. Least squares chooses the coefficients that make the squared gaps from the real values as small as possible.',
      purpose: 'It predicts a number and shows how much each feature moves it, holding the others fixed.',
      steps: ['Choose what to predict and which features to use.', 'Fit the line by least squares.', 'Read each coefficient as "one more unit of this feature adds this much".', 'Check the residuals before trusting it.'],
      choices: ['You can add regularisation, take logs of a lopsided target, or add combined features for effects that depend on each other.'],
      tradeoffs: ['It is clear and fast, but misses curves and interactions unless you add them yourself.'],
      evaluate: ['Check the average error on held-out data, R² for how much it explains, and a plot of the residuals.'],
      assumptions: ["The relationship should be roughly straight, the errors shouldn't depend on each other, and no two features should be near-duplicates."],
      practice: ['`statsmodels` gives coefficients with ranges. Remember that coefficients show links, not causes, unless the design supports that.'],
    },
  },

  'regression-diagnostics': {
    hook: 'Errors that fan out as houses get pricier',
    oneLiner: 'Check the leftover errors before you trust the coefficients.',
    plain: [
      "Plot the residuals, actual minus predicted, against the predictions. Good news looks like a shapeless band around zero. Warning signs are a curve, which means the model is missing a bend, a funnel, where errors grow as the predictions get bigger, or clumps, which suggest a missing group.",
      "These checks tell you whether the ranges and p-values on a regression's coefficients can be trusted.",
    ],
    useWhen: ['You are going to interpret or present the coefficients of a linear model.'],
    watchOut: ['**A funnel shape makes the usual standard errors wrong.** Use corrected standard errors that allow for it, or take logs of the target.'],
    notWhen: ['You only care about prediction accuracy on new data, not the coefficients.'],
    inWork: "Checking the residual plot before presenting a pricing model's coefficients.",
    formulaExplain: {
      y: 'What really happened.',
      yh: 'What the model predicted.',
      minus: 'Subtracting gives the miss.',
      e: 'The residual. Plot these against the predictions and you want a shapeless band.',
      z: 'Dividing by the typical size of an error, σ, puts every residual on the same scale.',
      s: 'The standardised residual. Anything beyond about 3 in either direction is worth a closer look.',
    },
    tryIt: {
      setup: [
        { label: 'ACTUAL', value: '100', role: 'hyper' },
        { label: 'PREDICTED', value: '96', role: 'gradient' },
        { label: 'σ', value: '4' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['The actual value was 100 and the model predicted 96.', 'Residual: 100 − 96 = 4.', 'The typical error size is 4, so the standardised residual is 4 ÷ 4 = 1.', 'That is an ordinary miss.'],
        result: 'residual 4, standardised 1',
      },
      yourTurn: {
        prompt: 'A house sold for £250k and the model predicted £230k. Residuals typically have a size of σ = 8.',
        fields: [
          { label: 'residual =', answer: 20, role: 'param' },
          { label: 'standardised =', answer: 2.5, role: 'param' },
        ],
        hints: ['250 − 230.', '20 ÷ 8.'],
        solution: 'Residual: 20. Standardised: 20 ÷ 8 = 2.5 typical errors.',
        success: 'Unusual but not extreme. Check whether misses like this cluster in one type of house.',
      },
    },
    prove: [
      {
        heading: 'What the patterns mean',
        body: [
          "The ranges and p-values on coefficients assume the residuals are random noise: centred on zero, the same size everywhere, and with no pattern.",
          'A curve means the model is missing a bend, such as a squared term. A funnel means errors grow with the size of the prediction, so the usual ranges are too narrow for big values.',
        ],
      },
      {
        heading: 'Points that pull the line',
        body: ['A point far from the others along the x-axis has a lot of pull. If it also sits far from the line, it can tilt the whole fit. A measure called Cook\'s distance flags these points. Values above about 4 ÷ n are worth checking.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'The residuals fan out wider as the predicted house price rises. What is this called?',
        options: ['Overfitting', 'Heteroscedasticity: the size of the errors depends on the level', 'A perfect fit', 'Data leakage'],
        answer: 1,
        why: 'When the errors get bigger as the predictions get bigger, the error size depends on the level. The long name for that is heteroscedasticity.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what should a good residual plot look like?',
      model: 'A shapeless horizontal band around zero, with no curves, funnels or clumps.',
      check: 'A shapeless band.',
    },
    detail: {
      mechanics: 'A residual is the actual value minus the prediction. Dividing it by the typical error size, σ, gives a standardised residual. That\'s the formula below. Patterns in the residuals show what the model is missing.',
      purpose: "It checks whether a regression's numbers can be trusted.",
      steps: ['Plot residuals against predictions, looking for curves or funnels.', 'Check whether the residuals look roughly bell-shaped.', 'Look for single points that pull the line a lot.', 'Check whether features are near-duplicates of each other.'],
      choices: ['Fix curves by adding transformed features. Fix funnels by taking logs of the target, or by using standard errors that allow for uneven error sizes.'],
      tradeoffs: ['Removing outliers makes the numbers look better, but can hide real behaviour.'],
      evaluate: ['Most standardised residuals should be between −2 and 2.'],
      practice: ["When the error size varies, report corrected standard errors. In `statsmodels`, use `cov_type='HC3'`."],
    },
  },

  'logistic-regression': {
    hook: 'An S-shaped curve for the chance of a yes',
    oneLiner: 'A straight-line score, squashed into a probability.',
    plain: [
      "Logistic regression adds up weighted features, just like linear regression, to get a score. Then it squashes that score through an S-shaped curve, called the sigmoid, so the result always lands between 0 and 1. That makes it a probability.",
      "The score is on a scale called log-odds. Each coefficient adds to the log-odds, which multiplies the odds. It is the standard starting model for yes/no outcomes like cancelling, converting or defaulting.",
    ],
    useWhen: ['You are predicting a yes/no outcome and need probabilities you can explain.', 'You want a strong baseline before trying boosted trees.'],
    watchOut: [
      '**It only draws straight boundaries.** Curves and interactions have to be added as features.',
      '**If a feature predicts the outcome perfectly, the coefficients blow up.** Regularisation fixes this.',
    ],
    notWhen: ['The patterns are complex and you care more about accuracy than explanation.'],
    inWork: "Cancellation, conversion and credit scoring. Its probabilities are often well calibrated without extra work.",
    formulaExplain: {
      z: 'The score, z = β₀ + β₁x, on the log-odds scale. Positive pushes towards yes and negative towards no.',
      sig: 'The sigmoid squashes any score into a probability. A score of 0 gives exactly 0.5.',
      p: 'The predicted chance of a yes.',
    },
    tryIt: {
      setup: [{ label: 'MODEL', value: 'z = −2 + 0.5 × hours watched', role: 'gradient' }],
      note: 'Odds turn into chances and back again: odds = p ÷ (1 − p), and p = odds ÷ (1 + odds).',
      worked: {
        title: 'Worked example',
        steps: ['6 hours watched: z = −2 + 0.5 × 6 = 1.', 'Squash it: p = 1 ÷ (1 + e⁻¹) ≈ 0.73.', 'Turning a probability into odds: p = 0.75 gives odds of 0.75 ÷ 0.25 = 3, or 3 to 1.'],
        result: '73% chance of renewing, and p = 0.75 is odds of 3',
      },
      yourTurn: {
        prompt: 'Two more.',
        fields: [
          { label: '4 hours: p =', answer: 0.5, tolerance: 0.005, role: 'param' },
          { label: 'p = 0.8 means odds of', answer: 4 },
        ],
        hints: ['z = −2 + 0.5 × 4 = 0. A score of 0 squashes to 0.5.', 'Odds = 0.8 ÷ 0.2.'],
        solution: '4 hours gives z = 0, so p = 0.5. A probability of 0.8 is odds of 4 to 1.',
        success: 'A score of 0 is the tipping point. Each extra 1 on the score multiplies the odds by about 2.72.',
      },
    },
    prove: [
      {
        heading: 'From score to probability',
        body: [
          'Log-odds can be any number, from very negative to very positive, which makes them easy to model with a straight line.',
          'The sigmoid turns them back into a probability. A score of 0 means even odds, 0.5. A score of 2 gives about 0.88, and −2 gives about 0.12.',
        ],
      },
      {
        heading: 'How the weights are learned',
        body: ["Training nudges each weight in proportion to how wrong the predictions were. The loss is bowl-shaped, so training always finds the same best answer, even though there's no simple formula for it."],
      },
      {
        heading: 'Reading a coefficient',
        body: ['One more unit of a feature multiplies the odds by e to the power of its coefficient. A coefficient of 0.7 gives e^0.7 ≈ 2, so the odds roughly double.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'READ IT',
        q: 'A logistic regression coefficient is 0.7. Roughly what does one more unit of that feature do?',
        options: ['Adds 0.7 to the probability', 'Roughly doubles the odds', 'Adds 70% to the probability', 'Multiplies the probability by 0.7'],
        answer: 1,
        why: 'Coefficients work on the log-odds scale. e^0.7 ≈ 2, so the odds roughly double.',
      },
    ],
    explain: {
      prompt: 'In one sentence: why does logistic regression use the sigmoid?',
      model: 'It turns a score that could be any number into a probability between 0 and 1.',
      check: 'Score turned into a probability.',
    },
    detail: {
      mechanics: 'Build a straight-line score on the log-odds scale, z = β₀ + β₁x. Then squash it with the sigmoid into a probability between 0 and 1. That\'s the formula below.',
      purpose: 'It predicts the chance of a yes/no outcome, with effects you can explain.',
      steps: ['Fit the coefficients.', 'Turn a coefficient into an odds multiplier with e to the power of it.', 'Choose a threshold for turning probabilities into decisions.'],
      choices: ['Add regularisation by default. L1 regularisation can also drop features. Class weights help when the outcome is rare.'],
      tradeoffs: ['It is clear and well calibrated, but only draws straight boundaries unless you add features.'],
      evaluate: ['Check log-loss, AUC and a calibration plot on held-out data.'],
      practice: ['An odds multiplier of 1.5 means 50% higher odds for each extra unit of that feature.'],
    },
  },

  glms: {
    hook: 'Modelling insurance claims per year',
    oneLiner: 'Straight-line models adapted for counts, rates and yes/no outcomes.',
    plain: [
      "Generalised linear models, or GLMs, keep the idea of adding up weighted features. But they connect that total to the outcome through a \"link\" that suits the data. For counts, like support tickets per month, the link makes sure predictions are never negative.",
      "Logistic regression for yes/no outcomes and Poisson regression for counts are the two famous examples. In both, coefficients act as multipliers. In a count model, a coefficient of 0.1 means about 10% more events per unit.",
    ],
    useWhen: ['You are modelling counts, rates over time, or yes/no outcomes.'],
    watchOut: [
      '**If counts vary far more than their average, switch to a negative binomial model.**',
      '**Allow for exposure.** An account observed for 12 months will have more tickets than one observed for 1 month, so include the time.',
    ],
    notWhen: ['The relationships are complex and curved.'],
    inWork: 'Modelling support tickets per account per month.',
    formulaExplain: {
      b0: 'The intercept: the log of the starting rate.',
      b1: 'A feature effect, on the log scale. Each extra unit of x multiplies the rate by e to the power of b₁.',
      exp: 'The log link. Raising e to the power of the total keeps predicted counts positive.',
      r: 'The expected count. This is a Poisson GLM.',
    },
    tryIt: {
      setup: [{ label: 'b₁', value: '0.1', role: 'gradient' }],
      note: 'Useful values: e^0.1 ≈ 1.105, e^0.2 ≈ 1.221, e^−0.3 ≈ 0.741, e^−0.5 ≈ 0.607.',
      worked: {
        title: 'Worked example',
        steps: ['A coefficient of 0.1 gives a multiplier of e^0.1 ≈ 1.105.', 'So each extra unit of x means about 10.5% more events.', 'A negative coefficient works the same way. −0.3 gives e^−0.3 ≈ 0.74, which is about 26% fewer events.'],
        result: '× 1.105 for 0.1, and × 0.74 for −0.3',
      },
      yourTurn: {
        prompt: 'Two count models have coefficients b₁ = 0.2 and b₁ = −0.5.',
        fields: [
          { label: 'multiplier for b₁ = 0.2 =', answer: 1.221, tolerance: 0.01, role: 'param' },
          { label: 'multiplier for b₁ = −0.5 =', answer: 0.607, tolerance: 0.01, role: 'param' },
        ],
        hints: ['e^0.2. It is in the note above.', 'e^−0.5. Also in the note.'],
        solution: 'e^0.2 ≈ 1.22, which is 22% more. e^−0.5 ≈ 0.61, which is 39% fewer.',
        success: 'In models with a log link, coefficients are read as percentage changes.',
      },
    },
    prove: [
      {
        heading: 'Three ingredients',
        body: [
          'Every GLM has a shape for the outcome, such as a bell curve, yes/no, or counts. It has a straight-line score built from the features. And it has a link that connects the score to the average outcome.',
          'For counts, the link is a log, so the average count is e to the power of the score. That is always positive, however negative the score gets.',
        ],
      },
      {
        heading: 'Allowing for exposure',
        body: ['If some accounts are watched for longer, add the log of the time watched into the score with its weight fixed at 1. That is called an offset, and it turns the model into one for the rate per month instead of the raw count.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'Which model suits "number of support tickets per month"?',
        options: ['Linear regression', 'Poisson or negative binomial regression', 'Logistic regression', 'k-means clustering'],
        answer: 1,
        why: 'Counts are naturally modelled with Poisson-family GLMs, which keep predictions positive.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what does a link function do?',
      model: "It connects the straight-line score to the outcome's natural scale, such as a log for counts or log-odds for probabilities.",
      check: 'It connects the score to the scale of the outcome.',
    },
    detail: {
      mechanics: 'A GLM keeps a straight-line score but passes it through a link that suits the outcome. For counts, the expected count is e to the power of the intercept plus each feature effect. That\'s the formula below.',
      purpose: 'It extends straight-line models to counts, rates and yes/no outcomes.',
      steps: ['Match the outcome to a shape: counts are Poisson, yes/no is binomial, and positive lopsided amounts are gamma.', 'Fit the model.', 'Read coefficients through the link, for example as percentage changes for a log link.'],
      choices: ['Use a negative binomial when counts vary more than a Poisson expects. Add an offset when exposure time differs.'],
      tradeoffs: ['GLMs are easier to explain than black-box models, but less flexible.'],
      evaluate: ['Check whether the counts vary much more than the model expects.'],
      practice: ['In Python, `statsmodels` fits GLMs with `sm.GLM`.'],
    },
  },

  knn: {
    hook: 'Valuing a house by its neighbours',
    oneLiner: 'Predict from the most similar examples you have seen.',
    plain: [
      "To value a house, an estate agent looks at the most similar houses nearby and what they sold for. k-nearest neighbours does exactly this. It has no training step. To predict for a new case, it finds the k most similar past cases and averages their outcomes, or takes a vote.",
      'It is simple and often surprisingly good. But everything depends on what "similar" means: which features you use, how you scale them, and how you measure distance.',
    ],
    useWhen: ['Your data is small or medium-sized and distances between rows are meaningful.', 'You want a lookalike approach, such as judging a new title by similar past titles.'],
    watchOut: [
      "**Rescale features first,** or one feature will decide all the distances.",
      '**With many features, distances lose their meaning.**',
      '**Predictions are slow on big data** unless you use a fast search index.',
    ],
    notWhen: ['You have hundreds of raw features or a huge dataset.'],
    inWork: 'Forecasting new titles from lookalikes, and recommendations based on embeddings.',
    tryIt: {
      setup: [{ label: "NEIGHBOURS' PRICES (£k)", value: '300, 320, 340, 500, 310', role: 'param' }],
      worked: {
        title: 'Worked example',
        steps: ['With k = 3, take the three nearest houses: 300, 320 and 340.', 'Average: (300 + 320 + 340) ÷ 3 = 320.', 'You can use the median instead of the average. For 300, 320 and 340, the middle value is also 320.', 'With an odd number of neighbours, sort them and take the middle one.'],
        result: 'predict £320k either way',
      },
      yourTurn: {
        prompt: 'Now use all five neighbours.',
        fields: [
          { label: 'k = 5 average (£k) =', answer: 354 },
          { label: 'k = 5 median (£k) =', answer: 320 },
        ],
        hints: ['Add all five and divide by 5.', 'Sort them: 300, 310, 320, 340, 500. Take the middle one.'],
        solution: 'Average: 1,770 ÷ 5 = 354, pulled up by the 500. Median: 320.',
        success: 'How many neighbours you use, and how you combine them, are the main settings to tune.',
      },
    },
    prove: [
      {
        heading: 'Choosing k',
        body: [
          'With k = 1, you just copy the single nearest neighbour. That follows every quirk in the data, including noise.',
          'With a large k, you average many neighbours. That smooths out noise, but also blurs real differences. Averaging k noisy outcomes divides their variance by k, which is why bigger k is steadier.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'SPOT THE BUG',
        q: 'You use nearest neighbours on income in pounds and age in years, without rescaling. What happens?',
        options: ['It works fine', 'Income dominates the distance, so age is effectively ignored', 'Age dominates the distance', 'It refuses to run'],
        answer: 1,
        why: 'Income differences are in thousands, while age differences are in tens. Rescale both first so they count equally.',
      },
    ],
    explain: {
      prompt: 'In one sentence: why must features be rescaled for nearest neighbours?',
      model: 'Distances add up the differences in each feature, so a feature measured in big units would swamp the others.',
      check: 'Big units dominate.',
    },
    detail: {
      mechanics: 'To predict for a new case, find the k most similar past examples by distance. Then take a vote of their outcomes, or average them.',
      purpose: 'It predicts by analogy with similar examples, with no training step.',
      steps: ['Rescale the features.', 'Choose a distance measure and a value for k.', 'Find the k nearest neighbours.', 'Vote, or average their outcomes.'],
      choices: ['A small k is flexible but jumpy, and a large k is smooth but blurry. You can also give closer neighbours more say.'],
      tradeoffs: ['It is simple, but slow to predict on big data and poor with many features.'],
      evaluate: ['Choose k using cross-validation.'],
      practice: ['At scale, fast search libraries such as FAISS find nearest neighbours among millions of items.'],
    },
  },

  'naive-bayes': {
    hook: 'A spam filter tallying suspicious words',
    oneLiner: "Bayes' theorem plus one bold shortcut.",
    plain: [
      "Naive Bayes classifies an email by asking: given the words in it, is it more likely to be spam or not? It multiplies together the evidence from each word, treating each word as if it were unrelated to the others once you know whether the email is spam.",
      'That shortcut is usually false. "Free" and "prize" tend to appear together in spam. Yet the model still usually ranks the right answer highest. It is fast, needs little data and is a strong first model for text.',
    ],
    useWhen: ['You want a quick first model for text, such as spam, topics or sentiment.', 'You have very little training data.'],
    watchOut: [
      '**Its probabilities are overconfident,** because related words get counted as separate evidence.',
      "**A word never seen with a class would make that class impossible.** Adding a small count to everything, called smoothing, fixes this.",
    ],
    notWhen: ['You need trustworthy probabilities without recalibrating them first.'],
    inWork: 'A first text classifier, before reaching for embeddings or large language models.',
    formulaExplain: {
      prior: 'How common the class is overall.',
      like: 'How likely each word is in that class, multiplied together as if the words were unrelated. That is the "naive" part.',
      prop: 'Work out a score for each class, then divide by their total so they add up to 1.',
      p: "The chance of each class given the words. This is Bayes' theorem applied to text.",
    },
    tryIt: {
      setup: [
        { label: 'P(spam)', value: '0.5', role: 'hyper' },
        { label: 'P("win" | spam)', value: '0.4', role: 'gradient' },
        { label: 'P("win" | ham)', value: '0.1', role: 'gradient' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['Half of emails are spam. "Win" appears in 40% of spam and 10% of normal emails, which are called ham.', 'Spam score: 0.5 × 0.4 = 0.2.', 'Ham score: 0.5 × 0.1 = 0.05.', 'Divide by the total: P(spam) = 0.2 ÷ (0.2 + 0.05) = 0.8.'],
        result: 'P(spam) = 0.8',
      },
      yourTurn: {
        prompt: '20% of emails are spam. "Free" appears in 50% of spam and 5% of ham. An email contains "free".',
        fields: [
          { label: 'spam score =', answer: 0.1, role: 'hyper' },
          { label: 'ham score =', answer: 0.04, tolerance: 0.002, role: 'gradient' },
          { label: 'P(spam | "free") =', answer: 0.714, tolerance: 0.01, role: 'param' },
        ],
        hints: ['0.2 × 0.5.', '80% are ham: 0.8 × 0.05.', 'Spam score divided by the total: 0.1 ÷ (0.1 + 0.04).'],
        solution: 'Spam score 0.1, ham score 0.04, so P(spam) = 0.1 ÷ 0.14 ≈ 0.71.',
        success: 'A strong word can overcome a low starting chance, but not completely.',
      },
    },
    prove: [
      {
        heading: 'Why the shortcut helps',
        body: [
          'To use every combination of words properly, you would need to know how often each exact combination appears in spam. With thousands of words, you would never have enough data.',
          'Treating words as unrelated within a class means you only need to count each word on its own. That is easy, even with a small dataset.',
        ],
      },
      {
        heading: 'Two practical fixes',
        body: ['Multiplying hundreds of tiny probabilities gives numbers too small for a computer, so in practice you add their logs instead. And you add 1 to every word count, so a word never seen in spam doesn\'t make spam impossible.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'WHY "NAIVE"',
        q: 'What is "naive" about Naive Bayes?',
        options: ['It ignores how common each class is', 'It treats features as unrelated to each other within each class', 'It only works on text', 'It uses no probability at all'],
        answer: 1,
        why: 'That shortcut lets it multiply each word\'s evidence separately, which makes it fast but overconfident.',
      },
    ],
    explain: {
      prompt: 'In one sentence: why does Naive Bayes often work despite its false assumption?',
      model: 'Even when its probabilities are off, the class with the highest score is often still the right one.',
      check: 'The ranking survives.',
    },
    detail: {
      mechanics: "Start with how common each class is. Multiply by how likely each word is in that class, treating the words as unrelated. Then rescale so the classes add up to 1. That\'s the formula below.",
      purpose: 'It is a fast, strong first model for text and other data with many features.',
      steps: ['Count how often each word appears in each class.', 'Add a small count to everything so no word gives a zero.', 'For a new email, multiply the word chances, or add their logs.', 'Pick the class with the highest score.'],
      choices: ['There are versions for word counts, for whether each word appears at all, and for ordinary numeric features.'],
      tradeoffs: ['It is very fast and needs little data, but its probabilities are too confident.'],
      practice: ['In scikit-learn, `MultinomialNB` is the usual choice for word counts.'],
    },
  },
};
