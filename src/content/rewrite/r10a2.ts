import type { Rewrite } from './types.ts';

/** Layer 10A, part 2: natural experiments, rewritten in the app's voice (docs/voice.md). */
export const r10a2: Record<string, Rewrite> = {
  cem: {
    hook: 'Sort people into rough buckets, and compare only within each bucket',
    oneLiner: 'Sort people into rough buckets, and compare only within each bucket.',
    plain: [
      "Coarsened exact matching sorts people into buckets using a few important traits, put into bands. For example: new or long-standing, basic or premium plan, UK or abroad. Then it compares users of a feature with non-users only inside the same bucket. Buckets without both kinds of people are dropped.",
      "Finally, it averages the bucket-by-bucket differences. It is easy to explain, and the groups are guaranteed to match on the banded traits.",
    ],
    useWhen: ['You have a few important confounders that fall naturally into bands.'],
    watchOut: [
      '**Too many traits, or too-narrow bands, leave few matches.**',
      "**Dropping buckets changes who your answer is about.**",
    ],
    notWhen: ['You have many confounders measured as precise numbers. Propensity methods cope better.'],
    inWork: 'Comparing subscribers who used a feature with similar non-users, by tenure band, plan and region.',
    formulaExplain: {
      d: 'The difference within a bucket: the average for treated people minus the average for untreated people, in the same bucket.',
      w: "The bucket's weight: its share of all the treated people.",
      sum: 'Add up the weighted differences across the buckets.',
      e: 'The effect estimate: a weighted average of like-for-like comparisons.',
    },
    tryIt: {
      setup: [
        { label: 'NEW USERS', value: '+4, 50% of treated', role: 'gradient' },
        { label: 'LONG-STANDING', value: '+2, 50% of treated', role: 'hyper' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['Two buckets. New users: 200 treated, and the treated watch 6 more than similar non-users. Long-standing users: 600 treated, with a difference of 2.', 'Weights: 200 ÷ 800 = 0.25 for new users, and 600 ÷ 800 = 0.75 for long-standing.', 'Effect: 0.25 × 6 + 0.75 × 2 = 1.5 + 1.5 = 3.'],
        result: 'weights 0.25 and 0.75, effect = +3',
      },
      yourTurn: {
        prompt: 'New users: 100 treated, difference +4. Long-standing users: 300 treated, difference +2.',
        fields: [
          { label: 'weight for new users =', answer: 0.25, role: 'hyper' },
          { label: 'effect =', answer: 2.5, role: 'param' },
        ],
        hints: ['100 ÷ (100 + 300).', '0.25 × 4 + 0.75 × 2.'],
        solution: 'Weights: 0.25 and 0.75. Effect: 1 + 1.5 = 2.5.',
        success: 'The bucket with more treated people counts for more.',
      },
    },
    prove: [
      {
        heading: 'The trade-off in the bands',
        body: [
          'Inside a bucket, everyone shares the same bands, so the groups can only differ within a band. If the age band is 25 to 34, a treated 26-year-old might be compared with an untreated 33-year-old.',
          'Narrower bands make the comparison fairer, but fewer people find a match. Wider bands keep more people, but compare less like with like.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'What is a key advantage of coarsened exact matching over propensity matching?',
        options: ["It fixes confounders you didn't measure", 'The groups are guaranteed to match on the banded traits, and it is easy to explain', 'It never drops anyone', 'It is randomised'],
        answer: 1,
        why: 'Matched people share exactly the same bands, so balance is built in.',
      },
    ],
    explain: {
      prompt: "In one sentence: what does this method do with people who don't match?",
      model: 'It drops them, so comparisons are only made within buckets that contain both treated and untreated people.',
      check: 'It drops them.',
    },
    detail: {
      mechanics: "Put each trait into bands, such as age bands or tenure bands. Compare treated and untreated people only within the same bucket. Then weight each bucket's difference by its share of the treated people and add them up. That\'s the formula below.",
      purpose: 'It is a matching method that is easy to explain and guarantees balance on the chosen traits.',
      steps: ['Choose the traits and where the bands start and end.', 'Put everyone in a bucket.', 'Drop buckets that lack either group.', 'Average the bucket differences, weighted.'],
      tradeoffs: ['Wider bands keep more people but match less precisely. Narrower bands drop more people.'],
      evaluate: ['Report how many treated people were kept, and check balance within buckets.'],
      assumptions: ["There are no confounders you didn't measure, and the bands are narrow enough."],
      practice: ['It is easy to explain: "we compared similar users within the same tenure and plan bands".'],
    },
  },

  ipw: {
    hook: 'Giving under-represented people a louder voice',
    oneLiner: 'Give under-represented people a louder voice.',
    plain: [
      "Think of a survey where young people were less likely to reply. To fix it, you count each young person who did reply more heavily. Inverse probability weighting does the same for treatment. Each person is weighted by 1 divided by their chance of getting the treatment they actually got.",
      "People who got an unlikely treatment count for more, because they stand in for others like them. This rebuilds a balanced comparison, and unlike matching, it keeps everyone.",
    ],
    useWhen: ['You have data without randomisation and a good model of who gets treated.'],
    watchOut: ['**Chances near 0 or 1 create huge weights,** which make the estimate jumpy. Cap or tone down the extreme ones.'],
    notWhen: ["The two groups barely overlap, so some kinds of people only appear in one group."],
    inWork: 'Correcting for which users chose to turn on a feature.',
    formulaExplain: {
      p: 'The chance of what they actually got. For a treated person, that is their propensity score. For an untreated person, it is 1 minus that.',
      div: 'Taking 1 divided by it gives rare choices big weights, and common ones small weights.',
      w: 'The weight: roughly how many similar people this person stands in for.',
    },
    tryIt: {
      setup: [{ label: 'TREATED, PROPENSITY', value: '0.5', role: 'hyper' }],
      worked: {
        title: 'Worked example',
        steps: ['A treated user had a 0.5 chance of being treated. Their weight is 1 ÷ 0.5 = 2.', 'An untreated user had a 0.6 chance of being treated. So their chance of being untreated was 1 − 0.6 = 0.4.', 'Their weight is 1 ÷ 0.4 = 2.5.'],
        result: 'weights 2 and 2.5',
      },
      yourTurn: {
        prompt: 'A treated user had propensity 0.25. An untreated user had propensity 0.8.',
        fields: [
          { label: 'treated user’s weight =', answer: 4, role: 'param' },
          { label: 'untreated user’s weight =', answer: 5, role: 'param' },
        ],
        hints: ['1 ÷ 0.25.', 'Their chance of being untreated was 1 − 0.8 = 0.2. Work out 1 ÷ 0.2.'],
        solution: 'Treated: 1 ÷ 0.25 = 4. Untreated: 1 ÷ 0.2 = 5.',
        success: 'The untreated user was unlikely to be untreated, so they stand in for many similar people.',
      },
    },
    prove: [
      {
        heading: 'Why the weights balance things',
        body: [
          'Say 100 heavy viewers each had a 0.8 chance of being treated. About 80 were treated, each with weight 1 ÷ 0.8 = 1.25. Together they count as 80 × 1.25 = 100.',
          'About 20 were untreated, each with weight 1 ÷ 0.2 = 5. Together they also count as 100. So, after weighting, heavy viewers are equally represented in both groups, just as in a randomised test.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'A treated user had only a 5% chance of being treated. What is their weight?',
        options: ['0.05', '20', '1', '0.95'],
        answer: 1,
        why: '1 ÷ 0.05 = 20.',
      },
    ],
    explain: {
      prompt: 'In one sentence: why does inverse probability weighting work?',
      model: 'Weighting each person by 1 over their chance of treatment creates a group where treatment no longer depends on the measured confounders.',
      check: 'A rebalanced group.',
    },
    detail: {
      mechanics: 'Weight each person by 1 divided by their chance of getting what they actually got. That\'s the formula below. People who got an unlikely treatment count for more, which rebuilds a balanced comparison.',
      purpose: 'It reweights data so the groups look as if they were randomised.',
      steps: ['Model each person\'s chance of being treated.', 'Work out the weights.', 'Cap or tone down extreme weights.', 'Compare the weighted outcomes.'],
      choices: ['Combined methods add a model of the outcome to the weighting. They give the right answer if either part is right.'],
      tradeoffs: ['It uses everyone, but extreme weights make the estimate very noisy.'],
      evaluate: ['Check the groups are balanced after weighting, and how many people the weighted data is effectively worth.'],
      assumptions: ["There are no confounders you didn't measure, and nobody's chance is too close to 0 or 1."],
      practice: ['Prefer the combined methods where you can.'],
    },
  },

  'diff-in-diff': {
    hook: "A town that got a new policy, and one that didn't, before and after",
    oneLiner: 'Compare the change in the treated group with the change in a similar untreated group.',
    plain: [
      "Say you raise prices in Scotland but not in Wales. Sign-ups in Scotland fall by 10%. But sign-ups in Wales fell by 4% over the same months, because of the season, the economy, or something else. So the price rise probably caused about 6%.",
      "That is difference-in-differences: the treated group's change, minus the untreated group's change. It relies on one big assumption, that without the change both groups would have moved in step. Always plot the months before to check.",
    ],
    useWhen: ['A change hit one market, region or group, but not others.', 'You have data from before and after for both.'],
    watchOut: [
      '**If the groups were already moving differently beforehand,** the estimate is skewed.',
      '**Anything else that changed in only one group at the time,** such as a competitor launch, gets mixed in.',
    ],
    notWhen: ['There is no comparable untreated group. Consider synthetic control.'],
    inWork: 'Measuring a country launch, a regional price change or a policy shift.',
    formulaExplain: {
      t: "The treated group's change, before to after: the effect plus everything else.",
      c: "The control group's change: just \"everything else\".",
      minus: 'Subtracting removes the shared background change.',
      e: 'The effect estimate. It is fair if the groups would have moved in step without the treatment.',
    },
    tryIt: {
      setup: [
        { label: 'TREATED', value: '50 → 60', role: 'hyper' },
        { label: 'CONTROL', value: '52 → 55', role: 'gradient' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['The treated group went from 50 to 60. A simple before-and-after says the effect is +10.', 'The control group went from 52 to 55 over the same time: +3 with no treatment.', 'Difference-in-differences: 10 − 3 = 7.'],
        result: 'simple +10, difference-in-differences +7',
      },
      yourTurn: {
        prompt: 'The treated group went from 100 to 120. The control went from 90 to 102.',
        fields: [
          { label: 'naive before/after effect =', answer: 20 },
          { label: 'diff-in-diff effect =', answer: 8, role: 'param' },
        ],
        hints: ['120 − 100.', 'The control changed by 102 − 90 = 12. Work out 20 − 12.'],
        solution: 'Simple: +20. Difference-in-differences: 20 − 12 = +8.',
        success: 'Most of the simple "effect" was background growth that the control group had too.',
      },
    },
    prove: [
      {
        heading: 'Why it works',
        body: [
          "The treated group's change is made of two parts: the effect, and the background change. The control group only has the background change.",
          'If both groups share the same background change, subtracting leaves just the effect. That is the "parallel trends" assumption, and it is why you check the months before the change.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'CHECK',
        q: 'Before a launch, the treated region was already growing faster than the control. What happens to the estimate?',
        options: ['It is unaffected', 'It is likely too high, because the faster growth gets counted as the effect', 'It is likely too low', 'It becomes zero'],
        answer: 1,
        why: "The groups weren't moving in step, so the existing faster growth is mistaken for the effect.",
      },
    ],
    explain: {
      prompt: 'In one sentence: what does the control group do in difference-in-differences?',
      model: 'It shows how much the treated group would have changed anyway, so subtracting it leaves just the effect.',
      check: 'What would have happened anyway.',
    },
    detail: {
      mechanics: "Compare the treated group's change, before to after, with the control group's change over the same period. Subtracting removes the background trend, leaving the effect. That\'s the formula below.",
      purpose: 'It estimates the effect of a change rolled out to some groups but not others.',
      steps: ['Pick a comparable control group.', 'Measure both groups before and after.', 'Check they moved in step beforehand.', 'Subtract the changes.'],
      choices: ['Use two periods for a simple version, or plot many periods to see the effect unfold. Special methods handle groups that got the change at different times.'],
      tradeoffs: ['Simple and convincing, but it fails if the groups were already on different paths.'],
      evaluate: ['Check the trends before the change, and run fake tests that pretend the change happened earlier.'],
      assumptions: ['Without the treatment, both groups would have changed by the same amount.'],
      practice: ['Common for market launches and regional pricing changes.'],
    },
  },

  'synthetic-control': {
    hook: 'Building a clone of one market from a blend of others',
    oneLiner: 'Build a clone of the treated market from a blend of others.',
    plain: [
      "You launch in Belgium and want to know the effect. No single other country behaves just like Belgium. But a blend might, such as 40% Ireland, 35% the Netherlands and 25% Denmark. Synthetic control finds the blend that tracked Belgium most closely before the launch.",
      'After the launch, that blend shows what Belgium would probably have done without it. The gap between the real line and the blended line is the estimated effect.',
    ],
    useWhen: ['One market, city or title was treated, and you have a long history before the change.', 'No single comparison group moved in step with it.'],
    watchOut: [
      "**If the blend didn't match well before the change, its estimate is poor.** Always show that fit.",
      '**If the change spilled over into the comparison markets,** the clone is spoiled.',
    ],
    notWhen: ['You have only a short history before the change, or very noisy data.'],
    inWork: 'Evaluating a launch in one country, or the impact of a hit show on subscriptions.',
    formulaExplain: {
      y: 'The value for each untreated market, called a donor.',
      w: "Each donor's weight, chosen so the blend matched the treated market before the change. The weights add up to 1.",
      sum: 'Add up the weighted donors.',
      s: 'The synthetic clone: what the treated market would have looked like without the change. The effect is the real value minus this.',
    },
    tryIt: {
      setup: [
        { label: 'WEIGHTS', value: '0.5 / 0.5', role: 'hyper' },
        { label: 'DONORS', value: '100, 120', role: 'gradient' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['Two donor markets, weighted half each. After the launch, they reached 100 and 120.', 'Clone: 0.5 × 100 + 0.5 × 120 = 50 + 60 = 110.', 'The launched market actually reached 125. The effect is 125 − 110 = 15.'],
        result: 'clone 110, effect +15',
      },
      yourTurn: {
        prompt: 'After the launch, Ireland reached 100, the Netherlands 200 and Denmark 150, with weights 0.4, 0.35 and 0.25. The launched market reached 160.',
        fields: [
          { label: 'synthetic value =', answer: 147.5, role: 'param' },
          { label: 'effect =', answer: 12.5, role: 'param' },
        ],
        hints: ['0.4 × 100 + 0.35 × 200 + 0.25 × 150 = 40 + 70 + 37.5.', '160 − 147.5.'],
        solution: 'Clone: 147.5. Effect: 12.5.',
        success: 'Before trusting this, check that the blend matched the launched market before the launch.',
      },
    },
    prove: [
      {
        heading: 'Is the gap real?',
        body: [
          'Run the same method again, pretending each donor market was the one that launched. These fake runs show how big a gap you get by chance.',
          'If the real gap is bigger than nearly all the fake ones, it is unlikely to be luck.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'CHECK',
        q: 'What is the first thing to look at in a synthetic control analysis?',
        options: ['The gap after the change', 'How closely the clone tracked the treated market before the change', 'The p-value', 'The number of donor markets'],
        answer: 1,
        why: "If the clone didn't match beforehand, the gap afterwards means little.",
      },
    ],
    explain: {
      prompt: 'In one sentence: how does synthetic control build its comparison?',
      model: 'It weights a set of untreated markets so their blend matches the treated market before the change, then uses that blend afterwards.',
      check: 'A weighted blend matched before the change.',
    },
    detail: {
      mechanics: "Build a clone of the treated market from a blend of untreated donor markets. Multiply each donor's value by its weight and add them up. That\'s the formula below. The weights are chosen so the clone matched before the change.",
      purpose: 'It estimates effects when only one or a few markets were treated.',
      steps: ["Choose donor markets that weren't treated.", 'Find the weights that best match the period before the change.', 'Carry the clone on into the period after.', 'The gap is the effect.'],
      tradeoffs: ['Clear and convincing for a single market, but it needs a long history and good donors.'],
      evaluate: ['Check the fit before the change, and run fake tests on each donor.'],
      practice: ['Python libraries such as `pysyncon` do the fitting.'],
    },
  },

  rdd: {
    hook: 'Students just above and just below a grade boundary',
    oneLiner: 'People just above and just below a cut-off are nearly identical.',
    plain: [
      "Students who score 69% and 71% are almost identical, but one gets an A and the other a B. So comparing people just either side of a cut-off is almost like a randomised test. That is regression discontinuity.",
      "It works whenever a rule decides who gets treated, such as a spend threshold for a loyalty tier. The catch is that the answer only applies to people near the cut-off, not everyone.",
    ],
    useWhen: ['A rule-based cut-off decides treatment, such as a score, an age, a date or a spend threshold.'],
    watchOut: [
      "**If people can nudge themselves over the line, it breaks.**",
      '**The answer only applies near the cut-off.**',
    ],
    notWhen: ['No sharp rule decides who gets treated.'],
    inWork: 'The effect of reaching a loyalty tier at a spend threshold.',
    formulaExplain: {
      a: 'The average outcome for people who only just qualified.',
      b: 'The average outcome for people who only just missed out. Otherwise, they are nearly identical.',
      minus: 'The difference is the size of the jump at the cut-off.',
      e: 'The local effect: the effect for people near the cut-off.',
    },
    tryIt: {
      setup: [
        { label: 'BELOW CUT-OFF', value: '30 hrs', role: 'gradient' },
        { label: 'ABOVE CUT-OFF', value: '36 hrs', role: 'hyper' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['Users who just missed a loyalty tier watch 30 hours a month on average.', 'Users who only just reached it watch 36.', 'The jump at the cut-off is 36 − 30 = 6 hours.'],
        result: 'effect ≈ +6 hours',
      },
      yourTurn: {
        prompt: 'Viewers just below a spend threshold watch 40 titles a year. Those just above watch 52.',
        fields: [{ label: 'jump at the threshold =', answer: 12, role: 'param' }],
        hints: ['52 − 40.'],
        solution: '52 − 40 = 12 titles.',
        success: "This only works if people can't nudge themselves over the line.",
      },
    },
    prove: [
      {
        heading: 'Measuring the jump',
        body: [
          'Plot the outcome against the score. Fit a line to the points just below the cut-off, and another to the points just above. The gap between the lines at the cut-off is the effect.',
          'Using only points very close to the cut-off makes the comparison fairer, but uses fewer people, so the answer is noisier.',
        ],
      },
      {
        heading: 'Checking for nudging',
        body: ['Count how many people sit just above and just below the cut-off. If there is a pile-up just above, people are pushing themselves over, and the comparison is no longer fair.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'Why might this method fail if users can easily see and reach the threshold?',
        options: ['There would be too much data', "The people who push themselves over differ from those who don't", 'Thresholds are illegal', 'It never fails'],
        answer: 1,
        why: 'People choosing which side they land on breaks the "as good as random" logic.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what does regression discontinuity estimate?',
      model: 'The effect of the treatment for people right around the cut-off.',
      check: 'The effect near the cut-off.',
    },
    detail: {
      mechanics: 'When a cut-off decides treatment, people just either side are nearly identical. Compare the outcome just above with the outcome just below. The jump is the local effect. That\'s the formula below.',
      purpose: 'It uses rules and thresholds as natural experiments.',
      steps: ['Find a rule that decides treatment at a cut-off.', 'Plot the outcome against the score.', 'Fit lines on each side, close to the cut-off.', 'Measure the jump at the cut-off.'],
      choices: ['In a sharp design, the cut-off fully decides treatment. In a fuzzy design, it only changes the chance of treatment.'],
      tradeoffs: ['Very convincing, but it only tells you about people near the cut-off.'],
      evaluate: ['Check for a pile-up just above the cut-off, and try different distances from it.'],
      practice: ['Loyalty tiers at a spend threshold, or free delivery above an order value.'],
    },
  },
};
