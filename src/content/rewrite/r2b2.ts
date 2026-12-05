import type { Rewrite } from './types.ts';

/** Layer 2B, part 2: Bayesian thinking, rewritten in the app's voice (docs/voice.md). */
export const r2b2: Record<string, Rewrite> = {
  'conjugate-pairs': {
    hook: 'Updating the expected number of streams per hour',
    oneLiner: 'Starting beliefs that make updating as easy as adding.',
    plain: [
      "For a yes/no rate, you saw that updating can be just addition. The same trick works for other kinds of data, as long as you pick the right shape for your starting belief.",
      "For counts over time, like errors per day, use a Gamma(α, β) curve. Think of α as events you have already seen and β as the time they took. If you then see k more events in t more days, the curve becomes Gamma(α + k, β + t). Count the events, count the time, and add. For averages, a Normal starting belief works the same way. These matching pairs are called conjugate pairs.",
    ],
    useWhen: ['You want fast, easy-to-explain updates for rates, counts or averages.'],
    watchOut: ["**Convenience isn't the same as truth.** Make sure the shape you pick actually matches what you believe."],
    notWhen: ['Your model is complicated. Then use simulation methods such as MCMC instead.'],
    inWork: "Updating a new title's expected streams per hour as the first data arrives.",
    formulaExplain: {
      a: 'α works like the number of events you had already seen before collecting data.',
      b: 'β works like the amount of time those imaginary events took.',
      k: 'Add the real number of events you saw to α.',
      t: 'Add the real time you watched for to β. The best estimate of the rate is then (α + k) ÷ (β + t).',
    },
    tryIt: {
      setup: [
        { label: 'PRIOR', value: 'Gamma(4, 2)', role: 'hyper' },
        { label: 'DATA', value: '6 errors in 3 days', role: 'gradient' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['The prior Gamma(4, 2) is like having seen 4 errors in 2 days, so about 2 a day.', 'Add the new events to α: 4 + 6 = 10.', 'Add the new time to β: 2 + 3 = 5.', 'The best estimate is α ÷ β = 10 ÷ 5 = 2 errors a day.'],
        result: 'Gamma(10, 5), about 2 errors a day',
      },
      yourTurn: {
        prompt: 'Your prior for sign-ups per day is Gamma(6, 3). You then see 14 sign-ups in 4 days.',
        fields: [
          { label: 'new α =', answer: 20, role: 'hyper' },
          { label: 'new β =', answer: 7, role: 'hyper' },
          { label: 'posterior mean per day =', answer: 2.857, tolerance: 0.01, role: 'param' },
        ],
        hints: ['Add the sign-ups to α: 6 + 14.', 'Add the days to β: 3 + 4.', 'Divide the new α by the new β: 20 ÷ 7.'],
        solution: 'Gamma(20, 7). The best estimate is 20 ÷ 7 ≈ 2.86 sign-ups a day.',
        success: 'Count the events, count the time, add them on. That is the whole update.',
      },
    },
    prove: [
      {
        heading: 'The estimate is a blend',
        body: [
          'The prior Gamma(6, 3) on its own says 6 ÷ 3 = 2 sign-ups a day. The new data on its own says 14 ÷ 4 = 3.5 a day.',
          'The updated estimate, 20 ÷ 7 ≈ 2.86, sits between them. The prior is worth 3 days and the data is worth 4 days, so the answer sits a bit closer to the data.',
          'Watch for longer and the data counts for more and more, so the estimate moves towards the observed rate.',
        ],
      },
      {
        heading: 'The same idea for averages',
        body: ['With a Normal starting belief about an average, the update blends your prior average and the data\'s average. Each is weighted by how certain it is, so a big, low-noise sample pulls the answer strongly towards the data.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'Your prior for errors per day is Gamma(4, 2). You see 6 errors in 3 days. What is the updated curve?',
        options: ['Gamma(10, 5)', 'Gamma(6, 3)', 'Gamma(4, 5)', 'Gamma(10, 2)'],
        answer: 0,
        why: 'Add the events to α (4 + 6 = 10) and the days to β (2 + 3 = 5).',
      },
    ],
    explain: {
      prompt: 'In one sentence: what makes a prior "conjugate"?',
      model: 'After updating with the data, the belief stays the same kind of curve, so updating is a simple formula like adding counts.',
      check: 'Mention staying the same kind of curve.',
    },
    detail: {
      mechanics: 'Some starting curves keep their shape after updating, so the update is just addition. For counts over time, add the events seen to α and the time watched to β. That\'s the formula below.',
      purpose: 'It gives quick, exact updates for counts, rates and averages.',
      steps: ['Match the data: yes/no outcomes use a Beta curve, counts over time use a Gamma, and averages use a Normal.', 'Set the prior so its numbers reflect what you already believe.', 'Add the new data to those numbers.'],
      choices: ['Beta for conversion rates, Gamma for events per hour or day, Normal for averages.'],
      tradeoffs: ['These shortcuts are handy, but the curve shape might not match what you really believe. Simulation methods are more flexible.'],
      practice: ['Incident rates, error rates and sign-ups per day can all be tracked this way with almost no code.'],
    },
  },

  'choosing-priors': {
    hook: 'Asking an expert, or keeping an open mind',
    oneLiner: 'How much you assume before seeing data, and why it matters most when data is scarce.',
    plain: [
      "A trailer gets 3 plays from its first 5 views. Is its play rate really 60%? Past trailers almost always land between 5% and 25%, so probably not. A prior lets you bring that knowledge in.",
      "A flat prior treats every value as equally believable. A weak prior gently prefers sensible values. An informative prior uses real knowledge, such as your history of past trailers. With little data, the choice shapes the answer a lot. With lots of data, any sensible prior ends up in the same place. In that way a prior acts like a brake that stops tiny samples producing extreme answers.",
    ],
    useWhen: ['You have small samples, such as new titles, new markets or rare segments.', 'You have reliable history about which values are realistic.'],
    watchOut: [
      '**An overconfident prior can bury a real surprise.** If a new title genuinely is a breakout hit, a heavy prior will be slow to admit it.',
      '**"Flat" is still an assumption.** Say clearly what you assumed.',
    ],
    notWhen: ["You have plenty of data. The prior barely matters then, so don't agonise over it."],
    inWork: "Using your catalogue's history as the prior for each new title is called empirical Bayes.",
    tryIt: {
      setup: [{ label: 'DATA', value: '3 plays from 5 views', role: 'param' }],
      worked: {
        title: 'Worked example',
        steps: ['A different trailer: 1 play from its first 2 views.', 'Flat prior Beta(1, 1): add 1 play and 1 non-play to get Beta(2, 2). The estimate is 2 ÷ 4 = 0.5.', 'Informative prior Beta(10, 90), which says "about 10%, fairly sure": add the same data to get Beta(11, 91).', 'The estimate is 11 ÷ 102 ≈ 0.11.'],
        result: 'flat prior 0.5, informative prior 0.11',
      },
      yourTurn: {
        prompt: 'Now the trailer with 3 plays from 5 views. Compare the two priors.',
        fields: [
          { label: 'Flat Beta(1, 1): posterior mean ≈', answer: 0.571, tolerance: 0.002 },
          { label: 'Informative Beta(20, 80): posterior mean ≈', answer: 0.219, tolerance: 0.002 },
        ],
        hints: ['3 plays and 2 non-plays: Beta(1 + 3, 1 + 2) = Beta(4, 3). Then 4 ÷ 7.', 'Beta(20 + 3, 80 + 2) = Beta(23, 82). Then 23 ÷ 105.'],
        solution: 'Flat: 4 ÷ 7 ≈ 0.57. Informative: 23 ÷ 105 ≈ 0.22.',
        success: 'With 5 data points, the prior is most of the answer. With 5,000, it would hardly matter.',
      },
    },
    prove: [
      {
        heading: 'A prior is worth a certain amount of data',
        body: [
          'A Beta(a, b) prior behaves like a + b views you have already seen. So Beta(2, 18) says "about 10%" with the weight of 20 views.',
          'Put it against 200 real views and the prior gets 20 out of 220 views\' worth of say, about 9%. Against 5 real views it would get 20 out of 25, which is 80%.',
        ],
      },
      {
        heading: 'Checking whether it matters',
        body: ['Run the analysis with two or three reasonable priors. If the conclusion stays the same, the prior isn\'t doing much. If it flips, the data is too thin to decide, and you should say so.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'JUDGE',
        q: 'When does the choice of prior matter least?',
        options: ['When you have very little data', 'When you have lots of data', 'When the prior is flat', "When it's based on expert opinion"],
        answer: 1,
        why: 'As the data grows, it outweighs any reasonable prior, so people who started from different priors end up agreeing.',
      },
    ],
    explain: {
      prompt: 'In one sentence: how does a prior stop small samples giving extreme answers?',
      model: 'It acts like extra data pointing at sensible values, so a handful of real observations can\'t drag the estimate to an extreme.',
      check: 'Mention pulling estimates towards sensible values.',
    },
    detail: {
      mechanics: 'A prior states what you believe before seeing data. A flat prior treats every value as equally believable, a weak prior rules out silly values, and an informative prior uses past evidence. The more data you collect, the less the prior matters.',
      purpose: 'It makes your assumptions visible and keeps estimates steady when data is scarce.',
      steps: ['Ask which values are realistic, from experience or history.', 'Pick a prior that covers that range.', 'Check it makes sense by imagining data it would produce.'],
      choices: ['A weak prior is a safe default. An informative one is worth it when you have good history, such as past A/B tests.'],
      tradeoffs: ['An informative prior reduces noise but can mislead if the past is different from now.'],
      practice: ['Write your prior down in the analysis, so others can see and question it.'],
    },
  },

  'posterior-predictive': {
    hook: "Predicting next week's views, uncertainty included",
    oneLiner: 'Predicting the next data point, with all your uncertainty included.',
    plain: [
      "You want to forecast how many people will click a trailer next week. The simple approach plugs in your single best guess for the click rate. But you aren't sure of that rate, so the forecast should be a little wider to reflect it.",
      "The posterior predictive does this properly. It makes a prediction for every believable click rate, then averages them, giving more weight to the more believable ones. The result includes two kinds of uncertainty: ordinary randomness, plus not knowing the rate exactly.",
    ],
    useWhen: ["You are forecasting next week's conversions, views or demand with honest ranges.", 'You want to check a model, by seeing whether data it simulates looks like the real thing.'],
    watchOut: ['**Plugging in one best guess makes forecasts too confident.** The real range is wider.'],
    notWhen: ['You only care about the rate itself, not about future data.'],
    inWork: "Giving a range for a new title's second week of views.",
    formulaExplain: {
      num: 'The imaginary successes in your prior, a, plus the real successes you saw, k.',
      den: 'The imaginary views in your prior, a + b, plus the real views you saw, n.',
      div: 'Dividing gives the best estimate of the rate, blending the prior and the data.',
      p: 'The chance the next person succeeds, averaged over every believable rate rather than one guess.',
    },
    tryIt: {
      setup: [
        { label: 'PRIOR', value: 'Beta(1, 1)', role: 'hyper' },
        { label: 'DATA', value: '3 of 8', role: 'gradient' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['The prior Beta(1, 1) is worth 1 imaginary success out of 2 imaginary tries.', 'You saw 3 successes out of 8.', 'Chance the next one succeeds: (1 + 3) ÷ (2 + 8) = 4 ÷ 10 = 0.4.'],
        result: 'a 0.4 chance the next one succeeds',
      },
      yourTurn: {
        prompt: "Your prior for a trailer's click rate is Beta(2, 8). Then 30 out of 100 viewers click.",
        fields: [{ label: 'P(next viewer clicks) =', answer: 0.291, tolerance: 0.005, role: 'param' }],
        hints: ['Imaginary clicks plus real clicks: 2 + 30. Imaginary views plus real views: 10 + 100. Divide.'],
        solution: '(2 + 30) ÷ (10 + 100) = 32 ÷ 110 ≈ 0.29.',
        success: 'The prior nudges the raw 30% slightly towards its own 20%.',
      },
    },
    prove: [
      {
        heading: 'Averaging over every believable rate',
        body: [
          'Say you think the click rate is either 20% or 40%, each equally likely. For the next viewer, the chance of a click is 0.5 × 0.2 + 0.5 × 0.4 = 0.3.',
          'That is a weighted average of the predictions from each possible rate. With a smooth curve of believable rates, you do the same thing with every rate on the curve. For a Beta curve, that average works out to (a + k) ÷ (a + b + n).',
        ],
      },
      {
        heading: 'Why forecasts get wider',
        body: ['When forecasting many future viewers, plugging in one rate only allows for random ups and downs. Averaging over rates adds the chance that the rate itself is higher or lower than you think, so the range of likely totals is wider, and more honest.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'Why is a posterior predictive range wider than one that plugs in a single best-guess rate?',
        options: ['Because of rounding', "It includes uncertainty about the rate itself, not just random chance", 'Because it uses less of the data', "It isn't wider, they are always identical"],
        answer: 1,
        why: "It allows for two kinds of uncertainty: not knowing the exact rate, and ordinary randomness in what happens next.",
      },
    ],
    explain: {
      prompt: 'In one sentence: what does the posterior predictive give you?',
      model: 'It gives the range of likely future data, averaged over every believable value of the rate, weighted by how believable each one is.',
      check: 'Mention future data and averaging over possible rates.',
    },
    detail: {
      mechanics: 'Instead of plugging in one best-guess rate, make a prediction for every believable rate and average them, weighting by how believable each is. For a Beta curve, the chance the next one succeeds is (prior successes + real successes) ÷ (prior views + real views). That\'s the formula below.',
      purpose: 'It predicts future data with all your uncertainty included.',
      steps: ['Get the updated belief about the rate.', 'Draw many believable rates from it.', 'Simulate future data from each one.', 'Summarise all the simulated results as a range.'],
      choices: ['Simple cases have a formula. Everything else can be done by simulation.'],
      evaluate: ['Simulate data from your fitted model and compare it with the real data. If they look different, the model is missing something.'],
      practice: ["Forecast next week's sign-ups as a range, such as 1,800 to 2,400, rather than a single number."],
    },
  },

  'credible-intervals': {
    hook: '"95% sure it\'s in here" versus "95% of ranges built this way catch it"',
    oneLiner: 'A range you can honestly say you are 95% sure about.',
    plain: [
      "A 95% credible interval is a range that contains the true value with 95% probability, given your data and your prior. It means exactly what most people assume a range means: \"we're 95% sure it's in here\".",
      "The more common confidence interval means something subtler. If you repeated the whole study many times, 95% of the ranges built this way would contain the true value. In practice, with a decent amount of data, the two usually look almost identical.",
    ],
    useWhen: ['You want to describe uncertainty in plain English to stakeholders.', 'You are reporting a Bayesian A/B test or forecast.'],
    watchOut: [
      '**With little data, the prior affects the range.** Say what prior you used.',
      "**A wide range is useful information.** It is an honest way of saying \"we don't know yet\".",
    ],
    notWhen: ['You need a guarantee about how often a method is wrong across many repeated studies. That is what confidence intervals provide.'],
    inWork: '"The play rate is 7.5%, most likely between 6.3% and 8.7%" is a credible-interval sentence.',
    tryIt: {
      setup: [{ label: 'POSTERIOR', value: 'mean 0.075, sd 0.006 (bell-shaped)', role: 'param' }],
      note: 'For a bell-shaped curve, 95% of the probability lies within about 2 standard deviations of the middle.',
      worked: {
        title: 'Worked example',
        steps: ['A belief curve has its middle at 0.50 and a standard deviation of 0.05.', 'Two standard deviations is 2 × 0.05 = 0.10.', 'Lower end: 0.50 − 0.10 = 0.40. Upper end: 0.50 + 0.10 = 0.60.'],
        result: '95% range: 0.40 to 0.60',
      },
      yourTurn: {
        prompt: "Now trailer B's play rate: middle 0.075, standard deviation 0.006.",
        fields: [
          { label: 'lower end ≈', answer: 0.063, tolerance: 0.001 },
          { label: 'upper end ≈', answer: 0.087, tolerance: 0.001 },
        ],
        hints: ['Two standard deviations is 2 × 0.006 = 0.012. Take it off 0.075.', 'Add 0.012 to 0.075.'],
        solution: '0.075 − 0.012 = 0.063 and 0.075 + 0.012 = 0.087. So "most likely between 6.3% and 8.7%".',
        success: 'That sentence is something stakeholders can act on, and under the model it is literally true.',
      },
    },
    prove: [
      {
        heading: 'Reading the range off the belief curve',
        body: [
          'Your updated belief about a rate is a curve. Cut off the lowest 2.5% of it and the highest 2.5%. What remains is a range holding 95% of your belief.',
          'For a bell-shaped curve, those cut points sit about 2 standard deviations either side of the middle, which is the shortcut used above.',
        ],
      },
      {
        heading: 'Why the two kinds of range usually agree',
        body: ["With a gentle prior and a decent amount of data, the data dominates. Both methods then end up summarising essentially the same information, so the ranges come out nearly identical. They only really differ with small samples or strong priors."],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'READ IT',
        q: 'Which statement matches a 95% credible interval of 2% to 6%?',
        options: ['95% of future experiments would give a result between 2% and 6%', "Given the data and prior, there's a 95% chance the true rate is between 2% and 6%", 'The true rate is exactly 4%', 'The result has a p-value of 0.05'],
        answer: 1,
        why: 'A credible interval is a direct statement about how likely the true value is to be in the range.',
      },
    ],
    explain: {
      prompt: 'In one sentence: how does a credible interval differ from a confidence interval?',
      model: 'A credible interval says how likely the true value is to be in the range given the data, while a confidence interval describes how often the method catches the true value over many repeated studies.',
      check: 'One is about this value, the other is about the method.',
    },
    detail: {
      mechanics: 'A 95% credible interval holds 95% of your updated belief, so you can say "there\'s a 95% chance the value is in here". A 95% confidence interval comes from a method that catches the true value in 95% of repeated studies.',
      purpose: 'It makes clear what a range actually lets you say.',
      steps: ['Get your updated belief about the value.', 'Cut off the lowest 2.5% and the highest 2.5%.', 'Report what remains, in plain words.'],
      tradeoffs: ['Credible intervals depend on the prior. Confidence intervals depend on how the data was collected.'],
      practice: ['Most stakeholders read every range as a credible interval anyway, so it helps to give them one that really means that.'],
    },
  },

  'bayesian-ab': {
    hook: '"Chance B beats A" versus "how surprising is this if they\'re equal?"',
    oneLiner: 'Two ways to read an A/B test: "how likely is B better?" or "how surprising is this if they\'re the same?"',
    plain: [
      "A traditional A/B test asks: if A and B were really the same, how surprising would this data be? That surprise is the p-value. A Bayesian test asks the question people actually care about, and answers it directly: \"There's a 94% chance B is better, probably by about 0.8 points.\"",
      "The Bayesian version keeps an updated belief about each version's rate and compares them. It suits decision-making and watching results as they come in. The traditional version is better when you need a guaranteed false-alarm rate over many tests.",
    ],
    useWhen: ['You need to make a decision and stakeholders want direct probabilities.'],
    watchOut: [
      '**State your priors**, and make sure they are sensible.',
      "**Stopping as soon as the number looks good still causes problems.** Agree when you'll stop before the test starts.",
    ],
    notWhen: ['A formal process requires traditional significance testing.'],
    inWork: 'Many experiment dashboards now show a "chance to beat control" figure.',
    formulaExplain: {
      d: 'How far ahead B looks: the difference between the two estimated rates.',
      s: 'How unsure you are about each rate, combined. Square each uncertainty, add them, and take the square root.',
      phi: 'Φ turns "how many uncertainties ahead" into a probability. Φ(1) ≈ 0.84 and Φ(2) ≈ 0.98.',
      p: 'The chance B is better: a direct answer to the question people ask.',
    },
    tryIt: {
      setup: [
        { label: 'DIFFERENCE', value: '0.02', role: 'hyper' },
        { label: 'COMBINED SD', value: '0.01', role: 'gradient' },
      ],
      note: 'Useful values: Φ(1) ≈ 0.84, Φ(1.41) ≈ 0.92, Φ(2) ≈ 0.98.',
      worked: {
        title: 'Worked example',
        steps: ["B's rate is 0.02 higher. The uncertainties are 0.006 for A and 0.008 for B.", 'Combine them: √(0.006² + 0.008²) = √(0.000036 + 0.000064) = √0.0001 = 0.01.', 'How many uncertainties ahead is B? 0.02 ÷ 0.01 = 2.', 'Turn that into a chance: Φ(2) ≈ 0.98.'],
        result: 'about a 98% chance B is better',
      },
      yourTurn: {
        prompt: "B's conversion is 0.01 higher. Each rate has an uncertainty of 0.005.",
        fields: [
          { label: 'z =', answer: 1.414, tolerance: 0.01, role: 'hyper' },
          { label: 'P(B > A) =', answer: 0.921, tolerance: 0.01, role: 'param' },
        ],
        hints: ['Combine: √(0.005² + 0.005²) ≈ 0.00707. Then 0.01 ÷ 0.00707.', 'Look up Φ(1.41) in the note above.'],
        solution: 'Combined uncertainty ≈ 0.00707, so z ≈ 1.41 and the chance B is better is about 0.92.',
        success: '92% sounds strong. Before deciding, also look at how big the gain is and what a wrong call would cost.',
      },
    },
    prove: [
      {
        heading: 'One belief per version',
        body: ['Start each version at Beta(1, 1). If A gets 50 conversions from 1,000 visitors, its belief becomes Beta(51, 951). Do the same for B. Each curve says how believable each conversion rate is for that version.'],
      },
      {
        heading: 'Comparing the two',
        body: [
          'The easy way is to simulate. Draw a random rate from A\'s curve and one from B\'s, and note which is bigger. Repeat 10,000 times. If B wins 9,200 draws, the chance B is better is about 92%.',
          'With lots of data, each curve is close to a bell shape, which gives the shortcut used in the formula.',
        ],
      },
      {
        heading: 'How much you could lose',
        body: ["If you pick B and it's actually worse, you lose the gap between them. Averaging that possible loss over your beliefs gives a number in conversion points. A sensible rule is to ship once that expected loss is smaller than you care about."],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'Which of these statements comes from a Bayesian A/B test?',
        options: ['p = 0.03', '"There\'s a 92% chance B beats A"', '"We reject the null hypothesis at 5%"', '"The test had 80% power"'],
        answer: 1,
        why: 'Only a Bayesian test gives a direct probability that one version is better than the other.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what does a Bayesian A/B test report?',
      model: 'It reports probabilities about the versions themselves, such as the chance B is better and how big the difference probably is.',
      check: 'Mention the chance B is better and the size of the effect.',
    },
    detail: {
      mechanics: 'Keep an updated belief about each version\'s rate. To get the chance B is better, compare the gap between their estimates with how uncertain they are combined, then turn that into a probability with Φ. That\'s the formula below.',
      purpose: 'It answers "how likely is B to be better, and by how much?" directly.',
      steps: ['Choose priors, often gentle ones or ones based on past tests.', "Update each version's belief with its conversions and non-conversions.", 'Simulate draws from both beliefs.', 'Count how often B wins, and how much you could lose by choosing each.'],
      choices: ['Two common rules: ship when the chance B is better passes 95%, or ship when the expected loss drops below an amount you have agreed.'],
      tradeoffs: ['Results are easier to explain, but checking every day and stopping at the first good number still raises the risk of a wrong call.'],
      practice: ['Agree the decision rule before the test starts, and report the likely size of the gain alongside the chance B is better.'],
    },
  },

  'thompson-sampling': {
    hook: 'Showing each artwork in proportion to how likely it is to be best',
    oneLiner: 'Pick each option as often as it is likely to be the best one.',
    plain: [
      "You have three trailers and want to show the best one, but you don't know which it is yet. Thompson sampling keeps an updated belief about each trailer's click rate. Every time a viewer arrives, it draws one random, believable rate for each trailer and shows whichever trailer drew the highest.",
      "A trailer that is probably the best wins most of the draws, so it gets shown most. A trailer you're unsure about still wins a draw now and then, so it keeps being tested. As the evidence piles up, the traffic moves to the winner on its own.",
    ],
    useWhen: ['You are choosing between artwork, trailers or homepage rows while still learning which works best.', 'Showing a worse option has a real cost, so a fixed 50/50 split would waste traffic.'],
    watchOut: [
      "**Tastes change.** Old evidence may need to count for less over time.",
      "**Slow results cause lag.** If you only find out days later whether something worked, the beliefs update late.",
    ],
    notWhen: ['You need a clean, simple estimate of the difference for a report. A standard randomised test is easier to analyse.'],
    inWork: 'Choosing personalised artwork and homepage rows are classic uses.',
    formulaExplain: {
      w: "The clicks this option has had so far, plus 1 from a flat starting belief.",
      l: "The non-clicks so far, plus 1.",
      draw: 'The symbol ~ means "draw at random from". You draw one believable click rate for each option.',
      t: "Show whichever option drew the highest rate. Unsure options sometimes win, and that is how they keep getting tested.",
    },
    tryIt: {
      setup: [{ label: 'A', value: '3 wins, 1 loss', role: 'hyper' }],
      worked: {
        title: 'Worked example',
        steps: ['An option has had 3 clicks and 1 non-click.', 'Starting from Beta(1, 1), add them: Beta(1 + 3, 1 + 1) = Beta(4, 2).', 'Its best estimate is 4 ÷ (4 + 2) ≈ 0.67.', 'With only 4 views behind it, its draws will still vary a lot from one viewer to the next.'],
        result: 'Beta(4, 2), best estimate about 0.67',
      },
      yourTurn: {
        prompt: 'Artwork A: 5 clicks from 20 views. Artwork B: 2 clicks from 5 views. Both start at Beta(1, 1).',
        fields: [
          { label: "A's posterior mean =", answer: 0.273, tolerance: 0.01, role: 'param' },
          { label: "B's posterior mean =", answer: 0.429, tolerance: 0.01, role: 'param' },
        ],
        hints: ['A had 5 clicks and 15 non-clicks: Beta(6, 16). Then 6 ÷ 22.', 'B had 2 clicks and 3 non-clicks: Beta(3, 4). Then 3 ÷ 7.'],
        solution: 'A ≈ 0.27 and B ≈ 0.43.',
        success: 'B looks better, but it rests on only 5 views, so its draws vary a lot. A still wins some draws and keeps being tested.',
      },
    },
    prove: [
      {
        heading: 'Chosen as often as it might be best',
        body: ["If trailer B has a 70% chance of being the best given what you know, Thompson sampling shows it about 70% of the time. Drawing one believable rate per trailer and picking the highest does this automatically, with no extra maths."],
      },
      {
        heading: 'Why exploring fades away',
        body: ['Every view narrows a trailer\'s belief curve. Once a trailer is clearly worse, its draws almost never beat the leader\'s, so it gets shown less and less. The traffic wasted on losers stays small, even over a very long time.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'WHY',
        q: 'Why does Thompson sampling sometimes still show the trailer that currently looks worse?',
        options: ['It is a bug in how the draws work', "Its belief is uncertain, so a random draw can still come out on top, which keeps testing it", 'To give every trailer a fair, equal share', 'Because it rotates through the trailers in order'],
        answer: 1,
        why: 'Unsure options sometimes draw high values, so they keep getting tested until the evidence is clear. That is the exploring part.',
      },
    ],
    explain: {
      prompt: 'In one sentence: how does Thompson sampling balance trying options with using the best one?',
      model: 'It draws a believable value for each option from its updated belief and picks the highest, so likely winners are shown most while uncertain options still get the odd try.',
      check: 'Mention drawing from each option\'s belief.',
    },
    detail: {
      mechanics: 'Keep a Beta curve for each option, built from its clicks and non-clicks. Every round, draw one random rate from each curve and show the option with the highest draw. That\'s the formula below. Unsure options sometimes win the draw, so they still get explored.',
      purpose: 'It balances trying new options with using the best one, automatically.',
      steps: ['Start every option at Beta(1, 1).', 'Each round, draw a rate from every option\'s curve.', 'Show the option with the highest draw.', 'Update that option with what happened.'],
      choices: ['Alternatives include always picking the option with the best optimistic estimate, or picking at random a fixed share of the time.'],
      tradeoffs: ['You lose fewer clicks while testing than with a 50/50 split, but you learn less about the options that lose.'],
      assumptions: ['It works best when you learn quickly whether something worked, and when the options don\'t change much over time.'],
      practice: ['Give every option a minimum number of showings, so you still learn something about the losers.'],
    },
  },

  'bayesian-networks': {
    hook: 'Wet grass: was it the rain or the sprinkler?',
    oneLiner: 'A map of causes and evidence that you can reason across.',
    plain: [
      "You wake up and the grass is wet. Either it rained, or the sprinkler was on. A Bayesian network draws this as a little map. Rain and sprinkler each have an arrow pointing to wet grass, and each arrow comes with a table of chances.",
      "When you see something, like the wet grass, the network updates every other belief at once. Then you learn it definitely rained. Now the sprinkler becomes less likely, because the rain already explains the wet grass. That is called explaining away.",
    ],
    useWhen: ['You are diagnosing a problem that has several possible causes.', 'You want to combine expert knowledge with data.'],
    watchOut: ['**The arrows matter.** Draw them wrongly and every conclusion is off.'],
    notWhen: ['You just want predictions and have lots of data. Simpler models will do.'],
    inWork: 'Working out which of several upstream failures best explains a strange number on a dashboard.',
    prove: [
      {
        heading: 'Breaking a big table into small ones',
        body: [
          'Rain, sprinkler and wet grass are each yes or no, so there are 8 combinations. A full table of their chances needs 7 numbers, because the eighth is whatever is left over.',
          'The network only needs one chance for rain, one for the sprinkler, and one for wet grass in each of the 4 rain-and-sprinkler situations. That is 6 numbers. The saving is small here, but enormous for big networks.',
        ],
      },
      {
        heading: 'Why one cause makes the other less likely',
        body: [
          "On its own, knowing it rained tells you nothing about the sprinkler. They're unrelated.",
          "But once you know the grass is wet, the two compete to explain it. Learning it rained removes the need for the sprinkler, so the chance it was on drops.",
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'The grass is wet. You then learn that it rained. What happens to your belief that the sprinkler was on?',
        options: ['It goes up, because wet weather and sprinklers go together', 'It goes down, because the rain already explains the wet grass', 'It stays the same, because rain and sprinklers are unrelated', 'It becomes certain'],
        answer: 1,
        why: 'This is explaining away. One cause accounts for the evidence, so the other is no longer needed.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what is "explaining away"?',
      model: 'It is when evidence for one cause of something makes the other possible causes less likely.',
      check: 'One cause reduces the need for the others.',
    },
    detail: {
      mechanics: 'Each thing you care about is a box, and arrows show what directly affects what. Each box has a small table of chances given the boxes pointing into it. Together they describe everything, so you can reason from causes to effects, or from evidence back to causes.',
      purpose: 'It lets you reason about many connected, uncertain things at once.',
      steps: ['Draw the boxes and arrows from what you know about the situation.', 'Fill in each table of chances.', 'Enter what you have observed.', 'Read off the updated chances for everything else.'],
      choices: ['The arrows can come from experts, which is usually more reliable, or be learned from data, which needs a lot of it.'],
      tradeoffs: ['The maps are clear and easy to explain, but a box with many arrows pointing in needs a very big table.'],
      practice: ['These diagrams reappear in causal inference, where they help decide what to control for. In Python, `pgmpy` builds them.'],
    },
  },
};
