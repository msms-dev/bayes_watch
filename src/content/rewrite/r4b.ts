import type { Rewrite } from './types.ts';

/** Layer 4B: calculus, rewritten in the app's voice (docs/voice.md). */
export const r4b: Record<string, Rewrite> = {
  derivatives: {
    hook: 'A speedometer reading at one instant',
    oneLiner: 'The slope at a single point, like a speedometer reading.',
    plain: [
      "On a car journey, your average speed is distance divided by time. But the speedometer shows your speed right now, at this instant. A derivative is that instant reading for any curve: how fast the output is changing at one exact point.",
      "In machine learning, the derivative of the error with respect to one setting tells you two things. Which way to nudge that setting to reduce the error, and how strongly the error responds.",
    ],
    useWhen: ['You are training any model that learns by following slopes.', 'You want to know how much the output changes for one extra unit of input, at a particular point.'],
    watchOut: ['**Sharp corners have no single slope.** The shape |x| has a point at zero where the slope jumps from −1 to 1.'],
    notWhen: ['The input is a category. There is no such thing as a tiny change in genre.'],
    inWork: 'PyTorch, and the gradients inside XGBoost, work out derivatives for you automatically.',
    formulaExplain: {
      rise: 'How much the output changes over a small step.',
      h: 'The size of that small step in the input.',
      lim: '"lim" means: make the step smaller and smaller. The average slope over the step becomes the slope at the point.',
      d: 'The derivative: how fast the output is changing at this exact point.',
    },
    tryIt: {
      setup: [{ label: 'RULE', value: 'the slope of xⁿ is n × xⁿ⁻¹', role: 'op' }],
      worked: {
        title: 'Worked example',
        steps: ['The power rule: bring the power down in front, then lower the power by 1. So x² has slope 2x.', 'At x = 3, the slope of x² is 2 × 3 = 6.', 'A number in front just comes along for the ride. 2x³ has slope 2 × 3x² = 6x², which at x = 1 is 6.', 'A straight line like 7x has the same slope everywhere: 7.'],
        result: 'slope 6 for x² at 3, 6 for 2x³ at 1, and 7 for 7x',
      },
      yourTurn: {
        prompt: 'Use the power rule.',
        fields: [
          { label: 'f(x) = 3x² at x = 2: slope =', answer: 12, role: 'gradient' },
          { label: 'f(x) = 5x at any x: slope =', answer: 5, role: 'gradient' },
        ],
        hints: ['The slope of 3x² is 3 × 2x = 6x. Put in x = 2.', 'A straight line has the same slope everywhere: the number in front of x.'],
        solution: 'The slope of 3x² is 6x, which is 12 at x = 2. The slope of 5x is always 5.',
        success: 'A straight line has one slope everywhere. A curve has a different slope at every point.',
      },
    },
    prove: [
      {
        heading: 'Watching the slope settle',
        body: [
          'Take the curve x² at x = 3, where the value is 9. Step to 3.1: the value is 9.61, so the slope over that step is 0.61 ÷ 0.1 = 6.1.',
          'Step to 3.01: the value is 9.0601, so the slope is 6.01. Step to 3.001 and it is 6.001.',
          'As the step shrinks, the slope settles on 6, which is 2 × 3. That is where the power rule comes from.',
        ],
      },
      {
        heading: 'Finding the bottom of a curve',
        body: ['At the very bottom of a smooth curve, the slope is zero. For (x − 3)² + 1, the slope is 2(x − 3), which is zero when x = 3. So the bottom is at x = 3. Model training uses the same idea, with many settings at once.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'READ IT',
        q: 'The derivative of the error with respect to a model setting is 0. What does that mean?',
        options: ['The setting itself is zero', "You're at a flat point, such as the bottom of a valley", 'The error is zero', 'Training has failed'],
        answer: 1,
        why: "A slope of zero means a small change in the setting doesn't change the error. That happens at the bottom of a valley, the top of a hill, or a flat stretch.",
      },
    ],
    explain: {
      prompt: 'In one sentence: what does a derivative tell you?',
      model: 'It tells you how quickly the output changes in response to a tiny change in the input, at one exact point.',
      check: 'The rate of change right now.',
    },
    detail: {
      mechanics: 'Take a tiny step, h, measure how much the output rises, and divide by the step. Then make the step smaller and smaller. The value it settles on is the slope at that exact point. That\'s the formula below.',
      purpose: 'It measures how fast something is changing at one instant.',
      steps: ['Pick a point.', 'Work out the rise over a small step, divided by the step.', 'Shrink the step and see what number the answer settles on.'],
      choices: ['Use rules like the power rule for exact answers, or estimate it with a very small step.'],
      tradeoffs: ['Estimating with a small step is easy, but steps that are too tiny run into rounding errors.'],
      practice: ['Model training uses derivatives to work out which way is downhill for every setting.'],
    },
  },

  gradient: {
    hook: 'The slope in each direction on a hillside',
    oneLiner: 'The slope in every direction at once: an arrow pointing uphill.',
    plain: [
      "Stand on a hillside. The ground slopes one amount if you face north and another amount if you face east. A model with many settings is the same. Each setting has its own slope, called its partial derivative: how the error changes if you nudge just that one setting and leave the rest alone.",
      "Put all those slopes together in a list and you have the gradient. It points in the direction where the error rises fastest. Gradient descent steps the opposite way, downhill.",
    ],
    useWhen: ['You are training any model with many settings.', 'You want to know which input moves the output most at a given point.'],
    watchOut: [
      '**Features on very different scales make the gradient lopsided,** so steps zig-zag instead of heading straight downhill.',
      '**In deep networks, gradients can become tiny or huge,** which slows learning or breaks it.',
    ],
    notWhen: ["The error has no smooth slope, as with the splits inside a decision tree."],
    inWork: 'Every training step of a neural network uses the gradient.',
    formulaExplain: {
      p: "One slope: how the error changes if only setting i moves and every other setting stays still. The symbol ∂ is a curly d that means \"this one only\".",
      g: 'The gradient, ∇L: all the slopes together, forming an arrow that points straight uphill.',
    },
    tryIt: {
      setup: [{ label: 'LOSS', value: 'L = w₁² + 3w₂²' }],
      worked: {
        title: 'Worked example',
        steps: ['Treat w₂ as fixed and find the slope for w₁. The slope of w₁² is 2w₁.', 'Treat w₁ as fixed and find the slope for w₂. The slope of 3w₂² is 6w₂.', 'At the point (1, 1), the slopes are 2 × 1 = 2 and 6 × 1 = 6.', 'So the gradient there is (2, 6).'],
        result: 'gradient (2, 6) at the point (1, 1)',
      },
      yourTurn: {
        prompt: 'Same error, now at the point (2, −1).',
        fields: [
          { label: '∂L/∂w₁ =', answer: 4, role: 'param' },
          { label: '∂L/∂w₂ =', answer: -6, role: 'param' },
        ],
        hints: ['2 × w₁, with w₁ = 2.', '6 × w₂, with w₂ = −1.'],
        solution: 'The gradient is (4, −6). Gradient descent would step the opposite way, towards (−4, +6), scaled by the learning rate.',
        success: 'The w₂ slope is steeper, so that setting gets the bigger nudge.',
      },
    },
    prove: [
      {
        heading: 'Why it points uphill',
        body: [
          'Walk a short distance in some direction. The amount the error rises is the dot product of the gradient with your direction.',
          'A dot product is biggest when the two arrows point the same way. So walking along the gradient gives the steepest climb, and walking the opposite way gives the steepest descent.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'DIRECTION',
        q: 'To reduce the error, which way should you step?',
        options: ['Along the gradient', 'Opposite to the gradient', 'At right angles to the gradient', 'In whichever direction has the biggest single slope'],
        answer: 1,
        why: 'The gradient points uphill, towards more error, so you step the other way.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what is the gradient?',
      model: 'It is the list of slopes for every setting, which together point in the direction the error rises fastest.',
      check: 'All the slopes, pointing uphill.',
    },
    detail: {
      mechanics: 'A partial derivative is the slope when you nudge one setting and hold all the others still. Listing all of them gives the gradient, an arrow that points uphill. That\'s the formula below.',
      purpose: 'It tells a model how each setting affects its error.',
      steps: ['Nudge one setting and hold the rest still.', 'See how much the error changes.', 'Do this for every setting and list the slopes.'],
      tradeoffs: ['In deep networks, gradients can shrink to almost nothing or blow up, which slows or breaks learning.'],
      practice: ['Libraries work out gradients for millions of settings automatically, using the chain rule.'],
    },
  },

  'chain-rule': {
    notWhen: [],
    hook: 'Gears turning gears',
    oneLiner: 'When one thing drives another through a middle step, multiply the rates.',
    plain: [
      "Gear A turns 3 times for every turn of gear B, and gear B turns 2 times for every turn of gear C. So gear A turns 3 × 2 = 6 times for every turn of C. The chain rule says the same thing about functions inside functions: multiply the rates along the chain.",
      "A neural network is a long chain of functions, one layer feeding the next. The chain rule is how the blame for an error gets passed backwards through every layer, which is called backpropagation.",
    ],
    useWhen: ['You want the slope of anything built from steps or layers.', 'You want to understand backpropagation, and why gradients sometimes vanish.'],
    watchOut: ['**Long chains of small numbers shrink to almost nothing.** Multiply 0.5 by itself 20 times and you get about 0.000001. That is why gradients can vanish in deep networks.'],
    inWork: 'In PyTorch, `loss.backward()` applies the chain rule through the whole network.',
    formulaExplain: {
      inner: 'The inner gear: how fast the middle step, u, changes as x changes.',
      outer: 'The outer gear: how fast the output, y, changes as u changes.',
      times: 'A change passes through each link, so the rates multiply.',
      total: 'How fast y changes as x changes, through the whole chain.',
    },
    tryIt: {
      setup: [{ label: 'FUNCTION', value: 'y = (x² + 1)²' }],
      worked: {
        title: 'Worked example',
        steps: ['Take y = (3x + 1)² at x = 1. Call the inside u = 3x + 1, so y = u².', 'Inner rate: u = 3x + 1 changes 3 for every 1 that x changes, so du/dx = 3.', 'Outer rate: the slope of u² is 2u. At x = 1, u = 4, so dy/du = 8.', 'Multiply the rates: dy/dx = 8 × 3 = 24.'],
        result: 'slope 24 at x = 1',
      },
      yourTurn: {
        prompt: 'Now y = (x² + 1)² at x = 1. The inside is u = x² + 1, and y = u².',
        fields: [
          { label: 'du/dx = 2x =', answer: 2, role: 'hyper' },
          { label: 'dy/dx = 2u × 2x =', answer: 8, role: 'gradient' },
        ],
        hints: ['Put x = 1 into 2x.', 'At x = 1, u = 1 + 1 = 2. So 2u = 4. Multiply by the inner rate, 2.'],
        solution: 'du/dx = 2. dy/du = 2u = 4. Multiply: dy/dx = 4 × 2 = 8.',
        success: 'Backpropagation just repeats this, link by link, from the error back to every setting.',
      },
    },
    prove: [
      {
        heading: 'Why the rates multiply',
        body: [
          'Nudge x by a small amount, say 0.01. With du/dx = 3, u moves by about 3 × 0.01 = 0.03.',
          'With dy/du = 8, a change of 0.03 in u moves y by about 8 × 0.03 = 0.24.',
          'So y moved 0.24 for a 0.01 nudge in x, a rate of 24. That is exactly 8 × 3.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'WHY',
        q: 'Why do gradients "vanish" in very deep networks?',
        options: ['There is too much training data', 'Multiplying many small rates along the chain gives a tiny result', 'The learning rate is set to zero', 'The weights grow too large'],
        answer: 1,
        why: 'The chain rule multiplies one rate per layer. Many rates below 1 multiplied together shrink towards zero, so the early layers barely learn.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what does the chain rule say?',
      model: 'The rate of change through a chain of steps is the rates of each step multiplied together.',
      check: 'Multiply the rates.',
    },
    detail: {
      mechanics: 'When one thing drives another through a middle step, multiply the rates. The inner rate, du/dx, times the outer rate, dy/du, gives the rate from start to end, dy/dx. That\'s the formula below.',
      purpose: 'It works out how a change ripples through a chain of steps.',
      steps: ['Break the calculation into steps.', 'Find the rate of each step.', 'Multiply the rates together.'],
      tradeoffs: ['Long chains of small rates shrink to almost nothing, which is the vanishing gradient problem.'],
      practice: ['Backpropagation is the chain rule applied layer by layer, from the error back to every weight.'],
    },
  },

  convexity: {
    hook: 'A bowl has one bottom, an egg box has many',
    oneLiner: 'A bowl has one lowest point. An egg box has many.',
    plain: [
      "Drop a marble into a bowl and it always rolls to the same lowest point, wherever you drop it. A loss shaped like a bowl is called convex. Linear and logistic regression have losses like this, so training always finds the best possible answer.",
      "Neural networks have bumpy losses, more like an egg box, with many dips and flat stretches. Training finds a good dip rather than the best one. In practice that works surprisingly well.",
    ],
    useWhen: ['You want to understand why some models train reliably and others need more care.'],
    watchOut: ['**Flat stretches slow training down.** In big models, these are a bigger problem than getting stuck in a bad dip.'],
    notWhen: ["You're working with neural networks, whose losses aren't bowl-shaped, so the guarantee doesn't apply."],
    inWork: 'This is why logistic regression gives the same answer every run, while a neural network can vary with its random starting point.',
    prove: [
      {
        heading: 'What makes a bowl a bowl',
        body: [
          "Pick any two points on a bowl-shaped curve and join them with a straight line. The line always sits on or above the curve. That is the definition of convex.",
          'For a curve like x², you can check it: between x = −1 and x = 1, the line sits at height 1, while the curve dips down to 0 in the middle.',
        ],
      },
      {
        heading: 'Why there is only one bottom',
        body: ["Suppose a bowl had a small dip that wasn't the lowest point. A straight line from that dip to the true bottom would have to pass below the curve somewhere, which a bowl doesn't allow. So any bottom you reach on a bowl is the bottom."],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'WHY',
        q: 'Why does logistic regression find the same weights every time you train it?',
        options: ['Because it is a small model', 'Because its loss is bowl-shaped, with a single lowest point', 'Because it ignores the random starting point', 'Because it always uses the same training data'],
        answer: 1,
        why: 'With one bottom to the bowl, every downhill route ends in the same place, wherever it starts.',
      },
    ],
    explain: {
      prompt: 'In one sentence: why is a bowl-shaped loss good news?',
      model: 'It has a single lowest point, so any downhill path reaches the best possible answer.',
      check: 'One lowest point.',
    },
    detail: {
      mechanics: 'A convex loss is shaped like a bowl, so every downhill path reaches the single lowest point. A non-convex loss is like an egg box, with many dips where training can settle.',
      purpose: 'It tells you whether training will reliably find the best answer.',
      choices: ['Bowl-shaped: linear regression, logistic regression and support vector machines.', 'Egg-box shaped: neural networks, k-means and mixture models.'],
      tradeoffs: ['Bowl-shaped models are reliable but less flexible. Egg-box models can learn far more complex patterns, but their result depends on where they start.'],
      evaluate: ['For egg-box models, train several times with different random starts and compare the results.'],
      practice: ['In deep learning, most dips are good enough, and wide, flat dips tend to work better on new data.'],
    },
  },

  'gradient-descent': {
    hook: 'Walking downhill in fog, choosing your stride',
    oneLiner: 'How a model finds its best settings: feel the slope, step downhill, repeat.',
    plain: [
      "Imagine walking down a hill in thick fog. You can't see the bottom, but you can feel which way the ground slopes under your feet. So you take a step downhill, feel again, and take another step. Gradient descent trains models the same way.",
      "The model starts with a guess for its settings and measures how wrong it is, called the loss. It works out which direction makes it less wrong, then nudges its settings a small step that way. After thousands of repeats, the steps stop helping, because it has reached the bottom of the valley. The size of each step is set by the learning rate.",
    ],
    useWhen: ['The loss is smooth, so it has a slope everywhere.', "There are too many settings to solve directly, as in neural networks.", "The data is too big to use all at once, so the model learns from small batches."],
    watchOut: [
      '**A learning rate that is too big overshoots the valley,** and the loss explodes.',
      '**A learning rate that is too small makes training crawl.**',
      '**Features on very different scales stretch the valley,** so the steps zig-zag.',
      "**On bumpy losses, you can settle in a dip that isn't the lowest.**",
    ],
    notWhen: ['A direct formula exists and the data is small, as with ordinary least squares.', 'There is no slope to follow. Decision trees choose splits by searching instead.'],
    inWork: 'When you train logistic regression, gradient boosting or a neural network, this is what happens inside `.fit()`.',
    formulaExplain: {
      w: "Where you are: your current guess for one of the model's settings, called a weight. Every step moves it.",
      eta: 'η (eta), the learning rate: how big a stride you take. Too big and you overshoot. Too small and you crawl.',
      slope: 'The slope of the loss where you stand: how much worse things get if w increases a little.',
      minus: 'Subtracting means you step against the slope, downhill, towards a lower loss.',
    },
    tryIt: {
      setup: [
        { label: 'LOSS', value: '(w − 3)²' },
        { label: 'START', value: 'w = 0', role: 'param' },
        { label: 'STEP SIZE', value: 'η = 0.1', role: 'hyper' },
      ],
      note: 'The slope of this loss at any point is 2 × (w − 3). Prove it shows where that comes from.',
      worked: {
        title: 'Step 1, worked',
        steps: ['Find the slope at w = 0: 2 × (0 − 3) = −6. Negative means downhill is to the right.', 'Size the step: learning rate × slope = 0.1 × (−6) = −0.6.', 'Move against the slope: 0 − (−0.6) = 0.6.'],
        result: 'w moves from 0 to 0.6, and the loss falls from 9.00 to 5.76',
      },
      yourTurn: {
        prompt: "You're now at w = 0.6. Work out the next step.",
        fields: [
          { label: 'slope = 2 × (0.6 − 3) =', answer: -4.8, role: 'gradient' },
          { label: 'new w = 0.6 − 0.1 × slope =', answer: 1.08, role: 'param' },
        ],
        hints: ['Work out the bracket first: 0.6 − 3 = −2.4. Then double it. It should be negative, because downhill is still to the right.', 'The step is 0.1 × (−4.8) = −0.48. Subtracting a negative moves w up: 0.6 + 0.48.'],
        solution: 'Slope = 2 × (−2.4) = −4.8. New w = 0.6 − 0.1 × (−4.8) = 0.6 + 0.48 = 1.08.',
        success: "w moves from 0.6 to 1.08. This step, 0.48, was smaller than the last one, 0.6, because the slope flattens as you get near the bottom. That's why gradient descent slows down on its own.",
      },
    },
    prove: [
      {
        heading: 'Where the slope 2(w − 3) comes from',
        body: [
          'The loss is (w − 3)². Multiply it out: w² − 6w + 9.',
          'Using the power rule, the slope of w² is 2w, the slope of −6w is −6, and a plain number like 9 has no slope. So the slope is 2w − 6, which is 2(w − 3).',
          'Check it at w = 0: 2 × (0 − 3) = −6, which matches the worked example.',
        ],
      },
      {
        heading: 'Why the steps shrink on their own',
        body: [
          'At w = 0 you were 3 away from the bottom. After one step, at 0.6, you were 2.4 away. After two steps, at 1.08, you were 1.92 away.',
          'Each step multiplies the distance left by 0.8, which is 1 − 2 × 0.1. Each step closes 20% of the remaining gap.',
          'With a much bigger learning rate, like 1.5, that multiplier becomes 1 − 3 = −2. The distance doubles each step and flips sides, so you shoot off instead of settling.',
        ],
      },
      {
        heading: 'With many settings',
        body: ['Real models have thousands or millions of settings. The gradient lists the slope for every one, and each step moves all of them at once. Using a small random batch of data to estimate the slopes, rather than all the data, makes each step much cheaper but a little noisier.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'SPOT THE PROBLEM',
        q: 'Your training loss jumps up after a few steps and then shows NaN, meaning "not a number". What is the most likely cause?',
        options: ['The learning rate is too small', 'The learning rate is too big', 'There are too few features', 'The model has already finished training'],
        answer: 1,
        why: 'Each step overshoots the valley by more than the last, so the loss keeps growing until the numbers get too big for the computer. Lower the learning rate, or rescale your features.',
      },
      {
        kind: 'mcq',
        label: 'FILL THE GAP',
        q: 'new w = w − ? × slope. What belongs in the gap?',
        options: ['η, the learning rate', 'λ, the regularisation strength', 'n, the number of data points', 'σ, the standard deviation'],
        answer: 0,
        why: 'The learning rate, η, turns the slope into a step size. λ belongs to regularisation, which adds a penalty to the loss itself.',
      },
      {
        kind: 'mcq',
        label: 'WHY',
        q: 'Why do the steps get smaller near the bottom, even with a fixed learning rate?',
        options: ['The learning rate shrinks automatically', 'The slope gets closer to zero', 'The loss function changes shape', 'The model runs out of data'],
        answer: 1,
        why: 'Each step is the learning rate times the slope, and the slope flattens towards zero near the bottom.',
      },
    ],
    explain: {
      prompt: 'In one sentence: why do the steps get smaller near the bottom?',
      model: 'Each step is the learning rate times the slope, and the slope flattens towards zero near the bottom, so the steps shrink on their own.',
      check: 'Check that yours mentions the slope getting smaller. "It gets closer" on its own misses why.',
    },
    detail: {
      mechanics: 'From where you are, measure the slope of the loss, then take a step of size η, the learning rate, in the opposite direction. That\'s the formula below. Repeat until the loss stops falling.',
      purpose: 'It is the general method models use to find their best settings.',
      steps: ['Start with random or zero settings.', 'Work out the slope of the loss for every setting.', 'Step each setting against its slope, scaled by the learning rate.', 'Repeat until the loss stops improving.'],
      choices: ['You can use all the data for each step, one example at a time, or small batches, which is the usual choice.'],
      tradeoffs: ['A big learning rate moves fast but can overshoot. A small one is steady but slow.'],
      evaluate: ['Plot the loss after each step. It should fall smoothly and then level off.'],
      practice: ['Rescale your features first so the steps head straight downhill. Many setups also shrink the learning rate as training goes on.'],
    },
  },

  integrals: {
    hook: 'Adding up a rate to get a total',
    oneLiner: 'Adding up infinitely many thin slices.',
    plain: [
      "A new title gets 20 views an hour for 3 hours, which is 60 views. On a graph of views per hour, that total is the area of a rectangle 3 wide and 20 high. When the rate changes over time, the total is still the area under the curve. An integral is the exact way of working that out, by adding up thinner and thinner slices.",
      "In probability, integrating a smooth curve over a range gives the chance of landing in that range.",
    ],
    useWhen: ['You want a total from a rate, a probability from a smooth curve, or an area such as AUC.'],
    watchOut: ['**Most real integrals are worked out by computer,** by adding up many thin slices.'],
    notWhen: ['Your data comes in separate steps. Use a plain sum instead.'],
    inWork: 'AUC is literally the area under the ROC curve.',
    formulaExplain: {
      r: 'The rate at each moment, such as views per hour.',
      dt: 'A very thin slice of time. Rate × slice gives the amount in that slice.',
      int: 'The ∫ sign means: add up every slice. The result is the area under the rate curve.',
      t: 'The total amount. For straight-line pieces, rectangles and triangles do the job.',
    },
    tryIt: {
      setup: [
        { label: 'RATE', value: '20 per hour', role: 'hyper' },
        { label: 'TIME', value: '3 hours', role: 'gradient' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['A steady 20 views an hour for 3 hours is a rectangle: 20 × 3 = 60 views.', 'A rate that rises steadily from 0 to 40 over 2 hours is a triangle: ½ × 2 × 40 = 40 views.', 'If one stretch is followed by another, add their areas.'],
        result: '60 views from the rectangle, 40 from the triangle',
      },
      yourTurn: {
        prompt: 'Two launch curves. A: views per hour rise steadily from 0 to 100 over 4 hours. B: 30 views an hour for 2 hours, then 50 an hour for 3 hours.',
        fields: [
          { label: 'total for A =', answer: 200, role: 'param' },
          { label: 'total for B =', answer: 210, role: 'param' },
        ],
        hints: ['A triangle: ½ × 4 × 100.', 'Two rectangles: 30 × 2 plus 50 × 3.'],
        solution: 'A: ½ × 4 × 100 = 200. B: 60 + 150 = 210.',
        success: 'Totals are areas under rates. AUC is the same idea.',
      },
    },
    prove: [
      {
        heading: 'Integrals undo slopes',
        body: [
          'The slope of x³ is 3x². Going the other way, the area under 3x² from 0 to 2 is x³ at 2 minus x³ at 0: 8 − 0 = 8.',
          'This link, that adding up slices undoes finding slopes, is what makes exact integrals possible.',
        ],
      },
      {
        heading: 'Probability as area',
        body: ['Support tickets arrive at 2 an hour. The chance the next one comes within an hour is the area under the waiting-time curve from 0 to 1. That works out to 1 − e⁻² ≈ 0.86.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'Integrate a probability curve over its whole range. What do you get?',
        options: ['0', '1', 'The average value', 'Infinity'],
        answer: 1,
        why: 'Something has to happen, so the total chance across every possible value is always 1.',
      },
    ],
    explain: {
      prompt: 'In one sentence: how does an integral relate to rectangles?',
      model: 'It is what you get by adding up thinner and thinner rectangles under a curve, until the total stops changing.',
      check: 'Thin rectangles, added up.',
    },
    detail: {
      mechanics: 'Multiply the rate at each moment by a very thin slice of time, and add up every slice. That\'s the formula below. The result is the area under the rate curve.',
      purpose: 'It turns rates into totals, and smooth probability curves into chances.',
      steps: ['Identify the rate curve and the range you care about.', 'Cut the range into thin slices.', 'Add up rate × width for every slice.'],
      choices: ['When the curve has a formula, you can get an exact answer. For data, add up thin slices, for example with the trapezoid rule.'],
      tradeoffs: ['Adding up slices is approximate, but thinner slices make it more accurate.'],
      practice: ['In NumPy, `np.trapz(rates, times)` adds up the area under a curve of data points.'],
    },
  },
};
