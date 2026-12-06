import type { TryIt } from '../../engine/types.ts';

// Try it for the concepts in the maths, statistics and core ML sections that didn't have one yet.
// Numbers where the idea is a calculation, pick-one questions where the skill is a judgement call.
export const batchA: Record<string, TryIt> = {
  'distribution-shape': {
    setup: [{ label: 'HOUSE PRICES (£100k)', value: '3, 4, 4, 5, 24' }],
    worked: {
      title: 'Worked example',
      steps: ['Prices 1, 2, 2, 3, 12. Mean = 20 ÷ 5 = 4.', 'Sorted, the middle one is 2, so the median is 2.', 'The mean sits well above the median: one big value is dragging it up.'],
      result: 'mean 4 > median 2 → right-skewed',
    },
    yourTurn: {
      prompt: 'Prices of 3, 4, 4, 5 and 24 (in £100k).',
      fields: [
        { label: 'mean =', answer: 8, role: 'hyper' },
        { label: 'median =', answer: 4, role: 'gradient' },
        { label: 'the shape is', answer: 2, choices: ['Left-skewed (long tail to the left)', 'Balanced', 'Right-skewed (long tail to the right)'] },
      ],
      hints: ['Add them up (40) and divide by 5.', 'Sort them and take the middle (third) value.', 'Which is bigger, the mean or the median? The tail is on that side.'],
      solution: 'Mean = 40 ÷ 5 = 8. Median = 4. The mean is double the median because of the 24, so the data is right-skewed.',
      success: 'One mansion doubled the mean. For skewed data like this, quote the median.',
    },
  },
  'visualising-data': {
    setup: [{ label: 'SHOP A', value: '48, 50, 52, 50' }, { label: 'SHOP B', value: '10, 90, 20, 80' }],
    worked: {
      title: 'Worked example',
      steps: ['Shop A averages (48 + 50 + 52 + 50) ÷ 4 = 50.', 'Shop B averages (10 + 90 + 20 + 80) ÷ 4 = 50.', 'Same mean, but a plot shows A is steady and B swings wildly.'],
      result: 'same average, completely different shops',
    },
    yourTurn: {
      prompt: 'Shop C sold 50, 50, 50, 50 and 200 on five days.',
      fields: [
        { label: 'mean =', answer: 80, role: 'hyper' },
        { label: 'median =', answer: 50, role: 'gradient' },
        { label: 'a plot would show', answer: 0, choices: ['One day far above the rest', 'A steady upward trend', 'Two separate groups of days'] },
      ],
      hints: ['400 ÷ 5.', 'Sort them and take the middle value.', 'Picture the five dots on a chart.'],
      solution: 'Mean = 400 ÷ 5 = 80, median = 50. A plot shows four identical days and one outlier at 200.',
      success: 'The mean of 80 describes no real day. One glance at a chart tells you why.',
    },
  },
  'frequentist-vs-bayesian': {
    setup: [{ label: 'BELIEF BEFORE', value: 'like 5 heads, 5 tails', role: 'hyper' }, { label: 'DATA', value: '7 heads in 10', role: 'param' }],
    note: 'A Bayesian adds the data to what they believed before. A frequentist uses the data alone.',
    worked: {
      title: 'Worked example',
      steps: ['Before: a belief worth 2 heads and 2 tails. Data: 3 heads in 4 flips.', 'Frequentist estimate: 3 ÷ 4 = 0.75.', 'Bayesian estimate: (2 + 3) ÷ (4 + 4) = 0.625, pulled towards a fair coin.'],
      result: 'frequentist 0.75, Bayesian 0.625',
    },
    yourTurn: {
      prompt: 'Belief worth 5 heads and 5 tails. Then 7 heads in 10 flips.',
      fields: [
        { label: 'frequentist estimate =', answer: 0.7, tolerance: 0.01, role: 'param' },
        { label: 'Bayesian estimate =', answer: 0.6, tolerance: 0.01, role: 'hyper' },
      ],
      hints: ['Heads ÷ flips, data only.', '(5 + 7) ÷ (10 + 10).'],
      solution: 'Frequentist: 7 ÷ 10 = 0.7. Bayesian: 12 ÷ 20 = 0.6.',
      success: 'With more data, the two estimates move closer together. The prior matters most when data is scarce.',
    },
  },
  'precision-recall': {
    setup: [{ label: 'TRUE POSITIVES', value: '30', role: 'gradient' }, { label: 'FALSE POSITIVES', value: '30', role: 'op' }, { label: 'FALSE NEGATIVES', value: '10', role: 'op' }],
    worked: {
      title: 'Worked example',
      steps: ['TP 40, FP 10, FN 40.', 'Precision = 40 ÷ (40 + 10) = 0.8.', 'Recall = 40 ÷ (40 + 40) = 0.5.'],
      result: 'precision 0.8, recall 0.5',
    },
    yourTurn: {
      prompt: 'A fraud flag catches 30 real frauds, wrongly flags 30 honest customers and misses 10 frauds.',
      fields: [
        { label: 'precision =', answer: 0.5, tolerance: 0.01, role: 'param' },
        { label: 'recall =', answer: 0.75, tolerance: 0.01, role: 'param' },
        { label: 'F1 =', answer: 0.6, tolerance: 0.01, role: 'hyper' },
      ],
      hints: ['TP ÷ (TP + FP).', 'TP ÷ (TP + FN).', '2 × P × R ÷ (P + R).'],
      solution: 'Precision = 30 ÷ 60 = 0.5. Recall = 30 ÷ 40 = 0.75. F1 = 2 × 0.5 × 0.75 ÷ 1.25 = 0.6.',
      success: 'It catches most fraud, but half its flags are honest customers. Whether that’s OK depends on what each mistake costs.',
    },
  },
  'data-leakage': {
    setup: [{ label: 'PREDICTING', value: 'who cancels next month' }],
    worked: {
      title: 'Worked example',
      steps: ['"Support calls last month" is known before the prediction is made. Fine.', '"Refund issued" only happens after someone cancels. The model would be peeking at the answer.'],
      result: 'ask of every feature: would I know this at prediction time?',
    },
    yourTurn: {
      prompt: 'Spot the leaks.',
      fields: [
        { label: 'which feature leaks?', answer: 2, choices: ['Months subscribed', 'Genres watched last week', 'Cancellation reason from the exit survey', 'Device type'] },
        { label: 'you scaled all the data before splitting it. Is that a leak?', answer: 1, choices: ['No, scaling is harmless', 'Yes, the test rows shaped the training data'] },
      ],
      hints: ['Which one can only exist after the customer has cancelled?', 'The scaling used averages that included the test rows.'],
      solution: 'The exit survey only exists after cancelling, so it leaks the answer. Scaling before splitting lets the test rows influence training: split first, then scale.',
      success: 'Leaks make practice scores look brilliant and real ones disappoint. Split first, and check every feature’s timing.',
    },
  },
  'sample-spaces': {
    setup: [{ label: 'ROLL', value: 'two dice' }, { label: 'EQUALLY LIKELY', value: '36 ordered pairs' }],
    worked: {
      title: 'Worked example',
      steps: ['A total of 7: (1,6) (2,5) (3,4) (4,3) (5,2) (6,1). That’s 6 pairs.', 'Chance = 6 ÷ 36 ≈ 0.167.'],
      result: 'P(total 7) ≈ 0.167',
    },
    yourTurn: {
      prompt: 'A total of 8.',
      fields: [
        { label: 'number of pairs =', answer: 5, role: 'param' },
        { label: 'chance ≈', answer: 0.139, tolerance: 0.005, role: 'hyper' },
      ],
      hints: ['Start with (2,6) and work along. (1,7) isn’t possible.', 'Pairs ÷ 36.'],
      solution: '(2,6) (3,5) (4,4) (5,3) (6,2): 5 pairs. 5 ÷ 36 ≈ 0.139.',
      success: 'Seven is the most likely total because it has the most pairs. Count the equally likely outcomes, not the totals.',
    },
  },
  'bayesian-networks': {
    setup: [{ label: 'RAIN', value: '30% of mornings', role: 'param' }, { label: 'WET IF RAIN', value: '90%', role: 'hyper' }],
    worked: {
      title: 'Worked example',
      steps: ['Rain on 20% of mornings. If it rains, the grass is wet 90% of the time.', 'Rain and wet grass: 0.2 × 0.9 = 0.18.'],
      result: 'P(rain and wet) = 0.18',
    },
    yourTurn: {
      prompt: 'Rain on 30% of mornings, wet 90% of the time when it rains.',
      fields: [
        { label: 'P(rain and wet) =', answer: 0.27, tolerance: 0.005, role: 'param' },
        { label: 'the grass is wet, then you learn it definitely rained. Belief the sprinkler was on…', answer: 1, choices: ['Goes up', 'Goes down', 'Stays the same'] },
      ],
      hints: ['Multiply along the arrow: 0.3 × 0.9.', 'Does the sprinkler still need to explain the wet grass?'],
      solution: '0.3 × 0.9 = 0.27. The rain already explains the wet grass, so the sprinkler becomes less likely. That’s called explaining away.',
      success: 'Learning one cause makes the other less needed. The network updates every belief at once.',
    },
  },
  'random-variables': {
    setup: [{ label: 'GOALS', value: '0, 1, 2, …' }, { label: 'MINUTES TO 1ST GOAL', value: '23.7, 61.2, …' }],
    worked: {
      title: 'Worked example',
      steps: ['Goals are whole numbers, so they’re discrete: each value has its own chance.', 'Minutes can be any value, so they’re continuous: you ask for chances over ranges.'],
      result: 'countable → discrete, measured → continuous',
    },
    yourTurn: {
      prompt: 'Classify, then finish the table.',
      fields: [
        { label: 'complaints received today', answer: 0, choices: ['Discrete', 'Continuous'] },
        { label: 'time a visitor spends on the site', answer: 1, choices: ['Discrete', 'Continuous'] },
        { label: 'P(0) = 0.2, P(1) = 0.5, P(2) = ?', answer: 0.3, tolerance: 0.005, role: 'param' },
      ],
      hints: ['Can you have 2.5 complaints?', 'Could it be 3 minutes 41.2 seconds?', 'The chances must add up to 1.'],
      solution: 'Complaints are counted: discrete. Time is measured: continuous. P(2) = 1 − 0.2 − 0.5 = 0.3.',
      success: 'Counts are discrete, measurements are continuous, and a discrete table always sums to 1.',
    },
  },
  'multivariate-normal': {
    setup: [{ label: 'HEIGHT', value: 'sd 10 cm' }, { label: 'WEIGHT', value: 'sd 12 kg' }, { label: 'CORRELATION', value: '0.6', role: 'param' }],
    worked: {
      title: 'Worked example',
      steps: ['Covariance = correlation × sd₁ × sd₂.', 'Correlation 0.5, sds 4 and 6: 0.5 × 4 × 6 = 12.'],
      result: 'covariance = 12',
    },
    yourTurn: {
      prompt: 'Height sd 10, weight sd 12, correlation 0.6.',
      fields: [
        { label: 'covariance =', answer: 72, role: 'param' },
        { label: 'the oval of dots tilts…', answer: 0, choices: ['Up to the right', 'Down to the right', 'Not at all'] },
      ],
      hints: ['0.6 × 10 × 12.', 'Positive covariance: taller goes with heavier.'],
      solution: '0.6 × 10 × 12 = 72. It’s positive, so the ellipse tilts up to the right.',
      success: 'The covariance sets the tilt. Zero would give an oval lined up with the axes.',
    },
  },
  rank: {
    setup: [{ label: 'COLUMNS', value: 'cost £, cost p, discount, cost after discount' }],
    worked: {
      title: 'Worked example',
      steps: ['Height in cm, height in inches, weight.', 'Inches = cm ÷ 2.54, so it adds nothing new.', 'Two columns carry new information.'],
      result: 'rank = 2',
    },
    yourTurn: {
      prompt: 'Cost in pounds, cost in pence, discount, and cost after discount (cost − discount).',
      fields: [
        { label: 'rank =', answer: 2, role: 'param' },
        { label: 'columns you could drop =', answer: 2 },
      ],
      hints: ['Pence = 100 × pounds. After-discount = cost − discount.', '4 columns, but how many are really new?'],
      solution: 'Only cost and discount are new. Pence and after-discount can be built from them, so rank = 2 and two columns can go.',
      success: 'A regression given all four couldn’t share credit between them. Drop the copies.',
    },
  },
  svd: {
    setup: [{ label: 'LAYER STRENGTHS', value: '10, 5, 2, 1', role: 'param' }],
    note: 'How much of the table a layer explains goes with its strength squared.',
    worked: {
      title: 'Worked example',
      steps: ['Strengths 6, 3, 1. Squares 36, 9, 1, total 46.', 'Keep only the first layer: 36 ÷ 46 ≈ 0.78.'],
      result: 'one layer keeps about 78%',
    },
    yourTurn: {
      prompt: 'Strengths 10, 5, 2 and 1.',
      fields: [
        { label: 'share kept by the top 2 ≈', answer: 0.96, tolerance: 0.01, role: 'param' },
        { label: 'layers needed for at least 99% =', answer: 3 },
      ],
      hints: ['Squares 100, 25, 4, 1. (100 + 25) ÷ 130.', 'Top 3: 129 ÷ 130.'],
      solution: 'Top 2: 125 ÷ 130 ≈ 0.96. Top 3: 129 ÷ 130 ≈ 0.992, so 3 layers pass 99%.',
      success: 'Two layers hold almost everything. That’s why a big table squashes down so well.',
    },
  },
  convexity: {
    setup: [{ label: 'LOSS', value: '(x − 5)² + 2', role: 'param' }],
    worked: {
      title: 'Worked example',
      steps: ['Loss (x − 3)² is a bowl.', 'The squared part is never negative, so the lowest point is where it’s 0: x = 3.', 'From any start, rolling downhill ends there.'],
      result: 'minimum at x = 3, loss 0',
    },
    yourTurn: {
      prompt: 'Loss (x − 5)² + 2.',
      fields: [
        { label: 'minimum at x =', answer: 5, role: 'gradient' },
        { label: 'lowest loss =', answer: 2, role: 'param' },
        { label: 'two training runs of a neural network end at different losses. Why?', answer: 0, choices: ['Its loss is bumpy, with many dips', 'Convex losses always do this', 'The learning rate was zero'] },
      ],
      hints: ['When is (x − 5)² zero?', 'Put that x back in.', 'Bowl or egg box?'],
      solution: 'x = 5, where the loss is 0 + 2 = 2. A neural network’s loss is an egg box, so different starts can land in different dips.',
      success: 'Bowls have one answer. Egg boxes have many good-enough ones.',
    },
  },
  dags: {
    setup: [{ label: 'SEEN TOGETHER', value: 'ice-cream sales and drownings' }],
    worked: {
      title: 'Worked example',
      steps: ['Coffee drinkers have more heart disease.', 'Smoking causes both coffee drinking and heart disease.', 'Smoking is a confounder: control for it.'],
      result: 'confounder → control for it',
    },
    yourTurn: {
      prompt: 'Draw the arrows in your head.',
      fields: [
        { label: 'the confounder is', answer: 0, choices: ['Hot weather', 'Swimming lessons', 'Ice-cream prices'] },
        { label: 'among hospital patients, two diseases look negatively linked. "Being in hospital" is', answer: 1, choices: ['A confounder', 'A collider', 'Irrelevant'] },
      ],
      hints: ['What makes people buy ice cream and also go swimming?', 'Either disease can put you in hospital, so hospital is caused by both.'],
      solution: 'Hot weather drives both, so it’s a confounder. Hospital stays are caused by both diseases, so it’s a collider: looking only inside hospital creates a false link.',
      success: 'Control for confounders, never for colliders. The diagram tells you which is which.',
    },
  },
  'content-based': {
    setup: [{ label: 'USER LIKED', value: 'comedy, action, family' }, { label: 'X', value: 'comedy, action' }, { label: 'Y', value: 'romance, family' }, { label: 'Z', value: 'comedy, action, family' }],
    worked: {
      title: 'Worked example',
      steps: ['The user liked a comedy romance.', 'Film A is a comedy romance: 2 tags match. Film B is action: 0 match.', 'Recommend A.'],
      result: 'more shared tags → more similar',
    },
    yourTurn: {
      prompt: 'Which new title should go first?',
      fields: [
        { label: 'tags Z shares with the user =', answer: 3, role: 'param' },
        { label: 'recommend', answer: 2, choices: ['X', 'Y', 'Z'] },
      ],
      hints: ['Count the overlap between Z and comedy, action, family.', 'Pick the one with the biggest overlap.'],
      solution: 'X shares 2, Y shares 1, Z shares all 3. Recommend Z.',
      success: 'Z could be released today with no viewing history at all. That’s the content-based advantage.',
    },
  },
  'what-is-learning': {
    setup: [{ label: 'EXAMPLES', value: '1 h → 15 km, 3 h → 45 km' }],
    worked: {
      title: 'Worked example',
      steps: ['Flats: 50 m² sold for £150k, 100 m² for £300k.', 'The rule hiding in the examples: £3k per m².', 'A new 80 m² flat: 80 × 3 = £240k.'],
      result: 'rule from examples, used on something new',
    },
    yourTurn: {
      prompt: 'A cyclist rode 15 km in 1 hour and 45 km in 3 hours.',
      fields: [
        { label: 'predicted km in 4 hours =', answer: 60, role: 'param' },
        { label: '99% right on its training examples, 60% on new ones. What went wrong?', answer: 0, choices: ['It memorised instead of generalising', 'It needs more passes over the same examples', 'Nothing, 99% is great'] },
      ],
      hints: ['15 km per hour × 4.', 'The point is doing well on new examples.'],
      solution: '15 × 4 = 60 km. A big gap between training and new data means it memorised the examples rather than learning the rule.',
      success: 'Learning means doing well on examples you’ve never seen. That’s generalisation.',
    },
  },
  'learning-types': {
    setup: [{ label: 'TYPES', value: 'supervised · unsupervised · reinforcement' }],
    worked: {
      title: 'Worked example',
      steps: ['A spam filter learns from emails already marked spam or not.', 'The answers are attached, so it’s supervised.'],
      result: 'labels attached → supervised',
    },
    yourTurn: {
      prompt: 'Which kind of learning?',
      fields: [
        { label: 'predict who will cancel, from past customers who did or didn’t', answer: 0, choices: ['Supervised', 'Unsupervised', 'Reinforcement'] },
        { label: 'find natural groups of viewers, with no labels', answer: 1, choices: ['Supervised', 'Unsupervised', 'Reinforcement'] },
        { label: 'a robot learning to walk by earning points for not falling', answer: 2, choices: ['Supervised', 'Unsupervised', 'Reinforcement'] },
      ],
      hints: ['Are the answers attached?', 'Is anyone telling it the right groups?', 'Trial, error and reward.'],
      solution: 'Cancelling: labelled, so supervised. Viewer groups: no labels, so unsupervised. Walking robot: rewards, so reinforcement.',
      success: 'Most business machine learning is the first kind.',
    },
  },
  'features-labels': {
    setup: [{ label: 'MODEL', value: 'price = 100 + 50 × bedrooms (£k)', role: 'param' }],
    worked: {
      title: 'Worked example',
      steps: ['Rule: cancel risk = 0.5 − 0.02 × months subscribed.', 'A 10-month subscriber: 0.5 − 0.2 = 0.3.'],
      result: 'features in, prediction out',
    },
    yourTurn: {
      prompt: 'A model predicts house prices from the number of bedrooms.',
      fields: [
        { label: 'predicted price for 3 bedrooms (£k) =', answer: 250, role: 'param' },
        { label: 'the label here is', answer: 0, choices: ['The price it sold for', 'The number of bedrooms', 'The postcode'] },
      ],
      hints: ['100 + 50 × 3.', 'The label is what you’re trying to predict.'],
      solution: '100 + 150 = £250k. Price is the label. Bedrooms and postcode are features.',
      success: 'Features go in, the label comes out. The model is the rule in between.',
    },
  },
  'bias-variance': {
    setup: [{ label: 'NOISE', value: '1' }, { label: 'MODEL A', value: 'bias 3, variance 1', role: 'hyper' }, { label: 'MODEL B', value: 'bias 1, variance 6', role: 'gradient' }],
    worked: {
      title: 'Worked example',
      steps: ['Error = bias² + variance + noise.', 'Bias 2, variance 3, noise 1: 4 + 3 + 1 = 8.'],
      result: 'error = 8',
    },
    yourTurn: {
      prompt: 'Compare the two models.',
      fields: [
        { label: 'error of A =', answer: 11, role: 'hyper' },
        { label: 'error of B =', answer: 8, role: 'gradient' },
        { label: 'better model', answer: 1, choices: ['A, the steady one', 'B, the jumpy one'] },
      ],
      hints: ['3² + 1 + 1.', '1² + 6 + 1.', 'Lower error wins.'],
      solution: 'A: 9 + 1 + 1 = 11. B: 1 + 6 + 1 = 8. B is better here, despite scattering more.',
      success: 'Bias is squared, so a consistent miss can cost more than scatter. The best model balances both.',
    },
  },
  'no-free-lunch': {
    setup: [{ label: 'TOOLS', value: 'linear model · tree · image model' }],
    worked: {
      title: 'Worked example',
      steps: ['House prices rise steadily with size.', 'A straight-line effect matches a linear model’s built-in assumption.'],
      result: 'match the method to the shape of the problem',
    },
    yourTurn: {
      prompt: 'Pick the method whose assumptions fit.',
      fields: [
        { label: 'cancelling jumps sharply after 30 days without logging in', answer: 1, choices: ['Linear model', 'Decision tree', 'Image model'] },
        { label: 'spotting damaged parcels in photos', answer: 2, choices: ['Linear model', 'Decision tree', 'Image model'] },
      ],
      hints: ['A sudden jump at a threshold.', 'Nearby pixels belong together.'],
      solution: 'A threshold effect suits a tree. Photos suit an image model, which assumes nearby pixels belong together.',
      success: 'No method wins everywhere. The one whose assumptions match the problem does.',
    },
  },
  'distribution-shift': {
    setup: [{ label: 'BEFORE', value: '90% accurate' }, { label: 'AFTER PRICE RISE', value: '72% accurate' }],
    worked: {
      title: 'Worked example',
      steps: ['A car trained on sunny roads meets snow.', 'The inputs look different from training: the inputs have shifted.'],
      result: 'new kinds of input → input shift',
    },
    yourTurn: {
      prompt: 'Name the change.',
      fields: [
        { label: 'accuracy drop (points) =', answer: 18, role: 'op' },
        { label: 'same kind of customers, but now they cancel twice as often', answer: 1, choices: ['The inputs changed', 'The relationship changed'] },
        { label: 'a campaign brings in lots of students, who rarely signed up before', answer: 0, choices: ['The inputs changed', 'The relationship changed'] },
      ],
      hints: ['90 − 72.', 'Same people, different behaviour.', 'Different people arriving.'],
      solution: '18 points. Same customers behaving differently is a changed relationship. New kinds of customers is changed inputs.',
      success: 'Both need watching. Monitor the inputs and the accuracy after every big change.',
    },
  },
};
