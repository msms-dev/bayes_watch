import type { Rewrite } from './types.ts';

/** Layer 1: describing data, rewritten in the app's voice (docs/voice.md). */
export const r1: Record<string, Rewrite> = {
  'data-types': {
    hook: 'Shoe size, shoe colour and T-shirt size',
    oneLiner: 'Numbers, labels and ordered labels each need handling differently.',
    plain: [
      "Shoe size is a real number. You can average it, and size 10 is one bigger than size 9. Shoe colour is just a label. There's no order and no maths you can do with \"red\". T-shirt sizes sit in between. S comes before M, which comes before L, but the gaps between them aren't measured.",
      "These are called numeric, categorical and ordinal data. The type decides what maths makes sense. Averaging country codes, or treating Large as exactly twice Small, quietly breaks a model without any error message.",
    ],
    useWhen: ['You are deciding how to turn a column into numbers a model can use.', 'You are choosing a summary: an average for numbers, counts for labels, the middle value for ordered labels.'],
    watchOut: [
      "**Some numbers are really labels.** Postcodes, customer IDs and product codes contain digits, but adding or averaging them means nothing.",
      "**Labels with thousands of values get unwieldy.** Giving each of 5,000 titles its own yes/no column creates 5,000 columns.",
    ],
    notWhen: ['You are using tree-based models, which can often handle labels directly, so heavy conversion may not be needed.'],
    inWork: 'Deciding how to convert genre, device or plan type into numbers is a data-types decision.',
    tryIt: {
      setup: [
        { label: 'COLOUR', value: '5 colours' },
        { label: 'SIZE', value: 'S < M < L' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['Genre has 3 values: drama, comedy and documentary. They have no order.', 'So give each value its own yes/no column. That is called one-hot encoding, and it makes 3 columns.', 'Coffee sizes, small < medium, do have an order. Keep the order by numbering them: small = 1, medium = 2.', 'A new size added on top, large, simply gets the next number, 3.'],
        result: '3 yes/no columns for genre, and numbered codes for coffee sizes',
      },
      yourTurn: {
        prompt: 'Convert two more columns.',
        fields: [
          { label: 'One-hot columns for 5 colours =', answer: 5 },
          { label: 'Ordered codes S = 1, M = 2: code for L =', answer: 3 },
        ],
        hints: ['One yes/no column for each colour.', 'Keep the order going: the next size gets the next number.'],
        solution: '5 columns, one per colour. L = 3.',
        success: "One-hot encoding avoids inventing an order that isn't there. Numbered codes keep a real one. Neither assumes the gaps between values are equal.",
      },
    },
    prove: [
      {
        heading: 'Why one column is usually dropped',
        body: [
          'Say genre has three values and you make three yes/no columns. Every row has a 1 in exactly one of them, so the three columns always add up to 1.',
          'A model that already has a starting value, called the intercept, now has two ways of saying the same thing. That confuses the maths. So people keep 2 of the 3 columns, and the dropped genre becomes the baseline the others are compared with.',
        ],
      },
      {
        heading: 'What numbered codes assume',
        body: ['Say you code 1 star as 1, 2 stars as 2 and 3 stars as 3. A simple model then assumes that going from 1 to 2 stars matters exactly as much as going from 2 to 3. If you doubt that, give each rating its own column instead and let the data decide each step.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'SPOT THE PROBLEM',
        q: 'A model uses country_id, numbered 1 to 40, as a plain number. What goes wrong?',
        options: ['Nothing, because numbers are what models need', 'The model treats country 40 as "more" than country 1', 'The model becomes too slow to train', 'Rare countries get dropped from the data'],
        answer: 1,
        why: 'Using labels as plain numbers invents an order and distances that don\'t exist. Country 20 isn\'t halfway between country 1 and country 40 in any meaningful way.',
      },
    ],
    explain: {
      prompt: "In one sentence: why isn't a postcode really a number?",
      model: "You can't sensibly add, average or rank postcodes, because they are labels that happen to contain digits.",
      check: 'Mention that doing maths on it is meaningless.',
    },
    detail: {
      mechanics: 'Numeric values can be added and averaged. Categorical values are labels with no order, like genre. Ordinal values are labels with an order but unmeasured gaps, like ratings from 1 to 5. The type decides which summaries and conversions make sense.',
      purpose: "It stops you averaging labels or throwing away an order that matters.",
      steps: ['Look at what each column means, not just how it is stored.', 'Decide whether it is numeric, categorical or ordinal.', 'Choose summaries and conversions that suit that type.'],
      choices: ['Categories usually get one yes/no column per value. When there are thousands of values, people group the rare ones or use other methods.'],
      practice: ['In pandas, `df.dtypes` shows how columns are stored and `df.nunique()` shows how many different values each one has. Both are worth checking first.'],
    },
  },

  'mean-median-mode': {
    hook: 'Average salary before and after a billionaire walks in',
    oneLiner: 'Three ways to say "typical", and why they can disagree.',
    plain: [
      "Five people in a room earn £30k, £32k, £35k, £38k and £40k. The mean, which adds everything up and shares it equally, is £35k. The median, the middle value when you line them up, is also £35k.",
      "Now a billionaire walks in. The mean shoots up to hundreds of thousands, but the median barely moves. The median only cares about who is in the middle, while the mean feels every single value. The mode, the most common value, is the third option and suits labels like favourite genre.",
    ],
    useWhen: ['Use the mean when totals matter, such as revenue per user.', 'Use the median to describe a typical person when a few values are extreme, such as watch time or house prices.'],
    watchOut: [
      "**In very uneven data, the mean can describe almost nobody.** If most people watch 2 hours and a few watch 200, the mean sits somewhere nobody actually is.",
      "**Averaging averages can mislead.** The mean of two group averages only equals the overall mean if the groups are the same size.",
    ],
    notWhen: ['The data is labels with no order, like genre. Only the mode makes sense there.'],
    inWork: '"Average watch time" is a classic case where the median tells the truer story, because a few binge-watchers pull the mean up.',
    formulaExplain: {
      sum: 'Add up every value.',
      n: 'Count how many values there are.',
      mean: 'The mean: the share each person would get if the total were split equally.',
    },
    tryIt: {
      setup: [{ label: 'SALARIES (£K)', value: '30, 32, 35, 38, 40', role: 'param' }],
      worked: {
        title: 'Worked example',
        steps: ['Mean: add them up, 30 + 32 + 35 + 38 + 40 = 175. Divide by 5 people: 175 ÷ 5 = 35.', 'Median: with 5 sorted values, the middle one is the 3rd, which is 35.', 'With an even number of values, there are two middle ones. For 4, 6, 8, 10, the middle pair is 6 and 8.', 'Take their average: (6 + 8) ÷ 2 = 7. That is the median.'],
        result: 'mean 35 and median 35, and the median of 4, 6, 8, 10 is 7',
      },
      yourTurn: {
        prompt: 'Someone earning £1,000k joins the room, so now there are 6 people.',
        fields: [
          { label: 'new mean (£k) =', answer: 195.83, tolerance: 0.02, role: 'param' },
          { label: 'new median (£k) =', answer: 36.5, role: 'param' },
        ],
        hints: ['The new total is 175 + 1,000 = 1,175. Share it between 6 people.', 'The sorted values are 30, 32, 35, 38, 40, 1,000. Average the two middle ones.'],
        solution: 'Mean = 1,175 ÷ 6 ≈ 195.83. Median = (35 + 38) ÷ 2 = 36.5.',
        success: 'One person moved the mean by about £160k but the median by only £1.5k. That is why the median is the safer choice when a few values are extreme.',
      },
    },
    prove: [
      {
        heading: 'The mean is the best single guess when big misses hurt most',
        body: [
          'Say you must describe 1, 2 and 6 with one number, and you are scored by squaring each miss and adding them up.',
          'Guess 2: the misses are 1, 0 and 4, so the score is 1 + 0 + 16 = 17. Guess 3, the mean: misses 2, 1 and 3, so 4 + 1 + 9 = 14. Guess 4: 9 + 4 + 4 = 17.',
          'The mean gives the lowest score. Squaring makes the big miss to 6 very costly, so the best guess gets pulled towards it. That is also why one extreme value can drag the mean a long way.',
        ],
      },
      {
        heading: 'The median is the best guess when every miss counts the same',
        body: [
          'Now score each miss by its plain size instead. For 1, 2 and 6, guessing 2 gives 1 + 0 + 4 = 5, and guessing 3 gives 2 + 1 + 3 = 6.',
          'The middle value, 2, wins. Moving your guess past the middle gets you closer to fewer values than you move away from, so the total only gets worse.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'CHOOSE',
        q: 'A few binge-watchers make watch time per user very uneven. Which number best describes a typical user?',
        options: ['The mean, because it uses every user', 'The median, the middle user', 'The maximum, because it shows what is possible', 'The total watch time divided by the number of titles'],
        answer: 1,
        why: "The median isn't dragged up by the handful of binge-watchers, so it sits where a typical user actually is.",
      },
    ],
    explain: {
      prompt: 'In one sentence: why does the median ignore outliers?',
      model: "It only depends on which value sits in the middle, so making the biggest value even bigger doesn't change it.",
      check: 'Mention position or the middle of the line-up.',
    },
    detail: {
      mechanics: 'The mean adds up every value and divides by how many there are. That\'s the formula below. The median is the middle value once they are sorted, and the mode is the value that appears most often.',
      purpose: 'It sums up what is typical in one number.',
      steps: ['Sort the values and look at them.', 'For the mean, divide the total by the count.', 'For the median, take the middle value, or the average of the two middle values if there is an even number.', 'Compare the two. A big gap tells you the data is uneven.'],
      choices: ['A trimmed mean is a middle ground. It drops the top and bottom 5% of values first, then takes the mean of the rest.'],
      practice: ['A common setup is to report median watch time but mean revenue per user, because for revenue the total is what pays the bills.', "In pandas, `df['x'].describe()` shows both the mean and the median."],
    },
  },

  spread: {
    hook: 'Two bus routes with the same average time',
    oneLiner: 'How much values vary around the typical one.',
    plain: [
      "Two bus routes both average 10 minutes. Route A always takes between 8 and 12 minutes. Route B takes anywhere from 2 to 18. The averages match, but only one of them gets you to work on time. Spread is the number that tells them apart.",
      "The most common measure is the standard deviation. Think of it as \"give or take about this much\". For route A it's about 1.6 minutes, and for route B it's about 6.5. A simpler option, the range, is just the biggest value minus the smallest.",
    ],
    useWhen: ['You care about reliability or risk, not just the average.', 'You need to rescale features, build a margin of error or judge whether a change is unusual.'],
    watchOut: [
      '**One extreme value can blow it up.** A single outlier can double the standard deviation. The middle-50% range, called the IQR, is much less affected.',
      "**Tools disagree slightly on small samples.** pandas divides by n − 1 by default and NumPy divides by n. That explains small differences between them.",
    ],
    notWhen: ['The data is very uneven. Percentiles describe the spread more honestly.'],
    inWork: 'Margins of error, z-scores, feature scaling and A/B test maths are all built on the standard deviation.',
    formulaExplain: {
      dev: "How far each value is from the mean, squared so that gaps above and below the mean don't cancel each other out.",
      n: 'Average those squared gaps. This average is called the variance.',
      root: 'Take the square root to get back to minutes, pounds or whatever you measured.',
      sd: 'The standard deviation: a typical distance from the mean.',
    },
    tryIt: {
      setup: [{ label: 'ROUTE A (MIN)', value: '8, 10, 12', role: 'param' }],
      worked: {
        title: 'Worked example',
        steps: ['Mean: (8 + 10 + 12) ÷ 3 = 10.', 'Gaps from the mean: 8 is −2 away, 10 is 0 away and 12 is +2 away.', 'Square the gaps: 4, 0 and 4. Average them: 8 ÷ 3 ≈ 2.67.', 'Take the square root: √2.67 ≈ 1.63 minutes.'],
        result: 'mean 10 minutes, standard deviation ≈ 1.63 minutes',
      },
      yourTurn: {
        prompt: 'Route B takes 2, 10 and 18 minutes.',
        fields: [
          { label: 'mean =', answer: 10 },
          { label: 'standard deviation ≈', answer: 6.53, tolerance: 0.02, role: 'param' },
        ],
        hints: ['Add the three times and divide by 3.', 'The gaps are −8, 0 and 8. Square them, average them, then take the square root.'],
        solution: 'Mean = 30 ÷ 3 = 10. Squared gaps 64, 0 and 64 average to 128 ÷ 3 ≈ 42.67, and √42.67 ≈ 6.53.',
        success: 'Same average, four times the spread. Route B is the one that makes you late.',
      },
    },
    prove: [
      {
        heading: 'Why the gaps are squared',
        body: [
          'For 8, 10 and 12, the gaps from the mean are −2, 0 and +2. Add them and you get 0. That always happens, because the mean sits exactly in the balance point.',
          'Squaring makes every gap positive, so they can no longer cancel: 4 + 0 + 4 = 8. Averaging and taking the square root then brings the answer back to the original units.',
        ],
      },
      {
        heading: 'Why samples often divide by n − 1',
        body: [
          'Your mean was worked out from the same few values, so it sits a little closer to them than the true average of everyone would. That makes the gaps come out slightly too small.',
          'Dividing by one less than the number of values, n − 1, makes the result slightly bigger and corrects for this on average. With 3 values, you divide by 2 instead of 3.',
          '$ s² = Σ(xᵢ − x̄)² ÷ (n − 1)',
          'Here x̄ is the mean, xᵢ is each value, and s² is the variance. The standard deviation, s, is its square root.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'READ IT',
        q: "Two models have the same average error, but model B's errors have twice the standard deviation. What does that tell you?",
        options: ['B is more accurate on average', "B is less consistent, because its misses vary more", 'B was trained on more data', 'B has twice as many errors'],
        answer: 1,
        why: "The standard deviation measures how much the errors vary. B's errors are less predictable, even though they average out the same.",
      },
    ],
    explain: {
      prompt: 'In one sentence: why square the gaps before averaging them?',
      model: 'Otherwise the gaps above and below the mean cancel out to zero, and squaring also makes big gaps count more.',
      check: 'Mention gaps cancelling out.',
    },
    detail: {
      mechanics: 'For each value, find its gap from the mean and square it. Average those squares to get the variance, then take the square root to get back to the original units. That gives the standard deviation, σ, the formula below.',
      purpose: 'It tells you how much values vary around the typical value.',
      steps: ['Find the mean.', 'Subtract the mean from each value and square the result.', 'Average the squares. For a sample, divide by one less than the count.', 'Take the square root.'],
      choices: ['The standard deviation suits roughly even, bell-shaped data. The middle-50% range (IQR) is better for uneven data. The plain range is only good for a quick look.'],
      evaluate: ['To compare spread between things measured on different scales, divide the standard deviation by the mean.'],
      practice: ['Every average in a report is more useful with its spread next to it.'],
    },
  },

  percentiles: {
    hook: 'A baby growth chart',
    oneLiner: 'Where a value sits in the line-up.',
    plain: [
      "A baby on the 90th percentile for weight is heavier than 90% of babies the same age. A percentile tells you where a value sits if you line everyone up from smallest to largest. The median is the 50th percentile, the halfway point.",
      "The 25th and 75th percentiles are called the quartiles, and the gap between them is the interquartile range, or IQR. A box plot draws that middle 50% as a box and marks any points far outside it as possible outliers.",
    ],
    useWhen: ['You want to describe uneven data, or set a promise like "95% of pages load in under 2 seconds".', 'You want a simple rule for flagging unusual values.'],
    watchOut: [
      '**Tools work percentiles out slightly differently.** On small datasets, two tools can give slightly different answers.',
      "**An outlier isn't always a mistake.** A flagged point might be your most valuable customer.",
    ],
    notWhen: ['You have very little data. A "95th percentile" from 10 values is mostly guesswork.'],
    inWork: 'Page speed promises, growth charts and outlier filters all use percentiles.',
    tryIt: {
      setup: [
        { label: 'QUARTILES', value: 'Q1 = 6, Q3 = 14' },
        { label: 'MAX VALUE', value: '40', role: 'param' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['A different dataset has quartiles Q1 = 10 and Q3 = 20.', 'The IQR, the width of the middle 50%, is 20 − 10 = 10.', 'The usual outlier rule puts a fence 1.5 IQRs above Q3: 20 + 1.5 × 10 = 35.', 'Any value above 35 gets flagged as a possible outlier.'],
        result: 'IQR = 10, upper fence = 35',
      },
      yourTurn: {
        prompt: 'Now do the same with Q1 = 6 and Q3 = 14.',
        fields: [
          { label: 'IQR = Q3 − Q1 =', answer: 8 },
          { label: 'upper fence = Q3 + 1.5 × IQR =', answer: 26 },
        ],
        hints: ['Subtract: 14 − 6.', '1.5 × 8 = 12. Add that to 14.'],
        solution: 'IQR = 8. Upper fence = 14 + 12 = 26, so the value 40 gets flagged.',
        success: 'The fence is built from the quartiles, which one extreme value barely moves. That is why this rule still works when there are outliers.',
      },
    },
    prove: [
      {
        heading: 'Finding a percentile',
        body: [
          'Sort the values: 1, 3, 5, 7, 9. The median, the 50th percentile, is the middle one, 5.',
          'The 25th percentile is a quarter of the way along. Here that lands on the 2nd value, 3. When it lands between two values, tools take a point in between.',
        ],
      },
      {
        heading: "Why extreme values don't move it",
        body: ['Percentiles depend only on the order of the values. Change the largest value from 9 to 9,000 and the median is still 5, and the quartiles stay the same. The mean, by contrast, would jump from 5 to about 1,803.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'READ IT',
        q: 'Your 95th percentile page load time is 2 seconds. What does that mean?',
        options: ['The average load takes 2 seconds', '95% of loads take 2 seconds or less', '5% of loads take exactly 2 seconds', 'The slowest load took 2 seconds'],
        answer: 1,
        why: '95% of loads fall at or below the 95th percentile. The slowest 5% take longer than 2 seconds.',
      },
    ],
    explain: {
      prompt: 'In one sentence: why use percentiles for watch time instead of the mean?',
      model: "Percentiles show where users actually sit, and they aren't pulled up by a few extreme binge-watchers.",
      check: 'Mention uneven data or outliers.',
    },
    detail: {
      mechanics: 'Sort the values from smallest to largest. The 90th percentile is the value that 90% of them fall below. A box plot draws the 25th, 50th and 75th percentiles as a box, with lines and dots showing the rest.',
      purpose: 'It shows where a value sits in the line-up, without assuming the data has any particular shape.',
      steps: ['Sort the values.', 'Go the right share of the way along, such as 90%.', 'Read off the value there.'],
      choices: ['For speed and waiting times, teams track the 50th, 95th and 99th percentiles, often written p50, p95 and p99, because the slow cases are what people notice.'],
      tradeoffs: ["Percentiles ignore how extreme the extremes are. The 99th percentile won't tell you whether the very slowest load took 5 seconds or 5 minutes."],
      practice: ["In pandas, `df['x'].quantile([0.25, 0.5, 0.75])` gives the quartiles."],
    },
  },

  'distribution-shape': {
    hook: 'House prices have a long tail of mansions',
    oneLiner: 'Whether data is balanced or lopsided changes what "typical" means.',
    plain: [
      "Most houses on a street sell for similar prices, but now and then a mansion sells for ten times as much. Plot all the prices and you get a big hump on the left and a long thin tail stretching off to the right. That shape is called right-skewed. Incomes, views and streams all look like this.",
      "In data like this, the mean sits above the median, because the tail drags it up. The longer the tail, the less the mean says about a typical case. Balanced data, where both sides look alike, is called symmetric, and there the mean and median agree.",
    ],
    useWhen: ['You are deciding whether to take logs of a column before modelling.', 'You are choosing which summaries and error scores make sense.'],
    watchOut: [
      "**Default charts can hide a long tail.** If the tail looks invisible, try a log scale on the axis.",
      '**Two humps usually mean two groups.** For example, people who sampled a show and left, mixed with people who watched it all.',
    ],
    notWhen: ['There is no situation where you should skip this. Always plot the shape before modelling.'],
    inWork: 'Revenue, streams and session length are almost always right-skewed.',
    prove: [
      {
        heading: 'Why the mean ends up above the median',
        body: [
          'Take five incomes, in thousands: 20, 25, 30, 35 and 500. The median is the middle one, 30.',
          'The mean adds them all up, 610, and divides by 5, giving 122. The single 500 adds a huge amount to the total but only counts as one position in the line-up. So it drags the mean a long way and leaves the median alone.',
        ],
      },
      {
        heading: 'Putting a number on lopsidedness',
        body: [
          'Skewness turns each value into a z-score (how many standard deviations it sits from the mean), cubes it, and averages. Cubing keeps the sign but makes big values count far more, so a long right tail gives a big positive number.',
          'Balanced data scores about 0. Above about 1 is strongly skewed.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'READ IT',
        q: 'Mean revenue per user is £40, but the median is £12. What shape is the data?',
        options: ['Balanced, with both sides alike', 'Right-skewed, with a long tail of big spenders', 'Left-skewed, with a tail of tiny spenders', 'Flat, with every amount equally common'],
        answer: 1,
        why: 'When the mean sits far above the median, a tail of large values is pulling it up. A few big spenders are lifting the average.',
      },
    ],
    explain: {
      prompt: 'In one sentence: why is the mean above the median in right-skewed data?',
      model: 'The long tail of very large values pulls the mean up, while the median only depends on which value is in the middle.',
      check: 'Mention the tail pulling the mean up.',
    },
    detail: {
      mechanics: 'Skewed data has one tail that stretches much further than the other. In right-skewed data, a few very large values pull the mean above the median. "Heavy tails" means extreme values turn up far more often than a bell curve would suggest.',
      purpose: 'It tells you which summaries and models you can trust for your data.',
      steps: ['Plot a histogram.', 'Compare the mean with the median.', 'Check what share of the total comes from the top 1% of values.'],
      choices: ['Taking logs often turns right-skewed data into something more balanced. You can also describe it with medians and percentiles instead of the mean.'],
      tradeoffs: ['Taking logs helps models, but results are harder to explain in the original units.'],
      practice: ['Most content metrics, such as views, streams and spend, are right-skewed. Plot before you assume anything.'],
    },
  },

  'z-scores': {
    hook: 'Comparing marks from two different exams',
    oneLiner: 'How unusual a value is, measured in standard deviations.',
    plain: [
      "You got 72 in a maths exam and 65 in English. Which is the better result? It depends on how everyone else did. If maths averaged 60 and English averaged 50, the English mark is further above average, even though it's lower.",
      "A z-score measures this properly. It says how many standard deviations a value sits from the mean. A z of 0 is exactly average, 2 is unusually high and −1 is a bit below average. Turning values into z-scores puts different scales on an equal footing.",
    ],
    useWhen: ['You want to compare values measured on different scales.', 'You are preparing features for models that measure distances between data points.', 'You want a simple flag for unusual values, such as anything more than 3 standard deviations from the mean.'],
    watchOut: [
      '**On lopsided data, the rule of thumb breaks.** "3 standard deviations away" is only rare when the data is roughly bell-shaped.',
      "**Work the mean and spread out from training data only.** If you use the test data too, information about it leaks into your model.",
    ],
    notWhen: ["You are using tree-based models, which don't care about the scale of features."],
    inWork: "scikit-learn's StandardScaler turns every column into z-scores.",
    formulaExplain: {
      x: 'The value you want to judge.',
      mu: 'The mean, μ: the typical value for this group.',
      minus: 'Subtracting gives the gap between your value and the mean.',
      sd: 'Dividing by the standard deviation, σ, measures that gap in typical-sized steps.',
      z: 'The answer. Near 0 is typical, and beyond 2 in either direction is unusual.',
    },
    tryIt: {
      setup: [
        { label: 'MATHS', value: 'mean 60, σ 8', role: 'hyper' },
        { label: 'ENGLISH', value: 'mean 50, σ 5', role: 'hyper' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['You scored 72 in maths. The gap from the mean is 72 − 60 = 12.', 'Divide by the standard deviation: 12 ÷ 8 = 1.5. So z = 1.5.', 'You can also go backwards, from a z-score to a mark. What maths mark has z = 2?', 'Two standard deviations is 2 × 8 = 16. Add that to the mean: 60 + 16 = 76.'],
        result: 'a 72 in maths has z = 1.5, and z = 2 is a mark of 76',
      },
      yourTurn: {
        prompt: 'You scored 65 in English. Then find a maths mark from its z-score.',
        fields: [
          { label: 'English z =', answer: 3 },
          { label: 'Maths score with z = −1 =', answer: 52, role: 'param' },
        ],
        hints: ['Gap from the mean: 65 − 50. Then divide by 5.', 'One standard deviation below the mean: 60 − 8.'],
        solution: 'English z = 15 ÷ 5 = 3, so English was the stronger result. A maths z of −1 is 60 − 8 = 52.',
        success: 'The lower raw mark was the more impressive one. Standardising makes that visible.',
      },
    },
    prove: [
      {
        heading: 'What standardising does to a whole column',
        body: [
          'Take the marks 52, 60 and 68. Their mean is 60, and their standard deviation is about 6.5.',
          'Subtract the mean from each: −8, 0 and 8. Now the centre is 0. Divide each by the standard deviation and you get about −1.2, 0 and 1.2. Now the spread is 1.',
          '$ z = (x − μ) ÷ σ',
          'Every standardised column ends up with a mean of 0 and a standard deviation of 1, which is what makes different columns comparable.',
        ],
      },
      {
        heading: 'How common each z-score is',
        body: ['For bell-shaped data, about 68% of values have z between −1 and 1, and about 95% have z between −2 and 2. So a z of 3 happens to only about 1 value in 370.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'SPOT THE BUG',
        q: 'You standardise every feature using the mean and standard deviation of the whole dataset, then split it into training and test sets. What is wrong?',
        options: ["Nothing, because standardising doesn't change the data's meaning", 'Information from the test set has leaked into the scaling', 'Standardising should happen after the model is trained', 'The features have become categories'],
        answer: 1,
        why: 'The test data helped set the mean and standard deviation, so it is no longer truly unseen. Work them out from the training set only, then apply the same numbers to the test set.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what does a z-score of −2 mean?',
      model: 'The value is two standard deviations below the mean, which is unusually low.',
      check: 'Mention standard deviations and that it is below average.',
    },
    detail: {
      mechanics: 'Subtract the mean, μ, from your value to see how far it is from typical. Then divide by the standard deviation, σ, to measure that distance in standard deviations. That\'s the formula below.',
      purpose: 'It puts values from different scales onto one shared measure of how unusual they are.',
      steps: ['Work out the mean and standard deviation.', 'Subtract the mean from the value.', 'Divide by the standard deviation.'],
      choices: ['When there are outliers, a sturdier version uses the median and the IQR instead of the mean and standard deviation.'],
      evaluate: ['For bell-shaped data, a z beyond 2 in either direction is unusual, and beyond 3 is very unusual.'],
      practice: ['In scikit-learn, fit a `StandardScaler` on the training data only, then use it to transform the test data.'],
    },
  },

  correlation: {
    hook: 'Ice cream sales rise with drownings, because summer drives both',
    oneLiner: 'How closely two things move together in a straight line.',
    plain: [
      "On hot days, ice cream sales go up and so do drownings. Plot one against the other and the dots line up quite well. The correlation, written r, puts a number on how tightly they line up. It runs from −1 to +1.",
      "Near +1, when one goes up the other reliably goes up. Near −1, when one goes up the other reliably goes down. Near 0, there's no straight-line link. But correlation doesn't show cause. Ice cream doesn't cause drowning, because summer drives both. And r only sees straight lines, so a perfect U-shape can score 0.",
    ],
    useWhen: ['You want a first look at which features move with the thing you are predicting.', 'You want to spot features that carry almost the same information.'],
    watchOut: [
      '**A third factor can drive both.** Before believing a link, ask what else might cause each one.',
      '**Curved links can score near zero.** Always look at the scatter plot, not just the number.',
      '**One extreme point can create or destroy a correlation** in a small dataset.',
    ],
    notWhen: ['You need to know whether one thing causes another. That needs an experiment or a causal method.'],
    inWork: 'Correlation tables are a standard first look at a new dataset.',
    formulaExplain: {
      zx: 'Each x value turned into a z-score, so you can see whether it is above or below its own average.',
      zy: 'Each y value turned into a z-score in the same way.',
      mean: 'Multiply each pair. The result is positive when both are above average or both are below. Averaging the results gives r.',
      r: 'The correlation, from −1 to +1. It shows the strength and direction of a straight-line link.',
    },
    tryIt: {
      setup: [{ label: 'RULE', value: 'r² = the share of the variation a straight line explains' }],
      worked: {
        title: 'Worked example',
        steps: ['Squaring r tells you how much of the up-and-down in y a straight line can explain.', 'r = 0.9 gives r² = 0.9 × 0.9 = 0.81, so about 81%.', 'Negative correlations work the same way. r = −0.6 gives r² = 0.36, because a negative times a negative is positive.', 'So a negative link explains variation just as well as a positive one of the same size.'],
        result: 'r = 0.9 explains 81%, and r = −0.6 explains 36%',
      },
      yourTurn: {
        prompt: 'Work out two more.',
        fields: [
          { label: 'r = 0.8 → r² =', answer: 0.64 },
          { label: 'r = −0.5 → r² =', answer: 0.25 },
        ],
        hints: ['Multiply 0.8 by itself.', 'Multiply −0.5 by itself. The minus sign disappears.'],
        solution: '0.8 × 0.8 = 0.64. (−0.5) × (−0.5) = 0.25.',
        success: 'Correlations shrink when you square them. An r of 0.5 sounds strong, but it leaves 75% of the variation unexplained.',
      },
    },
    prove: [
      {
        heading: 'Where r comes from',
        body: [
          'Turn both columns into z-scores, so above average is positive and below average is negative. Then multiply each pair.',
          'If tall people tend to be heavy, most pairs are both positive or both negative, so most products are positive. If the two move in opposite directions, most products are negative.',
          'Averaging the products gives r. A strong, tidy link gives an average near +1 or −1. No link gives a mix of positives and negatives that averages near 0.',
        ],
      },
      {
        heading: "Why r² isn't r",
        body: ['In a straight-line fit, r² is the share of the variation in y that the line explains. An r of 0.7 explains 0.7 × 0.7 = 49% of it, not 70%.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'SPOT THE FLAW',
        q: 'Users who use the watchlist cancel less often (r = −0.4). Should you push every user into using the watchlist?',
        options: ['Yes, because the watchlist reduces cancelling', 'Not yet, because engaged users may both use watchlists and stay, so test it first', 'No, because r = −0.4 is too weak to matter', 'Yes, but only for new users'],
        answer: 1,
        why: 'Being engaged could cause both things. Only an experiment, such as showing the watchlist prompt to a random half, would tell you whether the watchlist itself keeps people.',
      },
    ],
    explain: {
      prompt: "In one sentence: why doesn't correlation prove cause?",
      model: 'Two things can move together because something else drives both of them, or because the cause runs the other way.',
      check: 'Mention a third factor or the cause running the other way.',
    },
    detail: {
      mechanics: 'Turn both columns into z-scores and multiply them in pairs. The products are positive when both are high or both are low together. Averaging them gives r, which runs from −1 to +1. That\'s the formula below.',
      purpose: 'It measures how closely two columns move together in a straight line.',
      steps: ['Plot the scatter first.', 'Turn both columns into z-scores.', 'Multiply the pairs and average them.'],
      choices: ["The standard version, called Pearson's, looks for straight lines. Spearman's version uses ranks instead, so it catches any steady up-or-down pattern and copes better with outliers."],
      tradeoffs: ['One number hides curves, clusters and outliers. An r near 0 does not mean there is no relationship.'],
      practice: ["In pandas, `df.corr(method='spearman')` gives a quick table of rank correlations."],
    },
  },

  'simpsons-paradox': {
    hook: 'A treatment that wins in every group but loses overall',
    oneLiner: 'A pattern in every group can flip when you combine the groups.',
    plain: [
      "A famous medical study compared two treatments for kidney stones. Treatment A did better on small stones. It also did better on large stones. Yet when you added everyone together, treatment B looked better overall.",
      "The reason is that doctors mostly gave A to the harder cases, the large stones. Combining the groups mixed up how good each treatment was with how hard its cases were. This flip is called Simpson's paradox, and it happens whenever the groups being compared have a different mix of easy and hard cases.",
    ],
    useWhen: ['You are comparing anything where the groups might have a different mix, such as different regions, devices or customer ages.'],
    watchOut: [
      "**Decide which answer to trust using the story behind the data.** If the grouping affects both who gets the treatment and how it turns out, the within-group comparison is usually the fair one.",
      '**Dashboards can show this.** An overall number can fall while every segment improves, just because the mix of segments changed.',
    ],
    notWhen: ['People were randomly assigned. In a proper experiment, randomness balances the mix for you.'],
    inWork: 'Conversion can fall overall while rising on both iPhone and Android, if more traffic moved to the platform that converts less well.',
    tryIt: {
      setup: [
        { label: 'A · SMALL', value: '81 / 87', role: 'param' },
        { label: 'A · LARGE', value: '192 / 263', role: 'param' },
        { label: 'B · SMALL', value: '234 / 270', role: 'hyper' },
        { label: 'B · LARGE', value: '55 / 80', role: 'hyper' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['Large stones first. A succeeded 192 times out of 263: 192 ÷ 263 × 100 ≈ 73%.', 'B succeeded 55 times out of 80: 55 ÷ 80 × 100 ≈ 69%. So A wins on large stones.', 'For an overall rate, add up the successes and the totals across both groups first.', "For A that's (81 + 192) ÷ (87 + 263) = 273 ÷ 350 × 100 = 78%."],
        result: 'A wins on large stones (73% vs 69%), and A is 78% overall',
      },
      yourTurn: {
        prompt: 'Check small stones for A, then work out B overall.',
        fields: [
          { label: 'A small-stone success (%) ≈', answer: 93.1, tolerance: 0.1 },
          { label: 'B overall success (%) ≈', answer: 82.6, tolerance: 0.1 },
        ],
        hints: ['81 ÷ 87, then multiply by 100.', 'Add B\'s successes, 234 + 55, and B\'s totals, 270 + 80. Divide, then multiply by 100.'],
        solution: "A small: 81 ÷ 87 ≈ 93.1%, beating B's 86.7%. So A wins both groups. B overall: 289 ÷ 350 ≈ 82.6%, beating A's 78%.",
        success: 'A wins every group but loses overall, because A was given most of the hard cases. Always ask what the mix is.',
      },
    },
    prove: [
      {
        heading: 'How the flip happens',
        body: [
          "An overall rate is an average of the group rates, weighted by how many of that treatment's cases fell in each group.",
          "A had 263 of its 350 cases in the hard group, so its overall rate leans towards its large-stone rate of 73%. B had only 80 of its 350 cases there, so its overall rate leans towards its easy small-stone rate of 87%.",
          'That difference in mix is enough to push B ahead overall, even though A is better in both groups.',
        ],
      },
      {
        heading: 'The fair comparison',
        body: ['Compare the treatments within each group. If you need one overall number, combine the group results using the same mix for both treatments, for example half small and half large cases.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'EXPLAIN IT',
        q: 'Conversion went up on iPhone and on Android, but fell overall. What is the most likely reason?',
        options: ['The tracking must be broken', 'Traffic shifted towards the platform that converts less well', 'One of the platforms is reporting wrong numbers', 'Overall conversion is calculated differently'],
        answer: 1,
        why: 'When the mix moves towards the weaker segment, the overall rate can fall even though every segment improved. Check the traffic mix before suspecting the data.',
      },
    ],
    explain: {
      prompt: "In one sentence: what causes Simpson's paradox?",
      model: 'Something affects both which group gets the treatment and how things turn out, so combining the groups mixes up the treatment\'s effect with the mix of cases.',
      check: 'Mention a hidden factor or a change in the mix.',
    },
    detail: {
      mechanics: 'An overall rate is a weighted average of group rates. If one option gets more of its cases in a hard group, its overall rate is pulled down, even if it wins inside every group.',
      purpose: 'It warns you that combined numbers can tell the opposite story to the groups.',
      steps: ['Work out the rate inside each group.', 'Work out the combined rate.', 'Compare how the cases are spread across the groups for each option.'],
      choices: ['Report the results group by group, or re-weight both options to the same mix before combining them.'],
      tradeoffs: ['Splitting the data by every possible group will turn up flips by chance. Choose groups that plausibly affect the result.'],
      practice: ['Before comparing two overall rates, ask whether the mix behind them is the same.'],
    },
  },

  'visualising-data': {
    hook: "Anscombe's quartet: same numbers, very different pictures",
    oneLiner: 'Always plot your data. Summary numbers can hide completely different stories.',
    plain: [
      "Anscombe's quartet is four small datasets with almost identical averages, spreads, correlations and best-fit lines. On paper they look the same. Plotted, one is a neat line, one is a curve, one is a line with a single wild point, and one is a vertical stack with one point far away.",
      'Charts show shapes, outliers, clusters and mistakes that summary numbers average away. Looking at a few plots before any modelling is one of the cheapest ways to avoid a wrong conclusion.',
    ],
    useWhen: ['You are starting with any new dataset.', "You are explaining a result, since one good chart usually beats a table."],
    watchOut: [
      "**Bar charts that don't start at zero exaggerate differences.** A 4% gap can look like a threefold one.",
      '**Too many colours turn a chart into a puzzle.** Highlight the one thing that matters and grey out the rest.',
    ],
    notWhen: ['Someone needs an exact figure for a decision. Give the number, and use the chart as support.'],
    inWork: 'Every exploration of new data and every slide for stakeholders.',
    prove: [
      {
        heading: 'Why bar charts start at zero',
        body: [
          'We judge bars by their length. Say two values are 92 and 96, and the axis starts at 90. The bars are 2 and 6 units long, so the second looks three times bigger.',
          "In reality it's only about 4% higher. Starting at zero keeps the lengths honest. Line charts and dot plots are judged by position, not length, so they can safely use a zoomed-in axis.",
        ],
      },
      {
        heading: 'Choosing histogram bins',
        body: ['With too few bars, a histogram hides the shape. With too many, it shows mostly noise. Try a few widths and pick the one where the overall shape is clear.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'WHY',
        q: 'Four datasets have the same mean, spread and correlation. What should you conclude?',
        options: ['They are the same data', 'Nothing yet, because their shapes could be completely different, so plot them', 'A model will fit all four equally well', 'At least one of the summaries must be wrong'],
        answer: 1,
        why: "That's exactly Anscombe's quartet. The summaries match, but the pictures are completely different.",
      },
    ],
    explain: {
      prompt: 'In one sentence: why plot data before modelling it?',
      model: 'Summary numbers can hide curves, outliers, clusters and errors that a chart shows straight away.',
      check: 'Name at least one thing that summaries can hide.',
    },
    detail: {
      mechanics: 'Very different datasets can share the same average, spread and correlation. A plot shows the shape, clusters, outliers and curves that those numbers hide.',
      purpose: 'It finds problems and patterns before you trust any statistic.',
      steps: ['Plot each column on its own, using a histogram.', 'Plot pairs of columns against each other, using a scatter plot.', 'Plot anything over time as a line.', 'Only then work out summary numbers.'],
      choices: ['Use a histogram or box plot for one column, a scatter plot for two, a line chart for time and a bar chart for comparing groups.'],
      tradeoffs: ['Cramming many lines onto one chart hides everything. A row of small charts is usually clearer.'],
      evaluate: ['A good chart lets someone see the main point in about five seconds.'],
      practice: ['In pandas, `df.hist()` gives a quick histogram of every column.'],
    },
  },
};
