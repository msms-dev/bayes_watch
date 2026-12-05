import type { Rewrite } from './types.ts';

/** Layer 2D: big ideas in probability, rewritten in the app's voice (docs/voice.md). */
export const r2d: Record<string, Rewrite> = {
  'law-large-numbers': {
    hook: 'The casino always wins in the long run',
    oneLiner: 'Averages settle down as you collect more data.',
    plain: [
      "Flip a fair coin 10 times and you might easily get 7 heads, which is 70%. Flip it 10,000 times and you will be very close to 50%. The more independent tries you average, the closer the average gets to the true value.",
      "That is why a casino always wins over a year, even though it loses plenty of single bets. It is also why small samples produce extreme results that big samples don't.",
    ],
    useWhen: ['You want to judge whether a metric has had enough data to settle down.', 'You want to explain why the smallest segments show the most extreme rates.'],
    watchOut: [
      "**Streaks don't get \"corrected\".** After 5 heads in a row, tails isn't due. The streak just gets diluted by all the flips that follow.",
      '**Lopsided data with huge outliers settles very slowly.**',
    ],
    notWhen: ['The thing you are measuring keeps changing, so there is no single true value to settle on.'],
    inWork: 'It is why the smallest stores, titles or segments tend to sit at both the top and bottom of every league table.',
    formulaExplain: {
      s: 'σ: how much a single value varies.',
      n: 'The square root of the sample size. The error shrinks with the square root, not with n itself.',
      div: 'Dividing by √n: more data, smaller error.',
      e: 'The typical error of the average. To halve it, you need four times the data.',
    },
    tryIt: {
      setup: [
        { label: 'σ', value: '20', role: 'hyper' },
        { label: 'n', value: '25', role: 'gradient' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['Single values vary by σ = 20, and you average n = 25 of them.', 'The square root of 25 is 5.', 'The typical error of the average is 20 ÷ 5 = 4.', 'With 100 values instead, it would be 20 ÷ 10 = 2.'],
        result: 'typical error 4 with 25 values, 2 with 100',
      },
      yourTurn: {
        prompt: 'Session length varies by σ = 10 minutes.',
        fields: [
          { label: 'typical error with n = 100 =', answer: 1, role: 'param' },
          { label: 'with n = 400 =', answer: 0.5, role: 'param' },
        ],
        hints: ['The square root of 100 is 10. Divide 10 by it.', 'The square root of 400 is 20.'],
        solution: 'With 100 sessions: 10 ÷ 10 = 1 minute. With 400: 10 ÷ 20 = 0.5 minutes.',
        success: 'Four times the data buys half the error. Precision gets expensive quickly.',
      },
    },
    prove: [
      {
        heading: 'Watch the error shrink',
        body: [
          'Flip a fair coin 10 times. A result of 70% heads happens quite often, about 1 time in 6.',
          'Flip it 100 times. Getting 70% or more now happens only about 1 time in 25,000. The average is far less able to stray, because lucky streaks get diluted by all the other flips.',
        ],
      },
      {
        heading: 'Where √n comes from',
        body: ['Adding n unrelated values adds their variances, so the total has n times the variance of one value. Dividing by n to get the average divides that variance by n × n. That leaves the variance of one value divided by n. The square root gives a spread of σ ÷ √n.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'EXPLAIN IT',
        q: 'The towns with the highest and the lowest cancer rates are mostly small towns. Why?',
        options: ['Small towns have unhealthier lifestyles', 'Rates in small populations swing more by chance, so extremes in both directions are more likely', 'Small towns report their data less accurately', 'Big towns hide cases in their averages'],
        answer: 1,
        why: 'With few people, a handful of cases moves the rate a lot. Large populations settle near the true rate, so they rarely appear at either extreme.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what does the law of large numbers promise?',
      model: 'As you average more and more independent tries, the average gets closer and closer to the true value.',
      check: 'The average gets close to the true value.',
    },
    detail: {
      mechanics: 'As your sample grows, the average settles near the true value. Its typical error is the spread of single values divided by the square root of the sample size. That\'s the formula below. So it shrinks, but slowly.',
      purpose: 'It explains why bigger samples give more reliable averages.',
      steps: ['Estimate how much single values vary.', 'Divide by √n to get the typical error of the average.', 'Increase n until that error is small enough for your decision.'],
      tradeoffs: ['More data reduces random noise, but not bias. A badly chosen sample stays wrong however big it gets.'],
      assumptions: ['The values must be independent and come from the same population. Huge outliers slow the settling down a lot.'],
      practice: ['Show the sample size next to every rate on a dashboard, so people can see which ones are still jumpy.'],
    },
  },

  clt: {
    hook: 'Averages of many dice rolls form a bell curve',
    oneLiner: 'Averages of almost anything form a bell curve.',
    plain: [
      "Roll one die and every number from 1 to 6 is equally likely, which is a flat shape, not a bell. But roll 10 dice and take their average, then do that again and again. The averages pile up in a bell curve around 3.5. That is the central limit theorem.",
      "It works for almost any starting shape, even lopsided ones. The bell's width is σ ÷ √n, so bigger samples give tighter averages. This is why A/B tests can use bell-curve maths even though each user either converts or doesn't.",
    ],
    useWhen: ['You are building a margin of error for an average or a rate.', 'You are planning how big an experiment needs to be.'],
    watchOut: [
      '**With huge outliers, the bell shape can take a very big sample to appear.**',
      '**Data that comes in clumps behaves like a smaller sample than it looks.**',
    ],
    notWhen: ['You need the shape of individual values, not of averages.'],
    inWork: 'Every A/B test result and every "plus or minus" margin of error relies on the central limit theorem.',
    formulaExplain: {
      xbar: 'The average of one sample of n values.',
      mu: 'μ, the true average. Sample averages cluster around it.',
      se: 'The standard error, σ ÷ √n: how much averages vary from one sample to the next. It shrinks as samples grow.',
    },
    tryIt: {
      setup: [{ label: 'ONE DIE', value: 'mean 3.5, sd ≈ 1.71', role: 'hyper' }],
      worked: {
        title: 'Worked example',
        steps: ['A single die has a spread of about 1.71.', 'The average of 4 dice has a spread of 1.71 ÷ √4 = 1.71 ÷ 2 ≈ 0.85.', 'The average of 9 dice: 1.71 ÷ √9 = 1.71 ÷ 3 = 0.57.'],
        result: 'spread 0.85 for 4 dice, 0.57 for 9 dice',
      },
      yourTurn: {
        prompt: 'Average more dice.',
        fields: [
          { label: 'sd of the average of 25 dice ≈', answer: 0.34, tolerance: 0.01, role: 'gradient' },
          { label: 'sd of the average of 100 dice ≈', answer: 0.171, tolerance: 0.005, role: 'gradient' },
        ],
        hints: ['√25 = 5. Divide 1.71 by 5.', '√100 = 10. Divide 1.71 by 10.'],
        solution: 'About 0.34 for 25 dice and about 0.17 for 100 dice. Four times the dice, half the spread.',
        success: 'The square root is why doubling the size of an experiment doesn\'t halve its uncertainty.',
      },
    },
    prove: [
      {
        heading: 'Watching the bell appear',
        body: [
          'One die: 1 to 6, all equally likely, a flat shape.',
          'Two dice: totals from 2 to 12, with 7 the most common and 2 or 12 the rarest, a triangle shape. Middle values can be made in more ways.',
          "Add more dice and the shape keeps rounding off into a bell. Each extra die smooths away more of the original shape's quirks.",
        ],
      },
      {
        heading: 'How big is big enough?',
        body: ['For gently lopsided data, about 30 values per average is usually enough. For very lopsided data, like revenue per user where a few people spend thousands, you may need thousands. Simulating it is the safest check.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'To halve the margin of error of an A/B test, how much more traffic do you need?',
        options: ['2 times as much', '4 times as much', '√2 times as much', '10 times as much'],
        answer: 1,
        why: 'The error shrinks with the square root of the sample size, so halving it needs four times the traffic.',
      },
    ],
    explain: {
      prompt: 'In one sentence: why can A/B tests use bell-curve maths when each user just converts or doesn\'t?',
      model: 'The test compares averages over many users, and averages form a bell curve even when individual outcomes are just yes or no.',
      check: 'Mention averages forming a bell curve.',
    },
    detail: {
      mechanics: 'Averages of many independent values form a bell curve around the true average, μ, whatever shape the values started with. The width of that bell is the standard error, σ ÷ √n. That\'s the formula below.',
      purpose: 'It is the reason bell-curve margins of error and tests work for averages.',
      steps: ['Take the average of your sample.', 'Work out its standard error from the spread of your data.', 'Use the 68–95–99.7 rule on that bell to get a margin of error.'],
      tradeoffs: ['Very lopsided data needs a much bigger sample before the averages look bell-shaped.'],
      evaluate: ['If unsure, simulate: draw many samples, plot their averages, and check for a bell shape.'],
      practice: ['For revenue per user with huge outliers, double-check margins of error with bootstrapping.'],
    },
  },

  'regression-to-mean': {
    hook: 'A brilliant first season followed by a "slump"',
    oneLiner: 'Extreme results tend to be followed by more ordinary ones.',
    plain: [
      "Every result is part skill and part luck. An extreme result, like a show's brilliant first season, usually had a lot of luck behind it too, and luck doesn't repeat. So the next result tends to land closer to average. People call it a slump, but often nothing changed.",
      "This fools people all the time. The worst-performing regions improve after almost any change you make, and last week's top titles \"disappoint\" this week, even if nothing happened at all. It is called regression to the mean.",
    ],
    useWhen: ['You are judging a change aimed at the worst performers.', 'You are judging what follows a standout result.'],
    watchOut: [
      '**It creates fake success stories.** "We coached the weakest teams and they improved" might be entirely this effect.',
      '**Picking the extremes and measuring them again will always show this pattern,** whatever you did in between.',
    ],
    notWhen: ['The result is almost all skill with very little luck, like a person\'s height.'],
    inWork: 'Always compare the extremes you acted on with similar extremes you left alone, not with their own earlier score.',
    formulaExplain: {
      m: 'The average, where results tend to settle.',
      r: 'How much of the result is skill. It is the correlation between one period and the next: 1 means all skill, 0 means all luck.',
      d: 'How far this result was from the average.',
      n: 'Your best guess for next time. Only the skill part of the gap carries over.',
    },
    tryIt: {
      setup: [
        { label: 'MEAN', value: '50', role: 'gradient' },
        { label: 'r', value: '0.6', role: 'hyper' },
        { label: 'THIS SEASON', value: '80' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['This season scored 80. The average is 50, so it was 30 above average.', 'With r = 0.6, only 60% of that gap is expected to carry over: 0.6 × 30 = 18.', 'Best guess for next season: 50 + 18 = 68.', 'If r were lower, say 0.3, only 0.3 × 30 = 9 would carry over, giving 59.'],
        result: '68 with r = 0.6, and 59 with r = 0.3',
      },
      yourTurn: {
        prompt: 'The average title scores 50. A new show scored 90 in season one.',
        fields: [
          { label: 'expected season two if r = 0.5 =', answer: 70, role: 'param' },
          { label: 'if r = 0.8 =', answer: 82, role: 'param' },
        ],
        hints: ['The gap is 40. Half of it carries over: 50 + 0.5 × 40.', '50 + 0.8 × 40.'],
        solution: 'With r = 0.5: 50 + 20 = 70. With r = 0.8: 50 + 32 = 82.',
        success: 'A drop to 70 might be nothing more than luck not repeating.',
      },
    },
    prove: [
      {
        heading: 'A simulation in words',
        body: [
          'Give 1,000 shows a true quality and add random luck to each season\'s score. Now pick the 10 shows with the best first season.',
          'Most of them are genuinely good, but most were also lucky, because that is how they reached the very top. In season two, the quality stays and the luck gets redrawn. So on average they fall back towards the middle, while still staying above average.',
        ],
      },
      {
        heading: 'How far they fall back',
        body: [
          'The share of the gap that carries over is the correlation, r, between one season and the next. If r is 0.5, a show 40 points above average is expected to be 20 points above next time.',
          '$ next ≈ average + r × (this − average)',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'SPOT THE TRAP',
        q: 'You send a special offer to the 100 least engaged users. Next month their engagement is up 20%. Does that prove the offer works?',
        options: ['Yes, a 20% rise is large', 'No, the lowest scorers tend to bounce back anyway, so you need a similar group who got no offer', 'Only if it rises again the month after', 'Yes, as long as no other campaign was running'],
        answer: 1,
        why: 'Picking the lowest scorers guarantees some bounce-back from luck alone. Compare with similar low scorers who didn\'t get the offer.',
      },
    ],
    explain: {
      prompt: 'In one sentence: why are extreme results usually followed by more ordinary ones?',
      model: 'Extreme results usually involve unusual luck, and luck doesn\'t repeat, so the next result drifts back towards the average.',
      check: 'Mention luck or noise.',
    },
    detail: {
      mechanics: 'Results combine skill and luck. An extreme result usually had unusual luck that won\'t repeat, so your best guess for next time moves back towards the average. How far depends on r, the share that is skill. That\'s the formula below.',
      purpose: 'It stops you crediting, or blaming, changes that are really just luck evening out.',
      steps: ['Measure how repeatable the result is, using the correlation between one period and the next.', 'Shrink extreme results towards the average to get realistic expectations.', 'Use a comparison group before claiming that any action worked.'],
      tradeoffs: ['Ignoring it creates false success stories whenever you pick the worst performers to fix.'],
      practice: ['Titles picked because they underperformed often "recover" on their own, so always keep a comparison group.'],
    },
  },

  'monte-carlo': {
    hook: 'Estimating π by throwing darts at a square',
    oneLiner: 'When the maths is hard, simulate it many times instead.',
    plain: [
      "Draw a quarter circle inside a square and throw darts at random. The share of darts landing inside the quarter circle is about π ÷ 4, so multiplying that share by 4 estimates π. You never needed any geometry, just lots of random throws.",
      "That is Monte Carlo simulation: replace a hard calculation with thousands of random runs, then read off averages, ranges and chances. It handles messy, realistic models that no formula could, like a release's audience under uncertain marketing, seasonality and competition.",
    ],
    useWhen: ['You need to understand uncertainty in a complicated model, such as a forecast, revenue scenario or risk.'],
    watchOut: [
      '**A simulation is only as good as its assumptions.** Wrong inputs give confident-looking wrong answers.',
      '**Too few runs give jumpy answers.** Run it again with a different random start to check.',
    ],
    notWhen: ['A simple exact formula already exists.'],
    inWork: "Simulating a release's possible audience under uncertain marketing and seasonality.",
    formulaExplain: {
      f: 'One run: put random inputs into the model and get one result.',
      n: 'Average the results of N runs. The error shrinks with the square root of N.',
      e: 'The estimate. Any average, chance or percentile you can simulate.',
    },
    tryIt: {
      setup: [
        { label: 'DARTS', value: '100' },
        { label: 'INSIDE QUARTER CIRCLE', value: '78', role: 'hyper' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['100 darts are thrown and 78 land inside the quarter circle.', 'The share inside is 78 ÷ 100 = 0.78.', 'The quarter circle covers π ÷ 4 of the square, so π ≈ 4 × 0.78 = 3.12.'],
        result: 'π ≈ 3.12',
      },
      yourTurn: {
        prompt: 'Throw 1,000 darts and 785 land inside. Then try 2,000 darts with 1,600 inside.',
        fields: [
          { label: 'π estimate from 1,000 darts =', answer: 3.14, tolerance: 0.005, role: 'param' },
          { label: 'from 2,000 darts =', answer: 3.2, role: 'param' },
        ],
        hints: ['4 × 785 ÷ 1,000.', '4 × 1,600 ÷ 2,000.'],
        solution: '4 × 0.785 = 3.14. Then 4 × 0.8 = 3.2.',
        success: "More darts don't guarantee a closer answer every time. They make the typical error smaller.",
      },
    },
    prove: [
      {
        heading: 'Why it works',
        body: [
          'Each run gives one random result. Averaging many runs is like averaging many coin flips: the law of large numbers pulls the average towards the true value.',
          'The typical error shrinks with the square root of the number of runs. With 10,000 darts, the π estimate is usually within about 0.02 of the truth.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'How does the accuracy of a Monte Carlo simulation improve as you add more runs?',
        options: ['In proportion to the number of runs', 'Roughly with the square root of the number of runs', "It doesn't improve after the first thousand runs", 'It doubles with every extra run'],
        answer: 1,
        why: 'Like any average, the error shrinks with the square root of the number of runs. Four times the runs halves the error.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what is Monte Carlo simulation?',
      model: 'It estimates something by running many random simulations and averaging their results.',
      check: 'Many random runs, then averaging.',
    },
    detail: {
      mechanics: 'Simulate the random process many times. Each run gives one result, and the average over all N runs is your estimate. That\'s the formula below. Accuracy improves with the square root of N.',
      purpose: 'It answers probability questions that are too hard to work out exactly.',
      steps: ['Write code that simulates one run.', 'Repeat it thousands of times.', 'Summarise the results: the average, percentiles and chances of crossing thresholds.'],
      choices: ['Plain simulation uses made-up random inputs. Bootstrapping re-uses your real data. MCMC samples from a Bayesian belief curve.'],
      tradeoffs: ['It is easy and flexible, but rare events need a very large number of runs to show up.'],
      evaluate: ['Run it twice with different random starts. If the answers differ noticeably, add more runs.'],
      practice: ['In Python, `numpy.random.default_rng(seed)` makes simulations repeatable.'],
    },
  },

  'markov-chains': {
    hook: "Tomorrow's weather depends only on today's",
    oneLiner: 'Where you go next depends only on where you are now.',
    plain: [
      "Imagine tomorrow's weather depended only on today's. If it is sunny today, there is an 80% chance of sun tomorrow. If it is rainy, a 50% chance. That is a Markov chain: a set of states, and fixed chances of moving between them, with no memory of how you got here.",
      "Run it forward for long enough and the mix of states settles into a steady long-run balance, whatever the starting point. Markov chains model journeys between pages or titles, and they power MCMC and Google's original PageRank.",
    ],
    useWhen: ['You are modelling user journeys or movement between states, such as active, lapsed and cancelled.', 'You are using MCMC, which is built on Markov chains.'],
    watchOut: ["**Real journeys often have memory.** Someone who has lapsed three times may behave differently from someone who lapsed once."],
    notWhen: ['History strongly affects what happens next.'],
    inWork: 'Modelling how viewers move from title to title or page to page.',
    formulaExplain: {
      pt: "Today's mix: the share of users in each state now.",
      m: 'The transition matrix: a table of the chance of moving from each state to each other state.',
      times: "Push today's mix through the table for one step.",
      p: "Tomorrow's mix. Keep repeating and it settles into a steady long-run mix.",
    },
    tryIt: {
      setup: [
        { label: 'STAY WATCHING', value: '0.5', role: 'gradient' },
        { label: 'RETURN FROM LEFT', value: '0.5', role: 'gradient' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['Sunny → sunny 0.8, sunny → rainy 0.2. Rainy → sunny 0.5, rainy → rainy 0.5. Today is sunny.', 'Tomorrow: P(sunny) = 0.8, straight from the table.', 'The day after: you could be sunny then sunny (0.8 × 0.8), or rainy then sunny (0.2 × 0.5). That is 0.64 + 0.1 = 0.74.', 'Long run: the flows balance when sunny × 0.2 = rainy × 0.5. That gives P(sunny) = 0.5 ÷ (0.2 + 0.5) ≈ 0.71.'],
        result: '0.8, then 0.74, settling at about 0.71',
      },
      yourTurn: {
        prompt: 'Watching → watching 0.7, watching → left 0.3. Left → watching 0.4, left → left 0.6. Everyone starts watching.',
        fields: [
          { label: 'P(watching) after 1 step =', answer: 0.7, role: 'param' },
          { label: 'after 2 steps =', answer: 0.61, role: 'param' },
          { label: 'long run =', answer: 0.571, tolerance: 0.01, role: 'param' },
        ],
        hints: ['Read it straight from the table.', 'Watching then watching (0.7 × 0.7), plus left then back (0.3 × 0.4).', 'Balance the flows: the chance of coming back, 0.4, divided by the two leaving chances added, 0.3 + 0.4.'],
        solution: 'After 1 step: 0.7. After 2 steps: 0.49 + 0.12 = 0.61. Long run: 0.4 ÷ 0.7 ≈ 0.57.',
        success: 'The starting point fades away. The table of chances decides the long-run mix.',
      },
    },
    prove: [
      {
        heading: 'Why the long run settles',
        body: [
          'Picture 1,000 users. Each step, 30% of those watching leave and 40% of those who left come back.',
          'The mix stops changing when the number leaving equals the number coming back. If W are watching and L have left, that means 0.3 × W = 0.4 × L.',
          'With W + L = 1,000, that balance happens at about 571 watching and 429 left. Wherever you start, the mix drifts towards this balance.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'What is the key assumption of a Markov chain?',
        options: ['The future depends on the whole past', 'The next state depends only on the current state', 'You can never return to a state you have left', 'Every state is equally likely'],
        answer: 1,
        why: 'Given where you are now, how you got there adds no extra information about where you go next.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what is the long-run balance of a Markov chain?',
      model: 'It is the share of time the chain spends in each state over the long run, a mix that stops changing once it is reached.',
      check: 'The long-run mix of states.',
    },
    detail: {
      mechanics: "The next state depends only on the current one. Push today's mix of states through the table of moving chances to get tomorrow's mix. That\'s the formula below. Repeat it and the mix settles into a long-run balance.",
      purpose: 'It models journeys through states, such as active, lapsed and cancelled.',
      steps: ['Decide on the states.', 'Count past moves between them to estimate the chances.', "Push the current mix through the table once for each step ahead."],
      choices: ['The simple version only looks at the current state. Richer versions also look at the last one or two states.'],
      tradeoffs: ['Simple and easy to explain, but people often do have memory, which this ignores.'],
      evaluate: ['Check the predicted shares in each state against what actually happened in later months.'],
    },
  },

  entropy: {
    hook: 'How surprised you are by a headline',
    oneLiner: 'How surprised you would be, on average, by the outcome.',
    plain: [
      "A fair coin is completely unpredictable, so each flip tells you something. A coin that lands heads 99% of the time is boring: you can almost always guess it. Entropy puts a number on that unpredictability. A fair coin has 1 bit, and the 99% coin has almost none.",
      "Surprising news carries a lot of information, and obvious news carries little. Entropy is the average surprise over all the possible outcomes. Decision trees use it to choose questions: a good question is one that removes the most uncertainty.",
    ],
    useWhen: ['You are choosing decision-tree splits.', 'You want to measure how uncertain or how varied something is, such as the mix of genres a user watches.'],
    watchOut: ["**The units depend on the log you use.** Base 2 gives bits, which is the usual choice."],
    notWhen: ["You want to know which outcome is likely, not just how uncertain things are. Look at the probabilities themselves."],
    inWork: "Measuring how varied a user's viewing is across genres.",
    formulaExplain: {
      p: 'The chance of each outcome.',
      log: 'How surprising each outcome is. The rarer it is, the bigger the surprise, measured in bits.',
      sum: 'Weight each surprise by its chance, add them up, and flip the sign so the answer is positive.',
      h: 'The entropy: the average surprise. It is highest when every outcome is equally likely.',
    },
    tryIt: {
      setup: [{ label: 'FAIR COIN', value: '0.5 / 0.5', role: 'hyper' }],
      note: 'Useful values: log₂ 0.5 = −1, log₂ 0.25 = −2, log₂ 0.9 ≈ −0.152, log₂ 0.1 ≈ −3.32.',
      worked: {
        title: 'Worked example',
        steps: ['A fair coin: each side has chance 0.5 and surprise −log₂ 0.5 = 1 bit.', 'Average: 0.5 × 1 + 0.5 × 1 = 1 bit.', 'Eight equally likely outcomes: each has chance 1/8 and surprise 3 bits, so the average is 3 bits.', 'A lopsided coin, 75% heads: 0.75 × 0.415 + 0.25 × 2 ≈ 0.81 bits. Less than 1, because it is more predictable.'],
        result: 'fair coin 1 bit, eight outcomes 3 bits, 75/25 coin about 0.81 bits',
      },
      yourTurn: {
        prompt: 'Work out the entropy of four equally likely genres, then of a coin that lands heads 90% of the time.',
        fields: [
          { label: 'four equal outcomes (bits) =', answer: 2, role: 'param' },
          { label: '90/10 coin (bits) =', answer: 0.469, tolerance: 0.01, role: 'param' },
        ],
        hints: ['Each genre has chance 0.25 and surprise 2 bits. Average them.', '0.9 × 0.152 + 0.1 × 3.32.'],
        solution: 'Four genres: 2 bits. The 90/10 coin: 0.137 + 0.332 ≈ 0.47 bits.',
        success: 'The more predictable the outcome, the less surprise there is to go round.',
      },
    },
    prove: [
      {
        heading: 'Entropy counts yes/no questions',
        body: [
          'To find which of 8 equally likely cards someone picked, you need 3 yes/no questions: halve 8 to 4, then 2, then 1. The entropy of 8 equal outcomes is 3 bits.',
          'That is what a bit means here: one well-chosen yes/no question. Entropy is the average number of questions you would need with the best possible strategy.',
        ],
      },
      {
        heading: 'How decision trees use it',
        body: ['A tree measures the entropy before a split and the average entropy of the groups after it. The drop is called the information gain. A split that sends every "yes" one way and every "no" the other leaves no uncertainty at all, so it gains the most.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'Which of these has the highest entropy?',
        options: ['A coin that always lands heads', 'A fair coin', 'A coin that lands heads 90% of the time', 'They are all the same'],
        answer: 1,
        why: 'Entropy is highest when the outcomes are equally likely, because then you can least predict what will happen.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what does entropy measure?',
      model: 'It measures the average uncertainty, or surprise, in the outcome of something random.',
      check: 'Average surprise.',
    },
    detail: {
      mechanics: 'The surprise of an outcome is −log₂ of its chance, so rare outcomes are very surprising. Entropy is the average surprise across all outcomes, weighted by their chances. That\'s the formula below. It is high when outcomes are evenly spread and zero when one is certain.',
      purpose: 'It measures uncertainty, or information, in bits.',
      steps: ['List the chance of each outcome.', 'For each, multiply the chance by log₂ of the chance.', 'Add them up and flip the sign.'],
      tradeoffs: ['It needs good estimates of the chances, and rare categories are hard to estimate well.'],
      practice: ['Entropy across genres is a neat measure of how varied a user\'s taste is.'],
    },
  },

  'cross-entropy-kl': {
    hook: 'The extra cost of navigating with the wrong map',
    oneLiner: 'How costly it is when your predicted chances don\'t match what happens.',
    plain: [
      "A model says there is a 99% chance a customer stays, and then they cancel. That should cost the model a lot. Cross-entropy, also called log-loss, is the standard score for this. It looks at the chance the model gave to what actually happened, and penalises low chances heavily. Confident mistakes cost the most.",
      "KL divergence uses the same idea to compare two distributions. It measures how much extra cost you pay for using the wrong set of chances instead of the right ones. Zero means the two are identical.",
    ],
    useWhen: ['You are training or comparing classifiers that give probabilities.', 'You want to measure how different two distributions are, for example to spot changes in incoming data.'],
    watchOut: [
      "**KL divergence isn't symmetric.** Comparing A to B gives a different number from comparing B to A.",
      '**Overconfidence is punished very harshly.** One prediction of 99.9% that goes wrong can dominate the average.',
    ],
    notWhen: ['You only care about ranking cases, not the probabilities themselves. AUC measures ranking more directly.'],
    inWork: 'Log-loss is the default score for classification models, and KL divergence is used to measure drift in features.',
    formulaExplain: {
      p: 'The chance the model gave to what actually happened. If the case was positive, that is the predicted probability. If negative, it is 1 minus it.',
      ln: 'The penalty, −ln. It is near 0 when that chance is near 1, and shoots up as the chance gets close to 0.',
      l: 'The log-loss. Averaged over all predictions, this is the cross-entropy.',
    },
    tryIt: {
      setup: [
        { label: 'PREDICTED', value: '0.5', role: 'hyper' },
        { label: 'ACTUAL', value: 'positive' },
      ],
      note: 'Useful values: ln 0.5 ≈ −0.69, ln 0.8 ≈ −0.22, ln 0.1 ≈ −2.30, ln 0.01 ≈ −4.61.',
      worked: {
        title: 'Worked example',
        steps: ['The model said 0.5 and the case was positive. The chance given to what happened is 0.5, so the loss is −ln 0.5 ≈ 0.69.', 'Another case: the model said 0.9, but the case was negative.', 'The chance it gave to "negative" was 1 − 0.9 = 0.1.', 'So the loss is −ln 0.1 ≈ 2.30.'],
        result: 'loss 0.69 for the unsure guess, 2.30 for the confident miss',
      },
      yourTurn: {
        prompt: 'A model predicts 0.8 for a case that is positive, and 0.99 for a case that turns out negative.',
        fields: [
          { label: 'loss on the first case =', answer: 0.223, tolerance: 0.01, role: 'param' },
          { label: 'loss on the second case =', answer: 4.605, tolerance: 0.02, role: 'param' },
        ],
        hints: ['The chance given to what happened is 0.8. Work out −ln 0.8.', 'The chance given to "negative" was 1 − 0.99 = 0.01. Work out −ln 0.01.'],
        solution: 'First case: −ln 0.8 ≈ 0.22. Second case: −ln 0.01 ≈ 4.61.',
        success: 'One confident mistake costs about 20 times as much as a fairly confident hit.',
      },
    },
    prove: [
      {
        heading: 'Why confident mistakes cost so much',
        body: [
          'The penalty is −ln of the chance you gave to what happened. Give it 0.5 and the cost is 0.69. Give it 0.1 and the cost is 2.3. Give it 0.01 and the cost is 4.6.',
          'Each time the chance shrinks tenfold, the cost goes up by about 2.3. As the chance approaches zero, the cost heads towards infinity, so a model is strongly discouraged from ever being certain and wrong.',
        ],
      },
      {
        heading: 'KL divergence is the extra cost',
        body: ['Even perfect predictions have some unavoidable cost when outcomes are genuinely uncertain. KL divergence is the cost of your predictions minus that unavoidable cost. Making your predictions better can only lower the extra part, which is why minimising log-loss pushes predictions towards the truth.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'A model predicts 0.99 for a case that turns out negative. What happens to its log-loss?',
        options: ['A tiny penalty, because 0.99 is close to 1', 'A very large penalty', 'No change, because log-loss only counts positive cases', 'It improves, because the model was confident'],
        answer: 1,
        why: "The model gave only 0.01 to what actually happened, and −ln 0.01 ≈ 4.6. That's a very large penalty for one prediction.",
      },
    ],
    explain: {
      prompt: 'In one sentence: what does KL divergence measure?',
      model: 'It measures how different one set of chances is from another, as the extra cost of using the wrong one.',
      check: 'The difference between two distributions.',
    },
    detail: {
      mechanics: 'For each prediction, take the chance the model gave to what actually happened and work out −ln of it. That\'s the formula below. Average over all predictions to get the cross-entropy. Confident wrong answers cost a lot. KL divergence is the extra cost compared with the best possible predictions.',
      purpose: 'It is the standard score for classifiers, and a way to measure how different two distributions are.',
      steps: ['For each case, find the chance the model gave to the real outcome.', 'Work out −ln of that chance.', 'Average across all the cases.'],
      choices: ['For two outcomes it is called log-loss. For many classes it is called categorical cross-entropy. KL divergence compares whole distributions.'],
      evaluate: ['Compare the log-loss with that of a model that just predicts the overall rate for everyone. Yours should be clearly lower.'],
      practice: ['In scikit-learn, `log_loss` works it out for you.'],
    },
  },
};
