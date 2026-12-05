import type { Rewrite } from './types.ts';

/** Layer 10B, part 2: forecasting models, rewritten in the app's voice (docs/voice.md). */
export const r10b2: Record<string, Rewrite> = {
  arima: {
    hook: 'Forecasting from past values and past surprises',
    oneLiner: 'Forecast from past values plus past surprises.',
    plain: [
      "ARIMA forecasts a series from its own past. It combines three ideas. AR uses past values: a high day tends to be followed by another fairly high day. I means working with day-to-day changes to remove a trend. MA uses past surprises: how far the last forecasts were off.",
      'SARIMA adds the same ideas for seasonal patterns. It is a classic, well-understood method for a single series.',
    ],
    useWhen: ['You are forecasting a single series with steady patterns.'],
    watchOut: [
      '**Fitting one model per series is slow and fragile** when you have thousands.',
      '**Outside drivers need an extended version** called ARIMAX.',
    ],
    notWhen: ['You have lots of related series. One machine learning model across all of them often wins.'],
    inWork: 'Forecasting a single platform-wide metric.',
    formulaExplain: {
      c: 'A constant, which together with φ sets the long-run level.',
      phi: "φ (phi), the memory: how much of today's value carries into tomorrow. Between −1 and 1 for a steady series.",
      prev: "Today's value. This simplest version is called AR(1).",
      y: 'The forecast. Over time, forecasts drift towards the long-run average, c ÷ (1 − φ).',
    },
    tryIt: {
      setup: [
        { label: 'c', value: '20', role: 'hyper' },
        { label: 'φ', value: '0.8', role: 'hyper' },
        { label: 'yₜ', value: '100', role: 'gradient' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['c = 30, φ = 0.5, and today\'s value is 100.', 'Tomorrow: 30 + 0.5 × 100 = 80.', 'The day after: 30 + 0.5 × 80 = 70. Each forecast feeds the next.', 'The long-run average is 30 ÷ (1 − 0.5) = 60. The forecasts glide towards it.'],
        result: '80, then 70, heading to 60',
      },
      yourTurn: {
        prompt: 'Now c = 10, φ = 0.5, and the current value is 40.',
        fields: [
          { label: 'next forecast =', answer: 30, role: 'param' },
          { label: 'forecast two steps ahead =', answer: 25, role: 'param' },
          { label: 'long-run mean =', answer: 20, role: 'param' },
        ],
        hints: ['10 + 0.5 × 40.', '10 + 0.5 × 30.', '10 ÷ (1 − 0.5).'],
        solution: '30, then 25, heading towards 20.',
        success: 'Forecasts glide back to the long-run average. φ sets how fast.',
      },
    },
    prove: [
      {
        heading: 'Where the long-run average comes from',
        body: [
          'If the series settles at some level μ, then tomorrow\'s forecast from μ must also be μ. So μ = c + φ × μ.',
          'Rearranging gives μ = c ÷ (1 − φ). With c = 10 and φ = 0.5, that is 10 ÷ 0.5 = 20. Each step closes half the remaining gap to it.',
        ],
      },
      {
        heading: 'The other parts',
        body: ['The MA part adds a share of the last surprise, how far yesterday\'s forecast was off. The I part means the whole model is fitted to the day-to-day changes rather than the values themselves.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'What does the "I" in ARIMA do?',
        options: ['Adds a range of uncertainty', 'Works with the changes, to remove a trend', 'Includes outside drivers', 'Fills in missing values'],
        answer: 1,
        why: '"Integrated" means the model works on differences.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what do the AR and MA parts use?',
      model: "AR uses the series' past values, and MA uses the past forecast errors.",
      check: 'Past values, and past errors.',
    },
    detail: {
      mechanics: "ARIMA forecasts from past values and past surprises. The simplest version forecasts a constant plus φ times today's value. That\'s the formula below. MA terms add past errors, and I means modelling the day-to-day changes.",
      purpose: 'It models series where each value is linked to the ones before it.',
      steps: ['Take differences until the series is steady.', 'Choose how many past values and errors to use, or let an automatic search choose.', 'Fit it, and check what is left over looks like noise.', 'Forecast, with a range of uncertainty.'],
      choices: ['SARIMA adds seasonal patterns, and ARIMAX adds outside drivers.'],
      tradeoffs: ['Well understood, with good uncertainty ranges, but fiddly to tune, and it fits one series at a time.'],
      evaluate: ['Compare versions with a score called AIC, where lower is better.'],
      practice: ['`AutoARIMA` in the `statsforecast` library is fast.'],
    },
  },

  'ts-regression': {
    hook: 'Adding holidays, marketing spend and release dates',
    oneLiner: 'Add holidays, marketing and releases to the forecast.',
    plain: [
      "A regression for time series predicts each day's number from things you know. These include past values, such as the same day last week. Calendar flags, such as weekends, holidays and school breaks. And drivers, such as marketing spend or release dates.",
      'It turns "why did it spike?" into effects you can see and check, such as "a bank holiday adds 120 views".',
    ],
    useWhen: ['You are forecasting, and you know some future drivers in advance.'],
    watchOut: [
      "**You need the drivers' future values,** known or forecast, to make the forecast.",
      '**Errors in time series are usually linked,** so standard error bars come out too narrow.',
    ],
    notWhen: ['No useful drivers exist.'],
    inWork: 'Weekly viewing forecasts using release schedules and holiday calendars.',
    formulaExplain: {
      b0: 'The intercept: the baseline level.',
      lag: "Last week's value on the same day, scaled by b₁.",
      hol: 'The holiday flag: 1 on a holiday, 0 otherwise. b₂ is the holiday boost.',
      y: 'The forecast. Each part is an effect you can see and check.',
    },
    tryIt: {
      setup: [
        { label: 'b₀', value: '100', role: 'hyper' },
        { label: 'b₁', value: '0.5', role: 'hyper' },
        { label: 'b₂', value: '50', role: 'hyper' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['b₀ = 100, b₁ = 0.5 and b₂ = 50. Last week\'s value was 400.', 'Not a holiday: 100 + 0.5 × 400 + 50 × 0 = 300.', 'A holiday: 100 + 0.5 × 400 + 50 × 1 = 350.'],
        result: '300 normally, 350 on a holiday',
      },
      yourTurn: {
        prompt: 'b₀ = 50, b₁ = 0.8 and b₂ = 120. The same day last week had 500 views.',
        fields: [
          { label: 'forecast if a holiday =', answer: 570, role: 'param' },
          { label: 'forecast if not =', answer: 450, role: 'param' },
        ],
        hints: ['50 + 0.8 × 500 + 120.', '50 + 0.8 × 500.'],
        solution: 'Holiday: 570. Normal day: 450.',
        success: 'The model says a holiday adds 120 views, an effect you can check against history.',
      },
    },
    prove: [
      {
        heading: 'Why the error bars mislead',
        body: [
          "Standard regression assumes each day's error is independent. In time series, a day the model underestimates is usually followed by another. So 365 days carry less independent information than 365 separate draws.",
          'Ordinary error bars ignore that and come out too narrow. There are corrections, or you can model the linked errors directly.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'You use marketing spend as a forecast driver. What must you have for the future weeks?',
        options: ['Nothing extra', 'The planned or forecast spend', "Only last year's spend", "Competitors' spend"],
        answer: 1,
        why: 'A model can only use drivers whose future values you have.',
      },
    ],
    explain: {
      prompt: 'In one sentence: why add calendar features?',
      model: "They capture predictable effects, like weekends and holidays, that the model would otherwise miss or mistake for noise.",
      check: 'Predictable calendar effects.',
    },
    detail: {
      mechanics: "Treat forecasting as a regression. The forecast is an intercept, plus effects for last week's value, a holiday flag and other drivers. That\'s the formula below.",
      purpose: 'It brings known drivers like holidays, marketing and releases into forecasts.',
      steps: ['Create past-value features and calendar flags.', 'Add drivers whose future values you know.', 'Fit on history, and test on later periods.', 'Forecast using the planned values of the drivers.'],
      choices: ['Linear regression is easy to explain. Boosted trees are more flexible.'],
      tradeoffs: ["Drivers must be known for the future. Unplanned ones can't be used."],
      practice: ['Holiday, release and campaign flags often explain most forecast misses.'],
    },
  },

  'ml-forecasting': {
    hook: 'Turning a series into a table of "what came before"',
    oneLiner: 'Turn a series into a table of "what came before".',
    plain: [
      "Machine learning models work on tables. So turn the series into one. Each row is a day, with columns describing what came before: last week's value, the average of the last 28 days, the day of the week, whether it's a holiday. Then train a model such as boosted trees to predict that day's value.",
      'It handles many drivers and curved effects. But testing must respect time: always train on the past and test on the future.',
    ],
    useWhen: ['You have many related series, and plenty of useful features.'],
    watchOut: [
      "**Features must only use the past.** A rolling average that includes today leaks the answer.",
      '**Randomly mixed test sets let the model peek at the future.** Use time-ordered tests.',
    ],
    notWhen: ['You have a few short series. Simpler statistical methods are easier.'],
    inWork: 'Forecasting with LightGBM across thousands of titles.',
    prove: [
      {
        heading: 'Forecasting several steps ahead',
        body: [
          "To forecast 7 days ahead, you can predict tomorrow, feed that prediction back in as \"yesterday\", and repeat. That is simple, but errors pile up.",
          "Or you can train a separate model for each number of days ahead, using only information available that far in advance. More models, but errors don't pile up.",
        ],
      },
      {
        heading: 'Testing it fairly',
        body: ['Train on data up to a date, and test on the weeks after it. Then move the date forward and repeat. Every test only uses the past, exactly as in real forecasting.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'How should you test a machine learning forecasting model?',
        options: ['Randomly split rows into training and test sets', 'Train on earlier periods and test on later ones, moving forward each time', "Don't test it", 'Test on the training data'],
        answer: 1,
        why: 'Random splits let the model peek at the future.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what are lag features?',
      model: "Past values of the series, used as inputs to predict future values.",
      check: 'Past values as inputs.',
    },
    detail: {
      mechanics: 'Turn the series into a table. Each row is a date, with features describing what came before, such as past values, rolling averages and the calendar. A model such as boosted trees learns to predict the value from those features.',
      purpose: 'It uses powerful table-based models for forecasting, including across many series at once.',
      steps: ['Create past-value and rolling-average features, using only the past.', 'Add calendar and driver features.', 'Train and test with time-ordered splits.', 'Forecast one step at a time, or with one model per distance ahead.'],
      choices: ['Feed predictions back in step by step, or train a separate model for each distance ahead.'],
      tradeoffs: ["Flexible and scales to many series, but tree models can't forecast beyond the highest values they have seen."],
      evaluate: ['Test on past periods, against simple statistical baselines.'],
      practice: ['The `mlforecast` library with LightGBM is a strong setup.'],
    },
  },

  'global-local': {
    hook: 'One model learning from every title, or one model per title',
    oneLiner: 'One model for every series, or one per series?',
    plain: [
      "A local model fits each series on its own: one model per title. That is flexible, but each model only learns from its own history. A global model learns from all the series together, so patterns from popular titles can help predict quiet or new ones.",
      'In modern forecasting competitions, global models usually win.',
    ],
    useWhen: ['You have many related series, such as titles, regions or products.'],
    watchOut: ['**Series of very different sizes need rescaling first,** or the biggest dominate.'],
    notWhen: ['You have a single long, unusual series.'],
    inWork: 'One model forecasting demand for the whole catalogue.',
    prove: [
      {
        heading: 'Why sharing helps',
        body: [
          "A title with only 3 weeks of history gives a noisy picture on its own. A global model has seen how thousands of titles behave in their first weeks.",
          'It blends that shared knowledge with the title\'s own data, so its forecast is steadier. This is the same idea as pulling small groups towards the overall average.',
        ],
      },
      {
        heading: 'Rescale first',
        body: ['Divide each series by its own average before training, then multiply the forecasts back. Otherwise a title with 1 million views counts for 1,000 times more than one with 1,000, and the model ignores the small ones.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'Why do global models help with new or short series?',
        options: ['They ignore them', 'They borrow patterns learned from the other series', 'They train faster', "They don't need any data"],
        answer: 1,
        why: 'Shared learning makes up for having little data on each series.',
      },
    ],
    explain: {
      prompt: "In one sentence: what's a global forecasting model?",
      model: 'A single model trained across many series at once, sharing patterns between them.',
      check: 'One model, many series.',
    },
    detail: {
      mechanics: 'Local models fit one model per series. Global models train one model across all of them, sharing patterns. Features describing each series let it still tell them apart.',
      purpose: 'It picks the right set-up for forecasting many related series.',
      choices: ['Local: a few long, distinctive series.', 'Global: many short or related series, such as titles, regions or products.'],
      tradeoffs: ['Global models share strength and help new series, but can blur unusual ones.'],
      evaluate: ['Compare both on the same tests, broken down by how big each series is.'],
      practice: ['Rescale each series, for example by dividing by its average, before training a global model.'],
    },
  },

  'hierarchical-forecasting': {
    hook: 'Title forecasts must add up to genre, country and total',
    oneLiner: 'Forecasts at every level that add up.',
    plain: [
      "Forecast each title, each genre and the total separately, and they won't add up. The title forecasts might come to more than the genre forecast. Finance and content teams then argue over whose numbers are right.",
      "Hierarchical forecasting makes the levels agree. Bottom-up adds up the detailed forecasts. Top-down splits the total using past shares. Reconciliation methods use all the levels and adjust them to fit together.",
    ],
    useWhen: ['You need forecasts at several levels, such as title, genre, country and total.'],
    watchOut: [
      '**Bottom-up is noisy** when the detailed series are small and patchy.',
      "**Top-down misses changes** when the shares shift.",
    ],
    notWhen: ['Only one level is ever used.'],
    inWork: 'Weekly viewing forecasts by title, genre and country that finance and content teams both trust.',
    tryIt: {
      setup: [{ label: 'TITLES', value: 'A 120, B 80, C 50 (thousand views)' }],
      worked: {
        title: 'Worked example',
        steps: ['Two titles are forecast at 60 and 40 thousand views. Bottom-up, their genre is 60 + 40 = 100.', 'A separate genre model says 120. The gap is 120 − 100 = 20.', 'Top-down gives the first title its usual share of the genre model\'s 120: 120 × 60 ÷ 100 = 72.'],
        result: 'bottom-up 100, gap 20, top-down 72',
      },
      yourTurn: {
        prompt: 'Now the three titles above: A 120, B 80 and C 50, which add up to 250. A separate genre model says 300.',
        fields: [
          { label: 'gap between genre model and titles =', answer: 50 },
          { label: 'top-down share for title A (of 300, using 120/250) =', answer: 144, role: 'param' },
        ],
        hints: ['300 − 250.', '300 × 120 ÷ 250.'],
        solution: 'The gap is 50. Top-down gives title A 144.',
        success: 'Reconciliation decides how to close gaps like this, using all the levels.',
      },
    },
    prove: [
      {
        heading: 'How reconciliation chooses',
        body: [
          'You have a forecast at every level, and they disagree. Reconciliation finds the set of numbers that does add up, while staying as close as possible to all the original forecasts.',
          "It trusts the forecasts that have been more accurate in the past more. So a smooth, reliable genre total pulls the noisy title forecasts into line.",
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'CHOOSE',
        q: 'Title-level numbers are small and noisy, but the genre total is smooth. Which approach is safer?',
        options: ['Pure bottom-up', 'Top-down or reconciled forecasts', 'Ignore the levels', 'Forecast only the titles'],
        answer: 1,
        why: 'The smooth upper levels carry a more reliable signal than the noisy detail.',
      },
    ],
    explain: {
      prompt: 'In one sentence: why reconcile forecasts?',
      model: "So the forecasts at different levels add up, which separately made forecasts usually don't.",
      check: 'Levels that agree.',
    },
    detail: {
      mechanics: "Forecasts at different levels, such as total, region and title, should add up but rarely do when made separately. Reconciliation adjusts them so the lower levels add up to the higher ones, often improving accuracy too.",
      purpose: 'It makes forecasts agree across the levels of a business.',
      steps: ['Forecast every level.', 'Choose a reconciliation method.', 'Adjust the forecasts so they add up.'],
      choices: ['Bottom-up, top-down, or reconciliation using all levels. The best-known version is called MinT.'],
      tradeoffs: ['Bottom-up keeps detail but is noisy. Top-down is steady but misses local changes.'],
      practice: ['Planning teams need numbers that add up, so reconcile before sharing.'],
    },
  },

  'cold-start-forecasting': {
    hook: 'Predicting a new show from lookalike titles',
    oneLiner: 'Forecast a new release from lookalikes.',
    plain: [
      "A new title has no history to forecast from. So start from similar past titles: the same genre, a similar cast, similar marketing, a similar release slot. Their launch weeks give a first guess.",
      "Then update quickly as the first days of real data arrive. This is Bayesian thinking: the lookalikes are your starting belief, and the early data shifts it.",
    ],
    useWhen: ['You are forecasting new titles, products or markets.'],
    watchOut: [
      '**Poorly chosen lookalikes build in bias.**',
      '**Over-reacting to day one.** One day is a small sample.',
    ],
    notWhen: ['You already have plenty of history.'],
    inWork: 'Forecasting launch-week views from similar past releases.',
    formulaExplain: {
      p: 'L, the lookalike forecast: what comparable titles did.',
      s: 'S, the early signal: what the first data suggests. For example, day one divided by the usual share of the week that day one makes up.',
      w: "w, the weight on the new data. It grows as more of the title's own data arrives.",
      one: 'The rest of the weight, 1 − w, stays on the lookalikes.',
      f: 'F, the updated forecast: a blend that moves towards the evidence as it builds up.',
    },
    tryIt: {
      setup: [
        { label: 'LOOKALIKES', value: '1.4m', role: 'param' },
        { label: 'DAY ONE', value: '420k', role: 'gradient' },
        { label: 'DAY-ONE SHARE', value: '25%' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['Lookalikes suggest 1.4 million views in launch week.', 'Day one brings 420,000. Day one is usually 25% of the week, so the implied week is 420,000 ÷ 0.25 = 1.68 million.', 'Blend them with w = 0.5: 0.5 × 1.68 + 0.5 × 1.4 = 0.84 + 0.7 = 1.54 million.'],
        result: 'forecast ≈ 1.54 million',
      },
      yourTurn: {
        prompt: 'Lookalikes say 1.0 million. Day one brings 300,000, and day one is usually 25% of the week. Use w = 0.6.',
        fields: [
          { label: 'week implied by day one (m) =', answer: 1.2, role: 'gradient' },
          { label: 'blended forecast (m) =', answer: 1.12, role: 'param' },
        ],
        hints: ['0.3 ÷ 0.25.', '0.6 × 1.2 + 0.4 × 1.0.'],
        solution: 'Implied week: 1.2 million. Blended: 0.72 + 0.4 = 1.12 million.',
        success: 'The forecast moves towards the evidence without throwing the lookalikes away.',
      },
    },
    prove: [
      {
        heading: 'How to set the weight',
        body: [
          'Give more weight to whichever estimate is less uncertain. On day one, the early signal is very noisy, so the lookalikes deserve most of the weight.',
          'By day 5, you have far more of the title\'s own data, so its uncertainty has shrunk. The weight on it rises towards 1, and the lookalikes fade out.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'A new drama has one day of data. What is the best forecasting approach?',
        options: ['Extend day one on its own', "Start from similar titles' launch curves, and update with day one", 'Wait a year', 'Use the catalogue average'],
        answer: 1,
        why: 'Combine a lookalike starting point with the early evidence.',
      },
    ],
    explain: {
      prompt: 'In one sentence: how do you forecast something with no history?',
      model: 'Use similar past cases as a starting point, and update as the early data arrives.',
      check: 'Lookalikes, then update.',
    },
    detail: {
      mechanics: 'Start from a forecast built from similar past launches. As early data arrives, blend it in with weight w, keeping 1 − w on the lookalikes. That\'s the formula below.',
      purpose: 'It forecasts new items with little or no history.',
      steps: ['Find comparable past launches by genre, marketing and talent.', 'Build a starting forecast from their launch curves.', 'Update with the first days of data.', 'Put more weight on the real data as it grows.'],
      choices: ['Average lookalike curves, predict from launch features with a regression, or update with Bayesian methods.'],
      tradeoffs: ['Lookalikes bring bias if the new item is genuinely different.'],
      evaluate: ['Test on past launches: how good was the forecast at day 1, day 3 and day 7?'],
      practice: ['Early-days demand forecasts for new releases.'],
    },
  },
};
