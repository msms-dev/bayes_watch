import type { Rewrite } from './types.ts';

/** Layer 4A: linear algebra, rewritten in the app's voice (docs/voice.md). */
export const r4a: Record<string, Rewrite> = {
  vectors: {
    notWhen: [],
    hook: 'An arrow, or a customer described as a list of numbers',
    oneLiner: 'A list of numbers that you can also picture as an arrow.',
    plain: [
      "A vector is a list of numbers in a set order. With two numbers you can draw it as an arrow: (3, 4) means 3 across and 4 up. By Pythagoras, that arrow is √(3² + 4²) = 5 long.",
      "A customer described by age, months subscribed and monthly spend is a vector too, just with three numbers instead of two. Every row of your data is a vector, and a lot of machine learning is about measuring and moving these arrows around.",
    ],
    useWhen: ['You are thinking about rows of data, embeddings or the weights of a model.', 'You want to measure how big something is, or which way it points.'],
    watchOut: ["**Mixing units makes lengths meaningless.** A vector of pounds and years needs rescaling before its length means anything."],
    inWork: 'Each row of your data, each embedding and the weights of a linear model are all vectors.',
    formulaExplain: {
      sq: 'Square each number and add them up. This is Pythagoras, working in any number of dimensions.',
      root: 'Take the square root to turn the total back into a length.',
      len: 'The length of the arrow, written ‖v‖: how far the point is from zero.',
    },
    tryIt: {
      setup: [{ label: 'VECTOR', value: '(3, 4)', role: 'param' }],
      worked: {
        title: 'Worked example',
        steps: ['The length of (3, 4) is √(3² + 4²) = √(9 + 16) = √25 = 5.', 'To add two vectors, add the matching numbers.', '(1, 3) + (2, −1) = (1 + 2, 3 + (−1)) = (3, 2).', 'As arrows, that means walking along the first, then along the second.'],
        result: 'length 5, and (1, 3) + (2, −1) = (3, 2)',
      },
      yourTurn: {
        prompt: 'Two quick ones.',
        fields: [
          { label: 'length of (5, 12) =', answer: 13, role: 'param' },
          { label: '(2, −1) + (1, 4): the second number =', answer: 3 },
        ],
        hints: ['√(5² + 12²) = √(25 + 144).', 'Add the second numbers: −1 + 4.'],
        solution: 'Length: √169 = 13. Sum: (3, 3), so the second number is 3.',
        success: 'Adding vectors is just adding their parts, like walking one arrow and then the other.',
      },
    },
    prove: [
      {
        heading: 'Length in any number of dimensions',
        body: [
          'In two dimensions, Pythagoras gives the length of (3, 4) as √(9 + 16) = 5.',
          'With more numbers, keep adding squares. A customer vector (2, 3, 6) has length √(4 + 9 + 36) = √49 = 7.',
        ],
      },
      {
        heading: 'Stretching and turning into a unit vector',
        body: ['Multiplying a vector by a number stretches it: 2 × (1, 2) = (2, 4), twice as long and pointing the same way. Dividing by its own length shrinks it to length 1. (3, 4) ÷ 5 = (0.6, 0.8), which keeps the direction but drops the size.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'CONNECT',
        q: 'A customer row is (age 34, months subscribed 2.5, spend 40). What is it, mathematically?',
        options: ['A matrix', 'A vector with 3 numbers', 'A single number', 'A function'],
        answer: 1,
        why: 'It is an ordered list of numbers, so it is a vector: a point, or an arrow, in a space with one direction per feature.',
      },
    ],
    explain: {
      prompt: 'In one sentence: how can a customer be a vector?',
      model: 'Their features form an ordered list of numbers, which is a point in a space with one direction for each feature.',
      check: 'Features as coordinates.',
    },
    detail: {
      mechanics: 'A vector is a list of numbers that can also be drawn as an arrow. Its length comes from Pythagoras: square the numbers, add them up and take the square root. That\'s the formula below.',
      purpose: 'It represents an item, such as a user, a title or a word, as a point in space.',
      steps: ['Choose your features and fix their order.', 'Each item becomes one vector of those numbers.', 'Compare items using lengths, distances and angles.'],
      choices: ['The usual length is the straight-line one. An alternative adds up the sizes of the numbers instead, like walking along city streets.'],
      tradeoffs: ['Features on very different scales distort lengths, so rescale them first.'],
      practice: ['In NumPy, `np.linalg.norm(v)` gives the length of a vector.'],
    },
  },

  'dot-product': {
    hook: "How much two people's music tastes point the same way",
    oneLiner: 'A number that measures how much two arrows point the same way.',
    plain: [
      "The dot product multiplies the matching numbers in two vectors and adds them up. It is large and positive when the arrows point the same way, zero when they are at right angles, and negative when they point in opposite directions.",
      "Divide it by both lengths and you get cosine similarity, which only cares about direction, not size. That is how \"people who liked this also liked that\" and searches over embeddings measure how similar two things are.",
    ],
    useWhen: ['You want to measure how similar two users, titles or texts are.', 'You want to understand what a neuron or a linear model computes, because both are dot products of weights and inputs.'],
    watchOut: ["**The plain dot product rewards long arrows.** Use cosine similarity if you only care about direction."],
    notWhen: ["The features are on very different scales. Rescale them first."],
    inWork: 'Recommendation scores, similarity search and every layer of a neural network.',
    formulaExplain: {
      a: 'Each number in the first vector.',
      b: 'The matching number in the second vector.',
      sum: 'Multiply each matching pair, then add them all up.',
      dot: 'The result. It is big when the arrows line up and zero when they are at right angles.',
    },
    tryIt: {
      setup: [
        { label: 'a', value: '(1, 2)', role: 'hyper' },
        { label: 'b', value: '(3, 4)', role: 'gradient' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['Dot product of (1, 2) and (3, 4): 1 × 3 + 2 × 4 = 3 + 8 = 11.', 'For cosine similarity, also find the lengths. Take (3, 4) and (4, 3): their dot product is 12 + 12 = 24.', 'Both have length 5, so cosine similarity = 24 ÷ (5 × 5) = 0.96.', 'That is close to 1, so they point in almost the same direction.'],
        result: 'dot product 11, and cosine similarity 0.96',
      },
      yourTurn: {
        prompt: 'Two more.',
        fields: [
          { label: '(2, 3) · (4, −1) =', answer: 5, role: 'param' },
          { label: 'cosine similarity of (1, 1) and (1, 0) ≈', answer: 0.707, tolerance: 0.002, role: 'param' },
        ],
        hints: ['2 × 4 + 3 × (−1) = 8 − 3.', 'The dot product is 1. The lengths are √2 and 1. Divide 1 by √2.'],
        solution: 'Dot product: 5. Cosine similarity: 1 ÷ √2 ≈ 0.707, which is a 45° angle.',
        success: 'A neuron does exactly this: it takes the dot product of its weights and its inputs.',
      },
    },
    prove: [
      {
        heading: 'Why it measures direction',
        body: [
          'The dot product also equals the two lengths multiplied by the cosine of the angle between the arrows. The cosine is 1 when they point the same way, 0 at a right angle, and −1 when they point opposite ways.',
          'Check it with (3, 0) and (0, 4), which are at a right angle: 3 × 0 + 0 × 4 = 0. And with (3, 0) and (5, 0), which point the same way: 15, which is exactly 3 × 5.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'READ IT',
        q: "Two users' taste vectors have a cosine similarity close to 0. What does that mean?",
        options: ['Their tastes are identical', 'Their tastes are opposite', 'Their tastes are unrelated', 'One of them has no viewing history'],
        answer: 2,
        why: 'A cosine near 0 means the arrows are at roughly a right angle, so their tastes share no direction. Opposite tastes would give a cosine near −1.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what does a dot product of zero mean?',
      model: 'The two vectors are at right angles, so they share no direction at all.',
      check: 'Right angles, or nothing in common.',
    },
    detail: {
      mechanics: 'Multiply the matching numbers in the two vectors, then add up the results. That\'s the formula below. The total is big when the arrows point the same way and zero when they are at right angles.',
      purpose: 'It measures how much two vectors agree, and it is the basic step inside every linear model.',
      steps: ['Line the two vectors up.', 'Multiply each matching pair.', 'Add up the results.', 'For cosine similarity, divide by both lengths.'],
      choices: ['The plain dot product favours long vectors, such as popular titles. Cosine similarity ignores length and compares direction only.'],
      practice: ['In NumPy, `a @ b` gives the dot product. A linear model\'s prediction is the dot product of the features and the weights.'],
    },
  },

  'matrices-data': {
    hook: 'A spreadsheet of rows and columns',
    oneLiner: 'Your dataset is a grid: rows are examples and columns are features.',
    plain: [
      'A dataset with 1,000 customers and 20 facts about each is a grid of numbers with 1,000 rows and 20 columns. That grid is a matrix, usually called X. Each row is one customer, a vector, and each column is one feature.',
      'Thinking of data as a matrix lets you work on the whole table at once. Multiply X by a list of weights, w, and you get a prediction for every row in one step. That one step is what a linear model does.',
    ],
    useWhen: ['You are reasoning about whole datasets at once.'],
    watchOut: ["**Many bugs come from mixing up rows and columns.** Check the shape of your matrix before doing maths with it."],
    notWhen: ["The data has nested or uneven structure, such as sessions inside users or free text. It needs turning into features before it fits a flat grid."],
    inWork: "In pandas, `df.to_numpy()` gives you the matrix X.",
    formulaExplain: {
      x: 'X, the data matrix: one row per example and one column per feature.',
      w: 'w, the weights: one weight per feature.',
      dot: 'Each row\'s features are multiplied by the matching weights and added up.',
      y: 'The result: one prediction for every row, all at once.',
    },
    tryIt: {
      setup: [
        { label: 'ROW', value: '(2, 1)', role: 'hyper' },
        { label: 'w', value: '(3, 4)', role: 'gradient' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['A row has features (2, 1), and the weights are (3, 4).', 'Multiply each feature by its weight and add: 2 × 3 + 1 × 4 = 6 + 4 = 10.', 'With more rows, do the same for each one. A second row (0, 5) gives 0 × 3 + 5 × 4 = 20.'],
        result: 'predictions of 10 and 20',
      },
      yourTurn: {
        prompt: 'X has rows (1, 2) and (3, 1). The weights are w = (2, 1).',
        fields: [
          { label: 'prediction for row 1 =', answer: 4, role: 'param' },
          { label: 'prediction for row 2 =', answer: 7, role: 'param' },
        ],
        hints: ['1 × 2 + 2 × 1.', '3 × 2 + 1 × 1.'],
        solution: 'Row 1: 2 + 2 = 4. Row 2: 6 + 1 = 7.',
        success: 'This one multiplication is what linear regression does to a whole table.',
      },
    },
    prove: [
      {
        heading: 'One multiplication, every prediction',
        body: [
          'Multiplying the matrix X by the weights w takes each row in turn, multiplies its features by the weights and adds them up.',
          'So instead of looping through 1,000 customers one by one, a single multiplication gives all 1,000 predictions. Computers are very fast at this.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'A matrix X has shape 10,000 × 25. What does that mean?',
        options: ['25 examples with 10,000 features each', '10,000 examples with 25 features each', '250,000 examples in total', 'It has 10,025 numbers in it'],
        answer: 1,
        why: 'By convention, rows are examples and columns are features, and the shape is written rows × columns.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what is a row of your data matrix?',
      model: 'It is one example, such as a customer, written as a vector of its feature values.',
      check: 'One example.',
    },
    detail: {
      mechanics: 'Store the dataset as a matrix X, with one row per example and one column per feature. Multiplying X by a list of weights, w, gives a prediction for every row at once. That\'s the formula below.',
      purpose: 'It lets you work with a whole dataset in one go.',
      steps: ['Arrange examples as rows and features as columns.', 'Add a column of 1s if your model needs a starting value, the intercept.', 'Multiply X by w to get all the predictions.'],
      choices: ['Most data is stored as a normal grid. Data that is mostly zeros, like word counts, is stored in a compact "sparse" form.'],
      tradeoffs: ['Working on whole tables is fast, but very large grids can run out of memory.'],
      practice: ['scikit-learn expects X with shape (rows, features).'],
    },
  },

  'matrices-transform': {
    hook: 'Stretching, rotating or squashing a photo',
    oneLiner: 'A matrix moves every point, stretching, turning or squashing space.',
    plain: [
      "Multiplying by a 2 × 2 matrix moves every point on a flat page somewhere new. The trick to reading one is its columns. The first column says where the point (1, 0) ends up, and the second says where (0, 1) ends up. Everything else follows from those two.",
      "Matrices can stretch, rotate, slant or flatten a picture. A layer of a neural network is a matrix like this, followed by a bend. PCA finds the directions along which a cloud of data is most stretched.",
    ],
    useWhen: ['You want to picture what a layer, rotation or projection does to data.'],
    watchOut: ['**Some matrices flatten space onto a line,** and the information that is squashed away can\'t be recovered.'],
    notWhen: ['The relationship is curved. A matrix on its own can only move things in straight-line ways.'],
    inWork: 'Neural network layers, PCA and resizing embeddings all apply matrices like this.',
    tryIt: {
      setup: [{ label: 'STRETCH', value: '[[2, 0], [0, 1]]', role: 'op' }],
      worked: {
        title: 'Worked example',
        steps: ['The matrix [[2, 0], [0, 1]] has first column (2, 0) and second column (0, 1).', 'So (1, 0) lands at (2, 0), and (0, 1) stays put. It stretches things sideways.', 'To move a point, multiply each row by the point and add. (1, 1) goes to (2 × 1 + 0 × 1, 0 × 1 + 1 × 1) = (2, 1).', 'A slant works the same way. [[1, 2], [0, 1]] sends (1, 1) to (1 + 2, 1) = (3, 1).'],
        result: '(1, 1) goes to (2, 1) under the stretch, and to (3, 1) under the slant',
      },
      yourTurn: {
        prompt: 'Two more moves.',
        fields: [
          { label: 'Rotate [[0, −1], [1, 0]]: (1, 0) lands at y =', answer: 1 },
          { label: 'Shear [[1, 1], [0, 1]]: (2, 3) lands at x =', answer: 5 },
        ],
        hints: ['The first column, (0, 1), is where (1, 0) lands.', 'The new x is 1 × 2 + 1 × 3.'],
        solution: '(1, 0) lands at (0, 1), a quarter turn. (2, 3) lands at (5, 3), pushed sideways by its height.',
        success: 'Read the columns and you know the whole transformation.',
      },
    },
    prove: [
      {
        heading: 'Why the columns tell you everything',
        body: [
          'Any point (x, y) is x lots of (1, 0) plus y lots of (0, 1). A matrix keeps straight lines straight, so it moves the point to x lots of where (1, 0) lands plus y lots of where (0, 1) lands.',
          'With columns (2, 0) and (1, 1), the point (3, 2) goes to 3 × (2, 0) + 2 × (1, 1) = (8, 2).',
        ],
      },
      {
        heading: 'How much areas change',
        body: ['For a matrix [[a, b], [c, d]], every area is multiplied by ad − bc, ignoring the sign. This number is called the determinant. For [[2, 1], [0, 1]] it is 2 × 1 − 1 × 0 = 2, so every shape doubles in area. A determinant of 0 means everything is squashed onto a line.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'READ IT',
        q: 'Where does the matrix [[3, 0], [0, 3]] send the point (1, 2)?',
        options: ['(3, 2)', '(3, 6)', '(1, 6)', '(4, 5)'],
        answer: 1,
        why: 'It scales both directions by 3, so (1, 2) becomes (3, 6).',
      },
    ],
    explain: {
      prompt: "In one sentence: what do a matrix's columns tell you?",
      model: 'They show where the basic arrows (1, 0) and (0, 1) end up, which fixes where every other point goes.',
      check: 'Columns show where the axes land.',
    },
    detail: {
      mechanics: 'A matrix moves every point in space. Each column says where one basic direction ends up. The result can be stretched, turned, slanted or flipped, but straight lines always stay straight.',
      purpose: 'It gives you a picture of what models and data transformations actually do.',
      steps: ['Read where each axis lands from the columns.', 'Apply the matrix to a simple shape to see the effect.', 'To do one move after another, multiply the matrices together.'],
      choices: ['Common moves are stretching, turning, slanting and flattening onto a line.'],
      tradeoffs: ['Order matters. Turning then stretching gives a different result from stretching then turning.'],
      practice: ['Rescaling features is a stretch. PCA is a turn that lines the data up with its main directions.'],
    },
  },

  'matrix-multiplication': {
    notWhen: [],
    hook: 'Recipes times ingredient prices gives the cost of each recipe',
    oneLiner: 'Many dot products at once. The core operation of machine learning.',
    plain: [
      "A recipe uses 2 eggs and 1 bag of flour. Eggs cost 30p and flour costs £1. The recipe costs 2 × 0.30 + 1 × 1 = £1.60. That is a dot product of the amounts and the prices. Stack all your recipes as rows of one matrix, and the prices as a column of another, and multiplying the two costs the whole menu at once.",
      "Each number in a matrix product is one of these dot products: a row of the first matrix with a column of the second. Running a model on a whole dataset is one matrix multiplication, and chips like GPUs exist largely to do this quickly.",
    ],
    useWhen: ['You want to score every row with a model at once.', 'You are chaining transformations, like one neural network layer after another.'],
    watchOut: [
      '**The inner sizes must match.** You can multiply (n × k) by (k × m), but not (n × k) by (m × k).',
      '**Order matters.** A times B is usually different from B times A.',
    ],
    inWork: 'Predictions from a linear model are literally X @ w + b.',
    formulaExplain: {
      row: 'A row of the first matrix, such as one recipe: how much of each ingredient it uses.',
      col: 'A column of the second matrix, such as one price list: what each ingredient costs.',
      dot: 'Multiply matching amounts and prices, then add them up.',
      out: 'One number in the result, such as the cost of recipe i at price list j.',
    },
    tryIt: {
      setup: [{ label: 'PRICES', value: 'egg £0.30, flour £1', role: 'gradient' }],
      worked: {
        title: 'Worked example',
        steps: ['Recipe A uses 2 eggs and 1 bag of flour.', 'Its cost is the dot product of amounts and prices: 2 × 0.30 + 1 × 1 = £1.60.', 'Plain numbers work the same way. The row (2, 1) times the column (5, 3) is 2 × 5 + 1 × 3 = 13.'],
        result: 'recipe A costs £1.60, and (2, 1) times (5, 3) is 13',
      },
      yourTurn: {
        prompt: 'More dot products.',
        fields: [
          { label: 'Recipe B (3 eggs, 2 flour) costs £', answer: 2.9, tolerance: 0.01, role: 'param' },
          { label: 'row (1, 2) times column (3, 4) =', answer: 11, role: 'param' },
        ],
        hints: ['3 × 0.30 + 2 × 1.', '1 × 3 + 2 × 4.'],
        solution: 'Recipe B: 0.90 + 2 = £2.90. Row times column: 3 + 8 = 11.',
        success: 'Stack every recipe as a row and you can cost the whole menu with one multiplication.',
      },
    },
    prove: [
      {
        heading: 'How the shapes fit together',
        body: [
          'Say A is 3 recipes by 2 ingredients, and B is 2 ingredients by 4 price lists. Each recipe row has 2 numbers and each price column has 2 numbers, so they can be dotted together.',
          'The result has one number for each recipe and price list: 3 × 4. The shared middle size, 2 ingredients, disappears in the adding up.',
        ],
      },
      {
        heading: 'Why order matters',
        body: ['A times B applied to a point means "do B first, then A". Rotating a picture and then stretching it sideways gives a different shape from stretching it first and then rotating it. So the order of the matrices changes the answer.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'SHAPES',
        q: 'X is 1,000 rows by 20 features, and w has 20 weights. What do you get from X @ w?',
        options: ['20 numbers, one per feature', '1,000 predictions, one per row', 'A 1,000 × 20 table', 'An error, because the shapes don\'t fit'],
        answer: 1,
        why: 'Each of the 1,000 rows is dotted with the 20 weights, giving one prediction per row.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what is each number in a matrix product?',
      model: 'It is the dot product of one row from the first matrix with one column from the second.',
      check: 'A row dotted with a column.',
    },
    detail: {
      mechanics: 'Each number in the product of A and B is a row of A dotted with a column of B. That\'s the formula below. The inner sizes must match: a 3 × 2 matrix times a 2 × 4 matrix gives a 3 × 4 result.',
      purpose: 'It is the core calculation behind models, embeddings and neural networks.',
      steps: ['Check that the inner sizes match.', 'For each row of A and column of B, work out the dot product.', 'Put it in the matching row and column of the result.'],
      tradeoffs: ['The work grows quickly with size, which is why specialised chips matter for big models.'],
      practice: ['In NumPy, `A @ B` multiplies matrices. A neural network layer is `X @ W + b`.'],
    },
  },

  rank: {
    hook: 'Height in cm and height in inches: one column is redundant',
    oneLiner: 'How many columns carry genuinely new information.',
    plain: [
      "If your data has height in centimetres and height in inches, the second column adds nothing new. You can always work it out from the first. A column that can be built from other columns is called linearly dependent. The rank of a matrix counts the columns that carry genuinely new information.",
      "This matters for regression. If two columns say the same thing, the model can't tell how much credit to give each, so the coefficients become unstable or impossible to work out.",
    ],
    useWhen: ['You want to understand why regression coefficients are jumping around wildly.'],
    watchOut: ['**Near-duplicates cause the same problem as exact ones.** Two columns that are 99% correlated make coefficients very unstable.'],
    notWhen: ["You are using tree models, which aren't affected in the same way."],
    inWork: 'When turning categories into yes/no columns for a regression, you drop one column, because otherwise the columns always add up to the intercept column.',
    prove: [
      {
        heading: 'Spotting a redundant column',
        body: [
          'Say column C is always A + B, such as total minutes = morning minutes + evening minutes. Then C carries no new information.',
          'Three columns, but only two independent ones, so the rank is 2. Removing C loses nothing.',
        ],
      },
      {
        heading: 'Why regression struggles',
        body: [
          "Say total = morning + evening, and all three are in the model. Putting a weight of 1 on total predicts exactly the same as putting a weight of 1 on morning and on evening instead. There are endless equally good answers, so the maths can't settle on one.",
          'Near-duplicates are almost as bad. Tiny changes in the data swing the coefficients wildly. Regularisation, such as ridge regression, calms this down.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'Why do you drop one yes/no column when turning a category into columns for linear regression?',
        options: ['To save memory', 'Because the columns always add up to 1, which duplicates the intercept', 'Because it always improves accuracy', 'Because the dropped category is the least important'],
        answer: 1,
        why: 'Every row has a 1 in exactly one of the columns, so together they always add up to 1. That repeats the intercept and leaves the model with redundant columns.',
      },
    ],
    explain: {
      prompt: "In one sentence: what does a matrix's rank tell you?",
      model: 'It tells you how many of its columns carry genuinely new information.',
      check: 'Independent columns.',
    },
    detail: {
      mechanics: "Columns are independent if none of them can be made by combining the others. The rank counts how many independent columns there are, so duplicated or derived columns add nothing to it.",
      purpose: 'It spots redundant features that break or destabilise models.',
      steps: ['Look for columns that are exact combinations of others, such as a total.', 'Check the rank, or look at a correlation table for near-duplicates.', 'Drop or combine the redundant columns.'],
      choices: ['Exact duplicates break the maths completely. Near-duplicates, called multicollinearity, make it unstable. A score called VIF measures how bad that is.'],
      tradeoffs: ['Removing closely related features steadies the coefficients, at a small cost to fit.'],
      practice: ['In NumPy, `np.linalg.matrix_rank(X)` gives the rank.'],
    },
  },

  projections: {
    hook: 'Your shadow on the floor',
    oneLiner: 'The shadow one arrow casts along another.',
    plain: [
      "Shine a light straight down on an arrow held at an angle, and it casts a shadow on the floor. That shadow is its projection: the part of the arrow that points along the floor. The rest of the arrow points straight up, at right angles to the floor.",
      "Least-squares regression is a projection too. Out of all the predictions the model could possibly make, it picks the one closest to the real outcomes. What's left over, the errors, points at right angles to every feature.",
    ],
    useWhen: ['You want to understand regression as geometry.', 'You want to remove one component from data, such as a trend or an average.'],
    watchOut: ['**Use a direction of length 1,** or divide by the direction\'s length squared, or the shadow comes out the wrong size.'],
    notWhen: ['The relationship is strongly curved. A flat shadow misses the curve.'],
    inWork: 'The errors from a linear regression and the scores from PCA are both projections.',
    tryIt: {
      setup: [{ label: 'VECTOR', value: '(2, 2)', role: 'param' }],
      worked: {
        title: 'Worked example',
        steps: ['The shadow of (3, 4) on the floor, the direction (1, 0), is (3, 0). Its length is 3.', 'For a slanted direction of length 1, the shadow length is the dot product.', 'The direction (0.8, 0.6) has length 1. The shadow of (3, 4) along it is 3 × 0.8 + 4 × 0.6 = 2.4 + 2.4 = 4.8.'],
        result: 'shadow lengths 3 and 4.8',
      },
      yourTurn: {
        prompt: 'Now project (2, 2).',
        fields: [
          { label: 'onto direction (1, 0): length =', answer: 2 },
          { label: 'onto unit direction (0.6, 0.8): length =', answer: 2.8, tolerance: 0.01 },
        ],
        hints: ['Work out (2, 2) · (1, 0).', '2 × 0.6 + 2 × 0.8.'],
        solution: 'Onto (1, 0): 2. Onto (0.6, 0.8): 1.2 + 1.6 = 2.8.',
        success: 'With a direction of length 1, the shadow\'s length is just the dot product.',
      },
    },
    prove: [
      {
        heading: 'Why the shadow is the closest point',
        body: [
          "The shadow and what's left over meet at a right angle. Any other point on the floor would be further from the tip of the arrow, by Pythagoras.",
          'So the shadow is the closest you can get to the arrow while staying on the floor.',
        ],
      },
      {
        heading: 'Regression as a shadow',
        body: ['All the predictions a linear model could make form a flat "floor" built from the feature columns. Least squares drops the real outcomes straight down onto that floor. The leftover errors stick straight up, at right angles to every feature, which is exactly the condition the regression formula solves.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'CONNECT',
        q: 'In least-squares regression, the leftover errors are…',
        options: ['Pointing the same way as the features', 'At right angles to every feature', 'Always zero', 'Biggest for the largest predictions'],
        answer: 1,
        why: 'Least squares projects the real outcomes onto the space the features can reach. What is left over sticks out at right angles to it.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what is a projection?',
      model: 'It is the part of a vector that points along a chosen direction, like its shadow on that line.',
      check: 'A shadow along a direction.',
    },
    detail: {
      mechanics: "To project vector a onto direction b, take their dot product, divide by b's length squared, and multiply b by the result. That gives the shadow. What's left over is at right angles to b.",
      purpose: "It splits a vector into the part along a direction and the part that direction can't explain.",
      steps: ['Work out the dot product of a and b.', 'Divide it by b · b, the length of b squared.', 'Multiply b by that number to get the shadow.', 'Subtract the shadow from a to get what is left over.'],
      tradeoffs: ['Keeping only the shadow throws away whatever points the other way.'],
      practice: ['PCA projects each row of data onto the directions where the data varies most.'],
    },
  },

  eigen: {
    hook: 'The axis a spinning globe turns around',
    oneLiner: 'The directions a transformation only stretches, never turns.',
    plain: [
      "When a matrix moves space, most arrows end up pointing somewhere new. But a few special arrows keep their direction and only get longer or shorter. They are called eigenvectors, and how much each one is stretched is its eigenvalue.",
      "Like the axis a spinning globe turns around, they reveal a transformation's natural directions. For a covariance matrix, the eigenvectors are the directions along which the data spreads out most, which is exactly what PCA finds.",
    ],
    useWhen: ['You are using PCA to reduce the number of features.', 'You want to understand what happens when something is applied over and over, as in rankings like PageRank.'],
    watchOut: ['**A pure rotation has no eigenvectors** on a flat page, because every arrow gets turned.'],
    notWhen: ["You just need predictions. Eigenvectors help explain models more than build them."],
    inWork: 'PCA works out the eigenvectors of the covariance matrix and sorts them by eigenvalue.',
    formulaExplain: {
      A: 'A, the transformation: the matrix that moves space.',
      v: 'v, an eigenvector: a direction that A doesn\'t turn.',
      l: 'λ (lambda), the eigenvalue: how much A stretches that direction. A negative value flips it round.',
    },
    tryIt: {
      setup: [{ label: 'MATRIX', value: '[[2, 0], [0, 3]]', role: 'op' }],
      worked: {
        title: 'Worked example',
        steps: ['[[2, 0], [0, 3]] sends (1, 0) to (2, 0). Same direction, twice as long, so the eigenvalue is 2.', 'It sends (0, 1) to (0, 3), so that eigenvalue is 3.', 'To check a direction on any matrix, apply the matrix and see if the result is a multiple of the original.', '[[3, 1], [1, 3]] sends (1, 1) to (3 + 1, 1 + 3) = (4, 4), which is 4 × (1, 1). So (1, 1) is an eigenvector with eigenvalue 4.'],
        result: 'eigenvalues 2 and 3, and (1, 1) stretched by 4',
      },
      yourTurn: {
        prompt: 'Find the stretch.',
        fields: [
          { label: '[[4, 0], [0, 1]]: largest eigenvalue =', answer: 4, role: 'hyper' },
          { label: '[[2, 1], [1, 2]]: (1, 1) is stretched by', answer: 3, role: 'hyper' },
        ],
        hints: ['A matrix with zeros off the diagonal stretches each axis by its diagonal number.', '[[2, 1], [1, 2]] sends (1, 1) to (2 + 1, 1 + 2).'],
        solution: 'The largest eigenvalue is 4. (1, 1) goes to (3, 3), which is 3 × (1, 1), so it is stretched by 3.',
        success: 'If applying the matrix leaves an arrow pointing the same way, you have found an eigenvector.',
      },
    },
    prove: [
      {
        heading: 'The other direction',
        body: [
          '[[2, 1], [1, 2]] stretches (1, 1) by 3. What about (1, −1)? Applying the matrix gives (2 − 1, 1 − 2) = (1, −1).',
          'Unchanged, so it is also an eigenvector, with eigenvalue 1. This matrix stretches along one diagonal by 3 and leaves the other diagonal alone.',
        ],
      },
      {
        heading: 'Why PCA uses them',
        body: ["A covariance matrix describes how a cloud of data spreads out. Its eigenvector with the biggest eigenvalue points along the cloud's longest stretch. The eigenvalue is the amount of spread in that direction, so sorting by eigenvalue ranks the directions by importance."],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'CONNECT',
        q: 'In PCA, the first principal component is…',
        options: ['The first column of the data', 'The eigenvector of the covariance matrix with the largest eigenvalue', 'The average of each column', 'The column with the biggest numbers'],
        answer: 1,
        why: 'It is the direction along which the data spreads out most, which is the covariance matrix\'s eigenvector with the biggest eigenvalue.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what makes a vector an eigenvector?',
      model: "Applying the matrix only stretches or shrinks it, without changing its direction.",
      check: 'The direction stays the same.',
    },
    detail: {
      mechanics: 'Most vectors get turned when a matrix A acts on them. An eigenvector, v, only gets stretched, by its eigenvalue, λ. So A applied to v equals λ times v. That\'s the formula below.',
      purpose: 'It finds the natural directions of a transformation or a dataset.',
      steps: ['Apply the matrix to a direction.', 'Check whether the result points the same way.', 'If it does, the stretch factor is the eigenvalue.'],
      choices: ["For a covariance matrix, the eigenvectors are PCA's components and the eigenvalues are how much the data spreads along each."],
      tradeoffs: ['Big matrices need a computer. Very small eigenvalues are a sign that some features are near-duplicates.'],
      practice: ['In NumPy, `np.linalg.eigh` finds eigenvectors of symmetric matrices like covariance matrices.'],
    },
  },

  svd: {
    hook: 'Splitting a picture into layers, from rough to fine detail',
    oneLiner: 'Split any table into layers, from the strongest pattern to the faintest.',
    plain: [
      "Singular value decomposition, or SVD, breaks any table of numbers into a stack of simple layers. Each layer is one pattern across the rows combined with one pattern across the columns, and each has a strength. Keep only the strongest few layers and you get the best possible small summary of the table.",
      "A photo keeps its recognisable shape with just a handful of layers. A table of users by titles squashes down into a few \"taste\" patterns, such as how much someone likes drama versus comedy.",
    ],
    useWhen: ['You want to compress data, remove noise or find hidden patterns, such as tastes for recommendations.'],
    watchOut: ["**Classic SVD needs every cell filled in.** Recommendation tables are mostly empty, so recommenders use adapted versions."],
    notWhen: ['The structure is curved rather than made of straight-line patterns.'],
    inWork: 'Matrix factorisation for recommendations works on the same idea.',
    prove: [
      {
        heading: 'Every matrix is turn, stretch, turn',
        body: [
          'SVD shows that any matrix does three simple things in order. It turns space, stretches it along its axes by amounts called singular values, then turns it again.',
          'The stretches are sorted from biggest to smallest. The big ones are the strong patterns and the small ones are faint detail or noise.',
        ],
      },
      {
        heading: 'Why keeping the top layers works',
        body: ['If you keep only the strongest few layers, no other summary of the same size can get closer to the original table. The error you are left with comes only from the layers you dropped, which were the weakest ones.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'What do the largest singular values capture?',
        options: ['The noise in the data', 'The strongest patterns in the data', 'The missing values', 'How many rows there are'],
        answer: 1,
        why: 'Keeping the layers with the largest singular values keeps the strongest patterns and drops the faint, noisy ones.',
      },
    ],
    explain: {
      prompt: 'In one sentence: why keep only the top few layers of an SVD?',
      model: 'They capture most of the structure in far fewer numbers, and leave out the faint layers that are mostly noise.',
      check: 'Most of the structure, less noise.',
    },
    detail: {
      mechanics: 'SVD splits any table into layers. Each layer is a pattern across the rows times a pattern across the columns, with a strength. Keeping only the strongest layers gives the best possible small version of the table.',
      purpose: 'It compresses tables and finds hidden patterns, like taste dimensions in ratings.',
      steps: ['Break the table into its layers.', 'Sort the layers by strength.', 'Keep the strongest few.', 'Rebuild an approximate table from them.'],
      choices: ['For small tables, work out every layer. For huge, mostly empty tables, faster methods find just the top few.'],
      tradeoffs: ['Fewer layers mean more compression but less detail.'],
      evaluate: ['Check what share of the total variation the layers you kept account for.'],
      practice: ['In scikit-learn, `TruncatedSVD` finds the top layers of large, sparse tables.'],
    },
  },
};
