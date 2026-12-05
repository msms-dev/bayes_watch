import type { CaseFile } from '../engine/types.ts';

// Case files built on public industry stories (and one clearly labelled scenario).
export const industryCases: CaseFile[] = [
  {
    id: 'netflix-prize',
    collection: 'entertainment',
    title: 'The Netflix Prize: $1m for 10%',
    summary: 'A public competition to beat a recommender by 10%. The winners did it, and the winning system was never fully used.',
    layers: '7 · 10C · 12',
    concepts: ['collaborative-filtering', 'regression-metrics', 'gradient-boosting', 'cost-latency'],
    chapters: [
      {
        title: 'Choosing the scoreboard',
        situation: [
          'In 2006, Netflix offered $1 million to anyone who could improve its rating predictions by 10%. Success was measured by RMSE, roughly the typical size of the miss when predicting a member’s star rating.',
          'Thousands of teams entered. Every leaderboard decision came down to that single number.',
        ],
        question: 'What’s the main risk in making RMSE on star ratings the only target?',
        choices: [
          { text: 'None: lower error always means better recommendations', correct: false, feedback: 'Better rating predictions help, but members experience a ranked list of titles, not predicted stars. The two don’t move perfectly together.' },
          { text: 'It rewards predicting ratings for every title, including ones nobody would watch, rather than getting the top of the list right', correct: true, feedback: 'RMSE averages over every rating. What matters to a viewer is whether the handful of titles shown first are ones they’ll love. The score was only a stand-in for that.' },
          { text: 'RMSE is too hard to compute', correct: false, feedback: 'It’s easy to compute. The question is whether it measures what matters.' },
        ],
        takeaway: 'A competition score is a stand-in. Check that it lines up with what users actually experience.',
        concepts: ['regression-metrics', 'goodhart'],
      },
      {
        title: 'How the winners won',
        situation: [
          'The leading teams found that no single model was best. The winning team combined four teams and blended hundreds of models into one prediction.',
          'Their final score beat Netflix’s own system by just over 10%.',
        ],
        question: 'Why does blending many models help?',
        choices: [
          { text: 'More models always means less bias', correct: false, feedback: 'Blending mainly reduces how jumpy the predictions are, because different models make different mistakes.' },
          { text: 'Different models make different errors, so averaging them cancels some of those errors out', correct: true, feedback: 'It’s the same idea as random forests: combine many imperfect models whose mistakes aren’t identical.' },
          { text: 'It hides overfitting from the judges', correct: false, feedback: 'The final test set was held back, so overfitting would have been punished.' },
        ],
        takeaway: 'Blends of models win competitions because their different mistakes partly cancel out.',
        concepts: ['gradient-boosting', 'collaborative-filtering'],
      },
      {
        title: 'Worth shipping?',
        situation: [
          'After the prize, Netflix tested some of the new methods offline. It later said the extra accuracy didn’t justify the engineering effort to bring the full solution into production.',
          'Meanwhile the business was moving from DVDs by post to streaming, where viewing data looks very different.',
        ],
        question: 'What’s the main lesson for your own models?',
        choices: [
          { text: 'Competitions are a waste of time', correct: false, feedback: 'Some ideas from the prize, such as matrix factorisation, were genuinely useful. The full blend wasn’t worth its cost.' },
          { text: 'Judge an improvement by its value against the cost of building, running and maintaining it, in the setting it will actually be used', correct: true, feedback: 'Hundreds of blended models are expensive to run and maintain. A small accuracy gain on an old setting may not pay for that.' },
          { text: 'Always ship the most accurate model', correct: false, feedback: 'Accuracy is one factor. Cost, speed, upkeep and a changing business matter too.' },
        ],
        takeaway: 'The best model on a leaderboard isn’t always the best model to run.',
        concepts: ['cost-latency'],
      },
    ],
  },
  {
    id: 'spotify-shuffle',
    collection: 'entertainment',
    title: 'Spotify’s shuffle was too random',
    summary: 'Listeners complained shuffle wasn’t random. It was. So Spotify made it less random.',
    layers: '2A · 11',
    concepts: ['birthday-problem', 'independence', 'problem-framing'],
    chapters: [
      {
        title: 'The complaint',
        situation: [
          'Spotify used a perfectly random shuffle. Some users complained it played several songs by the same artist close together, so it “couldn’t be random”.',
          'A playlist has 100 songs from 20 artists, about 5 songs each.',
        ],
        question: 'Is a run of same-artist songs a sign the shuffle is broken?',
        choices: [
          { text: 'Yes: a random shuffle would spread artists evenly', correct: false, feedback: 'Even spacing is a pattern. True randomness produces clumps quite often.' },
          { text: 'No: clusters are very likely in a truly random order, the same way shared birthdays are likely in a small group', correct: true, feedback: 'With many pairs of neighbouring songs, the chance that some pair shares an artist is high. People expect randomness to look evenly spread, and it doesn’t.' },
          { text: 'Only if it happens every time', correct: false, feedback: 'Even frequent clumps are expected. You’d need a proper test against what true randomness produces to show a problem.' },
        ],
        takeaway: 'Randomness clumps. What people picture as "random" is closer to "evenly spread".',
        concepts: ['birthday-problem', 'independence'],
      },
      {
        title: 'What to build',
        situation: [
          'The shuffle is mathematically fair, but users feel it isn’t, and they’re the ones listening.',
          'Spotify’s engineers took inspiration from dithering, a technique for spreading dots evenly in images, to spread each artist’s songs through the playlist.',
        ],
        question: 'Was it right to make shuffle less random?',
        choices: [
          { text: 'No: the maths was correct, so users should adjust', correct: false, feedback: 'Being right about probability doesn’t help if the product feels broken.' },
          { text: 'Yes: the real goal was a listening order that feels varied, and pure randomness was just one way to try to get it', correct: true, feedback: 'Framing the problem as "feels varied" rather than "is random" leads to a better product.' },
          { text: 'Only if it increases revenue', correct: false, feedback: 'Satisfaction is a legitimate goal in itself.' },
        ],
        takeaway: 'Frame the problem around what users actually want, not the method you assumed.',
        concepts: ['problem-framing'],
      },
    ],
  },
  {
    id: 'literary-digest',
    collection: 'classic',
    title: 'The 1936 Literary Digest poll',
    summary: 'The biggest poll of its day predicted the wrong winner. A far smaller one got it right.',
    layers: '3 · 11',
    concepts: ['sampling-bias', 'missing-data'],
    chapters: [
      {
        title: 'Bigger is better?',
        situation: [
          'In 1936 the Literary Digest mailed 10 million ballots, drawn largely from lists such as telephone directories and car registrations, and received about 2.4 million back.',
          'It predicted a comfortable win for Alf Landon. Franklin Roosevelt won in a landslide. George Gallup, polling around 50,000 people, called it correctly.',
        ],
        question: 'Why did 2.4 million responses lose to 50,000?',
        choices: [
          { text: 'Gallup was lucky', correct: false, feedback: 'Gallup also correctly predicted what the Digest would find. Method, not luck.' },
          { text: 'The people asked, and the people who answered, weren’t like the voters. More data from a skewed sample just gives a more confident wrong answer', correct: true, feedback: 'In the Depression, households with phones and cars were better off than average. Size can’t fix a skewed sample.' },
          { text: '2.4 million is too many to count accurately', correct: false, feedback: 'Counting wasn’t the problem. Who was in the sample was.' },
        ],
        takeaway: 'A huge skewed sample is still skewed. Asking the right mix of people beats asking lots of them.',
        concepts: ['sampling-bias'],
      },
      {
        title: 'Who didn’t reply',
        situation: [
          'About three-quarters of the people mailed never replied. Later analyses suggest people who disliked Roosevelt were especially keen to send their ballot back.',
        ],
        question: 'What kind of problem is this?',
        choices: [
          { text: 'Random missing data that averages out', correct: false, feedback: 'It wasn’t random: whether people replied was linked to how they’d vote.' },
          { text: 'Non-response bias: whether someone answered depended on the very thing being measured', correct: true, feedback: 'When whether people reply is tied to their answer, ignoring the people who didn’t reply skews the result.' },
          { text: 'A printing error', correct: false, feedback: 'The ballots arrived. Some groups just didn’t send them back.' },
        ],
        takeaway: 'Ask why data is missing. If the reason is linked to the answer, the gap skews your result.',
        concepts: ['missing-data', 'sampling-bias'],
      },
      {
        title: 'In your world',
        situation: ['A streaming app asks for star ratings at the end of an episode. Ratings average 4.6, and the team concludes viewers love the new season.'],
        question: 'What should you check first?',
        choices: [
          { text: 'Nothing: thousands of ratings is plenty', correct: false, feedback: 'That’s the Digest’s mistake.' },
          { text: 'Who reaches the end and chooses to rate: people who gave up mid-episode never see the prompt', correct: true, feedback: 'People who finish and bother to rate are a happier group, who chose themselves. Compare with how many people finish, and where they drop off.' },
          { text: 'Whether the stars are rounded', correct: false, feedback: 'Rounding is minor next to who’s answering.' },
        ],
        takeaway: 'In-app ratings are a modern version of the Digest poll. Always ask who didn’t answer.',
        concepts: ['sampling-bias'],
      },
    ],
  },
  {
    id: 'artwork-bandit',
    collection: 'entertainment',
    title: 'Scenario: choosing a show’s artwork',
    summary: 'A made-up but typical streaming problem: five artworks, millions of homepage views, and a team that wants answers fast.',
    layers: '10C · 11',
    concepts: ['bandits', 'thompson-sampling', 'goodhart', 'ab-testing'],
    chapters: [
      {
        title: 'Test or adapt?',
        situation: [
          'This is an illustrative scenario. A new drama has five candidate artworks. The homepage gets millions of views a day, and the launch window is short.',
          'Option one: a five-way A/B test for two weeks, then pick the winner. Option two: a bandit that shifts views towards better artwork as evidence builds.',
        ],
        question: 'Which suits a short launch window best?',
        choices: [
          { text: 'The fixed A/B test: it’s always the gold standard', correct: false, feedback: 'It gives clean estimates, but it shows the weakest artworks to a fifth of viewers each for the whole fortnight.' },
          { text: 'The bandit: it keeps exploring but quickly sends most views to the strongest artwork, wasting fewer views during the launch', correct: true, feedback: 'When the goal is to do well now rather than measure precisely, bandits lose less along the way.' },
          { text: 'Neither: choose by committee', correct: false, feedback: 'Taste matters, but data from millions of views is hard to beat.' },
        ],
        takeaway: 'Use a bandit when you want to earn while you learn. Use an A/B test when you need a clean measurement.',
        concepts: ['bandits', 'thompson-sampling'],
      },
      {
        title: 'Rewarding the right thing',
        situation: ['The bandit is rewarded for clicks. Within days it favours a dramatic image of a minor character. Clicks rise, but more viewers stop within five minutes.'],
        question: 'What went wrong?',
        choices: [
          { text: 'The bandit has a bug', correct: false, feedback: 'It did exactly what it was told: maximise clicks.' },
          { text: 'Clicks were the wrong reward: the artwork promised something the show didn’t deliver', correct: true, feedback: 'Goodhart’s law again. Reward something closer to value, like clicks that lead to watching for a while.' },
          { text: 'Too few artworks', correct: false, feedback: 'More options wouldn’t fix the reward.' },
        ],
        takeaway: 'A bandit optimises exactly what you reward. Choose that carefully.',
        concepts: ['goodhart', 'bandits'],
      },
      {
        title: 'Reporting the result',
        situation: ['Leadership asks how much better the chosen artwork is than the original. The bandit showed the winner far more often, mostly later in the week when traffic was higher.'],
        question: 'Can you just compare the raw rates from the bandit’s data?',
        choices: [
          { text: 'Yes: the data is the data', correct: false, feedback: 'Traffic shifted unevenly over the week, so a raw comparison is skewed.' },
          { text: 'Not directly: because traffic shifted over time, you need weighting or a short, clean test to measure the gain fairly', correct: true, feedback: 'Bandits are built to do well, not to measure fairly. A small randomised test settles it.' },
          { text: 'Only if the difference is large', correct: false, feedback: 'Bias doesn’t go away because an effect looks big.' },
        ],
        takeaway: 'Optimising and measuring are different jobs. Plan for both.',
        concepts: ['ab-testing', 'bandits'],
      },
    ],
  },
];
