import type { Rewrite } from './types.ts';

/** Layer 10B, part 3: judging and monitoring forecasts, rewritten in the app's voice (docs/voice.md). */
export const r10b3: Record<string, Rewrite> = {
  'probabilistic-forecasts': {
    hook: 'A weather fan chart',
    oneLiner: 'A range of likely futures, not just one line.',
    plain: [
      'A single-number forecast, such as "1,000 viewers", hides how uncertain it is. A probabilistic forecast gives a range: "most likely 900 to 1,150, with a 10% chance of more than 1,400". Fan charts draw these ranges, widening further into the future.',
      "Good ranges are honest. Over many weeks, the real number should land above the 90% line only about 10% of the time.",
    ],
    useWhen: ['You are planning capacity, stock, budgets or launches, where both upside and downside matter.'],
    watchOut: [
      '**Ranges that are too narrow are the most common failure.** Check them on past periods.',
      '**Some things have big surprises mostly in one direction,** such as a show going viral. Lopsided ranges capture that better.',
    ],
    notWhen: ['Only a single number will ever be used. Even then, show the range.'],
    inWork: 'Planning for a release: plan servers for the 90% line, and budget for the middle.',
    tryIt: {
      setup: [
        { label: '10TH PERCENTILE', value: '800', role: 'hyper' },
        { label: '90TH PERCENTILE', value: '1,400', role: 'hyper' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['A forecast says there is a 5% chance of fewer than 500 and a 5% chance of more than 900.', 'So 90% of the chance lies between 500 and 900. The range is 900 − 500 = 400 wide.', 'The real number should fall outside it 10% of the time. Over 30 weeks, that is about 3 weeks.'],
        result: 'a 90% range, 400 wide, missed about 3 weeks in 30',
      },
      yourTurn: {
        prompt: 'Now the 10th percentile is 800 and the 90th is 1,400, so 80% of the chance lies between them.',
        fields: [
          { label: 'width of the 80% interval =', answer: 600 },
          { label: 'over 50 weeks, weeks expected outside it =', answer: 10 },
        ],
        hints: ['1,400 − 800.', '20% of 50.'],
        solution: 'The range is 600 wide. About 10 weeks should land outside it, if the forecast is honest.',
        success: 'If far more than 10 weeks land outside, the ranges are overconfident.',
      },
    },
    prove: [
      {
        heading: 'Why ranges widen',
        body: [
          "Each day ahead adds its own uncertainty. If a series wanders randomly, the uncertainty after 4 days is about twice that after 1 day, and after 9 days about three times.",
          'It grows with the square root of how far ahead you look. That is why a fan chart fans out.',
        ],
      },
      {
        heading: 'Scoring a range fairly',
        body: ['A score called pinball loss judges each line in the range. For the 90% line, falling short costs 9 times more than overshooting. That matches what a 90% line should do, so it can only score well by being honest.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'CHECK',
        q: 'On past periods, the real numbers fall outside your 90% range 30% of the time. What does that say?',
        options: ['The forecasts are great', 'The ranges are too narrow, so overconfident', 'The ranges are too wide', 'Nothing useful'],
        answer: 1,
        why: 'An honest 90% range should be missed about 10% of the time.',
      },
    ],
    explain: {
      prompt: 'In one sentence: why forecast a range rather than one number?',
      model: 'Decisions depend on how bad or good things could plausibly get, not just on the most likely value.',
      check: 'Plan for the spread.',
    },
    detail: {
      mechanics: 'Instead of one line, forecast a range, such as the 10%, 50% and 90% lines. The range widens further into the future as the uncertainty grows.',
      purpose: 'It gives planners the uncertainty they need to manage risk.',
      steps: ['Choose a method that gives ranges.', 'Produce the lines for each day ahead.', 'Check on past periods how often the real numbers fell inside.'],
      choices: ['Ranges can come from the model itself, from predicting each line directly, or from simulating many possible futures.'],
      tradeoffs: ['Honest ranges are wider, which can be less satisfying for stakeholders.'],
      evaluate: ['Check that an 80% range contains about 80% of real values, and score the lines with pinball loss.'],
      practice: ['Plan capacity on the 90% line and budgets on the middle line.'],
    },
  },

  'forecast-evaluation': {
    hook: 'Judging the forecaster, not one forecast',
    oneLiner: 'Judge the forecaster over many forecasts, not one lucky one.',
    plain: [
      "MAE is the average size of the misses, in the original units. MAPE turns each miss into a percentage of the real value, then averages. That breaks when real values are near zero. MASE compares a model's misses with a simple forecast's misses. Below 1 means it beats the simple forecast.",
      'Always score over many periods, and always compare against a simple baseline.',
    ],
    useWhen: ['You are comparing or monitoring forecasts.'],
    watchOut: [
      '**MAPE explodes when real values are near zero.**',
      '**One test period can mislead.** Use several.',
    ],
    notWhen: ["It's a single forecast for a one-off event, with no track record to score yet."],
    inWork: 'Reporting MASE across titles, next to a "same as last week" baseline.',
    formulaExplain: {
      mae: "The model's average miss, ignoring whether it was too high or too low.",
      naive: 'The same score for a simple forecast, such as "same as last week".',
      div: 'Dividing makes the score comparable across series of any size.',
      m: 'MASE. Below 1 beats the simple forecast, and above 1 loses to it.',
    },
    tryIt: {
      setup: [
        { label: 'ACTUAL', value: '10, 20', role: 'gradient' },
        { label: 'FORECAST', value: '12, 17', role: 'hyper' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['Real values 10 and 20. Forecasts 12 and 17. Misses: 2 and 3.', 'MAE: (2 + 3) ÷ 2 = 2.5.', 'MAPE: 2 is 20% of 10, and 3 is 15% of 20. Average: (20 + 15) ÷ 2 = 17.5%.', 'If a simple forecast had MAE 5, then MASE = 2.5 ÷ 5 = 0.5.'],
        result: 'MAE 2.5, MAPE 17.5%, MASE 0.5',
      },
      yourTurn: {
        prompt: 'Real values 100, 200, 50 and 150. Forecasts 110, 180, 60 and 150. A simple forecast had MAE 20.',
        fields: [
          { label: 'MAE =', answer: 10, role: 'hyper' },
          { label: 'MAPE (%) =', answer: 10, tolerance: 0.05 },
          { label: 'MASE =', answer: 0.5, role: 'param' },
        ],
        hints: ['The misses are 10, 20, 10 and 0. Average them.', 'As percentages of the real values: 10%, 10%, 20% and 0%. Average them.', '10 ÷ 20.'],
        solution: 'MAE: 40 ÷ 4 = 10. MAPE: 40% ÷ 4 = 10%. MASE: 10 ÷ 20 = 0.5.',
        success: 'Half the simple forecast\'s error: a genuinely useful forecaster.',
      },
    },
    prove: [
      {
        heading: "MAPE's hidden bias",
        body: [
          'Say the real value is 100. Forecasting 50 is a 50% miss. Forecasting 150 is also a 50% miss.',
          "But a forecast can't miss by more than 100% on the low side, while there's no limit on the high side. So forecasters chasing a low MAPE learn to aim low. MASE doesn't have this problem.",
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'A series often has 0 views. Which score breaks?',
        options: ['MAE', 'MAPE', 'MASE', 'RMSE'],
        answer: 1,
        why: 'MAPE divides by the real value, and you can\'t divide by zero.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what does a MASE below 1 mean?',
      model: 'The forecast beats a simple baseline, on average.',
      check: 'Better than the simple forecast.',
    },
    detail: {
      mechanics: "Judge a forecaster over many forecasts. MASE divides the model's average miss by a simple forecast's average miss. That\'s the formula below. It works across series of any size and avoids MAPE's problems near zero.",
      purpose: 'It compares forecasting methods fairly.',
      steps: ['Test on many past periods.', 'Work out the misses for each distance ahead.', 'Compare with baselines, using scores that work across sizes.'],
      choices: ['MAE is in real units. RMSE punishes big misses. MAPE is in percent but fails near zero. WAPE is total miss divided by total volume. MASE compares with a simple forecast.'],
      tradeoffs: ['Each score rewards different behaviour, so choose by what the misses cost.'],
      practice: ['Report WAPE to business teams, and use MASE to choose between models.'],
    },
  },

  backtesting: {
    hook: 'Replaying history as if it were live',
    oneLiner: 'Replay history, as if each forecast were made at the time.',
    plain: [
      'Pick a past date. Train only on data before it, forecast the weeks after, and score the forecast against what really happened. Then move the date forward and repeat. This is called rolling-origin backtesting.',
      "It is the time-series version of cross-validation, and the only honest way to judge a forecaster. Random splits would let the model peek at the future.",
    ],
    useWhen: ['You are judging or choosing any forecasting method.'],
    watchOut: [
      '**A feature built from future data ruins the test.** For example, an average over the whole year.',
      '**Too few test dates give a shaky verdict.**',
    ],
    notWhen: [],
    inWork: 'Most forecasting libraries have a built-in backtest function.',
    formulaExplain: {
      n: 'The data after the first training window: the total number of periods, minus that window.',
      s: 'The step: how far the forecast date moves forward each time.',
      div: 'Dividing counts how many times you can move forward.',
      f: 'The number of tests. Each one trains on the past and tests on the stretch that follows.',
    },
    tryIt: {
      setup: [
        { label: 'N', value: '60', role: 'hyper' },
        { label: 'INITIAL', value: '40' },
        { label: 'STEP', value: '5', role: 'gradient' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['60 weeks of data. The first training window is 40 weeks.', 'That leaves 60 − 40 = 20 weeks to test on.', 'Moving forward 5 weeks each time gives 20 ÷ 5 = 4 tests.'],
        result: '4 tests',
      },
      yourTurn: {
        prompt: '104 weeks of data. The first training window is 52 weeks, and the forecast date moves forward 4 weeks each time.',
        fields: [{ label: 'folds =', answer: 13, role: 'param' }],
        hints: ['(104 − 52) ÷ 4.'],
        solution: '52 ÷ 4 = 13 tests.',
        success: "Thirteen honest tests, each forecasting a future the model hasn't seen.",
      },
    },
    prove: [
      {
        heading: 'Growing or sliding windows',
        body: [
          'In a growing window, training always starts at the beginning, and gets longer with each test. In a sliding window, the training period stays the same length and moves forward.',
          "Sliding suits series whose behaviour changes, because old data that no longer applies drops out.",
        ],
      },
      {
        heading: 'Why many test dates',
        body: ['One test period might happen to be easy or hard. Averaging the scores over many dates gives a steadier verdict, and the spread shows how much performance varies.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'SPOT THE BUG',
        q: 'A forecast feature is "average daily views over the whole year". What is wrong in a backtest?',
        options: ['Nothing', 'It uses data from after each test date, which leaks the future', 'Averages are not allowed', 'It is too smooth'],
        answer: 1,
        why: 'At each test date, features may only use the data before it.',
      },
    ],
    explain: {
      prompt: 'In one sentence: why not use random splits to test a forecaster?',
      model: 'Random splits let the model train on later data to predict earlier data, which it could never do for real.',
      check: 'The future leaking into training.',
    },
    detail: {
      mechanics: 'Replay history: train on data up to a date, forecast ahead, then move the date forward and repeat. The number of tests is the data after the first window, divided by the step. That\'s the formula below.',
      purpose: 'It shows how a forecast would have performed if it had been used at the time.',
      steps: ['Choose the first training window.', 'Choose how far ahead to forecast, and how far to move each time.', 'Forecast from each date.', 'Average the misses, for each distance ahead.'],
      choices: ['A growing window keeps all the history. A sliding window keeps only recent data.'],
      tradeoffs: ['More test dates give a steadier verdict, but take more computing.'],
      practice: ['Make sure the tests include holiday periods.'],
    },
  },

  changepoints: {
    hook: 'Lockdowns reshaping viewing habits overnight',
    oneLiner: 'Spot when the rules of the series changed.',
    plain: [
      "A changepoint is a moment when a series' level, trend or variability shifts, and stays shifted. A lockdown, a price change or a new app design can all cause one. Detection methods search for those moments.",
      "This matters for forecasting. A model trained across a break mixes two different worlds, and forecasts the new one badly.",
    ],
    useWhen: ['You are cleaning up history before forecasting, or explaining a shift.'],
    watchOut: ['**Noisy data produces false alarms.**'],
    notWhen: ['The series is steady.'],
    inWork: 'Detecting a shift in viewing habits after a platform redesign.',
    prove: [
      {
        heading: 'Finding the split',
        body: [
          'Try splitting the series at every possible date. For each split, fit one average before it and another after it, and measure how far the points sit from their averages.',
          'The split with the tightest fit is the most likely changepoint. To stop every bit of noise counting as a break, each extra changepoint has to earn its place by improving the fit by a set amount.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'Why look for changepoints before forecasting?',
        options: ['They make good charts', 'Training across a break mixes old and new behaviour', 'They speed up models', 'There is no real reason'],
        answer: 1,
        why: 'Data from before the break can mislead forecasts of the world after it.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what is a changepoint?',
      model: "A moment when the series' behaviour, such as its level or trend, changes.",
      check: 'A change in behaviour.',
    },
    detail: {
      mechanics: "A changepoint is when a series' level, trend or variability shifts. Algorithms look for the split points that best explain the data as separate steady stretches, with a penalty for each split so noise isn't mistaken for a break.",
      purpose: 'It spots when the rules of a series changed, so models and baselines can adjust.',
      steps: ['Choose what might change: the average, the trend or the spread.', 'Run a detection method, with a penalty for each split.', 'Check the points it finds against known events.'],
      choices: ['PELT is a fast standard method. Bayesian methods can spot changes as data arrives.'],
      tradeoffs: ['A low penalty finds false breaks. A high one misses real ones.'],
      practice: ['After a real break, start the training window from the break. In Python, the `ruptures` library does detection.'],
    },
  },

  nowcasting: {
    hook: "Estimating today's number before the data is complete",
    oneLiner: "Estimate today's number before all the data is in.",
    plain: [
      "Many numbers arrive late, or get revised. Nowcasting estimates the final value from what has arrived so far. For example, it is noon and 3,000 people have watched today. If 40% of a day's viewing usually happens by noon, today will probably end around 7,500.",
      'It relies on the usual pattern of how data arrives. If that pattern changes, the nowcast goes wrong.',
    ],
    useWhen: ['Your dashboards show data that arrives late or gets revised.'],
    watchOut: ['**If the timing pattern changes, such as on a holiday, the scaling breaks.**'],
    notWhen: ['The data arrives complete and on time.'],
    inWork: 'Estimating full-weekend viewing from Saturday morning data.',
    formulaExplain: {
      p: 'The count so far: what has arrived.',
      s: 'The share of the final total that has usually arrived by this point.',
      div: 'Dividing scales the partial count up to a full one.',
      f: 'The nowcast. It breaks down if the usual timing pattern changes.',
    },
    tryIt: {
      setup: [
        { label: 'BY NOON', value: '3,000', role: 'hyper' },
        { label: 'USUAL SHARE', value: '40%', role: 'gradient' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['By noon, 3,000 views have come in.', 'Usually 40% of the day\'s views are in by noon.', 'Nowcast: 3,000 ÷ 0.4 = 7,500.'],
        result: 'nowcast ≈ 7,500',
      },
      yourTurn: {
        prompt: 'By 10am on Saturday, a new title has 42,000 weekend views. Usually 35% of weekend viewing is in by then.',
        fields: [{ label: 'weekend nowcast =', answer: 120000, tolerance: 100, role: 'param' }],
        hints: ['42,000 ÷ 0.35.'],
        solution: '42,000 ÷ 0.35 = 120,000.',
        success: 'Simple scaling, but only as good as the "usual share".',
      },
    },
    prove: [
      {
        heading: 'How uncertainty carries through',
        body: [
          "The usual share is itself an estimate. If it is sometimes 35% and sometimes 39%, the nowcast swings with it.",
          'Roughly, a 10% error in the share gives a 10% error in the nowcast. So look at how much the share varies on similar past days, and show that range.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'What does nowcasting estimate?',
        options: ["Next year's value", 'The current value, before all the data has arrived', 'Past values that were lost', 'Random noise'],
        answer: 1,
        why: 'It fills the gap between now and when the final data lands.',
      },
    ],
    explain: {
      prompt: 'In one sentence: why is nowcasting useful?',
      model: 'It lets you act on the current situation before the complete data is available.',
      check: 'Act before the data is complete.',
    },
    detail: {
      mechanics: "Recent data is incomplete because it arrives late. Divide the count so far by the share that has usually arrived by now, to estimate the final number. That\'s the formula below.",
      purpose: "It estimates today's number before all the data has arrived.",
      steps: ['Measure how late data usually arrives.', 'Work out the usual share in by each point.', 'Scale up the partial counts.', 'Add a range, from how much that share varies.'],
      tradeoffs: ['The timing pattern can change, for example on holidays.'],
      evaluate: ['Compare past nowcasts with the final numbers.'],
      practice: ['Daily revenue with delayed payments, or app-store reports that arrive late.'],
    },
  },

  'ts-anomalies': {
    hook: 'A sudden drop in streams flags an outage',
    oneLiner: 'A sudden drop in streams flags an outage.',
    plain: [
      "Compare each new value with what you expected, given the trend and the usual weekly pattern. If the gap is much bigger than the usual day-to-day wobble, flag it.",
      'Building the weekly pattern into the expectation matters. Otherwise, every quiet Monday gets flagged as unusual.',
    ],
    useWhen: ['You are monitoring business metrics or data pipelines.'],
    watchOut: [
      '**Ignore the weekly pattern and you get constant false alarms.**',
      '**Past anomalies in the training data skew what counts as normal.**',
    ],
    notWhen: ['You already know the cause of the spike, such as a planned launch. Mark it, rather than alerting.'],
    inWork: 'Automated alerts on hourly streams.',
    formulaExplain: {
      d: 'The gap from what was expected. The expectation comes from the trend and weekly pattern, not a flat average.',
      s: 'σ, the usual size of the gaps.',
      div: 'Dividing turns the gap into "how many usual wobbles".',
      z: 'The anomaly score. Beyond about ±3 is worth an alert.',
    },
    tryIt: {
      setup: [
        { label: 'EXPECTED', value: '1,000', role: 'hyper' },
        { label: 'σ', value: '50', role: 'gradient' },
        { label: 'ACTUAL', value: '900' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['A value was expected at 1,000. The usual wobble is 50.', 'It came in at 900. The gap is 900 − 1,000 = −100.', 'Score: −100 ÷ 50 = −2. Two usual wobbles below: unusual, but not alarming.'],
        result: 'score −2',
      },
      yourTurn: {
        prompt: 'Sunday streams are expected at 10,000, with a usual wobble of 400. This Sunday had 8,600.',
        fields: [{ label: 'z =', answer: -3.5, role: 'param' }],
        hints: ['(8,600 − 10,000) ÷ 400.'],
        solution: '−1,400 ÷ 400 = −3.5.',
        success: 'Three and a half usual wobbles below: worth checking for an outage.',
      },
    },
    prove: [
      {
        heading: 'Keeping old anomalies out',
        body: [
          'The usual wobble is measured from recent gaps. But if last month had an outage, that one huge gap makes the wobble look bigger, and new problems look smaller.',
          'Using the median gap size instead of the standard deviation fixes this. One extreme value barely moves a median.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'Sunday views are always lower, and a simple detector flags every Sunday. What is the fix?',
        options: ['Ignore Sundays', 'Compare against an expectation that includes the weekly pattern', 'Raise the threshold a lot', 'Delete Sunday data'],
        answer: 1,
        why: "Expected patterns shouldn't trigger alerts.",
      },
    ],
    explain: {
      prompt: 'In one sentence: how are anomalies in a time series found?',
      model: 'By flagging values far from what was expected, given the trend and the repeating pattern.',
      check: 'Far from expected.',
    },
    detail: {
      mechanics: 'Work out what you expected, then divide the gap from that by the usual size of the gaps, σ. That\'s the formula below. Large scores flag anomalies.',
      purpose: 'It catches outages, data errors and unusual spikes automatically.',
      steps: ['Model the expected value, including the weekly pattern.', 'Work out the score for each new value.', 'Alert above a threshold.', 'Review the alerts and adjust.'],
      choices: ['Use the remainder from splitting the series into parts, or the ranges from a forecast.'],
      tradeoffs: ['Ignore the weekly pattern, and false alarms never stop.'],
      evaluate: ['Check what share of alerts matched real incidents.'],
      practice: ['Alert only on gaps that last, such as 3 points in a row, to cut noise.'],
    },
  },

  'deep-forecasting': {
    hook: 'A forecaster trained on millions of series',
    oneLiner: 'A forecaster trained on millions of series.',
    plain: [
      "Deep learning forecasters learn across many series at once, using lots of inputs. Foundation models go further. They are trained on huge collections of series from many fields. They can then forecast a series they have never seen, with no extra training. This is called zero-shot forecasting.",
      'They are promising, but simple baselines and boosted trees still often win. Always test them side by side.',
    ],
    useWhen: ['You have many series and lots of inputs, or want quick forecasts without training anything.'],
    watchOut: [
      '**Compare them carefully with simple methods.**',
      '**They are harder to explain** than statistical models.',
    ],
    notWhen: ['You have few series, or need to explain every forecast.'],
    inWork: 'Trying a foundation model as a quick baseline across the catalogue.',
    prove: [
      {
        heading: 'Why zero-shot can work',
        body: [
          'Across millions of series, the same shapes keep appearing: steady growth, weekly cycles, a launch spike that fades.',
          "A foundation model has learned these shapes. Given a new series, it matches what it sees to shapes it knows. It is like a global model with an enormous pool to learn from, which is why it still needs testing on your own data.",
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'Before adopting a deep forecasting model, what should you do?',
        options: ['Nothing, they are always better', 'Compare it with simple baselines and boosted trees on the same tests', 'Replace all existing models straight away', 'Use it on one series only'],
        answer: 1,
        why: "Complex models don't always beat simple ones.",
      },
    ],
    explain: {
      prompt: 'In one sentence: what does "zero-shot" forecasting mean?',
      model: 'Forecasting a new series with a ready-trained model, without training it on that series first.',
      check: 'No training on this series.',
    },
    detail: {
      mechanics: 'Deep learning models and foundation models, trained on millions of series, learn general patterns. They can forecast new series with little or no extra training.',
      purpose: 'It gives strong forecasts at scale, especially with many series or little history for each.',
      choices: ['Use a foundation model as it is, fine-tune it on your data, or train a deep model from scratch.'],
      tradeoffs: ['Promising, but costly and harder to explain, and often only a little better than good baselines.'],
      evaluate: ['Always test against "same as last cycle" and exponential smoothing.'],
      practice: ['Try a foundation model as a quick benchmark before building anything custom.'],
    },
  },
};
