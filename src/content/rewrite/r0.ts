import type { Rewrite } from './types.ts';

/** Layer 0: maths foundations, rewritten in the app's voice (docs/voice.md). */
export const r0: Record<string, Rewrite> = {
  functions: {
    hook: 'A vending machine: something goes in, something comes out',
    oneLiner: 'A rule that turns each input into exactly one output.',
    plain: [
      'Think of a vending machine. You press B4 and you always get the same crisps. A function works the same way: you give it an input, it follows a fixed rule, and it hands back one output.',
      "We write this as f(x). The x is what you put in, and f is the rule. A machine learning model is a function too. The only difference is that nobody wrote its rule by hand. It was learned from data.",
    ],
    useWhen: ['You want to describe any model: features go in, a prediction comes out.', 'You need to apply the same change to every row, such as taking a log or rescaling.'],
    watchOut: [
      "**Identical inputs should give identical outputs.** If two customers look the same in your data but behave differently, something that matters isn't in the data yet.",
      "**Some rules break for some inputs.** You can't divide by zero or take the log of a negative number, so check what your rule can accept.",
    ],
    notWhen: ["The same input genuinely leads to different results by chance. Then you describe the range of likely outputs, not a single value."],
    inWork: "When you call model.predict(X), each row of X goes in and one prediction comes out. That's a function.",
    formulaExplain: {
      x: "The input: what you feed in. It can be one number or a whole row of facts about a customer.",
      f: "The rule: what happens to the input. In a model, this is the part that was learned from data.",
      y: "The output: what comes out, such as a prediction, a score or a probability.",
    },
    tryIt: {
      setup: [{ label: 'RULE', value: 'f(x) = 2x + 3', role: 'op' }],
      worked: {
        title: 'Worked example',
        steps: ['The rule says: double the input, then add 3.', 'Put in x = 4. Doubling gives 2 × 4 = 8.', 'Add 3: 8 + 3 = 11.', 'Negative inputs work the same way. For x = −2: 2 × (−2) = −4, then −4 + 3 = −1.'],
        result: 'f(4) = 11 and f(−2) = −1',
      },
      yourTurn: {
        prompt: 'Use the same rule for these two inputs.',
        fields: [
          { label: 'f(7) =', answer: 17, role: 'param' },
          { label: 'f(−1) =', answer: 1, role: 'param' },
        ],
        hints: ['Double 7 to get 14, then add 3.', 'Double −1 to get −2, then add 3.'],
        solution: 'f(7) = 2 × 7 + 3 = 17. f(−1) = 2 × (−1) + 3 = 1.',
        success: 'The rule never changes, whatever you feed it. A trained model behaves the same way: once training ends, its rule is fixed.',
      },
    },
    prove: [
      {
        heading: 'What makes something a function',
        body: [
          'A function must give exactly one output for each input. The rule can be a formula, a table or a lookup. That part doesn\'t matter.',
          'Here is a quick check with numbers. If f(x) = 2x + 1, then putting in 3 always gives 7:',
          '$ f(3) = 2 × 3 + 1 = 7',
          "A circle drawn on a graph is not a function of x. Pick an x in the middle and the circle passes through two y values, so one input would have two outputs.",
        ],
      },
      {
        heading: 'Feeding one function into another',
        body: [
          'You can pass the output of one function straight into another. Take f(x) = 2x + 1 and g(u) = u², which means "square it".',
          'Start with 3. First f, then g: f(3) = 7, and squaring gives 49. Now swap the order. g(3) = 9, and then f gives 2 × 9 + 1 = 19.',
          '$ g(f(3)) = 49     but     f(g(3)) = 19',
          'So the order matters. A neural network is a long chain of functions fed into each other like this.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'SPOT THE PROBLEM',
        q: 'Two customers have identical data in your table, but one cancelled and one stayed. What does that tell you?',
        options: ['The model has a bug', 'Something that affects cancelling isn\'t in your data', 'Functions can give two answers for one input', 'One of the labels must be a typo'],
        answer: 1,
        why: "A function gives one output per input. When identical inputs lead to different outcomes, the outcome depends on something you haven't recorded yet, such as how they found the service.",
      },
    ],
    explain: {
      prompt: 'In one sentence: how is a trained model like a function?',
      model: 'It takes a row of features and returns one prediction using a fixed rule, except that the rule was learned from data rather than written by a person.',
      check: 'Mention the input, the output and that the rule was learned.',
    },
    detail: {
      mechanics: "A function takes an input, x, follows a fixed rule, f, and gives back one output, y. Writing y = f(x) keeps the rule separate from the numbers you feed into it. That's the formula below.",
      purpose: 'It describes how one thing depends on another, so you can work out the output for any input.',
      steps: ['Say in words what goes in and what comes out.', 'Write the rule in words, then in symbols.', 'Put in a value and follow the rule one step at a time.', 'Try an easy input, like 0 or 1, to check the answer makes sense.'],
      choices: ['Rules come in different shapes. Some add a fixed amount, some curve upwards, and some jump at a threshold.', 'A function can take many inputs at once. A churn model might take 40 facts about a customer and return one probability.'],
      practice: ['In Python, a function is literally written as `def f(x): return 2*x + 3`.', 'Before any analysis, it helps to ask two questions. What goes in, and what should come out?'],
    },
  },

  'straight-lines': {
    hook: 'A taxi fare: a fixed charge plus a price per mile',
    oneLiner: 'A starting value plus a steady rate. The simplest model there is.',
    plain: [
      "A taxi charges £3 as soon as you get in, then £2 for every mile. A 5-mile trip costs £3 + 5 × £2 = £13. If you plot the fare against the miles, you get a straight line.",
      "Every straight line is described by two numbers. The intercept, c, is where it starts (the £3). The slope, m, is how much it goes up for each step (the £2 per mile). Linear regression uses exactly this idea, just with more inputs.",
    ],
    useWhen: ['The output goes up or down by a steady amount for each step in the input.', 'You need a simple model that anyone can understand.'],
    watchOut: [
      "**Don't stretch the line too far.** A line fitted to trips of 1 to 10 miles tells you little about a 500-mile trip.",
      "**Some growth only looks straight at first.** Something spreading by word of mouth starts slowly and then speeds up, so a line will fall behind.",
    ],
    notWhen: ['The relationship clearly bends, levels off or jumps at a threshold.'],
    inWork: 'Every coefficient in a linear or logistic regression is a slope like m, and the intercept plays the role of c.',
    formulaExplain: {
      m: 'The slope: how much y goes up when x goes up by 1. Here, the price per mile.',
      x: 'The input you change: the number of miles.',
      c: 'The intercept: the value of y when x is 0. Here, the charge before you move at all.',
      plus: 'The fixed charge is simply added on top of the part that grows with the miles.',
      y: 'The output: the total fare.',
    },
    tryIt: {
      setup: [
        { label: 'FIXED CHARGE', value: 'c = £3', role: 'hyper' },
        { label: 'PER MILE', value: 'm = £2', role: 'gradient' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['A 5-mile trip. The miles cost 2 × 5 = £10.', 'Add the fixed charge: 10 + 3 = £13.', 'Going the other way, you can find a slope from two points. Take (2, 7) and (5, 13).', 'The rise is 13 − 7 = 6. The run is 5 − 2 = 3. Slope = rise ÷ run = 6 ÷ 3 = 2.'],
        result: 'fare = £13, and the slope through (2, 7) and (5, 13) is 2',
      },
      yourTurn: {
        prompt: 'Work out a 12-mile fare, then find a slope from two points.',
        fields: [
          { label: '12-mile fare (£) =', answer: 27 },
          { label: 'slope through (1, 5) and (4, 14) =', answer: 3, role: 'gradient' },
        ],
        hints: ['The miles cost 2 × 12 = £24. Then add the £3 charge.', 'Rise: 14 − 5. Run: 4 − 1. Then divide the rise by the run.'],
        solution: 'Fare = 2 × 12 + 3 = £27. Slope = (14 − 5) ÷ (4 − 1) = 9 ÷ 3 = 3.',
        success: 'Two numbers describe the whole line. Regression does the same thing with messy data, finding the m and c that fit the points best.',
      },
    },
    prove: [
      {
        heading: 'Why any two points give the same slope',
        body: [
          'Take the taxi line, fare = 2 × miles + 3. Pick two trips: 1 mile costs £5 and 4 miles costs £11.',
          'The fare rose by 11 − 5 = 6 while the miles rose by 4 − 1 = 3. That gives 6 ÷ 3 = 2, the price per mile.',
          'Try any other pair, like 2 miles (£7) and 10 miles (£23). You get (23 − 7) ÷ (10 − 2) = 16 ÷ 8 = 2 again. In general, for two points on a line:',
          '$ m = (y₂ − y₁) ÷ (x₂ − x₁)',
          'Here y₂ − y₁ is the rise and x₂ − x₁ is the run. Getting the same answer from every pair is exactly what makes a line straight.',
        ],
      },
      {
        heading: 'Finding where the line starts',
        body: [
          'Once you know the slope, take any point and walk back to x = 0. From 1 mile at £5, going back 1 mile takes off £2, so the fare at 0 miles is £3.',
          '$ c = y₁ − m × x₁ = 5 − 2 × 1 = 3',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'READ THE MODEL',
        q: 'A model says: price = 1,200 × bedrooms + 50,000. What does the 1,200 mean?',
        options: ['The price of a house with no bedrooms', 'The extra price for each extra bedroom', 'The average house price', 'The price of a one-bedroom house'],
        answer: 1,
        why: "The 1,200 is the slope, so each extra bedroom adds £1,200 to the prediction. The 50,000 is the intercept, the predicted price with zero bedrooms. A one-bedroom house would be 51,200.",
      },
    ],
    explain: {
      prompt: 'In one sentence: what do m and c each tell you?',
      model: 'm tells you how much y changes for each extra unit of x, and c tells you the value of y when x is zero.',
      check: 'Explain both numbers in plain words.',
    },
    detail: {
      mechanics: 'A straight line starts at the intercept, c, which is the value when x is 0. It then rises by the slope, m, for every step of 1 in x. So the output is slope × input + intercept. That\'s the formula below.',
      purpose: 'It describes a steady relationship: a fixed starting amount plus a constant rate.',
      steps: ['Find c, the value when the input is zero.', 'Find m, how much the output changes when the input goes up by 1.', 'Multiply your input by m.', 'Add c to get the output.'],
      choices: ['A negative slope means the output goes down as the input goes up, like battery left versus hours used.', 'If you only have two points, the slope is the rise between them divided by the run.'],
      evaluate: ['Plot the line on top of your data. If the points curve away at the ends, a straight line is the wrong shape.'],
      practice: ['Always say a slope with its units, such as "£2 per mile" or "0.4 extra streams per follower". Without units, the number means nothing.'],
    },
  },

  slope: {
    hook: 'How steep a hill is, or what a speedometer shows',
    oneLiner: 'How fast one thing changes when another thing changes.',
    plain: [
      'A road that climbs 30 metres over 600 metres of distance rises 5 cm for every metre you drive. That number, the rise divided by the distance along, is the slope. A steep hill has a big slope, flat ground has a slope of zero, and a downhill stretch has a negative slope.',
      "On a curved road the steepness keeps changing. The slope at one exact spot is like the reading on a speedometer. It tells you how fast things are changing right now, rather than on average over a whole trip.",
    ],
    useWhen: ['You want to read a coefficient as "the change in the output for one extra unit of the input".', 'You want to understand how models train, because training follows slopes downhill.'],
    watchOut: [
      '**Units change the number.** A slope measured per penny is 100 times smaller than the same slope measured per pound.',
      "**An average slope can hide a lot.** The slope between January and December says nothing about the spike in March.",
    ],
    notWhen: ['The input is a category, like country or genre. "Per unit of genre" doesn\'t mean anything.'],
    inWork: 'Coefficients, gradients and "the effect of one more" are all slopes.',
    formulaExplain: {
      dy: 'The rise: how much the output changed. The symbol Δ, called delta, just means "change in".',
      dx: 'The run: how much the input changed over the same stretch.',
      div: 'Dividing turns a total change into a change per unit, like miles per hour.',
      s: 'The slope. Positive means going up, negative means going down, and zero means flat.',
    },
    tryIt: {
      setup: [{ label: 'HILL', value: 'rises 30 m over 600 m' }],
      worked: {
        title: 'Worked example',
        steps: ['The rise is 30 m and the run is 600 m.', 'Slope = 30 ÷ 600 = 0.05. The road climbs 5 cm for every metre forward.', 'A curve works the same way between two points. For y = x² between x = 2 and x = 4, y goes from 4 to 16.', 'Rise = 16 − 4 = 12. Run = 4 − 2 = 2. Average slope = 12 ÷ 2 = 6.'],
        result: 'hill slope = 0.05, and the average slope of x² from 2 to 4 is 6',
      },
      yourTurn: {
        prompt: 'Work out two more rates.',
        fields: [
          { label: 'Drive 120 km in 1.5 hours: speed (km/h) =', answer: 80, role: 'gradient' },
          { label: 'Slope of y = x² between x = 1 and x = 3 =', answer: 4, role: 'gradient' },
        ],
        hints: ['Speed is distance divided by time: 120 ÷ 1.5.', 'At x = 1, y = 1. At x = 3, y = 9. Divide the rise by the run.'],
        solution: 'Speed = 120 ÷ 1.5 = 80 km/h. Slope = (9 − 1) ÷ (3 − 1) = 8 ÷ 2 = 4.',
        success: 'The second answer is an average over a stretch of curve. If you made that stretch smaller and smaller, you would get the slope at a single point, which is called the derivative.',
      },
    },
    prove: [
      {
        heading: 'Slope between two points',
        body: [
          'Take the points (1, 3) and (4, 9). The output rose by 9 − 3 = 6 while the input rose by 4 − 1 = 3. So the slope is 6 ÷ 3 = 2.',
          'Written generally, with (x₁, y₁) as the first point and (x₂, y₂) as the second:',
          '$ m = (y₂ − y₁) ÷ (x₂ − x₁)',
        ],
      },
      {
        heading: 'Slope at a single point',
        body: [
          'On the curve y = x², the slope keeps changing. To find it at x = 3, start with a second point close by and shrink the gap.',
          'From x = 3 to 4, y goes from 9 to 16, a slope of 7. From 3 to 3.1, y goes from 9 to 9.61, a slope of 0.61 ÷ 0.1 = 6.1. From 3 to 3.01, the slope is 6.01.',
          'The answers settle on 6 as the gap shrinks. That limit is the slope at exactly x = 3. Doing the same with algebra for any x gives a slope of 2x, and 2 × 3 = 6.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'READ THE SLOPE',
        q: 'The slope of the error with respect to a model weight is −2. Which way should the weight move to reduce the error?',
        options: ['Decrease it', 'Increase it', "Leave it, because the slope isn't zero", "You can't tell without more data"],
        answer: 1,
        why: 'A negative slope means the error goes down as the weight goes up. So increasing the weight reduces the error. Gradient descent does exactly this for every weight.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what does a slope of zero mean?',
      model: "It means a small change in the input doesn't change the output, like standing on flat ground at the bottom of a valley.",
      check: 'Link a zero slope to flat ground, or to the top or bottom of a curve.',
    },
    detail: {
      mechanics: 'Slope compares two changes. Δy is how much the output changed, and Δx is how much the input changed. Dividing the first by the second gives the change per unit. That\'s the formula below.',
      purpose: 'It measures how fast one thing changes when another changes.',
      steps: ['Pick two points.', 'Subtract the outputs to get the rise.', 'Subtract the inputs, in the same order, to get the run.', 'Divide the rise by the run and say the units, such as "per day".'],
      choices: ['You can measure the average rate between two points, or the rate at one exact point. The second is called a derivative.', 'When things are on very different scales, a percentage change is often easier to compare than a raw change.'],
      tradeoffs: ['Two points far apart give one average that can hide bursts and dips in between.'],
      practice: ['Growth per week, cost per click and cancellations per month are all slopes. Always say the units.'],
    },
  },

  'area-under-curve': {
    hook: 'Distance travelled, read off a speed graph',
    oneLiner: 'Adding up a rate over time gives you a total.',
    plain: [
      "A car going at 30 metres per second for 10 seconds covers 300 metres. On a graph of speed against time, that's a rectangle 30 high and 10 wide, and its area is 300. The area is the distance.",
      "If the speed keeps changing, the distance is still the area under the speed curve. You can estimate it by cutting the area into thin strips, treating each strip as a rectangle, and adding them up. Thinner strips give a better answer.",
    ],
    useWhen: ['You have a rate and want a total, such as sign-ups per day turned into total sign-ups.', 'You want a probability from a smooth distribution, because probability there is an area under the curve.'],
    watchOut: [
      "**The units multiply.** The area's units are the height's units times the width's units, so metres per second times seconds gives metres.",
      '**A few wide strips give a rough answer.** On a curve, wide rectangles stick out above it or leave gaps below it.',
    ],
    notWhen: ['You only need the value at one moment, not a running total.'],
    inWork: 'The AUC score for classifiers and probabilities from a smooth distribution are both areas under a curve.',
    tryIt: {
      setup: [{ label: 'CAR', value: 'speeds up from 0 to 20 m/s over 10 s' }],
      worked: {
        title: 'Worked example',
        steps: ['Steady speed draws a rectangle. At 30 m/s for 10 s, the area is 30 × 10 = 300 m.', 'Speeding up steadily draws a triangle instead. Going from 0 to 10 m/s over 4 s gives a triangle 4 wide and 10 high.', "A triangle's area is half of width × height: ½ × 4 × 10 = 20 m.", 'If one part of a trip is a triangle and the next part is a rectangle, add the two areas.'],
        result: '300 m at a steady speed, 20 m while speeding up',
      },
      yourTurn: {
        prompt: 'The car speeds up steadily from 0 to 20 m/s over 10 s, then holds 20 m/s for 5 s.',
        fields: [
          { label: 'Distance while speeding up (m) =', answer: 100 },
          { label: 'Total distance (m) =', answer: 200 },
        ],
        hints: ['The speeding-up part is a triangle 10 wide and 20 high. Halve width × height.', 'The steady part is a rectangle: 20 m/s for 5 s. Add it to the triangle.'],
        solution: 'Triangle: ½ × 10 × 20 = 100 m. Rectangle: 20 × 5 = 100 m. Total: 200 m.',
        success: 'The total is the area under the speed curve. Integrals are the general tool for working out areas like this.',
      },
    },
    prove: [
      {
        heading: 'Thin rectangles get closer and closer',
        body: [
          'Take the curve y = x from 0 to 4. The exact area is a triangle: ½ × 4 × 4 = 8.',
          'Now estimate it with 4 strips, each 1 wide, using the height at the left edge of each strip: 0 + 1 + 2 + 3 = 6. With 8 strips of width 0.5, the total is 7. With 100 strips it is 7.84.',
          'The estimate creeps up towards 8 as the strips get thinner. In symbols, the estimate is a sum of height × width over all the strips:',
          '$ area ≈ Σ f(xᵢ) × Δx',
          'Here f(xᵢ) is the height of strip i, Δx is its width, and Σ means add them all up. The exact answer you approach as the strips get infinitely thin is called the integral.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'CONNECT IT',
        q: 'Heights follow a smooth curve. How do you get the chance that someone is between 170 and 180 cm?',
        options: ["Read the curve's height at 175 cm", 'Find the area under the curve between 170 and 180', "Find the curve's height at 170 and at 180 and subtract", 'Count how many people are exactly 175 cm'],
        answer: 1,
        why: "For smooth distributions, probability is the area under the curve over a range. The height of the curve at one point isn't a probability on its own.",
      },
    ],
    explain: {
      prompt: 'In one sentence: why is distance the area under a speed graph?',
      model: 'Each thin slice of the graph is a speed times a short time, which is a short distance, and adding all the slices gives the total distance.',
      check: 'Mention thin slices of speed × time being added up.',
    },
    detail: {
      mechanics: 'If a curve shows a rate, such as streams per hour, the area under it is the total number of streams. To work it out, slice the time into thin strips, treat each one as a rectangle of width × height, and add up the rectangles.',
      purpose: 'It turns a rate over time into a total.',
      steps: ['Split the time into equal slices.', 'For each slice, multiply its width by the height of the curve there.', 'Add up all the slices.', 'Use thinner slices if you need more accuracy.'],
      choices: ['Rectangles are simplest. Trapezoids, which join the tops with sloping lines, are more accurate on curves. When the curve has a formula, an integral gives the exact answer.'],
      practice: ['A running total of revenue is the area under the daily revenue chart.', 'In Python, `numpy.trapz(rates, times)` adds up the area for you.'],
    },
  },

  exponentials: {
    hook: 'Compound interest, or a post going viral',
    oneLiner: 'Growth by multiplying each step, not by adding.',
    plain: [
      "If you add £50 to savings every year, the total climbs in a straight line. If instead it grows by 5% a year, each year's growth is bigger than the last, because you earn interest on your interest. That is exponential growth. It starts slowly and then shoots up.",
      "Viral sharing works the same way, because each new viewer brings in more viewers. Run it the other way, by multiplying by less than 1 each step, and you get exponential decay. Customers leaving at 10% a month is an example.",
    ],
    useWhen: ['Something grows or shrinks by a percentage each period rather than a fixed amount.', 'You are modelling something that fades over time, like memory or the value of old data.'],
    watchOut: [
      '**Early exponential growth looks like a straight line.** It is easy to underestimate where it will be in a year.',
      '**Nothing grows forever.** Real growth eventually slows down as it runs out of new people or space, bending into an S shape.',
    ],
    notWhen: ['The change is the same fixed amount each step, not the same percentage.'],
    inWork: "Losing a fixed share of subscribers each month is exponential decay. The memory model in this app's Gym is exponential too.",
    formulaExplain: {
      P: 'Where you start, such as £1,000 in the bank.',
      r: 'What you multiply by each step. Growth of 5% means multiplying by 1.05.',
      n: 'How many steps you take. This little number on top is what makes the total shoot up.',
      times: 'Each step multiplies the whole current amount, including the growth from earlier steps.',
      A: 'Where you end up after all the steps.',
    },
    tryIt: {
      setup: [
        { label: 'START', value: 'P = £1,000', role: 'param' },
        { label: 'RATE', value: 'r = 5% a year', role: 'hyper' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['5% growth means multiplying by 1.05 each year.', 'Year 1: 1,000 × 1.05 = £1,050.', 'Year 2: 1,050 × 1.05 = £1,102.50.', 'Doubling is the same idea with a factor of 2. Start at 1 and double 4 times: 2, 4, 8, 16. That is 2 multiplied by itself 4 times, written 2⁴ = 16.'],
        result: '£1,102.50 after 2 years, and 2⁴ = 16',
      },
      yourTurn: {
        prompt: 'Carry on for one more year, then try doubling 10 times.',
        fields: [
          { label: 'after 3 years (£) =', answer: 1157.63, tolerance: 0.02 },
          { label: 'start at 1 and double 10 times =', answer: 1024 },
        ],
        hints: ['Multiply £1,102.50 by 1.05 one more time.', 'Keep doubling: 2, 4, 8, 16, 32 … ten times in total. That is 2¹⁰.'],
        solution: '1,102.50 × 1.05 = £1,157.63. Doubling 10 times gives 2¹⁰ = 1,024.',
        success: 'Ten doublings turn 1 into more than a thousand. That is why things growing this way catch people out.',
      },
    },
    prove: [
      {
        heading: 'Where the power comes from',
        body: [
          'Start with £100 growing by 5% a year. After one year you have 100 × 1.05. After two years you multiply again: 100 × 1.05 × 1.05.',
          'Multiplying by 1.05 ten times is written as 1.05¹⁰. So after 10 years:',
          '$ 100 × 1.05¹⁰ ≈ £162.89',
          'If you only ever earned 5% of the original £100, you would have £150. The extra £12.89 is interest earned on interest.',
        ],
      },
      {
        heading: 'A shortcut for doubling time',
        body: [
          'A handy rule: divide 70 by the growth rate in percent to get roughly how many periods it takes to double.',
          'At 7% a year, 70 ÷ 7 = 10 years. Check it: 1.07¹⁰ ≈ 1.97, which is very close to double.',
          'The 70 comes from logarithms, which undo powers. You will meet them in the next concept.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'SPOT THE PATTERN',
        q: 'Weekly sign-ups go 100, 120, 144, 173. What kind of growth is this?',
        options: ['Linear, adding 20 a week', 'Exponential, multiplying by about 1.2 a week', "Random, because the gaps keep changing", 'Slowing down'],
        answer: 1,
        why: 'The weekly increases get bigger (20, then 24, then 29), but each week is about 1.2 times the one before. Multiplying by the same factor is exponential growth.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what makes exponential growth different from linear growth?',
      model: 'Linear growth adds the same amount each step, while exponential growth multiplies by the same factor, so the increases keep getting bigger.',
      check: 'Contrast adding with multiplying.',
    },
    detail: {
      mechanics: 'Exponential growth multiplies by the same growth factor, (1 + r), at every step instead of adding a fixed amount. After n steps, the starting amount P has been multiplied n times. That\'s the formula below.',
      purpose: 'It models anything that grows or shrinks in proportion to how big it already is.',
      steps: ['Turn the percentage into a factor. 5% growth means 1.05, and 10% loss means 0.9.', 'Multiply the factor by itself once for each step.', 'Multiply the result by the starting amount.'],
      choices: ['A factor above 1 gives growth. A factor below 1 gives decay.'],
      evaluate: ['Plot the data with a log scale on the vertical axis. If it is exponential, it turns into a straight line.'],
      practice: ['Keeping 90% of subscribers each month sounds good, but after a year only 0.9¹² ≈ 28% are left.'],
    },
  },

  logarithms: {
    hook: 'The earthquake and decibel scales count multiplications',
    oneLiner: 'A logarithm counts how many times you multiply to reach a number.',
    plain: [
      "How many times do you multiply 10 by itself to get 1,000? Three times, because 10 × 10 × 10 = 1,000. That answer, 3, is the logarithm of 1,000 in base 10, written log₁₀(1,000) = 3.",
      "Logarithms turn multiplying into adding, and they squash huge ranges into small ones. That's why the earthquake scale uses them: a 7 is ten times stronger than a 6. It's also why very uneven data, like video views, often looks much more even after taking logs.",
    ],
    useWhen: ['Your data is very uneven, with a few huge values, like views or revenue.', 'Effects work in percentages ("10% more"), and you want them to add up neatly.', 'You are multiplying lots of tiny probabilities and the numbers get too small for a computer.'],
    watchOut: [
      "**You can't take the log of zero or a negative number.** For counts that include zeros, people use log(1 + x) instead.",
      '**Coefficients change meaning after a log.** On a log scale, a coefficient describes a percentage change rather than a fixed amount.',
    ],
    notWhen: ['Negative values in the data matter, such as profit and loss.'],
    inWork: 'Log-loss, log-odds in logistic regression and log-transforming uneven data all rely on logarithms.',
    formulaExplain: {
      x: 'The number you want to describe, such as 1,000.',
      b: 'The base: what you multiply by. It is 10 for everyday scales, 2 for doubling, and e (about 2.718) in a lot of statistics.',
      n: 'The answer: how many times you multiply the base to reach x.',
      log: 'Taking a log undoes raising to a power.',
    },
    tryIt: {
      setup: [{ label: 'BASE', value: '10, unless it says otherwise', role: 'hyper' }],
      worked: {
        title: 'Worked example',
        steps: ['How many 10s multiply to 1,000? 10 × 10 × 10, so three. log₁₀(1,000) = 3.', 'Small numbers give negative logs. 0.1 is 1 ÷ 10, which counts as one step down, so log₁₀(0.1) = −1.', 'Other bases work the same way. In base 2: 2 × 2 × 2 = 8, so log₂(8) = 3.', 'Each step on the earthquake scale is ×10. A 6 compared with a 5 is one step, so 10 times stronger.'],
        result: 'log₁₀(1,000) = 3, log₁₀(0.1) = −1, log₂(8) = 3',
      },
      yourTurn: {
        prompt: 'Three quick ones.',
        fields: [
          { label: 'log₁₀(0.01) =', answer: -2, role: 'gradient' },
          { label: 'log₂(32) =', answer: 5, role: 'gradient' },
          { label: 'A magnitude-7 quake vs magnitude 5: times stronger shaking =', answer: 100 },
        ],
        hints: ['0.01 is 1 ÷ 100, which is two steps down from 1.', 'Count the 2s: 2 × 2 × 2 × 2 × 2 = 32.', '7 − 5 = 2 steps, and each step is ×10.'],
        solution: 'log₁₀(0.01) = −2. log₂(32) = 5. Two steps of ×10 is ×100.',
        success: 'Logs turn "how many times bigger" into a simple count, which is why they show up so often with uneven data.',
      },
    },
    prove: [
      {
        heading: 'Logs undo powers',
        body: [
          '10³ = 1,000, so log₁₀(1,000) = 3. The log asks the question in reverse: which power gives this number?',
          'That means doing one and then the other gets you back where you started. For example, log₁₀(10⁴) = 4.',
        ],
      },
      {
        heading: 'Why logs turn multiplying into adding',
        body: [
          'Check it with numbers: 100 × 1,000 = 100,000. The logs are 2, 3 and 5, and 2 + 3 = 5.',
          'This works because multiplying powers of 10 adds their counts: 10² × 10³ = 10⁵. So in general:',
          '$ log(x × y) = log x + log y',
          'This is why a chart with a log scale shows each ×10 as an equal step, and why computers add log-probabilities instead of multiplying tiny probabilities.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'READ THE MODEL',
        q: 'You model log(revenue), and a feature has a coefficient of 0.1. Roughly what does one more unit of that feature do to revenue?',
        options: ['Adds £0.10', 'Raises it by about 10%', 'Multiplies it by 10', 'Adds 0.1% to it'],
        answer: 1,
        why: 'On a log scale, adding 0.1 multiplies the original number by about 1.105. So revenue goes up by roughly 10%.',
      },
    ],
    explain: {
      prompt: 'In one sentence: why take logs of uneven data like video views?',
      model: "Logs squash the huge values and spread out the small ones, so a few hits don't drown out everything else and percentage effects become simple to add.",
      check: 'Mention squashing large values or turning percentage effects into additive ones.',
    },
    detail: {
      mechanics: 'A logarithm answers one question: how many times must I multiply the base, b, to reach the number x? It undoes a power, so if bⁿ = x, then the log of x is n. That\'s the formula below.',
      purpose: 'It turns multiplying into adding, which makes numbers that range from tiny to huge much easier to work with.',
      steps: ['Pick the base: usually 10, 2 or e.', 'Ask how many times the base multiplies to give your number.', 'Remember that the log of a product is the sum of the logs.'],
      choices: ['Base 10 suits everyday scales. Base 2 suits doubling. The natural log, base e, is the default in statistics and machine learning.'],
      practice: ['Taking the log of uneven numbers like revenue before modelling often makes patterns much clearer.'],
    },
  },

  sigma: {
    hook: 'Adding up a shopping receipt',
    oneLiner: 'The symbol Σ just means "add these up".',
    plain: [
      "Σ is the Greek capital letter sigma, and it's shorthand for adding things up. Σ xᵢ means: take every value, x₁, x₂, x₃ and so on, and add them together, like totalling a shopping receipt.",
      "Almost every formula in statistics and machine learning is built from sums. Averages, spreads and error scores all start with one. Once you read Σ as \"add up\", most formulas turn into ordinary sentences.",
    ],
    useWhen: ['You are reading any formula with an average, a total or an error score in it.'],
    watchOut: ['**What sits inside the Σ matters.** Σ xᵢ² means square each value and then add. That is different from adding first and squaring the total.'],
    inWork: "The average is Σ xᵢ ÷ n. In pandas, df['x'].sum() is a Σ, and in SQL it's SUM(x).",
    formulaExplain: {
      sum: 'Add together everything that follows.',
      range: 'Which values to include. i is a counter that runs from 1 up to n, so this means every row.',
      x: 'Each value in turn. x₁ is the first, x₂ is the second, and so on.',
    },
    tryIt: {
      setup: [{ label: 'VALUES', value: 'x = 1, 2, 3, 4', role: 'param' }],
      worked: {
        title: 'Worked example',
        steps: ['Σ xᵢ from i = 1 to 4 means x₁ + x₂ + x₃ + x₄.', 'So 1 + 2 + 3 + 4 = 10.', 'Σ xᵢ² means square each value first, then add.', 'So 1 + 4 + 9 + 16 = 30.'],
        result: 'Σ xᵢ = 10 and Σ xᵢ² = 30',
      },
      yourTurn: {
        prompt: 'Read each sum, then work it out.',
        fields: [
          { label: 'Receipt £2.50, £4, £1.50: Σ xᵢ =', answer: 8 },
          { label: 'Values 1, 2, 3: Σ xᵢ² =', answer: 14 },
        ],
        hints: ['Just add the three prices together.', 'Square each value first: 1, 4 and 9. Then add them.'],
        solution: '2.50 + 4 + 1.50 = 8. 1² + 2² + 3² = 1 + 4 + 9 = 14.',
        success: 'Square-then-add is exactly what happens inside the formulas for spread and for squared error.',
      },
    },
    prove: [
      {
        heading: 'Two rules that make sums easy',
        body: [
          'A number that multiplies every item can come outside the sum. With values 1, 2 and 3, doubling each gives 2 + 4 + 6 = 12, which is the same as 2 × (1 + 2 + 3) = 12.',
          '$ Σ (c × xᵢ) = c × Σ xᵢ',
          'A sum of two things can be split into two sums. Adding up (price + tax) for every item gives the same as adding all the prices, then all the taxes.',
        ],
      },
      {
        heading: 'A famous shortcut',
        body: [
          "To add 1 + 2 + … + 100, pair the first with the last: 1 + 100 = 101. Then 2 + 99 = 101, and so on. There are 50 pairs, so the total is 50 × 101 = 5,050.",
          'The same trick works for any n:',
          '$ 1 + 2 + … + n = n × (n + 1) ÷ 2',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'READ IT',
        q: 'What does (1/n) Σ xᵢ work out?',
        options: ['The total of all the values', 'The mean (average) of the values', 'The biggest value', 'How spread out the values are'],
        answer: 1,
        why: 'Σ xᵢ adds up all the values, and multiplying by 1/n divides that total by how many there are. That is the mean.',
      },
    ],
    explain: {
      prompt: 'Read this aloud as a sentence: (1/n) Σ (yᵢ − ŷᵢ)²',
      model: 'For each row, take the gap between the real value and the prediction, square it, add up all those squares, and divide by the number of rows. That is the mean squared error.',
      check: 'Gap, square, add up, divide by n.',
    },
    detail: {
      mechanics: 'Σ means "add these up". The bits below and above it say which items to include, starting at i = 1 and going up to n. Each item in turn is called xᵢ. That\'s the formula below.',
      purpose: 'It is a short way to write a sum over lots of values.',
      steps: ['Read where the counter starts and stops.', 'Work out what goes inside for each value of the counter.', 'Add everything up.'],
      choices: ['The capital Greek letter Π works the same way but means "multiply these together".'],
      practice: ['In Python, Σ is `sum(...)`. In pandas it is `.sum()`, and in SQL it is `SUM(x)`.'],
    },
  },

  'counting-sets': {
    hook: 'How many pizzas a 10-topping menu allows',
    oneLiner: 'Counting possibilities without having to list them all.',
    plain: [
      'A pizza place offers 10 toppings, and each one is either on or off. That gives 2 choices for the first topping, times 2 for the second, and so on. That makes 2¹⁰ = 1,024 possible pizzas. Counting rules give you numbers like this without writing out every option.',
      "Sometimes order matters and sometimes it doesn't. A playlist of 3 songs in a set order is different from the same 3 songs shuffled. A hand of cards is the same hand in any order. Many probabilities are simply the number of ways something can happen divided by the number of things that could happen.",
    ],
    useWhen: ['You want to know how many combinations of settings, test versions or features there are.', 'You want a simple probability by counting outcomes.'],
    watchOut: [
      '**Check whether order matters.** Picking 3 songs in order gives 6 times as many options as picking any 3.',
      '**The numbers grow very fast.** Trying 5 values for each of 5 settings is already 3,125 combinations.',
    ],
    notWhen: ["The outcomes aren't equally likely. Then counting alone won't give you the probability."],
    inWork: 'Settings grids for tuning models, tests with many versions and combinations of features all grow this way.',
    tryIt: {
      setup: [
        { label: 'TOPPINGS', value: '10' },
        { label: 'SONGS', value: '5' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['Choose 2 toppings out of 4 when order doesn\'t matter. In order, there are 4 × 3 = 12 ways to pick.', 'But each pair has been counted twice (ham then olives, olives then ham), so divide by 2 × 1. That gives 6 pizzas.', 'When order does matter, don\'t divide. Ordering 3 songs: 3 choices for first, 2 for second, 1 for last, so 3 × 2 × 1 = 6 orders.'],
        result: '6 two-topping pizzas from 4, and 6 orders of 3 songs',
      },
      yourTurn: {
        prompt: 'Two counting questions.',
        fields: [
          { label: 'Pizzas with exactly 3 of the 10 toppings =', answer: 120 },
          { label: 'Ways to order 5 songs in a playlist =', answer: 120 },
        ],
        hints: ['In order: 10 × 9 × 8. Each group of 3 gets counted 3 × 2 × 1 times, so divide by that.', 'Order matters here: 5 × 4 × 3 × 2 × 1.'],
        solution: 'Pizzas: 720 ÷ 6 = 120. Playlists: 5 × 4 × 3 × 2 × 1 = 120.',
        success: 'The answers match by coincidence. One counts groups where order doesn\'t matter, and the other counts orderings.',
      },
    },
    prove: [
      {
        heading: "Counting people who are in either group",
        body: [
          '600 people watched a drama and 400 watched a comedy. If you add them, you get 1,000. But 150 watched both, and they have been counted twice.',
          'Take them off once: 600 + 400 − 150 = 850 people watched at least one.',
          '$ |A or B| = |A| + |B| − |A and B|',
          'Here |A| means the number of people in group A.',
        ],
      },
      {
        heading: 'Multiplying choices',
        body: ['If you have 3 shirts and 2 pairs of trousers, each shirt can go with each pair. That gives 3 × 2 = 6 outfits. Independent choices always multiply like this.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'ESTIMATE',
        q: 'You try 4 values for each of 6 model settings, in every combination. How many models is that?',
        options: ['24', '4⁶ = 4,096', '6⁴ = 1,296', '4 + 6 = 10'],
        answer: 1,
        why: 'Each setting multiplies the options by 4, six times over: 4 × 4 × 4 × 4 × 4 × 4 = 4,096. That is why people often try random combinations instead of all of them.',
      },
    ],
    explain: {
      prompt: 'In one sentence: when does order matter when you count?',
      model: 'Order matters when the same items in a different order count as a different outcome, like a playlist, but not when only the group matters, like a hand of cards.',
      check: 'Contrast a sequence with a group.',
    },
    detail: {
      mechanics: 'If one choice has a options and a second has b options, together there are a × b. When you count people in either of two groups, add the groups and take off the overlap once, so nobody is counted twice.',
      purpose: 'It counts possibilities and overlaps, so you can work out probabilities and audience sizes.',
      steps: ['Say clearly what you are counting.', 'Multiply the number of options for independent choices.', 'For "either group", add the groups and subtract the people in both.'],
      tradeoffs: ['Forgetting the overlap makes reach look bigger than it is.'],
      practice: ['In SQL, `COUNT(DISTINCT user_id)` counts each person once. `UNION` removes duplicates, but `UNION ALL` keeps them.'],
    },
  },

  distance: {
    hook: 'As the crow flies, versus walking the streets',
    oneLiner: 'Different ways to measure how far apart two things are.',
    plain: [
      "Two points on a city map can be 5 blocks apart as the crow flies but 7 blocks apart if you have to walk along the streets. Both are fair answers. The first is straight-line distance, and the second adds up the gaps along each street.",
      'The straight-line version squares the gaps before adding them, and squaring makes big gaps count much more than small ones. That same choice explains the difference between two common error scores in machine learning, MSE and MAE.',
    ],
    useWhen: ['You want to compare customers or titles by their features, for example to find similar ones.', 'You are choosing an error score and need to decide how much big mistakes should count.'],
    watchOut: [
      "**Put features on the same scale first.** A feature measured in thousands, like income, will swamp one measured in single digits, like a rating.",
      '**One huge gap can dominate.** Because gaps are squared, a single outlier can decide the whole distance.',
    ],
    notWhen: ['The features are categories, like genre. Then measure how many of them match instead.'],
    inWork: 'Finding similar customers, grouping titles and recommending "more like this" all start with a distance.',
    formulaExplain: {
      sq: 'Square the gap in each direction, then add them. This comes from Pythagoras.',
      root: 'Taking the square root turns the total back into a distance.',
      d: 'The straight-line distance. The walking-the-streets version just adds the gaps without squaring.',
    },
    tryIt: {
      setup: [{ label: 'POINTS', value: '(1, 2) and (4, 6)', role: 'param' }],
      worked: {
        title: 'Worked example',
        steps: ['The gaps are 4 − 1 = 3 across and 6 − 2 = 4 up.', 'Straight line: square them, add them, then take the square root. √(9 + 16) = √25 = 5.', 'Along the streets: just add the gaps. 3 + 4 = 7.'],
        result: 'straight line 5, along the streets 7',
      },
      yourTurn: {
        prompt: 'Now from (0, 0) to (6, 8).',
        fields: [
          { label: 'Straight-line distance =', answer: 10 },
          { label: 'Along-the-streets distance =', answer: 14 },
        ],
        hints: ['Square the gaps: 36 and 64. Add them and take the square root.', 'Add the two gaps: 6 + 8.'],
        solution: 'Straight line: √(36 + 64) = √100 = 10. Along the streets: 6 + 8 = 14.',
        success: 'Same two points, two honest answers. Which one fits depends on how things can really move or differ.',
      },
    },
    prove: [
      {
        heading: 'Why squaring gives the straight line',
        body: [
          'The gap across and the gap up form two sides of a right-angled triangle. The straight line between the points is the longest side.',
          'Pythagoras says the longest side squared equals the other two sides squared and added. With gaps of 3 and 4, that is 9 + 16 = 25, so the distance is √25 = 5.',
          '$ d = √(Δx² + Δy²)',
          'Here Δx is the gap across and Δy is the gap up.',
        ],
      },
      {
        heading: 'More than two features',
        body: ['With more features, keep adding one squared gap for each feature. Comparing two customers on age, tenure and spend means three squared gaps added together before taking the square root.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'CHOOSE',
        q: 'Your forecast sometimes misses by a lot, and those big misses are what really hurt. Which error score reflects that best?',
        options: ['MAE, the average size of the misses', 'RMSE, which squares the misses before averaging', 'The number of forecasts that missed at all', 'The median miss'],
        answer: 1,
        why: 'Squaring makes big misses count far more than small ones, so RMSE punishes them. MAE treats every pound of error the same.',
      },
    ],
    explain: {
      prompt: 'In one sentence: why does squaring make big gaps matter more?',
      model: 'A squared number grows much faster than the gap itself, so a gap of 10 counts as 100 while a gap of 1 counts as just 1.',
      check: 'Use a number example, or say that squares grow faster than the gaps.',
    },
    detail: {
      mechanics: 'To measure the straight-line distance between two points, square the gap in each direction, add those squares, and take the square root to get back to normal units. That\'s the formula below.',
      purpose: 'It puts a single number on how different two things are.',
      steps: ['Find the gap for each feature.', 'Square each gap so negative gaps don\'t cancel out positive ones.', 'Add up the squares.', 'Take the square root.'],
      choices: ['Straight-line distance squares the gaps. Along-the-streets distance adds their sizes. Cosine similarity ignores size and only compares direction, which suits text and taste profiles.'],
      practice: ['Rescale features before measuring distance, for example with `StandardScaler` in scikit-learn.'],
    },
  },
};
