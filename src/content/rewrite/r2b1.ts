import type { Rewrite } from './types.ts';

/** Layer 2B, part 1: Bayesian thinking, rewritten in the app's voice (docs/voice.md). */
export const r2b1: Record<string, Rewrite> = {
  'bayes-theorem': {
    hook: 'Picture 1,000 people taking a test, and count who tests positive',
    oneLiner: 'How to get from "how likely is this evidence if it\'s true?" to "how likely is it true, given the evidence?"',
    plain: [
      "Picture 1,000 people taking a test for a disease that 1 in 1,000 people have. So about 1 person really has it, and the test catches them. But the test also wrongly flags 1% of healthy people, which is about 10 people. That makes 11 positive results, and only 1 of them is real. A positive result is only about 9% likely to be right.",
      "Bayes' theorem is that counting, written as a formula. It weighs how well the evidence fits each explanation by how common each explanation was to begin with. A rare disease starts with very low odds, so even good evidence leaves plenty of doubt.",
    ],
    useWhen: ['You are reading any test, alert or model flag for something rare.', 'You want to update a belief as new evidence comes in.'],
    watchOut: [
      '**Never ignore how common the thing is.** A very accurate test still gives mostly false alarms when the condition is rare.',
      "**Keep the direction straight.** The chance of a positive test if you are ill is not the chance you are ill if you test positive.",
      "**Two tests that make the same mistakes aren't two separate pieces of evidence.**",
    ],
    notWhen: ['You have lots of data and no sensible starting belief. The data will outweigh the starting point anyway, so simple rates may be enough.'],
    inWork: "When a fraud model flags a payment, the chance it really is fraud depends on how rare fraud is. That's Bayes.",
    formulaExplain: {
      prior: 'The prior: how likely the explanation was before the evidence. Here, 1 in 1,000 people have the disease.',
      lik: 'The likelihood: how likely this evidence is if the explanation is true. Here, the test catches 99% of real cases.',
      ev: 'The total chance of seeing this evidence at all, from real cases and false alarms together. Dividing by it gives the real cases a fair share.',
      post: 'The posterior: what you should believe after seeing the evidence.',
    },
    tryIt: {
      setup: [
        { label: 'PREVALENCE', value: '2% (20 in 1,000)', role: 'hyper' },
        { label: 'CATCHES', value: '90% of real cases', role: 'gradient' },
        { label: 'FALSE ALARMS', value: '5% of healthy people', role: 'op' },
      ],
      note: 'Count people instead of juggling percentages. It is the same maths, and much easier to trust.',
      worked: {
        title: 'Worked example',
        steps: ['A different test: 1% of people have the condition, it catches 80% of them, and it wrongly flags 10% of healthy people.', 'Out of 1,000 people, 10 have it. The test catches 80% of them, which is 8 true positives.', 'The other 990 are healthy. 10% of them get flagged by mistake, which is 99 false positives.', 'So 8 + 99 = 107 people test positive, and only 8 are real: 8 ÷ 107 ≈ 0.075.'],
        result: 'only about 7.5% of positives are real',
      },
      yourTurn: {
        prompt: 'Now use the numbers above: 2% have it, the test catches 90%, and it flags 5% of healthy people.',
        fields: [
          { label: 'Healthy people who test positive =', answer: 49 },
          { label: 'P(disease | positive) ≈', answer: 0.27, tolerance: 0.01, role: 'param' },
        ],
        hints: ['20 of the 1,000 have it, so 980 are healthy. Take 5% of 980.', 'True positives are 90% of 20, which is 18. Divide 18 by all the positives, 18 + 49.'],
        solution: 'Healthy positives: 980 × 0.05 = 49. True positives: 20 × 0.9 = 18. So 18 ÷ 67 ≈ 0.27.',
        success: 'Fewer than 1 in 3 positives are real, even with a decent test. The false alarms from the big healthy group outnumber the real cases.',
      },
    },
    prove: [
      {
        heading: 'Check the counting with the formula',
        body: [
          'In the 1,000-person example, 1 person is ill and positive, and about 10 are healthy and positive. So the share of positives who are ill is 1 ÷ 11 ≈ 0.09.',
          'The formula does the same thing with chances instead of people. The top line is "ill and positive": 0.001 × 0.99 ≈ 0.001. The bottom line is "positive at all": 0.001 × 0.99 + 0.999 × 0.01 ≈ 0.011.',
          '$ P(ill | positive) = P(positive | ill) × P(ill) ÷ P(positive)',
          'Dividing 0.001 by 0.011 gives about 0.09, the same as counting people.',
        ],
      },
      {
        heading: 'Where the formula comes from',
        body: [
          'There are two ways to work out the chance of being both ill and positive. You can take the chance of being ill, then the chance of testing positive given that. Or take the chance of testing positive, then the chance of being ill given that.',
          'Both must give the same number. Setting them equal and dividing by the chance of a positive test gives Bayes\' theorem.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'CALCULATE',
        q: '1 in 1,000 people have a condition. A test catches 99% of cases and wrongly flags 1% of everyone else. You test positive. Roughly how likely is it that you have the condition?',
        options: ['99%, because the test is 99% accurate', 'About 50%', 'About 9%', '1%, the same as before the test'],
        answer: 2,
        why: 'Out of 1,000 people, about 1 is ill and positive, and about 10 are healthy but flagged. So only about 1 in 11 positives, roughly 9%, is real.',
      },
      {
        kind: 'mcq',
        label: 'BEST LEVER',
        q: 'Which change would most increase the share of positive results that are real, for a rare condition?',
        options: ['Test many more people', 'Only test people who already have symptoms', 'Get results back faster', 'Retest everyone who tested negative'],
        answer: 1,
        why: 'Testing people with symptoms makes the condition much more common in the group you test. That raises the starting odds, which is usually the biggest lever.',
      },
    ],
    explain: {
      prompt: 'In one sentence: why can a 99% accurate test give mostly false positives?',
      model: 'When the condition is rare, a small error rate applied to the huge healthy group produces more false alarms than there are real cases.',
      check: 'Mention how rare the condition is and the size of the healthy group.',
    },
    detail: {
      mechanics: 'Start with how common the explanation is, the prior. Multiply it by how likely the evidence is if the explanation is true. Then divide by the total chance of seeing that evidence, false alarms included. That\'s the formula below.',
      purpose: 'It turns "how likely is this evidence if it\'s true?" into "how likely is it true, given this evidence?".',
      steps: ['Picture 1,000 people and split them using how common the condition is.', 'Split each group using the hit rate and the false-alarm rate.', 'Count everyone who tests positive.', 'Divide the real positives by all the positives.'],
      choices: ['Counting people is easiest to explain. The formula is quickest to calculate. The odds version, covered later, is easiest in your head.'],
      tradeoffs: ['The answer depends heavily on the starting point. Get the base rate wrong and you get a confidently wrong answer.'],
      practice: ['When explaining to stakeholders, say "out of 1,000 people…" and count. It lands far better than percentages.'],
    },
  },

  'prior-posterior': {
    notWhen: [],
    hook: 'A detective weighing each new clue against a hunch',
    oneLiner: 'What you believed before, the evidence, and what you believe after.',
    plain: [
      "A detective suspects the butler and the gardener equally. Then she finds a muddy boot print, which is much more likely to belong to the gardener, who works outside. She ends up far more suspicious of the gardener. Her starting belief is called the prior, how well the clue fits each suspect is the likelihood, and her updated belief is the posterior.",
      "Every Bayesian method uses these three pieces. Strong evidence, which fits one explanation much better than the others, moves you a lot. Weak evidence, which fits everything about equally, barely moves you at all.",
    ],
    useWhen: ['You want to explain clearly what changed your mind and by how much.', 'You are using any Bayesian model. The same three pieces appear every time.'],
    watchOut: [
      "**A very confident prior can drown out the evidence.** If you're 99.9% sure before you start, almost nothing will change your mind.",
      "**Evidence that fits every explanation equally shouldn't move you.** A boot print that matches everyone's boots tells you nothing.",
    ],
    inWork: 'Bayesian A/B tests and spam filters all report a posterior built from these pieces.',
    formulaExplain: {
      prior: 'What you believed before seeing this evidence.',
      lik: 'How likely the evidence is under each possible explanation.',
      prop: 'The symbol ∝ means "in proportion to". You multiply, then rescale so the beliefs add up to 1.',
      post: 'Your updated belief.',
    },
    tryIt: {
      setup: [
        { label: 'SPAM PRIOR', value: '20% of emails', role: 'hyper' },
        { label: '"PRIZE" IN SPAM', value: '50%', role: 'gradient' },
        { label: '"PRIZE" IN REAL MAIL', value: '5%', role: 'gradient' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['Spam that contains "prize": 20% of emails are spam, and half of those say "prize". 0.2 × 0.5 = 0.10.', 'Real mail that contains "prize": 80% of emails are real, and 5% of those say it. 0.8 × 0.05 = 0.04.', 'So among emails containing "prize", the spam share is 0.10 ÷ (0.10 + 0.04) ≈ 0.71.'],
        result: 'P(spam | "prize") ≈ 0.71',
      },
      yourTurn: {
        prompt: 'Same word, different starting beliefs.',
        fields: [
          { label: 'Prior 50%: P(spam | "prize") ≈', answer: 0.909, tolerance: 0.005, role: 'param' },
          { label: 'Prior 5%: P(spam | "prize") ≈', answer: 0.345, tolerance: 0.005, role: 'param' },
        ],
        hints: ['Spam with "prize": 0.5 × 0.5 = 0.25. Real with "prize": 0.5 × 0.05 = 0.025. Then 0.25 ÷ 0.275.', 'Spam with "prize": 0.05 × 0.5 = 0.025. Real with "prize": 0.95 × 0.05 = 0.0475. Then 0.025 ÷ 0.0725.'],
        solution: 'With a 50% prior: about 0.91. With a 5% prior: about 0.34.',
        success: 'The evidence was identical, but the conclusions were very different. The prior is half of the answer.',
      },
    },
    prove: [
      {
        heading: 'A coin with three heads',
        body: [
          "A coin is either fair, landing heads half the time, or biased, landing heads 80% of the time. You think each is equally likely. Then you flip it and get three heads.",
          'A fair coin gives three heads with chance 0.5 × 0.5 × 0.5 = 0.125. A biased one gives 0.8 × 0.8 × 0.8 = 0.512. So the evidence fits the biased coin about four times better.',
          'Multiply each by its prior of 0.5, then rescale so they add to 1: 0.256 ÷ (0.256 + 0.0625) ≈ 0.80. You are now about 80% sure the coin is biased.',
        ],
      },
      {
        heading: 'Why lots of data wins in the end',
        body: ['Each new flip multiplies the evidence again, while the prior only counts once. After hundreds of flips, people who started with quite different priors end up agreeing.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'NAME IT',
        q: 'In a spam filter, "how often the word prize appears in spam" is which piece?',
        options: ['The prior', 'The likelihood', 'The posterior', 'The base rate of spam'],
        answer: 1,
        why: "It is the chance of the evidence (the word) if the explanation (spam) is true. That's the likelihood.",
      },
    ],
    explain: {
      prompt: 'In one sentence: how do the prior and the likelihood combine?',
      model: 'You multiply how believable each explanation was beforehand by how well it explains the evidence, then rescale so the results add up to one.',
      check: 'Mention multiplying and rescaling.',
    },
    detail: {
      mechanics: 'For each possible explanation, multiply your belief before the data, the prior, by how well that explanation fits the data, the likelihood. Then rescale so everything adds up to 1. The result is the posterior. That\'s the formula below.',
      purpose: 'It is the recipe for updating a belief with evidence.',
      steps: ['List the possible explanations and give each a prior.', 'For each one, work out how likely the evidence would be.', 'Multiply prior by likelihood.', 'Divide by the total so the results add up to 1.'],
      tradeoffs: ['A strong prior keeps small samples sensible, but can also hide a real change.'],
      evaluate: ['Try a different but reasonable prior. If your conclusion flips, the data alone isn\'t strong enough yet.'],
      practice: ['Showing the prior and posterior on one chart makes the update easy for anyone to see.'],
    },
  },

  'base-rate-fallacy': {
    hook: 'A 99% accurate test where most positives are wrong',
    oneLiner: 'Forgetting how rare something is makes alerts look more trustworthy than they are.',
    plain: [
      "The base-rate fallacy is judging an alert by how accurate the test is, while forgetting how rare the thing it looks for is. A 99% accurate test for a disease that 1 in 1,000 people have still gives mostly false positives.",
      "It shows up all over data work. Fraud alerts, anomaly detectors and churn flags for rare events all produce lots of false alarms, however good the model looks. That isn't a broken model. It is what happens when real cases are rare.",
    ],
    useWhen: ['You are setting expectations for any model that looks for rare events.', 'You are choosing a threshold, because false alarms get more costly as the thing you look for gets rarer.'],
    watchOut: [
      '**Accuracy is misleading for rare events.** A model that always says "not fraud" is 99.8% accurate when fraud is 0.2% of payments.',
      "**Base rates change.** If fraud doubles, the share of alerts that are real changes too, even though the model hasn't.",
    ],
    notWhen: ['The thing you are looking for is common. Then false alarms matter much less.'],
    inWork: 'For rare-event models, always report precision, the share of alerts that are real, alongside how many real cases you catch.',
    tryIt: {
      setup: [
        { label: 'FRAUD RATE', value: '1 in 500', role: 'hyper' },
        { label: 'CATCHES', value: '95% of fraud', role: 'gradient' },
        { label: 'FALSE ALARMS', value: '2% of legit', role: 'op' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['A different model: fraud is 1 in 1,000 payments, it catches 90% of fraud and flags 1% of legitimate payments.', 'Out of 100,000 payments, 100 are fraud. The model catches 90 of them.', 'The other 99,900 are legitimate, and 1% of them get flagged: 999 false alarms.', 'So of 90 + 999 = 1,089 alerts, only 90 are fraud: 90 ÷ 1,089 ≈ 0.083.'],
        result: 'about 8% of alerts are real',
      },
      yourTurn: {
        prompt: 'Now the model above: fraud is 1 in 500, it catches 95%, and it flags 2% of legitimate payments. Use 100,000 payments.',
        fields: [
          { label: 'Legit transactions flagged =', answer: 1996 },
          { label: 'Share of alerts that are fraud ≈', answer: 0.087, tolerance: 0.002, role: 'param' },
        ],
        hints: ['100,000 ÷ 500 = 200 are fraud, so 99,800 are legitimate. Take 2% of 99,800.', 'Caught fraud is 95% of 200 = 190. Divide by all alerts: 190 + 1,996.'],
        solution: 'Legitimate payments flagged: 99,800 × 0.02 = 1,996. Share of alerts that are fraud: 190 ÷ 2,186 ≈ 0.087, so fewer than 1 in 11.',
        success: 'A model that sounds excellent still produces mostly false alarms. That is the base rate at work, not a bad model.',
      },
    },
    prove: [
      {
        heading: 'Write out the four groups',
        body: [
          'Take 100,000 people, with 1 in 1,000 having a condition. That is 100 people with it and 99,900 without.',
          'The test catches 99% of the 100, so 99 true positives. It wrongly flags 1% of the 99,900, so 999 false positives.',
          'Out of 99 + 999 = 1,098 positives, only 99 are real: about 9%.',
        ],
      },
      {
        heading: 'Why the base rate matters most',
        body: ['The false alarms come from a small error rate applied to almost everyone. Making the test slightly better barely dents that. Testing a group where the condition is more common, such as people with symptoms, changes the answer far more.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'SPOT THE FALLACY',
        q: 'A model is "98% accurate at spotting fraud", and fraud is 0.1% of payments. A manager assumes each flagged payment is 98% likely to be fraud. What have they missed?',
        options: ['How long the model took to train', 'How rare fraud is, which means most flags will be false alarms', 'Whether the model used enough features', 'Nothing, the assumption is reasonable'],
        answer: 1,
        why: 'With fraud so rare, even a 2% false-alarm rate on legitimate payments produces far more flags than there is fraud.',
      },
    ],
    explain: {
      prompt: 'In one sentence: why do rare events produce mostly false alarms?',
      model: 'Even a small false-alarm rate applied to the huge number of normal cases outnumbers the few real cases that get caught.',
      check: 'Compare a small error rate on a big group with the few real cases.',
    },
    detail: {
      mechanics: 'False alarms come from the huge group that doesn\'t have the condition. Even a low false-alarm rate on that group can outnumber the real cases, so a positive result is much less reliable than the test\'s accuracy suggests.',
      purpose: 'It stops you trusting alerts more than the numbers justify.',
      steps: ['Find how common the thing is.', 'Apply the hit rate and false-alarm rate to a round number, like 10,000 cases.', 'Compare the number of real alerts with the number of false ones.'],
      choices: ['To make alerts more trustworthy, focus on higher-risk groups, or add a second check before acting.'],
      tradeoffs: ['A stricter threshold cuts false alarms but misses more real cases.'],
      practice: ['For any alerting system, report the share of alerts that are real. Accuracy alone hides the problem.'],
    },
  },

  'inverse-conditional': {
    notWhen: [],
    hook: '"Few innocent people match" is not "few people who match are innocent"',
    oneLiner: 'The chance of the evidence if innocent is not the chance of being innocent given the evidence.',
    plain: [
      'A prosecutor says: "Only 1 in 10,000 innocent people would match this evidence, so the suspect is almost certainly guilty." But in a city of a million people, about 100 innocent people would match. So a match alone points at one of roughly 100 people, and most of them are innocent.',
      'This mix-up is so common it has a name, the prosecutor\'s fallacy. It is also how p-values get misread. A p-value is the chance of data this extreme if there were no effect. It is not the chance that there is no effect.',
    ],
    useWhen: ['You are explaining what a p-value means.', 'You hear any claim shaped like "if X, then Y is rare".'],
    watchOut: [
      '**Rare matches become common in big populations.** 1 in 10,000 sounds tiny until you look at a million people.',
      '**Sentences starting "the probability that…" often hide which way round the condition goes.** Rewrite them as "out of people who…".',
    ],
    inWork: 'Saying "p = 0.03 means a 3% chance the effect isn\'t real" is this mistake.',
    tryIt: {
      setup: [
        { label: 'MATCH RATE', value: '1 in 10,000 innocent people', role: 'gradient' },
        { label: 'POPULATION', value: '1,000,000 (1 guilty)', role: 'hyper' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['A smaller case: evidence matches 1 in 50,000 innocent people, in a town of 200,000 with 1 guilty person.', 'Innocent people who match: about 200,000 ÷ 50,000 = 4.', 'The guilty person also matches, so 5 people match in total.', 'The chance a matching person is guilty is 1 ÷ 5 = 0.2.'],
        result: 'P(guilty | match) = 0.2, not 0.99998',
      },
      yourTurn: {
        prompt: 'Now the city of a million, where 1 in 10,000 innocent people match.',
        fields: [
          { label: 'Innocent people who match ≈', answer: 100 },
          { label: 'P(guilty | match) ≈', answer: 0.0099, tolerance: 0.0005, role: 'param' },
        ],
        hints: ['Roughly 1,000,000 ÷ 10,000.', 'Add the 1 guilty person to the matches, then divide 1 by the total.'],
        solution: 'About 100 innocent people match. With the guilty person that is 101 matches, so P(guilty | match) ≈ 1 ÷ 101 ≈ 0.01.',
        success: 'Evidence that is rare among innocent people can still point mostly at innocent people, when there are lots of them.',
      },
    },
    prove: [
      {
        heading: 'Flipping it needs the base rates',
        body: [
          '85% of hit shows had big budgets. Does that mean a big-budget show is 85% likely to be a hit? Suppose 10% of shows are hits and 40% have big budgets.',
          'Out of 1,000 shows, 100 are hits and 85 of those had big budgets. But 400 shows had big budgets in total. So only 85 ÷ 400 ≈ 21% of big-budget shows were hits.',
          '$ P(A | B) = P(B | A) × P(A) ÷ P(B)',
          'The two directions only match when A and B are equally common.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'READ IT',
        q: 'An A/B test gives p = 0.03. What does that mean?',
        options: ["There's a 3% chance the change has no effect", 'If the change had no effect, a result this extreme would turn up about 3% of the time', "There's a 97% chance version B is better", 'Version B improved the metric by 3%'],
        answer: 1,
        why: 'A p-value assumes "no effect" and asks how surprising the data is. Turning it round needs a prior, which is what Bayesian tests add.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what is wrong with "p = 0.03, so there\'s a 3% chance it\'s a fluke"?',
      model: 'The p-value is the chance of the data if there were no effect, not the chance there is no effect given the data.',
      check: 'Mention which way round the condition goes.',
    },
    detail: {
      mechanics: 'The two directions divide by different groups. "Most fraudsters use VPNs" divides by fraudsters. "Most VPN users are fraudsters" divides by VPN users, a far bigger group, so it can be wildly different.',
      purpose: 'It prevents one of the most common reasoning errors in analytics, law and medicine.',
      steps: ['Say each probability in words, naming the group you divide by.', 'Check which group the question is really about.', 'Use Bayes\' theorem to convert one direction into the other.'],
      tradeoffs: ['Converting needs the base rates, which are often missing. Say so rather than guessing.'],
      practice: ['In reports, write "of the people who…, X% …". It makes the group you divided by obvious.'],
    },
  },

  'bayes-odds': {
    hook: 'Each clue multiplies the odds up or down',
    oneLiner: 'Bayes in your head: multiply the odds by how strongly the evidence points.',
    plain: [
      'Odds compare "for" with "against". A 20% chance is the same as odds of 1 to 4: one case for every four against. Written this way, Bayes becomes a single multiplication.',
      'Each clue has a likelihood ratio. It says how many times more likely the clue is if your idea is true than if it is false. Multiply your odds by it and you have your new odds. A second, unrelated clue multiplies them again.',
    ],
    useWhen: ['You want a quick update without a calculator.', 'You want to combine several separate signals.'],
    watchOut: [
      "**Related clues shouldn't each get a full multiplication.** Two reports copied from the same source are really one clue.",
      "**Odds and probabilities are different.** Odds of 3 means 3 to 1, which is a 75% chance, not 3%.",
    ],
    notWhen: ['Your pieces of evidence depend heavily on each other.'],
    inWork: 'Logistic regression works on the log of the odds. Each feature adds to the log-odds, which multiplies the odds.',
    formulaExplain: {
      prior: 'Your odds before the evidence. A probability p becomes odds of p ÷ (1 − p).',
      lr: 'The likelihood ratio: how likely the evidence is if you are right, divided by how likely it is if you are wrong. Above 1 supports your idea, and below 1 counts against it.',
      times: 'One multiplication for each separate piece of evidence.',
      post: 'Your new odds. Turn them back into a probability with odds ÷ (1 + odds).',
    },
    tryIt: {
      setup: [{ label: 'PRIOR', value: 'p = 0.2, so odds 1 : 4', role: 'hyper' }],
      worked: {
        title: 'Worked example',
        steps: ['Start at a 20% chance. Odds = 0.2 ÷ 0.8 = 0.25, or 1 to 4.', 'A clue with likelihood ratio 3 arrives: 0.25 × 3 = 0.75.', 'A second, separate clue with ratio 2: 0.75 × 2 = 1.5.', 'Back to a probability: 1.5 ÷ (1 + 1.5) = 0.6.'],
        result: '20% becomes 60% after two clues',
      },
      yourTurn: {
        prompt: 'Start at 50%, which is odds of 1. Clue 1 has likelihood ratio 4, and clue 2 has likelihood ratio 0.5.',
        fields: [
          { label: 'posterior odds =', answer: 2, role: 'param' },
          { label: 'posterior probability ≈', answer: 0.667, tolerance: 0.005, role: 'param' },
        ],
        hints: ['Multiply the starting odds by both ratios: 1 × 4 × 0.5.', 'Odds ÷ (1 + odds): 2 ÷ 3.'],
        solution: 'Odds: 1 × 4 × 0.5 = 2. Probability: 2 ÷ 3 ≈ 0.667.',
        success: 'Evidence for and against just multiplies together. No big formula needed.',
      },
    },
    prove: [
      {
        heading: 'Check it against counting',
        body: [
          'Take the rare-disease example: 1 in 1,000 are ill, the test catches 99% and wrongly flags 1%. Starting odds are 1 to 999.',
          'The likelihood ratio is 0.99 ÷ 0.01 = 99. New odds: 99 to 999, which is about 1 to 10.',
          'As a probability, that is 1 ÷ 11 ≈ 9%, exactly what counting 1,000 people gave.',
        ],
      },
      {
        heading: 'Why it works',
        body: [
          'Write Bayes\' theorem once for "true" and once for "false", then divide one by the other. The awkward bottom line, the chance of seeing the evidence at all, cancels out. What is left is new odds = old odds × likelihood ratio.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'CONVERT',
        q: 'The odds are 1 to 3 in favour. What is the probability?',
        options: ['33%', '25%', '75%', '3%'],
        answer: 1,
        why: '1 case for every 3 against makes 4 cases in total, and 1 of them is "for". 1 ÷ 4 = 25%.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what does a likelihood ratio of 5 do?',
      model: 'It multiplies your odds by five, because the evidence is five times more likely if your idea is true than if it is false.',
      check: 'Mention multiplying the odds.',
    },
    detail: {
      mechanics: 'Write your belief as odds, "for" divided by "against". Each piece of evidence has a likelihood ratio: how much more likely it is if you are right. Multiply your odds by it to get the new odds. That\'s the formula below.',
      purpose: 'It makes Bayesian updating quick enough to do in your head.',
      steps: ['Turn the starting probability into odds: p ÷ (1 − p).', 'Work out the likelihood ratio: the hit rate divided by the false-alarm rate.', 'Multiply.', 'Turn the result back into a probability: odds ÷ (1 + odds).'],
      choices: ['With many clues, people add the logs of the ratios instead of multiplying, so the numbers stay manageable.'],
      tradeoffs: ['Multiplying assumes each clue brings new information. Related clues will overstate the evidence.'],
      practice: ['A likelihood ratio above 10 is strong evidence. One close to 1 tells you almost nothing.'],
    },
  },

  'sequential-updating': {
    hook: "Revising a restaurant's rating one review at a time",
    oneLiner: "Today's updated belief becomes tomorrow's starting point.",
    plain: [
      "You can update a belief one piece of evidence at a time. After each update, your new belief becomes the starting point for the next piece of evidence. It is like revising your opinion of a restaurant review by review.",
      "Updating one review at a time, or all at once at the end, gives exactly the same answer, as long as the reviews don't copy each other. That makes this approach a natural fit for data that arrives over time.",
    ],
    useWhen: ['You are watching a launch, test or model as data comes in.', 'You are combining evidence from several sources.'],
    watchOut: [
      "**Don't count the same data twice.** Re-adding yesterday's numbers as if they were new makes you overconfident.",
      '**The world can change.** If it does, old evidence should count for less.',
    ],
    notWhen: ['The pieces of evidence are copies of each other, such as the same review posted twice.'],
    inWork: 'Bayesian A/B dashboards update after every batch of users, without needing a fixed end date.',
    tryIt: {
      setup: [
        { label: 'PRIOR', value: '30% chance the new show is a hit', role: 'hyper' },
        { label: 'EACH "TRENDING" DAY', value: 'likelihood ratio 2', role: 'gradient' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['Another show: start at a 20% chance it\'s a hit. Odds = 0.2 ÷ 0.8 = 0.25.', 'A day of strong reviews has likelihood ratio 3. New odds: 0.25 × 3 = 0.75. As a probability: 0.75 ÷ 1.75 ≈ 0.43.', 'The next day, 0.75 is the starting point. Another strong day: 0.75 × 3 = 2.25.', 'As a probability: 2.25 ÷ 3.25 ≈ 0.69.'],
        result: '20% → 43% → 69%',
      },
      yourTurn: {
        prompt: 'Back to the show above: 30% to start, and it trends two days running, each with likelihood ratio 2.',
        fields: [
          { label: 'after day 1: P(hit) ≈', answer: 0.46, tolerance: 0.01, role: 'param' },
          { label: 'after day 2: P(hit) ≈', answer: 0.63, tolerance: 0.01, role: 'param' },
        ],
        hints: ['Starting odds: 0.3 ÷ 0.7 ≈ 0.43. Double them to get 0.86, then work out 0.86 ÷ 1.86.', 'Start from 0.86 and double again to get 1.71. Then 1.71 ÷ 2.71.'],
        solution: 'After day 1: odds 0.86, so about 0.46. After day 2: odds 1.71, so about 0.63.',
        success: "Each day's answer became the next day's starting point, and you never had to start again from scratch.",
      },
    },
    prove: [
      {
        heading: 'In steps or all at once: the same answer',
        body: [
          'Track a click rate. Start with a flat belief, worth 1 imaginary click and 1 imaginary non-click.',
          'Day 1 brings 3 clicks from 10 views. Add them on: 4 clicks and 8 non-clicks. Day 2 brings 7 clicks from 20 views: now 11 clicks and 21 non-clicks.',
          'Doing all 30 views at once gives 1 + 10 = 11 clicks and 1 + 20 = 21 non-clicks. Exactly the same.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'You update a belief with 100 users, then with 100 more. Compared with updating once on all 200, the result is…',
        options: ['Different, because the order matters', 'The same, as long as the users are independent', 'Always more confident', 'Always less confident'],
        answer: 1,
        why: 'Bayesian updating gives the same answer in batches or all at once, as long as each batch is new, independent data.',
      },
    ],
    explain: {
      prompt: "In one sentence: what does \"today's posterior is tomorrow's prior\" mean?",
      model: "Once you have updated on today's evidence, that updated belief is the starting point you update again when new evidence arrives.",
      check: 'Mention the belief being carried forward.',
    },
    detail: {
      mechanics: "Update after each batch of data. The updated belief from today becomes the starting belief for tomorrow. As long as the batches don't overlap, this gives exactly the same answer as using all the data at once.",
      purpose: 'It lets beliefs and models improve steadily as data arrives.',
      steps: ['Start with a prior.', 'Update with the first batch.', 'Use the result as the prior for the next batch.', 'Repeat as each batch arrives.'],
      choices: ['You can keep all history, or let old data gradually count for less when the world is changing.'],
      tradeoffs: ['Keeping all history makes you slow to notice real change.'],
      practice: ['For a conversion rate, updating is just adding today\'s conversions and non-conversions to the running totals.'],
    },
  },

  'beta-binomial': {
    hook: "Treat a click rate's prior as a few imaginary clicks",
    oneLiner: 'Learning a rate by adding up successes and failures.',
    plain: [
      "Say a new title has been shown 2 times and played both times. Is its play rate really 100%? Almost certainly not. One fix is to start with a few imaginary plays and non-plays, based on what is typical, and add the real ones on top.",
      "The Beta(a, b) curve does exactly this. Think of a as imaginary successes and b as imaginary failures. Updating is just addition: see 7 plays and 3 non-plays, and Beta(a, b) becomes Beta(a + 7, b + 3). As data arrives, the curve gets taller and narrower, because you become more sure.",
    ],
    useWhen: ['You are estimating any yes/no rate: conversion, click-through or completion.', 'You have small samples and want to avoid wild estimates like "2 out of 2 means 100%".'],
    watchOut: [
      "**A strong prior needs lots of data to move.** If a + b is 1,000, a few hundred real views barely shift it.",
      "**It assumes the rate stays the same.** If the true rate is changing over time, recent data deserves more weight.",
    ],
    notWhen: ["The outcome isn't yes or no. Counts per hour, for example, need a different pair of distributions."],
    inWork: 'Ranking titles by play rate with a Beta prior stops a title with 2 plays from 2 views from topping the chart.',
    formulaExplain: {
      a: 'How many imaginary successes your prior is worth.',
      b: 'How many imaginary failures it is worth. Together, a + b says how much the prior counts, in data points.',
      s: 'The real successes you saw: clicks, plays or conversions.',
      f: 'The real failures you saw.',
      add: 'Updating is counting: add the real data to the imaginary data.',
    },
    tryIt: {
      setup: [{ label: 'PRIOR', value: 'Beta(2, 2)', role: 'hyper' }],
      worked: {
        title: 'Worked example',
        steps: ['Start at Beta(2, 2): 2 imaginary plays and 2 imaginary non-plays.', 'You see 7 plays from 10 views, so 3 non-plays. Add them: Beta(2 + 7, 2 + 3) = Beta(9, 5).', 'The best single estimate is the posterior mean: a ÷ (a + b) = 9 ÷ 14 ≈ 0.64.'],
        result: 'Beta(9, 5), mean about 0.64',
      },
      yourTurn: {
        prompt: 'The next 10 views bring 3 plays.',
        fields: [
          { label: 'new a =', answer: 12, role: 'hyper' },
          { label: 'new posterior mean =', answer: 0.5, tolerance: 0.005, role: 'param' },
        ],
        hints: ['Add the 3 new plays to a = 9.', 'The 7 non-plays take b from 5 to 12. Then the mean is 12 ÷ (12 + 12).'],
        solution: 'Beta(12, 12), so a = 12 and the mean is 12 ÷ 24 = 0.5.',
        success: 'That is Bayesian updating done with addition. The prior also stopped the first lucky batch from looking like a 70% play rate.',
      },
    },
    prove: [
      {
        heading: 'The estimate is a blend',
        body: [
          'The posterior mean is (a + s) ÷ (a + b + s + f). It sits between your prior guess, a ÷ (a + b), and the raw rate, s ÷ (s + f).',
          'Take Beta(2, 8), a prior guess of 20%, and then 3 plays from 5 views, a raw rate of 60%. The posterior mean is (2 + 3) ÷ (10 + 5) = 5 ÷ 15 ≈ 33%.',
          'The prior is worth 10 views and the data is worth 5, so the answer sits closer to the prior. With 500 real views, it would sit almost exactly on the raw rate.',
        ],
      },
      {
        heading: 'Why it stays a Beta',
        body: ['The Beta curve and the formula for yes/no data have the same shape, so multiplying them just adds the counts together. When the updated belief stays in the same family as the prior like this, the prior is called conjugate.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'UPDATE',
        q: 'You start with Beta(1, 1) and see 4 conversions in 20 visits. What is the new curve?',
        options: ['Beta(5, 17)', 'Beta(4, 20)', 'Beta(5, 21)', 'Beta(4, 16)'],
        answer: 0,
        why: '4 visits converted and 16 didn\'t. Add the 4 to a and the 16 to b: Beta(1 + 4, 1 + 16) = Beta(5, 17).',
      },
      {
        kind: 'mcq',
        label: 'WHY',
        q: 'Why does a Beta prior help when ranking titles that have very few views?',
        options: ['It removes titles with few views', 'It pulls tiny-sample rates towards a sensible typical rate', 'It sets every new title to exactly 50%', 'It makes the ranking query run faster'],
        answer: 1,
        why: 'The prior acts like extra imaginary data, so 2 plays from 2 views gets pulled towards the typical rate instead of reading as 100%.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what do a and b mean in a Beta prior?',
      model: "They act like imaginary successes and failures you've already seen, so their total says how much the prior counts against real data.",
      check: 'Mention imaginary successes and failures.',
    },
    detail: {
      mechanics: 'Treat your prior as a imaginary successes and b imaginary failures. When you see s real successes and f real failures, just add them on. The updated curve is Beta(a + s, b + f). That\'s the formula below.',
      purpose: 'It is the simplest exact way to learn a yes/no rate and how sure you can be about it.',
      steps: ['Choose a and b. Beta(1, 1) treats every rate as equally likely.', 'Count the real successes and failures.', 'Add them to a and b.', 'The best single estimate is a ÷ (a + b).'],
      choices: ['A small a + b lets the data take over quickly. A prior built from past launches keeps small samples steady.'],
      evaluate: ['To show uncertainty, take the 2.5th and 97.5th percentiles of the curve. That gives a range you can be 95% sure about.'],
      practice: ['In Python, `scipy.stats.beta(a, b).ppf([0.025, 0.975])` gives that range.'],
    },
  },
};
