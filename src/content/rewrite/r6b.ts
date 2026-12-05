import type { Rewrite } from './types.ts';

/** Layer 6, part 2: tree models, SVMs and rare outcomes, rewritten in the app's voice (docs/voice.md). */
export const r6b: Record<string, Rewrite> = {
  'decision-trees': {
    hook: 'A game of 20 Questions',
    oneLiner: 'A game of 20 Questions, learned from data.',
    plain: [
      'A decision tree predicts by asking a series of yes/no questions, such as "subscribed less than 3 months?" and then "used the app this week?". Each path of answers ends at a leaf with a prediction. The tree learns which questions to ask by choosing, at each step, the one that best separates the outcomes.',
      'Trees handle thresholds and combinations of features naturally, and they need no rescaling. But a single deep tree memorises its training data badly. Their real strength comes from combining many trees, in random forests and boosting.',
    ],
    useWhen: ['You need rules that people can read.', 'You are building random forests or boosted models, which are made of trees.'],
    watchOut: [
      '**Deep trees overfit.** Limit how deep they grow, or how few rows a leaf can have.',
      '**Small changes in the data can produce a very different tree.**',
    ],
    notWhen: ['You want the best accuracy. Use a forest or boosted trees instead.'],
    inWork: 'Turning segments into explainable rules, and the building block inside XGBoost and LightGBM.',
    formulaExplain: {
      p: 'pₖ is the share of class k in a group. Squaring each share and adding them gives the chance that two randomly picked rows have the same class.',
      one: 'One minus that is the chance two random picks have different classes, a measure of how mixed the group is.',
      g: 'Gini impurity. It is 0 for a group that is all one class, and the tree picks the questions that lower it most.',
    },
    tryIt: {
      setup: [{ label: 'GROUPS', value: 'cancelled vs stayed' }],
      worked: {
        title: 'Worked example',
        steps: ['A pure group, where 100% stayed: Gini = 1 − 1² = 0.', 'A group where 80% stayed and 20% cancelled.', 'Square the shares: 0.8² = 0.64 and 0.2² = 0.04. Add them: 0.68.', 'Gini = 1 − 0.68 = 0.32.'],
        result: 'pure group 0, 80/20 group 0.32',
      },
      yourTurn: {
        prompt: 'Work out Gini for two mixed groups.',
        fields: [
          { label: '50% / 50%: Gini =', answer: 0.5, role: 'param' },
          { label: '90% / 10%: Gini =', answer: 0.18, tolerance: 0.002, role: 'param' },
        ],
        hints: ['0.5² + 0.5² = 0.5. Take that from 1.', '0.9² + 0.1² = 0.82. Take that from 1.'],
        solution: '50/50: 1 − 0.5 = 0.5, as mixed as two classes can be. 90/10: 1 − 0.82 = 0.18, mostly pure.',
        success: 'The tree tries every possible question and keeps the one that lowers the mix the most.',
      },
    },
    prove: [
      {
        heading: 'Scoring a split',
        body: [
          'Start with 100 users: 50 cancelled and 50 stayed. Gini is 0.5.',
          'A question splits them into two groups of 50: one with 40 cancelled and 10 stayed, the other with 10 cancelled and 40 stayed. Each group has Gini 1 − 0.64 − 0.04 = 0.32.',
          "Averaged by size, the mix after the split is 0.32. That's a drop of 0.18 from 0.5. The tree compares this drop across every possible question and keeps the biggest.",
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'WHY',
        q: "Why don't tree models need features to be rescaled?",
        options: ['They rescale features automatically', 'Splits only depend on the order of values, not their size', 'They ignore numeric features', 'They do need it, like every model'],
        answer: 1,
        why: 'A question like "spend under 40?" splits the rows the same way whether spend is in pounds or pence.',
      },
    ],
    explain: {
      prompt: 'In one sentence: how does a tree choose a question?',
      model: 'It tries every possible question and keeps the one that leaves the groups below it least mixed.',
      check: 'The least mixed groups.',
    },
    detail: {
      mechanics: 'To choose each question, the tree tries every feature and threshold, and keeps the one that leaves the groups below it least mixed. "Mixed" is measured with Gini impurity: 1 minus the chance that two random picks match. That\'s the formula below.',
      purpose: 'It learns a set of if-then rules that predict an outcome.',
      steps: ['Start with every row in one group.', 'For every possible question, work out the size-weighted Gini of the two groups it creates.', 'Keep the question with the lowest result.', 'Repeat inside each group until a stopping rule: a maximum depth, a minimum group size, or no improvement.'],
      choices: ['Entropy can be used instead of Gini, and usually picks almost the same questions. Trees that predict numbers use the spread of the numbers instead.'],
      tradeoffs: ['Easy to explain and no rescaling needed, but unstable, prone to overfitting when deep, and their predictions jump in steps.'],
      evaluate: ['Check performance on held-out data and choose the depth with cross-validation. A big gap between training and test scores means overfitting.'],
      practice: ['`DecisionTreeClassifier(max_depth=5, min_samples_leaf=50)` is a sensible start in scikit-learn.'],
    },
  },

  'random-forests': {
    hook: 'The wisdom of the crowd',
    oneLiner: 'Many deliberately different trees, averaged together.',
    plain: [
      "A random forest grows hundreds of deep trees. Each one learns from a random resample of the rows, and at each question it may only choose from a random handful of features. Then the forest averages all their predictions.",
      "Each tree overfits in its own way, but because they are deliberately different, their mistakes partly cancel when averaged. The result is a sturdy default that rarely does badly.",
    ],
    useWhen: ['You want a strong, low-effort first model on tables of data.', 'You want feature importance and little tuning.'],
    watchOut: [
      '**The default feature importance favours features with many distinct values.** Permutation importance or SHAP are fairer.',
      "**Forests can't predict beyond the range they were trained on.** If the highest value in training was 100, they will never predict 150.",
    ],
    notWhen: ['You need the very last bit of accuracy, where boosting usually wins, or smooth predictions beyond the training range.'],
    inWork: "scikit-learn's `RandomForestClassifier` is a common first serious model.",
    formulaExplain: {
      rho: 'The shared part. ρ (rho) is how similar the trees are, and this part never shrinks, however many trees you add.',
      b: 'The part that averages away. It shrinks as you add more trees, B.',
      v: 'The variance of the whole forest. Choosing features at random makes the trees less similar, which shrinks the shared part.',
    },
    tryIt: {
      setup: [
        { label: 'σ²', value: '1' },
        { label: 'ρ', value: '0', role: 'hyper' },
        { label: 'B', value: '100', role: 'gradient' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['Each tree has variance 1. If the trees were completely unrelated (ρ = 0), 100 of them would give 0 + 1 ÷ 100 = 0.01.', 'Real trees are similar. With ρ = 0.5 and 10 trees: 0.5 + 0.5 ÷ 10 = 0.55.', 'With endless trees, the second part disappears, leaving 0.5.'],
        result: '0.01 for unrelated trees, 0.55 for similar ones, never below 0.5',
      },
      yourTurn: {
        prompt: 'Each tree has variance 1, and the trees have similarity ρ = 0.3.',
        fields: [
          { label: 'with 100 trees =', answer: 0.307, tolerance: 0.005, role: 'param' },
          { label: 'with endless trees =', answer: 0.3, role: 'param' },
        ],
        hints: ['0.3 + 0.7 ÷ 100.', 'With endless trees, the second part shrinks to 0.'],
        solution: '100 trees: 0.3 + 0.007 = 0.307. Endless trees: 0.3.',
        success: 'After a point, more trees barely help. Making them less alike does.',
      },
    },
    prove: [
      {
        heading: 'Why similar trees limit the gain',
        body: [
          'If every tree made exactly the same mistakes, averaging 500 of them would be no better than one. If their mistakes were completely unrelated, averaging would cancel them almost entirely.',
          'Real trees sit in between. The similar part of their mistakes stays, and only the different part averages away. That is why forests go out of their way to make trees different.',
        ],
      },
      {
        heading: 'A free check on accuracy',
        body: ['Each tree trains on a resample that leaves out about 37% of the rows. Those left-out rows can be used to check that tree. Combining these checks gives a free estimate of accuracy, called the out-of-bag score.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'WHY',
        q: 'Why does each tree in a forest only get to choose from some of the features at each question?',
        options: ['To save memory', 'To make the trees less alike, so averaging cancels more of their mistakes', 'To remove unhelpful features', 'To make the forest faster to train'],
        answer: 1,
        why: "Averaging only helps if the trees' mistakes differ. Limiting the features at each question makes them differ.",
      },
    ],
    explain: {
      prompt: 'In one sentence: why is a forest better than one deep tree?',
      model: 'Averaging many different overfit trees cancels much of their jumpiness while keeping their flexibility.',
      check: 'Averaging reduces variance.',
    },
    detail: {
      mechanics: "Train many trees on random resamples, letting each question choose from a random few features, then average them. The forest's variance has a shared part that averaging can't remove, and a part that shrinks as you add trees. That\'s the formula below.",
      purpose: 'It turns jumpy single trees into a sturdy, accurate model.',
      steps: ['Resample the rows for each tree.', 'At each question, consider only a random few features.', 'Grow each tree deep.', 'Average the predictions, or take a vote.'],
      choices: ['More trees make it steadier and never cause overfitting. Allowing fewer features per question makes the trees more varied.'],
      tradeoffs: ['Strong straight out of the box, but bigger, slower and harder to explain than one tree.'],
      evaluate: ['Use the free out-of-bag score as a check, and permutation importance to see which features matter.'],
      practice: ['`RandomForestClassifier(n_estimators=500)` is a sensible start, and a great baseline before trying boosting.'],
    },
  },

  'gradient-boosting': {
    hook: "A relay team where each runner fixes the last one's mistakes",
    oneLiner: 'Each new tree fixes the mistakes the earlier ones made.',
    plain: [
      "Boosting builds trees one after another. The first small tree makes a rough prediction. The second is trained on what the first still gets wrong, and is added in at a reduced strength. The third fixes what is still wrong after that, and so on.",
      "Like a relay team where each runner corrects the last one's error, the model steadily improves. On most problems with tables of data, boosted trees are the most accurate method available.",
    ],
    useWhen: ['You are predicting from tables of data and accuracy matters.', 'Your data has a mix of feature types, missing values and curved effects.'],
    watchOut: [
      '**Too many trees overfit.** Stop adding trees when the validation score stops improving.',
      '**A smaller learning rate needs more trees** to reach the same place.',
      '**A spectacular score is often a sign of leakage,** not genius.',
    ],
    notWhen: ['You have very little data, or you need a simple explanation.'],
    inWork: 'XGBoost, LightGBM and CatBoost are the standard libraries.',
    formulaExplain: {
      old: 'The model so far: all the trees built up to now.',
      h: "A new small tree, trained to predict the current model's errors.",
      eta: "η, the learning rate, shrinks each new tree's contribution so the model improves carefully.",
      plus: 'Adding the correction nudges every prediction towards the truth.',
      new: 'The improved model. It is gradient descent, but taking steps with trees.',
    },
    tryIt: {
      setup: [
        { label: 'TRUE VALUE', value: '100' },
        { label: 'LEARNING RATE', value: 'η = 0.5', role: 'hyper' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['A different case: the true value is 50, and the first tree predicts 40.', 'The residual, what is still wrong, is 50 − 40 = 10.', 'The second tree is trained on that and predicts 8.', 'Add it in at half strength: 40 + 0.5 × 8 = 44. Closer, but carefully.'],
        result: 'the prediction moves from 40 to 44',
      },
      yourTurn: {
        prompt: 'Now the true value is 100, the first tree predicts 80, and the learning rate is 0.5.',
        fields: [
          { label: 'residual after tree 1 =', answer: 20, role: 'gradient' },
          { label: 'tree 2 predicts 15; new prediction = 80 + 0.5 × 15 =', answer: 87.5, role: 'param' },
        ],
        hints: ['100 − 80.', 'Half of 15 is 7.5. Add it to 80.'],
        solution: 'Residual: 20. New prediction: 80 + 7.5 = 87.5.',
        success: 'Each tree takes a careful step towards the truth. It is gradient descent, one tree at a time.',
      },
    },
    prove: [
      {
        heading: 'Why it is gradient descent',
        body: [
          'With squared error, the direction that reduces the error fastest for each row is simply its residual, the actual value minus the current prediction.',
          'So training each new tree on the residuals is the same as taking a gradient descent step. For other losses, each tree is trained on that loss\'s downhill direction instead.',
        ],
      },
      {
        heading: 'Why the learning rate is small',
        body: ["Adding each tree at full strength would chase noise quickly. Adding it at a fraction, such as 0.05, means many small, careful steps. That takes more trees, but usually ends up more accurate on new data."],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'TUNE IT',
        q: "Your boosted model's validation loss falls as trees are added, then starts rising. What should you do?",
        options: ['Keep adding trees', 'Stop at the number of trees where the validation loss was lowest', 'Raise the learning rate', 'Ignore the validation set and use the training loss'],
        answer: 1,
        why: 'After that point it is fitting noise. Stopping early, at the lowest validation loss, keeps the best number of trees.',
      },
    ],
    explain: {
      prompt: 'In one sentence: how is boosting different from a random forest?',
      model: 'Boosting builds trees one after another, each correcting the earlier mistakes, while a forest builds separate trees and averages them.',
      check: 'Correcting one after another, versus separate trees averaged.',
    },
    detail: {
      mechanics: "Build trees one at a time. Each new tree learns the current model's mistakes, and is added in, scaled down by the learning rate η, to give an improved model. That\'s the formula below.",
      purpose: 'It is the strongest all-round model for tables of data.',
      steps: ['Start with a simple prediction, such as the average.', 'Train a small tree on the current mistakes.', 'Add a scaled-down version of it.', 'Repeat, stopping when the validation score stops improving.'],
      choices: ['XGBoost, LightGBM and CatBoost are the main libraries. CatBoost handles category features well. The key settings are the learning rate, the number of trees and how deep each tree goes.'],
      tradeoffs: ['Top accuracy, but easy to overfit, needs some tuning, and is harder to explain.'],
      evaluate: ['Use a validation set with early stopping, and SHAP values to explain predictions.'],
      practice: ['A learning rate of 0.05, depth 4 to 8, and early stopping is a sensible starting point.'],
    },
  },

  svm: {
    hook: 'The widest street between two groups',
    oneLiner: 'Separate two groups with the widest possible street between them.',
    plain: [
      "Picture two groups of points on a page and a line separating them. Many lines could do it. A support vector machine, or SVM, picks the one with the widest empty street around it. The points right at the edge of the street, called support vectors, decide where it goes.",
      "A wide street copes better with new points than a line squeezed right against the data. And with a trick called a kernel, SVMs can draw curved boundaries too, by working as if the data were lifted into more dimensions where a straight line does work.",
    ],
    useWhen: ['You have a small or medium dataset with fairly clear separation.', 'You are classifying text.'],
    watchOut: [
      '**Rescaling the features is essential.**',
      '**They are slow on very large datasets.**',
    ],
    notWhen: ['You have a huge table of data. Boosted trees usually do better.'],
    inWork: 'Less common in industry now, but the idea of a wide margin runs through a lot of machine learning.',
    formulaExplain: {
      w: "‖w‖, the length of the boundary's weight vector.",
      div: 'Dividing 2 by it: smaller weights mean a wider street.',
      m: 'The width of the street. The SVM finds the widest street that still separates the groups.',
    },
    tryIt: {
      setup: [{ label: 'w', value: '(0, 2)', role: 'hyper' }],
      worked: {
        title: 'Worked example',
        steps: ['The weight vector is (0, 2), so its length is 2.', 'The street width is 2 ÷ 2 = 1.', 'Halve the weights to (0, 1) and the length is 1, so the street doubles to 2 ÷ 1 = 2.'],
        result: 'street width 1, or 2 with smaller weights',
      },
      yourTurn: {
        prompt: 'Two boundaries have weights w = (3, 4) and w = (0.6, 0.8).',
        fields: [
          { label: 'margin for (3, 4) =', answer: 0.4, role: 'param' },
          { label: 'margin for (0.6, 0.8) =', answer: 2, role: 'param' },
        ],
        hints: ['The length of (3, 4) is 5, so 2 ÷ 5.', 'The length of (0.6, 0.8) is 1, so 2 ÷ 1.'],
        solution: '(3, 4): 2 ÷ 5 = 0.4. (0.6, 0.8): 2 ÷ 1 = 2.',
        success: 'Same direction, smaller weights, five times the street.',
      },
    },
    prove: [
      {
        heading: 'Points allowed in the street',
        body: [
          'Real data is rarely perfectly separable. So SVMs allow some points inside the street, or even on the wrong side, at a cost.',
          "Points safely outside the street cost nothing. Points inside it pay more the further in they are. A setting called C decides how much a wide street matters compared with these costs.",
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'What are the support vectors?',
        options: ['All the training points', 'The points closest to the boundary, which decide where it goes', 'The outliers far from everything', 'The features the model uses'],
        answer: 1,
        why: "Only the points at the edge of the street decide its position. Moving the other points slightly wouldn't change it.",
      },
    ],
    explain: {
      prompt: 'In one sentence: what does the kernel trick do?',
      model: "It gets the effect of lifting the data into more dimensions, where a straight boundary works, without ever working out that lift directly.",
      check: 'More dimensions, without computing them.',
    },
    detail: {
      mechanics: 'An SVM finds the boundary with the widest empty street between the two groups. The street\'s width is 2 divided by the length of the weight vector. That\'s the formula below. So a wider street means smaller weights. Kernels let it draw curved boundaries.',
      purpose: 'It separates groups with the boundary that leaves the most room for error.',
      steps: ['Rescale the features.', 'Choose a kernel: straight lines, or curves.', 'Tune C, the cost of points inside the street, and the kernel\'s settings.'],
      choices: ['A straight-line SVM suits text and data with many features. A curved kernel suits small datasets with curved boundaries.'],
      tradeoffs: ["It works well on medium-sized data, but is slow on big datasets and doesn't give probabilities by default."],
      practice: ['In scikit-learn, `SVC` and `LinearSVC` are the main SVM classes.'],
    },
  },

  'class-imbalance': {
    hook: 'Finding 1 fraud in 1,000 payments',
    oneLiner: 'What to do when the thing you care about is rare.',
    plain: [
      "If 1 payment in 1,000 is fraud, a model that never predicts fraud is 99.9% accurate, and completely useless. When the outcome you care about is rare, accuracy stops meaning anything, and models can learn to ignore the rare cases.",
      "The fixes are to judge models with measures built for rare outcomes, such as precision and recall. You can also make the rare cases count for more during training, and set the decision threshold from real costs. If you need real probabilities afterwards, recalibrate them.",
    ],
    useWhen: ['You are working on fraud, cancellations, defects or rare conversions.'],
    watchOut: [
      '**Rebalancing distorts the probabilities.** Recalibrate before using them as real chances.',
      '**Create extra copies of rare cases only after splitting the data.** Otherwise copies leak into the test set.',
    ],
    notWhen: ['The classes are roughly balanced.'],
    inWork: "`class_weight='balanced'` in scikit-learn, `scale_pos_weight` in XGBoost, and precision–recall curves in model reviews.",
    formulaExplain: {
      n: 'The total number of training rows.',
      nc: 'The number of classes, k, times the number of rows in this class.',
      div: 'Dividing gives rare classes big weights.',
      w: 'The class weight. It makes each class count equally in training, which is called "balanced" weighting.',
    },
    tryIt: {
      setup: [
        { label: 'ROWS', value: '1,000', role: 'hyper' },
        { label: 'POSITIVES', value: '100', role: 'gradient' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['1,000 rows, 100 of them positive, and 2 classes.', 'Weight for positives: 1,000 ÷ (2 × 100) = 5.', 'Weight for negatives: 1,000 ÷ (2 × 900) ≈ 0.56.', 'Now the 100 positives count as much in total as the 900 negatives.'],
        result: 'weights 5 and 0.56',
      },
      yourTurn: {
        prompt: '10,000 rows, 200 of them positive, meaning people who cancelled.',
        fields: [
          { label: 'positive weight =', answer: 25, role: 'param' },
          { label: 'negative weight =', answer: 0.51, tolerance: 0.01, role: 'param' },
        ],
        hints: ['10,000 ÷ (2 × 200).', 'There are 9,800 negatives: 10,000 ÷ (2 × 9,800).'],
        solution: 'Positives: 25. Negatives: about 0.51.',
        success: 'Each person who cancelled now counts as much as about 50 who stayed.',
      },
    },
    prove: [
      {
        heading: 'Weights are like copies',
        body: ['Giving each positive a weight of 5 has the same effect on training as including each positive 5 times. "Balanced" weights choose the numbers so that each class adds up to the same total.'],
      },
      {
        heading: 'Fixing the probabilities afterwards',
        body: [
          "If the model trained on a world where positives seemed far more common than they are, its probabilities come out too high. You can correct them by scaling the odds down by the same factor the rebalancing scaled them up.",
          'For example, if rebalancing made positives look 5 times more common, divide the predicted odds by 5.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'SPOT THE BUG',
        q: 'You create extra synthetic copies of the rare class, then split the data into training and test sets. What is wrong?',
        options: ['Nothing, the order makes no difference', 'Copies made from training cases leak into the test set', 'Synthetic copies always reduce accuracy', 'You should have removed common cases instead'],
        answer: 1,
        why: 'A test case can end up nearly identical to a training case, which flatters the score. Split first, then add copies only inside the training data.',
      },
    ],
    explain: {
      prompt: 'In one sentence: why is accuracy misleading when one class is rare?',
      model: 'Predicting the common class every time scores very high accuracy while catching none of the rare cases you actually care about.',
      check: 'Always predicting the common class.',
    },
    detail: {
      mechanics: 'When an outcome is rare, a model can score well by always predicting "no". Class weights rebalance training: each class\'s weight is the total rows divided by (number of classes × rows in that class). That\'s the formula below. Rare cases then count for more.',
      purpose: 'It makes models pay attention to the rare outcome you care about.',
      steps: ['Check how rare the positive class is.', 'Judge models with measures built for rare outcomes, such as precision and recall.', 'Try class weights before making copies.', 'Choose the decision threshold from real costs.'],
      choices: ['You can weight the classes, drop some common cases, create synthetic rare cases, or simply move the decision threshold.'],
      tradeoffs: ['Rebalancing catches more rare cases but distorts the probabilities, so recalibrate if you need real chances.'],
      evaluate: ['Look at the precision–recall curve rather than accuracy.'],
      practice: ['Often the cheapest fix is simply choosing a better threshold.'],
    },
  },
};
