import type { Rewrite } from './types.ts';

/** Layer 2C, part 2: distributions, rewritten in the app's voice (docs/voice.md). */
export const r2c2: Record<string, Rewrite> = {
  uniform: {
    hook: 'A fair random number',
    oneLiner: 'Every value in a range is equally likely.',
    plain: [
      "A bus is due at some point in the next 10 minutes, and any moment is as likely as any other. That is a uniform distribution: the chance is spread evenly across the whole range. The chance of waiting less than 3 minutes is simply 3 out of 10.",
      "Computers use uniform random numbers between 0 and 1 as raw material. With the right maths, those plain random numbers can be turned into draws from almost any other distribution, which is how simulations work.",
    ],
    useWhen: ['You are running a simulation or drawing random samples.', 'You want to say "no value in this range is more likely than any other".'],
    watchOut: ['**"Equally likely" depends on how you measure.** Evenly spread on one scale, such as a rate, is not evenly spread on another, such as its log.'],
    notWhen: ['You are describing real-world data. It is very rarely spread evenly.'],
    inWork: 'Randomly splitting users into A/B test groups relies on uniform random numbers.',
    formulaExplain: {
      w: 'How wide the part of the range you are asking about is.',
      r: 'How wide the whole range is.',
      div: 'The chance is just the share of the range your interval covers.',
      p: 'The probability. The average value is the middle of the range.',
    },
    tryIt: {
      setup: [{ label: 'RANGE', value: '0 to 1' }],
      worked: {
        title: 'Worked example',
        steps: ['A delivery arrives at a random time in the next 20 minutes.', 'Chance it arrives within 5 minutes: 5 ÷ 20 = 0.25.', 'The average wait is the middle of the range: (0 + 20) ÷ 2 = 10 minutes.'],
        result: 'P(within 5 minutes) = 0.25, average wait 10 minutes',
      },
      yourTurn: {
        prompt: 'A bus arrives at a random time in the next 10 minutes.',
        fields: [
          { label: 'P(wait under 3 min) =', answer: 0.3, role: 'param' },
          { label: 'mean wait (min) =', answer: 5, role: 'param' },
        ],
        hints: ['3 minutes out of 10.', 'The middle of 0 and 10.'],
        solution: 'P(under 3 minutes) = 3 ÷ 10 = 0.3. Average wait = (0 + 10) ÷ 2 = 5 minutes.',
        success: 'When everything is equally likely, probability is just a matter of length.',
      },
    },
    prove: [
      {
        heading: 'Why the chance is a share of the length',
        body: [
          'The total chance across the whole range must be 1. If the range is 10 minutes wide and the chance is spread evenly, each minute gets 1/10 of it.',
          'So any 3-minute stretch gets 3/10, wherever it sits in the range.',
        ],
      },
      {
        heading: 'Turning random numbers into other shapes',
        body: [
          "Simulations start from uniform numbers between 0 and 1. To get waiting times that follow an exponential shape instead, apply a formula to each one: −ln(u) ÷ λ, where u is the uniform number and λ is the rate.",
          'Small uniform numbers become long waits and numbers near 1 become short ones, in exactly the right proportions.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'A value is equally likely to be anywhere from 0 to 1. What is the chance it is below 0.3?',
        options: ['0.3', '0.7', '0.5', '0, because exact values have no chance'],
        answer: 0,
        why: 'The chance is the share of the range covered. Below 0.3 covers 0.3 of the total length of 1.',
      },
    ],
    explain: {
      prompt: 'In one sentence: why does the uniform distribution matter for simulation?',
      model: 'Uniform random numbers can be turned into draws from almost any other distribution, so they are the raw material for simulations.',
      check: 'Raw material for random draws.',
    },
    detail: {
      mechanics: 'Every value in the range is equally likely, so the chance of landing in an interval is its width divided by the width of the whole range. That\'s the formula below.',
      purpose: 'It describes "no value is more likely than another", and it is the starting point for simulations.',
      steps: ['Find the range, from its lowest to its highest value.', 'Measure the width of the interval you care about.', 'Divide by the width of the whole range.'],
      choices: ['It can be smooth, like any time in 10 minutes, or in steps, like a fair die or a random ID.'],
      practice: ['Check that users are spread evenly across A/B test groups. If one group is noticeably bigger, the random split may be broken.'],
    },
  },

  normal: {
    hook: 'Heights, and small measurement errors',
    oneLiner: 'The bell curve, and the 68–95–99.7 rule.',
    plain: [
      "Measure the heights of lots of adults and you get a bell-shaped hump: most people near the middle, fewer and fewer towards the extremes, and the same shape on both sides. That shape is the normal distribution. It is described by two numbers, the mean μ in the middle and the standard deviation σ for its width.",
      "A handy rule goes with it. About 68% of values fall within one standard deviation of the mean, 95% within two and 99.7% within three. That lets you judge how unusual a value is at a glance.",
    ],
    useWhen: ['You are working with averages or totals of many small effects, which tend to be bell-shaped.', 'You are modelling measurement error or the leftover errors of a model.'],
    watchOut: [
      "**Many business numbers have far more extremes than a bell curve.** Views and revenue are good examples.",
      "**Rates close to 0% or 100% aren't bell-shaped,** because they can't spill past those limits.",
    ],
    notWhen: ['The data is lopsided, has hard limits or has a long tail.'],
    inWork: 'Margins of error, z-tests and many forecast ranges assume a bell curve somewhere.',
    formulaExplain: {
      mu: 'The mean, μ: where the peak of the bell sits.',
      s: 'The variance, σ². Its square root, σ, is the typical distance from the middle.',
    },
    tryIt: {
      setup: [{ label: 'HEIGHTS', value: 'μ = 170 cm, σ = 10 cm', role: 'hyper' }],
      worked: {
        title: 'Worked example',
        steps: ['160 to 180 cm is one standard deviation either side of 170.', 'So about 68% of people are between 160 and 180 cm.', 'The other 32% are outside, split evenly between the two ends.', 'So about 16% are taller than 180 cm.'],
        result: '68% between 160 and 180 cm, 16% above 180 cm',
      },
      yourTurn: {
        prompt: 'Use the 68–95–99.7 rule.',
        fields: [
          { label: 'Share between 150 and 190 cm ≈', answer: 0.95, tolerance: 0.005 },
          { label: 'Share taller than 190 cm ≈', answer: 0.025, tolerance: 0.003 },
        ],
        hints: ['150 to 190 is two standard deviations either side of 170.', 'The 5% outside that range splits evenly between the two ends.'],
        solution: 'About 95% are within two standard deviations. The remaining 5% splits in half, so about 2.5% are taller than 190 cm.',
        success: 'Three numbers, 68, 95 and 99.7, cover most quick judgements about bell-shaped data.',
      },
    },
    prove: [
      {
        heading: 'Only the distance in standard deviations matters',
        body: [
          'The height of the bell at any point depends only on how many standard deviations that point is from the middle.',
          'So every normal curve is the same shape, just shifted and stretched. Turning values into z-scores puts them all onto one standard bell, which is why one rule works for all of them.',
        ],
      },
      {
        heading: 'Why bell curves turn up so often',
        body: ['Add up lots of small, unrelated effects and the total comes out bell-shaped, almost whatever the effects look like on their own. Heights come from many genes and influences, and measurement errors from many small slips, so both end up bell-shaped.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'JUDGE',
        q: 'Daily sign-ups are roughly bell-shaped, with a mean of 1,000 and a standard deviation of 50. Today there were 1,180. How unusual is that?',
        options: ['A normal day', 'About 3.6 standard deviations above the mean, which is very unusual', 'About one standard deviation above the mean', "Impossible to say without more data"],
        answer: 1,
        why: '(1,180 − 1,000) ÷ 50 = 3.6 standard deviations. Under a bell curve that happens on fewer than 1 day in 1,000, so it is worth investigating.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what does the 68–95–99.7 rule say?',
      model: 'For bell-shaped data, about 68% of values are within one standard deviation of the mean, 95% within two, and 99.7% within three.',
      check: 'All three numbers, each with its number of standard deviations.',
    },
    detail: {
      mechanics: 'The bell curve is fixed by two numbers: the middle, μ, and the width, σ. That\'s the formula below. About 68% of values fall within 1 standard deviation of the middle, 95% within 2, and 99.7% within 3.',
      purpose: 'It is the standard model for averages, errors and many measurements.',
      steps: ['Work out the mean and standard deviation.', 'Turn the value you care about into a z-score.', 'Use the 68–95–99.7 rule, or a table, to read off the chance.'],
      choices: ['Use the bell curve for averages and errors. For lopsided numbers like revenue, take logs first or use a different shape.'],
      tradeoffs: ['The maths is easy, but it badly underestimates extreme events in data with long tails.'],
      evaluate: ['Plot a histogram. A Q–Q plot, which compares your data with a perfect bell curve, shows where the tails differ.'],
    },
  },

  'exponential-dist': {
    hook: 'Time between buses',
    oneLiner: 'Waiting times when events arrive at a steady, random rate.',
    plain: [
      "Support tickets arrive at random, about 2 an hour. The wait between one ticket and the next is sometimes a few minutes and sometimes over an hour. When events arrive at a steady random rate λ, those waits follow an exponential distribution, with an average of 1 ÷ λ. Here that is half an hour.",
      "It has an odd property called memorylessness. If you have already waited 40 minutes for the next ticket, the remaining wait is no shorter than if you had just started. The process doesn't remember how long it has been.",
    ],
    useWhen: ['You are modelling the time between random events.', 'You want a simple first model of how long until something happens.'],
    watchOut: ["**Real risks change over time.** Cancellations often spike around renewal dates, but this model assumes the risk stays flat."],
    notWhen: ['The risk clearly rises or falls with time. More flexible survival models handle that.'],
    inWork: 'A simple first model of the time between a user\'s visits.',
    formulaExplain: {
      l: 'λ, the rate: how many events happen per unit of time on average. The average wait is 1 ÷ λ.',
      t: 'How long you have waited so far.',
      p: 'The chance you are still waiting. It drops off faster and faster as time goes on.',
    },
    tryIt: {
      setup: [{ label: 'λ', value: '1 per hour', role: 'hyper' }],
      note: 'Useful values: e⁻¹ ≈ 0.37 and e⁻² ≈ 0.135.',
      worked: {
        title: 'Worked example',
        steps: ['Events arrive at 1 per hour. The average wait is 1 ÷ 1 = 1 hour.', 'The chance of waiting longer than 1 hour is e^(−1 × 1) = e⁻¹ ≈ 0.37.', 'The chance of waiting longer than 2 hours is e^(−1 × 2) = e⁻² ≈ 0.135.'],
        result: 'average 1 hour, and a 37% chance of waiting over an hour',
      },
      yourTurn: {
        prompt: 'Support tickets arrive at λ = 2 per hour.',
        fields: [
          { label: 'mean wait (hours) =', answer: 0.5, role: 'param' },
          { label: 'P(no ticket for 1 hour) =', answer: 0.135, tolerance: 0.01, role: 'param' },
        ],
        hints: ['Divide 1 by the rate.', 'Work out e^(−2 × 1) = e⁻². It is in the note above.'],
        solution: 'Average wait: 1 ÷ 2 = 0.5 hours. No ticket for an hour: e⁻² ≈ 0.135.',
        success: 'Even at 2 tickets an hour, a quiet hour happens about 1 time in 7.',
      },
    },
    prove: [
      {
        heading: 'Where the formula comes from',
        body: [
          '"Still waiting after t hours" means "no events in t hours". If events average λ per hour, then in t hours they average λ × t.',
          'From the Poisson formula, the chance of zero events when the average is λt is e^(−λt). That is the formula for still waiting.',
        ],
      },
      {
        heading: 'Why it has no memory',
        body: [
          'Say you have already waited 1 hour at 2 tickets an hour. The chance of waiting at least 1 more hour is the chance of waiting 2 hours in total, divided by the chance of waiting 1 hour: e⁻⁴ ÷ e⁻² = e⁻².',
          "That is exactly the same as the chance of a 1-hour wait from scratch. The hour you already waited makes no difference.",
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'Errors happen at random, 3 per hour on average. What is the average time between errors?',
        options: ['3 hours', '20 minutes', '1 hour', '3 minutes'],
        answer: 1,
        why: 'The average wait is 1 ÷ λ = 1/3 of an hour, which is 20 minutes.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what does "memoryless" mean?',
      model: "How long you have already waited doesn't change the chance of the event happening in the next moment.",
      check: "Past waiting makes no difference.",
    },
    detail: {
      mechanics: "When events arrive at a steady random rate λ, the chance you are still waiting after time t drops off exponentially. That\'s the formula below. Having already waited doesn't change how much longer you are likely to wait.",
      purpose: 'It models waiting times between random events.',
      steps: ['Estimate the rate, λ, as events per unit of time.', 'The average wait is 1 ÷ λ.', 'The chance of waiting longer than t is e^(−λt).'],
      choices: ['Use the exponential when the risk is steady over time. Other shapes, such as the Weibull, handle risks that rise or fall.'],
      tradeoffs: ['Memorylessness rarely holds for people. The risk of cancelling usually drops the longer someone has been a customer.'],
      practice: ['Time between requests to a server is often close to exponential.'],
    },
  },

  'gamma-beta': {
    hook: 'A curve describing how sure you are about a click rate',
    oneLiner: 'Two shapes for describing uncertainty about rates and probabilities.',
    plain: [
      "You think a trailer's click rate is probably around 30%, but you aren't sure. The Beta distribution is a curve over the values 0 to 1 that captures this kind of belief. Its two numbers, a and b, act like imaginary successes and failures. Beta(3, 7) says \"about 3 in 10\".",
      "The Gamma distribution does the same job for rates that can be any positive number, such as streams per hour. Both are popular because updating them with new data is just a matter of adding counts.",
    ],
    useWhen: ['You need a starting belief about a rate or a probability.', 'You want to model positive, lopsided amounts with the Gamma.'],
    watchOut: ['**Big numbers mean a strong belief.** Beta(300, 700) also says 30%, but it is a hundred times harder to move than Beta(3, 7).'],
    notWhen: ['The value can fall outside their ranges. The Beta only covers 0 to 1, and the Gamma only positive numbers.'],
    inWork: 'Using a Beta prior for the completion rates of new titles.',
    formulaExplain: {
      a: 'a acts like imaginary successes. A bigger a pulls the curve towards 1.',
      ab: 'a + b is how strong the belief is. Bigger totals make a narrower, more confident curve.',
      div: 'Dividing gives the share of "successes".',
      m: 'The expected rate. After seeing data, add the real successes to a and the real failures to b.',
    },
    tryIt: {
      setup: [{ label: 'PRIOR', value: 'Beta(3, 7)', role: 'hyper' }],
      worked: {
        title: 'Worked example',
        steps: ['Beta(3, 7): the expected rate is a ÷ (a + b) = 3 ÷ 10 = 0.3.', 'Now 6 of the next 10 viewers click. Add 6 to a and 4 to b: Beta(9, 11).', 'The new expected rate is 9 ÷ 20 = 0.45.'],
        result: '0.3 before the data, 0.45 after',
      },
      yourTurn: {
        prompt: 'Your belief about a completion rate is Beta(8, 12). Then 10 of 20 viewers finish.',
        fields: [
          { label: 'prior mean =', answer: 0.4, role: 'param' },
          { label: 'posterior mean =', answer: 0.45, role: 'param' },
        ],
        hints: ['Work out 8 ÷ (8 + 12).', 'Add 10 to a and 10 to b to get Beta(18, 22). Then 18 ÷ 40.'],
        solution: 'Before: 8 ÷ 20 = 0.4. After: 18 ÷ 40 = 0.45.',
        success: 'The data said 50%, and it pulled the estimate halfway there, because the prior and the data carried equal weight: 20 imaginary viewers and 20 real ones.',
      },
    },
    prove: [
      {
        heading: 'How certainty shows up in the curve',
        body: [
          'Beta(3, 7) and Beta(30, 70) both centre on 0.3. But the second is like having seen 100 viewers rather than 10.',
          'Its curve is much narrower, roughly a third of the width, because more data means more certainty. In general, the spread shrinks as a + b grows.',
        ],
      },
      {
        heading: 'Where the Gamma comes from',
        body: ['Add up several exponential waiting times, such as the time until the third support ticket, and the total follows a Gamma shape. That is why the Gamma suits rates and waiting times, which are always positive.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'Which shape suits your uncertainty about a click-through rate?',
        options: ['A normal bell curve', 'A Beta', 'A Poisson', 'A Gamma'],
        answer: 1,
        why: 'The Beta only covers values from 0 to 1, which is exactly the range a click rate can take. A bell curve could stray below 0 or above 1.',
      },
    ],
    explain: {
      prompt: 'In one sentence: why is a Beta a natural starting belief for a conversion rate?',
      model: 'It only covers values from 0 to 1, and you update it just by adding conversions and non-conversions.',
      check: 'The 0-to-1 range and the easy updates.',
    },
    detail: {
      mechanics: 'A Beta curve describes uncertainty about a probability between 0 and 1. A Gamma curve describes uncertainty about any positive rate. For a Beta(a, b), the expected rate is a divided by a + b. That\'s the formula below.',
      purpose: 'They are the standard shapes for starting beliefs about rates and probabilities.',
      steps: ['Use a Beta for a probability, or a Gamma for a rate per unit of time.', 'Choose numbers that give a sensible middle and the right level of certainty.', 'Update by adding the real counts.'],
      tradeoffs: ["They are easy to update, but they can't describe a belief with two separate peaks."],
      practice: ['Beta(1, 1) treats every rate as equally likely. Beta(2, 50) says "a low rate, and fairly sure of it".'],
    },
  },

  'heavy-tails': {
    hook: 'Box office: a few hits earn most of the money',
    oneLiner: 'When a few huge values make up most of the total.',
    plain: [
      "Box office takings are wildly uneven. Most films earn a modest amount, but a handful of blockbusters earn more than all the rest put together. Data like this is called heavy-tailed: extreme values turn up far more often than a bell curve would suggest.",
      "In heavy-tailed data, the average is unstable, because one new blockbuster can shift it a lot. It also sits far above what a typical film earns. The median, or working with logs, describes what is typical much better.",
    ],
    useWhen: ['You are looking at title performance, revenue per user or viral reach.', 'You are deciding whether to report averages or medians.'],
    watchOut: [
      '**Averages jump around.** Report medians and percentiles alongside them.',
      '**Models that square their errors chase the giants.** Taking logs of the target, or using an error score that is less sensitive to extremes, helps.',
    ],
    notWhen: ['The data is genuinely balanced and has firm limits.'],
    inWork: 'Views and revenue per title are heavy-tailed, so forecasts are best done on a log scale and reported as ranges.',
    formulaExplain: {
      t: 'The total from the biggest few, such as the top 1% of titles.',
      a: 'The grand total across everything.',
      div: 'Dividing shows what share the giants take.',
      s: 'The concentration. In heavy-tailed data, a tiny top slice holds most of the total.',
    },
    tryIt: {
      setup: [
        { label: 'TOP TITLE', value: '50 hrs', role: 'hyper' },
        { label: 'ALL 10 TITLES', value: '100 hrs', role: 'gradient' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['10 titles have 100 viewing hours in total, and the top one has 50.', 'Its share is 50 ÷ 100 = 0.5. One title is half of everything.', 'Comparing the mean with the median shows the same thing. If the mean title has 10 hours but the median has 2, the mean is 10 ÷ 2 = 5 times the median.'],
        result: 'top share 0.5, and the mean is 5 times the median',
      },
      yourTurn: {
        prompt: '1,000 titles have 10m viewing hours in total, and the top 10 titles have 6m of them. The mean title has 10,000 hours, but the median has 800.',
        fields: [
          { label: 'top-1% share =', answer: 0.6, role: 'param' },
          { label: 'mean ÷ median =', answer: 12.5, role: 'param' },
        ],
        hints: ['The top 10 out of 1,000 is the top 1%. Divide 6m by 10m.', 'Divide 10,000 by 800.'],
        solution: 'Top 1% share: 6m ÷ 10m = 0.6. Mean ÷ median = 10,000 ÷ 800 = 12.5.',
        success: 'The mean describes almost no real title here. Medians and percentiles are much more honest.',
      },
    },
    prove: [
      {
        heading: 'How quickly the extremes fade',
        body: [
          'In a bell curve, extremes fade incredibly fast. Something 5 standard deviations above the mean happens about once in 3.5 million times.',
          'In heavy-tailed data, extremes fade slowly. With box office, a film that earns twice as much is only a few times rarer, not millions of times rarer. So giant hits keep turning up.',
        ],
      },
      {
        heading: 'Why averages stop settling down',
        body: ["Normally, the average settles down as you collect more data. In very heavy-tailed data, one new giant can outweigh everything before it, so the average keeps lurching even after thousands of data points. The well-known 80/20 rule is one sign of this kind of data."],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'CHOOSE',
        q: 'A new release could flop or become a huge hit. Which forecast is most honest?',
        options: ['A single expected value', 'A median plus a wide range, such as the 10th to 90th percentile', 'The best-case figure', "Last year's average title"],
        answer: 1,
        why: 'With heavy tails, a single average is misleading. A range of percentiles shows the realistic spread of outcomes.',
      },
    ],
    explain: {
      prompt: 'In one sentence: why is the average a poor guide to box office takings?',
      model: 'A few enormous hits make up most of the total, so the average jumps around and sits far above what a typical film earns.',
      check: 'Mention a few extremes dominating.',
    },
    detail: {
      mechanics: 'In heavy-tailed data, a few huge values make up most of the total. Comparing the total of the biggest few with the grand total shows how concentrated it is. That\'s the formula below.',
      purpose: 'It helps you recognise when a few extreme values are driving the averages.',
      steps: ['Sort the values from largest to smallest.', 'Work out what share of the total the top 1% and top 10% hold.', 'Plot the values on a log scale.'],
      choices: ['Some heavy-tailed data looks like a bell curve after taking logs. Other data stays heavy-tailed even then, and needs extra care.'],
      tradeoffs: ['Averages are unstable and small samples miss the biggest values. Medians and percentiles are steadier.'],
      practice: ['Report title performance as a median with a range, not just an average.'],
    },
  },

  't-chi-squared': {
    hook: 'Allowing for extra uncertainty in small samples',
    oneLiner: 'Two shapes used for testing with small samples and with counts.',
    plain: [
      "When you only have a few data points, even your estimate of the spread is shaky. The t-distribution allows for that. It looks like a bell curve with fatter tails, which makes margins of error wider for small samples. As the sample grows, it becomes the normal bell curve.",
      "The chi-squared distribution is used to check whether counts match what you expected. For example, you could check whether genre preferences really differ between regions, or whether the differences are just chance.",
    ],
    useWhen: ['You want a margin of error or a test with a small sample.', 'You want to test whether counts in categories match an expectation.'],
    watchOut: ['**A small sample of lopsided data can still mislead,** even with the t-distribution.'],
    notWhen: ['Your sample is large. The ordinary bell curve works fine then.'],
    inWork: 'A chi-squared test checks whether genre preferences differ by region.',
    formulaExplain: {
      o: 'For each category, the gap between what you saw and what you expected, squared.',
      e: 'The count you would expect if there were no real difference. Dividing by it puts every category on a fair footing.',
      sum: 'Add up one of these terms for every category.',
      c: 'The chi-squared score. The bigger it is, the less the counts look like the expectation.',
    },
    tryIt: {
      setup: [
        { label: 'OBSERVED', value: '30, 20', role: 'hyper' },
        { label: 'EXPECTED', value: '25, 25', role: 'gradient' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['Two categories, seen 30 and 20 times, expected 25 each.', 'Each gap is 5. Squared, that is 25. Divided by the expected 25, each gives 1.', 'Add them: 1 + 1 = 2.', 'With three categories, do the same for each. A category that matches exactly, with a gap of 0, adds 0.'],
        result: 'chi-squared = 2',
      },
      yourTurn: {
        prompt: 'Two cases. First: seen 60 and 40, expected 50 and 50. Second: three genres seen 50, 30 and 20, expected 40, 40 and 20.',
        fields: [
          { label: 'first χ² =', answer: 4, role: 'param' },
          { label: 'second χ² =', answer: 5, role: 'param' },
        ],
        hints: ['Each gap is 10, so each term is 100 ÷ 50 = 2.', 'Gaps of 10, 10 and 0. Terms: 100 ÷ 40, 100 ÷ 40 and 0.'],
        solution: 'First: 2 + 2 = 4. Second: 2.5 + 2.5 + 0 = 5.',
        success: 'With two categories, a chi-squared score above 3.84 counts as significant at the usual 5% level.',
      },
    },
    prove: [
      {
        heading: 'Why the t-distribution has fatter tails',
        body: [
          'A z-score divides by the true standard deviation. In real life you only have an estimate from your sample, and with few data points that estimate can easily come out too small.',
          'When it does, scores come out too big, so extreme scores happen more often. The t-distribution builds that in with fatter tails. With 30 or more data points the estimate is good, and t and normal are almost identical.',
        ],
      },
      {
        heading: 'Where chi-squared comes from',
        body: ['If you take several bell-curve z-scores, square each one and add them up, the total follows a chi-squared shape. Each term of the formula is roughly a squared z-score for one category, which is why the test works.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'Why use the t-distribution rather than the normal for a margin of error based on 10 data points?',
        options: ['It is easier to calculate', "It widens the range to allow for the shaky estimate of the spread", 'It gives a narrower, more precise range', 'Only because of convention'],
        answer: 1,
        why: 'With only 10 data points, the estimated spread is itself uncertain. The t-distribution widens the range to allow for that.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what happens to the t-distribution as the sample grows?',
      model: 'Its tails get thinner until it is practically the same as the normal bell curve.',
      check: 'It becomes the normal.',
    },
    detail: {
      mechanics: 'The t-distribution is a bell curve with fatter tails, used for small samples. The chi-squared test compares the counts you saw with the counts you expected: square each gap, divide by the expected count, and add across categories. That\'s the formula below.',
      purpose: 'It allows for small-sample uncertainty, and tests whether counts match what you expected.',
      steps: ['For averages from a small sample, use the t-distribution instead of the normal.', 'For counts, work out what you would expect if there were no difference.', 'Add up (seen − expected)² ÷ expected across all the categories.', 'Compare the total with the chi-squared distribution.'],
      choices: ["Use a t-test for averages and a chi-squared test for counts. With very small counts, Fisher's exact test is safer."],
      tradeoffs: ['The chi-squared test needs at least about 5 expected in each category to be reliable.'],
      practice: ['In Python, `scipy.stats.ttest_ind` and `scipy.stats.chi2_contingency` run these tests.'],
    },
  },

  'multivariate-normal': {
    hook: 'A height-and-weight cloud shaped like an ellipse',
    oneLiner: 'A bell curve across several measurements at once.',
    plain: [
      "Plot height against weight for lots of people and the dots form a cloud shaped like a tilted oval, called an ellipse. Tall people tend to be heavier, which tilts it. This is a bell curve in two dimensions.",
      "Two things describe it. The averages say where the middle of the cloud is. The covariance matrix, a small table of spreads and co-movements, says how wide and tall the ellipse is and how much it tilts. The directions of its long and short axes are exactly what PCA finds.",
    ],
    useWhen: ['You are modelling several related measurements together.', 'You want to flag unusual combinations of values.'],
    watchOut: ['**Long tails and lopsided data break the oval shape.**'],
    notWhen: ['The data clearly falls into separate clusters or follows a curve.'],
    inWork: "Flagging unusual combinations of metrics that each look normal on their own.",
    prove: [
      {
        heading: 'Distance that respects the tilt',
        body: [
          'In an ordinary bell curve, unusualness depends on how many standard deviations a value is from the middle. In two dimensions, it depends on how far a point is from the middle of the ellipse, measured in a way that allows for its stretch and tilt.',
          'A point can be unusual even when each measurement looks normal on its own. For example, a very tall but very light person sits outside the tilted oval.',
        ],
      },
      {
        heading: 'Where the axes point',
        body: ['The long axis of the ellipse points in the direction where the data varies most, and the short axis where it varies least. If the two measurements are unrelated, the axes line up with the chart\'s axes. If they rise together, the ellipse tilts up to the right.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'What sets the tilt of the ellipse for two bell-shaped measurements?',
        options: ['Their averages', 'How strongly the two measurements move together', 'The number of data points', 'Nothing, the ellipse is always upright'],
        answer: 1,
        why: 'When the two rise together, the ellipse tilts up to the right. When one falls as the other rises, it tilts down to the right.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what does the covariance matrix describe?',
      model: 'It describes how much each measurement spreads and how strongly they move together, which sets the size and tilt of the ellipse.',
      check: 'Spread and moving together.',
    },
    detail: {
      mechanics: 'It is a bell curve across several measurements at once, described by the averages and a covariance matrix. Lines of equal probability form ellipses. Their tilt shows how the measurements move together, and their stretch shows how much each one varies.',
      purpose: 'It models several related measurements together.',
      steps: ['Work out the average of each measurement.', 'Work out the covariance matrix.', 'Use it to measure how unusual a combination of values is.'],
      tradeoffs: ['With many measurements, you need a lot of data before the covariance matrix is reliable.'],
      assumptions: ['Each measurement, and every combination of them, should be roughly bell-shaped.'],
      practice: ['It is useful for spotting odd combinations, such as high usage paired with very low spend.'],
    },
  },

  mixtures: {
    hook: 'Two overlapping groups hiding in one histogram',
    oneLiner: 'Two or more groups blended together into one set of data.',
    plain: [
      "Plot session lengths and you might see two humps: one around 20 minutes and one around 2 hours. That usually means two kinds of viewer are mixed together, casual viewers and bingers. A mixture model describes the data as a blend of two or more simpler groups, each with its own shape.",
      "Fitting one gives each viewer a chance of belonging to each group, such as 90% casual and 10% binger. It also explains why averages can mislead here: the overall average can land between the humps, where almost nobody actually is.",
    ],
    useWhen: ['Your data has two or more humps.', 'You want to split people into groups softly, allowing some to sit in between.'],
    watchOut: ['**Choosing how many groups takes judgement.** More groups always fit the data better, even when they mean nothing.'],
    notWhen: ['The data has one clean hump.'],
    inWork: 'Separating casual viewers from heavy viewers using session lengths.',
    formulaExplain: {
      pi: 'π, the share of people in the first group.',
      f1: "The first group's own shape, such as casual viewers' session lengths.",
      pi2: 'The share in the second group: everyone else, so 1 − π.',
      f2: "The second group's own shape, such as bingers' session lengths.",
      f: 'The blend of the two. The overall average is blended in the same proportions.',
    },
    tryIt: {
      setup: [
        { label: 'π', value: '0.5', role: 'hyper' },
        { label: 'MEANS', value: '10 and 30', role: 'gradient' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['Half the people are in a group averaging 10, and half in a group averaging 30.', 'Blend the averages by their shares: 0.5 × 10 + 0.5 × 30 = 5 + 15 = 20.', 'With uneven shares, say 80% and 20%, the blend leans towards the bigger group: 0.8 × 10 + 0.2 × 30 = 14.'],
        result: 'overall average 20 with equal shares, 14 with 80/20',
      },
      yourTurn: {
        prompt: '70% of viewers are casual, averaging 20-minute sessions. 30% are bingers, averaging 120 minutes.',
        fields: [{ label: 'overall mean (min) =', answer: 50, role: 'param' }],
        hints: ['Blend by share: 0.7 × 20 + 0.3 × 120.'],
        solution: '14 + 36 = 50 minutes.',
        success: 'Almost nobody watches for 50 minutes. The average describes neither group.',
      },
    },
    prove: [
      {
        heading: 'Why a mixture looks extra spread out',
        body: [
          "The spread of the whole crowd comes from two sources. There is the spread within each group, plus the gap between the groups' averages.",
          "So even if casual viewers and bingers are each quite consistent, putting them together gives a very wide spread, because their averages are 100 minutes apart.",
        ],
      },
      {
        heading: 'How the groups are found',
        body: [
          'The usual method goes back and forth. First, for each viewer, work out how likely they are to belong to each group, using the current guesses about the groups.',
          'Then update each group\'s average, spread and share using those likelihoods. Repeat until nothing changes. Each round can only make the fit better or keep it the same.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'A histogram of session lengths has two clear humps. What is a good first model?',
        options: ['A single bell curve', 'A blend of two groups', 'An even spread across all lengths', 'A straight line'],
        answer: 1,
        why: 'Two humps suggest two underlying groups, so model the data as a blend of two.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what does a mixture model assume?',
      model: 'It assumes the data comes from several groups, each with its own simpler shape, blended together in certain proportions.',
      check: 'Several groups, blended.',
    },
    detail: {
      mechanics: "A mixture blends groups. With chance π a value comes from the first group's shape, and otherwise, with chance 1 − π, from the second group's. The overall shape is the weighted blend. That\'s the formula below.",
      purpose: 'It explains data that comes from several different kinds of people or things.',
      steps: ['Plot a histogram and look for several humps or odd bulges.', 'Decide how many groups to try.', 'Fit the mixture and look at what each group represents.'],
      choices: ['Bell-shaped groups suit smooth measurements. For counts with lots of zeros, a "zero-inflated" mixture separates the people who never act from those who sometimes do.'],
      evaluate: ['Compare fits with different numbers of groups using a score that penalises extra groups, such as BIC. Then check each group makes sense.'],
      practice: ['In scikit-learn, `GaussianMixture` fits bell-shaped groups.'],
    },
  },
};
