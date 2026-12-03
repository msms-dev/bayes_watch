import type { Concept } from '../../engine/types.ts';

export const layer0: Record<string, Partial<Concept>> = {
  functions: {
    oneLiner: 'A rule that turns an input into exactly one output.',
    plain: [
      'A function is a machine: you put something in, and a rule decides what comes out. The same input always gives the same output.',
      'We write it as f(x): x is the input, f is the rule. A machine learning model is just a function whose rule was learned from data instead of written by hand.',
    ],
    formula: {
      tokens: [
        { text: 'y', role: 'param', part: 'y' },
        { text: ' = ', role: 'plain' },
        { text: 'f', role: 'op', part: 'f' },
        { text: '(', role: 'plain' },
        { text: 'x', role: 'hyper', part: 'x' },
        { text: ')', role: 'plain' },
      ],
      parts: [
        { key: 'x', label: 'x · the input', role: 'hyper', explain: 'What goes into the machine: a number, or a whole row of features about a customer.' },
        { key: 'f', label: 'f · the rule', role: 'op', explain: 'What the machine does. In a model, this is the part learned from data.' },
        { key: 'y', label: 'y · the output', role: 'param', explain: 'What comes out: a prediction, a score, a probability.' },
      ],
    },
    useWhen: ['Describing any model: features in, prediction out.', 'Writing a transformation you’ll apply to every row, like a log or a scaling.'],
    watchOut: ['**One input, one output:** if the same input can give different answers, something else is hiding in the input (a missing feature).', '**Domain:** some rules break for some inputs, like dividing by zero or taking the log of a negative.'],
    notWhen: ['The relationship is genuinely random for a given input: then you model a distribution of outputs, not one value.'],
    inWork: 'model.predict(X) is a function call: each row of X goes in, one prediction comes out.',
    tryIt: {
      setup: [{ label: 'RULE', value: 'f(x) = 2x + 3', role: 'op' }],
      worked: { title: 'Worked example', steps: ['Put in x = 4.', 'Double it: 2 × 4 = 8.', 'Add 3: 8 + 3 = 11.'], result: 'f(4) = 11' },
      yourTurn: {
        prompt: 'Use the same rule.',
        fields: [
          { label: 'f(7) =', answer: 17, role: 'param' },
          { label: 'f(−1) =', answer: 1, role: 'param' },
        ],
        hints: ['2 × 7 = 14, then add 3.', '2 × (−1) = −2, then add 3.'],
        solution: 'f(7) = 2 × 7 + 3 = 17. f(−1) = 2 × (−1) + 3 = 1.',
        success: 'Same rule, any input. A trained model works the same way: the rule is fixed once training ends.',
      },
    },
    cards: [
      { kind: 'mcq', label: 'SPOT THE PROBLEM', q: 'Two customers with identical features get different churn labels. What does that tell you?', options: ['The model is broken', 'A feature that matters is missing from the input', 'Functions can give two outputs', 'The labels must be wrong'], answer: 1, why: 'A function gives one output per input. If identical inputs lead to different outcomes, the outcome depends on something you haven’t measured.' },
    ],
    explain: { prompt: 'In one sentence: how is a trained model like a function?', model: 'It’s a fixed rule that takes features in and returns one prediction, except the rule was learned from data rather than written by hand.', check: 'Mention input, output and that the rule is learned.' },
    code: { python: 'def f(x):\n    return 2 * x + 3\n\nf(4)  # 11', sql: 'SELECT 2 * x + 3 AS y FROM inputs;' },
  },
  'straight-lines': {
    oneLiner: 'A starting value plus a steady rate: the simplest model there is.',
    playground: 'straight-line',
    plain: [
      'A straight line has two numbers: where it starts (the intercept, c) and how fast it rises (the slope, m). A taxi fare is a fixed charge plus so much per mile.',
      'Linear regression is exactly this idea with more inputs: a starting value plus a rate for each feature.',
    ],
    formula: {
      tokens: [
        { text: 'y', role: 'plain', part: 'y' },
        { text: ' = ', role: 'plain' },
        { text: 'm', role: 'gradient', part: 'm' },
        { text: 'x', role: 'param', part: 'x' },
        { text: ' + ', role: 'op', part: 'plus' },
        { text: 'c', role: 'hyper', part: 'c' },
      ],
      parts: [
        { key: 'm', label: 'm · slope', role: 'gradient', explain: 'How much y goes up when x goes up by 1: the price per mile.' },
        { key: 'x', label: 'x · input', role: 'param', explain: 'The thing you vary: miles travelled.' },
        { key: 'c', label: 'c · intercept', role: 'hyper', explain: 'The value of y when x is 0: the fixed charge before you move.' },
        { key: 'plus', label: '+ · add on', role: 'op', explain: 'The fixed part is simply added to the part that grows with x.' },
        { key: 'y', label: 'y · output', role: 'plain', explain: 'The total: the fare.' },
      ],
    },
    useWhen: ['The output changes at a steady rate as the input changes.', 'You need a simple, explainable baseline.'],
    watchOut: ['**Extrapolating:** a line fitted between 1 and 10 miles says nothing reliable about 500 miles.', '**Curves in disguise:** growth that speeds up (viral spread) isn’t a straight line.'],
    notWhen: ['The relationship clearly bends, levels off or has thresholds.'],
    inWork: 'Every coefficient in a linear or logistic regression is a slope like m; the intercept is c.',
    tryIt: {
      setup: [
        { label: 'FIXED CHARGE', value: 'c = £3', role: 'hyper' },
        { label: 'PER MILE', value: 'm = £2', role: 'gradient' },
      ],
      worked: { title: 'Worked example', steps: ['A 5-mile trip: m × x = 2 × 5 = 10.', 'Add the fixed charge: 10 + 3 = 13.'], result: 'fare = £13' },
      yourTurn: {
        prompt: 'Now a 12-mile trip, then find a slope from two points.',
        fields: [
          { label: '12-mile fare (£) =', answer: 27 },
          { label: 'slope through (1, 5) and (4, 14) =', answer: 3, role: 'gradient' },
        ],
        hints: ['2 × 12 = 24, plus the £3 charge.', 'Slope = rise ÷ run = (14 − 5) ÷ (4 − 1).'],
        solution: 'Fare = 2 × 12 + 3 = £27. Slope = (14 − 5) ÷ (4 − 1) = 9 ÷ 3 = 3.',
        success: 'Two numbers describe the whole line. Regression finds the m and c that best fit noisy points.',
      },
    },
    cards: [
      { kind: 'mcq', label: 'READ THE MODEL', q: 'A model says: price = 1,200 × bedrooms + 50,000. What does 1,200 mean?', options: ['The starting price of any house', 'The extra price for each extra bedroom', 'The average house price', 'The number of houses'], answer: 1, why: 'It’s the slope: how much the output rises per unit of input. 50,000 is the intercept.' },
    ],
    explain: { prompt: 'In one sentence: what do m and c each tell you?', model: 'm is how much y changes for each extra unit of x, and c is the value of y when x is zero.', check: 'Both parts, in plain words.' },
    code: { python: 'import numpy as np\nm, c = np.polyfit(x, y, deg=1)  # best-fit slope and intercept' },
    prove: [
      { heading: 'Slope from any two points', body: ['For points (x₁, y₁) and (x₂, y₂) on the line:', '$ m = (y₂ − y₁) / (x₂ − x₁)', 'Then c = y₁ − m x₁. Any two points give the same m: that’s what makes it straight.'] },
    ],
  },
  slope: {
    oneLiner: 'How fast one thing changes when another changes.',
    playground: 'tangent',
    plain: [
      'Slope is rise over run: how much the output changes for a step in the input. A steep hill has a big slope; flat ground has a slope of zero; going downhill has a negative slope.',
      'On a curve, the slope changes from place to place. The slope at a single point is what a speedometer shows: the rate of change right now.',
    ],
    formula: {
      tokens: [
        { text: 'slope', role: 'gradient', part: 's' },
        { text: ' = ', role: 'plain' },
        { text: 'Δy', role: 'param', part: 'dy' },
        { text: ' / ', role: 'op', part: 'div' },
        { text: 'Δx', role: 'hyper', part: 'dx' },
      ],
      parts: [
        { key: 'dy', label: 'Δy · rise', role: 'param', explain: 'How much the output changed. Δ ("delta") means "change in".' },
        { key: 'dx', label: 'Δx · run', role: 'hyper', explain: 'How much the input changed.' },
        { key: 'div', label: '÷ · per', role: 'op', explain: 'Dividing turns "a change" into "a change per unit", like miles per hour.' },
        { key: 's', label: 'slope · rate', role: 'gradient', explain: 'The rate of change. Positive: going up. Negative: going down. Zero: flat.' },
      ],
    },
    useWhen: ['Interpreting coefficients: the slope is the effect per unit.', 'Understanding how a model will be trained: training follows slopes downhill.'],
    watchOut: ['**Units matter:** a slope per penny and per pound differ by 100×.', '**Average vs instant:** the slope between two far-apart points can hide very different local slopes.'],
    notWhen: ['The input is a category (colour, country): there’s no "per unit" to speak of.'],
    inWork: 'Gradients, coefficients and marginal effects are all slopes.',
    tryIt: {
      setup: [{ label: 'HILL', value: 'rises 30 m over 600 m' }],
      worked: { title: 'Worked example', steps: ['Rise = 30, run = 600.', 'Slope = 30 ÷ 600 = 0.05: it climbs 5 cm for every metre forward.'], result: 'slope = 0.05' },
      yourTurn: {
        prompt: 'Two more rates.',
        fields: [
          { label: 'Drive 120 km in 1.5 hours: speed (km/h) =', answer: 80, role: 'gradient' },
          { label: 'Slope of y = x² between x = 1 and x = 3 =', answer: 4, role: 'gradient' },
        ],
        hints: ['Speed is distance ÷ time.', 'y goes from 1 to 9 while x goes from 1 to 3: (9 − 1) ÷ (3 − 1).'],
        solution: '120 ÷ 1.5 = 80 km/h. (9 − 1) ÷ (3 − 1) = 4.',
        success: 'The second one is an average slope over a stretch of curve. Shrink the stretch and you get the slope at a point: the derivative.',
      },
    },
    cards: [
      { kind: 'mcq', label: 'READ THE SLOPE', q: 'The slope of the loss with respect to a weight is −2. Which way should the weight move to reduce the loss?', options: ['Decrease it', 'Increase it', 'Leave it alone', 'You can’t tell'], answer: 1, why: 'A negative slope means the loss goes down as the weight goes up, so increase it. That’s exactly what gradient descent does.' },
    ],
    explain: { prompt: 'In one sentence: what does a slope of zero mean?', model: 'Changing the input a little doesn’t change the output: you’re on flat ground, like the bottom of a valley.', check: 'Link zero slope to "flat" or to a minimum or maximum.' },
  },
  'area-under-curve': {
    oneLiner: 'Adding up a rate over time gives a total.',
    playground: 'area',
    plain: [
      'If a car travels at 30 m/s for 10 seconds, it covers 300 m: speed × time. On a speed–time graph, that’s the area of a rectangle.',
      'When the speed changes, the distance is still the area under the curve. You can estimate it by slicing the area into thin rectangles and adding them up.',
    ],
    useWhen: ['Turning a rate into a total (speed → distance, sign-ups per day → sign-ups).', 'Reading probabilities from a continuous distribution: probability is area under the density curve.'],
    watchOut: ['**Units:** the area’s unit is the y-unit times the x-unit (m/s × s = m).', '**Few slices are rough:** wide rectangles over a curve over- or under-estimate.'],
    notWhen: ['You only need the value at one moment, not the total.'],
    inWork: 'AUC (area under the ROC curve) and probabilities from density curves are both areas.',
    tryIt: {
      setup: [{ label: 'CAR', value: 'speeds up 0 → 20 m/s over 10 s' }],
      worked: { title: 'Worked example', steps: ['Constant 30 m/s for 10 s is a rectangle.', 'Area = 30 × 10 = 300.'], result: 'distance = 300 m' },
      yourTurn: {
        prompt: 'The car speeds up steadily from 0 to 20 m/s over 10 s, then holds 20 m/s for 5 s.',
        fields: [
          { label: 'Distance while speeding up (m) =', answer: 100 },
          { label: 'Total distance (m) =', answer: 200 },
        ],
        hints: ['Speeding up steadily draws a triangle: ½ × base × height = ½ × 10 × 20.', 'Add the rectangle: 20 m/s × 5 s.'],
        solution: 'Triangle: ½ × 10 × 20 = 100 m. Rectangle: 20 × 5 = 100 m. Total 200 m.',
        success: 'Total = area under the rate curve. That idea is what integrals formalise.',
      },
    },
    cards: [
      { kind: 'mcq', label: 'CONNECT IT', q: 'For a continuous variable like height, how do you get the probability of being between 170 and 180 cm?', options: ['Read the curve’s height at 175', 'The area under the density curve between 170 and 180', 'Multiply 170 by 180', 'Count the people exactly 175 cm tall'], answer: 1, why: 'For continuous variables, probability is area under the density curve, not the curve’s height.' },
    ],
    explain: { prompt: 'In one sentence: why is distance the area under a speed–time graph?', model: 'Each thin slice is speed × a small time, which is a small distance, and adding all the slices gives the total distance.', check: 'Mention slices (or rectangles) of speed × time being added up.' },
  },
  exponentials: {
    oneLiner: 'Growth by multiplying, not adding.',
    playground: 'compound',
    plain: [
      'Adding the same amount each step gives a straight line. Multiplying by the same factor each step gives exponential growth: slow at first, then explosive.',
      'Compound interest, viral sharing and bacteria all work this way. Run it backwards (multiplying by less than 1) and you get exponential decay, like a fading memory.',
    ],
    formula: {
      tokens: [
        { text: 'A', role: 'plain', part: 'A' },
        { text: ' = ', role: 'plain' },
        { text: 'P', role: 'param', part: 'P' },
        { text: ' × ', role: 'op', part: 'times' },
        { text: '(1 + r)', role: 'hyper', part: 'r' },
        { text: 'ⁿ', role: 'gradient', part: 'n' },
      ],
      parts: [
        { key: 'P', label: 'P · starting amount', role: 'param', explain: 'What you start with: £1,000 in the bank.' },
        { key: 'r', label: '(1 + r) · growth factor', role: 'hyper', explain: 'What you multiply by each step. 5% growth means × 1.05.' },
        { key: 'n', label: 'ⁿ · number of steps', role: 'gradient', explain: 'How many times you multiply. The power is what makes it explode.' },
        { key: 'times', label: '× · multiply', role: 'op', explain: 'Each step multiplies the whole current amount, including earlier growth.' },
        { key: 'A', label: 'A · final amount', role: 'plain', explain: 'Where you end up after n steps.' },
      ],
    },
    useWhen: ['Something grows (or shrinks) by a percentage each period.', 'Modelling decay: learning-rate schedules, memory strength, discounting.'],
    watchOut: ['**Short-run looks linear:** early exponential growth is easy to mistake for a straight line.', '**Nothing grows forever:** real growth levels off (an S-curve) when it runs out of room.'],
    notWhen: ['The change is a fixed amount each step, not a fixed percentage.'],
    inWork: 'Softmax, learning-rate decay, compounding retention losses and the memory model in this app’s Gym all use exponentials.',
    tryIt: {
      setup: [
        { label: 'START', value: 'P = £1,000', role: 'param' },
        { label: 'RATE', value: 'r = 5% a year', role: 'hyper' },
      ],
      worked: { title: 'Worked example', steps: ['Year 1: 1,000 × 1.05 = 1,050.', 'Year 2: 1,050 × 1.05 = 1,102.50.'], result: 'after 2 years: £1,102.50' },
      yourTurn: {
        prompt: 'Keep going, then try pure doubling.',
        fields: [
          { label: 'after 3 years (£) =', answer: 1157.63, tolerance: 0.02 },
          { label: 'start at 1 and double 10 times =', answer: 1024 },
        ],
        hints: ['Multiply £1,102.50 by 1.05 once more.', '2 × 2 × … (10 twos) = 2¹⁰.'],
        solution: '1,102.50 × 1.05 = £1,157.63. 2¹⁰ = 1,024.',
        success: 'Ten doublings turn 1 into over 1,000. That’s why exponential processes surprise people.',
      },
    },
    cards: [
      { kind: 'mcq', label: 'SPOT THE PATTERN', q: 'Weekly sign-ups go 100, 120, 144, 173. What kind of growth is it?', options: ['Linear: +20 a week', 'Exponential: about ×1.2 a week', 'Random', 'Logarithmic'], answer: 1, why: 'The increases grow (20, 24, 29), but the ratio stays about 1.2: multiplying, not adding.' },
    ],
    explain: { prompt: 'In one sentence: what makes exponential growth different from linear growth?', model: 'Linear growth adds the same amount each step, while exponential growth multiplies by the same factor, so the increases themselves keep getting bigger.', check: 'Contrast adding with multiplying.' },
  },
  logarithms: {
    oneLiner: 'Counting how many times you multiply.',
    playground: 'log-scale',
    plain: [
      'A logarithm answers: how many times do I multiply 10 by itself to get this number? log₁₀(1,000) = 3, because 10 × 10 × 10 = 1,000.',
      'Logs turn multiplying into adding, and squash huge ranges into small ones. That’s why the Richter scale and decibels use them, and why skewed data (incomes, views) often looks normal after a log.',
    ],
    formula: {
      tokens: [
        { text: 'log', role: 'op', part: 'log' },
        { text: 'b', role: 'hyper', part: 'b', sub: true },
        { text: '(', role: 'plain' },
        { text: 'x', role: 'param', part: 'x' },
        { text: ') = ', role: 'plain' },
        { text: 'n', role: 'gradient', part: 'n' },
      ],
      parts: [
        { key: 'x', label: 'x · the number', role: 'param', explain: 'The number you want to describe, like 1,000.' },
        { key: 'b', label: 'b · the base', role: 'hyper', explain: 'What you multiply by: 10 for decibels, 2 for bits, e (2.718…) for natural logs.' },
        { key: 'n', label: 'n · how many times', role: 'gradient', explain: 'The answer: the number of multiplications. bⁿ = x.' },
        { key: 'log', label: 'log · undo the power', role: 'op', explain: 'The log is the reverse of raising to a power.' },
      ],
    },
    useWhen: ['Data is very skewed: views, revenue, income.', 'Effects are multiplicative ("10% more"), so you want to model them as additive.', 'Probabilities get tiny: work with log-probabilities to avoid underflow.'],
    watchOut: ['**Zero and negatives:** log(0) is undefined. Use log(1 + x) for counts with zeros.', '**Interpreting coefficients:** after a log, a coefficient means a percentage change, not a fixed amount.'],
    notWhen: ['The data includes negative values that matter (profit and loss).'],
    inWork: 'Log-loss, log-odds in logistic regression, and log-transforming skewed targets all rely on this.',
    tryIt: {
      setup: [{ label: 'BASE', value: '10 (unless stated)', role: 'hyper' }],
      worked: { title: 'Worked example', steps: ['How many 10s multiply to 1,000?', '10 × 10 × 10 = 1,000, so three.'], result: 'log₁₀(1,000) = 3' },
      yourTurn: {
        prompt: 'Three quick ones.',
        fields: [
          { label: 'log₁₀(0.01) =', answer: -2, role: 'gradient' },
          { label: 'log₂(32) =', answer: 5, role: 'gradient' },
          { label: 'A magnitude-7 quake vs magnitude 5: times stronger shaking =', answer: 100 },
        ],
        hints: ['0.01 = 1 ÷ 100 = 10 to the power −2.', '2 × 2 × 2 × 2 × 2 = 32.', 'Each step on the scale is ×10, and 7 − 5 = 2 steps: 10 × 10.'],
        solution: 'log₁₀(0.01) = −2. log₂(32) = 5. Two steps of ×10 is ×100.',
        success: 'Logs turn "how many times bigger" into a simple difference. That’s their superpower.',
      },
    },
    cards: [
      { kind: 'mcq', label: 'READ THE MODEL', q: 'You model log(revenue) and a feature has coefficient 0.1. Roughly what does a one-unit increase in that feature do?', options: ['Adds £0.10 to revenue', 'Raises revenue by about 10%', 'Multiplies revenue by 10', 'Nothing'], answer: 1, why: 'On a log scale, adding 0.1 multiplies the original by about e^0.1 ≈ 1.105: roughly a 10% rise.' },
    ],
    explain: { prompt: 'In one sentence: why log-transform skewed data like video views?', model: 'Logs compress the huge values and stretch the small ones, so a few hits don’t dominate and multiplicative effects become additive.', check: 'Mention compressing large values or multiplicative effects.' },
    code: { python: 'import numpy as np\ndf["log_views"] = np.log1p(df["views"])  # log(1 + x) handles zeros' },
  },
  sigma: {
    oneLiner: 'Σ just means "add these up".',
    plain: [
      'Σ (capital sigma) is shorthand for a sum. Σ xᵢ means: take every value x₁, x₂, x₃… and add them together, like totalling a receipt.',
      'Almost every formula in statistics and ML is built from sums: averages, variances, loss functions. Once you read Σ as "add up", most formulas become sentences.',
    ],
    formula: {
      tokens: [
        { text: 'Σ', role: 'op', part: 'sum' },
        { text: 'i=1..n', role: 'hyper', part: 'range', sub: true },
        { text: ' ', role: 'plain' },
        { text: 'xᵢ', role: 'param', part: 'x' },
      ],
      parts: [
        { key: 'sum', label: 'Σ · add up', role: 'op', explain: 'Add together every term that follows.' },
        { key: 'range', label: 'i = 1..n · which ones', role: 'hyper', explain: 'The counter i runs from 1 to n: every row in your data.' },
        { key: 'x', label: 'xᵢ · each value', role: 'param', explain: 'The i-th value: x₁ is the first, x₂ the second, and so on.' },
      ],
    },
    useWhen: ['Reading any formula with averages, totals or losses in it.'],
    watchOut: ['**What’s inside matters:** Σ xᵢ² (square then add) is not (Σ xᵢ)² (add then square).'],
    inWork: 'The mean is Σ xᵢ ÷ n; mean squared error is Σ (yᵢ − ŷᵢ)² ÷ n. df.sum() is a Σ.',
    tryIt: {
      setup: [{ label: 'VALUES', value: 'x = 1, 2, 3, 4', role: 'param' }],
      worked: { title: 'Worked example', steps: ['Σ xᵢ for i = 1 to 4 means x₁ + x₂ + x₃ + x₄.', '1 + 2 + 3 + 4 = 10.'], result: 'Σ xᵢ = 10' },
      yourTurn: {
        prompt: 'Read each sum, then add.',
        fields: [
          { label: 'Receipt £2.50, £4, £1.50: Σ xᵢ =', answer: 8 },
          { label: 'Values 1, 2, 3: Σ xᵢ² =', answer: 14 },
        ],
        hints: ['Just add the three prices.', 'Square each one first: 1 + 4 + 9.'],
        solution: '2.50 + 4 + 1.50 = 8. 1² + 2² + 3² = 1 + 4 + 9 = 14.',
        success: 'Square-then-add is what sits inside variance and squared-error losses.',
      },
    },
    cards: [
      { kind: 'mcq', label: 'READ IT', q: 'What does (1/n) Σ xᵢ calculate?', options: ['The total', 'The mean (average)', 'The largest value', 'The variance'], answer: 1, why: 'Add them all up, then divide by how many there are: the mean.' },
    ],
    explain: { prompt: 'Read this aloud as a sentence: (1/n) Σ (yᵢ − ŷᵢ)²', model: 'For each row, take the error between the actual and predicted value, square it, add them all up, and divide by the number of rows: the mean squared error.', check: 'Error, square, add up, divide by n.' },
    code: { python: 'total = sum(x)\nmse = sum((y - y_hat) ** 2) / len(y)', sql: 'SELECT SUM(amount) FROM receipt;' },
  },
  'counting-sets': {
    oneLiner: 'Counting possibilities without listing them.',
    plain: [
      'With 10 toppings and each one either on or off, there are 2 × 2 × … = 2¹⁰ = 1,024 possible pizzas. Counting rules let you find numbers like this without writing every option out.',
      'Order matters for playlists (permutations) but not for a hand of cards (combinations). Probability is often just "count the ways it can happen ÷ count all the ways".',
    ],
    useWhen: ['Working out how many feature combinations, test variants or hyperparameter settings there are.', 'Computing simple probabilities by counting outcomes.'],
    watchOut: ['**Order or not?** Picking 3 songs in order gives 6× more options than picking any 3.', '**Explosion:** possibilities multiply fast, so a grid search over 5 settings × 5 values is already 3,125 runs.'],
    notWhen: ['Outcomes aren’t equally likely: then counting alone doesn’t give probabilities.'],
    inWork: 'Hyperparameter grids, A/B/n test designs and feature crosses all explode combinatorially.',
    tryIt: {
      setup: [{ label: 'TOPPINGS', value: '10' }, { label: 'SONGS', value: '5' }],
      worked: { title: 'Worked example', steps: ['Each of 10 toppings is on or off: 2 choices each.', '2 × 2 × … ten times = 2¹⁰ = 1,024.'], result: '1,024 possible pizzas' },
      yourTurn: {
        prompt: 'Two counting questions.',
        fields: [
          { label: 'Pizzas with exactly 3 of the 10 toppings =', answer: 120 },
          { label: 'Ways to order 5 songs in a playlist =', answer: 120 },
        ],
        hints: ['Order doesn’t matter: (10 × 9 × 8) ÷ (3 × 2 × 1).', 'Order matters: 5 × 4 × 3 × 2 × 1.'],
        solution: '10 choose 3 = 720 ÷ 6 = 120. 5! = 120.',
        success: 'Same answer, different reasoning: one ignores order, one counts it.',
      },
    },
    cards: [
      { kind: 'mcq', label: 'ESTIMATE', q: 'A grid search tries 4 values for each of 6 hyperparameters. How many models is that?', options: ['24', '4⁶ = 4,096', '6⁴ = 1,296', '10'], answer: 1, why: 'Each hyperparameter multiplies the options by 4, six times: 4⁶. This is why random search is often used instead.' },
    ],
    explain: { prompt: 'In one sentence: when does order matter when counting?', model: 'Order matters when the same items in a different sequence count as a different outcome, like a playlist, but not when only the group matters, like a hand of cards.', check: 'Contrast a sequence with a group.' },
    code: { python: 'from math import comb, factorial\ncomb(10, 3), factorial(5)  # 120, 120' },
  },
  distance: {
    oneLiner: 'Different ways to measure "how far apart".',
    playground: 'distance',
    plain: [
      'As the crow flies (straight line) and walking the city grid (along streets) give different distances between the same two points. The first squares the gaps; the second adds their sizes.',
      'Squaring punishes big gaps much more than small ones. That one choice explains the difference between MSE and MAE, and between Euclidean and Manhattan distance.',
    ],
    formula: {
      tokens: [
        { text: 'd', role: 'plain', part: 'd' },
        { text: ' = ', role: 'plain' },
        { text: '√', role: 'op', part: 'root' },
        { text: '(Δx² + Δy²)', role: 'param', part: 'sq' },
      ],
      parts: [
        { key: 'sq', label: 'Δx² + Δy² · squared gaps', role: 'param', explain: 'Square the gap in each direction and add them (Pythagoras).' },
        { key: 'root', label: '√ · back to length', role: 'op', explain: 'The square root turns the squared total back into a distance.' },
        { key: 'd', label: 'd · straight-line distance', role: 'plain', explain: 'Euclidean distance. Manhattan distance would be |Δx| + |Δy| instead.' },
      ],
    },
    useWhen: ['Comparing customers, titles or images by their features (kNN, clustering).', 'Choosing an error metric: squared (MSE) vs absolute (MAE).'],
    watchOut: ['**Scale first:** a feature measured in thousands swamps one measured in units. Standardise before computing distances.', '**Outliers:** squared distances let one huge gap dominate.'],
    notWhen: ['Features are categories: use a matching-based measure instead.'],
    inWork: 'k-means, kNN and recommendation similarity all start with a distance; MAE vs RMSE is the same choice for errors.',
    tryIt: {
      setup: [{ label: 'POINTS', value: '(1, 2) and (4, 6)', role: 'param' }],
      worked: { title: 'Worked example', steps: ['Gaps: Δx = 3, Δy = 4.', 'Straight line: √(9 + 16) = √25 = 5.', 'City grid: 3 + 4 = 7.'], result: 'Euclidean 5 · Manhattan 7' },
      yourTurn: {
        prompt: 'From (0, 0) to (6, 8).',
        fields: [
          { label: 'Euclidean distance =', answer: 10 },
          { label: 'Manhattan distance =', answer: 14 },
        ],
        hints: ['√(6² + 8²) = √(36 + 64).', 'Just add the gaps: 6 + 8.'],
        solution: '√100 = 10. 6 + 8 = 14.',
        success: 'Same two points, two honest answers. Which one is "right" depends on how things can actually move or differ.',
      },
    },
    cards: [
      { kind: 'mcq', label: 'CHOOSE', q: 'Your forecast errors include rare huge misses you care about a lot. Which metric reflects that?', options: ['MAE (mean absolute error)', 'RMSE (root mean squared error)', 'Count of errors', 'Median error'], answer: 1, why: 'Squaring makes big misses count disproportionately, so RMSE punishes them. MAE treats every pound of error equally.' },
    ],
    explain: { prompt: 'In one sentence: why does squaring make big gaps matter more?', model: 'Squaring grows faster than the gap itself, so a gap of 10 counts 100 while a gap of 1 counts 1.', check: 'Use a number example or say squares grow faster.' },
  },
};
