import type { Rewrite } from './types.ts';

/** Layer 3, part 2: statistical inference, rewritten in the app's voice (docs/voice.md). */
export const r3b: Record<string, Rewrite> = {
  'common-tests': {
    hook: 'Comparing two diets, or checking a die is fair',
    oneLiner: 'Choosing the test that fits your data.',
    plain: [
      "There are many named statistical tests, but choosing one mostly comes down to what you are comparing. Comparing two averages, like watch time, uses a t-test. Comparing two rates, like conversion, uses a test for proportions. Comparing counts across categories, like genre by region, uses a chi-squared test. For very lopsided data or rankings, there are tests that use ranks instead, such as the Mann–Whitney test.",
      'Underneath, they all share the same idea. They compare the signal, the difference you saw, with the noise, how much difference chance alone would produce.',
    ],
    useWhen: ['You are choosing a test for an A/B test or an analysis.'],
    watchOut: [
      '**Every test assumes the data points are independent.** That matters more than anything else.',
      '**Very lopsided data, like revenue, suits rank-based tests or bootstrapping.**',
    ],
    notWhen: ['You need the size of the effect with its uncertainty. Report a range alongside any test.'],
    inWork: 'Tests on revenue per user often use bootstrapping or a rank-based test, because a few big spenders make the data so lopsided.',
    formulaExplain: {
      d: 'The signal: the difference between the two group averages.',
      se: 'The noise: the standard error of that difference.',
      div: 'Signal divided by noise. Almost every common test has this shape.',
      t: 'The test score. With a decent sample, beyond about 2 in either direction is significant at the usual 5% level.',
    },
    tryIt: {
      setup: [
        { label: 'DIFFERENCE', value: '2', role: 'hyper' },
        { label: 'SE', value: '1', role: 'gradient' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['Two groups differ by 2 minutes of watch time, with a standard error of 1 minute.', 'Test score: 2 ÷ 1 = 2.', 'That is right on the edge of the usual cut-off of about 2.', 'If the noise were half as big, a standard error of 0.5, the same difference would score 2 ÷ 0.5 = 4, which is clearly significant.'],
        result: 'score 2 with SE 1, and 4 with SE 0.5',
      },
      yourTurn: {
        prompt: 'The same 0.6-minute difference turns up in two experiments: one with a standard error of 0.25, and one with 0.5.',
        fields: [
          { label: 't with SE 0.25 =', answer: 2.4, role: 'param' },
          { label: 't with SE 0.5 =', answer: 1.2, role: 'param' },
        ],
        hints: ['Divide 0.6 by 0.25.', 'Divide 0.6 by 0.5.'],
        solution: 'With SE 0.25: 2.4, which is significant. With SE 0.5: 1.2, which is not.',
        success: 'The same difference can pass or fail depending only on how noisy the data is.',
      },
    },
    prove: [
      {
        heading: 'Comparing two averages',
        body: [
          'The noise in a difference comes from both groups. Square each group\'s standard error, add them, and take the square root.',
          'If group A has a standard error of 0.3 and group B has 0.4, the difference has √(0.09 + 0.16) = √0.25 = 0.5. A difference of 1.2 then scores 1.2 ÷ 0.5 = 2.4.',
        ],
      },
      {
        heading: 'Counts in a table',
        body: [
          'For counts, work out what you would expect in each cell if there were no difference: the row total × the column total ÷ the grand total.',
          'Then add up (seen − expected)² ÷ expected across every cell, and compare the total with the chi-squared distribution.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'You want to compare counts of favourite genre across three regions. Which test fits?',
        options: ['A t-test, comparing two averages', 'A chi-squared test, comparing counts across categories', 'A paired t-test, comparing before and after', 'A test for two proportions'],
        answer: 1,
        why: 'Counts of categories across several groups is exactly what the chi-squared test is for.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what do all these tests have in common?',
      model: 'They compare the difference you saw with how much difference chance alone would produce.',
      check: 'Signal compared with chance.',
    },
    detail: {
      mechanics: 'Most tests have the same shape: the difference between groups divided by the standard error of that difference gives a signal-to-noise score. That\'s the formula below. What changes between tests is how the noise is worked out.',
      purpose: 'It helps you pick the right test for your data and your design.',
      steps: ['Decide what kind of outcome you have: a number, a yes/no, or counts.', 'Count the groups, and check whether the same people appear in each.', 'Check the sample size and how lopsided the data is.', 'Pick the test, and report the size of the effect alongside it.'],
      choices: ['Two averages: a t-test.', 'Two rates: a test for proportions.', 'Counts in a table: a chi-squared test.', 'Lopsided data or rankings: a rank-based test such as Mann–Whitney.', 'The same people before and after: a paired test.'],
      tradeoffs: ['Rank-based tests make fewer assumptions, but they answer a slightly different question, about rankings rather than averages.'],
      practice: ["Welch's t-test, which doesn't assume the two groups are equally spread out, is the safe default. In Python, use `scipy.stats.ttest_ind(a, b, equal_var=False)`."],
    },
  },

  'multiple-testing': {
    hook: 'Test 20 jelly bean colours and one will seem to cause spots',
    oneLiner: 'Test enough things and something will look significant by chance.',
    plain: [
      "Each test at the usual 5% level has a 1 in 20 chance of a false alarm. So if you test 20 jelly bean colours for a link to spots, one colour will probably look \"significant\", even though none of them does anything.",
      "Dashboards with dozens of metrics and segments are this problem in disguise. You can correct the cut-off for the number of tests, agree one main metric before you start, or treat any surprise as an idea to confirm with a fresh test.",
    ],
    useWhen: ['You are looking at many metrics, segments or versions at once.', 'You are screening lots of candidate features.'],
    watchOut: [
      '**Trying lots of analyses informally counts too.** Each new way of slicing the data is another test.',
      '**Correcting too hard throws away real effects.** Gentler methods that control the share of false discoveries are a good middle ground.',
    ],
    notWhen: ['You agreed on a single main metric before starting.'],
    inWork: 'Slicing an experiment into 30 segments and celebrating the one that "won" is the classic trap.',
    formulaExplain: {
      a: 'The chance one test stays quiet when nothing is going on. At the 5% level, that is 0.95.',
      m: 'All m tests have to stay quiet, so multiply 0.95 by itself m times.',
      not: 'Taking that away from 1 gives the chance that at least one test raises an alarm.',
      p: 'The family-wise error: the chance of at least one false alarm across all the tests.',
    },
    tryIt: {
      setup: [{ label: 'TESTS', value: '20 independent, α = 0.05, no real effects' }],
      worked: {
        title: 'Worked example',
        steps: ['10 tests, each at the 5% level, and nothing real going on.', 'Chance all 10 stay quiet: 0.95¹⁰ ≈ 0.60. So the chance of at least one false alarm is about 0.40.', 'On average, you expect 10 × 0.05 = 0.5 false alarms.', 'The simplest fix, the Bonferroni correction, divides the cut-off by the number of tests: 0.05 ÷ 10 = 0.005.'],
        result: '40% chance of a fluke, and a corrected cut-off of 0.005',
      },
      yourTurn: {
        prompt: 'Now 20 tests at the 5% level, with no real effects.',
        fields: [
          { label: 'Bonferroni threshold for 20 tests =', answer: 0.0025, tolerance: 0.0001 },
          { label: 'Expected false alarms among 20 null tests =', answer: 1 },
        ],
        hints: ['Divide 0.05 by 20.', 'Each test has a 0.05 chance: 20 × 0.05.'],
        solution: 'Corrected cut-off: 0.05 ÷ 20 = 0.0025. Expected false alarms: 20 × 0.05 = 1.',
        success: 'Expect one "discovery" in 20 tests even when nothing is real.',
      },
    },
    prove: [
      {
        heading: 'How false alarms add up',
        body: [
          'With no real effects, each test stays quiet 95% of the time. For 20 separate tests to all stay quiet, multiply: 0.95 × 0.95 × … twenty times ≈ 0.36.',
          'So there is about a 64% chance that at least one of the 20 tests raises a false alarm.',
        ],
      },
      {
        heading: 'Two ways to correct',
        body: [
          'Bonferroni tests each one at 0.05 divided by the number of tests. The chance of any false alarm then stays at most 5%. It is simple, but strict.',
          'The Benjamini–Hochberg method is gentler. It controls the share of your "discoveries" that are false, rather than the chance of any false alarm at all, so it keeps more of the real effects.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'SPOT THE TRAP',
        q: 'An experiment shows no overall effect, but one of 25 segments is significant at p = 0.03. What should you do?',
        options: ['Launch the change for that segment', 'Treat it as an idea and confirm it with a fresh test', 'Ignore segments entirely from now on', 'Relax the cut-off to 0.1 so more segments pass'],
        answer: 1,
        why: 'With 25 segments, a p-value of 0.03 somewhere is expected by chance alone. A fresh test on that segment will show whether it is real.',
      },
    ],
    explain: {
      prompt: 'In one sentence: why does testing many things create false discoveries?',
      model: 'Each test has a small chance of a false alarm, and across many tests those small chances add up to a big chance of at least one.',
      check: 'Small chances adding up.',
    },
    detail: {
      mechanics: 'Each test has a small chance of a false alarm. The chance that every test stays quiet shrinks quickly as you add more tests, so the chance of at least one false alarm grows. That\'s the formula below.',
      purpose: 'It stops you trusting "significant" results that are only chance.',
      steps: ['Count how many comparisons you made, including every metric and segment.', 'Choose a correction.', 'Adjust the cut-off or the p-values.'],
      choices: ['Bonferroni divides the cut-off by the number of tests, which is strict. Holm\'s method is a slightly gentler step-by-step version. Benjamini–Hochberg controls the share of false discoveries, which suits lots of metrics.'],
      tradeoffs: ['Corrections cut false alarms, but they also make real effects harder to detect.'],
      practice: ['Agree one main metric per experiment in advance, and treat segment "wins" found afterwards as ideas for the next test. In Python, `statsmodels` has `multipletests` for the corrections.'],
    },
  },

  bootstrapping: {
    hook: 'Resampling your own data to see how much a result could change',
    oneLiner: 'Re-use your own data to see how much a result could vary.',
    plain: [
      "You can't run your study again, but you can do the next best thing. Make a new dataset the same size as yours by picking rows from it at random, putting each one back after you pick it. Some rows get picked twice and some not at all. Work out your number again. Repeat that a thousand times.",
      'How much those thousand answers vary tells you how much your result could have varied. It works for any number: medians, percentiles, ratios and model scores, where there is no handy formula for the standard error.',
    ],
    useWhen: ['You need a range for a median, percentile, ratio or model score.', 'Your data is small or lopsided, so the usual formulas are shaky.'],
    watchOut: [
      '**Resample whole users, not individual rows,** if users have several rows each.',
      "**It can't create information that isn't there.** With a tiny sample, the bootstrap is shaky too.",
    ],
    notWhen: ['A simple formula exists and its assumptions hold. The formula is quicker.'],
    inWork: 'Ranges for AUC, median watch time or revenue per user.',
    formulaExplain: {
      b: 'The B answers from your resamples. Each resample is a fresh pick of rows, with replacement, and gives one answer.',
      lo: 'Sort the answers and take the one 2.5% of the way up.',
      hi: 'And the one 97.5% of the way up.',
      ci: 'Those two values give a 95% range. It works for medians, ratios or anything else you can calculate.',
    },
    tryIt: {
      setup: [{ label: 'B', value: '1,000', role: 'gradient' }],
      worked: {
        title: 'Worked example',
        steps: ['You ran 1,000 resamples and worked out the median each time.', 'Sort the 1,000 medians from smallest to largest.', 'The lower cut is 2.5% of the way up: 1,000 × 0.025 = the 25th value.', 'The upper cut is 97.5% of the way up: 1,000 × 0.975 = the 975th value.'],
        result: 'the range runs from the 25th value to the 975th',
      },
      yourTurn: {
        prompt: 'You ran 2,000 resamples and sorted the results.',
        fields: [
          { label: 'position of the lower 95% cut =', answer: 50, role: 'hyper' },
          { label: 'position of the upper 95% cut =', answer: 1950, role: 'hyper' },
        ],
        hints: ['2,000 × 0.025.', '2,000 × 0.975.'],
        solution: 'The 50th value and the 1,950th value.',
        success: 'No formula needed. The resamples show directly how much the answer varies.',
      },
    },
    prove: [
      {
        heading: 'Why it works',
        body: [
          "What you really want is to collect fresh samples from everyone and see how your answer changes. You can't, so you treat your own sample as a stand-in for everyone.",
          'Picking rows from it at random gives plausible alternative samples. How much your answer changes across them is a good estimate of how much it would change across real fresh samples.',
        ],
      },
      {
        heading: 'Why you put each row back',
        body: ['If you didn\'t put rows back, every resample would just be your original data shuffled, and you would get the same answer every time. Putting them back means each resample is a bit different. On average, about 63% of the original rows appear in each one, with some appearing more than once.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'HOW',
        q: 'How does a bootstrap sample differ from your original data?',
        options: ['It is a smaller random subset', 'It is the same size, picked with replacement, so some rows repeat and others are left out', 'It is the same rows in a random order', 'It is the same data with outliers removed'],
        answer: 1,
        why: 'Picking with replacement creates a plausible alternative sample of the same size, which is what makes the answers vary realistically.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what does bootstrapping estimate?',
      model: 'It estimates how much a number would vary from sample to sample, by recalculating it on many resamples of your own data.',
      check: 'Variation across resamples.',
    },
    detail: {
      mechanics: 'Resample your data with replacement many times and recalculate your number each time. Sort the B answers and take the values 2.5% and 97.5% of the way up as a 95% range. That\'s the formula below.',
      purpose: 'It gives you the uncertainty for any number, without needing a formula.',
      steps: ['Pick as many rows as you have, at random, putting each back after picking it.', 'Work out your number.', 'Repeat 1,000 to 10,000 times.', 'Take percentiles of all the answers.'],
      choices: ['The simple percentile range is usually fine. There are corrected versions for very lopsided numbers.'],
      tradeoffs: ['It is very flexible, but it struggles with tiny samples or data dominated by a few huge values.'],
      assumptions: ["Rows must be independent. If each user has many rows, resample users, not rows."],
      practice: ['In Python, `scipy.stats.bootstrap` does the resampling for you.'],
    },
  },

  'ab-testing': {
    hook: 'Two checkout buttons, a fair race between them',
    oneLiner: 'A fair race between two versions, decided by random assignment.',
    plain: [
      "Split users at random into two groups, show each group a different version, and compare what they do. Because the split is random, the two groups end up alike in every other way, even in ways you can't measure. So any real difference in results can be credited to the change.",
      "Good tests decide three things before starting: the main metric, the smallest effect worth acting on, and how many users that needs. They run for whole weeks, to cover weekly patterns, and they don't stop the moment the result looks good.",
    ],
    useWhen: ['You are making any product change where you can choose at random who sees it.'],
    watchOut: [
      '**Stopping as soon as the result looks good makes false alarms much more likely.**',
      '**New things get extra clicks for a few days just for being new.** Run long enough for that to wear off.',
      '**Check the split.** If a 50/50 split comes out 52/48, something is broken.',
      "**Users can affect each other,** for example by sharing. Then the groups aren't truly separate.",
    ],
    notWhen: ["You can't choose at random who gets the change, like a TV ad or a country launch. Use methods like difference-in-differences instead."],
    inWork: 'The core of experimentation at work.',
    formulaExplain: {
      k: 'A rule-of-thumb number, 16, that gives about 80% power with a 5% false-alarm rate.',
      v: 'The noise in a conversion rate p, which is p × (1 − p).',
      d: 'The smallest difference worth detecting, δ, squared. Halving it needs four times the users.',
      n: 'Users needed in each group. Work this out before you start.',
    },
    tryIt: {
      setup: [
        { label: 'p', value: '0.1', role: 'gradient' },
        { label: 'δ', value: '0.01', role: 'hyper' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['Conversion is about 10%, so the noise is 0.1 × 0.9 = 0.09.', 'You want to detect a 1-point change: δ = 0.01, so δ² = 0.0001.', 'Users per group: 16 × 0.09 ÷ 0.0001 = 14,400.'],
        result: 'about 14,400 users per group',
      },
      yourTurn: {
        prompt: 'Conversion is 5%. Work out the users needed to detect a half-point change, then a 1-point change.',
        fields: [
          { label: 'n for δ = 0.005 =', answer: 30400, tolerance: 100, role: 'param' },
          { label: 'n for δ = 0.01 =', answer: 7600, tolerance: 50, role: 'param' },
        ],
        hints: ['The noise is 0.05 × 0.95 = 0.0475, and 0.005² = 0.000025. Work out 16 × 0.0475 ÷ 0.000025.', 'Now 0.01² = 0.0001. Work out 16 × 0.0475 ÷ 0.0001.'],
        solution: 'Half a point: 30,400 per group. One point: 7,600 per group.',
        success: 'Small effects on low conversion rates need big samples.',
      },
    },
    prove: [
      {
        heading: 'Why random assignment proves cause',
        body: [
          "If you let users choose which version they see, the keen ones might pick the new one, and you couldn't tell keenness from the change itself.",
          'A coin flip decides instead. Keen users, new users, and users on every device end up spread evenly across both groups. The only thing that differs on purpose is the version they see.',
        ],
      },
      {
        heading: 'Why checking early is risky',
        body: ["A result that is really just noise drifts up and down as data arrives. If you check every day for a month and stop the first time p dips below 0.05, the chance of a false alarm can climb above 20%. Either fix the size in advance, or use methods built for checking as you go."],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'SPOT THE PROBLEM',
        q: 'A 50/50 test ends with 51,200 users in A and 48,800 in B. What should you do first?',
        options: ['Analyse it as normal, because the difference is small', 'Investigate the uneven split, because the assignment may be broken', 'Delete users from A until the groups match', 'Declare A the winner, since more users chose it'],
        answer: 1,
        why: 'With 100,000 users, a split this uneven is far beyond chance. Something in how users are assigned or logged is probably wrong, which could bias the result.',
      },
    ],
    explain: {
      prompt: 'In one sentence: why does random assignment let you claim cause?',
      model: 'Random assignment makes the groups alike in every other way on average, so the only systematic difference is the change you made.',
      check: 'The groups are alike apart from the change.',
    },
    detail: {
      mechanics: 'Split users at random, so the only deliberate difference between groups is the change. Work out the size first: users per group ≈ 16 × the noise p(1 − p) ÷ the smallest effect δ². That\'s the formula below.',
      purpose: 'It measures the real effect of a change, fairly.',
      steps: ['Choose one main metric and the smallest effect worth acting on.', 'Work out the users needed and how long that takes, in whole weeks.', 'Split users at random and check the split is even.', 'Run until the planned end, then report the effect with its range.'],
      choices: ['You can fix the size in advance, use methods designed for checking as you go, or report Bayesian results. Using each user\'s past behaviour to reduce noise, a technique called CUPED, can cut the users needed a lot.'],
      tradeoffs: ['Longer tests catch novelty effects and weekly patterns, but delay decisions.'],
      evaluate: ['Report the size of the effect with its range, check guardrail metrics for harm, and check the split was even.'],
      assumptions: ["Users shouldn't affect each other, and you should analyse at the same level you split at, such as per user."],
      practice: ['Run an A/A test, where both groups see the same thing, to check the system works. It should find no difference.'],
    },
  },

  'bayesian-inference': {
    hook: 'Updating your view of a restaurant after each review',
    oneLiner: 'Treating the unknown as something you can have probabilities about, and updating them with data.',
    plain: [
      "Bayesian inference treats the thing you want to know, such as a conversion rate or the size of an effect, as something you can be more or less sure about. You start with a prior belief, update it with the data, and read your answers straight off the updated belief.",
      'That gives you the kind of statements people actually want: "there\'s a 94% chance B beats A", or "the uplift is probably between 0.2 and 1.8 points". It also lets you bring in sensible knowledge from before the experiment.',
    ],
    useWhen: ['You need to make a decision and want to know how likely each option is to be better, and by how much.', 'You have a small sample and useful prior knowledge.', 'You want to watch results as they come in.'],
    watchOut: [
      '**Priors need a good reason.** Say what you assumed and why.',
      '**Complex models need heavy computing,** usually MCMC or an approximation.',
    ],
    notWhen: ['A regulator or process requires traditional significance testing.'],
    inWork: 'Bayesian A/B dashboards, and models for many small groups such as regions or titles.',
    formulaExplain: {
      prior: 'What you believed before the data.',
      lik: 'The likelihood: how probable the data would be under each possibility.',
      prop: 'Multiply the two, then rescale so everything adds up to 1.',
      post: 'The posterior: your updated belief.',
    },
    tryIt: {
      setup: [
        { label: 'FAIR vs BIASED (0.8)', value: '50 / 50 prior', role: 'hyper' },
        { label: 'DATA', value: '1 head', role: 'gradient' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['A coin is either fair (heads half the time) or biased (heads 80% of the time). You start 50/50.', 'One head: the fair coin gives that with chance 0.5 and the biased coin with 0.8. Rescaled, P(biased) = 0.8 ÷ (0.5 + 0.8) ≈ 0.62.', 'Two heads in a row: the fair coin gives 0.5 × 0.5 = 0.25 and the biased one 0.8 × 0.8 = 0.64.', 'Rescaled: P(biased) = 0.64 ÷ (0.25 + 0.64) ≈ 0.72.'],
        result: '0.62 after one head, 0.72 after two',
      },
      yourTurn: {
        prompt: 'Same two coins, same 50/50 start. You see 3 heads in a row.',
        fields: [
          { label: 'likelihood under biased coin =', answer: 0.512, tolerance: 0.005, role: 'gradient' },
          { label: 'P(biased | 3 heads) =', answer: 0.804, tolerance: 0.01, role: 'param' },
        ],
        hints: ['0.8 × 0.8 × 0.8.', 'The fair coin gives 0.5 × 0.5 × 0.5 = 0.125. Work out 0.512 ÷ (0.512 + 0.125).'],
        solution: 'Biased coin: 0.512. Updated belief: 0.512 ÷ 0.637 ≈ 0.80.',
        success: 'Each head shifts your belief further. After three, "biased" is four times as likely as "fair".',
      },
    },
    prove: [
      {
        heading: 'Doing it on a grid',
        body: [
          'You can do Bayesian updating with a list of possible values. Try conversion rates of 1%, 2%, 3% and so on, and give each a prior.',
          'For each one, multiply the prior by how likely your data would be at that rate. Then divide every result by their total so they add up to 1. That list is your updated belief.',
        ],
      },
      {
        heading: 'Reading answers off it',
        body: ['Once you have the updated belief, questions answer themselves. The chance the rate is above 5% is the total belief above 5%. A 95% range is found by cutting off 2.5% at each end.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'CONTRAST',
        q: 'Which of these can only a Bayesian analysis give you directly?',
        options: ['A p-value', '"There\'s a 90% chance the new version is better"', 'The average conversion rate in each group', 'A standard error'],
        answer: 1,
        why: 'Only the updated Bayesian belief gives a probability for the conclusion itself.',
      },
    ],
    explain: {
      prompt: "In one sentence: what does Bayesian inference give you that a p-value doesn't?",
      model: 'It gives a full set of probabilities for the unknown value itself, so you can say directly how likely each value or conclusion is.',
      check: 'Probabilities about the value or conclusion itself.',
    },
    detail: {
      mechanics: 'Multiply your prior belief by how likely the data is under each possibility, then rescale so everything adds up to 1. The result, the posterior, is a full picture of how believable each value is. That\'s the formula below.',
      purpose: 'It gives probabilities for the answers themselves, with uncertainty included.',
      steps: ['Describe how you think the data was produced.', 'Choose priors.', 'Work out the updated belief, or simulate it.', 'Summarise it with a best estimate and a range, and check it fits the data.'],
      choices: ['Simple cases can be done with exact formulas. Complex ones use simulation, called MCMC, or faster approximations.'],
      tradeoffs: ['The answers are flexible and easy to explain, but computation is slower and the priors need justifying.'],
      evaluate: ['Simulate data from the fitted model and compare it with the real data. Also try a different reasonable prior to see whether the answer changes.'],
      practice: ['PyMC and Stan are the main tools in Python.'],
    },
  },

  'frequentist-vs-bayesian': {
    notWhen: [],
    hook: 'Two ways to read "70% chance of rain"',
    oneLiner: 'Two ways to read "70% chance": how often over many repeats, or how strongly you believe it.',
    plain: [
      "\"70% chance of rain\" can mean two things. One reading is about frequency: on days like this, it rains 7 times in 10. The other is about belief: given what we know, we're fairly sure it will rain. Statistics has two schools built on these two readings.",
      "Frequentists treat the true value as fixed and judge methods by how often they would be right over many repeats. That gives p-values and confidence intervals. Bayesians treat the unknown as uncertain and update beliefs with data. That gives posteriors and credible intervals. With lots of data and gentle priors they usually agree. They differ most with small samples, and in how results are worded.",
    ],
    useWhen: ['You are choosing how to analyse a result and how to explain it.', 'You want to read a result correctly, whichever school produced it.'],
    watchOut: ['**Mixing the wording causes confusion.** Saying a confidence interval has "a 95% chance of containing the value" is a Bayesian sentence about a frequentist range.'],
    inWork: 'Most experiment platforms use frequentist methods, and many teams add a Bayesian "chance to win" figure for decision-making.',
    prove: [
      {
        heading: 'They answer different questions',
        body: [
          'A frequentist p-value answers: if there were no effect, how likely is data this extreme? A Bayesian posterior answers: given this data, how likely is the effect?',
          "Bayes' theorem connects the two, but only once you add a prior. That is why a p-value can't, on its own, be turned into \"the chance the effect is real\".",
        ],
      },
      {
        heading: 'When they agree',
        body: ['With a gentle prior and plenty of data, a 95% credible interval and a 95% confidence interval for an average come out almost identical. The difference is mostly in how you are allowed to describe them.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'MATCH',
        q: '"If we repeated this study many times, 95% of the ranges built this way would contain the true value." Which school is speaking?',
        options: ['Bayesian', 'Frequentist', 'Neither, this is a misreading', 'Both say this equally'],
        answer: 1,
        why: 'Talking about how a method performs over many repeats is the frequentist view.',
      },
    ],
    explain: {
      prompt: 'In one sentence: where do the two schools differ most in practice?',
      model: 'They differ most with small samples or strong prior knowledge, and in how results are worded: how often a method is right, versus how likely a conclusion is.',
      check: 'Small samples, or the wording.',
    },
    detail: {
      mechanics: 'Frequentists treat the true value as fixed and the data as random, so probability means how often something happens over many repeats. Bayesians treat the unknown as uncertain, so probability means how strongly you believe something, updated by data.',
      purpose: 'It explains why the two schools give different kinds of answer to the same question.',
      choices: ['Frequentist: p-values and confidence intervals, with no prior needed.', 'Bayesian: posteriors and credible intervals, with a prior required.'],
      tradeoffs: ['Frequentist methods are standard and need no prior. Bayesian answers are easier to explain and handle small samples better.'],
      evaluate: ['With lots of data and gentle priors, both usually reach the same conclusion.'],
      practice: ["Use whichever answers the stakeholder's question more directly, and use that school's wording."],
    },
  },
};
