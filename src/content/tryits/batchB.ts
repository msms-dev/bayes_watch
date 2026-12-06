import type { TryIt } from '../../engine/types.ts';

// Try it for forecasting, clustering and deep learning concepts that didn't have one yet.
export const batchB: Record<string, TryIt> = {
  autocorrelation: {
    setup: [{ label: 'DATA', value: 'daily sign-ups, busiest every Monday' }],
    worked: {
      title: 'Worked example',
      steps: ['Hourly website visits peak every evening.', 'The same hour yesterday was 24 hours ago, so the spike is at lag 24.'],
      result: 'daily cycle in hourly data → spike at lag 24',
    },
    yourTurn: {
      prompt: 'Find the spikes.',
      fields: [
        { label: 'daily data with a weekly pattern: spike at lag', answer: 7, role: 'param' },
        { label: 'monthly sales with a yearly pattern: spike at lag', answer: 12, role: 'param' },
        { label: 'strong positive lag-1 autocorrelation, and yesterday was huge. Today is likely…', answer: 0, choices: ['Also high', 'Low', 'Unrelated to yesterday'] },
      ],
      hints: ['Monday is 7 days after Monday.', 'How many months until the same month comes round?', 'Positive means it follows its own past.'],
      solution: 'Weekly cycle in daily data: lag 7. Yearly cycle in monthly data: lag 12. Positive lag 1 means a big day tends to follow a big day.',
      success: 'Spikes in the autocorrelation plot reveal the rhythms hiding in a series.',
    },
  },
  'ml-forecasting': {
    setup: [{ label: 'DAYS 1–8', value: '10, 12, 11, 13, 15, 14, 16, 18' }],
    note: 'Each row describes what came before that day.',
    worked: {
      title: 'Worked example',
      steps: ['Row for day 5 (value 15).', '"Yesterday" (lag 1) is day 4: 13.'],
      result: 'day 5 row: lag 1 = 13, target = 15',
    },
    yourTurn: {
      prompt: 'Build the row for day 8, whose value is 18.',
      fields: [
        { label: 'lag 1 =', answer: 16, role: 'param' },
        { label: 'lag 7 =', answer: 10, role: 'param' },
        { label: 'average of the last 3 days =', answer: 15, role: 'hyper' },
        { label: 'how should you test it?', answer: 1, choices: ['Random rows as the test set', 'The latest weeks as the test set'] },
      ],
      hints: ['Day 7.', 'Day 1.', 'Days 5, 6 and 7: (15 + 14 + 16) ÷ 3.', 'Forecasts are always about the future.'],
      solution: 'Lag 1 = 16, lag 7 = 10, last-3 average = 45 ÷ 3 = 15. Test on the most recent weeks, so the model never peeks at the future.',
      success: 'A series became a table. Now any tabular model can forecast it.',
    },
  },
  'global-local': {
    setup: [{ label: 'TITLES', value: '500' }],
    worked: {
      title: 'Worked example',
      steps: ['Two shops, each with its own model: 2 local models.', 'One model learning from both shops together: 1 global model.'],
      result: 'local = one per series, global = one for all',
    },
    yourTurn: {
      prompt: 'Forecast views for 500 titles.',
      fields: [
        { label: 'local models needed =', answer: 500, role: 'param' },
        { label: 'global models needed =', answer: 1, role: 'param' },
        { label: 'a title launched 3 days ago is best forecast by', answer: 1, choices: ['A local model of its own 3 days', 'A global model that learned from all 500'] },
      ],
      hints: ['One per title.', 'One for everything.', 'Which one has seen how new titles usually behave?'],
      solution: '500 local models, or 1 global one. The new title has almost no history, so the global model, which learned launches from other titles, does better.',
      success: 'Global models let busy series teach quiet and new ones.',
    },
  },
  changepoints: {
    setup: [{ label: 'WEEKLY ORDERS', value: '20, 21, 19, 20, 30, 31, 29, 30' }],
    worked: {
      title: 'Worked example',
      steps: ['Visits: 5, 5, 6, 12, 12, 11.', 'The level jumps after week 3 and stays up.', 'Week 3 is the changepoint.'],
      result: 'a lasting shift = changepoint',
    },
    yourTurn: {
      prompt: 'A price cut happened at some point.',
      fields: [
        { label: 'the level shifts after week', answer: 4, role: 'op' },
        { label: 'average after the shift =', answer: 30, role: 'param' },
        { label: 'average across all 8 weeks =', answer: 25, role: 'hyper' },
      ],
      hints: ['Where does it jump from about 20 to about 30?', '(30 + 31 + 29 + 30) ÷ 4.', '200 ÷ 8.'],
      solution: 'The shift is after week 4. Since then orders average 30, but averaging across the break gives 25, which forecasts the new world badly.',
      success: 'Train on data after the break, or tell the model the break happened.',
    },
  },
  'deep-forecasting': {
    setup: [{ label: 'TEST ERROR (MAE)', value: 'naive 10 · boosted 9 · foundation 12' }],
    worked: {
      title: 'Worked example',
      steps: ['A foundation model forecasts a series it has never seen, with no extra training.', 'That’s called zero-shot forecasting.'],
      result: 'zero-shot: no training on your data at all',
    },
    yourTurn: {
      prompt: 'Three forecasters tested side by side on the same weeks.',
      fields: [
        { label: 'which should you use?', answer: 1, choices: ['The foundation model, it’s the newest', 'Boosted trees, lowest error', 'Seasonal naive, simplest'] },
        { label: 'boosted trees beat naive by (%) =', answer: 10, role: 'param' },
      ],
      hints: ['Lower error wins, whatever the hype.', '(10 − 9) ÷ 10.'],
      solution: 'Boosted trees have the lowest error. They beat the naive baseline by 1 ÷ 10 = 10%. The foundation model is worse than doing nothing clever.',
      success: 'Always test new methods against simple baselines on your own data.',
    },
  },
  'hierarchical-clustering': {
    setup: [{ label: 'POINTS ON A LINE', value: '1, 2, 6, 7, 15' }],
    note: 'Merge the closest groups first. Cutting at a distance keeps merges below that distance.',
    worked: {
      title: 'Worked example',
      steps: ['Points 1, 3, 10.', 'Merge 1 and 3 (distance 2), then add 10 (distance 7).', 'Cut at distance 5: the second merge is undone. 2 groups.'],
      result: 'cut at 5 → {1, 3} and {10}',
    },
    yourTurn: {
      prompt: 'Points 1, 2, 6, 7 and 15.',
      fields: [
        { label: 'groups if you cut at distance 3 =', answer: 3, role: 'param' },
        { label: 'groups if you cut at distance 5 =', answer: 2, role: 'param' },
      ],
      hints: ['Merges at distance 1: {1,2} and {6,7}. 15 stays alone.', 'Next merge: {1,2} with {6,7} at distance 4. 15 joins only at 8.'],
      solution: 'Below 3: {1,2}, {6,7}, {15}. Below 5: {1,2,6,7} and {15}.',
      success: 'One tree, many groupings. Choose the cut after you’ve looked.',
    },
  },
  dbscan: {
    setup: [{ label: 'POINTS', value: '1, 2, 3, 10, 11, 12, 30' }, { label: 'RULE', value: '2+ neighbours within 2' }],
    worked: {
      title: 'Worked example',
      steps: ['Points 0, 1, 2, 8.', '0, 1 and 2 are each within 2 of two others: a crowd.', '8 has no one near: noise.'],
      result: '1 cluster, 1 noise point',
    },
    yourTurn: {
      prompt: 'Points 1, 2, 3, 10, 11, 12 and 30.',
      fields: [
        { label: 'clusters =', answer: 2, role: 'param' },
        { label: 'noise points =', answer: 1, role: 'op' },
      ],
      hints: ['Look for crowded stretches.', 'Who is standing alone?'],
      solution: '{1, 2, 3} and {10, 11, 12} are crowds. 30 has no neighbours, so it’s noise.',
      success: 'You never said how many clusters. DBSCAN found them, and left the loner alone.',
    },
  },
  'tsne-umap': {
    setup: [{ label: 'PLOT', value: 'film embeddings squashed to 2D' }],
    worked: {
      title: 'Worked example',
      steps: ['Two horror films land next to each other on the plot.', 'Neighbours are kept, so they really are similar.'],
      result: 'next to each other → similar',
    },
    yourTurn: {
      prompt: 'Read the map like a tube map.',
      fields: [
        { label: 'the comedies sit far from the documentaries. They’re very different?', answer: 1, choices: ['Yes, the distance shows it', 'Not necessarily, gaps between groups mean little'] },
        { label: 'the drama group looks twice as big as the thriller group. It’s twice as varied?', answer: 1, choices: ['Yes', 'Not necessarily, group sizes mean little'] },
      ],
      hints: ['What’s kept is who sits next to whom.', 'Sizes get stretched too.'],
      solution: 'Only neighbourhoods are faithful. Distances between groups and the sizes of groups can be distorted.',
      success: 'Use these plots to spot groups, not to measure them.',
    },
  },
  rnns: {
    setup: [{ label: 'MEMORY RULE', value: 'new = 0.5 × old + input', role: 'param' }, { label: 'INPUTS', value: '4, 2, 6' }],
    worked: {
      title: 'Worked example',
      steps: ['Start with memory 0. Inputs 2 then 4.', 'Step 1: 0.5 × 0 + 2 = 2.', 'Step 2: 0.5 × 2 + 4 = 5.'],
      result: 'memory after two steps = 5',
    },
    yourTurn: {
      prompt: 'Start at 0 and read inputs 4, 2, 6.',
      fields: [
        { label: 'memory after step 2 =', answer: 4, role: 'param' },
        { label: 'memory after step 3 =', answer: 8, role: 'param' },
      ],
      hints: ['Step 1 gives 4. Then 0.5 × 4 + 2.', '0.5 × 4 + 6.'],
      solution: 'Step 1: 4. Step 2: 2 + 2 = 4. Step 3: 2 + 6 = 8.',
      success: 'Older inputs fade by half each step. LSTM gates learn how much to keep instead.',
    },
  },
  transformers: {
    setup: [{ label: 'ATTENTION FROM "it"', value: 'cat 0.7, sat 0.2, tired 0.1', role: 'param' }, { label: 'VALUES', value: 'cat 10, sat 2, tired 4' }],
    worked: {
      title: 'Worked example',
      steps: ['Weights 0.5 and 0.5 on values 2 and 6.', 'Blend: 0.5 × 2 + 0.5 × 6 = 4.'],
      result: 'attention = a weighted average',
    },
    yourTurn: {
      prompt: '"The cat sat because it was tired."',
      fields: [
        { label: 'blended value for "it" =', answer: 7.8, tolerance: 0.01, role: 'param' },
        { label: '"it" pays most attention to', answer: 0, choices: ['cat', 'sat', 'tired'] },
      ],
      hints: ['0.7 × 10 + 0.2 × 2 + 0.1 × 4.', 'The biggest weight.'],
      solution: '7 + 0.4 + 0.4 = 7.8, dominated by "cat", the word "it" refers to.',
      success: 'Each word builds its meaning from the words it attends to. Stack many layers and you have a transformer.',
    },
  },
  'generative-models': {
    setup: [{ label: 'TWO JOBS', value: 'label things · create new things' }],
    worked: {
      title: 'Worked example',
      steps: ['"Is this photo a cat?" answers with a label.', '"Draw me a new cat" makes something new: generative.'],
      result: 'creates new examples → generative',
    },
    yourTurn: {
      prompt: 'Which kind of model?',
      fields: [
        { label: 'write a fresh product description', answer: 1, choices: ['Labelling model', 'Generative model'] },
        { label: 'flag a review as spam', answer: 0, choices: ['Labelling model', 'Generative model'] },
        { label: 'which one pits a forger against a detective?', answer: 1, choices: ['Diffusion model', 'GAN', 'VAE'] },
      ],
      hints: ['Is it making something new?', 'Is it putting a tag on something that exists?', 'Two networks competing.'],
      solution: 'Writing a description creates text: generative. Spam flags are labels. GANs train a generator against a discriminator.',
      success: 'Generative models learn the data well enough to make more of it.',
    },
  },
};
