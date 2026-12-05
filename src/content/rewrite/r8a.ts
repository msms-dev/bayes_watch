import type { Rewrite } from './types.ts';

/** Layer 8, part 1: clustering, rewritten in the app's voice (docs/voice.md). */
export const r8a: Record<string, Rewrite> = {
  'k-means': {
    hook: 'Placing ice-cream vans along a beach',
    oneLiner: "Find k groups by repeatedly moving each group's centre to the middle of its members.",
    plain: [
      "Put 3 ice-cream vans on a beach at random. Every sunbather walks to the nearest van. Then each van drives to the middle of its customers. Some sunbathers now have a closer van, so they switch. Repeat until nobody switches. The 3 groups of customers are your clusters.",
      "That is k-means, where k is the number of groups you ask for. It is fast and simple. But it assumes the groups are roughly round and similar in size, and you have to choose k yourself.",
    ],
    useWhen: ['You want a quick segmentation of customers or content.', 'You want to sum up many points with a few representative ones.'],
    watchOut: [
      '**Rescale features first.** Otherwise the feature with the biggest numbers decides everything.',
      '**The choice of k changes everything.** Use silhouette scores and business sense.',
      '**Long, curved or nested groups break it.**',
      "**Different random starts can give different answers.** Run it several times and keep the best.",
    ],
    notWhen: ['The groups are oddly shaped or very different in size. Try DBSCAN or Gaussian mixtures.'],
    inWork: 'Building audience segments for content strategy.',
    formulaExplain: {
      x: 'The squared distance from each point to the centre of its group.',
      mu: "The group's centre: the average position of its members.",
      min: 'k-means looks for the centres that make the total of these squared distances as small as possible, giving the tightest groups.',
    },
    tryIt: {
      setup: [{ label: 'CLUSTER MEMBERS', value: '(1, 2), (3, 4), (5, 6)', role: 'param' }],
      worked: {
        title: 'Worked example',
        steps: ['A group has three members: (0, 0), (2, 4) and (4, 2).', 'Average the x values: (0 + 2 + 4) ÷ 3 = 2.', 'Average the y values: (0 + 4 + 2) ÷ 3 = 2.', 'The centre moves to (2, 2).'],
        result: 'new centre (2, 2)',
      },
      yourTurn: {
        prompt: "Now move this group's centre. Its members are (1, 2), (3, 4) and (5, 6).",
        fields: [
          { label: 'new centre x =', answer: 3, role: 'hyper' },
          { label: 'new centre y =', answer: 4, role: 'hyper' },
        ],
        hints: ['(1 + 3 + 5) ÷ 3.', '(2 + 4 + 6) ÷ 3.'],
        solution: 'The centre moves to (3, 4).',
        success: "Assign each point to its nearest centre, move each centre to the average, and repeat. That's all of k-means.",
      },
    },
    prove: [
      {
        heading: 'Why it always settles down',
        body: [
          'Each step can only make the groups tighter, or leave them the same. Moving a point to a closer centre shortens its distance. And for any group, its average is the point with the smallest total squared distance to the members.',
          'Since the total keeps falling and there are only so many ways to divide the points, it must eventually stop. But it can stop at a decent answer rather than the best one, which is why you run it from several random starts.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'SPOT THE PROBLEM',
        q: 'You cluster users on "minutes watched" (0 to 10,000) and "age" (18 to 80) without rescaling. What happens?',
        options: ['Balanced clusters', 'The clusters split almost entirely on minutes watched', 'The clusters split mostly on age', 'The algorithm fails to run'],
        answer: 1,
        why: 'Distances are dominated by the feature with the biggest numbers. A gap of 1,000 minutes swamps any gap in age.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what are the two repeating steps of k-means?',
      model: 'Assign each point to its nearest centre, then move each centre to the average of its points.',
      check: 'Assign, then move.',
    },
    detail: {
      mechanics: 'k-means places k centres, assigns each point to its nearest centre, then moves each centre to the middle of its points. It repeats until nothing changes. The aim is to make the total squared distance from points to their centres as small as possible. That\'s the formula below.',
      purpose: 'It splits data into k tight groups.',
      steps: ['Rescale the features.', 'Choose k, and choose starting centres spread well apart.', 'Assign each point to its nearest centre.', 'Move each centre to the average of its points, and repeat.'],
      choices: ['k-means suits round groups of similar size. Gaussian mixtures allow overlapping, stretched groups. DBSCAN handles odd shapes and outliers.'],
      tradeoffs: ['Fast and simple, but it assumes round groups and gets pulled around by outliers.'],
      evaluate: ['Use an elbow plot and silhouette scores, and ask whether the segments lead to different actions.'],
      practice: ['Describe each cluster by its feature averages, so you can give the segments names. In scikit-learn, `n_init=10` runs 10 random starts.'],
    },
  },

  'hierarchical-clustering': {
    hook: 'A family tree of species',
    oneLiner: 'Build a family tree of your data, then cut it wherever you like.',
    plain: [
      "Start with every item as its own group. Find the two most similar groups and merge them. Repeat until everything is in one group. Recording each merge gives a tree diagram, called a dendrogram, showing which items are most alike.",
      "Cutting the tree low gives many small, tight groups. Cutting it high gives a few broad ones. So you don't need to choose the number of groups up front.",
    ],
    useWhen: ['You want to see structure at several levels, such as genres, sub-genres and micro-genres.', 'Your dataset is small or medium-sized.'],
    watchOut: [
      '**How you measure the distance between groups changes the tree a lot.**',
      '**It is slow on large datasets.**',
    ],
    notWhen: ['You have millions of points. Use k-means instead.'],
    inWork: 'Grouping titles into a genre tree by how much their audiences overlap.',
    prove: [
      {
        heading: 'Measuring the distance between groups',
        body: [
          'To merge "the closest groups", you need a rule for how far apart two groups are. You could use their closest pair of members, their furthest pair, or the average across all pairs.',
          "Ward's method, the usual default, merges whichever pair of groups makes the total spread grow the least. It builds compact groups of similar size, a bit like k-means done step by step.",
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'In a dendrogram, what does the height at which two branches join show?',
        options: ['How many items they contain', 'How different the two groups are', 'Their order in the data', 'How long the merge took'],
        answer: 1,
        why: 'A higher join means the groups were further apart when they were merged.',
      },
    ],
    explain: {
      prompt: "In one sentence: why doesn't hierarchical clustering need the number of groups up front?",
      model: 'It builds the full tree of merges, and you choose the number of groups afterwards by where you cut it.',
      check: 'Cut the tree later.',
    },
    detail: {
      mechanics: 'Start with every point as its own group and repeatedly merge the two closest groups, recording each merge. The dendrogram shows the whole family tree, and cutting it at a chosen height gives the clusters.',
      purpose: "It shows how groups sit inside bigger groups, without choosing the number up front.",
      steps: ['Choose how to measure the distance between groups.', 'Merge the closest pair, again and again.', 'Draw the dendrogram.', 'Cut where merges start joining very different groups.'],
      choices: ["Ward's method gives compact groups and is a good default. Using the closest pair tends to make long, straggly chains."],
      tradeoffs: ['Insightful for small data, but slow and memory-hungry on large datasets.'],
      practice: ["Good for grouping a few hundred titles or genres. In Python, `scipy`'s `linkage` and `dendrogram` functions do it."],
    },
  },

  dbscan: {
    hook: 'Crowds forming at a festival',
    oneLiner: 'Clusters are crowded places, and loners are noise.',
    plain: [
      "Look down on a festival field. Crowds have formed around the stages, and a few people wander alone between them. DBSCAN finds clusters the same way: a point with enough neighbours close by is in a crowd. Crowds grow by joining up with neighbouring crowded points.",
      "Points in empty areas are labelled noise rather than forced into a group. It finds clusters of any shape and doesn't need you to choose how many. But you do have to choose what counts as \"close by\".",
    ],
    useWhen: ['Your groups are oddly shaped, your data has outliers, or you are working with locations.'],
    watchOut: [
      '**One distance can\'t suit both tight and loose groups.**',
      '**Rescale features first,** because "close by" depends on the units.',
    ],
    notWhen: ['Your groups have very different densities. Try HDBSCAN.'],
    inWork: 'Spotting geographic hotspots of viewing or events.',
    prove: [
      {
        heading: 'Crowds, edges and loners',
        body: [
          'Choose a radius, say 1 km, and a minimum crowd size, say 5. A point with at least 5 points within 1 km, counting itself, is a core point.',
          "A point within 1 km of a core point, but without enough neighbours itself, sits on the edge of that crowd. Everything else is noise.",
        ],
      },
      {
        heading: 'Why any shape works',
        body: ['Core points within the radius of each other join the same cluster. Because these links chain from one crowded point to the next, a cluster can snake along a river or curve round a lake.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'What does DBSCAN do with isolated points far from any crowd?',
        options: ['Forces them into the nearest cluster', 'Labels them as noise', 'Removes them from the dataset', 'Makes each one its own cluster'],
        answer: 1,
        why: "They aren't part of any crowded region, so they don't belong to a cluster.",
      },
    ],
    explain: {
      prompt: 'In one sentence: how does DBSCAN decide what a cluster is?',
      model: 'A cluster is a region where points have enough neighbours close by, grown by linking crowded points together.',
      check: 'Crowded, linked regions.',
    },
    detail: {
      mechanics: 'A point is a core point if enough neighbours sit within a set distance. Clusters grow by linking core points that are close together. Points in empty areas are labelled noise.',
      purpose: 'It finds clusters of any shape and flags outliers automatically.',
      steps: ['Rescale the features.', 'Choose the radius, using a plot of each point\'s distance to its nearest neighbours.', 'Choose the minimum crowd size, often twice the number of features.', 'Run it, then look at the clusters and the noise.'],
      choices: ['HDBSCAN handles groups of different densities and needs less tuning.'],
      tradeoffs: ["You don't choose the number of clusters, but results are sensitive to the radius."],
      practice: ['Useful for location data and for spotting anomalies. In scikit-learn, it is `DBSCAN`.'],
    },
  },

  gmm: {
    hook: 'Two overlapping height distributions',
    oneLiner: 'Soft clusters: each point belongs partly to every group.',
    plain: [
      "Plot the heights of a mixed group of adults and you get two overlapping bell curves, one for each sex. Someone 170 cm tall could belong to either. A Gaussian mixture model describes data as several overlapping bell curves like this.",
      "Instead of a single label, each point gets a probability of belonging to each group, so someone in the overlap might be 60/40. The groups can also be stretched or tilted, which k-means can't handle.",
    ],
    useWhen: ['Your segments overlap.', 'You care how certain each assignment is.'],
    watchOut: [
      '**You have to choose the number of groups.** A score called BIC helps.',
      '**A group can shrink onto a single point** and break the fit, unless you add a safeguard.',
    ],
    notWhen: ['The groups are clearly not bell-shaped.'],
    inWork: 'Soft viewer segments, where someone can be part "family viewer" and part "late-night drama".',
    formulaExplain: {
      a: "Group 1's share of the population times how well group 1's curve fits this point.",
      b: 'The same calculation for every group, added together.',
      div: "Dividing gives group 1's share of the total. This is Bayes' rule again.",
      r: "The point's soft membership of group 1, called its responsibility.",
    },
    tryIt: {
      setup: [
        { label: 'π', value: '0.5 / 0.5', role: 'hyper' },
        { label: 'DENSITIES', value: '0.3 / 0.1', role: 'gradient' },
      ],
      worked: {
        title: 'Worked example',
        steps: ["A point fits group 1's curve with height 0.3 and group 2's with 0.1. The groups are equally common.", 'Weight each fit: 0.5 × 0.3 = 0.15 and 0.5 × 0.1 = 0.05.', 'Group 1\'s share: 0.15 ÷ (0.15 + 0.05) = 0.75.', 'Now say only 25% of people are in group 1. The weights become 0.25 × 0.3 = 0.075 and 0.75 × 0.1 = 0.075, so the share falls to 0.5.'],
        result: '0.75 with equal groups, 0.5 when group 1 is rarer',
      },
      yourTurn: {
        prompt: 'A viewing session fits the "casual" curve with height 0.2 and the "binge" curve with 0.6.',
        fields: [
          { label: 'P(casual) with π = 0.5 each =', answer: 0.25, role: 'param' },
          { label: 'P(casual) if 80% are casual =', answer: 0.571, tolerance: 0.01, role: 'param' },
        ],
        hints: ['Weights: 0.1 and 0.3. Then 0.1 ÷ (0.1 + 0.3).', 'Weights: 0.8 × 0.2 = 0.16 and 0.2 × 0.6 = 0.12. Then 0.16 ÷ 0.28.'],
        solution: 'Equal groups: 0.25. If 80% are casual: about 0.57.',
        success: 'How common a group is matters as much as how well its curve fits.',
      },
    },
    prove: [
      {
        heading: 'How it learns',
        body: [
          "Start with rough guesses for each group's curve. Step 1: work out every point's soft membership of each group, as in the example. Step 2: redraw each group's curve using its members, counting each point by its membership.",
          'Repeat the two steps. Each round fits the data at least as well as the last. k-means is the special case where every membership is forced to be all or nothing.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'How does a Gaussian mixture model differ from k-means?',
        options: ['It needs labelled data', 'It gives probabilities of membership and allows stretched groups', 'It finds the number of groups automatically', 'It only ever finds 2 groups'],
        answer: 1,
        why: 'Soft memberships and flexible shapes are its advantages.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what is soft clustering?',
      model: 'Giving each point a probability of belonging to each group, rather than a single label.',
      check: 'Probabilities, not labels.',
    },
    detail: {
      mechanics: "Each group is a bell curve. A point's membership of group 1 is group 1's share times how well its curve fits, divided by the same total for all groups. That\'s the formula below. Points belong partly to every group.",
      purpose: 'It gives soft clusters with flexible shapes.',
      steps: ['Choose the number of groups.', 'Work out soft memberships, then redraw each group\'s curve from its members.', 'Repeat until it settles.'],
      choices: ['Groups can be allowed any stretched shape, or kept simpler, such as round.'],
      tradeoffs: ['More flexible than k-means, but needs more data and can overfit.'],
      evaluate: ['Use BIC to choose the number of groups. Lower is better.'],
      practice: ['Useful when users sit between segments. In scikit-learn, it is `GaussianMixture`.'],
    },
  },

  'choosing-k': {
    hook: 'How snugly does each point sit in its group?',
    oneLiner: 'Is this segmentation real, useful, or just tidy-looking?',
    plain: [
      'Clustering always gives you groups, even on random noise. So you need to check whether they are real. One check is the silhouette score. For each point, it compares how close the point is to its own group with how close it is to the next nearest group.',
      "A score near 1 means the point sits snugly in its group. Near 0 means it's on the fence, and below 0 means it's probably in the wrong group. But the final test is usefulness: would the business do something different for each segment?",
    ],
    useWhen: ['You plan to present or act on any clustering.'],
    watchOut: [
      '**Clustering always finds groups,** even in random noise.',
      '**Check the groups are stable.** If a new sample gives different groups, they aren\'t real.',
    ],
    notWhen: ['Business rules already define the segments, such as plan type or region. Use those instead.'],
    inWork: 'Choosing between 4 and 6 audience segments.',
    formulaExplain: {
      d: "a is the point's average distance to its own group. b is its average distance to the nearest other group. The gap b − a says how much closer it is to home.",
      m: 'The larger of a and b.',
      div: 'Dividing by it keeps the score between −1 and 1.',
      s: 'The silhouette score. Near 1 is snug, near 0 is on the fence, and below 0 is probably in the wrong group.',
    },
    tryIt: {
      setup: [
        { label: 'a', value: '1', role: 'hyper' },
        { label: 'b', value: '4', role: 'gradient' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['A point is 1 away from its own group on average, and 4 away from the next.', 's = (4 − 1) ÷ 4 = 0.75. It sits snugly.', 'Another point is 3 from its own group and 3.6 from the next.', 's = (3.6 − 3) ÷ 3.6 ≈ 0.17. It is close to the fence.'],
        result: '0.75 and about 0.17',
      },
      yourTurn: {
        prompt: 'Point P has a = 2 and b = 5. Point Q has a = 4 and b = 4.4.',
        fields: [
          { label: 's for P =', answer: 0.6, role: 'param' },
          { label: 's for Q =', answer: 0.091, tolerance: 0.01, role: 'param' },
        ],
        hints: ['(5 − 2) ÷ 5.', '(4.4 − 4) ÷ 4.4.'],
        solution: 'P: 3 ÷ 5 = 0.6, clearly placed. Q: 0.4 ÷ 4.4 ≈ 0.09, on the fence.',
        success: 'Average the scores across all points, and compare the averages for different numbers of groups.',
      },
    },
    prove: [
      {
        heading: "Why the spread alone can't choose k",
        body: [
          'The total spread inside groups always falls as you add more groups. With one group per point, it is zero.',
          'So instead you look for the elbow: the point where adding another group stops reducing the spread much. That is where extra groups stop describing anything real.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'Most points have a silhouette score near 0. What does that mean?',
        options: ['The clusters are perfect', 'Points sit between groups, so the groups are poorly separated', 'There are too few points', 'The features are in the wrong units'],
        answer: 1,
        why: 'Near 0 means a point is about as close to another group as to its own.',
      },
    ],
    explain: {
      prompt: "In one sentence: what's the real test of a segmentation?",
      model: 'Whether the segments are stable and lead to genuinely different actions.',
      check: 'Stable, and leads to action.',
    },
    detail: {
      mechanics: "The silhouette score compares a point's average distance to its own group, a, with its distance to the nearest other group, b. The gap b − a, divided by the larger of the two, gives a score from −1 to 1. That\'s the formula below.",
      purpose: 'It judges whether a clustering is real and useful, and how many groups to use.',
      steps: ['Try a range of values for k.', 'Plot the spread and the average silhouette score for each.', 'Check the groups stay the same with different random starts and samples.', 'Ask whether each segment leads to a different action.'],
      choices: ['The elbow method, the silhouette score, the gap statistic, or BIC for Gaussian mixtures.'],
      tradeoffs: ['The statistics and business usefulness often disagree. Usefulness wins.'],
      evaluate: ['An average silhouette above about 0.5 suggests strong groups. Below 0.25 suggests weak ones.'],
      practice: ['Name each segment and its action. If two segments get the same action, merge them.'],
    },
  },
};
