import type { Rewrite } from './types.ts';

/** Layer 5: how machines learn, rewritten in the app's voice (docs/voice.md). */
export const r5: Record<string, Rewrite> = {
  'what-is-learning': {
    hook: 'A child learning cats from dogs through examples',
    oneLiner: 'Finding rules from examples, instead of writing them by hand.',
    plain: [
      "Nobody teaches a child a rulebook for telling cats from dogs. They see lots of examples, guess, get corrected and slowly get it right. Machine learning works the same way. You show a model many examples, and it adjusts its settings to make fewer mistakes.",
      "The goal isn't to remember those examples. It is to do well on new ones the model has never seen. That ability is called generalisation, and it is the whole point.",
    ],
    useWhen: ['You are framing any machine learning problem: what examples you have, what counts as a mistake, and what success looks like.'],
    watchOut: ["**Remembering isn't learning.** A model can score perfectly on examples it has seen and still fail on new ones, so always test on unseen data."],
    notWhen: ['Clear rules already exist and work well.'],
    inWork: 'Every model you train follows this loop: guess, measure the mistakes, adjust, repeat.',
    prove: [
      {
        heading: 'What training actually does',
        body: [
          'What we want is a model that makes few mistakes on future data. But we can\'t measure the future, so training does the next best thing. It makes the average mistake on the training examples as small as possible.',
          'The difference between how well a model does on its training examples and how well it does on new data is called the generalisation gap. More data shrinks it, and a more flexible model tends to widen it.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'What is the real goal of a learning algorithm?',
        options: ['A perfect score on the training data', 'Good performance on new data it has never seen', 'Using as many features as possible', 'Training as quickly as possible'],
        answer: 1,
        why: 'Doing well on new data is the point. A perfect training score can be achieved just by memorising.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what does a model do when it "learns"?',
      model: 'It adjusts its settings so that its predictions on examples get less wrong, aiming to do well on new data too.',
      check: 'Adjusting settings to reduce mistakes, and doing well on new data.',
    },
    detail: {
      mechanics: 'Instead of writing rules by hand, you give a model examples of inputs with their outcomes. Training adjusts its settings to reduce the mistakes on those examples, so that it can predict outcomes for new inputs.',
      purpose: 'It explains what training a model actually does.',
      steps: ['Collect examples where you know the outcome.', 'Choose a kind of model.', 'Adjust its settings to reduce the mistakes.', "Test it on examples it hasn't seen."],
      tradeoffs: ['Learned rules can capture patterns too complex to write by hand, but they are harder to explain and can learn the wrong thing.'],
      assumptions: ['The future has to look enough like the past examples for the learned rules to still apply.'],
      practice: ['Start by asking whether a simple rule would do the job. It often does.'],
    },
  },

  'learning-types': {
    hook: 'A pupil with a teacher, an explorer, and a video game player',
    oneLiner: 'Learning with a teacher, exploring alone, or learning by trial and reward.',
    plain: [
      "A pupil with a teacher learns from questions with the answers attached. That is supervised learning, such as learning who cancelled and who stayed. An explorer with no map looks for structure on their own. That is unsupervised learning, such as finding natural groups of viewers. A video game player learns by trying things and seeing what earns points. That is reinforcement learning.",
      "Most business machine learning is supervised. Unsupervised learning helps you explore, and reinforcement learning suits ongoing decisions, such as which artwork to show.",
    ],
    useWhen: ['You are choosing an approach for a new problem.'],
    watchOut: ['**No answers to learn from?** You may need to create them, for example by defining what "cancelled" means, or reframe the problem.'],
    notWhen: ['A simple rule or SQL query already answers the question.'],
    inWork: 'Predicting cancellations is supervised, finding audience segments is unsupervised, and choosing artwork with bandits is a simple kind of reinforcement learning.',
    prove: [
      {
        heading: 'Three different goals',
        body: [
          'Supervised learning tries to make its predictions match known answers. Unsupervised learning tries to find a structure, such as groups, that explains the data well.',
          'Reinforcement learning tries to collect as much reward as possible over time, usually counting rewards in the near future a bit more than ones far away.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'Grouping viewers into segments, with no labels saying which group anyone belongs to, is…',
        options: ['Supervised learning', 'Unsupervised learning', 'Reinforcement learning', 'Regression'],
        answer: 1,
        why: 'There are no answers to learn from, so the model has to find the structure on its own.',
      },
    ],
    explain: {
      prompt: "In one sentence: what's the difference between supervised and unsupervised learning?",
      model: 'Supervised learning learns from examples with known answers, while unsupervised learning finds patterns in data that has no answers attached.',
      check: 'Answers versus no answers.',
    },
    detail: {
      mechanics: 'Supervised learning learns from examples with known answers. Unsupervised learning finds structure, such as groups, without any answers. Reinforcement learning learns which actions to take by trying them and seeing what earns a reward.',
      purpose: 'It matches the type of learning to your problem and your data.',
      choices: ['Supervised: cancellations, ratings, forecasts.', 'Unsupervised: segments, spotting unusual activity.', 'Reinforcement: choices made over and over, such as artwork or pricing.', 'Self-supervised: the model makes its own answers from the data, which is how large language models are first trained.'],
      tradeoffs: ['Supervised learning needs answers, which can be costly to get. Unsupervised results are harder to check.'],
      practice: ['Most business problems are supervised. Segmentation is the main everyday use of unsupervised learning.'],
    },
  },

  'features-labels': {
    hook: 'Ingredients in, dish rating out',
    oneLiner: 'The inputs a model uses, the answer it predicts, and the rule that connects them.',
    plain: [
      "To predict whether a subscriber will cancel, you give the model facts about them, such as months subscribed, the genres they watch and when they last visited. Those inputs are called features. The thing you want to predict, whether they cancelled, is called the label. The model is the rule that connects the two.",
      "Getting the features and label right matters more than which algorithm you pick. In particular, every feature must be something you would actually know at the moment you make the prediction.",
    ],
    useWhen: ['You are setting up any prediction problem.'],
    watchOut: [
      "**A label defined using future information leaks the answer.** The model will look great in testing and fail in real use.",
      '**Messy labels limit how good any model can be.** If the answers are often wrong, the model learns those mistakes too.',
    ],
    notWhen: ["There's no reliable label. Explore the data first, or create labels before trying to predict them."],
    inWork: 'Building a training table: one row per user, features as of the prediction date, and the label from the following month.',
    prove: [
      {
        heading: 'What the model is really estimating',
        body: [
          'For a yes/no label, a model estimates the chance of "yes" given the features. For a number, it estimates the average outcome given the features.',
          "It can only use what is in the features. If the information that decides the outcome isn't there, no algorithm can recover it.",
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'In a model predicting cancellations, which of these is the label?',
        options: ['How many months they have been subscribed', 'Whether they cancelled in the next 30 days', 'How many times they logged in last week', 'Which country they are in'],
        answer: 1,
        why: 'The label is the outcome you want to predict. The others are features you use to predict it.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what are features and labels?',
      model: 'Features are the inputs the model uses, and the label is the outcome it learns to predict.',
      check: 'Inputs versus the outcome.',
    },
    detail: {
      mechanics: 'Features are the inputs you know at the moment of prediction. The label is the outcome you want to predict. The model is a rule from features to label, learned from past examples.',
      purpose: 'It sets up any prediction problem correctly.',
      steps: ['Define the label exactly: what happens, and by when.', 'List the features you would know before that moment.', 'Build one row per example.'],
      choices: ['If the label is a number, the problem is called regression. If it is a category, it is called classification.'],
      tradeoffs: ['More features can help, but each one is another chance of leaking the answer and another thing to maintain.'],
      assumptions: ['Every feature must exist at the time the prediction is made.'],
      practice: ['Write a one-line spec, such as "for each subscriber on day 30, predict whether they cancel in the next 30 days, using data up to day 30".'],
    },
  },

  'loss-functions': {
    hook: 'A darts score: the penalty for each miss',
    oneLiner: 'The score a model is trained to make as small as possible.',
    plain: [
      "A loss function gives a penalty for every wrong prediction, like a darts score that counts how far each dart lands from the bullseye. Training means finding the settings with the lowest total penalty.",
      'Choosing a loss means choosing what "wrong" means. Squared error punishes big misses far more than small ones. Absolute error treats every unit of miss the same. Log-loss, used for probabilities, punishes confident wrong answers hardest of all.',
    ],
    useWhen: ['You are choosing what a model should aim for.', 'You want to explain why a model behaves the way it does, because it does exactly what its loss asks.'],
    watchOut: [
      "**The loss isn't the business goal.** A model that minimises squared error won't necessarily maximise revenue.",
      '**Squared error chases outliers.** If extreme values are junk, absolute error or a blend called Huber loss is safer.',
      '**With rare outcomes, a plain loss can ignore the rare class.**',
    ],
    inWork: 'Setting `objective="reg:squarederror"` or `"binary:logistic"` in XGBoost is choosing the loss.',
    notWhen: [],
    formulaExplain: {
      err: 'How far each prediction, ŷ, is from the real value, y. It is squared so big misses count far more.',
      sum: 'Add up the penalty for every row.',
      n: 'Divide by the number of rows to get the average penalty.',
      mse: 'The mean squared error: the number training tries to make as small as possible.',
    },
    tryIt: {
      setup: [{ label: 'ERRORS', value: '2, −1, 3', role: 'gradient' }],
      worked: {
        title: 'Worked example',
        steps: ['Three predictions miss by 2, 0 and −2.', 'Mean squared error: square the misses to get 4, 0 and 4. Average them: 8 ÷ 3 ≈ 2.67.', 'Mean absolute error: take the sizes of the misses, 2, 0 and 2. Average them: 4 ÷ 3 ≈ 1.33.'],
        result: 'MSE ≈ 2.67 and MAE ≈ 1.33',
      },
      yourTurn: {
        prompt: 'Now the misses are 2, −1 and 3.',
        fields: [
          { label: 'MSE ≈', answer: 4.67, tolerance: 0.01, role: 'param' },
          { label: 'MAE =', answer: 2, role: 'param' },
        ],
        hints: ['Square them to get 4, 1 and 9, then average.', 'Their sizes are 2, 1 and 3. Average them.'],
        solution: 'MSE = 14 ÷ 3 ≈ 4.67. MAE = 6 ÷ 3 = 2.',
        success: 'The miss of 3 dominates the squared error but not the absolute error. Same predictions, different verdicts.',
      },
    },
    prove: [
      {
        heading: 'Squared error aims at the average',
        body: [
          'If you had to predict one number for the values 1, 2 and 6, squared error would be smallest if you guessed their average, 3. So models trained on squared error predict averages.',
          'Absolute error would be smallest if you guessed the middle value, 2. That is why models trained on absolute error are less bothered by outliers.',
        ],
      },
      {
        heading: 'Log-loss comes from likelihood',
        body: ['For a yes/no outcome, log-loss is minus the log of the chance the model gave to what actually happened. Making it as small as possible is the same as making the observed data as likely as possible, which is maximum likelihood.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'CHOOSE',
        q: 'Ordering too much stock is cheap, but running out is very costly. What should the loss do?',
        options: ['Treat both kinds of error the same', 'Penalise under-forecasts more than over-forecasts', 'Ignore large errors as outliers', 'Score only whether each forecast was exactly right'],
        answer: 1,
        why: 'The loss should reflect real costs. A lopsided loss, such as a quantile loss, pushes forecasts up when shortfalls hurt more.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what is a loss function?',
      model: "It is the penalty score for a model's mistakes, and training means finding the settings that make that score as small as possible.",
      check: 'A penalty for mistakes, which training makes small.',
    },
    detail: {
      mechanics: 'A loss scores how wrong a model is. Mean squared error squares each miss, adds them up and averages them. That\'s the formula below. Training adjusts the model to make this number as small as possible.',
      purpose: 'It defines what "good" means for the model during training.',
      steps: ['Choose a loss that matches what mistakes really cost.', 'Work it out on the training data.', 'Let training reduce it.'],
      choices: ['Squared error punishes big misses. Absolute error treats all misses equally and shrugs off outliers. Log-loss is for probabilities. Huber loss blends the first two.'],
      tradeoffs: ['The loss you train on can differ from the measure the business cares about, so check both.'],
      practice: ['For forecasts with a range, a quantile loss trains the model to predict, say, the 90th percentile instead of the average.'],
    },
  },

  'train-test': {
    hook: 'Practice papers versus the real exam',
    oneLiner: 'Never mark a model on the questions it studied.',
    plain: [
      "A student who memorises last year's paper will ace that paper, but that tells you nothing about the real exam. Models are the same. So before training, split your data into three parts. The training set is for learning. The validation set is for choosing between models and settings. The test set is kept sealed until the very end, for one honest score.",
      "Marking a model on its own training data gives a flattering, meaningless score. The test set is what tells you how it will do on new data.",
    ],
    useWhen: ['You are building any model that predicts a known answer. Always.'],
    watchOut: [
      '**Checking the test set again and again quietly ruins it.** Each time you tweak based on it, its score becomes more flattering.',
      '**For anything over time, test on the future.** Train on earlier dates and test on later ones, not on random rows.',
      "**Keep each user's rows on the same side.** Otherwise the model sees the same person in training and testing.",
    ],
    notWhen: ['You have very little data. Cross-validation uses it more efficiently than a single split.'],
    inWork: '`train_test_split` in scikit-learn, or a split by date for forecasting.',
    tryIt: {
      setup: [
        { label: 'ROWS', value: '10,000' },
        { label: 'SPLIT', value: '70 / 15 / 15' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['Take 20,000 rows split 80 / 10 / 10.', 'Training: 80% of 20,000 = 16,000.', 'Validation: 10% of 20,000 = 2,000.', 'Test: 10% of 20,000 = 2,000, kept sealed until the end.'],
        result: '16,000, 2,000 and 2,000 rows',
      },
      yourTurn: {
        prompt: 'Now 10,000 rows split 70 / 15 / 15. Training gets 7,000. Work out the other two.',
        fields: [
          { label: 'validation rows =', answer: 1500 },
          { label: 'test rows =', answer: 1500 },
        ],
        hints: ['15% of 10,000.', 'Also 15% of 10,000.'],
        solution: '1,500 each.',
        success: 'Those 1,500 test rows stay sealed until the very end.',
      },
    },
    prove: [
      {
        heading: 'Why a sealed test set is honest',
        body: ['The test rows played no part in building or choosing the model. To the model, they are genuinely new, so its average error on them is a fair estimate of its error on future data.'],
      },
      {
        heading: 'How peeking spoils it',
        body: [
          'Say you try 200 settings and keep the one with the best test score. Some of that best score is luck, because one of 200 was bound to do well on those particular rows.',
          'So the test score is now flattering, just like a training score. Choose using the validation set and only report the test score at the end.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'SPOT THE PROBLEM',
        q: 'You tried 200 model settings and picked the one with the best test-set score. What is wrong?',
        options: ['Nothing, that is what the test set is for', 'The test set was used to choose, so its score is now too flattering', '200 settings is too few to try', 'The test set should have been bigger'],
        answer: 1,
        why: 'Picking the best of 200 on the test set fits the choice to those rows. Choose on the validation set and report the test score once.',
      },
    ],
    explain: {
      prompt: 'In one sentence: why keep a test set aside?',
      model: 'So you get one honest estimate of how the model performs on data that neither it nor your choices have seen.',
      check: 'Unseen data and an honest estimate.',
    },
    detail: {
      mechanics: 'Split the data three ways. Train on one part, compare and tune on the validation part, and keep the test part untouched until the end. The test score estimates how the model will do on genuinely new data.',
      purpose: 'It gives an honest estimate of how a model will perform.',
      steps: ['Decide how to split: by row, by user, or by date.', 'Split before you look closely at the outcomes.', 'Train on the training set and compare models on the validation set.', 'Score the final model on the test set, once.'],
      choices: ['Split rows at random when they are independent. Split by date for forecasting. Split by user when users have many rows.'],
      tradeoffs: ['A bigger test set gives a more reliable score but leaves less data to learn from. Cross-validation helps when data is short.'],
      practice: ['For rare outcomes, use `stratify=y` in `train_test_split` so each part gets a fair share of them.'],
    },
  },

  overfitting: {
    hook: 'Memorising past papers versus understanding the subject',
    oneLiner: 'Learning the noise in the data instead of the real pattern.',
    plain: [
      "An overfit model has learned its training data too well. It has picked up the quirks and random noise, not just the real pattern. So its score on training data keeps improving, while its score on new data gets worse.",
      "An underfit model is the opposite. It is too simple to capture the pattern at all, so it does badly on both. The goal sits in between: complex enough to catch the real pattern, simple enough to ignore the noise.",
    ],
    useWhen: ['You are choosing how complex a model should be, such as how deep a tree can grow.', 'You want to explain a big gap between training and validation scores.'],
    watchOut: [
      '**Small datasets overfit easily.**',
      '**A leaking feature can look like brilliant performance.**',
      '**Lots of features and few rows is a recipe for overfitting.**',
    ],
    notWhen: ['Training and validation scores are both poor. That is underfitting, so add better features or a more flexible model.'],
    inWork: 'Early stopping in boosting, limits on tree depth and dropout in neural networks all fight overfitting.',
    formulaExplain: {
      v: "The error on data the model hasn't seen. This is what you will get in real use.",
      t: 'The error on the data it learned from. This is always flattering.',
      minus: 'Subtracting shows how much of its training score came from memorising.',
      g: 'The gap. A big gap means overfitting. Both errors high means underfitting.',
    },
    tryIt: {
      setup: [
        { label: 'TRAIN', value: '5', role: 'gradient' },
        { label: 'VALIDATION', value: '6', role: 'hyper' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['Training error 5, validation error 6.', 'The gap is 6 − 5 = 1. That is a healthy, small gap.', 'If instead training error were 1 and validation error 8, the gap would be 7. That model has memorised its training data.'],
        result: 'a gap of 1 is healthy, a gap of 7 is overfitting',
      },
      yourTurn: {
        prompt: 'A deep tree has training error 2 and validation error 9. A shallow tree has training error 6 and validation error 7.',
        fields: [
          { label: 'gap for the deep tree =', answer: 7, role: 'param' },
          { label: 'gap for the shallow tree =', answer: 1, role: 'param' },
        ],
        hints: ['9 − 2.', '7 − 6.'],
        solution: 'Deep tree: 7. Shallow tree: 1.',
        success: 'The deep tree looks best in training and worst where it counts. The shallow tree is the better choice.',
      },
    },
    prove: [
      {
        heading: 'Why training error flatters',
        body: [
          "The model's settings were chosen to fit the training data, including its random noise. On new data, that noise is different, so the fit is worse.",
          'The more settings a model has compared with the number of rows, the more noise it can fit, and the bigger the gap gets.',
        ],
      },
      {
        heading: 'The fix',
        body: ['Measure error on data the model never saw, using a validation set or cross-validation. Then choose the level of complexity where that error is lowest.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'DIAGNOSE',
        q: 'Training AUC is 0.99 but validation AUC is 0.71. What is happening?',
        options: ['Underfitting', 'Overfitting', 'The model is excellent', 'The validation data is broken'],
        answer: 1,
        why: 'A big gap between training and validation scores is the classic sign of overfitting.',
      },
      {
        kind: 'mcq',
        label: 'FIX IT',
        q: 'Which of these is most likely to reduce overfitting?',
        options: ['Adding more features', 'Letting the trees grow deeper', 'Getting more training data, or adding regularisation', 'Training for longer'],
        answer: 2,
        why: 'More data and regularisation both make it harder for the model to memorise noise. The other options give it more room to memorise.',
      },
    ],
    explain: {
      prompt: 'In one sentence: how can you tell a model is overfitting?',
      model: "It does much better on its training data than on new data, because it has learned noise that doesn't repeat.",
      check: 'A gap between training and new-data performance.',
    },
    detail: {
      mechanics: 'Overfitting means learning the noise in the training data. Compare the error on unseen data with the error on training data: the difference is the gap. That\'s the formula below. Underfitting shows up as high error on both.',
      purpose: 'It tells you whether a model is too complex or too simple.',
      steps: ['Compare the training and validation scores.', 'Plot how both change as you add more data.', 'Adjust the complexity, or add data.'],
      choices: ['To fix overfitting: regularise, simplify, add data or stop training earlier. To fix underfitting: add better features or a more flexible model.'],
      tradeoffs: ['Some gap is normal. Trying to remove it completely usually leads to underfitting.'],
      practice: ['Always check performance on a time period after the training data ends.'],
    },
  },

  'bias-variance': {
    hook: 'Archers: always off-centre, or scattered everywhere',
    oneLiner: 'Consistently off target, or scattered all over the place.',
    plain: [
      "Picture two archers. The first always hits the same spot, but it is off to the left of the bullseye. That is high bias. The second's arrows average out near the centre, but they scatter wildly. That is high variance.",
      "Simple models tend to be like the first archer. They miss real patterns, so they are consistently wrong. Complex models tend to be like the second. They change a lot depending on which data they happened to see. Total error is roughly bias² plus variance plus noise that no model can predict, and the best model balances the first two.",
    ],
    useWhen: ['You are deciding whether to make a model simpler or more flexible.', 'You want to understand why combining many models helps.'],
    watchOut: [
      '**More data reduces variance, but not bias.** A model that is too simple stays too simple however much data you give it.',
      '**Different ensembles fix different problems.** Random forests mainly reduce variance, and boosting mainly reduces bias.',
    ],
    inWork: 'Random forests average many jumpy trees to calm them down. Boosting adds many simple trees to reduce bias.',
    notWhen: [],
    formulaExplain: {
      b: 'Bias squared: error from a model too simple to capture the real pattern, so it is wrong in the same way every time.',
      v: 'Variance: error from a model that changes a lot depending on which data it saw.',
      n: 'Noise: randomness that no model can predict.',
      plus: 'The three add up. Reducing one often increases another, which is the trade-off.',
      e: 'The expected error on new data.',
    },
    prove: [
      {
        heading: 'Splitting the error',
        body: [
          "Imagine training the same kind of model many times, each time on a fresh sample of data. Bias is how far its average prediction sits from the truth. Variance is how much its predictions jump around from one sample to the next.",
          'Add bias squared, the variance and the unavoidable noise, and you get the average squared error on new data.',
        ],
      },
      {
        heading: 'Why there is a trade-off',
        body: ['A straight line barely changes between samples, so its variance is low, but it misses curves, so its bias is high. A very wiggly curve fits any shape, so its bias is low, but it chases each sample\'s noise, so its variance is high. Error is lowest somewhere in between.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'MATCH',
        q: 'A straight-line model fitted to a clearly curved relationship mostly suffers from…',
        options: ['High variance', 'High bias', 'Data leakage', 'Pure noise'],
        answer: 1,
        why: "It's too simple to bend with the data, so it's wrong in the same way every time. That is bias.",
      },
    ],
    explain: {
      prompt: 'In one sentence: why does averaging many trees help?',
      model: "Each deep tree is jumpy, with high variance, and averaging many of them cancels much of that jumpiness without adding bias.",
      check: 'Averaging reduces variance.',
    },
    detail: {
      mechanics: 'Expected error splits into three parts that add up. Bias squared is being consistently wrong. Variance is changing a lot with the data. Noise is the part nothing can remove. That\'s the formula below.',
      purpose: 'It explains why simple models and complex models fail in different ways.',
      steps: ['Simple models: high bias, low variance.', 'Complex models: low bias, high variance.', 'Pick the complexity where the validation error is lowest.'],
      choices: ['To reduce variance: more data, averaging models, or regularisation.', 'To reduce bias: better features, a more flexible model, or boosting.'],
      tradeoffs: ['Lowering one usually raises the other, until you hit the floor set by noise.'],
      practice: ["If your model's training and validation scores are both poor, look at bias. If they're far apart, look at variance."],
    },
  },

  regularisation: {
    hook: 'A budget on how complicated an explanation may be',
    oneLiner: 'A budget on how complicated the model is allowed to be.',
    plain: [
      "Regularisation adds a charge for complexity to the loss. Now the model has to balance fitting the data against keeping its weights small. It can't bend itself into knots to fit the noise, because that would cost too much.",
      "There are two common types. L2, also called ridge, shrinks all the weights smoothly towards zero. L1, also called lasso, can push some weights to exactly zero, which effectively drops those features. A setting called λ (lambda) decides how strict the budget is.",
    ],
    useWhen: ['You have many features and not much data.', 'Closely related features are making the weights jump around.'],
    watchOut: [
      '**Rescale features first.** The charge treats every weight the same, so features on bigger scales would be treated unfairly.',
      '**Too strict a budget makes the model underfit.** Tune λ with cross-validation.',
    ],
    notWhen: ['You have huge amounts of data and a simple model. The charge barely matters then.'],
    inWork: '`alpha` in scikit-learn\'s Ridge and Lasso, `reg_lambda` in XGBoost and weight decay in neural networks are all regularisation.',
    formulaExplain: {
      fit: 'The usual loss: how wrong the model is, such as its squared error.',
      pen: 'The complexity being charged for. For L2, square each weight and add them. For L1, add up the weights\' sizes instead.',
      lam: 'λ, how strict the budget is. A bigger λ forces a simpler model.',
      plus: 'Adding the two makes the model balance fitting the data against staying simple.',
      l: 'The total loss that training now tries to make small.',
    },
    tryIt: {
      setup: [
        { label: 'WEIGHTS', value: '3, −2, 1', role: 'param' },
        { label: 'λ', value: '0.1', role: 'hyper' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['Weights 2 and −1, with λ = 0.5.', 'L2 charge: square the weights to get 4 and 1, add them to get 5, then multiply by λ: 0.5 × 5 = 2.5.', 'L1 charge: add the sizes of the weights, 2 + 1 = 3, then multiply by λ: 0.5 × 3 = 1.5.'],
        result: 'L2 charge 2.5 and L1 charge 1.5',
      },
      yourTurn: {
        prompt: 'Now weights 3, −2 and 1, with λ = 0.1.',
        fields: [
          { label: 'L2 penalty = λ Σw² =', answer: 1.4, tolerance: 0.01, role: 'param' },
          { label: 'L1 penalty = λ Σ|w| =', answer: 0.6, tolerance: 0.01, role: 'param' },
        ],
        hints: ['Squares: 9 + 4 + 1 = 14. Multiply by 0.1.', 'Sizes: 3 + 2 + 1 = 6. Multiply by 0.1.'],
        solution: 'L2: 0.1 × 14 = 1.4. L1: 0.1 × 6 = 0.6.',
        success: 'L2 charges the big weight, 3, the most. L1 charges every unit of weight the same, which is why it can push small weights all the way to zero.',
      },
    },
    prove: [
      {
        heading: 'Why L1 makes exact zeros',
        body: [
          'Under L1, a weight always pays the same charge per unit, however small it gets. So there is a steady pull towards zero.',
          "A feature that only helps a little can't pay its way against that pull, so its weight ends up at exactly zero. Under L2, the charge fades away as a weight gets small, so weights shrink but rarely hit zero.",
        ],
      },
      {
        heading: 'The Bayesian view',
        body: ["L2 regularisation is the same as starting with a prior belief that weights are probably small and bell-shaped around zero. L1 matches a prior with a sharper peak at zero. λ sets how strongly you hold that belief."],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'CHOOSE',
        q: 'You have 500 features and suspect most are useless. Which regularisation helps pick out the useful ones?',
        options: ['L2 (ridge)', 'L1 (lasso)', 'No regularisation', 'Dropout'],
        answer: 1,
        why: "L1 pushes many weights to exactly zero, which drops those features and leaves the useful ones.",
      },
    ],
    explain: {
      prompt: 'In one sentence: how does regularisation reduce overfitting?',
      model: 'It adds a charge for large weights, so the model only becomes complex where the data strongly justifies it.',
      check: 'A charge for complexity.',
    },
    detail: {
      mechanics: 'Add a charge to the loss: total loss = how wrong the model is + λ × the size of its weights. That\'s the formula below. The model then only uses large weights when they really improve the fit.',
      purpose: 'It prevents overfitting by limiting how complicated the model can become.',
      steps: ['Rescale the features.', 'Choose L1, L2 or a mix.', 'Tune λ with cross-validation.', 'Check which weights shrank or dropped to zero.'],
      choices: ['L2 shrinks all weights smoothly. L1 drops some features entirely. A mix of the two is called elastic net.'],
      tradeoffs: ['Too strict and the model underfits. Too loose and it overfits.'],
      practice: ["In scikit-learn's logistic regression, the setting C works the other way round to λ: a smaller C means stricter regularisation."],
    },
  },

  'curse-dimensionality': {
    hook: 'Finding a friend in a corridor, a field, or a tower block',
    oneLiner: 'With many features, everything ends up far from everything else.',
    plain: [
      "Finding a friend in a corridor is easy, because there is only one direction to look. In a field it is harder, and in a multi-storey tower block harder still. Each extra dimension multiplies the space, so the same amount of data gets spread thinner and thinner.",
      "With lots of features, almost every point ends up near an edge, and the distances between points all start to look the same. Methods that rely on finding \"nearby\" points, like nearest neighbours and clustering, struggle as a result.",
    ],
    useWhen: ['You are deciding whether to cut down the number of features before using a distance-based method.'],
    watchOut: ["**Adding features isn't free.** Each one needs more data to support it."],
    notWhen: ['The features are highly redundant, so the data really lives in far fewer dimensions.'],
    inWork: 'This is why PCA or embeddings often come before nearest neighbours or clustering.',
    tryIt: {
      setup: [{ label: 'UNIT CUBE', value: 'keep the middle 90% of each side' }],
      worked: {
        title: 'Worked example',
        steps: ['On a line, the middle 90% is 90% of the line.', 'In 3 dimensions, a point is in the middle only if it is in the middle 90% along all three directions.', 'So the middle part is 0.9 × 0.9 × 0.9 ≈ 0.73 of the cube.', 'The other 27% is near an edge somewhere.'],
        result: '90% of a line, but only 73% of a cube',
      },
      yourTurn: {
        prompt: 'Now in more dimensions.',
        fields: [
          { label: '2 dimensions: share of the square that’s "central" =', answer: 0.81 },
          { label: '10 dimensions: share ≈', answer: 0.349, tolerance: 0.002 },
        ],
        hints: ['0.9 × 0.9.', 'Multiply 0.9 by itself 10 times.'],
        solution: '2 dimensions: 0.81. 10 dimensions: about 0.35, so 65% of the space is near an edge.',
        success: 'Space with many dimensions is mostly edges. Intuitions from 2D and 3D mislead.',
      },
    },
    prove: [
      {
        heading: 'Neighbourhoods have to get huge',
        body: [
          'To include the nearest 10% of points spread evenly in a cube, how wide does the neighbourhood need to be?',
          'In 1 dimension, 10% of the width. In 10 dimensions, about 79% of the width along every direction. In 100 dimensions, about 98%. A "local" neighbourhood ends up covering nearly everything.',
        ],
      },
      {
        heading: 'Distances stop meaning much',
        body: ['With lots of dimensions, the distance to your nearest point and to your farthest point become nearly the same. When everything is roughly equally far away, "nearest" stops being useful.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'WHY',
        q: 'Why does nearest neighbours often get worse with hundreds of features?',
        options: ['It becomes too slow to run', 'The distances to all points become similar, so "nearest" means little', "It can't handle numerical features", 'It stops overfitting'],
        answer: 1,
        why: 'With many dimensions, the nearest and farthest points end up at similar distances, so the neighbours stop being genuinely similar.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what is the curse of dimensionality?',
      model: 'As you add dimensions, the space grows so quickly that the data becomes sparse and distances lose their meaning.',
      check: 'Sparse data, or distances losing meaning.',
    },
    detail: {
      mechanics: 'Every extra feature multiplies the size of the space, so the data gets spread thinly and every point ends up far from every other. Distances stop telling near from far, and models need far more data.',
      purpose: 'It explains why adding features can make things worse, especially for distance-based methods.',
      choices: ['Keep only the useful features, squash many features into a few with PCA or embeddings, or use models that cope with many features, such as regularised regression or trees.'],
      tradeoffs: ['Cutting dimensions loses some information, but keeping them all invites overfitting.'],
      evaluate: ['Watch the validation score as you add features. If it stops improving or drops, you have too many.'],
      practice: ['Text and yes/no category data have huge numbers of dimensions, but most values are zero, which some methods handle well.'],
    },
  },

  'no-free-lunch': {
    hook: 'Every tool suits some jobs and not others',
    oneLiner: 'No model wins everywhere.',
    plain: [
      "A hammer is great for nails and useless for screws. Learning methods are similar. Each one makes built-in assumptions, called its inductive bias. Linear models assume effects add up in straight lines. Trees assume things change at thresholds. Image models assume that nearby pixels belong together.",
      "A method wins when its assumptions match the problem. So try a few sensible approaches, and use what you know about the data to guide your choice.",
    ],
    useWhen: ['You are choosing models for a new problem.'],
    watchOut: ['**Blanket rules fail eventually.** "Boosting always wins" is true often, but not always.'],
    notWhen: ["You already have a well-tested approach for exactly this kind of data. There's no need to search again from scratch."],
    inWork: 'Boosted trees for tables, transformers for text and convolutional networks for images each match the structure of their data.',
    prove: [
      {
        heading: 'The theorem in plain words',
        body: ['If you averaged over every possible problem, including ones where the labels are pure nonsense, every learning method would do equally well. Any advantage a method has on some problems is paid for on others.'],
      },
      {
        heading: "Why that doesn't make machine learning hopeless",
        body: ["Real problems aren't random. Similar inputs usually have similar outputs, effects are often smooth, and pictures have local structure. Methods whose assumptions match those patterns win on the problems we actually care about."],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'Why do convolutional networks work so well on images?',
        options: ['Because they are very large', 'Their assumption that nearby pixels belong together matches how images work', 'Because they are the newest type of model', 'Because images have few features'],
        answer: 1,
        why: "A good built-in assumption matches the structure of the data. In images, what matters is usually made of nearby pixels.",
      },
    ],
    explain: {
      prompt: 'In one sentence: what is inductive bias?',
      model: 'It is the set of built-in assumptions a learning method makes about which patterns are likely.',
      check: 'Built-in assumptions.',
    },
    detail: {
      mechanics: 'Averaged over every possible problem, no learning method beats any other. Each model wins only because its built-in assumptions, such as smoothness, straight lines or local structure, match the problem.',
      purpose: 'It is why you should try several kinds of model, and match their assumptions to your data.',
      steps: ['Start with a simple baseline.', 'Try a few kinds of model with different assumptions.', 'Compare them all on the same validation data.'],
      tradeoffs: ['Trying many models takes time, and the more you try, the more likely one wins on the validation set by luck.'],
      practice: ['On tables of data, gradient-boosted trees are a strong default. On images and text, neural networks usually win.'],
    },
  },

  'distribution-shift': {
    hook: 'A self-driving car trained only on sunny roads',
    oneLiner: "When the world your model meets isn't the world it learned from.",
    plain: [
      "A self-driving car trained only on sunny roads meets snow. A cancellation model trained before a price rise meets customers after it. In both cases, the patterns the model learned may no longer hold. This is called distribution shift.",
      "It comes in two main kinds. Sometimes the inputs change, such as new kinds of users signing up. Sometimes the relationship itself changes, so the same kind of user now behaves differently.",
    ],
    useWhen: ['You are putting a model into use that will run for months.', 'You want to explain a sudden drop in a live model\'s performance.'],
    watchOut: [
      "**Models fail silently.** They don't announce that they are out of their depth.",
      '**Check whether a change is just a normal cycle,** such as seasonality, before calling it a shift.',
    ],
    notWhen: ['The model is retrained regularly on fresh data and watched closely.'],
    inWork: 'Monitoring the inputs and live results of a model catches shift early.',
    prove: [
      {
        heading: 'When only the inputs change',
        body: [
          "If your new users are twice as likely to be on mobile as your training users, but mobile users still behave the same way, you can reweight. Count each mobile row in the training data twice as much.",
          "That makes the training data look like today's users. A simple way to find the right weights is to train a model to tell old data from new data.",
        ],
      },
      {
        heading: 'When behaviour itself changes',
        body: ["If the same kind of user now behaves differently, old labels are partly wrong for today. Reweighting can't fix that. Only newer data with up-to-date outcomes can."],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'DIAGNOSE',
        q: 'A recommender trained on UK users is launched in Brazil and performs poorly. What is the most likely cause?',
        options: ['Overfitting to the training data', 'Distribution shift: different users, tastes and catalogue', 'Not enough training data', 'The wrong loss function'],
        answer: 1,
        why: 'The patterns it learned come from a different population, with different tastes and different titles available.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what is distribution shift?',
      model: 'It is when the data a model sees in real use differs from the data it was trained on, so what it learned may no longer apply.',
      check: 'Live data differs from training data.',
    },
    detail: {
      mechanics: 'A model learns patterns from its training data. If the inputs change, or the link between inputs and outcomes changes, its accuracy drops even though nothing in the model changed.',
      purpose: 'It helps you recognise when a model no longer fits the world it is being used in.',
      steps: ['Compare the inputs in training with the inputs in live use.', 'Track performance on recent data whose outcomes you now know.', 'Retrain or redesign when the shift is real.'],
      choices: ['Retrain on a schedule, give recent data more weight, or add features that capture the change.'],
      tradeoffs: ['Retraining often adapts faster, but risks chasing noise.'],
      evaluate: ['A score called the population stability index measures how much each input has moved.'],
      practice: ['Big shifts come from new markets, price changes, redesigns and world events. Always test on the most recent period, not a random sample.'],
    },
  },
};
