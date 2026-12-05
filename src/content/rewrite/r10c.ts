import type { Rewrite } from './types.ts';

/** Layer 10C: Bayesian models, recommenders, text and survival, rewritten in the app's voice (docs/voice.md). */
export const r10c: Record<string, Rewrite> = {
  'hierarchical-models': {
    hook: 'A restaurant with 2 reviews gets pulled towards the average',
    oneLiner: 'Let small groups borrow strength from the whole.',
    plain: [
      "A restaurant with two five-star reviews probably isn't the best in town. It just hasn't had many reviews yet. A hierarchical model pulls each group's estimate towards the overall average. It pulls harder when the group has little data.",
      'Big groups keep close to their own numbers, and small groups are pulled in. This sits between treating every group separately and lumping them all together, so it is called partial pooling. The pulling-in is called shrinkage.',
    ],
    useWhen: ['You have many groups of very different sizes, such as titles, regions or creators.', 'You are ranking things with uneven amounts of data.'],
    watchOut: ['**The groups must be comparable.** Pooling unrelated groups pulls them towards a meaningless average.'],
    notWhen: ['Every group has plenty of data. Then shrinkage barely changes anything.'],
    inWork: 'Ranking new titles fairly against established ones by completion rate.',
    formulaExplain: {
      w: "w = n ÷ (n + k): how much to trust the group's own data. It grows with the group's size, n. k sets how much data counts as \"a lot\".",
      g: "The group's own average, which is noisy for small groups.",
      w2: 'The rest of the weight goes on the overall average.',
      o: 'The overall average, shared across all groups.',
      e: 'The shrunk estimate: a blend of the two.',
    },
    tryIt: {
      setup: [
        { label: 'n', value: '30', role: 'hyper' },
        { label: 'k', value: '30', role: 'hyper' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['The catalogue average is 50%, and k = 30. A title has 80% from 30 viewers.', 'Weight on its own data: w = 30 ÷ (30 + 30) = 0.5.', 'Estimate: 0.5 × 0.8 + 0.5 × 0.5 = 0.4 + 0.25 = 0.65.', 'With 270 viewers, w = 270 ÷ 300 = 0.9, and the estimate is 0.9 × 0.8 + 0.1 × 0.5 = 0.77.'],
        result: '65% with 30 viewers, 77% with 270',
      },
      yourTurn: {
        prompt: 'The catalogue average completion is 55%, and k = 30. One new title has 90% from 10 viewers. Another has 90% from 90 viewers.',
        fields: [
          { label: 'estimate for 10 viewers =', answer: 0.6375, tolerance: 0.005, role: 'param' },
          { label: 'estimate for 90 viewers =', answer: 0.8125, tolerance: 0.005, role: 'param' },
        ],
        hints: ['w = 10 ÷ 40 = 0.25. Then 0.25 × 0.9 + 0.75 × 0.55.', 'w = 90 ÷ 120 = 0.75. Then 0.75 × 0.9 + 0.25 × 0.55.'],
        solution: 'About 64% with 10 viewers, and about 81% with 90.',
        success: 'Same raw rate, very different confidence.',
      },
    },
    prove: [
      {
        heading: 'Why shrinking helps',
        body: [
          "Among 1,000 titles with only 10 viewers each, the ones at the very top of the raw rankings are mostly there by luck. Next month, their rates will mostly fall back towards the average.",
          'Shrinkage predicts that fall in advance. When you estimate many groups at once, pulling every estimate a little towards the shared average gives smaller errors overall than trusting each raw number.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'A new title has a 90% completion rate from 10 viewers, and the catalogue average is 55%. A hierarchical model will estimate…',
        options: ['Exactly 90%', 'Somewhere between 55% and 90%, closer to 55%', 'Exactly 55%', 'Above 90%'],
        answer: 1,
        why: 'With only 10 viewers, the estimate is pulled strongly towards the catalogue average.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what is shrinkage?',
      model: "Pulling each group's estimate towards the overall average, more strongly when the group has little data.",
      check: 'Towards the average, more so with less data.',
    },
    detail: {
      mechanics: "Small groups borrow strength from the whole. The estimate gives the group's own average a weight w = n ÷ (n + k), and puts the rest on the overall average. That\'s the formula below. Small groups move more.",
      purpose: 'It gives steady estimates for many groups of very different sizes.',
      steps: ['Define the groups, such as titles, regions or users.', 'Fit a model with an effect for each group.', 'Look at how much each group was pulled in.'],
      choices: ['Bayesian versions, for example in PyMC, or "mixed-effects" models in standard statistics libraries.'],
      tradeoffs: ['It reduces noise for small groups, but can understate a group that really is extreme.'],
      evaluate: ['Check how well it predicts new data for each group, especially the small ones.'],
      practice: ['Ranking titles with few ratings, or comparing conversion rates across regions.'],
    },
  },

  mcmc: {
    hook: 'A hill-walker mapping a landscape by wandering',
    oneLiner: 'Map a distribution by wandering around it.',
    plain: [
      "For complicated Bayesian models, you can't write the answer down as a neat formula. MCMC sends a walker wandering across the landscape of possible answers. It steps more often towards higher ground, where answers are more plausible, so it spends most of its time there.",
      'After enough steps, the places the walker visited trace out the shape of the answer. Averages, ranges and probabilities come straight from that list of visits.',
    ],
    useWhen: ['You have a Bayesian model with many unknowns, such as a hierarchical model.'],
    watchOut: [
      '**Check that several walkers ended up agreeing.** A score called R-hat should be near 1.',
      '**It can be slow,** taking minutes or hours for big models.',
    ],
    notWhen: ['A simple formula exists, as it does for coin-flip style data with a Beta prior.'],
    inWork: 'Stan and PyMC use MCMC to fit Bayesian models.',
    formulaExplain: {
      new: 'How plausible the suggested new spot is: the height of the landscape there.',
      cur: 'How plausible the current spot is.',
      min: 'Uphill moves are always taken. Downhill moves are taken some of the time.',
      a: 'The chance of moving. Over time, the walker spends time in each area in proportion to how plausible it is.',
    },
    tryIt: {
      setup: [
        { label: 'p(new)', value: '0.2', role: 'hyper' },
        { label: 'p(current)', value: '0.8', role: 'gradient' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['The walker stands at height 0.8. A spot of height 0.2 is suggested.', 'It is downhill: 0.2 ÷ 0.8 = 0.25. The walker moves with chance 0.25.', 'If a spot of height 1.0 were suggested instead, 1.0 ÷ 0.8 = 1.25. That is above 1, so the chance is capped at 1: always move.'],
        result: 'move with chance 0.25 downhill, always uphill',
      },
      yourTurn: {
        prompt: 'The walker stands at height 0.6. Two spots are suggested: one of height 0.3, then one of height 0.8.',
        fields: [
          { label: 'acceptance for 0.3 =', answer: 0.5, role: 'param' },
          { label: 'acceptance for 0.8 =', answer: 1, role: 'param' },
        ],
        hints: ['0.3 ÷ 0.6.', '0.8 ÷ 0.6 is above 1, so the chance is capped at 1.'],
        solution: '0.5 for the downhill spot, and 1 for the uphill one.',
        success: 'The occasional downhill step stops the walker getting stuck on one peak.',
      },
    },
    prove: [
      {
        heading: 'Why only the ratio is needed',
        body: [
          "Bayes' rule has a dividing number at the bottom that is usually impossible to calculate. But the walker only ever compares two heights by dividing one by the other.",
          'That troublesome number appears in both heights, so it cancels out. The walker never needs it.',
        ],
      },
      {
        heading: 'Why the time spent matches the probability',
        body: ['Take two spots, one twice as high as the other. The walker moves from the low one to the high one every time it is suggested, but only half the time the other way. In the long run, it spends twice as much time at the higher spot, exactly matching their heights.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'Four MCMC walkers end up in different places. What does that suggest?',
        options: ['The sampler is working well', "The walkers haven't settled, so the results can't be trusted yet", 'You need more walkers', 'The prior is wrong'],
        answer: 1,
        why: 'Walkers that have settled should agree. If they disagree, run them longer or rethink the model.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what does MCMC produce?',
      model: 'A long list of samples whose spread approximates the answer, the posterior.',
      check: 'Samples from the posterior.',
    },
    detail: {
      mechanics: 'MCMC wanders around the possible answers. From where it stands, it suggests a nearby spot, and moves there with a chance based on the new height divided by the current height. That\'s the formula below. Over many steps, the time spent in each area matches its probability.',
      purpose: "It finds answers to Bayesian models that can't be calculated directly.",
      steps: ['Start somewhere plausible.', 'Suggest a move.', 'Accept it or stay put.', 'Repeat thousands of times, and throw away the early warm-up steps.'],
      choices: ['The basic Metropolis method, or a smarter modern method called NUTS, which is the usual default.'],
      tradeoffs: ['Very flexible, but slow on big data, and you have to check it has settled.'],
      evaluate: ['R-hat near 1.0, enough useful samples, and no warnings from the sampler.'],
      practice: ['PyMC and Stan run NUTS automatically. Always run several walkers and compare them.'],
    },
  },

  'collaborative-filtering': {
    hook: '"People like you also watched…"',
    oneLiner: '"People like you also watched…"',
    plain: [
      "Collaborative filtering recommends using only the pattern of who watched what. It knows nothing about the content itself. If you and I share many favourites, something I loved that you haven't seen is a good bet for you.",
      'One common version, matrix factorisation, learns a short list of numbers for each user and each title. They are learned so that a user\'s numbers, multiplied with a title\'s numbers and added up, predict how much they\'ll like it. These lists of numbers are embeddings.',
    ],
    useWhen: ['You have lots of data on what people watched, rated or finished.'],
    watchOut: [
      '**New users and new titles have no history,** so it can\'t place them. This is called the cold-start problem.',
      '**Popular titles get recommended more,** and so become even more popular.',
    ],
    notWhen: ['Titles are brand new, with no viewing data. Use content-based methods.'],
    inWork: 'The "Because you watched" rows on streaming home pages.',
    formulaExplain: {
      u: "The user's taste numbers, learned from what they watched.",
      v: "The title's numbers, learned from who watched it.",
      dot: 'Multiply matching numbers and add them up. The result is high when the tastes and the title line up.',
      r: 'The predicted interest. Rank the unseen titles by this.',
    },
    tryIt: {
      setup: [
        { label: 'u', value: '(2, 0)', role: 'hyper' },
        { label: 'v', value: '(1, 3)', role: 'gradient' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['Your taste numbers are (2, 1), roughly "likes comedy a lot, drama a little".', 'Title C is (1, 3): 2 × 1 + 1 × 3 = 5.', 'Title D is (3, 0): 2 × 3 + 1 × 0 = 6.', 'D scores higher, so recommend it first.'],
        result: 'C scores 5, D scores 6',
      },
      yourTurn: {
        prompt: 'Your taste numbers are u = (1, 2), for action and drama. Title A is v = (3, 0.5). Title B is v = (0.5, 2).',
        fields: [
          { label: 'score for A =', answer: 4, role: 'param' },
          { label: 'score for B =', answer: 4.5, role: 'param' },
        ],
        hints: ['1 × 3 + 2 × 0.5.', '1 × 0.5 + 2 × 2.'],
        solution: 'A scores 4 and B scores 4.5, so recommend B first.',
        success: 'The numbers are learned automatically. Calling them "action" and "drama" is just to help picture them.',
      },
    },
    prove: [
      {
        heading: 'How the numbers are learned',
        body: [
          "Start with random numbers for everyone. For every rating you do have, compare the prediction with the real rating, and nudge both lists of numbers to close the gap.",
          "A penalty for very large numbers stops users or titles with few ratings getting extreme values. Only ratings that exist are used. The missing ones are what you're trying to predict.",
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: "A brand-new film has no views yet. Why can't pure collaborative filtering recommend it?",
        options: ['It is too long', "It has no viewing history to learn the film's numbers from", 'It needs subtitles first', 'It can, straight away'],
        answer: 1,
        why: 'Collaborative filtering only knows titles through who has watched them.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what does matrix factorisation learn?',
      model: "A short list of numbers for each user and each title, so that multiplying and adding them predicts how much the user will like the title.",
      check: 'Numbers for users and titles that combine into a prediction.',
    },
    detail: {
      mechanics: "Learn taste numbers for each user and each title from past behaviour. The predicted interest is the two lists multiplied together and added up. That\'s the formula below. It is high when tastes and title line up.",
      purpose: 'It recommends from patterns in what similar people chose.',
      steps: ['Build a table of users against titles, showing who watched what.', 'Learn numbers for every user and title that reproduce that table.', 'Score unseen titles for each user.', 'Recommend the top scores.'],
      choices: ['Use ratings people gave, or signals like plays and completions.'],
      tradeoffs: ["Very effective with lots of data, but it can't handle new users or titles, and it favours popular titles."],
      evaluate: ['Check how many held-back favourites appear in the top 10 recommendations, then run an A/B test.'],
      practice: ['The `implicit` library handles play and completion data well.'],
    },
  },

  'content-based': {
    hook: 'Matching on genre, cast and mood',
    oneLiner: 'Recommend by what things are, not just by who watched them.',
    plain: [
      "Content-based recommenders describe each title by what it is: its genre, cast, mood and a summary of its synopsis. Then they suggest titles similar to ones the user already enjoyed.",
      'They can recommend a brand-new title on day one, because they don\'t need viewing history. Hybrid recommenders combine this with collaborative filtering, to get the best of both.',
    ],
    useWhen: ['You have new titles with no viewing data.', 'You want to explain recommendations, such as "because it\'s a slow-burn thriller".'],
    watchOut: ['**It can keep recommending more of the same,** trapping users in a bubble.'],
    notWhen: ['You have lots of viewing data, and the content descriptions are weak.'],
    inWork: 'Placing new releases in launch week, before there is any viewing data.',
    prove: [
      {
        heading: "Building a user's profile",
        body: [
          "Describe each title as a list of numbers, such as a score for each genre and mood. A user's profile is the average of the lists for the titles they liked.",
          "To score a new title, measure how similar its list is to the user's profile. That works the moment the title's description exists.",
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'What problem do hybrid recommenders mainly solve?',
        options: ['Server costs', 'Recommending new titles, while still using what similar viewers chose', 'Subtitles', 'Licensing'],
        answer: 1,
        why: 'Descriptions cover new titles, and viewing data adds the "people like you" signal once it exists.',
      },
    ],
    explain: {
      prompt: 'In one sentence: why are content-based methods good for new titles?',
      model: "They only need the title's own description, not viewing history, so they work from day one.",
      check: 'No history needed.',
    },
    detail: {
      mechanics: 'Describe titles by what they are, such as genre, cast and an embedding of the synopsis. Recommend titles similar to what a user already liked. Hybrids blend this with collaborative filtering.',
      purpose: 'It recommends new or niche titles, and can explain why.',
      steps: ['Describe each title as a list of numbers.', "Build each user's profile from the titles they liked.", 'Score titles by how similar they are to the profile.', 'Blend with collaborative filtering scores.'],
      tradeoffs: ['It handles new titles and explains itself, but tends to recommend more of the same.'],
      evaluate: ['Check accuracy, but also variety, how often it surprises people, and how much of the catalogue it reaches.'],
      practice: ['Use it for new releases until viewing data builds up.'],
    },
  },

  bandits: {
    hook: 'Trying a new restaurant, or going to your usual',
    oneLiner: 'Learn which option is best, while mostly using the best one.',
    plain: [
      "Do you go to your favourite restaurant, or try the new one that might be better? A bandit faces this choice over and over. It balances exploring, trying options it is unsure about, with exploiting, using the current favourite.",
      "An A/B test keeps an even split until the end, so it wastes traffic on losing options. A bandit moves traffic towards the winners as it learns.",
    ],
    useWhen: ['You are choosing artwork, rows or notifications, with many options and fast feedback.', 'You want ongoing improvement rather than a one-off decision.'],
    watchOut: [
      '**Moving traffic around makes it harder to measure each effect cleanly.**',
      '**Slow feedback slows the learning.**',
    ],
    notWhen: ['You need a clean, unbiased measurement of an effect, for a decision you have to justify.'],
    inWork: 'Choosing which artwork to show each user.',
    formulaExplain: {
      n: 'How many times the weaker option was shown.',
      d: 'The gap in success rates: how much worse it is than the best option.',
      r: 'Regret: the successes lost by not always choosing the best. Bandits try to keep this small.',
    },
    tryIt: {
      setup: [
        { label: 'n', value: '500', role: 'hyper' },
        { label: 'GAP', value: '0.02', role: 'gradient' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['An option with a 3% click rate was shown 500 times. The best option has 5%.', 'The gap is 0.05 − 0.03 = 0.02.', 'Regret: 500 × 0.02 = 10 clicks lost.'],
        result: 'regret = 10 clicks',
      },
      yourTurn: {
        prompt: 'An A/B test sends 1,000 views to an artwork with a 4% click rate, while the best one has 5%.',
        fields: [{ label: 'clicks lost =', answer: 10, role: 'param' }],
        hints: ['The gap is 0.01. Work out 1,000 × 0.01.'],
        solution: '1,000 × 0.01 = 10 clicks.',
        success: 'A bandit would have moved most of those views to the winner sooner.',
      },
    },
    prove: [
      {
        heading: 'One way to balance it',
        body: [
          "A popular method gives each option a bonus for being uncertain. Options tried only a few times get a big bonus, so they keep getting tried. As an option is tried more, its bonus shrinks.",
          "Eventually, only options that might genuinely be the best keep getting traffic. The lost successes grow very slowly over time.",
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'What does "exploring" mean for a bandit?',
        options: ['Showing the current best option', 'Sometimes showing less-proven options, to learn about them', 'Turning the system off', 'Collecting more user details'],
        answer: 1,
        why: 'Without exploring, you might never discover a better option.',
      },
    ],
    explain: {
      prompt: 'In one sentence: how does a bandit differ from an A/B test?',
      model: 'A bandit moves traffic towards better options as it learns, while an A/B test keeps a fixed split until the end.',
      check: 'A moving split, versus a fixed one.',
    },
    detail: {
      mechanics: 'Choose between options again and again, while learning. Regret is the cost of learning: how often each weaker option was shown, times how much worse it is. That\'s the formula below. Good bandits keep regret low.',
      purpose: 'It improves results while learning, rather than splitting traffic evenly.',
      steps: ['Define the options and what counts as success.', 'Pick a strategy for balancing exploring and exploiting.', 'Show, observe, update.', 'Watch the regret and where traffic goes.'],
      choices: ['Plain bandits find one best option. Contextual bandits use what they know about each user to personalise.'],
      tradeoffs: ['Earns more while testing, but gives weaker evidence than an A/B test.'],
      assumptions: ["Feedback is quick, and the options don't change much over time."],
      practice: ['Good for artwork and headlines. Use A/B tests when you need a clean causal answer.'],
    },
  },

  'nlp-basics': {
    hook: 'Spotting the rare words that define a review',
    oneLiner: 'Turning text into numbers a model can use.',
    plain: [
      "Models need numbers, not words. The first step is splitting text into pieces, called tokens, which are usually words or parts of words. Then each word is given a score. TF-IDF scores a word higher if it appears often in this document, and lower if it appears in most documents.",
      'So in a review of a heist film, "the" scores low and "heist" scores high. These simple scores still make strong starting points for tagging and sentiment, before reaching for embeddings or large language models.',
    ],
    useWhen: ['You want a quick first model for classifying text, such as themes, sentiment or routing complaints.'],
    watchOut: [
      '**Word order is lost.** "Not good" and "good, not" look the same.',
      '**Sarcasm and context trip up simple sentiment models.**',
    ],
    notWhen: ['Subtle meaning matters. Use embeddings or a large language model.'],
    inWork: 'Tagging audience feedback by theme.',
    formulaExplain: {
      tf: 'The term frequency: how often the word appears in this document.',
      idf: 'There are N documents in total, and df of them contain the word. log₁₀(N ÷ df) is high for rare words and 0 for words that appear everywhere.',
      t: "The word's score: high when it is frequent here but rare elsewhere.",
    },
    tryIt: {
      setup: [
        { label: 'tf', value: '2', role: 'hyper' },
        { label: 'N ÷ df', value: '10', role: 'gradient' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['In 1,000 reviews, "twist" appears in 100. It appears twice in this review.', 'Rarity: log₁₀(1,000 ÷ 100) = log₁₀(10) = 1.', 'Score: 2 × 1 = 2.', '"Good" appears in 500 reviews: log₁₀(2) ≈ 0.3. The more documents a word appears in, the closer its rarity gets to 0.'],
        result: '"twist" scores 2, while common words score near 0',
      },
      yourTurn: {
        prompt: 'In 1,000 reviews, "heist" appears in 10 reviews, and 3 times in this one. "The" appears in all 1,000.',
        fields: [
          { label: 'TF-IDF of "heist" =', answer: 6, role: 'param' },
          { label: 'IDF of "the" =', answer: 0, role: 'gradient' },
        ],
        hints: ['log₁₀(1,000 ÷ 10) = log₁₀(100) = 2. Multiply by 3.', 'log₁₀(1,000 ÷ 1,000) = log₁₀(1). What power of 10 gives 1?'],
        solution: '"Heist" scores 3 × 2 = 6. "The" has rarity log₁₀(1) = 0.',
        success: 'TF-IDF automatically ignores words that appear everywhere.',
      },
    },
    prove: [
      {
        heading: 'Why use a log',
        body: [
          'A word in 1 out of every 1,000 documents tells you more than one in 1 out of 10. But it shouldn\'t count 100 times more.',
          'The log turns each 10-fold jump in rarity into adding 1. So 1 in 10 scores 1, 1 in 100 scores 2, and 1 in 1,000 scores 3.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'Why does TF-IDF give "the" a low score?',
        options: ['It is a short word', "It appears in almost every document, so it doesn't tell them apart", 'It is on a banned list', 'It is often misspelled'],
        answer: 1,
        why: 'The rarity part discounts words that are common everywhere.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what does TF-IDF reward?',
      model: 'Words that are frequent in this document but rare across the whole collection.',
      check: 'Frequent here, rare elsewhere.',
    },
    detail: {
      mechanics: "Split text into tokens, then turn it into numbers. TF-IDF scores a word by how often it appears in a document, times how rare it is across all documents. That\'s the formula below.",
      purpose: 'It turns text into features for search, classification and sentiment.',
      steps: ['Clean the text and split it into tokens.', 'Score the words with TF-IDF, or use embeddings.', 'Train a classifier.', 'Test it on held-back text.'],
      choices: ['TF-IDF with a simple model is a fast first try. Ready-made embeddings or a fine-tuned language model understand more.'],
      tradeoffs: ['TF-IDF ignores meaning and word order. Language models understand context, but cost more.'],
      practice: ["In scikit-learn, `TfidfVectorizer` followed by `LogisticRegression` is a strong first model."],
    },
  },

  'survival-analysis': {
    hook: 'Time until a subscriber cancels',
    oneLiner: "How long until something happens, even when you haven't seen it happen yet.",
    plain: [
      "Survival analysis studies how long it takes for something to happen, such as a subscriber cancelling. The tricky part is people who haven't cancelled yet. You know they've lasted at least this long, but not how long they'll last in total. They are called censored.",
      "Dropping them, or treating them as if they'll never cancel, both give wrong answers. Survival analysis uses them properly. A survival curve shows the share still subscribed over time.",
    ],
    useWhen: ['You are studying how long until people cancel, buy for the first time, or come back.'],
    watchOut: [
      '**Dropping people who haven\'t cancelled yet** makes subscriptions look shorter than they are.',
      '**Risk changes over time,** often spiking at renewal dates.',
    ],
    notWhen: ['You only care whether something happens within a fixed window. A classifier may be simpler.'],
    inWork: 'Retention curves after a season finale.',
    formulaExplain: {
      d: 'How many cancelled in this period.',
      n: "How many were still subscribed, and still being watched, at the start of the period. Censored people leave this count without counting as cancellations.",
      prod: 'Multiply together the share who stayed in each period.',
      s: 'Survival: the share still subscribed after t periods. This is called the Kaplan–Meier estimate.',
    },
    tryIt: {
      setup: [
        { label: 'WEEK 1', value: '10 of 100 cancel', role: 'gradient' },
        { label: 'WEEK 2', value: '8 of 80 cancel', role: 'hyper' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['Week 1: 100 subscribers, and 10 cancel. Share who stayed: 1 − 10 ÷ 100 = 0.9.', 'Another 10 joined too recently to follow further, so they are censored. That leaves 80 at risk in week 2.', 'Week 2: 8 of 80 cancel. Share who stayed: 1 − 8 ÷ 80 = 0.9.', 'Survival after 2 weeks: 0.9 × 0.9 = 0.81.'],
        result: '0.9 after week 1, 0.81 after week 2',
      },
      yourTurn: {
        prompt: 'Week 1: 200 at risk, and 20 cancel. Week 2: 150 at risk, because 30 were censored, and 30 cancel.',
        fields: [
          { label: 'S(1) =', answer: 0.9, role: 'param' },
          { label: 'S(2) =', answer: 0.72, role: 'param' },
        ],
        hints: ['1 − 20 ÷ 200.', '0.9 × (1 − 30 ÷ 150).'],
        solution: 'After week 1: 0.9. After week 2: 0.9 × 0.8 = 0.72.',
        success: "Censored people count while you can see them, then drop out without being counted as cancellations.",
      },
    },
    prove: [
      {
        heading: 'Hazard: the risk right now',
        body: [
          'The hazard is the chance of cancelling this week, for someone who has stayed until now. A survival curve is built by surviving each week\'s hazard in turn.',
          'A popular model, called Cox regression, says each feature multiplies the hazard. For example, "monthly plan users have twice the hazard of annual plan users, at every point in time".',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'Why not just average how long cancelled subscribers lasted?',
        options: ['It is too slow', 'It ignores everyone still subscribed, making subscriptions look shorter', 'Averages are not allowed', 'It is exactly right'],
        answer: 1,
        why: "Current subscribers carry information too: they've lasted at least this long.",
      },
    ],
    explain: {
      prompt: 'In one sentence: what is censoring?',
      model: "When you know someone has lasted at least a certain time, but haven't yet seen the event happen.",
      check: "At least this long, and the event isn't seen yet.",
    },
    detail: {
      mechanics: "The Kaplan–Meier estimate works period by period. In each one, take 1 minus the cancellations divided by the people still at risk. Multiply these together across periods. That\'s the formula below. People still subscribed are censored, not dropped.",
      purpose: "It studies how long until something happens, when many people haven't had it happen yet.",
      steps: ['Record when each person started, when they stopped being followed, and whether they cancelled.', 'Draw survival curves for each group.', 'Compare the groups with a test called the log-rank test.', 'Find what drives cancellation with Cox regression.'],
      choices: ['Kaplan–Meier describes the curve. Cox regression finds what drives it. Other models suit forecasting.'],
      tradeoffs: ['It handles incomplete data properly, but Cox regression assumes each effect stays the same over time.'],
      evaluate: ['A score called the concordance index measures how well it ranks who leaves first.'],
      practice: ['Subscriber retention curves. In Python, the `lifelines` library does all of this.'],
    },
  },
};
