import type { Rewrite } from './types.ts';

/** Layer 10B, part 1: reading time series, rewritten in the app's voice (docs/voice.md). */
export const r10b1: Record<string, Rewrite> = {
  'ts-components': {
    hook: 'Viewing peaks every weekend and at Christmas',
    oneLiner: 'Most metrics are a trend, plus a repeating pattern, plus noise.',
    plain: [
      "Most numbers tracked over time are made of a few parts added together. There is a slow trend, such as steady growth. There is a repeating pattern, called seasonality, such as busy weekends or a Christmas peak. And there is random noise.",
      'Separating them is the first step in reading any metric. "Views are up" means little until you know whether it is the trend, the season or a one-off.',
    ],
    useWhen: ['You are reading dashboards, explaining changes or forecasting.'],
    watchOut: [
      '**Compare like with like.** A Saturday against a Tuesday measures the weekly pattern, not a real change.',
      '**Some patterns grow with the trend.** If December is always 30% up, rather than 3,000 up, work with percentages or logs.',
    ],
    notWhen: [],
    inWork: 'Week-on-week and year-on-year comparisons are rough ways of removing seasonality.',
    tryIt: {
      setup: [
        { label: 'BASE', value: '200 views/day in week 0' },
        { label: 'TREND', value: '+10 per week', role: 'gradient' },
        { label: 'SATURDAY', value: '+30', role: 'hyper' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['Views start at 200 a day in week 0, grow by 10 a week, and Saturdays get an extra 30.', 'A weekday in week 1: 200 + 1 × 10 = 210.', 'A Saturday in week 3: 200 + 3 × 10 + 30 = 260.'],
        result: '210 on a week-1 weekday, 260 on a week-3 Saturday',
      },
      yourTurn: {
        prompt: 'Add up the parts.',
        fields: [
          { label: 'a Saturday in week 2 =', answer: 250, role: 'param' },
          { label: 'a weekday in week 5 =', answer: 250, role: 'param' },
        ],
        hints: ['200 + 2 × 10 + 30.', '200 + 5 × 10.'],
        solution: 'Both are 250. The Saturday boost is worth the same as three extra weeks of growth.',
        success: 'Same number, completely different reasons. That is why separating the parts matters.',
      },
    },
    prove: [
      {
        heading: 'Adding or multiplying',
        body: [
          'If the Saturday boost stays at about 30 views however big the numbers get, the parts add together.',
          'If Saturdays are always about 15% higher, so the boost grows as views grow, the parts multiply. Taking logs turns multiplying into adding, so the same tools work.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'READ IT',
        q: 'Streams rose 18% on Saturday compared with Friday. What is the first question to ask?',
        options: ['Did the launch work?', 'Is that bigger than the usual Saturday rise?', 'Is the data broken?', 'Should we raise the forecast?'],
        answer: 1,
        why: 'Compare with the normal weekly pattern before crediting anything.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what are the three main parts of most time series?',
      model: 'A long-run trend, a repeating seasonal pattern and leftover noise.',
      check: 'Trend, seasonality, noise.',
    },
    detail: {
      mechanics: 'Most series combine a slow trend, repeating seasonal patterns (weekly or yearly), longer irregular cycles and random noise. Separating them shows which movements are real changes and which are routine.',
      purpose: 'It explains why a metric moved, before anyone reacts to it.',
      steps: ['Plot the series over a long window.', 'Look for patterns that repeat at known intervals.', 'Judge the trend after removing the seasonal pattern.'],
      choices: ['Adding, when the seasonal swings stay the same size. Multiplying, when they grow with the level.'],
      tradeoffs: ["With less than a couple of years of data, you can't separate a yearly pattern from the trend."],
      practice: ['Compare with the same weekday, or the same week last year. Release schedules create their own seasonality in streaming data.'],
    },
  },

  decomposition: {
    hook: 'Separating a song into its instruments',
    oneLiner: 'Split a series into its trend, its repeating pattern and what is left over.',
    plain: [
      "Like separating a song into drums, bass and vocals, decomposition splits a series into its parts. There is a slow trend, a repeating seasonal pattern and a remainder. A method called STL does this well, even when the data has odd spikes.",
      'The remainder is where the surprises show up. A big remainder means something happened that the usual trend and pattern don\'t explain.',
    ],
    useWhen: ['You want to understand a metric before forecasting it, or spot anomalies.'],
    watchOut: ['**Data with two patterns, such as weekly and yearly, needs extra care.**'],
    notWhen: ['The series is very short.'],
    inWork: 'Separating weekly viewing cycles from long-term growth.',
    formulaExplain: {
      t: 'The trend: the slow-moving level.',
      s: 'The seasonal part: the repeating pattern, such as weekends being higher.',
      r: 'The remainder: whatever is left, which is noise and one-off events.',
      y: 'The number you actually see. If the pattern grows with the level, split up the log instead.',
    },
    tryIt: {
      setup: [
        { label: 'OBSERVED', value: '500', role: 'param' },
        { label: 'TREND', value: '450', role: 'hyper' },
        { label: 'SEASONAL', value: '+40', role: 'gradient' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['A Sunday had 500 views. The trend was 450, and Sundays are usually 40 above the trend.', 'Remainder: 500 − 450 − 40 = 10. Slightly better than a normal Sunday.', 'A Monday had 420 views, with trend 450 and a Monday effect of −20. Remainder: 420 − 450 − (−20) = −10.'],
        result: 'remainders +10 and −10',
      },
      yourTurn: {
        prompt: 'Saturday views were 1,250. The trend was 1,100, and the Saturday effect is +180.',
        fields: [{ label: 'remainder =', answer: -30, role: 'param' }],
        hints: ['1,250 − 1,100 − 180.'],
        solution: '1,250 − 1,100 − 180 = −30.',
        success: 'A busy-looking Saturday was actually slightly below what you would expect for a Saturday.',
      },
    },
    prove: [
      {
        heading: 'The basic recipe',
        body: [
          'First, find the trend by averaging over each full week. A 7-day average cancels out the weekly pattern.',
          'Then take the trend away, and average what is left for each day of the week. That gives the seasonal pattern. Whatever remains after taking both away is the remainder.',
        ],
      },
      {
        heading: 'What STL adds',
        body: ['STL repeats steps like these several times, and gives less weight to odd values on each pass. So one strange week doesn\'t distort the seasonal pattern.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'After splitting a series up, where do one-off events show up?',
        options: ['In the trend', 'In the seasonal part', 'In the remainder', 'Nowhere'],
        answer: 2,
        why: "One-offs don't repeat or last, so they land in the remainder.",
      },
    ],
    explain: {
      prompt: 'In one sentence: what are the three parts of a decomposition?',
      model: 'The trend, the seasonal pattern, and the remainder of irregular noise.',
      check: 'Trend, seasonal, remainder.',
    },
    detail: {
      mechanics: 'STL splits each value into a trend, a seasonal part and a remainder, which add back up to it. That\'s the formula below. The remainder is where surprises show.',
      purpose: 'It splits a series into parts you can understand.',
      steps: ['Choose how long the repeating pattern is, such as 7 for daily data with a weekly pattern.', 'Run STL.', 'Plot the three parts.', 'Investigate any large remainders.'],
      choices: ['STL copes with odd values. MSTL handles several patterns at once, such as weekly and yearly.'],
      tradeoffs: ['The smoothing settings change how much ends up in the trend versus the remainder.'],
      practice: ['In Python, `statsmodels` has STL. The remainder is a good input for anomaly detection.'],
    },
  },

  autocorrelation: {
    hook: "Today's audience predicts tomorrow's",
    oneLiner: "Today's value predicts tomorrow's.",
    plain: [
      "If a show had a big audience yesterday, it will probably have a big audience today. Autocorrelation measures how strongly a series is linked to its own past. Lag 1 compares each day with the day before. Lag 7 compares each day with the same day last week.",
      'A plot of the autocorrelation at every lag reveals patterns. A spike at lag 7 in daily data means there is a weekly cycle.',
    ],
    useWhen: ['You are looking for repeating patterns, or choosing which past values to feed a model.'],
    watchOut: ['**A trend makes every lag look linked.** Work with the changes first.'],
    notWhen: ["The data has no natural order in time, so lags mean nothing."],
    inWork: 'Using "same day last week" as a feature for daily viewing forecasts.',
    prove: [
      {
        heading: 'How it is calculated',
        body: [
          'Line the series up against a copy of itself shifted by k steps. Then work out the correlation between the two, exactly as you would for any two columns of numbers.',
          'If high values tend to be followed k steps later by high values, the autocorrelation at lag k is positive.',
        ],
      },
      {
        heading: 'Is a spike real?',
        body: ['For pure noise, the autocorrelations wobble around 0 by about 1 ÷ √n, where n is the number of points. With 400 days, that is about 0.05. So spikes beyond about ±0.1 are unlikely to be chance.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'Daily data shows strong autocorrelation at lags 7, 14 and 21. What does that suggest?',
        options: ['No pattern', 'A weekly pattern', 'A data error', 'A yearly pattern'],
        answer: 1,
        why: 'Peaks at multiples of 7 days point to a weekly cycle.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what is autocorrelation?',
      model: 'How strongly a series is linked to its own past values.',
      check: 'Linked to its own past.',
    },
    detail: {
      mechanics: "Autocorrelation is the correlation between a series and a copy of itself shifted by some number of steps, called the lag. High lag-1 autocorrelation means today predicts tomorrow. Spikes at lag 7 mean a weekly pattern.",
      purpose: 'It shows how much the past predicts the future, and which past values matter.',
      steps: ['Plot the autocorrelation at every lag.', 'Look for a slow fade, which means a trend, or regular spikes, which mean a repeating pattern.', 'Use the important lags as model features.'],
      tradeoffs: ['A trend makes every lag look strong. Work with the changes first to see the real pattern.'],
      evaluate: ["After modelling, what the model got wrong should have almost no autocorrelation left."],
      practice: ["Linked data breaks error-bar formulas that assume each point is independent."],
    },
  },

  stationarity: {
    hook: 'Studying day-to-day changes instead of levels',
    oneLiner: 'When the level keeps drifting, study the changes instead.',
    plain: [
      "A series is stationary when its average and spread stay steady over time. Many forecasting models assume this. If the level keeps drifting upwards, you can study the change from one day to the next instead. This is called differencing.",
      "Drifting series cause a classic trap. Two unrelated numbers that both grow over time will look strongly linked, simply because both went up.",
    ],
    useWhen: ['You are preparing data for ARIMA models, or want to avoid fake correlations.'],
    watchOut: ['**Differencing more than needed just adds noise.**'],
    notWhen: ['Your model handles trends directly, as many machine learning and smoothing models do.'],
    inWork: 'Comparing week-on-week changes, instead of raw levels.',
    formulaExplain: {
      y: "This period's value.",
      prev: "The previous period's value.",
      minus: 'Subtracting removes the level and keeps only the movement.',
      d: 'The difference. A drifting series often becomes steady once you look at its differences.',
    },
    tryIt: {
      setup: [{ label: 'SERIES', value: '100, 104, 110' }],
      worked: {
        title: 'Worked example',
        steps: ['Daily values: 100, 104, 110, 107.', 'Changes: 104 − 100 = 4, then 110 − 104 = 6.', 'Then 107 − 110 = −3. A fall gives a negative change.'],
        result: 'changes: 4, 6, −3',
      },
      yourTurn: {
        prompt: 'Daily views were 120, 135 and 130.',
        fields: [
          { label: 'change on day 2 =', answer: 15 },
          { label: 'change on day 3 =', answer: -5 },
        ],
        hints: ['135 − 120.', '130 − 135.'],
        solution: 'Day 2: +15. Day 3: −5.',
        success: 'The levels kept drifting, while the changes bounce around a steady middle.',
      },
    },
    prove: [
      {
        heading: 'Why drift breaks things',
        body: [
          "Picture a value that each day moves up or down by a random amount. After 100 days, it could be almost anywhere. Its spread keeps growing, so there is no steady average to learn.",
          'But each day\'s change is just that random amount, which is steady. That is why differencing helps.',
        ],
      },
      {
        heading: 'Fake correlations',
        body: ['Take two unrelated series that both drift. Often both happen to drift the same way for a while, so a regression finds a "significant" link. Compare their changes instead, and the fake link usually disappears.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'Two unrelated metrics both grow steadily, and their correlation is 0.95. What is most likely?',
        options: ['A strong causal link', 'A fake correlation caused by both trending', 'A data error', 'A shared weekly pattern'],
        answer: 1,
        why: 'Trends alone create high correlation. Compare the changes instead.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what does differencing do?',
      model: 'It replaces each value with the change from the period before, which removes trends.',
      check: 'Changes instead of levels.',
    },
    detail: {
      mechanics: "A stationary series has a steady average and spread over time. If the level drifts, model the changes instead: this period's value minus the last one. That\'s the formula below.",
      purpose: 'Many forecasting models assume a steady series, so drifting ones need transforming first.',
      steps: ['Plot the series and its rolling average.', 'Run a test for stationarity.', 'Take differences, or take logs and then differences, if needed.', 'Test again.'],
      choices: ['Differences from the last period remove a trend. Differences from the same day last week remove a weekly pattern. Logs steady a spread that grows.'],
      tradeoffs: ['Differencing more than needed adds noise.'],
      practice: ["The \"I\" in ARIMA is how many times the data is differenced."],
    },
  },

  'ts-baselines': {
    hook: '"Same as last Saturday"',
    oneLiner: '"Same as last Saturday" is a surprisingly tough forecast to beat.',
    plain: [
      'The simplest forecast repeats the last value. A slightly smarter one repeats the value from the same point last cycle, such as last Saturday\'s number for next Saturday. Another averages the last few values.',
      'Any forecasting model should beat these. A score called MASE compares a model\'s error with the simple forecast\'s error. Below 1 means the model is better.',
    ],
    useWhen: ['Always, as the first line of any forecast evaluation.'],
    watchOut: ['**A weak baseline, such as the overall average, flatters any model.**'],
    notWhen: [],
    inWork: 'Forecast reviews should show the model\'s MASE against "same as last week".',
    formulaExplain: {
      mod: "Your model's average miss.",
      naive: "The simple forecast's average miss, often from \"same as last cycle\".",
      div: 'Dividing compares the two. Below 1 is better than the simple forecast, and above 1 is worse.',
      m: 'MASE. Because it is a ratio, you can compare it across series of very different sizes.',
    },
    tryIt: {
      setup: [{ label: 'LAST SATURDAY', value: '250 views' }],
      worked: {
        title: 'Worked example',
        steps: ['Last Saturday had 250 views, so the simple forecast for next Saturday is 250.', 'Over many weeks, that forecast misses by 10 on average. A model misses by 8.', 'MASE = 8 ÷ 10 = 0.8. The model leaves 80% of the simple forecast\'s error.', 'If the model missed by 15 instead, MASE = 15 ÷ 10 = 1.5. Worse than the simple forecast.'],
        result: 'MASE 0.8, or 1.5',
      },
      yourTurn: {
        prompt: 'Score two models against a simple forecast that misses by 16 on average.',
        fields: [
          { label: 'model MAE 12, naive MAE 16 → MASE =', answer: 0.75, role: 'param' },
          { label: 'model MAE 20, naive MAE 16 → MASE =', answer: 1.25, role: 'param' },
        ],
        hints: ['12 ÷ 16.', '20 ÷ 16.'],
        solution: '0.75, which is 25% better than the simple forecast, and 1.25, which is worse.',
        success: 'A MASE above 1 is a polite way of saying "use last week\'s number instead".',
      },
    },
    prove: [
      {
        heading: 'Why they are hard to beat',
        body: [
          "If a series wanders randomly, nothing beats \"same as last time\", because there's nothing else to learn.",
          'If a series has a strong weekly pattern, "same as last week" captures most of that pattern for free. A model only earns its keep by learning something beyond that.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'JUDGE',
        q: 'A complex model has a MASE of 1.1 against "same as last week". What should you conclude?',
        options: ['Ship it', 'It is worse than repeating last week, so investigate before using it', "MASE doesn't matter", 'It is 10% better'],
        answer: 1,
        why: 'Above 1 means the simple forecast wins.',
      },
    ],
    explain: {
      prompt: 'In one sentence: why is "same as last cycle" a strong baseline?',
      model: 'It captures the repeating pattern automatically, so beating it means a model has learned something more.',
      check: 'It captures the pattern for free.',
    },
    detail: {
      mechanics: "The simplest forecasts repeat the last value, repeat the same point last cycle, or average recent values. MASE divides a model's average miss by the simple forecast's average miss. That\'s the formula below.",
      purpose: 'It sets the bar every forecasting model must clear.',
      steps: ['Build the simple forecasts.', 'Score them on the same test periods as your model.', 'Require real models to beat them clearly.'],
      tradeoffs: ['For short-term or noisy forecasts, simple baselines are especially hard to beat.'],
      evaluate: ['A MASE below 1 means beating the simple forecast.'],
      practice: ['"Same as last Saturday" often wins for daily streaming forecasts. Show the baseline next to every forecast.'],
    },
  },

  'exp-smoothing': {
    hook: 'A memory that fades over time',
    oneLiner: 'A memory that fades over time.',
    plain: [
      "Exponential smoothing forecasts with a weighted average of past values. Recent values count most, and older ones gradually fade, like a memory. One setting, called α (alpha), controls how fast they fade.",
      "Holt's version adds a trend. Holt–Winters adds a seasonal pattern too. These methods are simple and fast, and often hard to beat.",
    ],
    useWhen: ['You want quick, solid forecasts for many series.'],
    watchOut: ['**It takes time to adapt to sudden breaks.**'],
    notWhen: ['Outside events drive the numbers, such as marketing or releases. Use a model that can include them.'],
    inWork: 'Baseline forecasts for weekly views across a whole catalogue.',
    formulaExplain: {
      a: 'α, the smoothing weight, between 0 and 1. A high α reacts fast to new data, and a low α is steadier.',
      y: 'The latest actual value: what really happened this period.',
      one: 'The rest of the weight, 1 − α, goes on the previous forecast.',
      f: 'The previous forecast, which already sums up all the older data.',
      next: 'The new forecast: a blend of the latest actual value and the old forecast.',
    },
    tryIt: {
      setup: [
        { label: 'α', value: '0.5', role: 'hyper' },
        { label: 'ACTUAL', value: '100', role: 'gradient' },
        { label: 'OLD FORECAST', value: '80', role: 'param' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['The old forecast was 80, and the actual value came in at 100.', 'With α = 0.5: 0.5 × 100 + 0.5 × 80 = 50 + 40 = 90.', 'With α = 0.1: 0.1 × 100 + 0.9 × 80 = 10 + 72 = 82. It barely moves.'],
        result: '90 with α = 0.5, 82 with α = 0.1',
      },
      yourTurn: {
        prompt: 'The last forecast was 100, and the actual value was 150. Work out the next forecast with α = 0.2, then with α = 0.8.',
        fields: [
          { label: 'with α = 0.2 =', answer: 110, role: 'param' },
          { label: 'with α = 0.8 =', answer: 140, role: 'param' },
        ],
        hints: ['0.2 × 150 + 0.8 × 100.', '0.8 × 150 + 0.2 × 100.'],
        solution: 'α = 0.2: 30 + 80 = 110. α = 0.8: 120 + 20 = 140.',
        success: 'Same surprise, very different reactions. α sets how much you trust the latest number.',
      },
    },
    prove: [
      {
        heading: 'Why the memory fades',
        body: [
          'With α = 0.5, the newest value gets weight 0.5. The previous forecast gets the other 0.5, and inside it, the value before that got 0.5. So that older value now has 0.5 × 0.5 = 0.25.',
          'The one before has 0.125, then 0.0625, and so on. Each older value counts half as much as the one after it, and all the weights add up to 1.',
        ],
      },
      {
        heading: 'Adding a trend',
        body: ["Holt's method keeps two running figures: the current level and the current trend. Each gets updated with its own blend of old and new. To forecast 3 steps ahead, take the level plus 3 times the trend."],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'A smoothing weight close to 1 means the forecast…',
        options: ['Ignores recent data', 'Reacts quickly to recent changes', 'Is always flat', 'Includes a seasonal pattern'],
        answer: 1,
        why: 'More of the weight goes on the latest value.',
      },
    ],
    explain: {
      prompt: 'In one sentence: how does exponential smoothing weight the past?',
      model: 'Recent values get the most weight, and older values fade away steadily.',
      check: 'Fading weights.',
    },
    detail: {
      mechanics: "Each new forecast blends the latest actual value, with weight α, and the previous forecast, with weight 1 − α. That\'s the formula below. Holt's method adds a trend, and Holt–Winters adds a seasonal pattern.",
      purpose: 'It gives fast, dependable forecasts that weight recent data most.',
      steps: ['Choose the parts: a level, a trend, a seasonal pattern.', 'Find the weights that give the smallest errors on past data.', 'Forecast, with a range of uncertainty.'],
      choices: ['Simple smoothing, Holt for a trend, or Holt–Winters for a trend and seasonal pattern. A "damped" trend stops forecasts growing forever.'],
      tradeoffs: ["Simple and dependable, but it can't use outside drivers such as marketing or holidays."],
      evaluate: ['Test it on past periods, against "same as last cycle".'],
      practice: ['The `statsforecast` library fits these to thousands of series quickly.'],
    },
  },
};
