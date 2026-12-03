import type { CaseFile } from '../engine/types.ts';

export const cases: CaseFile[] = [
  {
    id: 'hit-show',
    collection: 'entertainment',
    title: 'Did a hit show bring in subscribers?',
    summary: 'A drama launches and subscriptions jump. How much of that jump did the show actually cause?',
    layers: '10A',
    concepts: ['potential-outcomes', 'diff-in-diff', 'synthetic-control', 'communicating-uncertainty'],
    chapters: [
      {
        title: 'The question',
        situation: [
          'Your new drama series launched in the UK in March. Subscriptions that month were 8% higher than in February.',
          'The commissioning team wants to tell the board the show drove the rise. Before anyone runs numbers, you need the right question.',
        ],
        question: 'Which question actually measures the effect of the show?',
        choices: [
          { text: 'Did subscriptions rise in March?', correct: false, feedback: "That's a description, not an effect. Subscriptions could have risen for many reasons." },
          { text: 'How many more people subscribed than would have without the show?', correct: true, feedback: 'Exactly. A causal effect is always a comparison with a world that didn’t happen: the counterfactual.' },
          { text: 'How many new subscribers watched the show?', correct: false, feedback: 'Watching it after joining doesn’t mean it made them join. Many would have subscribed anyway and watched what was new.' },
        ],
        takeaway: 'An effect = what happened − what would have happened otherwise. The second half is never observed, so it has to be estimated.',
        concepts: ['potential-outcomes'],
      },
      {
        title: 'The counterfactual',
        visual: 'subs',
        situation: ['Here are UK subscriptions for the year around launch (illustrative data).'],
        question: 'Can you credit the show with the full 8% rise?',
        choices: [
          { text: 'Yes: subscriptions rose right after launch', correct: false, feedback: 'A rise after launch isn’t proof. Subscriptions were already climbing, and seasonality or marketing could explain some of it. The effect is only the gap between the actual line and the dashed estimate.' },
          { text: 'Not yet: we need to know what would have happened without it', correct: true, feedback: 'Subscriptions were already climbing before launch, and March may be a strong month anyway. The effect is the gap between the actual line and the dashed estimate of the world without the show.' },
          { text: 'Only if the show was heavily promoted', correct: false, feedback: 'Promotion changes how big the effect might be, but it doesn’t answer the question. You still need an estimate of the world without the show.' },
        ],
        takeaway: 'Trend and seasonality were already pushing subscriptions up. Only the gap above the counterfactual belongs to the show.',
        concepts: ['potential-outcomes', 'ts-components', 'dags'],
      },
      {
        title: 'Choose a method',
        situation: [
          'The show launched only in the UK. Ireland, the Netherlands and the Nordics get it six months later, and their subscriptions are tracked the same way.',
        ],
        question: 'Which comparison gives the most believable estimate?',
        choices: [
          { text: 'UK after launch vs UK before launch', correct: false, feedback: 'This mixes the show’s effect with the existing trend and seasonality. You’d over-credit the show.' },
          { text: 'UK vs countries without the show yet, before and after launch', correct: true, feedback: 'That’s difference-in-differences: the comparison countries show what the trend and season did anyway. If no single country matches well, a synthetic control blends several into a closer "clone" of the UK.' },
          { text: 'People who watched the show vs people who didn’t', correct: false, feedback: 'Viewers chose to watch, so they differ in many ways (keen drama fans, longer tenure). That’s confounding, not an effect.' },
        ],
        takeaway: 'Borrow the counterfactual from comparable places that didn’t get the treatment: difference-in-differences or synthetic control.',
        concepts: ['diff-in-diff', 'synthetic-control', 'dags'],
      },
      {
        title: 'Check the assumptions',
        situation: [
          'In the year before launch, UK subscriptions grew about 1% a month faster than the comparison countries.',
          'Difference-in-differences assumes the two groups would have moved in parallel without the show.',
        ],
        question: 'What does the faster pre-launch growth mean for your estimate?',
        choices: [
          { text: 'Nothing: difference-in-differences handles any gap between countries', correct: false, feedback: 'It handles a constant gap in levels, not a gap in growth rates. A faster existing trend would be wrongly counted as the show’s effect.' },
          { text: 'Parallel trends looks broken, so the estimate is probably too high', correct: true, feedback: 'Right. Fix it by building a synthetic control that matches the UK’s pre-launch trend, or by modelling the trend difference, and check the fit before launch.' },
          { text: 'You just need more comparison countries', correct: false, feedback: 'More countries only help if they match the UK’s trend. Quantity doesn’t fix a mismatch.' },
        ],
        takeaway: 'Always plot the pre-period. If the groups weren’t moving together before, they won’t give a fair counterfactual after.',
        concepts: ['diff-in-diff', 'synthetic-control', 'sensitivity-analysis'],
      },
      {
        title: 'The verdict',
        situation: [
          'With a synthetic control that tracks the UK closely before launch, the estimated effect is about +3% subscriptions, with a plausible range of +1% to +5%.',
        ],
        question: 'How should you report it to the board?',
        choices: [
          { text: '"The show drove 8% subscriber growth."', correct: false, feedback: 'That credits the show with the trend and the season too. It overstates the effect almost threefold.' },
          { text: '"The show added about 3% more subscribers than expected, most likely between 1% and 5%."', correct: true, feedback: 'Clear, honest and useful: a central estimate, a range, and an implied comparison. You might add what else launched that month.' },
          { text: '"We can’t prove anything, so the show had no measurable effect."', correct: false, feedback: 'Uncertainty isn’t zero. The whole range is above zero, so there is evidence of a real, modest effect.' },
        ],
        takeaway: 'Report the effect against the counterfactual, with a range. Most real effects are smaller than the headline number.',
        concepts: ['communicating-uncertainty', 'credible-intervals'],
      },
    ],
  },
  {
    id: 'trailer-test',
    collection: 'entertainment',
    title: 'Which trailer is better? A Bayesian A/B test',
    summary: 'Two trailers, one homepage slot. Read the evidence the Bayesian way.',
    layers: '2B · 3',
    concepts: ['beta-binomial', 'bayesian-ab', 'credible-intervals', 'thompson-sampling'],
    chapters: [
      {
        title: 'Update the beliefs',
        visual: 'trailers',
        situation: [
          'Trailer A got 120 plays from 2,000 impressions (6.0%). Trailer B got 150 plays from 2,000 impressions (7.5%).',
          'You start with a flat Beta(1, 1) prior for each play rate: every rate equally plausible.',
        ],
        question: "What is the posterior for trailer B's play rate?",
        choices: [
          { text: 'Beta(151, 1851)', correct: true, feedback: 'Add plays to the first number and non-plays to the second: 1 + 150 and 1 + 1,850. That’s the Beta–Binomial update.' },
          { text: 'Beta(150, 2000)', correct: false, feedback: 'The second number counts non-plays (2,000 − 150 = 1,850), plus the prior’s 1.' },
          { text: 'Beta(7.5, 92.5)', correct: false, feedback: 'That has the right average but throws away how much data you have. 2,000 impressions should make the curve much narrower.' },
        ],
        takeaway: 'Beta–Binomial: posterior = Beta(prior successes + successes, prior failures + failures). The curve narrows as data arrives.',
        concepts: ['beta-binomial', 'gamma-beta'],
      },
      {
        title: 'Read the result',
        situation: ['Comparing the two posteriors, the dashboard says: "97% chance B is better than A".'],
        question: 'What does that number mean?',
        choices: [
          { text: "Given the data and the prior, there's a 97% chance B's true play rate is higher than A's", correct: true, feedback: 'Yes. That’s the direct Bayesian statement, and it’s usually what stakeholders think a p-value means.' },
          { text: 'B is 97% better than A', correct: false, feedback: 'It’s a probability that B is better at all, not a size of improvement.' },
          { text: "It's the same as a p-value of 0.03", correct: false, feedback: 'They’re often numerically close in simple cases, but a p-value is the chance of data this extreme if the trailers were equal, which is a different question.' },
        ],
        takeaway: 'Bayesian A/B tests answer "how likely is B better?" directly. Frequentist tests answer "how surprising is this data if they’re equal?"',
        concepts: ['bayesian-ab', 'inverse-conditional'],
      },
      {
        title: 'How much better?',
        situation: ['Your manager asks: "So how much better is B?"'],
        question: 'Which answer is right?',
        choices: [
          { text: '"About 1.5 percentage points higher, most likely between 0 and 3 points."', correct: true, feedback: 'That’s the 95% credible interval for the difference: roughly −0.1 to +3.1 points. B is very probably better, but the gain could be small.' },
          { text: '"Exactly 25% better."', correct: false, feedback: '7.5% ÷ 6.0% is 1.25 for this sample, but the true rates are uncertain. A single number hides that.' },
          { text: '"97% better."', correct: false, feedback: '97% is the probability B is better, not the size of the improvement.' },
        ],
        takeaway: 'Pair "chance B is better" with "how much better" and its range. Thompson sampling can keep learning by sending most traffic to the likely winner.',
        concepts: ['credible-intervals', 'thompson-sampling', 'communicating-uncertainty'],
      },
    ],
  },
  {
    id: 'rare-disease',
    collection: 'classic',
    title: 'The rare-disease test: why a positive result is often wrong',
    summary: 'A 99%-accurate test, a rare disease and a surprising answer.',
    layers: '2B · 7',
    concepts: ['bayes-theorem', 'base-rate-fallacy', 'sequential-updating', 'precision-recall'],
    chapters: [
      {
        title: 'The positive result',
        situation: [
          '1 in 1,000 people have a disease. The test catches 99% of real cases, and gives a false positive to 1% of healthy people.',
          'You test positive.',
        ],
        question: 'Roughly what is the chance you have the disease?',
        choices: [
          { text: '99%', correct: false, feedback: '99% is the chance of testing positive if you have it. You need the reverse: the chance you have it, given a positive.' },
          { text: 'About 50%', correct: false, feedback: 'Closer, but the false positives from the huge healthy group swamp the true ones.' },
          { text: 'About 9%', correct: true, feedback: 'Bayes: 0.99 × 0.001 ÷ (0.99 × 0.001 + 0.01 × 0.999) ≈ 0.09. Most positives are false alarms because the disease is so rare.' },
          { text: '1%', correct: false, feedback: 'That’s the false-positive rate, not the chance a positive is real.' },
        ],
        takeaway: 'The base rate matters as much as the test’s accuracy. Rare conditions produce mostly false positives.',
        concepts: ['bayes-theorem', 'base-rate-fallacy', 'inverse-conditional'],
      },
      {
        title: 'Count the people',
        visual: 'grid1000',
        situation: [
          'Picture 1,000 people. About 1 has the disease and tests positive. Of the 999 healthy people, about 10 test positive anyway.',
          'So of roughly 11 positives, only 1 is real.',
        ],
        question: 'Which change would most raise the chance that a positive is real?',
        choices: [
          { text: 'Test far more people', correct: false, feedback: 'More people means more true and false positives in the same ratio. The share that’s real stays about the same.' },
          { text: 'Only test people with symptoms', correct: true, feedback: 'That raises the base rate (the prior). With 1 in 10 symptomatic people ill, a positive becomes about 92% likely to be real.' },
          { text: 'Run the test twice as fast', correct: false, feedback: 'Speed doesn’t change accuracy or the base rate.' },
        ],
        takeaway: 'Natural frequencies make Bayes obvious: count true positives against all positives. Raising the prior is the strongest lever.',
        concepts: ['bayes-theorem', 'precision-recall'],
      },
      {
        title: 'Test again',
        situation: ['You take a second, independent test. It’s also positive. Your starting point is now the 9% from the first result.'],
        question: 'What is the chance you have the disease now?',
        choices: [
          { text: 'About 18%', correct: false, feedback: 'Evidence multiplies odds, it doesn’t add percentages. Each positive multiplies the odds by 0.99 ÷ 0.01 = 99.' },
          { text: 'About 50%', correct: false, feedback: 'Higher than that: the second test is strong evidence when it’s independent.' },
          { text: 'About 91%', correct: true, feedback: 'Odds 0.099 × 99 ≈ 9.8, which is about 91%. Yesterday’s posterior is today’s prior.' },
          { text: 'Over 99.9%', correct: false, feedback: 'You started from 9%, not 50%, so two positives still leave real doubt.' },
        ],
        takeaway: 'Sequential updating: each new piece of evidence multiplies the odds by its likelihood ratio.',
        concepts: ['sequential-updating', 'bayes-odds'],
      },
    ],
  },
  {
    id: 'monty-hall',
    collection: 'classic',
    title: 'The Monty Hall problem',
    summary: 'Three doors, one car, and a host who knows where it is.',
    layers: '2A · 2B',
    concepts: ['conditional-probability', 'bayes-theorem'],
    chapters: [
      {
        title: 'Stick or switch?',
        visual: 'doors',
        situation: [
          'A car is behind one of three doors; goats are behind the others. You pick door 1.',
          'The host, who knows where the car is, always opens a door you didn’t pick with a goat behind it. He opens door 3: goat.',
        ],
        question: 'Should you switch to door 2?',
        choices: [
          { text: "It doesn't matter: it's 50/50 now", correct: false, feedback: 'It feels 50/50, but the host’s choice wasn’t random. Switching wins 2 times in 3.' },
          { text: 'Stick with door 1', correct: false, feedback: 'Your first pick had a 1-in-3 chance and nothing has changed that.' },
          { text: 'Switch to door 2', correct: true, feedback: 'Switching wins with probability 2/3. Your first pick keeps its 1/3 chance; the other 2/3 now sits behind door 2.' },
        ],
        takeaway: 'Information depends on how it was generated. The host’s constrained choice is evidence.',
        concepts: ['conditional-probability'],
      },
      {
        title: 'Why it works',
        situation: ['Imagine playing 300 times, always switching.'],
        question: 'Which explanation is right?',
        choices: [
          { text: 'Your first pick is wrong 2 times in 3, and in each of those the host leaves the car behind the other door', correct: true, feedback: 'Exactly. Switching wins whenever your first pick was wrong, which is about 200 games in 300.' },
          { text: 'The host is trying to trick you, so do the opposite', correct: false, feedback: 'The host’s rule is fixed; no psychology needed. It’s pure conditional probability.' },
          { text: 'More doors were opened, so the odds rise for every door', correct: false, feedback: 'Only the unopened, unchosen door gains. Your first pick stays at 1/3.' },
        ],
        takeaway: 'When intuition fights the maths, count outcomes across many repeats: natural frequencies again.',
        concepts: ['conditional-probability', 'bayes-theorem'],
      },
    ],
  },
];

