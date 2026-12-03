import type { Concept } from '../../engine/types.ts';

type Full = Partial<Concept>;

export const calculus: Record<string, Full> = {
  'gradient-descent': {
    oneLiner: 'How a model finds its best settings: feel the slope, step downhill, repeat.',
    prereqs: ['slope', 'derivatives', 'loss-functions'],
    visual: 'bowl',
    playground: 'gradient-descent',
    minutes: 15,
    aliases: ['SGD', 'learning rate', 'optimiser', 'training', '.fit()'],
    plain: [
      'A model starts with a guess for its settings and measures how wrong it is (the loss). It works out which direction makes it less wrong (the slope), then nudges its settings a small step that way.',
      'Repeat thousands of times, and the steps stop helping once you reach the bottom of the valley.',
    ],
    formula: {
      tokens: [
        { text: 'w', role: 'param', part: 'w' },
        { text: 'new', role: 'param', part: 'w', sub: true },
        { text: ' = ', role: 'plain' },
        { text: 'w', role: 'param', part: 'w' },
        { text: ' − ', role: 'op', part: 'minus' },
        { text: 'η', role: 'hyper', part: 'eta' },
        { text: ' × ', role: 'plain' },
        { text: '∂L/∂w', role: 'gradient', part: 'slope' },
      ],
      parts: [
        { key: 'w', label: 'w · where you are', role: 'param', explain: "Your current guess for one of the model's settings (a weight). Every step moves it." },
        { key: 'eta', label: 'η · step size', role: 'hyper', explain: 'The learning rate: how big a stride you take. Too big and you overshoot; too small and you crawl.' },
        { key: 'slope', label: '∂L/∂w · slope', role: 'gradient', explain: 'The slope of the loss where you stand: how much worse things get if w increases a little.' },
        { key: 'minus', label: '− · go downhill', role: 'op', explain: 'Subtract, so you step against the slope: downhill, towards a lower loss.' },
      ],
    },
    useWhen: [
      'The loss is smooth, so you can measure a slope everywhere.',
      "There are too many settings to solve directly: neural nets, logistic regression, gradient boosting's inner steps.",
      'The data is too big for memory, so you learn from mini-batches.',
    ],
    watchOut: [
      '**Learning rate too big:** you overshoot the valley and the loss explodes.',
      '**Learning rate too small:** training crawls and stops early.',
      '**Unscaled features:** the valley is stretched, so steps zig-zag.',
      "**Bumpy losses:** you can get stuck in a dip that isn't the lowest.",
    ],
    notWhen: [
      'A direct formula exists and the data is small (ordinary least squares).',
      "There's no slope to follow: decision trees pick splits by search.",
    ],
    inWork: 'Every time you train logistic regression, gradient boosting or a neural net, this is what happens inside .fit().',
    tryIt: {
      setup: [
        { label: 'LOSS', value: '(w − 3)²' },
        { label: 'START', value: 'w = 0', role: 'param' },
        { label: 'STEP SIZE', value: 'η = 0.1', role: 'hyper' },
      ],
      note: "The slope of this loss at any point is 2 × (w − 3). You'll see why in Prove it; for now, just use it.",
      worked: {
        title: 'Step 1 · worked',
        steps: [
          'Find the slope: 2 × (0 − 3) = −6. Negative means downhill is to the right.',
          'Size the step: 0.1 × (−6) = −0.6',
          'Move against the slope: 0 − (−0.6) = 0.6',
        ],
        result: 'loss 9.00 → 5.76 · closer to the bottom',
      },
      yourTurn: {
        prompt: "You're now at w = 0.6. Work out the next step.",
        fields: [
          { label: 'slope = 2 × (0.6 − 3) =', answer: -4.8, role: 'gradient' },
          { label: 'new w = 0.6 − 0.1 × slope =', answer: 1.08, role: 'param' },
        ],
        hints: [
          'Work out the bracket first: 0.6 − 3 = −2.4, then double it. The slope should be negative, because downhill is still to the right.',
          'Step = 0.1 × (−4.8) = −0.48. Subtracting a negative moves w up: 0.6 + 0.48.',
        ],
        solution: 'slope = 2 × (−2.4) = −4.8. new w = 0.6 − 0.1 × (−4.8) = 0.6 + 0.48 = 1.08.',
        success: "w moves from 0.6 to 1.08. The step was 0.48, smaller than last time's 0.6, because the slope flattens as you near the bottom. That's why gradient descent slows down on its own.",
      },
    },
    prove: [
      {
        heading: 'Where the slope 2(w − 3) comes from',
        body: [
          'The loss is L(w) = (w − 3)². Expand it:',
          '$ L(w) = w² − 6w + 9',
          'The derivative of w² is 2w, of −6w is −6, and of a constant is 0:',
          '$ dL/dw = 2w − 6 = 2(w − 3)',
        ],
      },
      {
        heading: 'Why the steps shrink on their own',
        body: [
          'Write d = w − 3 for the distance from the bottom. One update gives:',
          '$ w_new − 3 = (w − 3) − η · 2(w − 3) = (1 − 2η)(w − 3)',
          'So the distance is multiplied by r = 1 − 2η every step. With η = 0.1, r = 0.8: each step closes 20% of the remaining gap.',
          'If |r| < 1 the distance shrinks: you converge. If r < 0 you jump to the other side each time (overshooting). If |r| > 1, that is η > 1, the distance grows: you diverge.',
        ],
      },
      {
        heading: 'With many weights',
        body: [
          'Real models have many weights w₁ … wₙ. The gradient ∇L collects every partial derivative into one vector, and the update moves all weights at once:',
          '$ w_new = w − η ∇L(w)',
          'Stochastic gradient descent estimates ∇L from a random mini-batch instead of all the data: noisier steps, but far cheaper ones.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'SPOT THE PROBLEM',
        q: "Your training loss jumps up after a few steps and then shows NaN. What's the most likely cause?",
        options: ['The learning rate is too small', 'The learning rate is too big', 'There are too few features', 'The model has already converged'],
        answer: 1,
        why: 'Each step overshoots the valley by more than the last, so the loss grows until the numbers overflow to NaN. Lower the learning rate, or scale your features.',
      },
      {
        kind: 'mcq',
        label: 'FILL THE GAP',
        q: 'w_new = w − ? × ∂L/∂w. What belongs in the gap?',
        options: ['η · the learning rate', 'λ · regularisation strength', 'n · the number of data points', 'σ · the standard deviation'],
        answer: 0,
        why: 'η, the learning rate, scales the slope into a step. λ belongs to regularisation, which adds a penalty to the loss itself.',
      },
      {
        kind: 'mcq',
        label: 'WHY',
        q: 'Why do gradient descent steps get smaller near the minimum, even with a fixed learning rate?',
        options: ['The learning rate decays automatically', 'The slope gets closer to zero', 'The loss function changes shape', 'The data runs out'],
        answer: 1,
        why: 'Each step is η × slope, and the slope flattens towards zero near the bottom.',
      },
    ],
    explain: {
      prompt: 'In one sentence: why do the steps get smaller near the bottom?',
      model: 'Each step is η × slope, and the slope flattens towards zero near the minimum, so the steps shrink on their own.',
      check: 'Check yours mentions the slope getting smaller. Saying "it gets closer" alone misses the why.',
    },
    code: {
      python: 'w = 0.0\nfor _ in range(100):\n    grad = 2 * (w - 3)      # slope of (w - 3)^2\n    w -= 0.1 * grad         # step downhill',
    },
  },
};
