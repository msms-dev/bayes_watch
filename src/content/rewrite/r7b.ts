import type { Rewrite } from './types.ts';

/** Layer 7, part 2: honest evaluation, rewritten in the app's voice (docs/voice.md). */
export const r7b: Record<string, Rewrite> = {
  'pr-curve': {
    hook: 'The same dial, when real cases are rare',
    oneLiner: 'The precision–recall trade-off at every threshold, built for rare outcomes.',
    plain: [
      "Slide a model's threshold from strict to relaxed, and at each setting plot precision against recall. That is the precision–recall curve. Strict settings give trustworthy flags that miss a lot. Relaxed settings catch more, with more false alarms.",
      "When real cases are rare, this curve is more honest than the ROC curve. A model can have a great AUC and still give mostly false alarms at the recall you need. The area under this curve, called average precision, sums it up in one number.",
    ],
    useWhen: ['The thing you are looking for is rare, such as fraud, cancellations or defects.'],
    watchOut: ['**A random model scores the base rate, not 0.5.** If 1% of cases are real, random guessing gives an area of about 0.01.'],
    notWhen: ['The two outcomes are about equally common. The ROC curve is fine then.'],
    inWork: 'Reporting the area under this curve for a fraud model, next to ROC AUC.',
    formulaExplain: {
      pp: 'Of everything flagged, the share that was real. This is how far you can trust a flag.',
      rr: 'Of every real case, the share that was found. This is how complete the search was.',
      p: 'Precision usually rises as the threshold goes up.',
      r: 'Recall usually falls as the threshold goes up.',
    },
    tryIt: {
      setup: [
        { label: 'TP', value: '40', role: 'hyper' },
        { label: 'FP', value: '40' },
        { label: 'FN', value: '10', role: 'gradient' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['At a relaxed threshold: 40 caught, 40 false alarms and 10 missed.', 'Precision: 40 ÷ (40 + 40) = 0.5. Half the flags are real.', 'Recall: 40 ÷ (40 + 10) = 0.8. It finds 80% of real cases.'],
        result: 'precision 0.5, recall 0.8',
      },
      yourTurn: {
        prompt: 'Raise the threshold: now 30 caught, 10 false alarms and 70 missed.',
        fields: [
          { label: 'precision =', answer: 0.75, role: 'param' },
          { label: 'recall =', answer: 0.3, role: 'param' },
        ],
        hints: ['30 ÷ (30 + 10).', '30 ÷ (30 + 70).'],
        solution: 'Precision: 30 ÷ 40 = 0.75. Recall: 30 ÷ 100 = 0.3.',
        success: 'Stricter flags are more trustworthy but miss far more. The curve shows every one of these trade-offs at once.',
      },
    },
    prove: [
      {
        heading: 'What "good" looks like',
        body: [
          'A model that guesses at random gets precision equal to the share of real cases, at every recall. With 1% fraud, that is 0.01.',
          "So an average precision of 0.2 might look poor, but it is 20 times better than chance. Always compare against the base rate.",
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'If 1% of cases are real, what is the area under the precision–recall curve for a random model?',
        options: ['0.5', 'About 0.01', '1', '0'],
        answer: 1,
        why: "A random model's flags are real at the same rate as the data overall: 1%.",
      },
    ],
    explain: {
      prompt: 'In one sentence: why prefer a precision–recall curve for rare outcomes?',
      model: 'It focuses on how trustworthy and complete the flags are, which the ROC curve can make look rosier than they are.',
      check: 'Focus on the rare cases.',
    },
    detail: {
      mechanics: 'Slide the threshold, and at each setting plot precision (the share of flags that were real) against recall (the share of real cases found). That\'s the formula below. Compare against the share of real cases, not 0.5.',
      purpose: 'It judges classifiers honestly when the outcome is rare.',
      steps: ['Score every example.', 'Work out precision and recall at each threshold.', 'Plot them, and sum up with average precision.'],
      tradeoffs: ['It is jumpy when there are very few real cases.'],
      evaluate: ['Compare average precision with the base rate, and check precision at the recall you need.'],
      practice: ['In scikit-learn, `precision_recall_curve` draws it.'],
    },
  },

  calibration: {
    hook: 'A weather forecaster whose "70%" really means 70%',
    oneLiner: 'When the model says 70%, does it happen 70% of the time?',
    plain: [
      "If a weather forecaster says \"70% chance of rain\" on 100 days, it should rain on about 70 of them. A model is calibrated when its probabilities work the same way: of all the users it gives 70%, about 70% actually convert.",
      "Many models rank people well but are over- or under-confident about the actual numbers. To check, group predictions into buckets and compare each bucket's prediction with what actually happened. If they don't match, a small correction model fitted on held-out data can fix it.",
    ],
    useWhen: ['Probabilities feed decisions, such as expected value, cost-based thresholds or forecasts.', "You are combining a model's probabilities with other numbers."],
    watchOut: [
      '**Rebalancing the classes distorts probabilities.** Recalibrate afterwards.',
      '**Fit the correction on held-out data,** never on the training data.',
    ],
    notWhen: ['You only use the ranking, such as a top-100 list.'],
    inWork: 'Boosted trees and neural networks often need calibrating before their probabilities drive spending.',
    tryIt: {
      setup: [
        { label: 'BUCKET', value: '200 users scored 0.7', role: 'param' },
        { label: 'CONVERTED', value: '112' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['A different bucket: 100 users scored 0.4, and 25 of them converted.', 'Observed rate: 25 ÷ 100 = 0.25.', 'Predicted minus observed: 0.40 − 0.25 = 0.15. The model is 15 points overconfident here.'],
        result: 'observed 0.25, overconfident by 0.15',
      },
      yourTurn: {
        prompt: 'Now the bucket above: 200 users scored 0.7, and 112 converted.',
        fields: [
          { label: 'observed rate =', answer: 0.56, role: 'param' },
          { label: 'overconfidence (predicted − observed) =', answer: 0.14, tolerance: 0.005 },
        ],
        hints: ['112 ÷ 200.', '0.70 − 0.56.'],
        solution: 'Observed: 0.56, against a prediction of 0.70. The model is 14 points overconfident.',
        success: 'Do this for every bucket and plot the results, and you have drawn a reliability diagram.',
      },
    },
    prove: [
      {
        heading: 'Measuring it',
        body: [
          'Group predictions into buckets, such as 0 to 0.1, 0.1 to 0.2 and so on. In each one, compare the average prediction with the share that actually happened.',
          'Average the gaps, weighting each bucket by how many cases it holds. That gives the expected calibration error. A perfectly calibrated model scores 0.',
        ],
      },
      {
        heading: 'Fixing it',
        body: [
          "Take a held-out set and fit a small model that maps the original scores to corrected probabilities. Platt scaling uses an S-shaped curve. Isotonic regression allows any shape that only goes up.",
          "Neither changes the order of the scores, so the model's ranking, and its AUC, stay the same.",
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'DIAGNOSE',
        q: 'Of the users the model scores 0.9, only 60% convert. The model is…',
        options: ['Underconfident', 'Overconfident', 'Perfectly calibrated', 'Impossible to fix'],
        answer: 1,
        why: 'It promises 90% but delivers 60%.',
      },
    ],
    explain: {
      prompt: 'In one sentence: why can a model with great AUC still be badly calibrated?',
      model: 'AUC only checks the order of the scores, while calibration checks whether the probability values themselves match reality.',
      check: 'Order, versus the values themselves.',
    },
    detail: {
      mechanics: "A calibrated model's probabilities match reality: of everything it scores 70%, about 70% should happen. To check, group predictions into buckets and compare each bucket's average prediction with what actually happened.",
      purpose: 'It makes model probabilities trustworthy for costs, budgets and thresholds.',
      steps: ['Group predictions into buckets, such as 10 of them.', 'Compare predicted and actual rates in each.', 'If they are off, fit a correction on validation data.'],
      choices: ['Platt scaling fits an S-shaped curve and needs little data. Isotonic regression is more flexible but needs more data.'],
      tradeoffs: ["Calibration doesn't change the ranking, only the probabilities."],
      evaluate: ['Use a reliability diagram, the Brier score (the average squared gap between probability and outcome), and the expected calibration error.'],
      practice: ["In scikit-learn, `CalibratedClassifierCV` does the fitting."],
    },
  },

  'cross-validation': {
    hook: 'Taking turns at sitting out',
    oneLiner: 'Take turns holding back each part of the data, and average the scores.',
    plain: [
      "Split the data into, say, 5 equal parts, called folds. Train on 4 of them and test on the one left out. Then repeat, so each fold takes a turn at being the test set. Average the 5 scores.",
      "This gives a steadier estimate than a single split, and shows how much the score varies. For data over time, train only on the past and test on the period that follows, so you never train on the future.",
    ],
    useWhen: ['You are choosing between models or settings on a modest amount of data.', "You want an error bar on a model's score."],
    watchOut: [
      "**Do every data-learning step inside each fold.** Rescaling, encoding and feature selection must only see that round's training part, or information leaks.",
      "**Keep each user's rows together** in one fold.",
      '**For data over time, use time-ordered splits.**',
    ],
    notWhen: ['The dataset is huge, so one validation split is already steady.'],
    inWork: "scikit-learn's `cross_val_score` and `GridSearchCV` both use it.",
    tryIt: {
      setup: [
        { label: 'ROWS', value: '1,000' },
        { label: 'FOLDS', value: 'k = 5' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['A smaller case: 400 rows split into 4 folds of 100.', 'Each round, one fold is the test set, so the model trains on the other 3: 300 rows.', 'Over 4 rounds, each fold is the test set exactly once, so each row is tested once.'],
        result: 'train on 300 each round, test each row once',
      },
      yourTurn: {
        prompt: 'Now 1,000 rows and 5 folds.',
        fields: [
          { label: 'rows each model trains on =', answer: 800 },
          { label: 'times each row is used for testing =', answer: 1 },
        ],
        hints: ['Each fold is 1,000 ÷ 5 = 200 rows. The model trains on the other 4 folds.', 'Each fold takes exactly one turn as the test set.'],
        solution: 'Each model trains on 4 × 200 = 800 rows, and each row is tested exactly once.',
        success: 'Every row is used for both training and testing, just never at the same time.',
      },
    },
    prove: [
      {
        heading: 'How much to trust the average',
        body: [
          'Say the 5 fold scores are 0.80, 0.82, 0.78, 0.81 and 0.79. The average is 0.80, and the scores barely move, so you can trust it.',
          'If they were 0.70, 0.90, 0.75, 0.88 and 0.77, the average is still 0.80, but the spread says the result depends a lot on which rows you test on. A common rule is to prefer the simplest model whose score is within that spread of the best one.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'SPOT THE BUG',
        q: 'You pick the top 50 features using all the data, then run 5-fold cross-validation. What is wrong?',
        options: ['Nothing', 'The feature selection saw the test folds, so the score is too optimistic', '5 folds is too few', 'You should use accuracy instead'],
        answer: 1,
        why: 'Every step that learns from the data must happen inside each round, using only that round\'s training part.',
      },
    ],
    explain: {
      prompt: 'In one sentence: why is k-fold better than one train/test split on small data?',
      model: 'Every row gets used for testing once, so the averaged score is steadier and you can see how much it varies.',
      check: 'Steadier, and every row tested.',
    },
    detail: {
      mechanics: 'Split the data into k folds. Train on all but one and score on the one left out, taking turns until every fold has been the test set once. Average the k scores.',
      purpose: 'It gives a reliable score, and fair comparisons between models, when data is limited.',
      steps: ['Choose k. 5 is typical.', 'Choose the type of split to match the data.', 'Train and score each round.', 'Report the average and the spread of the scores.'],
      choices: ['A plain split, a stratified split that keeps rare classes in every fold, a grouped split that keeps each user together, or a time-ordered split for forecasting.'],
      tradeoffs: ['It costs k times the training, and the wrong type of split gives optimistic scores.'],
      practice: ['Put every data-learning step inside a scikit-learn `Pipeline`, so it happens inside each fold automatically.'],
    },
  },

  'data-leakage': {
    hook: 'The answer sheet slipped into the revision pack',
    oneLiner: 'When information about the answer sneaks into the inputs.',
    plain: [
      "Leakage is when the model sees something during training that it won't have when making real predictions. It is like finding the answer sheet in your revision pack: practice scores look amazing, and then the real exam goes badly.",
      'Common causes are features recorded after the outcome, such as "days since cancellation request". Others are data preparation done on the whole dataset before splitting, the same user in both training and test data, and random splits on data over time.',
    ],
    useWhen: ['A model scores suspiciously well.', 'You are reviewing features. Ask: "would I know this at the moment of prediction?"'],
    watchOut: [
      '**Scores that look too good to be true** are the main warning sign.',
      '**Replacing categories with their average outcome leaks,** unless each row\'s average is worked out without that row.',
      '**Always ask what was known at the moment of prediction.**',
    ],
    notWhen: [],
    inWork: 'The most common reason models shine in notebooks and fail in production.',
    prove: [
      {
        heading: 'Why leaked features look magical',
        body: [
          'A cancellation request only exists once someone has decided to leave. So a model given "days since cancellation request" can predict cancellations almost perfectly in testing.',
          "In real use, you need to predict before that request exists. The feature is always empty then, and the model's star input disappears.",
        ],
      },
      {
        heading: 'Leakage through data preparation',
        body: ['If you fill in missing values using the average of the whole dataset, the test rows helped set that average. The test data has quietly influenced training. Fit every preparation step on the training part only.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'SPOT THE BUG',
        q: 'A churn model scores 0.99 AUC. One feature is "days since cancellation request". What is wrong?',
        options: ['It is overfitting to noise', 'Data leakage: the feature gives the answer away', 'The classes are imbalanced', 'Nothing, it is a strong feature'],
        answer: 1,
        why: 'A cancellation request only exists once someone is leaving, so it reveals the outcome.',
      },
      {
        kind: 'mcq',
        label: 'SPOT THE BUG',
        q: "You forecast next month's sales, and randomly shuffle months into training and test sets. What is the problem?",
        options: ['Too few months', 'The model learns from the future to predict the past', 'Shuffling always improves accuracy', 'There is no problem'],
        answer: 1,
        why: 'Use time-ordered splits, so training only ever uses the past.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what question catches most leakage?',
      model: '"Would I actually know this feature\'s value at the moment I need to make the prediction?"',
      check: 'Known at the moment of prediction.',
    },
    detail: {
      mechanics: "Leakage is when a feature contains information that wouldn't be known at prediction time, often a trace of the answer itself. The model looks brilliant in testing and fails in real use.",
      purpose: 'It protects you from models that only work on paper.',
      steps: ['For each feature, ask "would I know this at the moment of prediction?"', 'Split the data before any step that uses the outcome.', 'Investigate any feature that is suspiciously predictive.'],
      choices: ['There are two main kinds: features caused by the outcome, and test data influencing training through data preparation.'],
      tradeoffs: ['Removing leaky features lowers test scores, but makes them honest.'],
      evaluate: ['An AUC above about 0.95 on a hard problem is a warning sign.'],
      practice: ['Build features "as of" a date, using only what was known then.'],
    },
  },

  'hyperparameter-tuning': {
    hook: 'Tuning a guitar, string by string',
    oneLiner: "Choosing the settings that training can't learn by itself.",
    plain: [
      "Some settings are chosen before training starts, such as how deep trees can grow or how big the learning rate is. These are called hyperparameters. Tuning means trying different values, scoring each with cross-validation, and keeping the best.",
      'Grid search tries every combination. Random search tries random combinations, and usually does better for the same effort. Bayesian optimisation uses earlier results to decide where to look next.',
    ],
    useWhen: ['A basic model works, and you want to squeeze out more performance.'],
    watchOut: [
      '**Tuning on the test set makes the final score too optimistic.**',
      '**The gains are often small.** Better features usually matter more.',
    ],
    notWhen: ['You don\'t yet have a sound way of validating models.'],
    inWork: 'Optuna is a popular library for tuning boosted trees.',
    formulaExplain: {
      miss: 'Each random try has a 95% chance of missing the best 5% of settings.',
      n: 'n is the number of tries. You only miss completely if every one of them misses.',
      p: 'The chance at least one try lands among the best settings. This is why random search works with modest budgets.',
    },
    tryIt: {
      setup: [{ label: 'TRIALS', value: '10', role: 'hyper' }],
      worked: {
        title: 'Worked example',
        steps: ['With 10 random tries, the chance all 10 miss the top 5% is 0.95¹⁰.', '0.95¹⁰ ≈ 0.60, so there is a 60% chance of missing every time.', 'So the chance of at least one hit is 1 − 0.60 = 0.40.'],
        result: 'about 40%',
      },
      yourTurn: {
        prompt: 'Work it out for 20 random tries, then 60. Use 0.95²⁰ ≈ 0.358 and 0.95⁶⁰ ≈ 0.046.',
        fields: [
          { label: '20 trials =', answer: 0.642, tolerance: 0.01, role: 'param' },
          { label: '60 trials =', answer: 0.954, tolerance: 0.01, role: 'param' },
        ],
        hints: ['1 − 0.358.', '1 − 0.046.'],
        solution: 'About 64% with 20 tries, and about 95% with 60.',
        success: 'Sixty random tries almost always land one among the best 5% of settings.',
      },
    },
    prove: [
      {
        heading: 'Why grids waste effort',
        body: [
          'Say you try 3 values each of two settings, a grid of 9 runs. If only the first setting really matters, you have only tested 3 distinct values of it.',
          'Nine random runs would test 9 different values of each setting. So random search explores the settings that matter much more thoroughly.',
        ],
      },
      {
        heading: 'Keep a final test set aside',
        body: ["Tuning picks whichever setting got luckiest on the validation data, so its score is a little optimistic. Report the final score on a test set that played no part in tuning."],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'Why is random search often better than grid search?',
        options: ['It tries every possible combination', 'It tests more distinct values of the settings that matter, for the same effort', 'It gives the same result every time', 'It doesn\'t need validation'],
        answer: 1,
        why: 'Grids waste runs repeating the same values of settings that matter.',
      },
    ],
    explain: {
      prompt: "In one sentence: what's the difference between a parameter and a hyperparameter?",
      model: 'Parameters are learned during training, while hyperparameters are set beforehand to control how training works.',
      check: 'Learned, versus set beforehand.',
    },
    detail: {
      mechanics: "Hyperparameters are settings training can't learn, such as tree depth. Random search works well because each try has a 95% chance of missing the best 5% of settings, so across n tries the chance of at least one hit climbs fast. That\'s the formula below.",
      purpose: 'It finds good model settings without trying everything.',
      steps: ['Pick the few settings that matter most.', 'Choose sensible ranges for them.', 'Run random or Bayesian search, scoring with cross-validation.', 'Confirm on the untouched test set.'],
      choices: ['Grid search suits one or two settings. Random search is a good default. Bayesian optimisation suits models that are slow to train.'],
      tradeoffs: ['Heavy tuning can overfit the validation data, and the gains are often small compared with better features.'],
      practice: ["scikit-learn's `RandomizedSearchCV` and the Optuna library are common tools."],
    },
  },

  interpretability: {
    hook: 'Splitting a restaurant bill fairly',
    oneLiner: 'Splitting the credit for a prediction fairly between the features.',
    plain: [
      "Feature importance shows which features matter most overall. A partial dependence plot shows how predictions change as one feature changes. And SHAP values explain a single prediction, by splitting it between the features, like splitting a restaurant bill by what each person ordered.",
      "These explain the model, not the world. If a model leans on discounts to predict who stays, that doesn't mean discounts make people stay.",
    ],
    useWhen: ['Explaining models to stakeholders, debugging, or checking for leakage.'],
    watchOut: [
      '**Features that move together share the credit unpredictably.**',
      '**Explanations are not causes.** "Discounts matter most to the model" doesn\'t mean discounts cause people to stay.',
    ],
    notWhen: ['You need to know what causes what. That needs causal methods.'],
    inWork: 'SHAP summary plots are a standard part of model reviews.',
    formulaExplain: {
      b: 'The base value: the average prediction across all the data.',
      phi: "SHAP values: each feature's push up or down for this one prediction.",
      p: 'This prediction. The pushes always add up exactly to it.',
    },
    tryIt: {
      setup: [
        { label: 'BASE', value: '0.30', role: 'gradient' },
        { label: 'φ', value: '+0.20, −0.10', role: 'hyper' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['The average prediction is 0.30.', 'For one user, one feature pushes up by 0.20 and another pushes down by 0.10.', 'Prediction = 0.30 + 0.20 − 0.10 = 0.40.'],
        result: '0.40',
      },
      yourTurn: {
        prompt: 'The average churn risk is 0.2. For one user, tenure pushes up by 0.15, recent viewing pushes down by 0.05, and payment failures push up by 0.10.',
        fields: [{ label: 'predicted risk =', answer: 0.4, role: 'param' }],
        hints: ['0.2 + 0.15 − 0.05 + 0.10.'],
        solution: '0.2 + 0.15 − 0.05 + 0.10 = 0.4.',
        success: 'Payment failures and tenure explain why this user scores twice the average.',
      },
    },
    prove: [
      {
        heading: 'How the bill gets split',
        body: [
          "Imagine adding features to the model one at a time, in a random order, and noting how much the prediction moves when each one arrives. A feature's SHAP value is its average move, over every possible order.",
          'Averaging over every order makes the split fair. Features that matter equally get equal credit, and the credits always add up to the gap between this prediction and the average.',
        ],
      },
      {
        heading: 'A simple case',
        body: ["In a straight-line model, a feature's SHAP value is its weight times how far this person's value is from the average. If the weight on tenure is 0.01 and this user has 10 months more than average, tenure adds 0.1."],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'A SHAP plot shows tenure drives churn predictions the most. Can you say tenure causes churn?',
        options: ['Yes', "No, it explains the model's behaviour, not causes in the world", 'Only with 95% confidence', 'Only for new users'],
        answer: 1,
        why: "These tools describe the model's logic, which may just reflect patterns that happen to go together.",
      },
    ],
    explain: {
      prompt: 'In one sentence: what do SHAP values do?',
      model: 'They split a single prediction into contributions from each feature, which add up to the prediction.',
      check: 'A fair split of one prediction.',
    },
    detail: {
      mechanics: "SHAP splits a single prediction into credit for each feature. Start from the base value, the average prediction, then add each feature's SHAP value to reach this prediction. That\'s the formula below.",
      purpose: "It explains what drives a model's predictions, overall and for one case.",
      steps: ['Overall: rank features by how much they matter on average.', 'Shape: plot how predictions change as one feature changes.', 'One case: show the SHAP pushes for a single prediction.'],
      choices: ['Permutation importance works for any model. SHAP adds up exactly. Partial dependence plots show the shape of an effect.'],
      tradeoffs: ['Explanations describe the model, not causes in the world, and features that move together share credit unpredictably.'],
      practice: ['Show stakeholders the top 3 to 5 drivers, not 50. `shap.TreeExplainer` is fast for tree models.'],
    },
  },
};