/** Listed in the app as coming soon (from the syllabus Case Files bank). */
export const comingSoon: { title: string; collection: 'entertainment' | 'classic'; concepts: string; layers: string }[] = [
  { title: "Forecasting a new release's first-week audience", collection: 'entertainment', concepts: 'Cold-start forecasting · lookalikes · prediction intervals', layers: '10B' },
  { title: 'Weekly viewing forecasts by title, genre and country', collection: 'entertainment', concepts: 'Hierarchical forecasting · reconciliation · backtesting', layers: '10B' },
  { title: 'Watch time vs satisfaction: optimising the wrong metric', collection: 'entertainment', concepts: "Goodhart's law · proxy metrics", layers: '11' },
  { title: 'When do subscribers cancel after a season finale?', collection: 'entertainment', concepts: 'Survival analysis · churn modelling', layers: '10C' },
  { title: 'Berkeley admissions (1973): bias that reverses', collection: 'classic', concepts: "Simpson's paradox · confounding", layers: '1 · 10A' },
  { title: 'Wartime bomber armour', collection: 'classic', concepts: 'Survivorship bias', layers: '11' },
  { title: 'Google Flu Trends overshooting', collection: 'classic', concepts: 'Spurious correlation · overfitting · drift', layers: '1 · 5 · 11' },
];

export const caseById: Record<string, CaseFile> = Object.fromEntries(cases.map((c) => [c.id, c]));
