import type { Rewrite } from './types.ts';

/** Layer 9, part 2: network designs and language models, rewritten in the app's voice (docs/voice.md). */
export const r9b: Record<string, Rewrite> = {
  cnns: {
    hook: 'Sliding a magnifying glass over a photo',
    oneLiner: 'A small pattern detector, slid across an image.',
    plain: [
      "Imagine sliding a small magnifying glass across a photo, looking for one thing, such as a vertical edge. A convolution does exactly this. A small grid of weights, called a filter, slides across the image and lights up wherever its pattern appears.",
      "Stacking these layers builds up from edges to shapes to whole objects. Because the same small filter is reused across the whole image, convolutional networks need far fewer weights than a network that connects every pixel to every neuron.",
    ],
    useWhen: ['You are working with images, thumbnails, sound shown as images, or some time series.'],
    watchOut: ['**They need lots of labelled images,** unless you start from a model already trained by someone else.'],
    notWhen: ['You have a table of data.'],
    inWork: 'Classifying artwork, or detecting scenes in video frames.',
    formulaExplain: {
      nk: 'The image is n pixels wide and the filter is k pixels wide. n − k is how much room the filter has to move.',
      s: 's, the stride: how many pixels the filter jumps each move.',
      div: 'Dividing counts the moves. Adding 1 counts the starting position too.',
      o: 'The width of the output, assuming no padding around the edges.',
    },
    tryIt: {
      setup: [
        { label: 'n', value: '10', role: 'hyper' },
        { label: 'k', value: '3', role: 'hyper' },
        { label: 's', value: '1', role: 'gradient' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['A 10-pixel-wide image and a 3-pixel filter, moving 1 pixel at a time.', 'Room to move: 10 − 3 = 7. Moves: 7 ÷ 1 = 7. Positions, counting the start: 7 + 1 = 8.', 'Now let it jump 2 pixels at a time, on a 12-pixel image with a 4-pixel filter.', '(12 − 4) ÷ 2 + 1 = 4 + 1 = 5.'],
        result: '8, and 5 with a stride of 2',
      },
      yourTurn: {
        prompt: 'Work out the output width for three cases.',
        fields: [
          { label: 'n = 28, k = 3, s = 1 →', answer: 26, role: 'param' },
          { label: 'n = 32, k = 5, s = 1 →', answer: 28, role: 'param' },
          { label: 'n = 32, k = 4, s = 2 →', answer: 15, role: 'param' },
        ],
        hints: ['(28 − 3) ÷ 1 + 1.', '(32 − 5) ÷ 1 + 1.', '(32 − 4) ÷ 2 + 1.'],
        solution: '25 + 1 = 26. 27 + 1 = 28. 14 + 1 = 15.',
        success: 'Bigger strides shrink the picture fast.',
      },
    },
    prove: [
      {
        heading: 'What the filter computes',
        body: [
          'At each position, multiply each filter weight by the pixel underneath it, and add up the results. That one number is the output for that position.',
          'A filter with positive weights on the left and negative weights on the right gives a big number where bright meets dark. That is an edge detector.',
        ],
      },
      {
        heading: 'Why so few weights',
        body: ['Connecting every pixel of a 100 × 100 image to every one of 10,000 neurons needs 100 million weights. A 3 × 3 filter has 9, reused everywhere. And an edge detector that works in one corner works in every corner.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'Why do convolutional networks reuse the same filter across the whole image?',
        options: ['To need fewer weights, and spot a pattern wherever it appears', 'To make the image smaller', 'To blur the image', 'To add colour'],
        answer: 0,
        why: 'Sharing weights makes them efficient, and means a pattern is recognised wherever it is.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what does a convolution filter do?',
      model: 'It slides across the input and responds strongly wherever its small pattern appears.',
      check: 'Spots a pattern everywhere.',
    },
    detail: {
      mechanics: 'A small filter slides across the image, spotting a pattern wherever it appears. The output width is the image width minus the filter width, divided by the stride, plus 1. That\'s the formula below. Stacked layers spot edges, then shapes, then objects.',
      purpose: 'It recognises patterns in images and other grid-shaped data.',
      steps: ['Apply the filters.', 'Apply an activation.', 'Shrink the picture, with bigger strides or by pooling.', 'Finish with ordinary layers that make the prediction.'],
      choices: ['Training from scratch needs lots of data. Usually you start from a model already trained on millions of images and adjust it.'],
      tradeoffs: ['Efficient for images, though transformer-based vision models now compete on very large datasets.'],
      practice: ['Start from a pre-trained model such as ResNet or EfficientNet.'],
    },
  },

  rnns: {
    hook: 'Reading word by word with a notepad',
    oneLiner: 'Reading a sequence one step at a time, with a memory.',
    plain: [
      "Imagine reading a book one word at a time, jotting notes as you go. Each new word updates your notes. A recurrent network works this way: it reads a sequence step by step, carrying forward a summary called the hidden state.",
      "LSTMs add gates, small switches that decide what to remember and what to forget, which helps over longer sequences. Transformers have largely replaced them, but the idea of a running memory is still useful.",
    ],
    useWhen: ['Order matters in your data, such as text, events or time series.'],
    watchOut: [
      '**They struggle to remember things from long ago** in the sequence.',
      "**They are slow,** because each step has to wait for the previous one.",
    ],
    notWhen: ['You are working with modern text tasks. Use transformers.'],
    inWork: 'Modelling sequences of user actions.',
    prove: [
      {
        heading: 'One rule, reused at every step',
        body: [
          'At each step, the new notes are a blend of the old notes and the new input, passed through an activation. The same weights are used at every step.',
          'That is why one network can handle a sentence of 5 words or 500.',
        ],
      },
      {
        heading: 'Why long memories fade',
        body: [
          'To learn from a word 50 steps back, the error signal must travel back through 50 steps, multiplying by a number at each one. If those numbers are below 1, the signal shrinks to almost nothing.',
          "LSTMs keep a separate memory line that is updated by adding rather than multiplying. So the signal can travel back without fading.",
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'What do the gates in an LSTM do?',
        options: ['Speed up training', 'Decide what to remember and what to forget over time', 'Add more layers', 'Remove bad data'],
        answer: 1,
        why: 'The gates control what flows through the memory over long sequences.',
      },
    ],
    explain: {
      prompt: "In one sentence: what does an RNN's hidden state represent?",
      model: 'A running summary of what the network has read so far in the sequence.',
      check: 'A running memory.',
    },
    detail: {
      mechanics: 'An RNN reads a sequence one step at a time, updating a hidden state that carries memory forward. LSTMs add gates that decide what to keep, forget and pass on, so they remember over longer spans.',
      purpose: 'It models sequences where order matters.',
      steps: ['Feed in one step at a time.', 'Update the hidden state.', 'Predict from the final state, or from each one.'],
      choices: ['LSTMs and GRUs are the two main types. Transformers have largely replaced both for text.'],
      tradeoffs: ['Slow to train, because steps run one after another, and they struggle with very long sequences.'],
      practice: ['For forecasting, compare against simpler models first. They often win.'],
    },
  },

  embeddings: {
    hook: 'A map where king − man + woman ≈ queen',
    oneLiner: 'Turn things into points on a map, where similar things sit close together.',
    plain: [
      "An embedding turns a word, a film or a user into a list of numbers, a point on a map. The numbers are learned so that similar items land near each other. Directions on the map can carry meaning too: start at \"king\", subtract \"man\", add \"woman\", and you land near \"queen\".",
      'This makes similarity easy to measure, and gives models rich inputs. It powers search, recommendations and much of modern AI.',
    ],
    useWhen: ['You want similarity search, recommendations, or to group text or titles.', 'You have a category with thousands of possible values.'],
    watchOut: [
      '**They pick up biases** from the data they were trained on.',
      '**Only compare embeddings from the same model.** Two models\' maps don\'t line up.',
    ],
    notWhen: ['You have a handful of simple categories. A plain yes/no column for each is fine.'],
    inWork: '"More like this" rows, and searching scripts and synopses by meaning.',
    formulaExplain: {
      dot: 'The dot product: multiply matching entries and add them up.',
      len: 'The lengths of the two vectors. Dividing by them means only direction matters, not size.',
      div: 'Dividing scales the result into the range −1 to 1.',
      c: 'Cosine similarity. 1 means the same direction, 0 means unrelated, and −1 means opposite.',
    },
    tryIt: {
      setup: [
        { label: 'a', value: '(1, 0)', role: 'hyper' },
        { label: 'b', value: '(0, 1)', role: 'hyper' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['a = (1, 0) and b = (0, 1). Dot product: 1 × 0 + 0 × 1 = 0. So the similarity is 0: unrelated.', 'Now a = (1, 0) and b = (3, 4). Dot product: 1 × 3 + 0 × 4 = 3.', 'Lengths: a is 1, and b is √(3² + 4²) = √25 = 5.', 'Similarity: 3 ÷ (1 × 5) = 0.6.'],
        result: '0, then 0.6',
      },
      yourTurn: {
        prompt: 'Two pairs: a = (1, 0) with b = (1, 1). Then a = (3, 4) with b = (4, 3).',
        fields: [
          { label: 'first pair =', answer: 0.707, tolerance: 0.01, role: 'param' },
          { label: 'second pair =', answer: 0.96, tolerance: 0.005, role: 'param' },
        ],
        hints: ['Dot product 1. Lengths 1 and √2 ≈ 1.414. So 1 ÷ 1.414.', 'Dot product 3 × 4 + 4 × 3 = 24. Both lengths are 5. So 24 ÷ 25.'],
        solution: 'First pair: 1 ÷ 1.414 ≈ 0.71. Second pair: 24 ÷ 25 = 0.96.',
        success: 'Embedding search ranks items by exactly this number.',
      },
    },
    prove: [
      {
        heading: 'How they are learned',
        body: [
          'One classic method trains word vectors so that words appearing near each other in text get similar vectors, and random pairs of words get different ones.',
          'Words used in similar ways, like "film" and "movie", end up pointing in similar directions, even if they never appear side by side.',
        ],
      },
      {
        heading: 'Why direction, not length',
        body: ["A vector's length often just reflects how common the item is. Popular films get long vectors. Cosine similarity divides out the lengths, so two items are compared by direction alone."],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'USE IT',
        q: 'How would you use embeddings to find titles most like one a user loved?',
        options: ['Sort by release date', 'Find the titles whose vectors have the highest cosine similarity to it', 'Pick titles in the same genre at random', 'Match on title length'],
        answer: 1,
        why: 'Similar items have vectors pointing in similar directions.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what is an embedding?',
      model: 'A learned list of numbers representing an item, arranged so that similar items have similar numbers.',
      check: 'Learned numbers, with similar items close together.',
    },
    detail: {
      mechanics: 'An embedding turns an item into a list of numbers, so that similar items sit close together. Similarity is the dot product divided by the two lengths, called cosine similarity. That\'s the formula below.',
      purpose: 'It represents items, words and users as points where closeness means similarity.',
      steps: ['Train embeddings, or use a ready-made model.', 'Work out the cosine similarity between items.', 'Use the nearest neighbours for search or recommendations.'],
      choices: ['Ready-made text embeddings, embeddings learned from what people watch, or the factors from a recommender model.'],
      tradeoffs: ["Compact and very useful, but the individual numbers don't mean anything you can name, and they can carry bias."],
      practice: ['A vector database stores them and finds nearest neighbours quickly.'],
    },
  },

  transformers: {
    hook: 'At a party, tuning in to whoever matters to you',
    oneLiner: 'Every word decides which other words to pay attention to.',
    plain: [
      "At a noisy party, you tune in to whoever is relevant to you and ignore the rest. Attention lets each word in a sentence do the same. In \"the cat sat because it was tired\", the word \"it\" pays most attention to \"cat\".",
      "A transformer stacks many layers of attention. From enormous amounts of text, it learns grammar, facts and patterns of reasoning. Transformers power modern AI chatbots and translation, and increasingly images and forecasting too.",
    ],
    useWhen: ['You are working with text or sequences, or any data where parts relate to each other.'],
    watchOut: [
      '**The cost grows with the square of the length.** Doubling the text quadruples the attention work.',
      '**They produce plausible text,** which is not the same as checked facts.',
    ],
    notWhen: ['You have a small table of data. Boosted trees are usually better and cheaper.'],
    inWork: 'Using AI models to summarise feedback, tag content and draft text.',
    formulaExplain: {
      qk: "QKᵀ, the relevance scores. Each word makes a query, \"what am I looking for?\", and compares it with every word's key, \"what do I contain?\".",
      d: 'Dividing by √d, the square root of the vector length, stops the scores getting huge.',
      s: 'Softmax turns the scores into weights that add up to 1.',
      v: "V, the information: each word's value, blended using those weights.",
      a: 'The attention output: a new version of each word, informed by the words that matter to it.',
    },
    prove: [
      {
        heading: 'A tiny example',
        body: [
          'Say the word "it" scores 4 against "cat" and 0 against "sat". Softmax turns these into weights of about 0.98 and 0.02.',
          'So the new version of "it" is 98% the information from "cat" and 2% from "sat". It now carries the meaning of what it refers to.',
        ],
      },
      {
        heading: 'Why divide by √d',
        body: ['Each score adds up d multiplications, so scores grow as vectors get longer. If they get too big, softmax puts almost all the weight on one word and learning stalls. Dividing by √d keeps them a sensible size.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'CORE IDEA',
        q: 'What does attention let each word do?',
        options: ['Ignore all the other words', 'Weigh every other word by relevance and blend in their information', 'Only look at the word just before it', 'Count the letters in the sentence'],
        answer: 1,
        why: "Each word builds its new meaning from a blend of all the words, weighted by relevance.",
      },
    ],
    explain: {
      prompt: 'In one sentence: what is attention?',
      model: 'A way for each word to score how relevant every other word is, and blend in their information accordingly.',
      check: 'A relevance-weighted blend.',
    },
    detail: {
      mechanics: "Each word scores how relevant every other word is, scales the scores down, and turns them into weights with softmax. It then takes a weighted blend of the other words' information. That\'s the formula below.",
      purpose: 'It lets every part of a sequence draw on every other part, all at once.',
      steps: ['Turn each word into numbers, and add its position.', 'Run attention several times in parallel, each looking for different things.', 'Pass the results through ordinary layers.', 'Stack many of these blocks.'],
      choices: ['Some transformers are built to understand text, such as BERT. Others are built to generate it, such as GPT. Some do both, for translation.'],
      tradeoffs: ['Fast to train in parallel and very capable, but the cost grows with the square of the length.'],
      practice: ['Use ready-trained models, for example from Hugging Face, rather than training from scratch.'],
    },
  },

  llms: {
    hook: 'A well-read intern handed a reference folder',
    oneLiner: 'A well-read intern: trained on the internet, taught to help, and handed a reference folder.',
    plain: [
      "A large language model, or LLM, is first trained to predict the next word across vast amounts of text. Along the way it picks up language, facts and patterns. Further training then shapes it into a helpful assistant.",
      "Like a well-read intern, it knows a lot but can confidently get things wrong. RAG, short for retrieval-augmented generation, hands it the relevant documents at the moment you ask. Its answers are then based on your data, not just its memory.",
    ],
    useWhen: ['You want to summarise, tag, draft or extract information from text at scale.', 'You want people to ask questions of your data in plain English.'],
    watchOut: [
      "**It can be fluent and wrong.** Give it sources, and check its answers.",
      '**Build a set of test questions** before trusting its output.',
      '**Know where your data goes** when you send it to a model.',
    ],
    notWhen: ['You need precise number predictions from a table of data.'],
    inWork: 'Classifying audience feedback, summarising scripts and writing first drafts of SQL.',
    formulaExplain: {
      e: "e raised to the token's score, z, divided by the temperature, T.",
      s: 'The same, added up over every possible token, so the probabilities total 1.',
      div: 'Dividing turns the scores into probabilities. This is softmax.',
      p: 'The chance of picking this token next. A higher T spreads the chances out, and a lower T sharpens them.',
    },
    tryIt: {
      setup: [
        { label: 'SCORES', value: '1, 1', role: 'hyper' },
        { label: 'T', value: '1' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['Two possible next words, with equal scores of 1. Each gets e¹, so each has probability 0.5.', 'Now the scores are 1 and 0, at T = 1. e¹ ≈ 2.72 and e⁰ = 1. The top word gets 2.72 ÷ (2.72 + 1) ≈ 0.73.', 'At T = 2, halve the scores to 0.5 and 0. e⁰·⁵ ≈ 1.65, so the top word gets 1.65 ÷ (1.65 + 1) ≈ 0.62.', 'Raising the temperature narrowed the gap.'],
        result: '0.73 at T = 1, 0.62 at T = 2',
      },
      yourTurn: {
        prompt: 'Three possible next words have scores 2, 1 and 0. Use e² ≈ 7.39, e¹ ≈ 2.72, e⁰·⁵ ≈ 1.65 and e⁰ = 1.',
        fields: [
          { label: 'P(top token) at T = 1 =', answer: 0.665, tolerance: 0.01, role: 'param' },
          { label: 'at T = 2 =', answer: 0.506, tolerance: 0.01, role: 'param' },
        ],
        hints: ['7.39 ÷ (7.39 + 2.72 + 1) = 7.39 ÷ 11.11.', 'Halve the scores to 1, 0.5 and 0. Then 2.72 ÷ (2.72 + 1.65 + 1) = 2.72 ÷ 5.37.'],
        solution: 'About 0.67 at T = 1, and about 0.51 at T = 2.',
        success: 'Raising the temperature spreads the chances to less likely words.',
      },
    },
    prove: [
      {
        heading: 'Writing one word at a time',
        body: [
          'An LLM writes by picking a next word, adding it to the text, and then picking the next one given everything so far. The chance of a whole sentence is the chance of each word, multiplied together.',
          'Training adjusts the model so the real next word in its training text gets as high a probability as possible.',
        ],
      },
      {
        heading: 'What temperature does',
        body: ['Near 0, the model almost always picks the top word, which suits facts. At 1, it picks in proportion to its own probabilities. Above 1, the less likely words get more of a chance, which suits brainstorming.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'CHOOSE',
        q: 'You want an LLM to answer questions using your internal viewing reports. What is the best first approach?',
        options: ['Train a new model from scratch', 'RAG: find the relevant reports and include them in the question', 'Assume it already knows them', 'Retrain it on the reports overnight'],
        answer: 1,
        why: 'RAG bases the answers on your documents cheaply, and stays up to date as reports change.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what does RAG add to an LLM?',
      model: "It finds the relevant documents at the moment you ask and gives them to the model, so its answers are based on your own data.",
      check: 'Find the documents, then answer from them.',
    },
    detail: {
      mechanics: 'An LLM predicts the next token, which is a word or part of a word. It gives each possible token a score, and softmax turns the scores into probabilities. That\'s the formula below. It picks a token and repeats.',
      purpose: 'It writes and understands text for a huge range of tasks.',
      steps: ['Train on huge amounts of text to predict the next token.', 'Train further to follow instructions helpfully.', 'Add document search (RAG) or tools for private or up-to-date facts.'],
      choices: ['Prompting is cheapest. RAG adds private or fresh knowledge. Fine-tuning gives a consistent style or format.'],
      tradeoffs: ['Very capable, but can state wrong things confidently, and costs grow with use.'],
      evaluate: ['Build a test set of your own questions, score the answers, and have people review samples.'],
      practice: ['Use a low temperature for facts and a higher one for ideas. Always test on your own examples before trusting it.'],
    },
  },

  'generative-models': {
    hook: 'Sculpting a picture out of noise',
    oneLiner: 'Models that create new data, rather than labelling it.',
    plain: [
      "Most models label things: \"this is a cat\". Generative models create new things: a new picture of a cat. To do that, they learn the shape of the data well enough to produce fresh, realistic examples.",
      "Diffusion models learn to remove noise step by step, sculpting an image out of static. GANs pit a forger against a detective until the forgeries are convincing. VAEs squash data into a compact code and learn to rebuild it. LLMs are generative models of text.",
    ],
    useWhen: ['You want to create images, text or audio, or make synthetic data.'],
    watchOut: [
      "**Realistic-looking isn't the same as correct.**",
      '**Check the rights and biases** of the training data.',
    ],
    notWhen: ['You just need a prediction or a label.'],
    inWork: 'Generating artwork variations, or synthetic data for testing.',
    prove: [
      {
        heading: 'How diffusion works',
        body: [
          'Take a real image and add a little random noise, again and again, until it is pure static. Train a network to look at a noisy image and predict the noise that was added.',
          'To create a new image, start from pure static and repeatedly subtract the predicted noise. A picture gradually appears.',
        ],
      },
      {
        heading: 'How a GAN learns',
        body: ["One network, the forger, makes fake examples. A second, the detective, tries to tell fakes from real ones. Each improves by trying to beat the other, until the fakes are hard to spot."],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'How do diffusion models create images?',
        options: ['By copying and editing training images', 'By starting from noise and removing it step by step', 'By rearranging the pixels of real photos', 'By averaging many training images'],
        answer: 1,
        why: 'They learn to reverse a gradual process of adding noise.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what does a generative model learn?',
      model: 'The shape of the data, well enough to produce new, realistic examples.',
      check: 'The shape of the data, to make new examples.',
    },
    detail: {
      mechanics: 'Generative models learn the shape of the data so they can produce new examples. The main families predict the next piece one at a time, remove noise step by step, compress and rebuild, or pit a forger against a detective.',
      purpose: 'It creates new text, images, audio or synthetic data.',
      choices: ['Transformers that predict the next piece suit text. Diffusion suits images and audio. GANs are fast for images. VAEs give compact codes.'],
      tradeoffs: ['The quality is hard to measure, and models can copy their training data or repeat its biases.'],
      evaluate: ['Ask people which outputs they prefer, check whether the outputs do the job, and for images use a score called FID.'],
      practice: ['Check synthetic data against real data before relying on it, and check the licences of the training data.'],
    },
  },
};
