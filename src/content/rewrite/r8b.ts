import type { Rewrite } from './types.ts';

/** Layer 8, part 2: shrinking and searching data, rewritten in the app's voice (docs/voice.md). */
export const r8b: Record<string, Rewrite> = {
  pca: {
    hook: 'Finding the best camera angle for a 3D object',
    oneLiner: 'Find the best camera angle: the directions in which the data varies most.',
    plain: [
      "Photograph a teapot from the side and you can see its spout, handle and shape. Photograph it from directly above and you see a circle. The side view keeps far more of the information. PCA, short for principal component analysis, finds the best \"camera angles\" for data.",
      "It creates new axes, called components, ordered by how much of the data's variation they capture. Keep the first few and you can squash many related features into a handful, for plotting, removing noise or speeding up other models.",
    ],
    useWhen: ['You want to plot data with many features in 2D.', 'You have many features that move together.', 'You are about to use a method based on distances.'],
    watchOut: [
      '**Rescale features first,** or the ones with the biggest numbers dominate.',
      '**Each component is a blend of features,** so it is harder to explain.',
      '**It only finds straight-line directions.** Curved patterns need other methods.',
    ],
    notWhen: ['You need to explain the effect of each original feature separately.'],
    inWork: 'Summing up dozens of engagement measures as two or three "engagement axes".',
    formulaExplain: {
      l: 'λₖ (lambda) is how much of the spread lies along component k. It is called an eigenvalue.',
      s: 'The total spread: all the λ values added up.',
      div: "Dividing gives this component's share of the total.",
      e: 'The share of the variation explained. Keep enough components to explain most of it.',
    },
    tryIt: {
      setup: [{ label: 'λ', value: '8, 2', role: 'hyper' }],
      worked: {
        title: 'Worked example',
        steps: ['Three components have spreads 5, 4 and 1. The total is 10.', 'Component 1 explains 5 ÷ 10 = 50%.', 'Components 1 and 2 together explain (5 + 4) ÷ 10 = 90%.'],
        result: '50% alone, 90% with two',
      },
      yourTurn: {
        prompt: 'Now the three components have spreads 6, 3 and 1.',
        fields: [
          { label: 'PC1 explains =', answer: 0.6, role: 'param' },
          { label: 'first two together =', answer: 0.9, role: 'param' },
        ],
        hints: ['The total is 10. Work out 6 ÷ 10.', '(6 + 3) ÷ 10.'],
        solution: 'Component 1 explains 60%, and the first two explain 90%.',
        success: 'Three features shrink to two, losing only 10% of the variation.',
      },
    },
    prove: [
      {
        heading: 'A picture of what it does',
        body: [
          "Imagine a cloud of points shaped like a rugby ball, tilted at an angle. The first component runs along the ball's long axis, where the points spread out most. The second runs across it, at right angles.",
          "If the ball is long and thin, almost all the variation is along the first direction. You could describe each point by its position along the ball and lose very little.",
        ],
      },
      {
        heading: 'Where the numbers come from',
        body: ["The spreads along each component, the λ values, always add up to the total spread of the original data. So dividing one by the total gives its share. They are worked out with a matrix technique called eigen-decomposition, which libraries do for you."],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'READ IT',
        q: 'The first two components explain 85% of the variation. What does that mean?',
        options: ['85% of the features were removed', 'Two new axes capture most of how the data varies', 'The model is 85% accurate', 'The other features are useless'],
        answer: 1,
        why: 'Most of the spread in the data lies along those two directions.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what does the first principal component capture?',
      model: 'The single direction through the data along which it varies the most.',
      check: 'The direction of most variation.',
    },
    detail: {
      mechanics: "PCA finds new axes along which the data varies most. Each component's share is its spread, λ, divided by the total spread. That\'s the formula below. Keep the top few components.",
      purpose: 'It squashes many related features into a few summary ones.',
      steps: ['Rescale the features.', 'Work out the components.', 'Plot the running total of variation explained.', 'Keep enough components for about 80% to 95% of it.'],
      choices: ['Plain PCA finds straight-line directions. UMAP and t-SNE are better for pictures of curved structure.'],
      tradeoffs: ['It removes overlap and noise, but each component mixes features, so it is harder to explain.'],
      practice: ["To interpret a component, look at how much each original feature contributes to it. In scikit-learn, it is `PCA`."],
    },
  },

  'tsne-umap': {
    hook: 'A map that keeps neighbours together but distorts distances',
    oneLiner: 'Pictures of complex data that keep neighbours together.',
    plain: [
      "t-SNE and UMAP squash data with many features down to a 2D picture, so that similar items land near each other. They are great for seeing groups in things like film embeddings.",
      "But think of them like a tube map. Stations that are next to each other stay next to each other. Yet the gaps between distant parts, and the sizes of the groups, don't mean much.",
    ],
    useWhen: ['You want to look at embeddings, or explore groups in your data.'],
    watchOut: [
      "**Don't read the gaps between groups, or their sizes, literally.**",
      '**The settings change the picture,** so try a few.',
    ],
    notWhen: ['You want inputs for a model, or real distances. Use PCA or the original embeddings.'],
    inWork: 'Plotting title embeddings to see genre neighbourhoods.',
    prove: [
      {
        heading: 'Why far distances are not kept',
        body: [
          't-SNE moves the 2D points around to keep close neighbours close. It is heavily penalised for pulling true neighbours apart.',
          "But it barely cares where points that were already far apart end up. So local neighbourhoods are faithful, while the large-scale layout is not.",
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'Two groups are far apart on a t-SNE plot. Can you conclude they are very different?',
        options: ['Yes', "Not reliably, because t-SNE doesn't keep large distances", 'Only in 3D', 'Yes, if they are different colours'],
        answer: 1,
        why: 'It keeps local neighbourhoods, not the overall layout.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what do t-SNE and UMAP keep from the original data?',
      model: 'Which points are near each other, not the real distances between far-apart groups.',
      check: 'Neighbours, not distances.',
    },
    detail: {
      mechanics: 't-SNE and UMAP place points on a 2D map so that close neighbours stay close. They keep local neighbourhoods, not overall distances or group sizes.',
      purpose: 'It turns complex data, such as embeddings, into a picture you can explore.',
      steps: ['Optionally shrink the data to about 50 features with PCA first.', 'Run UMAP or t-SNE.', 'Colour the points by known labels to help interpret them.'],
      choices: ['UMAP is faster and keeps more of the overall layout. t-SNE is good at fine local detail.'],
      tradeoffs: ['Gaps and group sizes on the map mean little, and the results change with the settings.'],
      practice: ['Use them for exploring and for pictures. Try a few settings before trusting what you see.'],
    },
  },

  'anomaly-detection': {
    hook: 'The odd transaction on a bank statement',
    oneLiner: "Find the points that don't fit the pattern.",
    plain: [
      "An anomaly is a rare point unlike the rest, such as a £3,000 payment on a card that normally spends £30, or a broken sensor reading. The simplest methods flag values far from the usual range of one measure.",
      "With many features, other methods help. An isolation forest, for example, notices that unusual points can be cut off from the rest with only a few random splits. Usually there are no labels, so success means the flagged items turn out to be genuinely interesting.",
    ],
    useWhen: ['You are looking for fraud, checking data quality, or monitoring metrics.'],
    watchOut: [
      "**Rare isn't always bad.** A surprise hit show is an anomaly too.",
      '**Too many alerts and people stop reading them.**',
    ],
    notWhen: ['You have plenty of labelled bad cases. Train a classifier instead.'],
    inWork: 'Flagging suspicious account-sharing patterns.',
    formulaExplain: {
      q3: 'Q3 is the value three-quarters of the way up the sorted data. 75% of values sit below it.',
      iqr: 'IQR is Q3 minus Q1: the spread of the middle half of the data. Extreme values barely affect it.',
      u: 'Anything above this fence is flagged. The lower fence is Q1 − 1.5 × IQR.',
    },
    tryIt: {
      setup: [
        { label: 'Q1', value: '20', role: 'hyper' },
        { label: 'Q3', value: '40', role: 'hyper' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['Q1 is 20 and Q3 is 40, so the middle half spans IQR = 40 − 20 = 20.', '1.5 × 20 = 30.', 'Upper fence: 40 + 30 = 70. Lower fence: 20 − 30 = −10.', 'Anything above 70 or below −10 gets flagged.'],
        result: 'fences at 70 and −10',
      },
      yourTurn: {
        prompt: 'Daily sign-ups have Q1 = 100 and Q3 = 160.',
        fields: [
          { label: 'upper fence =', answer: 250, role: 'param' },
          { label: 'lower fence =', answer: 10, role: 'param' },
        ],
        hints: ['IQR = 60, so 160 + 1.5 × 60.', '100 − 1.5 × 60.'],
        solution: 'Upper fence: 160 + 90 = 250. Lower fence: 100 − 90 = 10.',
        success: "A few huge outliers can't stretch these fences, unlike a rule based on the average.",
      },
    },
    prove: [
      {
        heading: 'Why isolation works',
        body: [
          'Pick a random feature and a random cut-off, and split the data. Keep doing this. A normal point, sitting in a crowd, takes many splits before it is alone.',
          'An unusual point sits on its own, so a few random cuts isolate it. Average this over many random trees, and the points that are quickest to isolate are the anomalies.',
        ],
      },
      {
        heading: 'Unusual combinations',
        body: ['A 6-foot-tall person is normal. So is someone weighing 50 kg. But someone who is both is unusual. Some methods look at features together, so they can catch combinations that look normal one at a time.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'Why do isolation forests flag anomalies?',
        options: ['Anomalies have bigger values', 'Anomalies can be separated from the rest with very few random splits', 'Anomalies have missing values', 'Anomalies are labelled in advance'],
        answer: 1,
        why: 'Unusual points sit alone, so random cuts isolate them quickly.',
      },
    ],
    explain: {
      prompt: 'In one sentence: why is anomaly detection hard to evaluate?',
      model: 'There are usually no labels saying which points are truly anomalies.',
      check: 'No labels.',
    },
    detail: {
      mechanics: 'Flag points far from the usual pattern. A simple rule uses the spread of the middle half of the data, the IQR. Anything more than 1.5 × IQR above the 75th percentile gets flagged. That\'s the formula below.',
      purpose: 'It finds unusual events, errors or fraud.',
      steps: ['Define normal behaviour from history.', 'Score each new point for how unusual it is.', 'Set a threshold based on how many alerts people can handle.', 'Review the flagged cases and adjust.'],
      choices: ['IQR fences or distance from the average for one measure. An isolation forest for many features. For data over time, flag big gaps between the forecast and what happened.'],
      tradeoffs: ['Sensitive settings flood people with alerts, and strict ones miss real problems.'],
      evaluate: ['Check what share of alerts were real problems, using past incidents.'],
      practice: ['Send alerts to someone who can act on them. In scikit-learn, it is `IsolationForest`.'],
    },
  },

  'association-rules': {
    hook: 'Bread and butter in shopping baskets',
    oneLiner: 'People who buy bread often buy butter.',
    plain: [
      "Association rules find things that appear together, such as items in shopping baskets or shows watched in the same week. A rule like \"bread → butter\" is scored in three ways. Support is how often the pair appears. Confidence is the share of bread baskets that also have butter.",
      "Lift is the important one. It compares that confidence with how often butter appears anyway. Lift above 1 means bread really does go with butter. Lift around 1 means butter is simply popular.",
    ],
    useWhen: ['You are analysing baskets, shows watched together, or ideas for bundles.'],
    watchOut: [
      '**High confidence can mislead for popular items.** Always check the lift.',
      '**Going together is not causing.**',
    ],
    notWhen: ['You need personalised recommendations. Use a proper recommender.'],
    inWork: 'Finding titles frequently watched in the same week.',
    formulaExplain: {
      conf: 'Confidence: the share of baskets with A that also contain B.',
      b: 'The base rate: the share of all baskets that contain B.',
      div: 'Dividing asks whether B is more common alongside A than in general.',
      l: 'Lift. Above 1 means a real link. Around 1 means B is just popular.',
    },
    tryIt: {
      setup: [
        { label: 'A', value: '100 baskets' },
        { label: 'A AND B', value: '60' },
        { label: 'B', value: '300 of 1,000', role: 'gradient' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['1,000 baskets. 100 contain bread, and 60 of those also contain butter.', 'Confidence: 60 ÷ 100 = 0.6.', 'Butter is in 300 of all 1,000 baskets, a base rate of 0.3.', 'Lift = 0.6 ÷ 0.3 = 2. Bread buyers are twice as likely as average to buy butter.'],
        result: 'confidence 0.6, lift 2',
      },
      yourTurn: {
        prompt: 'Of 1,000 viewers, 200 watched show A, 100 watched both A and B, and 250 watched B.',
        fields: [
          { label: 'confidence A → B =', answer: 0.5, role: 'hyper' },
          { label: 'lift =', answer: 2, role: 'param' },
        ],
        hints: ['100 ÷ 200.', 'The base rate of B is 250 ÷ 1,000 = 0.25. Divide 0.5 by that.'],
        solution: 'Confidence: 0.5. Lift: 0.5 ÷ 0.25 = 2.',
        success: 'People who watched A are twice as likely as average to watch B.',
      },
    },
    prove: [
      {
        heading: 'Why lift of 1 means no link',
        body: [
          'If 30% of all baskets contain butter, and 30% of bread baskets also contain butter, then buying bread tells you nothing about butter. The lift is 0.3 ÷ 0.3 = 1.',
          'Only when butter is more common among bread buyers than among everyone does lift rise above 1.',
        ],
      },
      {
        heading: 'Searching efficiently',
        body: ['If bread and jam rarely appear together, then bread, jam and butter together must be at least as rare. So the search can skip every bigger combination that includes a rare pair, which saves a huge amount of work.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: '"Watched A → watched B" has 80% confidence, but 80% of all users watch B anyway. What is the lift?',
        options: ['0.8', '1, so there is no real link', '1.6', '8'],
        answer: 1,
        why: 'Lift = confidence ÷ base rate of B = 0.8 ÷ 0.8 = 1.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what does lift tell you?',
      model: "How much more likely B is when A happens, compared with B's usual rate.",
      check: 'Compared with the usual rate.',
    },
    detail: {
      mechanics: 'A rule "A → B" is scored by support (how often A and B appear together), confidence (how often B appears when A does) and lift. Lift is confidence divided by the base rate of B. That\'s the formula below. Above 1 means A genuinely goes with B.',
      purpose: 'It finds things that go together, for bundles and simple recommendations.',
      steps: ['Build baskets, such as orders or viewing sessions.', 'Find combinations that appear often enough to matter.', 'Turn them into rules and work out the lift.', 'Keep rules with high lift and enough support.'],
      choices: ['Apriori and FP-Growth are the standard search methods.'],
      tradeoffs: ['Popular items create rules with high confidence that tell you nothing. Lift corrects for that.'],
      practice: ['"Viewers who watched X also watched Y" at its simplest. In Python, the `mlxtend` library does it.'],
    },
  },
};
