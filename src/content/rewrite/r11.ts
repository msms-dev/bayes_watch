import type { Rewrite } from './types.ts';

/** Layer 11: judgement in practice, rewritten in the app's voice (docs/voice.md). */
export const r11: Record<string, Rewrite> = {
  'problem-framing': {
    hook: 'Turning "reduce churn" into a target, a timeframe and an action',
    oneLiner: 'Turn a vague goal into a target, a timeframe and an action.',
    plain: [
      '"Reduce churn" isn\'t something a model can do yet. "Predict which subscribers will cancel in the next 30 days, early enough to send an offer that changes their mind" is.',
      "A well-framed problem names the decision the model supports, exactly what it predicts, when the prediction is made and what is known then, how success is measured, and what it has to beat. Most failed projects fail here, not in the modelling.",
    ],
    useWhen: ['At the start of every project.'],
    watchOut: [
      "**Predicting something nobody can act on.**",
      '**A target defined using information from the future,** which leaks the answer.',
      "**Optimising a stand-in number nobody truly cares about.**",
    ],
    notWhen: [],
    inWork: 'A one-page framing document before any modelling saves weeks.',
    prove: [
      {
        heading: 'Putting a value on it',
        body: [
          'Say keeping a subscriber who was about to cancel is worth £60, and a wasted offer costs £5. A model finds 1,000 extra people who would have cancelled, and sends 4,000 wasted offers along the way.',
          "The gain is 1,000 × £60 = £60,000, minus 4,000 × £5 = £20,000, so £40,000 before build and running costs. Framing comes first because it decides every one of these numbers.",
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'FRAME IT',
        q: 'Which is the best-framed churn problem?',
        options: ['Understand churn', 'Predict churn', 'Predict who cancels in the next 30 days, scored weekly, to target a retention offer', 'Build an AI churn model'],
        answer: 2,
        why: 'It names what is predicted, over what time, how often, and the action the prediction drives.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what should a well-framed problem specify?',
      model: "The decision it supports, exactly what is predicted and over what time, what is known when the prediction is made, and how success is measured.",
      check: 'Decision, target, timing, measure.',
    },
    detail: {
      mechanics: "Turn a vague goal into something a model can serve: an exact target, a time window, the moment the prediction is made, and the action someone will take with it. If no action changes, the model isn't needed.",
      purpose: 'It makes sure the work answers a question that leads to a decision.',
      steps: ['Ask what decision will change.', 'Define the target and the time window.', 'Define when the prediction is made, and with what data.', 'Agree how success is measured.'],
      tradeoffs: ["A narrow framing is buildable but may miss the bigger goal. A broad one can't be measured."],
      evaluate: ['Can you write it as one sentence? Is there a current way of deciding that it must beat?'],
      practice: ['Write the one-sentence version before touching any data, and get the stakeholder to agree it.'],
    },
  },

  goodhart: {
    hook: 'Call centres that hit call-length targets by hanging up',
    oneLiner: 'When a measure becomes a target, it stops being a good measure.',
    plain: [
      "Call centres judged on call length learned to hang up early. Recommenders rewarded for clicks learned to push clickbait. Push hard enough on any single number, and people or algorithms find ways to raise it that miss the point. This is Goodhart's law.",
      'The defence is to pair each target with guardrail metrics that catch gaming. And regularly check that the target still moves with the outcome you really care about.',
    ],
    useWhen: ['You are choosing what a model or team should optimise.', 'A metric has improved suspiciously fast.'],
    watchOut: ["**Watch time is not the same as satisfaction.** A binge you regret still scores well."],
    notWhen: [],
    inWork: 'Recommendation goals, engagement targets and experiment success metrics.',
    prove: [
      {
        heading: 'Why pushing a stand-in drifts',
        body: [
          'A stand-in number is the real value plus some error. When you pick the options with the highest stand-in scores, you also pick the ones where the error happened to be most positive.',
          'The harder you optimise, the more of the apparent gain is error rather than real value.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'SPOT IT',
        q: 'A recommender rewarded for "starts" pushes titles with great thumbnails that viewers abandon after 3 minutes. What is this?',
        options: ['Overfitting', "Goodhart's law: the stand-in number got gamed", 'Data leakage', 'Underfitting'],
        answer: 1,
        why: 'Optimising starts drifted away from the real goal, which is viewing people enjoy.',
      },
    ],
    explain: {
      prompt: "In one sentence: how do you guard against Goodhart's law?",
      model: 'Pair the target with guardrail metrics, and regularly check it still tracks the outcome you really care about.',
      check: 'Guardrails, and checking the target.',
    },
    detail: {
      mechanics: 'Once a number becomes a target, people and systems optimise the number itself, often in ways that break its link to the real goal. Clicks rise while satisfaction falls.',
      purpose: 'It chooses metrics that stay meaningful under pressure.',
      steps: ['State the real goal.', 'Pick a main metric that tracks it.', 'Add guardrail metrics that catch gaming.', 'Review whether the metrics still make sense, regularly.'],
      choices: ['Quick metrics give fast feedback but are noisier. Slow ones are closer to real value.'],
      tradeoffs: ['One target gives focus but invites gaming. Too many targets drive nothing.'],
      practice: ['Pair engagement with a quality measure, such as completion or retention. Ask "how could we hit this number and still fail?"'],
    },
  },

  'missing-data': {
    hook: 'Survey questions skipped for a reason',
    oneLiner: 'Why data is missing matters more than how much is missing.',
    plain: [
      "Data goes missing for three kinds of reason. Sometimes it's pure chance, like a sensor glitch. Sometimes it's explained by other things you know, such as older users skipping an app-only question. And sometimes it's missing because of the value itself, such as high earners skipping the income question.",
      "That last kind is the dangerous one. Dropping those rows, or filling them with the average, skews the results. Often, whether a value is missing is a useful feature in itself.",
    ],
    useWhen: ['Your data has gaps, before you decide how to fill them.'],
    watchOut: [
      '**Filling gaps with the average** hides variation and patterns.',
      '**Dropping incomplete rows** can quietly change who is in your data.',
    ],
    notWhen: ['Very little is missing, and clearly at random.'],
    inWork: 'Missing ratings, skipped survey questions and incomplete viewing logs.',
    formulaExplain: {
      p: 'The chance any single value is missing, assuming gaps happen independently.',
      k: 'k, the number of columns. Every one must be present for a row to be complete.',
      c: 'The share of rows with nothing missing. This is why "just drop incomplete rows" can throw away most of your data.',
    },
    tryIt: {
      setup: [
        { label: 'p', value: '0.1', role: 'gradient' },
        { label: 'k', value: '2', role: 'hyper' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['Each column is missing 10% of the time, so each is present with chance 0.9.', 'With 2 columns, a row is complete with chance 0.9 × 0.9 = 0.81.', 'With 4 columns: 0.9⁴ = 0.81 × 0.81 ≈ 0.66. A third of rows already have a gap.'],
        result: '81% complete with 2 columns, 66% with 4',
      },
      yourTurn: {
        prompt: 'Each feature is missing 5% of the time. Use 0.95⁵ ≈ 0.774.',
        fields: [
          { label: 'complete rows with 10 features =', answer: 0.599, tolerance: 0.01, role: 'param' },
          { label: 'with 30 features =', answer: 0.215, tolerance: 0.01, role: 'param' },
        ],
        hints: ['0.95¹⁰ = 0.95⁵ × 0.95⁵ = 0.774 × 0.774.', '0.95³⁰ is that answer cubed: 0.599 × 0.599 × 0.599.'],
        solution: 'About 60% with 10 features, and about 21% with 30.',
        success: 'Small gaps in each column add up fast. Fill them, or use models that handle missing values.',
      },
    },
    prove: [
      {
        heading: 'What each kind needs',
        body: [
          'Pure chance: dropping rows only costs you data, without skewing anything. Explained by other columns: fill the gaps using those columns, and the skew is fixed.',
          "Missing because of the value itself: nothing in your data can fully fix it, because the very thing you'd need is what's missing. You have to make assumptions, and say so.",
        ],
      },
      {
        heading: 'Why one best guess is overconfident',
        body: ["Filling each gap with a single best guess treats the guesses as if they were known. A better approach fills the gaps several times with some random variation, analyses each version and combines them. The spread between versions shows the extra uncertainty."],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'CLASSIFY',
        q: 'Unhappy customers are less likely to answer a satisfaction survey. The missing answers are missing…',
        options: ['Purely by chance', 'Because of other things you know about them', 'Because of the answer itself', "They aren't really missing"],
        answer: 2,
        why: 'Whether they answer depends on their satisfaction, which is exactly the thing you are missing.',
      },
    ],
    explain: {
      prompt: 'In one sentence: why is "missing because of the value itself" the hardest kind?',
      model: "The reason the value is missing is the value itself, so the data you have can't fully correct for it.",
      check: 'Missing because of the value.',
    },
    detail: {
      mechanics: "Gaps pile up. If each value has a small chance of being missing, then across k columns the share of complete rows shrinks fast. That\'s the formula below. Why data is missing matters most.",
      purpose: 'It handles gaps without skewing the results.',
      steps: ['Measure how much is missing in each column, and over time.', 'Ask why it is missing.', 'Choose to drop, fill in, or flag the gaps.', 'Check the results hold up whichever choice you make.'],
      choices: ['Drop rows, only if few are missing and purely by chance. Fill gaps and add a "was missing" flag. Fill several times to show uncertainty. Or use a model that handles gaps, such as boosted trees.'],
      tradeoffs: ['Dropping rows loses data and can skew results. Filling in can create false certainty.'],
      practice: ["Add an \"is missing\" flag, because missingness is often predictive. Never fill in the thing you're trying to predict."],
    },
  },

  'feature-engineering': {
    hook: 'Turning a timestamp into "is it payday?"',
    oneLiner: 'Turn raw data into signals a model can actually use.',
    plain: [
      "A raw timestamp tells a model very little. But \"is it payday?\", \"hour of the day\" and \"days since their last visit\" tell it a lot. Feature engineering means turning what you know about the business into columns like these.",
      'It is usually where the biggest gains come from. Better inputs beat fancier models.',
    ],
    useWhen: ['Always, especially for models built on tables of data.'],
    watchOut: [
      '**Features built using future data leak the answer.**',
      '**Too many features make it easier to fit noise.**',
    ],
    notWhen: ['You are using deep learning on raw images or text, which learns its own features.'],
    inWork: 'Recency, frequency and tenure features in churn models, and rolling averages in forecasting.',
    prove: [
      {
        heading: 'Replacing a category with its average, safely',
        body: [
          "A useful trick replaces each category, such as a genre, with the average outcome for that category. But a genre with only 3 titles gets an extreme, unreliable average.",
          "So pull small categories towards the overall average, the same way hierarchical models do. And work out each row's value without using that row, or the answer leaks in.",
        ],
      },
      {
        heading: 'Taking logs of skewed numbers',
        body: ['Hours watched might range from 1 to 1,000. Taking the log turns doubling into adding a fixed amount. That suits many models, and stops a few very heavy viewers dominating.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'BEST FEATURE',
        q: "To predict tomorrow's viewing, which feature is most likely to help?",
        options: ['The user ID, as a number', 'Viewing on the same weekday last week', 'The row number', 'Account creation time in milliseconds'],
        answer: 1,
        why: 'It captures weekly habits. The others are labels or raw values with little direct meaning.',
      },
    ],
    explain: {
      prompt: 'In one sentence: why do well-built features often beat fancier models?',
      model: "They give the model meaningful signals, built from business knowledge, that it would struggle to find in raw data.",
      check: 'Business knowledge as signals.',
    },
    detail: {
      mechanics: 'Turn raw records into signals a model can use. For example: totals (watch time in the last 7 days), ratios (completion rate), recency (days since last visit) and number codes for categories. Build each one using only the past.',
      purpose: 'It often improves models more than changing the algorithm.',
      steps: ['Start from what you know drives the outcome.', 'Build each feature as of the moment of prediction.', "Test each group of features' value on validation data.", "Remove features that don't help."],
      choices: ['Build features by hand, generate totals and averages automatically, or learn embeddings.'],
      tradeoffs: ['More features mean more risk of leakage, and more to maintain.'],
      practice: ['Recency, frequency and depth of engagement are strong for churn. Write down how and when each feature is calculated.'],
    },
  },

  'survivorship-bias': {
    hook: "Wartime bombers: armour where the returning planes weren't hit",
    oneLiner: "Studying only the survivors hides why the others didn't make it.",
    plain: [
      "In the Second World War, analysts studied bullet holes on bombers that returned. The instinct was to add armour where the holes were. The insight was the opposite: armour where there were no holes. Planes hit there didn't come back to be counted.",
      'Studying only long-standing customers, hit titles or successful startups gives the same distorted picture of what drives success. You only see the ones that made it.',
    ],
    useWhen: ['Your analysis only includes things that "made it".'],
    watchOut: ['**"Every hit had X" means nothing if the flops had X too.**'],
    notWhen: ['Your data includes the failures as well.'],
    inWork: 'Studying only subscribers who stayed, to understand why people stay.',
    prove: [
      {
        heading: 'The bomber puzzle in numbers',
        body: [
          'Say engines get hit as often as wings. But a plane hit in the wing almost always returns, while one hit in the engine rarely does.',
          'Among the planes that returned, wing holes are everywhere and engine holes are rare. Few engine holes is a sign of danger, not safety.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'SPOT IT',
        q: 'Every hit show in your analysis had a strong first episode. What is missing?',
        options: ['More hit shows', 'The flops: did they have strong first episodes too?', 'Nothing', 'The number of episodes'],
        answer: 1,
        why: "Without the failures, you can't tell whether a strong first episode separates hits from flops.",
      },
    ],
    explain: {
      prompt: 'In one sentence: what is survivorship bias?',
      model: "Drawing conclusions only from the cases that made it through some filter, ignoring the ones that didn't.",
      check: 'Only the survivors.',
    },
    detail: {
      mechanics: 'If only survivors appear in your data, you only see what they share, and miss why others failed. Selection bias is the general version: whatever chose your data also shapes the result.',
      purpose: 'It stops you drawing conclusions from a filtered view.',
      steps: ['Ask who is missing, and why.', 'Find data on the ones that didn\'t make it.', 'Compare groups followed from the start.'],
      tradeoffs: ['Getting the full data is harder, but it gives the honest answer.'],
      practice: ['"Our long-term subscribers love feature X" ignores everyone who left. Follow groups from the day they signed up, not just current users.'],
    },
  },

  'experiment-design': {
    hook: 'Novelty effects, and users influencing each other',
    oneLiner: 'Beyond simple A/B tests: novelty, users affecting each other, and long-term effects.',
    plain: [
      "Real experiments get messy. A new feature might get extra clicks at first just because it's new, or fewer because people dislike change. Users can influence each other, through shared accounts or social features. And short tests miss effects that build up over months.",
      "Good design chooses carefully what gets randomised: users, households or regions. It runs long enough, keeps a small group back to measure long-term impact, and fixes the success measures before the results come in.",
    ],
    useWhen: ['Users interact, effects build up over time, or habits form.'],
    watchOut: [
      '**Randomising sessions,** when the effect carries over from one session to the next.',
      '**Effects leaking between groups** through social features or shared accounts.',
    ],
    notWhen: ['It is a simple, self-contained screen change. A standard A/B test is fine.'],
    inWork: 'Randomising whole households for shared accounts, and keeping long-term holdout groups for recommendation changes.',
    formulaExplain: {
      n: 'The total number of users needed, from a sample-size calculation.',
      u: 'Daily traffic: how many new eligible users arrive each day.',
      div: 'Dividing gives how long it takes to collect them.',
      d: 'The test length. Round up to whole weeks, to cover the weekly pattern.',
    },
    tryIt: {
      setup: [
        { label: 'n', value: '7,000 × 2', role: 'hyper' },
        { label: 'USERS / DAY', value: '2,000', role: 'gradient' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['You need 7,000 users in each of 2 groups: 14,000 in total.', 'With 2,000 eligible users a day: 14,000 ÷ 2,000 = 7 days.', 'If you needed 20,000 in total, that would be 10 days. Round up to 14, to cover two full weeks.'],
        result: '7 days, or 14 after rounding up',
      },
      yourTurn: {
        prompt: 'You need 30,400 users in each of two groups.',
        fields: [
          { label: 'days at 5,000 users a day =', answer: 12.16, tolerance: 0.05, role: 'param' },
          { label: 'days at 20,000 a day =', answer: 3.04, tolerance: 0.05, role: 'param' },
        ],
        hints: ['The total is 60,800. Divide by 5,000.', '60,800 ÷ 20,000.'],
        solution: 'About 12 days, so run 14. About 3 days, but still run a full 7.',
        success: "Lots of traffic doesn't remove the weekly pattern. Always cover at least one full week.",
      },
    },
    prove: [
      {
        heading: 'Using past behaviour to need fewer users',
        body: [
          "Much of the variation between users was there before the test started. Heavy viewers were heavy viewers last month too.",
          "Adjusting each user's result for their own behaviour before the test removes that variation. If past and present are strongly linked, this can halve the number of users you need. The method is called CUPED.",
        ],
      },
      {
        heading: 'Randomising households',
        body: ['If you randomise whole households, people in the same home behave alike. So 1,000 people in 250 households carry less independent information than 1,000 separate people. Sample sizes need to allow for that.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'CHOOSE',
        q: "Family members share one account and influence each other's viewing. What should you randomise?",
        options: ['Sessions', 'Profiles', 'Households (accounts)', 'Days'],
        answer: 2,
        why: 'Randomising whole households stops the treatment leaking between the groups.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what is a novelty effect?',
      model: 'A temporary change in behaviour, just because something is new, that fades as people get used to it.',
      check: 'Temporary, because it is new.',
    },
    detail: {
      mechanics: 'Real experiments face novelty effects, users affecting each other, and effects that build over time. Plan the test length as the users needed divided by daily traffic, rounded up to full weeks. That\'s the formula below.',
      purpose: 'It designs tests that measure what really matters.',
      steps: ['Choose what to randomise, and check whether units affect each other.', 'Work out the sample size and the length.', 'Plan for novelty effects, and a long-term holdout group.', 'Fix the success measures and the analysis in advance.'],
      choices: ['Switch the treatment on and off over time, randomise whole areas, keep long-term holdouts, or mix two rankings together for search and recommendations.'],
      tradeoffs: ['Longer, more careful designs are more accurate, but slower.'],
      practice: ['Keep a small long-term holdout group to measure the total impact over time. Run for at least one or two full weeks.'],
    },
  },

  drift: {
    hook: 'A model trained before COVID facing life after it',
    oneLiner: 'Models decay as the world moves on.',
    plain: [
      "A model trained before COVID suddenly met viewing habits it had never seen. When the inputs change, that is data drift. When the link between inputs and outcome changes, such as fraudsters switching tactics, that is concept drift.",
      'So watch three things once a model is live: the inputs, the predictions, and, once the real outcomes arrive, the accuracy. Retrain on a schedule, or when the alarms fire.',
    ],
    useWhen: ['A model has been in use for more than a few weeks.'],
    watchOut: ['**Real outcomes often arrive late,** so accuracy drops show up weeks after they start. Watch the inputs in the meantime.'],
    notWhen: ['It is a one-off analysis.'],
    inWork: 'Dashboards that track input distributions and live accuracy.',
    formulaExplain: {
      d: "The change in each bin's share: a is today's share of a bin, and e is its share in the training data.",
      r: 'The log of the ratio of the shares: how many times bigger or smaller the bin has become.',
      sum: 'Add up over all the bins. Every term comes out positive.',
      psi: 'The population stability index. Under 0.1 is stable, 0.1 to 0.25 is worth watching, and above 0.25 needs investigating.',
    },
    tryIt: {
      setup: [
        { label: 'TRAINING', value: '50% / 50%', role: 'gradient' },
        { label: 'TODAY', value: '60% / 40%', role: 'hyper' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['In training, users were 50% new and 50% returning. Today it is 60% and 40%.', 'New users: (0.6 − 0.5) × ln(0.6 ÷ 0.5) = 0.1 × ln 1.2 ≈ 0.1 × 0.182 = 0.018.', 'Returning: (0.4 − 0.5) × ln(0.4 ÷ 0.5) = −0.1 × ln 0.8 ≈ −0.1 × −0.223 = 0.022.', 'PSI ≈ 0.018 + 0.022 = 0.04. Stable.'],
        result: 'PSI ≈ 0.04',
      },
      yourTurn: {
        prompt: 'In training, devices were 50% mobile and 50% TV. Today it is 70% mobile and 30% TV. Use ln 1.4 ≈ 0.336 and ln(0.5 ÷ 0.3) ≈ 0.511.',
        fields: [{ label: 'PSI =', answer: 0.169, tolerance: 0.005, role: 'param' }],
        hints: ['Mobile: 0.2 × 0.336. TV: (0.3 − 0.5) × ln(0.3 ÷ 0.5) = 0.2 × 0.511. Add them.'],
        solution: '0.067 + 0.102 ≈ 0.17. Worth watching.',
        success: 'PSI turns "the inputs look different" into a number you can set an alert on.',
      },
    },
    prove: [
      {
        heading: 'Why every term is positive',
        body: [
          "If a bin grew, both the change and the log are positive. If it shrank, both are negative, and two negatives multiply to a positive.",
          "So shifts in either direction add to the total, and nothing cancels out. A PSI of 0 means the shares haven't moved at all.",
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'DIAGNOSE',
        q: "The inputs look unchanged, but a fraud model's precision has dropped. What is most likely?",
        options: ['Data drift', 'Concept drift: fraudsters changed tactics', 'The model improved', 'Only a seasonal pattern'],
        answer: 1,
        why: 'The same inputs now relate differently to the outcome. That is concept drift.',
      },
    ],
    explain: {
      prompt: "In one sentence: what's the difference between data drift and concept drift?",
      model: 'Data drift is a change in the inputs, and concept drift is a change in how the inputs relate to the outcome.',
      check: 'The inputs, versus the relationship.',
    },
    detail: {
      mechanics: "The population stability index compares how a feature is spread now with how it was in training. For each bin, multiply the change in share by the log of the ratio of shares, then add them up. That\'s the formula below.",
      purpose: 'It spots when live data has moved away from the training data.',
      steps: ['Save how each feature was spread in training.', 'Work out the PSI for key features on a schedule.', 'Alert above a threshold.', 'Investigate, and retrain if needed.'],
      choices: ['PSI, other measures of distance between distributions, or simply watching the spread of predictions.'],
      tradeoffs: ['Not all drift hurts accuracy, so always check performance too.'],
      evaluate: ['Under 0.1 is stable, 0.1 to 0.25 is worth watching, and above 0.25 needs investigating.'],
      practice: ['Watch the inputs, the predictions and, once the outcomes arrive, the accuracy.'],
    },
  },

  fairness: {
    hook: 'A hiring model that learns past bias',
    oneLiner: 'Models learn whatever patterns history contains, including unfair ones.',
    plain: [
      "A hiring model trained on past decisions learns whatever bias those decisions contained. Removing a sensitive column, such as gender, doesn't fix it. Other columns, such as postcode or hobbies, can carry the same signal.",
      'Fairness needs measuring explicitly, by comparing outcomes and error rates across groups. It also needs a choice of which kind of fairness matters, because the kinds can conflict, and human judgement about the trade-offs.',
    ],
    useWhen: ['Any model affects people, such as pricing, eligibility, moderation or recommendations.'],
    watchOut: [
      '**Other columns can stand in for a removed one.**',
      "**Different kinds of fairness can't all be satisfied at once.**",
    ],
    notWhen: [],
    inWork: 'Checking how often each audience group is shown recommendations, and comparing model errors across groups.',
    formulaExplain: {
      a: 'The share of the lower group given the good outcome, such as an offer or an approval.',
      b: 'The same share for the higher group.',
      div: 'Dividing compares them as a ratio.',
      r: 'The disparate impact ratio. Below 0.8, called the "four-fifths rule", is a common red flag. It is one of several fairness measures, which can conflict.',
    },
    tryIt: {
      setup: [
        { label: 'A', value: '40%', role: 'hyper' },
        { label: 'B', value: '50%', role: 'gradient' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['An offer goes to 40% of group A and 50% of group B.', 'Ratio: 0.4 ÷ 0.5 = 0.8.', 'That is right on the four-fifths line.'],
        result: 'ratio 0.8',
      },
      yourTurn: {
        prompt: 'A retention offer goes to 30% of older users and 50% of younger users.',
        fields: [{ label: 'ratio =', answer: 0.6, role: 'param' }],
        hints: ['0.3 ÷ 0.5.'],
        solution: '0.6, well below 0.8.',
        success: 'This is a flag, not a verdict. Check whether the difference is justified, and what it does to people.',
      },
    },
    prove: [
      {
        heading: 'Why the kinds of fairness conflict',
        body: [
          'One kind asks for equal approval rates in every group. Another asks for equal error rates. A third asks that a score of 70% means a 70% chance in every group.',
          "If the groups' real rates differ, an imperfect model can't meet all three at once. You have to choose which kind of fairness matters for this decision, and explain why.",
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'SPOT IT',
        q: 'You remove "gender" from a model, but it still treats groups differently. Why?',
        options: ['A bug', 'Other features act as stand-ins for gender', 'Random chance', 'That is impossible'],
        answer: 1,
        why: 'Features linked to gender can carry the same information.',
      },
    ],
    explain: {
      prompt: "In one sentence: why isn't removing a sensitive column enough?",
      model: 'Other features linked to it can let the model rebuild the same pattern.',
      check: 'Stand-in features.',
    },
    detail: {
      mechanics: 'Compare outcomes across groups. The disparate impact ratio divides the lower group\'s rate of good outcomes by the higher group\'s. That\'s the formula below. Below 0.8 is a common warning sign.',
      purpose: 'It checks whether a model treats groups unfairly.',
      steps: ['Decide which groups matter.', 'Measure outcomes and error rates for each group.', 'Choose the kind of fairness that fits the decision.', 'Reduce the gap, and measure again.'],
      choices: ['Equal approval rates, equal error rates, or scores meaning the same thing in every group.'],
      tradeoffs: ["The kinds of fairness conflict, and you can't satisfy them all at once."],
      practice: ["Removing a sensitive feature doesn't remove bias, because stand-ins remain. The `fairlearn` library helps measure it."],
    },
  },

  'communicating-uncertainty': {
    hook: 'A forecast fan chart instead of one line',
    oneLiner: 'A range people can act on beats false precision.',
    plain: [
      'A single number invites false certainty. "About 1 million viewers, most likely between 900,000 and 1.15 million" lets people plan for both ends.',
      "Use ranges and fan charts, and put numbers next to probability words. Say what would change your mind. Honest uncertainty builds more trust than confident misses.",
    ],
    useWhen: ['You share any forecast, test result or estimate with stakeholders.'],
    watchOut: [
      '**Words like "likely" mean different things to different people.** Add a number.',
      "**Too many decimal places suggest precision you don't have.**",
    ],
    notWhen: [],
    inWork: 'Release forecasts, experiment results and board numbers.',
    prove: [
      {
        heading: 'From standard error to a range',
        body: [
          'An estimate with standard error SE has a 95% range of about ±2 SE, and an 80% range of about ±1.3 SE.',
          'So an estimate of 1.4 million with a standard error of 0.35 million becomes "about 1.4 million, likely between 0.7 and 2.1 million".',
        ],
      },
      {
        heading: 'Counts beat percentages',
        body: ['"9%" is misunderstood far more often than "about 9 in 100". Describing probabilities as counts of people makes them much easier to reason about, especially "if this, then that" questions.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'CHOOSE',
        q: 'Which forecast is best for planning?',
        options: ['"1,023,481 viewers"', '"About 1 million viewers, most likely between 0.9 and 1.15 million"', '"Lots of viewers"', '"We can\'t know"'],
        answer: 1,
        why: 'A central estimate with a range is honest, and people can act on it.',
      },
    ],
    explain: {
      prompt: 'In one sentence: why report a range instead of one number?',
      model: 'It shows how much the outcome could vary, so people can plan for the realistic best and worst cases.',
      check: 'Plan for the spread.',
    },
    detail: {
      mechanics: 'Give ranges people can act on: a best estimate, a likely range, and what would change the answer. Counts like "about 3 in 10" and simple scenarios beat bare percentages and false precision.',
      purpose: 'It helps decision-makers act correctly on uncertain results.',
      steps: ['Lead with what it means for the decision.', 'Give the estimate and a likely range.', 'Say what drives the uncertainty.', 'Say what would change the recommendation.'],
      choices: ['Ranges, low, middle and high scenarios, or the chance of hitting a target.'],
      tradeoffs: ['Too much hedging stops people acting. Too little misleads them.'],
      practice: ['Round sensibly: "£1.2m to £1.6m", not "£1,437,212". Show ranges as shaded bands on charts.'],
    },
  },

  'when-not-ml': {
    hook: 'A simple rule beating a complex model',
    oneLiner: 'Sometimes a simple rule wins.',
    plain: [
      "If \"flag accounts with more than 5 failed logins\" catches what matters, a model adds cost, delay and mystery for little gain. If the data is tiny, the decision is rare, or people need to see exactly how decisions are made, simple may be better.",
      "Always compare against a simple rule first. And count the cost of keeping a model running as part of judging it.",
    ],
    useWhen: ['You are scoping any new project.'],
    watchOut: ['**Complexity has ongoing costs:** monitoring, retraining and explaining.'],
    notWhen: ['The pattern really is complex, and extra accuracy is worth a lot.'],
    inWork: 'A rule in a SQL query often ships faster and works well enough.',
    prove: [
      {
        heading: 'Is the extra accuracy worth it?',
        body: [
          'Say a rule gets 90% of the value of a model at 5% of the cost. The model has to earn its extra 10% of value many times over to pay for itself.',
          'That includes monitoring and retraining for as long as it runs, not just the cost of building it.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'DECIDE',
        q: 'A rule catches 90% of what a complex model catches, with no upkeep. The model needs retraining every week. What should you do?',
        options: ['Always use the model', 'Weigh the extra 10% against the ongoing cost. The rule may win.', 'Use neither', 'Use both without checking'],
        answer: 1,
        why: 'Weigh the gain against the total cost, including upkeep and risk.',
      },
    ],
    explain: {
      prompt: 'In one sentence: when is a simple rule better than machine learning?',
      model: 'When it captures most of the value with far less cost, complexity and risk.',
      check: 'Most of the value, at much less cost.',
    },
    detail: {
      mechanics: "Machine learning adds costs: data pipelines, monitoring and explaining. If a simple rule gets close enough, or there's too little data, or the decision isn't made often, a rule wins.",
      purpose: 'It avoids building models that cost more than they deliver.',
      steps: ['Build the simple rule first.', 'Work out how much better a model would need to be.', 'Estimate the full cost of running a model.', 'Decide.'],
      tradeoffs: ["Rules are cheap and easy to understand but don't adapt. Models adapt but need looking after."],
      practice: ['Ask: is the decision made often, is there labelled data, and is the gain worth the upkeep?'],
    },
  },
};
