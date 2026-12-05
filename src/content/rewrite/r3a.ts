import type { Rewrite } from './types.ts';

/** Layer 3, part 1: statistical inference, rewritten in the app's voice (docs/voice.md). */
export const r3a: Record<string, Rewrite> = {
  'sampling-bias': {
    hook: 'A poll that only rings landlines',
    oneLiner: 'Who ends up in your data decides what it can tell you.',
    plain: [
      "A phone poll that only rings landlines will mostly reach older people, so its results lean towards older people's views. You almost never see everyone you care about, only a sample. If the way that sample was chosen is linked to the answer, collecting more of it doesn't fix the problem.",
      "In fact, more data from a skewed process just makes you more confidently wrong. The fix has to come from how the sample is drawn. If you can't change that, you can reweight the answers so that each group counts as much as it should.",
    ],
    useWhen: ['You are about to trust a survey, panel, set of reviews or "users who did X" dataset.', 'A model trained on one group is about to be used on another.'],
    watchOut: [
      '**People who choose to respond are different.** Those who answer surveys or leave reviews tend to feel more strongly than those who don\'t.',
      "**Looking only at people who stayed hides why others left.**",
      "**A big dataset isn't automatically a fair one.**",
    ],
    notWhen: ['The sample was drawn at random from exactly the group you care about.'],
    inWork: "A churn model trained only on users who finished onboarding has never seen the users most likely to leave.",
    formulaExplain: {
      pop: "Each group's share of everyone you care about, for example from your full user base.",
      samp: "Each group's share of the people who actually responded.",
      div: 'Dividing gives each group a weight. Over-represented groups count less and under-represented ones count more.',
      w: "The weight. It only fixes imbalances you can actually measure, like age.",
    },
    tryIt: {
      setup: [
        { label: 'POPULATION', value: '50% under 30', role: 'gradient' },
        { label: 'SAMPLE', value: '25% under 30', role: 'hyper' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['Half your users are under 30, but only a quarter of survey replies came from them.', 'Weight for under-30s: 0.5 ÷ 0.25 = 2. Each of their answers counts double.', 'The over-30s are the other 50% of users but 75% of replies.', 'Weight for over-30s: 0.5 ÷ 0.75 ≈ 0.67. Each of their answers counts for two thirds.'],
        result: 'weights of 2 and about 0.67',
      },
      yourTurn: {
        prompt: 'Your users are 50% under 35, but 80% of survey replies came from under-35s.',
        fields: [
          { label: 'weight for under-35s =', answer: 0.625, role: 'param' },
          { label: 'weight for 35+ =', answer: 2.5, role: 'param' },
        ],
        hints: ['Share of users ÷ share of replies: 0.5 ÷ 0.8.', 'The over-35s are 50% of users but only 20% of replies: 0.5 ÷ 0.2.'],
        solution: 'Under-35s: 0.5 ÷ 0.8 = 0.625. 35 and over: 0.5 ÷ 0.2 = 2.5.',
        success: 'Each older respondent now counts four times as much as each younger one, which rebalances the survey.',
      },
    },
    prove: [
      {
        heading: "Why more data doesn't help",
        body: [
          'Say 60% of your users like a feature. But fans are twice as likely to answer your survey as everyone else.',
          'Out of 1,000 users, 600 fans and 400 others. If 20% of fans reply and 10% of others reply, you get 120 fans and 40 others. The survey says 120 ÷ 160 = 75% like it.',
          "Survey 10,000 users instead and you get exactly the same 75%, just with more confidence. The bias comes from who replies, not from how many.",
        ],
      },
      {
        heading: 'How weighting fixes it',
        body: ['If you know fans reply at twice the rate, count each fan\'s answer half as much. That turns the 120 fans back into the equivalent of 60, against 40 others: 60 ÷ 100 = 60%. Weighting only works for things you can measure, though.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'SPOT THE BIAS',
        q: 'App store reviews say 80% of users love a new feature. What is the main problem?',
        options: ["There aren't enough reviews to be sure", "Reviewers aren't a random sample of users", 'Reviews are always more negative than reality', 'The feature is too new to judge'],
        answer: 1,
        why: 'People choose whether to write a review, and that choice is linked to how strongly they feel. Fans and angry users are over-represented.',
      },
    ],
    explain: {
      prompt: "In one sentence: why doesn't more data fix sampling bias?",
      model: 'If the way the data is collected is skewed, collecting more of it repeats the same skew, just with more confidence.',
      check: 'Mention the way data is collected, not the amount.',
    },
    detail: {
      mechanics: 'If some groups are more likely to end up in your sample, the results lean towards them. To fix known imbalances, give each group a weight: its share of everyone divided by its share of the sample. That\'s the formula below.',
      purpose: 'It makes sure your conclusions apply to the people you actually care about.',
      steps: ['Say exactly who you want to learn about.', 'Ask how people got into your data.', 'Compare the sample with everyone on things you can measure, such as age or plan.', 'Reweight, or limit your conclusions to the group you actually sampled.'],
      choices: ['You can reweight the answers you have, or go back and collect a properly random sample.'],
      tradeoffs: ['Weighting only fixes imbalances you can measure, and very large weights make results jumpy.'],
      practice: ['Logged-in users, survey responders and app reviewers are rarely typical of all your users.'],
    },
  },

  'standard-error': {
    hook: 'Ten polls of the same race give slightly different answers',
    oneLiner: 'How much a number would change if you collected the data again.',
    plain: [
      "Imagine asking 900 random subscribers whether they'd recommend us, and 10% say yes. Ask a different 900 and you might get 9% or 11%. The standard error tells you how much that number typically jumps between samples. Here it's about 1 percentage point.",
      "Asking more people shrinks it, but slowly. To halve it, you need four times as many people. Note that it describes your estimate, not the people. People can vary a lot while the estimate of their average is very precise.",
    ],
    useWhen: ['You want to put error bars on any number.', 'You want to decide whether two numbers really differ.', 'You are working out how big an experiment needs to be.'],
    watchOut: [
      "**Don't mix it up with the standard deviation.** The standard deviation says how different people are from each other. The standard error says how much your average would change if you collected the data again.",
      "**Several rows per user make it look smaller than it really is.** Count users, not rows.",
    ],
    notWhen: ['You have data on literally everyone, though people often still treat it as one sample from an ongoing process.'],
    inWork: 'Every margin of error and every A/B test result is built on a standard error.',
    formulaExplain: {
      s: 'σ: how much individual values vary. For a yes/no rate p, it is √(p × (1 − p)).',
      n: 'The square root of the sample size. More data means less jumping around, but only with the square root.',
      div: 'Dividing shows how averaging smooths things out. Individual ups and downs partly cancel.',
      se: 'The standard error: the typical size of the error in your estimate, from sampling alone.',
    },
    tryIt: {
      setup: [{ label: 'CONVERSION', value: 'p = 0.10', role: 'gradient' }],
      worked: {
        title: 'Worked example',
        steps: ['10% of 900 users converted, so p = 0.1 and n = 900.', 'For a rate, the standard error is √(p × (1 − p) ÷ n) = √(0.1 × 0.9 ÷ 900) = √0.0001 = 0.01.', 'So the rate is 10%, give or take about 1 percentage point.', 'For an average, divide the spread by √n instead. A spread of 30 with 100 users gives 30 ÷ 10 = 3.'],
        result: 'standard error 0.01 for the rate, and 3 for the average',
      },
      yourTurn: {
        prompt: 'Try a bigger sample, then an average.',
        fields: [
          { label: 'n = 3,600 users: SE =', answer: 0.005, tolerance: 0.0002, role: 'param' },
          { label: 'Mean watch time: σ = 20 min, n = 400 → SE (min) =', answer: 1, role: 'param' },
        ],
        hints: ['Still p = 0.1, so 0.1 × 0.9 = 0.09. Work out √(0.09 ÷ 3,600).', '√400 = 20. Divide 20 by 20.'],
        solution: 'Rate: √(0.09 ÷ 3,600) = 0.005, half the error with four times the users. Average: 20 ÷ 20 = 1 minute.',
        success: 'Standard errors shrink slowly. Each halving costs four times the data.',
      },
    },
    prove: [
      {
        heading: 'Why it is σ divided by √n',
        body: [
          'Adding up n independent values adds their variances, so the total has variance n × σ². The average is the total divided by n, which divides the variance by n × n.',
          'That leaves σ² ÷ n. Taking the square root gives the spread of the average:',
          '$ SE = σ ÷ √n',
        ],
      },
      {
        heading: 'For a yes/no rate',
        body: [
          'A yes/no outcome has a spread of √(p × (1 − p)). So the standard error of a rate is √(p × (1 − p) ÷ n).',
          'With 1,000 users at 20%: √(0.2 × 0.8 ÷ 1,000) ≈ 0.013. Two standard errors either side gives roughly 17.5% to 22.5%.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'Your dashboard shows conversion up 2 points, based on 400 users. Before celebrating, what should you check?',
        options: ['Whether the rise is bigger than the normal week-to-week noise', 'Whether more users visited this week', 'Whether the rise held on mobile and desktop', 'Whether conversion rose last week too'],
        answer: 0,
        why: 'With a rate near 10% and 400 users, the standard error is about 1.5 points. A 2-point move is well within normal noise.',
      },
    ],
    explain: {
      prompt: "In one sentence: what's the difference between the standard deviation and the standard error?",
      model: 'The standard deviation measures how much individual people vary, while the standard error measures how much an estimate, like the average, would change between samples.',
      check: 'Individuals versus the estimate.',
    },
    detail: {
      mechanics: 'If you collected your data again, your estimate would come out a bit different. The standard error is the typical size of that difference: the spread of individuals, σ, divided by the square root of the sample size. That\'s the formula below.',
      purpose: 'It tells you how precise an estimate is.',
      steps: ['Work out how much individual values vary.', 'Divide by the square root of the sample size.', 'Two standard errors either side gives a rough 95% range.'],
      choices: ['The formula works for averages and rates. For trickier numbers, like medians or ratios, bootstrapping is easier.'],
      tradeoffs: ['If the same users appear many times, the formula makes estimates look more precise than they are.'],
      practice: ['When users appear in many rows, work out the result per user first, or use methods that group rows by user.'],
    },
  },

  mle: {
    hook: 'The coin bias that best explains 7 heads in 10 flips',
    oneLiner: 'Choose the settings that make the data you saw most likely.',
    plain: [
      "You flip a coin 10 times and get 7 heads. What is your best guess for how often this coin lands heads? Ask which value would make 7 out of 10 least surprising. A coin that lands heads 30% of the time would rarely do this. A coin that lands heads 70% of the time does it most easily. So your best guess is 0.7.",
      "That reasoning is called maximum likelihood, and it is how most models are fitted. For simple cases it gives the obvious answer. The method matters for complex models, where the most likely settings aren't obvious and a computer has to search for them.",
    ],
    useWhen: ['You are fitting almost any statistical or machine learning model.', 'You want to understand what a loss function is really doing.'],
    watchOut: [
      "**Tiny samples give extreme answers.** 2 heads in 2 flips makes the best guess 100%. Adding a prior, or regularisation, fixes this.",
      "**It finds the best settings for the model you chose,** even if that model is the wrong shape for the data.",
    ],
    notWhen: ['You need to say how uncertain the estimate is. Add standard errors, or use a Bayesian approach.'],
    inWork: "Training a classifier by minimising log-loss is maximum likelihood in disguise.",
    formulaExplain: {
      th: 'θ: one possible value of the setting, such as how often a coin lands heads.',
      lik: 'The likelihood: how probable the data you saw would be if θ were the true value.',
      arg: 'argmax means "the value that makes this biggest". So choose the θ with the highest likelihood.',
      hat: 'θ̂, read "theta hat": the best estimate.',
    },
    tryIt: {
      setup: [{ label: 'COIN', value: '7 heads in 10 flips', role: 'param' }],
      worked: {
        title: 'Worked example',
        steps: ['For yes/no data, the most likely rate is simply the share you saw.', '7 heads in 10 flips gives 7 ÷ 10 = 0.7.', 'For counts per day, like support tickets, the most likely rate is the average count.', 'Counts of 1, 3 and 2 give (1 + 3 + 2) ÷ 3 = 2 per day.'],
        result: 'best guesses of 0.7 for the coin and 2 per day for the tickets',
      },
      yourTurn: {
        prompt: 'Two more best guesses.',
        fields: [
          { label: '30 clicks from 200 impressions: p̂ =', answer: 0.15, role: 'param' },
          { label: 'Poisson counts 2, 4, 3, 5, 6: λ̂ =', answer: 4, role: 'param' },
        ],
        hints: ['The share you saw: 30 ÷ 200.', 'The average count: add them up and divide by 5.'],
        solution: 'Clicks: 30 ÷ 200 = 0.15. Counts: 20 ÷ 5 = 4.',
        success: 'For simple models, the most likely value is the obvious one. The method matters for complex models with many settings.',
      },
    },
    prove: [
      {
        heading: 'Checking the coin',
        body: [
          'How likely are 7 heads in 10 flips for different coins? For a coin with p = 0.5, about 0.117. For p = 0.6, about 0.215. For p = 0.7, about 0.267. For p = 0.8, about 0.201.',
          'The likelihood peaks at p = 0.7, exactly the share of heads you saw. Doing this with algebra for any count gives the same rule: the best guess is the observed share.',
        ],
      },
      {
        heading: 'Why least squares is a special case',
        body: ["If a model's errors follow a bell curve, the most likely settings turn out to be the ones that make the squared errors as small as possible. So ordinary least-squares regression is maximum likelihood, assuming bell-shaped errors."],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'CONNECT',
        q: 'Training logistic regression by minimising log-loss is the same as…',
        options: ['Maximising accuracy', 'Maximum likelihood', 'Using as few features as possible', 'Bayesian updating with a strong prior'],
        answer: 1,
        why: 'Log-loss is the negative log of the likelihood, so making it as small as possible makes the likelihood as big as possible.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what does maximum likelihood choose?',
      model: 'It chooses the settings under which the data you actually saw would have been most likely.',
      check: 'Mention the observed data being most likely.',
    },
    detail: {
      mechanics: 'Try possible values of a setting, θ, and score how likely each one makes the data you saw. Pick the value with the highest score as your estimate, θ̂. That\'s the formula below.',
      purpose: 'It is a general recipe for fitting a model\'s settings to data.',
      steps: ['Write down how likely the data would be for any given setting.', 'Take logs, because adding is easier than multiplying.', 'Find the setting that gives the highest value, by algebra or with an optimiser.'],
      choices: ['Plain maximum likelihood uses only the data. Adding a prior gives a steadier estimate, much like regularisation. A full Bayesian approach keeps the whole range of believable values.'],
      tradeoffs: ['With little data or many settings it can overfit, and on its own it gives one best guess with no sense of uncertainty.'],
      practice: ['Linear regression and logistic regression are both fitted this way.'],
    },
  },

  'confidence-intervals': {
    hook: "A poll's margin of error",
    oneLiner: 'An estimate with an honest margin of error around it.',
    plain: [
      "A poll says 42% will vote yes, plus or minus 3 points. That \"plus or minus\" is a confidence interval. A 95% interval is roughly the estimate plus or minus 2 standard errors. It comes from a method that, if you repeated the whole study many times, would capture the true value 95% of the time.",
      "Report ranges, not just single numbers. \"Conversion rose 1.2 points, somewhere between 0.3 and 2.1\" tells a decision-maker far more than \"conversion rose 1.2 points\".",
    ],
    useWhen: ['You are reporting any number that comes from a sample.', 'You want to show whether a change could plausibly be zero.'],
    watchOut: [
      '**Strictly, the 95% describes the method, not this one range.** In everyday use, people read it as "we\'re 95% sure", which is close enough with plenty of data.',
      "**Overlapping ranges don't always mean no difference.** Two ranges can overlap a little and the difference still be real.",
    ],
    notWhen: ['You have a tiny sample or very lopsided data. Use bootstrapping or exact methods instead.'],
    inWork: 'A/B test results, error bars on dashboards and forecast ranges.',
    formulaExplain: {
      est: 'Your best guess: the measured rate, average or difference.',
      z: 'How many standard errors to go out. 1.96 gives 95%, and 2.58 gives 99%.',
      se: 'The standard error: how much the estimate would change between samples.',
      pm: 'The range goes the same distance below and above the estimate.',
    },
    tryIt: {
      setup: [{ label: 'CONVERSION', value: '10% with SE 1 point', role: 'param' }],
      worked: {
        title: 'Worked example',
        steps: ['Conversion is 10%, with a standard error of 1 point.', 'Go out 1.96 standard errors: 1.96 × 1 = 1.96 points.', 'Lower end: 10 − 1.96 ≈ 8%. Upper end: 10 + 1.96 ≈ 12%.'],
        result: '95% range: about 8% to 12%',
      },
      yourTurn: {
        prompt: 'Average watch time is 50 minutes, with a standard error of 2 minutes.',
        fields: [
          { label: 'lower end =', answer: 46.08, tolerance: 0.02 },
          { label: 'upper end =', answer: 53.92, tolerance: 0.02 },
        ],
        hints: ['1.96 × 2 = 3.92. Take it off 50.', 'Add 3.92 to 50.'],
        solution: '50 − 3.92 = 46.08 and 50 + 3.92 = 53.92 minutes.',
        success: 'Estimate plus or minus 1.96 standard errors is the most-used formula in applied statistics.',
      },
    },
    prove: [
      {
        heading: 'Why 1.96',
        body: [
          'Averages follow a bell curve around the true value, with a width of one standard error. On any bell curve, 95% of values land within 1.96 widths of the middle.',
          "So 95% of the time, your estimate lands within 1.96 standard errors of the truth. Turning that around, the range from estimate − 1.96 SE to estimate + 1.96 SE catches the truth 95% of the time.",
        ],
      },
      {
        heading: 'What the 95% is about',
        body: ['The true value is fixed. What changes from study to study is the range. If 100 teams each ran the study and built a 95% range, about 95 of those ranges would contain the true value.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'READ IT',
        q: 'An uplift has a 95% range of −0.5 to +2.5 points. What can you say?',
        options: ['It definitely worked, because most of the range is positive', 'The effect could plausibly be zero or slightly negative, so it isn\'t conclusive yet', 'It definitely failed, because the range includes negatives', 'The effect is 2.5 points'],
        answer: 1,
        why: 'Zero sits inside the range, so the data is consistent with no effect at all. It is also consistent with a useful gain, which is why it is inconclusive.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what does a wide confidence interval tell you?',
      model: "That the data so far can't pin the value down precisely, so a wide range of values are still believable.",
      check: 'Mention uncertainty or a lack of precision.',
    },
    detail: {
      mechanics: 'Take your estimate and go 1.96 standard errors either side of it to get a 95% range. That\'s the formula below. The method catches the true value in 95% of repeated studies.',
      purpose: 'It gives any estimate an honest margin of error.',
      steps: ['Work out the estimate.', 'Work out its standard error.', 'Multiply the standard error by 1.96.', 'Subtract it from the estimate and add it to the estimate.'],
      choices: ['The bell-curve method suits big samples. Small samples use the t-distribution. Awkward numbers like medians suit bootstrapping. Rates close to 0% or 100% have their own improved formula.'],
      evaluate: ['Ask two questions. Does the range include zero? And is it narrow enough to make the decision?'],
      practice: ['Write results like "+3.2% (95% range +1.1% to +5.3%)" rather than just "+3.2%".'],
    },
  },

  'hypothesis-tests': {
    hook: 'A courtroom: innocent until proven guilty',
    oneLiner: 'How surprising would this result be if nothing were really going on?',
    plain: [
      "A court starts by assuming the defendant is innocent, then asks whether the evidence is too unlikely to fit that story. A hypothesis test works the same way. It starts by assuming there is no real effect, called the null hypothesis, and asks how surprising your data would be if that were true.",
      "The p-value measures that surprise. It is the chance of a result at least this extreme if there were no real effect. A small p-value, usually below 0.05, means your data sits awkwardly with \"no effect\". It doesn't tell you how big or important the effect is.",
    ],
    useWhen: ['You want to know whether an A/B test result is more than noise.', 'You want to check whether a model improvement is real.'],
    watchOut: [
      "**A p-value isn't the chance there's no effect.** It is the chance of data this extreme if there were no effect.",
      '**"Significant" doesn\'t mean big.** With enough data, a tiny, useless effect will be significant.',
      '**Checking every day and stopping at the first p below 0.05** makes false alarms far more likely.',
    ],
    notWhen: ['You want the chance that a change is better, or the likely size of the effect. Use ranges or Bayesian methods.'],
    inWork: 'Every A/B test result, and every "is this difference real?" question.',
    formulaExplain: {
      diff: 'The gap between what you saw and what "no effect" would predict.',
      se: 'The noise: how much results jump around by chance alone.',
      div: 'Dividing measures the gap in units of noise.',
      z: 'The test score. Beyond about 2 in either direction, the result would be unusual if there were no effect.',
    },
    tryIt: {
      setup: [
        { label: 'A/B DIFFERENCE', value: '+1.5 points', role: 'gradient' },
        { label: 'SE OF DIFFERENCE', value: '1 point', role: 'hyper' },
      ],
      note: 'Rough p-values for a z score: z = 1 → 0.32, z = 1.5 → 0.13, z = 2 → 0.046, z = 2.5 → 0.012.',
      worked: {
        title: 'Worked example',
        steps: ['B beat A by 2 points, and the standard error of the difference is 1 point.', 'Test score: z = 2 ÷ 1 = 2.', 'From the note, z = 2 gives p ≈ 0.046.', 'That is just under 0.05, so by the usual rule it counts as significant.'],
        result: 'z = 2, p ≈ 0.046',
      },
      yourTurn: {
        prompt: 'Now the gap is 1.5 points, with the same standard error of 1 point.',
        fields: [
          { label: 'z =', answer: 1.5, role: 'param' },
          { label: 'two-sided p ≈', answer: 0.134, tolerance: 0.003 },
        ],
        hints: ['Divide the gap by the standard error: 1.5 ÷ 1.', 'Look up z = 1.5 in the note.'],
        solution: 'z = 1.5, and p ≈ 0.13, which is not significant by the usual rule.',
        success: '"Not significant" isn\'t the same as "no effect". The 95% range here runs from about −0.5 to +3.5 points, which still allows a useful gain.',
      },
    },
    prove: [
      {
        heading: 'The logic, step by step',
        body: [
          'Assume there is no real effect. Then the gap between A and B is pure noise, and noise follows a bell curve with a width of one standard error.',
          'Your gap was 2.4 standard errors. Under that bell curve, a gap at least that large in either direction happens about 1.6% of the time. That is the p-value, 0.016.',
          "Because 0.016 is below 0.05, you reject the idea of no effect at the 5% level.",
        ],
      },
      {
        heading: "What it isn't",
        body: ["A p-value of 0.016 doesn't mean there's a 1.6% chance of no effect. Turning it into that would need Bayes' theorem and a prior, which is what Bayesian tests do."],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'READ IT',
        q: 'A test on 10 million users finds an uplift of 0.01 points, with p = 0.004. What is the right conclusion?',
        options: ['A big win, ship it', 'Probably real but tiny, so check whether 0.01 points matters to the business', 'Probably a false alarm, because the effect is so small', 'The test must be broken'],
        answer: 1,
        why: 'Huge samples make tiny effects significant. Judge the size of the effect, not just the p-value.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what does a p-value of 0.03 mean?',
      model: 'If there were truly no effect, a result at least this extreme would happen about 3% of the time.',
      check: 'It assumes there is no effect.',
    },
    detail: {
      mechanics: 'Take the gap between what you saw and what "no effect" would predict, and divide by the noise, the standard error. That gives a test score, z. That\'s the formula below. The p-value is how often a gap that big would turn up by chance alone.',
      purpose: 'It judges whether a result is likely to be more than random noise.',
      steps: ['State the "no effect" assumption.', 'Choose your cut-off before looking, usually 0.05.', 'Work out the test score.', 'Find the p-value and compare it with the cut-off.'],
      choices: ['A two-sided test looks for a change in either direction, and is the usual default. A one-sided test only looks for a change in one direction.'],
      tradeoffs: ["A small p-value says the result would be surprising if nothing were happening. It doesn't say the effect is large or important."],
      evaluate: ['Always report the size of the effect and its range alongside the p-value.'],
    },
  },

  'errors-power': {
    hook: 'A false fire alarm, or a fire the alarm missed',
    oneLiner: 'False alarms, missed effects, and how big a test needs to be.',
    plain: [
      "A smoke alarm can go wrong in two ways. It can go off when there is no fire, a false alarm. Or it can stay silent during a real fire, a miss. Tests make the same two mistakes. Declaring an effect that isn't there is a Type I error, and the usual allowance for it is 5%. Missing a real effect is a Type II error.",
      "Power is the chance of catching a real effect of a given size, and teams usually aim for 80%. Small effects need big samples. A handy rule says users needed per group ≈ 16 × the noise ÷ the effect squared. Halving the effect you want to catch needs four times the users.",
    ],
    useWhen: ['You are planning any experiment, before it starts.', 'You need to explain why a test came back inconclusive.'],
    watchOut: [
      '**Tests that are too small miss real effects,** and the few effects they do catch tend to look bigger than they really are.',
      '**Assuming a big effect makes a test look cheap.** Be realistic about the size of effect you can expect.',
    ],
    notWhen: ['Your traffic can never reach the size you need. Look for bigger changes, a more sensitive metric, or a Bayesian decision approach.'],
    inWork: 'Sample-size calculators for A/B tests use exactly this trade-off.',
    formulaExplain: {
      k: 'A fixed number, 16, that builds in the usual 5% false-alarm rate and 80% power.',
      s: 'σ², the noise: how much the metric varies. For a rate p, it is p × (1 − p).',
      d: 'δ, the smallest effect you care about, squared. Squaring is why halving the effect needs four times the users.',
      n: 'How many users each version needs.',
    },
    tryIt: {
      setup: [{ label: 'BASELINE', value: 'conversion 10%, so σ² = 0.09', role: 'gradient' }],
      worked: {
        title: 'Worked example',
        steps: ['Conversion is 10%, so the noise is 0.1 × 0.9 = 0.09.', 'You want to detect a 1-point change, so δ = 0.01 and δ² = 0.0001.', 'Users per group: 16 × 0.09 ÷ 0.0001 = 14,400.'],
        result: '14,400 users per group',
      },
      yourTurn: {
        prompt: 'Now change the size of effect you want to detect.',
        fields: [
          { label: 'δ = 2 points: n per arm ≈', answer: 3600, tolerance: 1, role: 'param' },
          { label: 'δ = 0.5 points: n per arm ≈', answer: 57600, tolerance: 1, role: 'param' },
        ],
        hints: ['δ = 0.02, so δ² = 0.0004. Work out 16 × 0.09 ÷ 0.0004.', 'δ = 0.005, so δ² = 0.000025. Work out 16 × 0.09 ÷ 0.000025.'],
        solution: '2 points: 3,600 per group. Half a point: 57,600 per group.',
        success: 'Halve the effect and you need four times the sample. Decide what size of effect matters before you test.',
      },
    },
    prove: [
      {
        heading: 'Where the 16 comes from',
        body: [
          'To catch a real effect 80% of the time, while keeping false alarms to 5%, the effect needs to be about 2.8 standard errors big. That 2.8 is 1.96, for the false-alarm cut-off, plus 0.84, for 80% power.',
          'Comparing two groups doubles the noise, and squaring 2.8 gives about 7.8. Doubling that gives roughly 16.',
        ],
      },
      {
        heading: 'Why small effects cost so much',
        body: ['The standard error shrinks with the square root of the sample size. To make an effect half the size look just as big in standard errors, the standard error must halve, and that needs four times the data.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'DIAGNOSE',
        q: 'A test with 300 users per group finds no significant difference. What is the most likely issue?',
        options: ['The two versions perform identically', 'The test was too small to detect realistic effects', 'The p-value was calculated wrongly', 'The test ran for too long'],
        answer: 1,
        why: 'Small tests can only detect huge effects, so "not significant" from a tiny test says very little.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what is statistical power?',
      model: 'It is the chance that a test detects a real effect of a given size, rather than missing it.',
      check: 'Detecting a real effect.',
    },
    detail: {
      mechanics: 'A false alarm, Type I, happens with chance α. A missed effect, Type II, happens with chance β, and power is 1 − β. Users needed per group ≈ 16 × the noise σ² ÷ the effect δ², for a 5% false-alarm rate and 80% power. That\'s the formula below.',
      purpose: 'It sizes experiments so they can actually detect the effects you care about.',
      steps: ['Decide the smallest effect worth acting on.', 'Estimate the noise from past data.', 'Choose your false-alarm rate and power.', 'Work out the users needed per group.'],
      choices: ['90% power needs about 1.3 times as many users as 80% power.'],
      tradeoffs: ['Tests that are too small miss real effects, and exaggerate the ones they do find.'],
      practice: ['Run a sample-size calculation before every A/B test, and write down the effect you are designing for.'],
    },
  },
};
