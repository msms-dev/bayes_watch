import type { Rewrite } from './types.ts';

/** Layer 10A, part 3: advanced causal methods, rewritten in the app's voice (docs/voice.md). */
export const r10a3: Record<string, Rewrite> = {
  'instrumental-variables': {
    hook: 'A school-place lottery nudges who attends, at random',
    oneLiner: 'Use something that nudges people into treatment at random.',
    plain: [
      "Some schools give out places by lottery. Winning changes which school a child attends, and nothing else about them. So comparing lottery winners with losers reveals the school's effect, even if families who apply differ in ways you can't measure. The lottery is an instrument.",
      "An instrument must change who gets the treatment, and affect the outcome only through that treatment. Good instruments are hard to find. Weak ones, which barely change who gets treated, give wild answers.",
    ],
    useWhen: ["There are confounders you can't measure, but you have a source of random nudges, such as a lottery or a randomised email."],
    watchOut: [
      "**You can't test whether the instrument has other routes to the outcome.** You have to argue it carefully.",
      '**Weak instruments give hugely uncertain answers.**',
    ],
    notWhen: ['No believable instrument exists.'],
    inWork: "A randomised email encouraging people to try a feature, used to estimate the feature's effect.",
    formulaExplain: {
      y: 'How much the outcome moved between the nudged and un-nudged groups.',
      d: 'How much more often the nudged group actually took up the treatment.',
      div: 'Only some people were moved by the nudge, so dividing scales the change up to those people.',
      e: 'The effect of the treatment, for the people the nudge actually moved.',
    },
    tryIt: {
      setup: [
        { label: 'Δ TREATMENT', value: '+0.5', role: 'hyper' },
        { label: 'Δ OUTCOME', value: '+4 min', role: 'gradient' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['A random half of users get a prompt to try a feature. Among them, 50 percentage points more people use it.', 'Average watch time in the prompted group rose by 4 minutes.', 'Only half the group was moved into using it, so the effect for each of those people is 4 ÷ 0.5 = 8 minutes.'],
        result: 'effect ≈ +8 minutes',
      },
      yourTurn: {
        prompt: 'A randomised email raised feature use by 20 percentage points (0.2), and average watch time by 6 minutes.',
        fields: [{ label: 'effect of using the feature (min) =', answer: 30, role: 'param' }],
        hints: ['6 ÷ 0.2.'],
        solution: '6 ÷ 0.2 = 30 minutes, for each person the email moved into using the feature.',
        success: 'The email only moved 1 in 5 people, so the small average change hides a big effect on those it moved.',
      },
    },
    prove: [
      {
        heading: 'Why the division works',
        body: [
          'Suppose the email moved 20 people in every 100 into using the feature, and each of them gained some amount, call it τ. Nobody else changed.',
          'Then the average across all 100 rises by 0.2 × τ. We saw a rise of 6, so 0.2 × τ = 6, and τ = 30. Because the email was random, no confounder can be behind that rise.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'What must an instrument not do?',
        options: ['Change who gets the treatment', 'Affect the outcome through any route other than the treatment', 'Be assigned at random', 'Differ between people'],
        answer: 1,
        why: 'If it affected the outcome another way, that effect would be wrongly credited to the treatment.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what makes a good instrument?',
      model: 'It strongly changes who gets the treatment, and affects the outcome only through the treatment.',
      check: 'Strong, and only one route.',
    },
    detail: {
      mechanics: "An instrument nudges people into treatment but affects the outcome only through the treatment. Divide the instrument's effect on the outcome by its effect on take-up. That\'s the formula below.",
      purpose: "It estimates causal effects even when there are confounders you can't measure.",
      steps: ['Find a possible instrument.', 'Check it strongly changes who gets treated.', 'Argue it affects the outcome only through the treatment.', 'Estimate the effect, usually with a method called two-stage least squares.'],
      tradeoffs: ['It handles hidden confounders, but good instruments are rare and weak ones give wild answers.'],
      evaluate: ['Check how strongly the instrument predicts treatment. A test statistic called F should be above about 10.'],
      assumptions: ["The instrument changes treatment, affects the outcome no other way, and isn't itself confounded."],
      practice: ['A randomised prompt to try a feature is the most common instrument in product work.'],
    },
  },

  'interrupted-time-series': {
    hook: 'The break in a trend when a show launches',
    oneLiner: 'Spot the break in a trend when something happens.',
    plain: [
      "Sign-ups were rising steadily by 20 a week. Then you changed the price. To see the effect, extend the old trend forward, as if nothing had happened. The gap between that line and what really happened is the estimated effect.",
      "This works when you have a long, steady history beforehand, and nothing else changed at the same moment.",
    ],
    useWhen: ['A policy or product change was rolled out to everyone at once.'],
    watchOut: [
      '**Other events at the same time,** such as holidays or a competitor launch, can look like an effect.',
      '**Seasonal patterns must be built into the trend.**',
    ],
    notWhen: ['You have a comparison group. Use difference-in-differences or synthetic control instead.'],
    inWork: 'The effect of a price change on sign-ups.',
    formulaExplain: {
      a: 'What actually happened after the change.',
      p: 'The old trend carried forward: the level at the change, plus the weekly growth times the number of weeks t.',
      minus: 'The gap between reality and the projection.',
      e: 'The effect estimate. It is only fair if nothing else changed at the same time.',
    },
    tryIt: {
      setup: [
        { label: 'LEVEL AT CHANGE', value: '500', role: 'gradient' },
        { label: 'TREND', value: '+10 / week', role: 'gradient' },
        { label: 'ACTUAL WEEK 3', value: '560', role: 'hyper' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['At the change, the level was 500, growing by 10 a week.', 'Three weeks later, the old trend predicts 500 + 10 × 3 = 530.', 'The actual value was 560. The effect is 560 − 530 = 30.', 'A simple before-and-after would say 60, wrongly counting the growth that was already happening.'],
        result: 'projected 530, effect +30',
      },
      yourTurn: {
        prompt: 'Sign-ups were 1,200 a week and growing by 20 a week when the price changed. Five weeks later, they were 1,420.',
        fields: [
          { label: 'projected =', answer: 1300, role: 'gradient' },
          { label: 'effect =', answer: 120, role: 'param' },
        ],
        hints: ['1,200 + 20 × 5.', '1,420 − 1,300.'],
        solution: 'Projected: 1,300. Effect: +120.',
        success: 'A simple before-and-after would have claimed +220, wrongly crediting the existing growth.',
      },
    },
    prove: [
      {
        heading: 'Two kinds of effect',
        body: [
          'A change can cause a sudden jump, such as 50 extra sign-ups straight away. It can also change the slope, such as growing by 30 a week instead of 20.',
          'Fitting separate lines before and after the change measures both. Week-to-week values are often linked, so the uncertainty needs a method that allows for that.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'A jump in sign-ups happens in the same week as a launch and a bank holiday. What is the main risk?',
        options: ['There is no risk', 'The holiday may explain the jump, not the launch', 'There is too much data', 'The trend is too steady'],
        answer: 1,
        why: 'Events happening at the same time are the classic problem with this method.',
      },
    ],
    explain: {
      prompt: 'In one sentence: how does an interrupted time series estimate an effect?',
      model: 'By comparing what happened after the change with the old trend carried forward.',
      check: 'Actual versus the projected trend.',
    },
    detail: {
      mechanics: 'Fit the trend before the change and carry it forward. The effect is what actually happened minus that projection. That\'s the formula below.',
      purpose: "It measures the impact of an event when there's no comparison group.",
      steps: ['Gather a long history before the change.', 'Model the trend and any seasonal pattern.', 'Project it forward, with a range of uncertainty.', 'Compare what actually happened with the projection.'],
      choices: ['Fit separate lines before and after, or use a tool such as CausalImpact, which can also use related series as a guide.'],
      tradeoffs: ['Easy to run, but anything else that happened at the same time gets credited to the change.'],
      evaluate: ['Try fake change dates in the past, and check the model predicted the earlier period well.'],
      practice: ['The effect of a price change or an app redesign on daily usage.'],
    },
  },

  'double-ml': {
    hook: "Two models strip out what the confounders explain. What's left shows the effect.",
    oneLiner: "Use machine learning to strip out what the confounders explain, then measure what's left.",
    plain: [
      "Say you want the effect of discounts on watch time, but heavy users get more discounts and also watch more. Double machine learning fits two flexible models. One predicts watch time from everything you know about users. The other predicts the discount from the same things.",
      "Then it looks at what each model got wrong, called the residuals. Those are the parts the confounders can't explain. The slope between the two sets of residuals is the effect. Training and predicting on different parts of the data keeps it honest.",
    ],
    useWhen: ['You have data without randomisation, and many possible confounders.', 'You want flexible models and a trustworthy effect estimate.'],
    watchOut: [
      "**Confounders you didn't measure still skew it.** The models can only adjust for what you give them.",
      '**Skip the split training and overfitting creeps back in.**',
    ],
    notWhen: ['You can run a randomised experiment.'],
    inWork: 'Estimating the effect of discounts, recommendations or content exposure from logged data.',
    formulaExplain: {
      num: "Multiply each person's two residuals together and add them up. d̃ is the treatment minus what the confounders predict. ỹ is the outcome minus what the confounders predict.",
      den: "Square each treatment residual and add them up. That is how much the treatment varies beyond what the confounders explain.",
      div: 'Dividing gives the slope of a simple line through the residuals.',
      t: 'θ, the effect, after the confounders have been stripped out.',
    },
    tryIt: {
      setup: [
        { label: 'd̃', value: '1, −1', role: 'gradient' },
        { label: 'ỹ', value: '2, −2', role: 'hyper' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['Two users. Treatment residuals: 1 and −1. Outcome residuals: 2 and −2.', 'Multiply pairs and add: 1 × 2 + (−1) × (−2) = 2 + 2 = 4.', 'Square the treatment residuals and add: 1 + 1 = 2.', 'θ = 4 ÷ 2 = 2.'],
        result: 'θ = 2',
      },
      yourTurn: {
        prompt: 'Residuals for four users. d̃: 1, −1, 2, −2. ỹ: 3, −1, 4, −6.',
        fields: [
          { label: 'Σ d̃ỹ =', answer: 24, role: 'hyper' },
          { label: 'Σ d̃² =', answer: 10, role: 'gradient' },
          { label: 'θ =', answer: 2.4, role: 'param' },
        ],
        hints: ['1 × 3 + (−1) × (−1) + 2 × 4 + (−2) × (−6) = 3 + 1 + 8 + 12.', '1 + 1 + 4 + 4.', '24 ÷ 10.'],
        solution: 'θ = 24 ÷ 10 = 2.4.',
        success: 'All the machine learning happens in making the residuals. The last step is just a slope.',
      },
    },
    prove: [
      {
        heading: 'Why use residuals',
        body: [
          "The outcome model's residual is the watch time that heavy use, tenure and so on can't explain. The treatment model's residual is the discount that those same things can't explain.",
          "If unexplained discounts line up with unexplained watch time, that link can't come from the confounders, because they have been stripped out of both. It must be the discount.",
        ],
      },
      {
        heading: 'Why split the data',
        body: ["If a model predicts the same rows it trained on, its residuals are too small and the estimate is skewed. So each row is predicted by a model trained on other rows. This is called cross-fitting."],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'WHY',
        q: 'Why does double machine learning take residuals of both the outcome and the treatment?',
        options: ['To make the files smaller', 'To remove the part of each that the confounders explain, leaving only variation that can show the effect', 'To make it faster', 'To avoid using machine learning'],
        answer: 1,
        why: 'Stripping the confounders out of both sides is the key step.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what are the two models in double machine learning?',
      model: 'One predicts the outcome from the confounders, and the other predicts the treatment from the confounders.',
      check: 'An outcome model and a treatment model.',
    },
    detail: {
      mechanics: "Use machine learning to predict both the treatment and the outcome from the confounders, and keep what each model got wrong. The effect is the slope between the two sets of residuals. That\'s the formula below.",
      purpose: 'It estimates causal effects while flexibly adjusting for many confounders.',
      steps: ['Predict the outcome from the confounders, using split training.', 'Predict the treatment from the confounders, the same way.', 'Fit a line through the outcome residuals against the treatment residuals.'],
      tradeoffs: ['It handles many complicated confounders, but every confounder still has to be measured.'],
      evaluate: ['Report the confidence interval for the effect, and add a sensitivity analysis.'],
      practice: ['The Python libraries `econml` and `DoubleML` do it for you.'],
    },
  },

  'heterogeneous-effects': {
    hook: 'Which viewers respond most to a promotion',
    oneLiner: 'Who responds most, and who not at all?',
    plain: [
      "An average effect hides a lot. A promotion that adds 2% on average might add 8% for new users and nothing for loyal ones. Estimating the effect for different kinds of people lets you target better.",
      "One simple way uses two ordinary models. One is trained on people who got the treatment, and one on people who didn't. For anyone, the difference between the two predictions is their estimated effect. Causal forests do something similar by splitting the data into groups with different effects.",
    ],
    useWhen: ['You are targeting promotions or offers.'],
    watchOut: ["**Effects for individuals are very uncertain.** Check them on a held-out experiment."],
    notWhen: ["The experiment is small. There isn't enough data to split."],
    inWork: 'Choosing which subscribers should get a retention offer.',
    formulaExplain: {
      m1: "A model trained on treated people: someone like this person's predicted outcome if treated.",
      m0: 'A model trained on the control group: their predicted outcome if not treated.',
      minus: 'The difference between the two predictions. This is called a T-learner: two models and one subtraction.',
      c: 'The effect for people like this. Target the people with the biggest effect.',
    },
    tryIt: {
      setup: [
        { label: 'μ₁', value: '0.50', role: 'hyper' },
        { label: 'μ₀', value: '0.40', role: 'gradient' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['Students: the treated model predicts 0.50, and the control model 0.40. Effect: 0.50 − 0.40 = 0.10.', 'Families: the treated model predicts 0.62, and the control model 0.60. Effect: 0.02.', 'The offer changes students five times as much.'],
        result: 'students 0.10, families 0.02',
      },
      yourTurn: {
        prompt: 'A retention offer. New users: μ₁ = 0.30 and μ₀ = 0.22. Long-standing users: μ₁ = 0.85 and μ₀ = 0.84.',
        fields: [
          { label: 'CATE for new users =', answer: 0.08, tolerance: 0.005, role: 'param' },
          { label: 'CATE for long-tenure =', answer: 0.01, tolerance: 0.005, role: 'param' },
        ],
        hints: ['0.30 − 0.22.', '0.85 − 0.84.'],
        solution: 'New users: 0.08. Long-standing users: 0.01.',
        success: 'Long-standing users stay the most, but the offer barely changes them. Target new users.',
      },
    },
    prove: [
      {
        heading: "Checking it, when true effects can't be seen",
        body: [
          'Use a held-out experiment. Rank people by their predicted effect, and split them into a top group and a bottom group.',
          'Within each group, compare the treated people with the control people. A good model shows a big real difference at the top and a small one at the bottom.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'Why not just target the users most likely to cancel?',
        options: ['It is against the rules', "Being likely to cancel doesn't mean the offer will change their mind", 'There are too few of them', 'It is always the best approach'],
        answer: 1,
        why: 'Target the people whose behaviour the offer changes, not the people most at risk.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what is the CATE used for?',
      model: 'Estimating how the effect of a treatment varies between people, so you can target those who benefit most.',
      check: 'Targeting by effect.',
    },
    detail: {
      mechanics: 'Estimate how the effect varies between people. A T-learner trains one model on the treated and one on the control group. The difference between their predictions is the effect for people like this. That\'s the formula below.',
      purpose: 'It finds who benefits most, and who not at all.',
      steps: ['Start from randomised data, or carefully adjusted data.', 'Fit a model that estimates effects for each person.', 'Group people by their predicted effect.', 'Check the groups on held-out data.'],
      choices: ['Single-model, two-model and more advanced versions exist, as well as causal forests.'],
      tradeoffs: ['Rich targeting insights, but noisy. With many segments, some will show effects by chance.'],
      evaluate: ['Check that people predicted to respond most really do, on held-out data.'],
      practice: ['Also report effects for a few segments chosen in advance.'],
    },
  },

  uplift: {
    hook: 'Who watches only because they got the notification',
    oneLiner: 'Target the people an action actually changes.',
    plain: [
      "A churn model finds who is likely to leave. An uplift model finds whose behaviour changes because of what you do. Some people would stay anyway, some will leave whatever you do, and some only stay if you step in. Those last people are the ones to target.",
      'To learn this, uplift models need data from a randomised test, with both a treated group and a control group.',
    ],
    useWhen: ['You are deciding who gets a discount, notification or offer.'],
    watchOut: [
      '**Some people react badly to being contacted,** and leave because of it.',
      '**Judge uplift models with uplift curves,** not ordinary accuracy.',
    ],
    notWhen: ['You have no data from a randomised test.'],
    inWork: 'Targeting push notifications and retention offers.',
    tryIt: {
      setup: [
        { label: 'SEGMENT A', value: 'treated 20%, control 19%' },
        { label: 'SEGMENT B', value: 'treated 8%, control 3%' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['Overall, 12% of treated users bought, against 10% of the control group. The average uplift is 12 − 10 = 2 points.', 'But the average hides the detail. Split by segment and do the same subtraction in each.', 'For example, if a segment converts at 15% treated and 15% control, its uplift is 0. The offer did nothing there.'],
        result: 'average uplift +2 points',
      },
      yourTurn: {
        prompt: 'Work out the uplift for each segment.',
        fields: [
          { label: 'uplift in A (points) =', answer: 1 },
          { label: 'uplift in B (points) =', answer: 5 },
        ],
        hints: ['20 − 19.', '8 − 3.'],
        solution: 'A: +1 point. B: +5 points.',
        success: 'A buys more but barely responds. B buys less but responds five times as much. Target B.',
      },
    },
    prove: [
      {
        heading: 'When contacting someone pays',
        body: [
          'Say an offer costs £1 to send, a saved customer is worth £40, and contacting someone raises their chance of staying by 5 points. Expected gain: 0.05 × £40 = £2, minus £1, so £1 profit per person.',
          'If their uplift were only 2 points, the gain would be £0.80, less than the cost. So send only where uplift is above cost ÷ value, here 1 ÷ 40 = 2.5 points.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'TARGET',
        q: 'Who should get a retention offer?',
        options: ['The users most likely to cancel', 'The users whose chance of cancelling drops most because of the offer', 'Everyone', 'The users least likely to cancel'],
        answer: 1,
        why: 'Spend where the action changes the outcome, not where the outcome is already decided.',
      },
    ],
    explain: {
      prompt: 'In one sentence: how is uplift different from a churn score?',
      model: 'A churn score predicts who will leave, while uplift predicts how much your action changes whether they leave.',
      check: 'The effect of the action, not the outcome.',
    },
    detail: {
      mechanics: 'Uplift models predict the change an action causes for each person, not just their outcome. Target the people who change because of the action, and skip those who would act the same anyway or react badly.',
      purpose: 'It spends budget only where it changes behaviour.',
      steps: ['Run a randomised campaign to get training data.', 'Fit an uplift model.', 'Rank people by predicted uplift.', 'Target the top of the ranking.'],
      tradeoffs: ['Better return than targeting by risk, but it needs experimental data and is noisy.'],
      evaluate: ['Check the uplift in the top 10% of the ranking, on held-out data.'],
      practice: ['For retention offers, a churn model targets people at risk. An uplift model targets people the offer will actually save.'],
    },
  },

  'sensitivity-analysis': {
    hook: 'How strong would a hidden confounder need to be to overturn this?',
    oneLiner: 'How strong would a hidden confounder need to be to overturn this?',
    plain: [
      "Without randomisation, there's always a chance something you didn't measure explains your result. Sensitivity analysis asks how strong that hidden factor would need to be to explain the effect away completely.",
      "A number called the E-value sums this up. If only an implausibly strong hidden factor could do it, you can be fairly confident in the result.",
    ],
    useWhen: ['You present any causal estimate from data without randomisation.'],
    watchOut: ["**It doesn't prove there is no hidden confounder.** It measures how easily the result could be overturned."],
    notWhen: ['You ran a randomised experiment, which deals with confounders by design.'],
    inWork: 'Adding an E-value to the write-up of a matching study.',
    formulaExplain: {
      rr: 'The risk ratio: the effect as a ratio, such as 2 for "twice as likely".',
      root: 'An extra amount that grows with the size of the effect.',
      e: 'The E-value: how strongly a hidden factor would need to be linked to both the treatment and the outcome to explain the effect away.',
    },
    tryIt: {
      setup: [{ label: 'RR', value: '3', role: 'hyper' }],
      worked: {
        title: 'Worked example',
        steps: ['A study finds treated users are 3 times as likely to stay. So RR = 3.', 'Inside the square root: 3 × (3 − 1) = 6. √6 ≈ 2.45.', 'E-value = 3 + 2.45 = 5.45.', 'A hidden factor would need to make people about 5.5 times more likely to be treated, and to stay, to explain this away.'],
        result: 'E-value ≈ 5.45',
      },
      yourTurn: {
        prompt: 'Two studies found risk ratios of 2 and 1.5. Use √2 ≈ 1.414 and √0.75 ≈ 0.866.',
        fields: [
          { label: 'E-value for RR = 2 =', answer: 3.414, tolerance: 0.01, role: 'param' },
          { label: 'E-value for RR = 1.5 =', answer: 2.366, tolerance: 0.01, role: 'param' },
        ],
        hints: ['2 × (2 − 1) = 2. So 2 + √2.', '1.5 × 0.5 = 0.75. So 1.5 + √0.75.'],
        solution: 'RR 2: 2 + 1.414 ≈ 3.41. RR 1.5: 1.5 + 0.866 ≈ 2.37.',
        success: 'Smaller effects can be explained away by weaker hidden factors.',
      },
    },
    prove: [
      {
        heading: 'Putting the E-value in context',
        body: [
          'Compare it with the confounders you did measure. Say the strongest one, such as tenure, makes people about 1.5 times more likely to be treated.',
          'If your E-value is 3.4, a hidden factor would need to be more than twice as strong as anything you measured. That would be surprising, so the finding holds up fairly well.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'An E-value is very large. What does that suggest?',
        options: ['The result is fragile', 'Only a very strong hidden factor could explain the result away', 'The data is wrong', 'The result is statistically significant'],
        answer: 1,
        why: 'A large E-value means the result would be hard to overturn.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what does sensitivity analysis tell you?',
      model: 'How strong a hidden confounder would need to be to change your conclusion.',
      check: 'How easily it could be overturned.',
    },
    detail: {
      mechanics: 'Ask how strong a hidden confounder would need to be to explain the result away. The E-value turns the risk ratio into that strength. That\'s the formula below. Bigger means harder to overturn.',
      purpose: 'It shows how fragile a causal finding from non-randomised data is.',
      steps: ['Estimate the effect.', 'Work out the E-value.', 'Compare it with the confounders you can imagine, and the ones you measured.'],
      choices: ['The E-value is the simplest. Other methods suit matching or regression specifically.'],
      tradeoffs: ["It doesn't prove cause and effect. It shows how much doubt is reasonable."],
      practice: ['Report it with every effect estimated from non-randomised data.'],
    },
  },
};
