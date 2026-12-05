import type { Rewrite } from './types.ts';

/** Layer 10A, part 1: cause and effect basics, rewritten in the app's voice (docs/voice.md). */
export const r10a1: Record<string, Rewrite> = {
  'potential-outcomes': {
    hook: "Sliding Doors: the life you didn't live",
    oneLiner: "An effect is a comparison with a world that didn't happen.",
    plain: [
      "Imagine you send a user a discount. There are two versions of what happens next: the one where they got the discount, and the one where they didn't. The effect of the discount, for that user, is the difference between the two.",
      "The catch is that you only ever see one version. The other, called the counterfactual, never happened. All of causal inference is about estimating that missing version fairly, either by randomising, or by finding similar people, places or times that didn't get the treatment.",
    ],
    useWhen: ['You are asking any "did X cause Y?" question, about a launch, campaign, feature or price change.'],
    watchOut: [
      '**Comparing before and after** mixes the effect up with everything else that changed over time.',
      '**Comparing people who got it with people who didn\'t** mixes the effect up with the reasons they got it.',
    ],
    notWhen: ['You only need to predict, not to say what would change if you acted.'],
    inWork: 'Every impact estimate, from A/B tests to marketing measurement.',
    formulaExplain: {
      y1: 'What would happen to this person if they got the treatment.',
      y0: 'What would happen to the same person without it.',
      minus: 'The difference between the two worlds. You only ever see one of them, which is why you need comparison groups.',
      e: "This person's effect. Average it over people to get the average treatment effect.",
    },
    tryIt: {
      setup: [
        { label: 'WITH RECS', value: '5 titles', role: 'hyper' },
        { label: 'WITHOUT', value: '3 titles', role: 'gradient' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['Pretend you can see both worlds for two users.', 'Ana would watch 5 titles with recommendations and 3 without. Her effect is 5 − 3 = 2.', 'Ben would watch 4 with and 4 without. His effect is 0.', 'The average effect is (2 + 0) ÷ 2 = 1.'],
        result: 'effects 2 and 0, average 1',
      },
      yourTurn: {
        prompt: 'Now three users. A: 6 with, 4 without. B: 3 with, 3 without. C: 8 with, 5 without.',
        fields: [
          { label: 'effect for C =', answer: 3, role: 'param' },
          { label: 'average effect =', answer: 1.667, tolerance: 0.01, role: 'param' },
        ],
        hints: ['8 − 5.', 'The effects are 2, 0 and 3. Add them and divide by 3.'],
        solution: 'C: 8 − 5 = 3. Average: (2 + 0 + 3) ÷ 3 ≈ 1.67.',
        success: 'In real data you only see one of the two numbers for each person. Every causal method is a way of filling in the other.',
      },
    },
    prove: [
      {
        heading: 'Why a simple comparison misleads',
        body: [
          'Say heavy viewers are more likely to turn on recommendations. Heavy viewers watch 8 titles a month with or without them. Light viewers watch 2. Recommendations add 1 to everyone.',
          "Most of the people with recommendations are heavy viewers, so they average about 9. Most without are light viewers, averaging about 2. The gap is roughly 7, but the real effect is 1. The other 6 is just who chose to turn them on.",
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'CORE IDEA',
        q: "Why can't you directly see one person's causal effect?",
        options: ['The data is too noisy', 'You only ever see one of their two possible outcomes', 'Privacy rules prevent it', 'You can, with enough data'],
        answer: 1,
        why: "Each person either got the treatment or didn't. The other outcome never happened, so it has to be estimated.",
      },
    ],
    explain: {
      prompt: 'In one sentence: what is a counterfactual?',
      model: "What would have happened to the same people, place or time if the treatment hadn't happened.",
      check: 'The world without the treatment.',
    },
    detail: {
      mechanics: "Each person has two possible outcomes: one if treated, and one if not. Their effect is the difference. That\'s the formula below. You only ever see one, so causal methods estimate the missing one.",
      purpose: 'It defines exactly what a causal effect is.',
      steps: ['Define the treatment, and what you compare it with.', 'Define the outcome and the time window.', 'Decide how you will estimate the outcome nobody saw.'],
      choices: ['Randomise if you can. Otherwise, use methods that rely on assumptions about the data.'],
      tradeoffs: ["Individual effects can't be seen, so you estimate averages."],
      assumptions: ["One person's treatment doesn't affect anyone else's outcome, and there is only one version of the treatment."],
      practice: ['Write the counterfactual out in words, such as "what would this user have done without the email?"'],
    },
  },

  'ate-att-cate': {
    hook: 'The effect on everyone, on those treated, and on one group',
    oneLiner: 'Effect on whom? Everyone, the people treated, or one group?',
    plain: [
      "\"What is the effect?\" has more than one answer, depending on who you mean. The ATE, the average treatment effect, is the effect across everyone. The ATT is the effect on the people who actually got the treatment. The CATE is the effect within one group, such as new users.",
      "These can differ a lot. A promotion might work well on the people who chose to use it, but poorly if pushed onto everyone.",
    ],
    useWhen: ['You need to be precise about what a causal estimate means.'],
    watchOut: ['**Mixing them up leads to the wrong roll-out decision.**'],
    notWhen: ["You have no believable way to estimate the missing outcomes. Naming the effect won't fix the design."],
    inWork: 'Matching usually estimates the ATT. A test across all users estimates the ATE.',
    formulaExplain: {
      e: "Each person's effect: the difference between their two possible outcomes.",
      avg: 'Average those effects, over everyone or over a group.',
      ate: 'The ATE: the average over everyone.',
      tr: 'Restrict the average to the people who actually got the treatment.',
      att: 'The ATT: the average effect on those treated. The CATE does the same for any chosen group.',
    },
    tryIt: {
      setup: [
        { label: 'TREATED', value: 'effects 4, 2', role: 'gradient' },
        { label: 'UNTREATED', value: 'effects 0, 2' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['Four users, and pretend you know each effect. The two treated users have effects 4 and 2. The two untreated have 0 and 2.', 'ATE, across everyone: (4 + 2 + 0 + 2) ÷ 4 = 2.', 'ATT, the treated only: (4 + 2) ÷ 2 = 3.'],
        result: 'ATE 2, ATT 3',
      },
      yourTurn: {
        prompt: 'Five users. The treated have effects 6, 4 and 2. The untreated have effects 0 and 3.',
        fields: [
          { label: 'ATE =', answer: 3, role: 'param' },
          { label: 'ATT =', answer: 4, role: 'param' },
        ],
        hints: ['Average all five: 15 ÷ 5.', 'Average the three treated: 12 ÷ 3.'],
        solution: 'ATE: 15 ÷ 5 = 3. ATT: 12 ÷ 3 = 4.',
        success: 'The people who were treated gained more than average. That is common when people choose for themselves.',
      },
    },
    prove: [
      {
        heading: 'Why the ATT is often bigger',
        body: [
          "People who expect to benefit are more likely to opt in. Someone who loves documentaries is more likely to try a documentary bundle, and more likely to enjoy it.",
          'So the average effect among those who opted in, the ATT, tends to be higher than the average across everyone, the ATE.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'You want to decide whether to roll a feature out to everyone. Which effect matters most?',
        options: ['ATT', 'ATE', 'CATE for your best users', 'The correlation'],
        answer: 1,
        why: 'Rolling out to everyone needs the effect across everyone.',
      },
    ],
    explain: {
      prompt: "In one sentence: what's the difference between the ATE and the ATT?",
      model: 'The ATE is the average effect across everyone, and the ATT is the average effect on the people who were actually treated.',
      check: 'Everyone, versus those treated.',
    },
    detail: {
      mechanics: "Average each person's effect over everyone for the ATE, or over only the treated for the ATT. That\'s the formula below. The CATE is the average within a group, such as new users.",
      purpose: "It makes clear whose effect you are estimating, which changes both the answer and the decision.",
      choices: ['ATE: should we roll this out to everyone?', 'ATT: did it work for the people who got it?', 'CATE: who should get it?'],
      tradeoffs: ['Effects for small groups are noisier, and easy to over-read.'],
      practice: ['State which effect you mean in the first line of any write-up.'],
    },
  },

  dags: {
    hook: 'Coffee and heart disease, linked by smoking',
    oneLiner: 'Drawing what causes what, so you know what to control for.',
    plain: [
      "Coffee drinkers have more heart disease. Does coffee cause it? Draw the causes as arrows and a third factor appears. Smokers drink more coffee, and smoking causes heart disease. Smoking is a confounder: it causes both, and creates a link between them. You should control for it.",
      "These diagrams also warn you what not to control for. A collider is something caused by both of the things you're studying. Among famous actors, talent and looks seem to trade off, because fame needs at least one of them. Looking only at famous people creates a fake link.",
    ],
    useWhen: ['You are choosing what to control for in any analysis without randomisation.', 'You want to explain your assumptions to stakeholders.'],
    watchOut: [
      '**Controlling for everything can add bias,** if some of it is a collider or part of the effect.',
      "**No model can fix a confounder you didn't measure.**",
    ],
    notWhen: ['You can run a clean randomised experiment. Randomising deals with confounders for you.'],
    inWork: 'Deciding which variables go into a matching model or a regression.',
    prove: [
      {
        heading: 'Controlling for a confounder',
        body: [
          'Split people into smokers and non-smokers. Within each group, compare coffee drinkers with non-drinkers. If the link with heart disease disappears inside both groups, smoking was the whole story.',
          'To get the overall effect, average the within-group comparisons, weighting each group by its share of the population.',
        ],
      },
      {
        heading: 'Why colliders mislead',
        body: ["Say talent and looks are unrelated in everyone. Fame needs one or the other. Among the famous, someone without much talent must have good looks, and the other way round. So among the famous, the two look opposed, purely because of who you chose to look at."],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'IDENTIFY',
        q: 'Users who see more recommendations watch more. But heavy users get more recommendations, and also watch more. What is "heavy usage" here?',
        options: ['Part of the effect itself', 'A confounder', 'A collider', 'An outcome'],
        answer: 1,
        why: 'It causes both the treatment (more recommendations) and the outcome (more watching), so it must be controlled for.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what is a confounder?',
      model: "Something that causes both the treatment and the outcome, creating a link between them that isn't causal.",
      check: 'Causes both.',
    },
    detail: {
      mechanics: "Draw arrows from causes to effects. Confounders cause both the treatment and the outcome, so control for them. Colliders are caused by both, so don't: that creates a false link. Steps in between the treatment and outcome carry the effect, so controlling for them hides part of it.",
      purpose: 'It decides what to control for, and what to leave alone.',
      steps: ['List the treatment, the outcome, and anything that might cause either.', 'Draw arrows using what you know about the business.', 'Find every route from treatment to outcome that starts with an arrow into the treatment.', 'Control for things that block those routes, without controlling for colliders.'],
      choices: ['Draw it by hand, or use a free tool called DAGitty to work out what to control for.'],
      tradeoffs: ['The diagram is your assumption. Wrong arrows lead to wrong controls.'],
      practice: ["Never control for something the treatment causes, if you want the treatment's full effect. Share the diagram with stakeholders so you agree the assumptions."],
    },
  },

  rcts: {
    hook: 'A coin flip decides who gets the treatment',
    oneLiner: "A coin flip decides who gets treated, so the groups are alike in everything else.",
    plain: [
      "If a coin flip decides who gets the new feature, then on average the two groups are alike in every way, including ways you never measured. Any difference in outcomes must come from the feature. That is why A/B tests are the gold standard.",
      'Things can still go wrong. The split can come out uneven because of a bug, users can end up in both groups, or the treatment can spill over onto the control group.',
    ],
    useWhen: ['You can control who gets the treatment.'],
    watchOut: [
      '**An uneven split signals broken randomisation.** This is called a sample ratio mismatch.',
      '**Effects can spill between groups,** through shared accounts or social features.',
    ],
    notWhen: ["It would be unethical or impossible to randomise. Use the methods for natural experiments instead."],
    inWork: 'Every product A/B test.',
    formulaExplain: {
      t: 'The average outcome in the treatment group.',
      c: 'The average outcome in the control group.',
      minus: 'The difference. Randomising makes it a fair estimate of the effect.',
      e: 'The estimated effect: the headline result.',
      root: "Each group's variance divided by its size, added together, then square-rooted.",
      se: 'The standard error. Roughly ±2 standard errors gives a 95% interval.',
    },
    tryIt: {
      setup: [
        { label: 'TREATMENT', value: '12.0', role: 'hyper' },
        { label: 'CONTROL', value: '11.0', role: 'gradient' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['Treatment averages 12.0 minutes, and control averages 11.0. The effect is 12.0 − 11.0 = 1.0.', 'Each group has 2,500 users, with standard deviation 5, so variance 25.', 'Each group adds 25 ÷ 2,500 = 0.01. Together: 0.02. The standard error is √0.02 ≈ 0.14.', 'The 95% interval is about 1.0 ± 0.28.'],
        result: 'effect 1.0 ± 0.28',
      },
      yourTurn: {
        prompt: 'Treatment averages 12.4 minutes and control 11.8. Each group has 10,000 users, with standard deviation 10.',
        fields: [
          { label: 'effect =', answer: 0.6, role: 'param' },
          { label: 'SE =', answer: 0.141, tolerance: 0.005, role: 'param' },
        ],
        hints: ['12.4 − 11.8.', 'Variance is 100. Each group adds 100 ÷ 10,000 = 0.01. Take the square root of the total.'],
        solution: 'Effect: 0.6. Standard error: √0.02 ≈ 0.141. The 95% interval is about 0.32 to 0.88.',
        success: 'The interval doesn\'t include zero, so the result stands clear of the noise.',
      },
    },
    prove: [
      {
        heading: 'Spotting a broken split',
        body: [
          'With 1,000,000 users split by fair coin flips, you expect 500,000 in each group, give or take about 500.',
          "If you get 520,000 and 480,000, that is 40 times the usual wobble away from even. That is not bad luck. Something in the assignment or the logging is broken, and the results can't be trusted.",
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'An A/B test planned as 50/50 ends at 52/48, with millions of users. What should you suspect?',
        options: ['Bad luck', 'A sample ratio mismatch: something is broken in assignment or logging', 'A strong result', 'Nothing unusual'],
        answer: 1,
        why: 'With millions of users, 52/48 is almost impossible by chance.',
      },
    ],
    explain: {
      prompt: 'In one sentence: why does randomisation give causal answers?',
      model: 'It makes the groups alike on average in every way except the treatment, so any difference in outcomes comes from the treatment.',
      check: 'Everything else is balanced.',
    },
    detail: {
      mechanics: 'Randomly assign the treatment, so the groups are alike in everything else. The effect is the treatment average minus the control average. Its standard error combines the noise in each group. That\'s the formula below.',
      purpose: 'It is the gold standard for measuring cause and effect.',
      steps: ['Decide what gets randomised: users, sessions or whole areas.', 'Randomise, and check the groups look alike.', 'Run for the planned length of time.', 'Compare the averages, with confidence intervals.'],
      choices: ['Randomise users, sessions, or whole areas such as cities or households when people affect each other.'],
      tradeoffs: ['Clear answers, but costly, slow, and sometimes impossible or unethical.'],
      evaluate: ['Check the groups match on things measured before the test, and check the split is as planned.'],
      practice: ['Holding back a small random group from marketing shows its real extra impact.'],
    },
  },

  'propensity-matching': {
    hook: 'Comparing like with like',
    oneLiner: 'Compare like with like, by matching on the chance of being treated.',
    plain: [
      "When treatment wasn't randomised, the people who got it may differ from those who didn't. A propensity score is each person's chance of being treated, worked out from things you know about them. Pair each treated person with an untreated person who had a similar chance, and you have a fairer comparison.",
      "It only balances the things you measured. Anything important you didn't measure can still skew the result.",
    ],
    useWhen: ['You have data without randomisation, but you measured the main confounders.'],
    watchOut: [
      '**Check the groups really are balanced** after matching.',
      '**Someone who was certain to be treated has no comparable match.**',
    ],
    notWhen: ['Important confounders were never measured.'],
    inWork: 'Estimating the effect of joining a loyalty scheme on viewing.',
    formulaExplain: {
      t: 'The outcome for a person who got the treatment.',
      m: 'The outcome for their match: an untreated person with a similar propensity score.',
      avg: 'Average the differences across all the pairs.',
      att: 'The effect on the treated. It is only fair if the propensity score captures the confounders.',
    },
    tryIt: {
      setup: [
        { label: 'PAIR 1', value: '8 vs 6', role: 'hyper' },
        { label: 'PAIR 2', value: '5 vs 5', role: 'gradient' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['Two matched pairs. In pair 1, the treated person watched 8 and their match watched 6. In pair 2, both watched 5.', 'Differences: 8 − 6 = 2 and 5 − 5 = 0.', 'Average: (2 + 0) ÷ 2 = 1.'],
        result: 'effect on the treated = 1',
      },
      yourTurn: {
        prompt: 'Three matched pairs (treated vs match): 10 vs 7, 6 vs 6, and 9 vs 5.',
        fields: [{ label: 'ATT =', answer: 2.333, tolerance: 0.01, role: 'param' }],
        hints: ['The differences are 3, 0 and 4. Average them.'],
        solution: '(3 + 0 + 4) ÷ 3 ≈ 2.33.',
        success: 'Each treated person is compared with a lookalike, not with the whole untreated group.',
      },
    },
    prove: [
      {
        heading: 'Why one number is enough',
        body: [
          "Two people with the same propensity score had the same chance of being treated. Whether they actually were is, in effect, a coin flip between them.",
          'So matching on that one number balances every measured trait at once, without matching on each trait separately.',
        ],
      },
      {
        heading: 'Checking it worked',
        body: ['After matching, compare each trait between the groups. Divide the difference in averages by the typical spread. If every result is below about 0.1, the groups are usually considered balanced.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'What does a propensity score estimate?',
        options: ['The outcome', 'The chance of being treated, given what you know about the person', 'The size of the effect', 'How many people you need'],
        answer: 1,
        why: 'It sums up the confounders in one number, ready for matching.',
      },
    ],
    explain: {
      prompt: "In one sentence: what can't propensity matching fix?",
      model: "Bias from confounders that weren't measured.",
      check: 'Unmeasured confounders.',
    },
    detail: {
      mechanics: "Estimate each person's chance of being treated from their traits: the propensity score. Pair each treated person with an untreated person with a similar score, and average the differences across pairs. That\'s the formula below.",
      purpose: "It compares like with like when treatment wasn't randomised.",
      steps: ['Predict treatment from traits measured before it happened.', 'Match on the score, and reject matches that are too far apart.', 'Check the groups are balanced.', 'Compare outcomes within the pairs.'],
      choices: ['Match each person to their nearest neighbour, or weight people instead of matching.'],
      tradeoffs: ['It only balances measured traits. Hidden confounders remain.'],
      evaluate: ['Check the balance of every trait after matching, and that the two groups\' scores overlap.'],
      assumptions: ['All confounders were measured, and treated and untreated people have overlapping scores.'],
      practice: ["Drop treated people with no good match, and say so. Add a sensitivity analysis to show how big a hidden confounder would need to be."],
    },
  },
};
