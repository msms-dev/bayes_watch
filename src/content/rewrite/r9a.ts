import type { Rewrite } from './types.ts';

/** Layer 9, part 1: how neural networks work, rewritten in the app's voice (docs/voice.md). */
export const r9a: Record<string, Rewrite> = {
  perceptron: {
    hook: 'A committee casting weighted votes',
    oneLiner: 'A neuron: weigh the inputs, add them up, decide.',
    plain: [
      "Picture a committee voting on a decision, where some members' votes count for more than others. An artificial neuron works the same way. It multiplies each input by a weight, adds them up, adds a fixed amount called the bias, and then decides what to output.",
      "On its own, a neuron can only draw a single straight line between two groups. Stacking many of them, with bends in between, is what lets neural networks learn complicated patterns.",
    ],
    useWhen: ['You want to understand what every unit in a neural network does.'],
    watchOut: ["**One neuron can't separate groups that need a curved or broken boundary.**"],
    notWhen: [],
    inWork: 'Logistic regression is a single neuron that outputs a probability.',
    formulaExplain: {
      wx: 'w · x: each input times its weight, all added up. These are the weighted votes.',
      b: 'b, the bias: a fixed amount added on, which shifts how easily the neuron fires.',
      f: 'f( ), the activation: it decides the output from the total, for example "1 if positive, else 0".',
      o: "The neuron's output, passed on to the next layer.",
    },
    tryIt: {
      setup: [
        { label: 'WEIGHTS', value: 'w = (0.5, −1)', role: 'gradient' },
        { label: 'BIAS', value: 'b = 0.2', role: 'hyper' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['The input is (1, 1).', 'Weighted votes: 0.5 × 1 + (−1) × 1 = −0.5.', 'Add the bias: −0.5 + 0.2 = −0.3.', 'The rule is "output 1 if the total is above 0, else 0". −0.3 is below 0, so it outputs 0.'],
        result: 'total −0.3, output 0',
      },
      yourTurn: {
        prompt: 'Same neuron, new input x = (2, 1).',
        fields: [
          { label: 'w · x + b =', answer: 0.2, tolerance: 0.001, role: 'gradient' },
          { label: 'step output (1 if > 0, else 0) =', answer: 1, role: 'param' },
        ],
        hints: ['0.5 × 2 + (−1) × 1 + 0.2.', 'Is the total above 0?'],
        solution: '1 − 1 + 0.2 = 0.2. That is above 0, so it outputs 1.',
        success: 'Training adjusts the weights and bias so the neuron fires for the right inputs.',
      },
    },
    prove: [
      {
        heading: 'How it learns',
        body: [
          'Each time the neuron gets an example wrong, nudge its weights towards the right answer. If it should have fired but didn\'t, add a little of the input to the weights. If it fired wrongly, take a little away.',
          'If the two groups can be split by a straight line, this is guaranteed to find one eventually.',
        ],
      },
      {
        heading: "What one neuron can't do",
        body: ['Put group A in the top-left and bottom-right corners of a square, and group B in the other two corners. No single straight line separates them. That simple puzzle is why networks need more than one layer.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'CONNECT',
        q: 'A single neuron that squashes its total into a probability between 0 and 1 is the same as…',
        options: ['A decision tree', 'Logistic regression', 'k-means', 'Linear regression'],
        answer: 1,
        why: 'Weighted sum, plus bias, squashed into a probability: that is exactly logistic regression.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what does a single neuron compute?',
      model: 'A weighted sum of its inputs plus a bias, passed through an activation function.',
      check: 'Weighted sum, bias, activation.',
    },
    detail: {
      mechanics: 'A neuron multiplies each input by a weight and adds them up. It adds a bias, then passes the total through an activation function to give its output. That\'s the formula below.',
      purpose: 'It is the building block of every neural network.',
      steps: ['Work out the weighted sum of the inputs.', 'Add the bias.', 'Apply the activation.', 'When the output is wrong, adjust the weights.'],
      tradeoffs: ['A single neuron can only draw a straight-line boundary. More complicated boundaries need layers.'],
      practice: ['Logistic regression is a single neuron that outputs a probability.'],
    },
  },

  activations: {
    hook: 'A dimmer switch versus an on/off switch',
    oneLiner: 'The bend that lets networks learn curves.',
    plain: [
      "Each neuron adds up its weighted inputs, then passes the total through an activation function. This adds a bend. Without it, stacking layers would just give another straight line, however many layers you used.",
      'The most common, called ReLU, turns negative numbers into 0 and leaves positive numbers alone. The sigmoid squashes any number into the range 0 to 1, which suits probabilities. Softmax turns a list of scores into probabilities that add up to 1.',
    ],
    useWhen: ['Every layer of a neural network needs one.'],
    watchOut: [
      '**Sigmoids in deep networks slow learning to a crawl** in the early layers.',
      '**ReLU neurons can get stuck at 0** and stop learning.',
    ],
    notWhen: ['Linear or tree models have no activation functions to choose.'],
    inWork: 'Softmax at the end of a genre classifier gives a probability for each genre.',
    formulaExplain: {
      m: 'max(0, z): zero for negative numbers, unchanged for positive ones.',
      r: 'ReLU, the default bend in the middle layers of a network.',
      sig: 'A squash that maps any number into the range 0 to 1.',
      s: 'The sigmoid, used for probabilities at the output.',
    },
    tryIt: {
      setup: [{ label: 'z', value: '−1, 2', role: 'hyper' }],
      worked: {
        title: 'Worked example',
        steps: ['ReLU(−1) = max(0, −1) = 0. Negatives become 0.', 'ReLU(2) = max(0, 2) = 2. Positives pass straight through.', 'Sigmoid of 2: e⁻² ≈ 0.135, so σ(2) = 1 ÷ (1 + 0.135) ≈ 0.88.', 'Big positive inputs push the sigmoid towards 1, and big negative ones towards 0.'],
        result: 'ReLU gives 0 and 2, and σ(2) ≈ 0.88',
      },
      yourTurn: {
        prompt: 'Apply the activations.',
        fields: [
          { label: 'ReLU(−2) =', answer: 0, role: 'param' },
          { label: 'ReLU(3) =', answer: 3, role: 'param' },
          { label: 'σ(0) =', answer: 0.5, role: 'param' },
        ],
        hints: ['max(0, −2).', 'max(0, 3).', 'Any number to the power 0 is 1, so e⁰ = 1. Work out 1 ÷ (1 + 1).'],
        solution: 'ReLU(−2) = 0, ReLU(3) = 3, and σ(0) = 1 ÷ 2 = 0.5.',
        success: 'Simple bends, stacked thousands of times, can make any curve.',
      },
    },
    prove: [
      {
        heading: 'Why sigmoids slow deep networks',
        body: [
          "Learning sends error signals backwards through every layer, multiplying by each activation's slope on the way. The sigmoid's slope is never more than 0.25.",
          "After 10 layers, the signal has been multiplied by at most 0.25 ten times, which is about 0.000001. The early layers barely learn. ReLU's slope is exactly 1 for positive inputs, so the signal survives.",
        ],
      },
      {
        heading: 'How softmax works',
        body: ['Raise e to the power of each score, then divide each result by their total. Every output is positive and they add up to 1. Bigger scores get a bigger share, and adding the same amount to every score changes nothing.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: "Why can't a deep network with no activation functions learn curves?",
        options: ['It can, with enough layers', 'Stacked straight-line layers combine into one straight line', 'It has too few weights', 'It trains too slowly'],
        answer: 1,
        why: 'A straight-line function of a straight-line function is still a straight line.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what does an activation function do?',
      model: "It bends a neuron's output, which lets the network represent curved relationships.",
      check: 'It adds a bend.',
    },
    detail: {
      mechanics: 'Activations add the bends that let networks learn curves. ReLU outputs max(0, z): zero for negatives, unchanged for positives. The sigmoid squashes any number into the range 0 to 1. That\'s the formula below.',
      purpose: 'It lets stacked layers represent curved patterns.',
      choices: ['ReLU is the default for middle layers, and GELU is a smooth version used in transformers. The sigmoid suits a yes/no output, and softmax suits a choice between several classes.'],
      tradeoffs: ['Sigmoids slow learning in deep networks, and ReLU neurons can get stuck outputting 0.'],
      practice: ['Match the final activation to the task: sigmoid for yes/no, softmax for several classes, and none for predicting a number.'],
    },
  },

  mlp: {
    hook: 'Stacked filters: edges, then shapes, then faces',
    oneLiner: 'Layers of simple units building up complex patterns.',
    plain: [
      "A multi-layer network stacks layers of neurons, each feeding the next. In an image model, early layers learn simple patterns such as edges. Later layers combine edges into shapes, and shapes into faces.",
      "With enough neurons, a network can learn almost any relationship. But that flexibility also makes it easy to memorise the training data.",
    ],
    useWhen: ['You have lots of data and complex, curved relationships to learn.'],
    watchOut: [
      '**It needs lots of data** and some tuning.',
      '**On tables of data, boosted trees usually do better.**',
    ],
    notWhen: ['You have a small table of data.'],
    inWork: 'The building block inside larger network designs.',
    formulaExplain: {
      wx: 'The weighted inputs: each input times its weight, added up.',
      b: 'The bias, which shifts how easily the neuron switches on.',
      f: 'The activation, such as ReLU.',
      o: "One neuron's output, which feeds into the next layer.",
    },
    tryIt: {
      setup: [
        { label: 'x', value: '(2, 1)', role: 'hyper' },
        { label: 'w', value: '(1, 1)', role: 'hyper' },
        { label: 'b', value: '0', role: 'gradient' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['The inputs are (2, 1). Neuron C has weights (1, 1) and bias 0: 2 + 1 + 0 = 3. ReLU(3) = 3.', 'Neuron D has weights (−1, 0.5) and bias 0.5: −2 + 0.5 + 0.5 = −1. ReLU(−1) = 0.', 'Same inputs, but C switches on and D stays off.'],
        result: 'C = 3, D = 0',
      },
      yourTurn: {
        prompt: 'Now the inputs are x = (1, 2). Neuron A has w = (0.5, −1) and b = 1. Neuron B has w = (1, 1) and b = −1. Both use ReLU.',
        fields: [
          { label: 'neuron A =', answer: 0, role: 'param' },
          { label: 'neuron B =', answer: 2, role: 'param' },
        ],
        hints: ['0.5 × 1 + (−1) × 2 + 1 = −0.5. Then apply ReLU.', '1 + 2 − 1 = 2. Then apply ReLU.'],
        solution: 'A: −0.5, which ReLU turns into 0, so it is switched off. B: 2.',
        success: 'Different neurons switch on for different patterns. The next layer combines them.',
      },
    },
    prove: [
      {
        heading: 'Why the bend matters',
        body: [
          'If you stack two layers without an activation, the second just multiplies and adds what the first multiplied and added. The result is still a single straight-line model, however many layers you stack.',
          'Put a bend between them and that collapse no longer happens. That is where all the extra power comes from.',
        ],
      },
      {
        heading: 'How bends build any curve',
        body: ['Two ReLU neurons, one switching on and a later one switching off, can make a single bump. Add up enough bumps of different heights and positions, and you can trace almost any curve. Extra layers make this far more efficient.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'What do the middle ("hidden") layers of a network do?',
        options: ['Store the training data', 'Learn in-between features that later layers combine', 'Speed up training', 'Check the outputs for errors'],
        answer: 1,
        why: 'Each layer builds features that are a step more complex than the last.',
      },
    ],
    explain: {
      prompt: 'In one sentence: why stack layers?',
      model: "Each layer builds on the previous one's features, so the network can represent more and more complex patterns.",
      check: 'Complex built from simple.',
    },
    detail: {
      mechanics: "A multi-layer network stacks layers of neurons. Each neuron takes weighted inputs, adds a bias and applies an activation. Its output then feeds the next layer. That\'s the formula below.",
      purpose: 'It learns complex patterns by building simple features into richer ones.',
      steps: ['Choose the number and size of the layers.', 'Pass the inputs forward, layer by layer.', 'Measure the error.', 'Send the error backwards and update the weights.'],
      choices: ['Wider layers have more neurons each, and deeper networks have more layers. Dropout and weight decay help stop memorising.'],
      tradeoffs: ['Very flexible, but needs more data and tuning than trees for tables of data.'],
      evaluate: ['Plot the training and validation loss, and stop when validation loss stops falling.'],
      practice: ['In PyTorch, `nn.Sequential` stacks layers in a few lines.'],
    },
  },

  backprop: {
    hook: 'Blame flowing backwards through a team after a mistake',
    oneLiner: 'Pass the blame for an error backwards through every layer.',
    plain: [
      "After a network makes a prediction and measures its error, it needs to know which weights to change. Backpropagation works this out by passing blame backwards, from the output layer to the first. It uses the chain rule from calculus.",
      "Each weight then takes a small step that reduces the error. Repeat this over millions of examples, and the network learns.",
    ],
    useWhen: ['You want to understand how any neural network trains.', 'Learning has stalled or blown up, and you need to know why.'],
    watchOut: [
      "**The blame can fade to nothing in deep networks.** Shortcut connections, normalisation and ReLU help.",
      '**It can also blow up.** Capping its size, called clipping, prevents that.',
    ],
    notWhen: ['The model has no smooth parts to take slopes of, such as trees.'],
    inWork: '`loss.backward()` in PyTorch does all of it.',
    formulaExplain: {
      ly: 'How much the error changes when the output changes. This is passed back from the layer above.',
      yw: 'How much the output changes when this weight changes. Often it is just the input to this weight.',
      chain: 'Multiply the two slopes. This is the chain rule.',
      g: "This weight's gradient. Then step: new weight = old weight − learning rate × gradient.",
    },
    tryIt: {
      setup: [
        { label: '∂L/∂y', value: '4', role: 'gradient' },
        { label: 'x', value: '0.5', role: 'hyper' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['The output is y = w × x, with input x = 0.5.', 'The error grows by 4 for each unit the output grows. That is ∂L/∂y = 4.', 'Each unit of w changes the output by x = 0.5. So ∂L/∂w = 4 × 0.5 = 2.', 'With w = 1 and a learning rate of 0.1, the new w is 1 − 0.1 × 2 = 0.8.'],
        result: 'gradient 2, new weight 0.8',
      },
      yourTurn: {
        prompt: 'Now y = w × x with x = 3 and ∂L/∂y = 2. The current w is 1, and the learning rate is 0.1.',
        fields: [
          { label: '∂L/∂w =', answer: 6, role: 'param' },
          { label: 'new w =', answer: 0.4, role: 'param' },
        ],
        hints: ['2 × 3.', '1 − 0.1 × 6.'],
        solution: 'Gradient: 2 × 3 = 6. New weight: 1 − 0.6 = 0.4.',
        success: 'Backprop is this multiplication, repeated layer by layer.',
      },
    },
    prove: [
      {
        heading: 'Passing blame through two layers',
        body: [
          'Say the output is 2 too high, and the last layer\'s weight is 3. The middle neuron\'s value got multiplied by 3 on the way out, so the blame passed back to it is 2 × 3 = 6.',
          'If that neuron was switched on, with a ReLU slope of 1, its incoming weight gets blame 6 × its input. Each layer just multiplies by one local slope.',
        ],
      },
      {
        heading: 'Why it is efficient',
        body: ['The blame at the output is worked out once and passed back, picking up one multiplication per layer. So finding every weight\'s gradient costs about the same as one forward pass, rather than one pass per weight.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'CORE IDEA',
        q: 'Which rule from calculus powers backpropagation?',
        options: ['The product rule', 'The chain rule', 'The quotient rule', 'The power rule'],
        answer: 1,
        why: 'A network is a chain of functions. The chain rule multiplies the slopes back along that chain.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what does backpropagation work out?',
      model: 'How much each weight contributed to the error, so each one can be adjusted to reduce it.',
      check: "Each weight's share of the error.",
    },
    detail: {
      mechanics: "Backpropagation sends blame backwards. Each weight's gradient is how much the error changes with the output, times how much the output changes with this weight. That\'s the formula below. This is repeated layer by layer from the end.",
      purpose: "It works out every weight's gradient in one backward pass.",
      steps: ['Forward pass: work out and store each layer\'s outputs.', 'Measure how the error changes at the output.', 'Move backwards, multiplying by each layer\'s local slope.', 'Update all the weights.'],
      tradeoffs: ['The signal can fade or blow up in deep networks. Normalisation, shortcut connections and ReLU help.'],
      practice: ['Frameworks do this automatically. Clipping the gradient stops it from blowing up.'],
    },
  },

  optimisers: {
    hook: 'A ball rolling downhill and picking up speed',
    oneLiner: 'Smarter ways to roll downhill.',
    plain: [
      "Plain gradient descent uses small random batches of data to choose each step. That is fast but jittery. Momentum makes the steps behave like a ball rolling downhill. If the slope keeps pointing the same way, it speeds up, and side-to-side wobbles cancel out.",
      "Adam, the most popular method, also gives each weight its own step size, based on how big and noisy its recent gradients have been. Many training runs also start with big steps and shrink them later, like striding towards a target and then shuffling into place.",
    ],
    useWhen: ['You are training any neural network.'],
    watchOut: [
      '**The learning rate is still the most important setting.**',
      '**Adam sometimes does slightly worse on new data** than well-tuned plain gradient descent.',
    ],
    notWhen: ['The model can be solved directly with a formula, such as linear regression.'],
    inWork: 'Adam is the default for most deep-learning training.',
    formulaExplain: {
      b: 'β (beta) is how much of the previous speed carries on. 0.9 is typical.',
      g: "The gradient: this step's slope.",
      v: 'The velocity: a running blend of recent gradients.',
      step: 'The update: move the weight against the velocity, scaled by the learning rate η.',
    },
    tryIt: {
      setup: [
        { label: 'β', value: '0.5', role: 'hyper' },
        { label: 'g', value: '2, 2', role: 'gradient' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['β = 0.5, the velocity starts at 0, and the gradient is 2 twice in a row. The learning rate is 0.1.', 'Step 1: v = 0.5 × 0 + 2 = 2.', 'Step 2: v = 0.5 × 2 + 2 = 3. It has sped up.', 'The size of step 2 is the learning rate times v: 0.1 × 3 = 0.3.'],
        result: 'velocity 2, then 3, so step 2 has size 0.3',
      },
      yourTurn: {
        prompt: 'Now β = 0.9, the velocity starts at 0, and the gradient is 1 twice in a row. The learning rate is 0.1.',
        fields: [
          { label: 'v after step 1 =', answer: 1, role: 'param' },
          { label: 'v after step 2 =', answer: 1.9, role: 'param' },
          { label: 'size of step 2 =', answer: 0.19, role: 'hyper' },
        ],
        hints: ['0.9 × 0 + 1.', '0.9 × 1 + 1.', '0.1 × 1.9.'],
        solution: 'v is 1, then 1.9, so step 2 has size 0.19.',
        success: 'When the slope keeps pointing the same way, the steps grow, like a ball rolling downhill.',
      },
    },
    prove: [
      {
        heading: 'How fast momentum gets',
        body: [
          'With β = 0.9 and a steady gradient of 1, the velocity goes 1, 1.9, 2.71, 3.44 and so on. It settles at 1 ÷ (1 − 0.9) = 10.',
          'So on a steady slope, steps become 10 times bigger. On a zig-zag, the gradients keep flipping sign and mostly cancel out.',
        ],
      },
      {
        heading: 'How Adam picks step sizes',
        body: ["Adam keeps a running average of each weight's gradients, and of their squares. It divides the first by the square root of the second. Weights with large, noisy gradients take smaller steps, and weights with small, steady ones take bigger steps."],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'What does momentum help with?',
        options: ['Memorising the training data', 'Zig-zagging, and slow progress down gentle slopes', 'Cleaning the data', 'Choosing features'],
        answer: 1,
        why: 'It builds up speed in a steady direction, and wobbles cancel out.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what does Adam adjust?',
      model: "The step size for each weight, based on the history of that weight's gradients.",
      check: 'A step size for each weight.',
    },
    detail: {
      mechanics: "Momentum keeps a running velocity: β times the old velocity, plus the new gradient. The weights then move along that velocity. That\'s the formula below. Adam also scales each weight's step by the size of its recent gradients.",
      purpose: 'It makes training faster and steadier than plain gradient descent.',
      choices: ['Gradient descent with momentum generalises well but needs tuning. Adam, or its variant AdamW, is fast and a dependable default.'],
      tradeoffs: ['Adam gets there quickly, but sometimes does slightly worse on new data than well-tuned gradient descent.'],
      evaluate: ['Watch the loss curve. Sudden spikes mean the learning rate is too high.'],
      practice: ['AdamW with a learning rate of about 0.0003 is a common starting point.'],
    },
  },

  'deep-regularisation': {
    hook: 'Practising with random teammates missing',
    oneLiner: 'Stopping big networks from memorising.',
    plain: [
      "Dropout switches off a random selection of neurons at each training step. It is like a team practising with different players missing each time, so nobody can rely on one star. Weight decay keeps the weights small. Early stopping halts training as soon as the score on held-out data starts getting worse.",
      'Data augmentation makes extra, varied training examples, for example by cropping or flipping images.',
    ],
    useWhen: ['You are training any deep network, especially with limited data.'],
    watchOut: ['**Too much of it and the network can\'t learn enough.**'],
    notWhen: ["The model is already too simple for the data. Holding it back makes that worse. Give it more capacity or better features first."],
    inWork: 'Early stopping on validation loss is used in nearly every training run.',
    formulaExplain: {
      a: "The neuron's output before dropout.",
      p: 'p, the drop rate: the chance each neuron is switched off during training.',
      div: 'Scaling up the surviving neurons keeps the average signal the same.',
      k: 'The value passed on. When making real predictions, nothing is dropped.',
    },
    tryIt: {
      setup: [
        { label: 'p', value: '0.25', role: 'gradient' },
        { label: 'a', value: '3', role: 'hyper' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['The drop rate is 0.25, so each neuron survives with chance 0.75.', 'Survivors are divided by 0.75, which means multiplying by 1 ÷ 0.75 ≈ 1.33. A neuron outputting 3 passes on 3 ÷ 0.75 = 4.', 'In a layer of 40 neurons, about 40 × 0.75 = 30 survive each step.'],
        result: 'scale by 1.33, 3 becomes 4, about 30 kept',
      },
      yourTurn: {
        prompt: 'A layer of 100 neurons uses dropout.',
        fields: [
          { label: 'scale factor with p = 0.5 =', answer: 2, role: 'param' },
          { label: 'expected neurons kept with p = 0.2 =', answer: 80, role: 'param' },
        ],
        hints: ['1 ÷ (1 − 0.5).', 'Each survives with chance 0.8. Work out 100 × 0.8.'],
        solution: 'The scale factor is 2. About 80 neurons are kept at each step.',
        success: 'A different random team every step, so no single neuron can carry the rest.',
      },
    },
    prove: [
      {
        heading: 'Why survivors are scaled up',
        body: [
          'A neuron outputs 3, and the drop rate is 0.5. Half the time it passes on 0. The other half, it passes on 3 ÷ 0.5 = 6. On average, that is 3, the same as without dropout.',
          'So when the network makes real predictions with every neuron switched on, the signals are the right size, and no adjustment is needed.',
        ],
      },
      {
        heading: 'Weight decay',
        body: ['Weight decay adds a penalty for large weights to the error. The effect is that every weight shrinks by a small fixed fraction at each step, unless the data pushes back. It is the same idea as ridge regression.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'Validation loss starts rising while training loss keeps falling. What should early stopping do?',
        options: ['Keep training', 'Stop, and keep the weights from when validation loss was lowest', 'Raise the learning rate', 'Add more layers'],
        answer: 1,
        why: 'The model has started memorising the training data.',
      },
    ],
    explain: {
      prompt: 'In one sentence: how does dropout reduce memorising?',
      model: "It switches off random neurons during training, so the network can't depend on any one of them.",
      check: 'Randomly switching neurons off.',
    },
    detail: {
      mechanics: "Dropout switches off each neuron at random during training, with chance p. To keep the totals steady, each surviving neuron's output is divided by 1 − p. That\'s the formula below.",
      purpose: 'It stops large networks from memorising the training data.',
      choices: ['Dropout, weight decay, early stopping and data augmentation can all be combined.'],
      tradeoffs: ["Too much and the network can't learn enough. Too little and it memorises."],
      evaluate: ['Watch the gap between training loss and validation loss.'],
      practice: ['Early stopping is the simplest and most dependable tool. Drop rates of 0.1 to 0.5 are typical.'],
    },
  },
};
