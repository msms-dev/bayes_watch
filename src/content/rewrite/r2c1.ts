import type { Rewrite } from './types.ts';

/** Layer 2C, part 1: random variables and distributions, rewritten in the app's voice (docs/voice.md). */
export const r2c1: Record<string, Rewrite> = {
  'random-variables': {
    notWhen: [],
    hook: 'Goals in a match, or minutes until the first goal',
    oneLiner: 'A number whose value depends on chance.',
    plain: [
      "Before a football match, you don't know how many goals there will be, or how many minutes until the first one. Each is a number that depends on chance, which is what a random variable is.",
      "The two are different kinds, though. Goals come in whole numbers, 0, 1, 2 and so on, so they are discrete. Minutes until the first goal can be any value, like 23.7, so they are continuous. Discrete ones have a chance for each value. Continuous ones spread their chance smoothly over a range, so you ask about ranges instead of exact values.",
    ],
    useWhen: ['You are choosing a model. Counts, yes/no outcomes, times and amounts each suit different shapes.'],
    watchOut: ['**Treating counts as smooth numbers, or the other way round, can give silly predictions** like −0.3 goals.'],
    inWork: 'The number of sessions a user has is discrete. Their watch time is continuous.',
    prove: [
      {
        heading: 'Turning outcomes into numbers',
        body: [
          'Flip two coins and count the heads. The outcomes are HH, HT, TH and TT, each with chance ¼.',
          'Counting heads turns them into numbers: 0 heads has chance ¼, 1 head has chance ½ (HT or TH), and 2 heads has chance ¼. That list of values and chances is the distribution of the random variable.',
        ],
      },
      {
        heading: 'Doing maths on it changes things',
        body: [
          "If you square the number of heads, you get a new random variable. Its average is 0 × ¼ + 1 × ½ + 4 × ¼ = 1.5.",
          "But the average number of heads is 1, and 1 squared is 1. So the average of the squares isn't the square of the average. That difference turns out to be exactly the variance.",
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'Which of these is a continuous random variable?',
        options: ['The number of logins today', "Minutes until a user's next visit", 'The number of titles watched this week', 'Whether a user cancels this month'],
        answer: 1,
        why: 'Time can take any value, like 37.2 minutes. The others are whole-number counts or yes/no outcomes.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what is the difference between discrete and continuous random variables?',
      model: 'Discrete ones take separate, countable values, while continuous ones can take any value in a range.',
      check: 'Countable values versus any value.',
    },
    detail: {
      mechanics: 'A random variable gives a number to each possible outcome of something uncertain. Discrete ones take countable values, like number of streams. Continuous ones can take any value in a range, like watch time, so their chances come from areas under a curve.',
      purpose: 'It turns an uncertain quantity into something precise you can calculate with.',
      steps: ['Say exactly what is being measured.', 'Decide whether it is discrete or continuous.', 'Describe which values are possible and how likely each is.'],
      choices: ['Counts usually suit shapes like the binomial or Poisson. Measurements usually suit smooth curves like the normal.'],
      tradeoffs: ['Treating large counts as continuous is usually fine. For small counts it gives poor answers.'],
      practice: ['Every number on a dashboard is a random variable in this sense. Run the same week again and it would come out slightly different.'],
    },
  },

  'pmf-pdf-cdf': {
    hook: 'Bars for a dice roll, a smooth curve for heights',
    oneLiner: 'Three ways to describe how likely each value is.',
    plain: [
      "For a dice roll, you can draw a bar for each face showing its chance, 1/6 each. That is a PMF, short for probability mass function. For something smooth like height, you draw a curve instead, where the area under it over a range is the chance of landing in that range. That is a PDF, a probability density function.",
      'The third view is the CDF, the cumulative distribution function. It gives the chance of being at most a value, so it climbs from 0 to 1. For a die, the chance of rolling 2 or less is 2/6. The median is where the CDF reaches 0.5.',
    ],
    useWhen: ['You are reading any chart of a distribution.', 'You want percentiles, or "the chance of at most x".'],
    watchOut: ["**The height of a smooth curve isn't a probability.** It can even go above 1. Only areas under it are probabilities."],
    notWhen: ['You only need one summary number, like an average or a rate.'],
    inWork: 'A promise like "95% of pages load in under 2 seconds" is read straight off a CDF.',
    formulaExplain: {
      p: 'The chance of being at most x: all the probability up to and including x.',
      f: 'The CDF. It starts at 0 on the far left and climbs to 1 on the far right.',
      ab: 'The chance of landing in a range, above a and up to b.',
      diff: 'Everything up to b, minus everything up to a, leaves just the range in between.',
    },
    tryIt: {
      setup: [{ label: 'FAIR DIE', value: '1 to 6' }],
      worked: {
        title: 'Worked example',
        steps: ['F(2) means the chance of rolling 2 or less. That covers 1 and 2, so 2 ÷ 6 ≈ 0.33.', 'For a range, subtract two of these. The chance of rolling more than 1 but at most 3 is F(3) − F(1).', 'F(3) = 3/6 and F(1) = 1/6, so the range has chance 2/6 ≈ 0.33. That matches counting the faces 2 and 3.'],
        result: 'F(2) ≈ 0.33, and P(1 < X ≤ 3) ≈ 0.33',
      },
      yourTurn: {
        prompt: 'A fair die again.',
        fields: [
          { label: 'F(4) =', answer: 0.667, tolerance: 0.01, role: 'param' },
          { label: 'P(2 < X ≤ 5) =', answer: 0.5, role: 'gradient' },
        ],
        hints: ['Rolling 4 or less covers four faces out of six.', 'Work out F(5) − F(2): 5/6 − 2/6.'],
        solution: 'F(4) = 4/6 ≈ 0.67. P(2 < X ≤ 5) = 3/6 = 0.5, which is the faces 3, 4 and 5.',
        success: 'Percentiles, service levels and p-values are all read off a CDF in exactly this way.',
      },
    },
    prove: [
      {
        heading: 'A CDF is a running total',
        body: [
          'For a die, add up the bars as you move right. After 1 you have 1/6, after 2 you have 2/6, and by 6 you have the whole 1.',
          'For a smooth curve, the running total is the area under the curve so far. Either way, the CDF answers "what share is at or below this value?"',
        ],
      },
      {
        heading: 'Why a curve can go above 1',
        body: [
          'Imagine a value that is equally likely to land anywhere between 0 and 0.5. The total area under its curve must be 1, and the curve is only 0.5 wide, so it has to be 2 high.',
          'That is fine, because the height is never used as a probability on its own. Only areas are.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'The CDF of page load time at 2 seconds is 0.9. What does that mean?',
        options: ['10% of pages load in exactly 2 seconds', '90% of loads take 2 seconds or less', 'The average load time is 2 seconds', 'The slowest 90% take over 2 seconds'],
        answer: 1,
        why: 'The CDF at a value is the chance of being at or below it. So 90% of loads finish within 2 seconds, and 10% take longer.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what does a CDF tell you?',
      model: 'For each value, it tells you the chance of being at or below that value.',
      check: 'At most x.',
    },
    detail: {
      mechanics: 'A PMF gives the chance of each exact value, for things you count. A PDF is a curve whose area gives the chance, for smooth measurements. The CDF gives the chance of being at most x, so the chance of a range is one CDF value minus another. That\'s the formula below.',
      purpose: 'They are three views of the same distribution, each suited to different questions.',
      steps: ['For "exactly x" with counted data, read the bar.', 'For "at most x", read the CDF.', 'For "between a and b", work out the CDF at b minus the CDF at a.'],
      choices: ['Plot the curve to see the shape. Plot the CDF to read off percentiles or compare two groups.'],
      tradeoffs: ["Histograms change shape depending on how wide the bars are. CDFs don't have that problem."],
      practice: ['Comparing two CDFs on one chart is a clean way to compare two groups, such as load times before and after a release.'],
    },
  },

  'expected-value': {
    hook: 'What a raffle ticket is worth on average',
    oneLiner: 'The average result of a gamble or decision, if you could repeat it many times.',
    plain: [
      "A raffle sells 1,000 tickets at £2 each and gives away £1,000 in prizes. On average, each ticket wins back £1, so a ticket is worth £1 − £2 = −£1. That average is the expected value. To get it, multiply each outcome by its chance and add them up.",
      "It turns uncertain choices into numbers you can compare. Is a retention offer worth sending? Work out the expected saving, take away the cost, and see if what is left is positive.",
    ],
    useWhen: ['You are comparing decisions with uncertain outcomes, such as offers, thresholds or bets.', 'You want to set a threshold from costs and benefits.'],
    watchOut: [
      '**It ignores risk.** Two choices with the same expected value can have very different worst cases.',
      "**It's about the long run.** If you only get one go, the average can be a poor guide.",
    ],
    notWhen: ['The worst case would be a disaster that you must avoid whatever the average says.'],
    inWork: 'Choosing the threshold for a churn model compares the cost of an offer with the value it saves, which is an expected-value calculation.',
    formulaExplain: {
      x: 'What you get in each outcome, such as winning £10 or losing £6.',
      p: 'How likely that outcome is.',
      sum: 'Multiply each outcome by its chance, then add them all up.',
      e: 'The expected value: the average result per go, over many goes.',
    },
    tryIt: {
      setup: [{ label: 'RAFFLE', value: '1,000 tickets at £2; prizes £500 + 5 × £100' }],
      worked: {
        title: 'Worked example',
        steps: ['A bet: 50% chance to win £4, 50% chance to lose £2.', 'Expected value: 0.5 × 4 + 0.5 × (−2) = 2 − 1 = £1. On average you gain £1 per bet.', 'An offer: it costs £3 and keeps a customer worth £40 in 5% of cases.', 'Expected value: 0.05 × 40 − 3 = 2 − 3 = −£1. On average the offer loses £1 per customer.'],
        result: 'the bet is worth +£1, the offer −£1',
      },
      yourTurn: {
        prompt: 'Work out two more decisions.',
        fields: [
          { label: 'Bet: 50% win £10, 50% lose £6 → EV (£) =', answer: 2 },
          { label: 'Offer costs £5, saves a £60 customer 10% of the time → EV (£) =', answer: 1 },
        ],
        hints: ['0.5 × 10 + 0.5 × (−6).', 'Expected saving: 0.1 × 60. Then take off the £5 cost.'],
        solution: 'Bet: 5 − 3 = £2. Offer: 6 − 5 = £1 per customer, so it is worth sending, just.',
        success: 'Expected value turns "should we?" into a number you can compare.',
      },
    },
    prove: [
      {
        heading: 'Why it is the long-run average',
        body: [
          'Play the £4-or-−£2 bet 1,000 times. You will win about 500 times and lose about 500 times.',
          'That is about 500 × £4 − 500 × £2 = £1,000 in total, or £1 per bet. The expected value predicts this average without playing at all.',
          '$ E[X] = Σ x × P(x)',
          'Here x is each outcome, P(x) is its chance, and Σ means add them up.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'DECIDE',
        q: 'A retention offer costs £8. It keeps a customer worth £50 in 10% of cases. Should you send it to everyone?',
        options: ['Yes, the expected value is +£42', 'No, the expected value is −£3', 'Yes, the expected value is +£5', "It doesn't matter, the costs balance out"],
        answer: 1,
        why: '0.1 × £50 − £8 = −£3. On average you lose money, unless you can target customers who are more likely to be saved.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what is expected value?',
      model: 'It is the average result per go over many repeats, found by multiplying each outcome by its chance and adding them up.',
      check: 'Mention weighting outcomes by their chances.',
    },
    detail: {
      mechanics: 'Multiply each possible outcome by its chance, then add the results. The total is the expected value, the average result over many goes. That\'s the formula below.',
      purpose: 'It puts one number on the value of an uncertain decision.',
      steps: ['List the possible outcomes and what each is worth.', 'Give each a chance, making sure they add up to 1.', 'Multiply and add.'],
      choices: ['For decisions you repeat often, expected value is the right guide. For big one-off decisions, also look at the worst case.'],
      tradeoffs: ['A positive expected value can still lose money most of the time, if the wins are rare and big.'],
      practice: ['Expected revenue from a user is the chance they buy times what they would spend.'],
    },
  },

  'variance-rv': {
    hook: 'How an insurer spreads its risk',
    oneLiner: 'How much a random result swings, and why averaging calms it down.',
    plain: [
      "One show's revenue might swing by £10k either way. Two unrelated shows together swing more in total, but not twice as much, because their ups and downs partly cancel. Variance, the average squared distance from the expected value, captures this. For unrelated things, variances simply add.",
      "Averaging works the other way. When you average several unrelated results, their errors partly cancel, so the average swings less than any one of them. Average 4 of them and the spread halves. Average 100 and it shrinks to a tenth. This is why bigger samples and groups of models are more reliable.",
    ],
    useWhen: ['You want to know how much a total or an average could swing.', 'You want to understand why bigger samples and combining models reduce noise.'],
    watchOut: [
      "**Related results don't cancel.** Averaging five copies of the same model gains you nothing.",
      "**It's slow.** To halve the noise you need four times as much data.",
    ],
    notWhen: ['The results are strongly linked to each other.'],
    inWork: 'Margins of error in A/B tests and the strength of random forests both come from this effect.',
    formulaExplain: {
      s: 'σ, how much a single result varies.',
      n: 'How many unrelated results you average. It is the square root that matters, so 4 times the data halves the spread.',
      div: 'Ups and downs partly cancel when you average, which shrinks the spread.',
      avg: 'How much the average itself varies. This is called the standard error.',
    },
    tryIt: {
      setup: [{ label: 'EACH SHOW', value: 'revenue sd £10k, independent', role: 'gradient' }],
      worked: {
        title: 'Worked example',
        steps: ['Two unrelated things, each with a spread (standard deviation) of 3. Square them to get variances: 9 and 9.', 'Variances add: 9 + 9 = 18. The spread of the total is √18 ≈ 4.24.', 'Averaging is different. Nine unrelated models each have an error spread of 6.', 'The spread of their average is 6 ÷ √9 = 6 ÷ 3 = 2.'],
        result: 'total spread ≈ 4.24, average spread = 2',
      },
      yourTurn: {
        prompt: 'Now each show has a spread of £10k. Then try averaging some models.',
        fields: [
          { label: 'sd of the total of 2 shows (£k) ≈', answer: 14.14, tolerance: 0.02 },
          { label: 'Average of 4 independent models, each error sd 2 → sd =', answer: 1, role: 'param' },
        ],
        hints: ['Variances 100 and 100 add to 200. Take the square root.', 'Divide 2 by √4.'],
        solution: 'Total: √200 ≈ 14.14. Average: 2 ÷ 2 = 1.',
        success: 'Totals get noisier, but averages get calmer. Both come from variances adding up.',
      },
    },
    prove: [
      {
        heading: 'Why the square root appears',
        body: [
          'Add up 4 unrelated values, each with variance σ². The variances add, so the total has variance 4σ².',
          'The average is the total divided by 4. Dividing a value by 4 divides its variance by 4 × 4 = 16. So the average has variance 4σ² ÷ 16 = σ² ÷ 4.',
          'Take the square root to get the spread: σ ÷ 2. In general, averaging n values gives a spread of σ ÷ √n.',
        ],
      },
      {
        heading: 'Shifting and stretching',
        body: ['Adding £5 to every value moves them all equally, so the spread doesn\'t change. Doubling every value doubles every distance from the middle, so the standard deviation doubles and the variance goes up four times.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'You average 5 models that all make the same mistakes. How much does the error spread shrink?',
        options: ['By a factor of √5', 'By a factor of 5', 'Hardly at all', 'It grows'],
        answer: 2,
        why: 'Averaging only helps when the errors are unrelated, so they can cancel. Identical mistakes never cancel out.',
      },
    ],
    explain: {
      prompt: 'In one sentence: why does averaging reduce noise?',
      model: 'Unrelated ups and downs partly cancel out, so the average varies less than any single value, by a factor of the square root of how many you average.',
      check: 'Mention cancelling and the results being unrelated.',
    },
    detail: {
      mechanics: 'Variance is the average squared distance from the expected value. When you average n unrelated values, the spread of the average is σ ÷ √n. That\'s the formula below.',
      purpose: 'It measures how much an uncertain result swings, and how much averaging calms it down.',
      steps: ['Find each value\'s distance from the average, square it, and average those squares.', 'Take the square root to get the standard deviation.', 'For an average of n values, divide that by √n.'],
      choices: ['Use the standard deviation to describe individuals. Use the standard error, the spread of an average, to describe an estimate.'],
      assumptions: ['The √n rule needs the values to be unrelated. Several rows from the same user reduce noise much less.'],
      practice: ['Planning how big a test needs to be is built on σ ÷ √n.'],
    },
  },

  'linearity-expectation': {
    hook: 'Counting expected matches without listing every case',
    oneLiner: 'The average of a total is the total of the averages. Always.',
    plain: [
      "If campaign A expects 200 sign-ups and campaign B expects 300, together they expect 500. That sounds obvious, but the surprising part is that it stays true even when the two are linked, for example if they reach some of the same people.",
      "This makes hard-looking questions easy. Shuffle a playlist of 50 songs. How many do you expect to stay in their original slot? Each song has a 1 in 50 chance, and there are 50 songs, so you expect exactly 1. It is 1 for any length of playlist.",
    ],
    useWhen: ['You want an expected total: revenue across products, matches, or hits across campaigns.'],
    watchOut: ["**Spreads don't add this simply.** For the variance of a total, you also need to know how the parts are related."],
    notWhen: ['You need the full range of possible totals, not just the average.'],
    inWork: "Expected weekly revenue is the sum of each title's expected revenue.",
    formulaExplain: {
      x: 'The expected value of the first quantity.',
      y: 'The expected value of the second quantity.',
      plus: 'They always add, even when X and Y are related.',
      e: 'The expected value of the total. You can split any hard total into easy pieces this way.',
    },
    tryIt: {
      setup: [
        { label: 'CAMPAIGN 1', value: '200' },
        { label: 'CAMPAIGN 2', value: '300' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['Two campaigns expect 200 and 300 sign-ups. The expected total is 200 + 300 = 500.', 'Now a playlist of 10 songs, shuffled. Each song lands back in its original slot with chance 1/10.', 'Treat each song as a count of 1 if it stays and 0 if it moves. Each one is expected to contribute 1/10.', 'Add the 10 songs: 10 × 1/10 = 1 song expected to stay put.'],
        result: '500 sign-ups, and 1 song in its original slot',
      },
      yourTurn: {
        prompt: 'Three campaigns expect 100, 250 and 150 sign-ups. Separately, a playlist of 50 songs is shuffled, so each song has a 1/50 chance of staying in its slot.',
        fields: [
          { label: 'expected total sign-ups =', answer: 500, role: 'param' },
          { label: 'expected songs in their original slot =', answer: 1, role: 'param' },
        ],
        hints: ['Add the three: 100 + 250 + 150.', 'Each of the 50 songs contributes 1/50: 50 × 1/50.'],
        solution: '500 sign-ups. Exactly 1 song on average, whatever the length of the playlist.',
        success: 'The playlist question looks hard, but with this rule it is a single line.',
      },
    },
    prove: [
      {
        heading: 'Why it works even when things are linked',
        body: [
          'Take two dice that are glued together so they always show the same number. They are completely linked.',
          'Each die still averages 3.5. Their total is always double one die, so it averages 7, which is 3.5 + 3.5.',
          'The link changes how spread out the total is, but not its average. Averages add up whatever the link.',
        ],
      },
      {
        heading: 'The 0-or-1 trick',
        body: ['To count how many things happen, give each one a 1 if it happens and a 0 if not. Each one\'s average is just its chance of happening. Adding those chances gives the expected count, with no need to work out how they affect each other.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'Five campaigns each expect 200 sign-ups, and some of them reach the same people. What is the expected total?',
        options: ['200', '1,000', "It depends on how much they overlap", '5'],
        answer: 1,
        why: 'Expected values add up whatever the overlap. The overlap would change how much the total could vary, not its average.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what does linearity of expectation say?',
      model: 'The expected value of a total equals the sum of the expected values of its parts, even when the parts are related.',
      check: 'Expected values add up.',
    },
    detail: {
      mechanics: 'The expected value of a total is the expected value of each part, added together. That stays true even when the parts are linked. That\'s the formula below. So you can split a complicated total into easy pieces.',
      purpose: 'It makes the average of a complicated total easy to work out.',
      steps: ['Write the total as a sum of simple pieces, often 1-if-it-happens and 0-if-not.', "Find each piece's expected value.", 'Add them up.'],
      tradeoffs: ['It only works for averages. The spread of a total also depends on how the pieces are related.'],
      practice: ["The expected number of clicks is the sum of each user's chance of clicking."],
    },
  },

  covariance: {
    hook: 'Two shares that tend to move together',
    oneLiner: 'Whether two uncertain quantities tend to move together.',
    plain: [
      "Covariance is positive when two things tend to be above their averages at the same time, like ice cream and sunscreen sales. It is negative when one tends to be high while the other is low, like umbrella and sunglasses sales. Divide it by both standard deviations and you get the correlation, which runs from −1 to 1.",
      "It matters for totals. Two things that rise and fall together make a total that swings more. Two that offset each other make a steadier total. That is the whole idea behind spreading your risk.",
    ],
    useWhen: ['You are combining risks or revenues.', 'You want to understand features that move together.'],
    watchOut: ["**Covariance depends on units.** Change pounds to pence and it gets 100 times bigger. Correlation doesn't have this problem."],
    notWhen: ['You want to compare how strongly different pairs are linked. Use correlation instead.'],
    inWork: 'Working out how much total viewing could swing needs the covariances between titles.',
    formulaExplain: {
      x: 'How much X spreads on its own.',
      y: 'How much Y spreads on its own.',
      c: 'Twice the covariance. It is positive when they rise together, which adds spread, and negative when they offset, which removes it.',
      v: 'The variance of the total. It only equals the two variances added when the covariance is zero.',
    },
    tryIt: {
      setup: [
        { label: 'Var X', value: '4', role: 'hyper' },
        { label: 'Var Y', value: '9', role: 'hyper' },
        { label: 'Cov', value: '0', role: 'gradient' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['Variance of X is 4 and variance of Y is 9.', 'If they are unrelated, the covariance is 0, so the total has variance 4 + 9 + 0 = 13.', 'If they tend to rise together with covariance 1, add twice that: 4 + 9 + 2 × 1 = 15.', 'A positive covariance makes the total swing more.'],
        result: 'variance 13 when unrelated, 15 with covariance 1',
      },
      yourTurn: {
        prompt: 'Still Var X = 4 and Var Y = 9. Work out the variance of the total when the covariance is −2, then when it is +3.',
        fields: [
          { label: 'with Cov = −2 =', answer: 9, role: 'param' },
          { label: 'with Cov = +3 =', answer: 19, role: 'param' },
        ],
        hints: ['4 + 9 + 2 × (−2).', '4 + 9 + 2 × 3.'],
        solution: 'With −2: 13 − 4 = 9. With +3: 13 + 6 = 19.',
        success: 'Things that offset each other make a steadier total. That is why spreading risk works.',
      },
    },
    prove: [
      {
        heading: 'What covariance measures',
        body: [
          "For each pair of values, take how far X is from its average and how far Y is from its average, and multiply them. If both are above or both below, the product is positive. If one is above and one below, it's negative.",
          'The covariance is the average of those products. Mostly positive products mean the two move together.',
        ],
      },
      {
        heading: 'Why it appears in the variance of a total',
        body: [
          "The total's distance from its average is X's distance plus Y's distance. Squaring that gives X's squared distance, plus Y's squared distance, plus twice the two distances multiplied together.",
          'Averaging each part gives the variance of X, the variance of Y, and twice the covariance.',
          '$ Var(X + Y) = Var X + Var Y + 2 Cov(X, Y)',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: "Two titles' weekly views have a negative covariance. What happens to the variance of their total?",
        options: ['It is bigger than the two variances added', 'It is smaller than the two variances added', 'It equals the two variances added', 'It becomes zero'],
        answer: 1,
        why: 'The variance of a total includes twice the covariance. A negative covariance pulls it down, because one title tends to be up when the other is down.',
      },
    ],
    explain: {
      prompt: 'In one sentence: how is correlation related to covariance?',
      model: 'Correlation is the covariance divided by both standard deviations, which removes the units and puts it on a scale from −1 to 1.',
      check: 'Covariance rescaled.',
    },
    detail: {
      mechanics: 'When you add two uncertain things, the variance of the total is the variance of each plus twice their covariance. That\'s the formula below. Things that rise together make the total swing more, and things that offset make it steadier.',
      purpose: 'It measures whether two uncertain quantities move together, and how that affects their total.',
      steps: ['For each pair, multiply the two distances from their averages.', 'Average those products to get the covariance.', 'Divide by both standard deviations to get the correlation.'],
      choices: ['Covariance keeps the units, which makes it hard to compare across pairs. Correlation is unit-free, from −1 to 1.'],
      tradeoffs: ['It only picks up straight-line links.'],
      practice: ['Combining revenue streams that offset each other reduces overall risk.'],
    },
  },

  binomial: {
    hook: 'Penalty kicks: how many goals out of ten?',
    oneLiner: 'How many successes in a fixed number of yes/no tries.',
    plain: [
      "A player scores a penalty 80% of the time. One penalty is a single yes/no try. Take 10 penalties, each with the same 80% chance and each unaffected by the others, and the number scored follows a binomial distribution.",
      'On average they score n × p = 10 × 0.8 = 8. But any number from 0 to 10 is possible, and the binomial says how likely each one is. With more tries, the shape of those chances looks more and more like a bell curve.',
    ],
    useWhen: ['You are counting conversions, clicks or completions out of a known number of tries.', 'You are modelling the outcome of an A/B test on a rate.'],
    watchOut: [
      "**People differ.** If each user has their own chance, the counts spread out more than the binomial predicts.",
      "**Repeated tries by the same person aren't independent.**",
    ],
    notWhen: ["There's no fixed number of tries, like calls per hour. The Poisson suits that better."],
    inWork: 'Conversions out of visitors in an A/B test are modelled as binomial.',
    formulaExplain: {
      c: 'The number of different orders the k successes could come in.',
      p: 'The chance of the k successes: p multiplied by itself k times.',
      q: 'The chance that the other n − k tries all fail.',
      pk: 'The chance of exactly k successes out of n.',
    },
    tryIt: {
      setup: [{ label: 'PENALTIES', value: 'n = 10, p = 0.8', role: 'hyper' }],
      worked: {
        title: 'Worked example',
        steps: ['Four fair coin flips: n = 4, p = 0.5. Expected heads: 4 × 0.5 = 2.', 'Exactly 2 heads: first count the orders. HHTT, HTHT, HTTH, THHT, THTH and TTHH make 6.', 'Each order has chance 0.5 × 0.5 × 0.5 × 0.5 = 1/16.', 'So the chance of exactly 2 heads is 6 × 1/16 = 0.375.'],
        result: 'expected 2 heads, and P(exactly 2) = 0.375',
      },
      yourTurn: {
        prompt: 'Now five fair coin flips: n = 5 and p = 0.5.',
        fields: [
          { label: 'expected heads =', answer: 2.5 },
          { label: 'P(exactly 3 heads) ≈', answer: 0.3125, tolerance: 0.002, role: 'param' },
        ],
        hints: ['Multiply n by p.', 'There are 10 orders with 3 heads in 5 flips, and each has chance 1/32.'],
        solution: 'Expected heads: 5 × 0.5 = 2.5. Exactly 3: 10 × 1/32 = 0.3125.',
        success: 'Count the orders, then multiply by the chance of each one. That is the whole formula.',
      },
    },
    prove: [
      {
        heading: 'Count the orders, then multiply',
        body: [
          'A player scores 70% of penalties and takes 5. What is the chance of exactly 3 goals?',
          'One particular order, such as goal, goal, goal, miss, miss, has chance 0.7 × 0.7 × 0.7 × 0.3 × 0.3 ≈ 0.031. There are 10 different orders with 3 goals and 2 misses.',
          'So the chance is 10 × 0.031 ≈ 0.309. In general:',
          '$ P(k) = C(n, k) × pᵏ × (1 − p)ⁿ⁻ᵏ',
        ],
      },
      {
        heading: 'Why the average is n × p',
        body: ['Each try adds a 1 for a success and a 0 for a failure, and its average is p. Averages add up, so n tries average n × p.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'CHOOSE',
        q: 'Which of these is a binomial count?',
        options: ['Minutes watched per session', 'How many of the 1,000 users shown a banner click it', 'Calls to support per hour', "A user's age"],
        answer: 1,
        why: 'There is a fixed number of tries, 1,000, and each is a yes/no click with the same chance. Calls per hour have no fixed number of tries.',
      },
    ],
    explain: {
      prompt: 'In one sentence: when is a count binomial?',
      model: 'When it counts successes in a fixed number of independent yes/no tries that all share the same chance of success.',
      check: 'A fixed number of tries, independent, the same chance.',
    },
    detail: {
      mechanics: 'For exactly k successes in n tries, count the orders they could come in, then multiply by the chance of k successes and the chance of the remaining failures. That\'s the formula below.',
      purpose: 'It describes how many successes you get in a fixed number of independent yes/no tries.',
      steps: ['Check: a fixed number of tries, two outcomes, the same chance each time, and no try affecting another.', 'Put n, k and p into the formula.', 'For "at least k", add up the chances from k upwards, or take the rest away from 1.'],
      choices: ['When n is large, a bell curve with average n × p is a good shortcut.'],
      evaluate: ['The spread should be about n × p × (1 − p). If your real counts spread much more, people differ in their chances.'],
      practice: ['In Python, `scipy.stats.binom.pmf(k, n, p)` gives the chance of exactly k.'],
    },
  },

  geometric: {
    hook: 'Attempts until the first success',
    oneLiner: 'How many tries until the first success?',
    plain: [
      "Each reminder email converts a trial user with a 20% chance. How many reminders until they convert? It might be the first, or the tenth. The number of tries until the first success follows a geometric distribution, and on average it takes 1 ÷ p tries, which here is 1 ÷ 0.2 = 5.",
      "A close relative, the negative binomial, counts tries until several successes. It is also often used for counts that are more spread out than simpler models expect.",
    ],
    useWhen: ['You are modelling visits until a purchase, or attempts until a success.', 'Your counts vary much more than expected.'],
    watchOut: ["**People differ.** Real waiting times are usually more spread out than one shared chance would suggest."],
    notWhen: ['The chance of success changes in a steady way with each try, such as people getting tired of reminders.'],
    inWork: 'Modelling how many sessions it takes before someone first subscribes.',
    formulaExplain: {
      p: 'The chance of success on any one try. It is the same every time.',
      fail: 'The chance of failing a try, which is 1 − p.',
      pow: 'Every try before try k must fail, so that chance is multiplied k − 1 times.',
      pk: 'The chance that the first success comes exactly on try k. On average, it takes 1 ÷ p tries.',
    },
    tryIt: {
      setup: [{ label: 'p', value: '0.5', role: 'hyper' }],
      worked: {
        title: 'Worked example',
        steps: ['Each try succeeds half the time, p = 0.5.', 'Average tries until the first success: 1 ÷ 0.5 = 2.', 'First success on try 2 means fail once, then succeed: 0.5 × 0.5 = 0.25.'],
        result: 'average 2 tries, and P(first success on try 2) = 0.25',
      },
      yourTurn: {
        prompt: 'Each reminder converts a trial user with chance 0.25.',
        fields: [
          { label: 'expected reminders to first conversion =', answer: 4, role: 'param' },
          { label: 'P(first conversion on reminder 2) =', answer: 0.1875, tolerance: 0.011, role: 'param' },
        ],
        hints: ['Divide 1 by 0.25.', 'The first reminder fails (chance 0.75), then the second works (chance 0.25).'],
        solution: 'Average: 1 ÷ 0.25 = 4 reminders. First conversion on reminder 2: 0.75 × 0.25 ≈ 0.19.',
        success: 'The single most likely outcome is still the first try, even though the average is 4.',
      },
    },
    prove: [
      {
        heading: 'Why the average is 1 ÷ p',
        body: [
          'With p = 0.25, picture 100 users. About 25 convert on the first reminder.',
          'The other 75 are back where they started, needing another round. Each round, a quarter of those left convert.',
          'Following this through, the average works out to 4 reminders, which is 1 ÷ 0.25. A neater way to see it: on average, one success comes along every 1 ÷ p tries.',
        ],
      },
      {
        heading: 'Past failures change nothing',
        body: ["If someone has ignored 5 reminders, the chance the next one works is still 0.25. Failures don't make a success \"due\". This is called being memoryless."],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'A free trial converts 10% of the time per reminder. On average, how many reminders until the first conversion?',
        options: ['1', '5', '10', '100'],
        answer: 2,
        why: 'The average number of tries is 1 ÷ p = 1 ÷ 0.1 = 10.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what is the average of a geometric distribution?',
      model: 'It is one divided by the chance of success on each try.',
      check: '1 ÷ p.',
    },
    detail: {
      mechanics: 'For the first success to come on try k, the k − 1 tries before it must fail, each with chance 1 − p, and then one must succeed, with chance p. Multiply these together. That\'s the formula below.',
      purpose: 'It models how long until something happens, counted in attempts.',
      steps: ['Find the chance of success on one try, p.', 'Multiply (1 − p) by itself k − 1 times, then by p.', 'For the average, work out 1 ÷ p.'],
      choices: ['Use the geometric for the first success. Use the negative binomial for the third, fifth or any later success.'],
      tradeoffs: ['It assumes the chance stays the same every try, but real people often change with each reminder.'],
      practice: ['The negative binomial is a go-to choice when counts vary more than a Poisson model expects.'],
    },
  },

  poisson: {
    hook: 'Calls per hour, or goals per match',
    oneLiner: 'Counts of events in a stretch of time, with no fixed maximum.',
    plain: [
      "A support line gets 4 calls an hour on average. Some hours get 2, some get 7, and now and then one gets none. When events happen independently at a steady average rate like this, the count in each hour follows a Poisson distribution.",
      "One number, λ (lambda), the average count per period, sets the whole shape. It sets the average and also how much the counts vary. If your real counts vary far more than their average, something else is going on, such as events arriving in bursts.",
    ],
    useWhen: ['You are modelling counts like support tickets, errors or purchases per day.', 'You want to spot unusual spikes compared with the normal rate.'],
    watchOut: [
      "**Real counts often vary more than a Poisson expects.** If the spread is much bigger than the average, try a negative binomial.",
      '**Rates change.** Weekends and launches change λ, so build those in.',
    ],
    notWhen: ["There's a fixed number of tries, which suits the binomial, or events arrive in clusters."],
    inWork: 'Poisson regression is the standard model for counts.',
    formulaExplain: {
      l: 'λ is the average count per period. Raising it to the power k makes big counts more likely when λ is big.',
      e: 'The chance of no events at all. It shrinks quickly as λ grows.',
      div: 'Dividing by k! corrects for the fact that the order of events doesn\'t matter.',
      pk: 'The chance of exactly k events in one period.',
    },
    tryIt: {
      setup: [{ label: 'CALLS', value: 'λ = 4 per hour', role: 'hyper' }],
      note: 'Useful values: e⁻² ≈ 0.135 and e⁻⁴ ≈ 0.018.',
      worked: {
        title: 'Worked example',
        steps: ['With λ = 4 calls an hour, the chance of no calls is e⁻⁴ ≈ 0.018.', 'The chance of exactly 2 calls is 4² × e⁻⁴ ÷ 2!.', 'That is 16 × 0.018 ÷ 2 ≈ 0.147. (2! means 2 × 1.)'],
        result: 'P(0 calls) ≈ 0.018, P(2 calls) ≈ 0.147',
      },
      yourTurn: {
        prompt: 'A quieter line averages λ = 2 calls an hour.',
        fields: [
          { label: 'P(0 calls) ≈', answer: 0.135, tolerance: 0.002 },
          { label: 'P(exactly 2 calls) ≈', answer: 0.271, tolerance: 0.002 },
        ],
        hints: ['The chance of none is e⁻². It is in the note above.', 'Work out 2² × e⁻² ÷ 2! = 4 × 0.135 ÷ 2.'],
        solution: 'P(0) ≈ 0.135. P(2) = 4 × 0.135 ÷ 2 ≈ 0.271.',
        success: 'One number, the average rate, gives you the chance of every possible count.',
      },
    },
    prove: [
      {
        heading: 'Where it comes from',
        body: [
          'Split an hour into 3,600 seconds. In each second there is a tiny chance of a call, 4 ÷ 3,600, and seconds don\'t affect each other.',
          'Counting calls is then a binomial with 3,600 tries and a tiny chance each time. As you split time into ever smaller pieces, that binomial settles into the Poisson formula.',
        ],
      },
      {
        heading: 'Average and spread are the same',
        body: ["For a Poisson, the variance equals the average, both λ. So if calls average 4 an hour, their variance should be about 4. If your data shows an average of 5 but a variance of 40, the events are clumping together and a Poisson isn't the right model."],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'DIAGNOSE',
        q: 'Daily app crashes average 5, but their variance is 40. Is a Poisson model a good fit?',
        options: ['Yes, because the counts are whole numbers', 'No, the counts are far too spread out, so try a negative binomial', 'Only if you look at weekdays separately', 'Yes, but only for days with fewer than 5 crashes'],
        answer: 1,
        why: "A Poisson's variance equals its average. A variance 8 times the average means crashes are clumping together.",
      },
    ],
    explain: {
      prompt: 'In one sentence: what does λ mean in a Poisson model?',
      model: 'It is the average number of events per period, and it also sets how much the counts vary.',
      check: 'The average rate per period.',
    },
    detail: {
      mechanics: 'If events happen independently at an average rate λ, the chance of exactly k events uses three pieces: λ raised to the power k, the chance of no events e⁻λ, and k! to remove the effect of order. That\'s the formula below.',
      purpose: 'It describes counts of events in a fixed period when there is no fixed maximum.',
      steps: ['Estimate λ, the average count per period.', 'Put k and λ into the formula.', 'For "k or more", add up the chances below k and take that away from 1.'],
      choices: ['Use a Poisson when the variance is close to the average. Use a negative binomial when counts are more spread out, which is common in real data.'],
      evaluate: ['Compare the variance of your counts with their average. They should be similar.'],
      assumptions: ['Events must not trigger each other, and the rate must stay steady within each period.'],
      practice: ['Poisson regression predicts counts, such as tickets per day, from other information like day of week.'],
    },
  },
};
