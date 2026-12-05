import type { CaseFile } from '../engine/types.ts';

export const moreCases: CaseFile[] = [
  {
    id: 'new-release',
    collection: 'entertainment',
    title: "Forecasting a new release's first-week audience",
    summary: 'A new thriller launches on Friday. Marketing wants a number, and a range, before anyone has watched a minute.',
    layers: '10B',
    concepts: ['cold-start-forecasting', 'posterior-predictive', 'forecast-evaluation', 'communicating-uncertainty'],
    chapters: [
      {
        title: 'No history',
        situation: [
          'A new crime thriller launches on Friday. The marketing team needs a first-week audience forecast by Wednesday to set spend and plan the homepage.',
          'The title has no viewing history at all.',
        ],
        question: 'What is the most sensible starting point?',
        choices: [
          { text: 'The average first week of every title in the catalogue', correct: false, feedback: 'Too broad: a children’s short and a flagship thriller tell you very different things. The average ignores everything you know about this title.' },
          { text: 'The first weeks of comparable past titles: genre, cast profile, marketing, release slot', correct: true, feedback: 'Similar past titles give a realistic starting point for a title with no history. This is the usual approach for a cold start.' },
          { text: 'Wait until the data comes in', correct: false, feedback: 'Spend and placement decisions can’t wait. A forecast with honest uncertainty is far more useful than none.' },
        ],
        takeaway: 'With no history of its own, borrow some. Similar past titles give the starting forecast.',
        concepts: ['cold-start-forecasting'],
      },
      {
        title: 'A number or a range?',
        situation: [
          'Ten lookalike thrillers had first weeks between 0.8m and 2.6m viewers, with a median of 1.4m.',
          'The marketing lead asks: "So what number do I put in the plan?"',
        ],
        question: 'What should you give them?',
        choices: [
          { text: '1.4m, because it’s the median', correct: false, feedback: 'A single number hides a threefold spread. If spend depends on the forecast, they need the plausible range too.' },
          { text: 'A central estimate with a range: about 1.4m, likely between 0.9m and 2.3m', correct: true, feedback: 'Decisions depend on the downside and upside as well as the middle. A range lets them plan for both.' },
          { text: 'The best lookalike: 2.6m', correct: false, feedback: 'Picking the most optimistic lookalike builds in wishful thinking.' },
        ],
        takeaway: 'A forecast is a range of possible outcomes. Give the middle and the range, in words a decision-maker can use.',
        concepts: ['posterior-predictive', 'communicating-uncertainty'],
      },
      {
        title: 'Day one lands',
        situation: [
          'Launch day brings 420,000 viewers. Lookalikes averaged about 300,000 on day one, and day one was consistently around 25% of their first week.',
        ],
        question: 'How should you update the weekly forecast?',
        choices: [
          { text: 'Keep 1.4m: one day is too little to change anything', correct: false, feedback: 'Day one is the strongest single signal you’ll get, and it’s well above the lookalikes. Ignoring it throws away information.' },
          { text: 'Move it up towards roughly 1.7m, combining the lookalike prior with the strong day one', correct: true, feedback: 'Day one alone suggests about 1.7m, because 420,000 ÷ 0.25 = 1.68m. Blending that with the lookalikes keeps you near there, and the range gets narrower.' },
          { text: 'Multiply day one by 7: 2.9m', correct: false, feedback: 'Viewing is heaviest at launch and usually falls after day one, so multiplying by 7 overshoots badly.' },
        ],
        takeaway: 'Start from lookalikes, then update quickly as real data arrives, without over-reacting to a single day.',
        concepts: ['cold-start-forecasting', 'bayes-theorem'],
      },
      {
        title: 'Judging the forecaster',
        situation: [
          'The actual first week was 1.9m. The forecast was 1.4m before launch and 1.7m after day one.',
          'A colleague says the method "failed" because it missed by 0.5m.',
        ],
        question: 'How should the method be judged?',
        choices: [
          { text: 'By this one miss', correct: false, feedback: 'One result is noisy. A good method can miss, and a bad one can get lucky.' },
          { text: 'Across many releases: errors vs a simple baseline, and how often actuals fall inside the ranges', correct: true, feedback: 'Test it on many past titles. Check its misses against a simple baseline, and check its ranges are honest: about 80% of real results should land inside the 80% ranges.' },
          { text: 'By whether marketing liked the number', correct: false, feedback: 'Popularity isn’t accuracy.' },
        ],
        takeaway: 'Judge forecasters over many forecasts: accuracy against baselines, and whether their ranges are honest.',
        concepts: ['forecast-evaluation', 'baselines'],
      },
    ],
  },
  {
    id: 'finale-churn',
    collection: 'entertainment',
    title: 'When do subscribers cancel after a season finale?',
    summary: 'A big season ends. How many subscribers will leave, and when?',
    layers: '10C',
    concepts: ['survival-analysis', 'communicating-uncertainty'],
    chapters: [
      {
        title: 'Who counts?',
        situation: [
          'Eight weeks after a season finale, you look at 50,000 people who joined for the show. 15,000 have cancelled, and 35,000 are still subscribed.',
          'A colleague averages time to cancel using only the 15,000 who left: 3 weeks.',
        ],
        question: 'What’s wrong with "subscribers last 3 weeks on average"?',
        choices: [
          { text: 'Nothing: it’s the average of real data', correct: false, feedback: 'It ignores 70% of people. The 35,000 still subscribed have lasted at least 8 weeks, and that’s information too.' },
          { text: 'It ignores the 35,000 still subscribed, so it badly understates how long people stay', correct: true, feedback: 'We know they’ve lasted at least 8 weeks, but not how long they’ll stay in total. This is called censoring. Survival analysis uses that information instead of dropping it.' },
          { text: 'The sample is too small', correct: false, feedback: '15,000 is plenty. The problem is who was left out, not how many.' },
        ],
        takeaway: 'People who haven’t cancelled yet still tell you something. Leave them out and subscriptions look shorter than they are.',
        concepts: ['survival-analysis'],
      },
      {
        title: 'Read the curve',
        situation: [
          'The survival curve drops steeply in the first two weeks after the finale, then flattens. There’s another small drop at week 4, when monthly renewals come round.',
        ],
        question: 'What should the retention team take from this?',
        choices: [
          { text: 'Churn risk is constant, so timing doesn’t matter', correct: false, feedback: 'The curve shows the opposite: risk is concentrated right after the finale and again at renewal.' },
          { text: 'Act early: give finale fans something new to watch in the first two weeks, and before renewal', correct: true, feedback: 'The risk of cancelling is highest early on and at renewal, so that’s when acting can save the most.' },
          { text: 'Wait until week 8 to act', correct: false, feedback: 'By then most people who were going to leave have gone.' },
        ],
        takeaway: 'Survival curves show when risk peaks, which tells you when to act.',
        concepts: ['survival-analysis', 'communicating-uncertainty'],
      },
    ],
  },
  {
    id: 'wrong-metric',
    collection: 'entertainment',
    title: 'Watch time vs satisfaction: optimising the wrong metric',
    summary: 'A recommender is tuned to maximise watch time. Watch time rises. So do complaints.',
    layers: '11',
    concepts: ['goodhart'],
    chapters: [
      {
        title: 'The success that isn’t',
        situation: [
          'A recommendation model was retrained to maximise minutes watched. Watch time is up 6%.',
          'But surveys show satisfaction falling, and cancellations three months later are slightly higher.',
        ],
        question: 'What’s the most likely explanation?',
        choices: [
          { text: 'Surveys are unreliable', correct: false, feedback: 'Surveys and cancellations agree with each other. Dismissing both is risky.' },
          { text: 'The model learned to push long, binge-friendly content people don’t value, because watch time was the target', correct: true, feedback: 'This is Goodhart’s law: when a measure becomes a target, it stops being a good measure. Watch time stood in for value, and the model pushed the stand-in, not the value.' },
          { text: 'A coincidence', correct: false, feedback: 'The timing and direction line up with the change. Investigate before calling it chance.' },
        ],
        takeaway: 'Pushing a stand-in number can drift away from what you actually care about.',
        concepts: ['goodhart'],
      },
      {
        title: 'Fixing the target',
        situation: ['You’re asked to choose what the next version should optimise.'],
        question: 'What’s the best approach?',
        choices: [
          { text: 'Keep watch time, just add more data', correct: false, feedback: 'More data just pushes the same stand-in number harder.' },
          { text: 'Combine metrics closer to long-term value (completion, return visits, retention) and keep guardrails like satisfaction', correct: true, feedback: 'A balanced target plus guardrails makes it harder to game any one number.' },
          { text: 'Optimise satisfaction surveys only', correct: false, feedback: 'Few people answer surveys, and they can be gamed too. That swaps one stand-in for another.' },
        ],
        takeaway: 'Choose targets close to long-term value and protect them with guardrail metrics.',
        concepts: ['goodhart'],
      },
    ],
  },
  {
    id: 'berkeley',
    collection: 'classic',
    title: 'Berkeley admissions (1973): bias that reverses',
    summary: 'Overall, men were admitted at a higher rate. Department by department, the picture flipped.',
    layers: '1 · 10A',
    concepts: ['simpsons-paradox', 'dags'],
    chapters: [
      {
        title: 'The headline',
        situation: [
          'In 1973 at UC Berkeley, about 44% of men who applied to graduate school were admitted, compared with about 35% of women.',
          'Department by department, most admitted women at similar or higher rates than men.',
        ],
        question: 'How can both be true?',
        choices: [
          { text: 'The data must be wrong', correct: false, feedback: 'Both figures are correct. This is a famous real example.' },
          { text: 'Women applied more to competitive departments with low admission rates for everyone', correct: true, feedback: 'Which department people applied to affected their chance of admission, and differed between men and women. Adding all the departments together hid that.' },
          { text: 'Men applied to more departments', correct: false, feedback: 'What matters is which departments, and how selective they were.' },
        ],
        takeaway: 'This is Simpson’s paradox. A pattern in the combined data can reverse inside every group, when the groups are mixed unevenly.',
        concepts: ['simpsons-paradox'],
      },
      {
        title: 'In your work',
        situation: [
          'A new homepage design has a higher overall completion rate than the old one. But on mobile and on TV, each looked at separately, the old design does better.',
          'The new design was shown mostly to TV users, who complete more anyway.',
        ],
        question: 'Which comparison should you trust?',
        choices: [
          { text: 'The overall rate: it uses all the data', correct: false, feedback: 'The overall rate is skewed by the mix of devices. The new design simply got more TV users, who finish more anyway.' },
          { text: 'The within-device comparisons, because device affects both exposure and completion', correct: true, feedback: 'Device affects both which design people saw and how much they finish. Compare like with like, then combine using the same device mix for both designs.' },
          { text: 'Neither: discard the test', correct: false, feedback: 'The data is useful. It just needs analysing device by device.' },
        ],
        takeaway: 'When groups are mixed unevenly, compare within each group. Better still, randomise, so they can’t be.',
        concepts: ['simpsons-paradox', 'dags'],
      },
    ],
  },
  {
    id: 'bomber-armour',
    collection: 'classic',
    title: 'Wartime bomber armour',
    summary: 'Add armour where the returning planes were hit, or where they weren’t?',
    layers: '11',
    concepts: ['survivorship-bias'],
    chapters: [
      {
        title: 'Where the holes are',
        situation: [
          'In the Second World War, analysts studied bombers returning from missions. Bullet holes clustered on the wings and fuselage, with few on the engines.',
          'The proposal: add armour where the holes are.',
        ],
        question: 'Where should the armour go?',
        choices: [
          { text: 'Wings and fuselage, where the holes are', correct: false, feedback: 'These planes came back despite those holes. Hits there were survivable.' },
          { text: 'The engines, where returning planes have few holes', correct: true, feedback: 'Planes hit in the engines mostly didn’t return, so they’re missing from the data. The statistician Abraham Wald made this point.' },
          { text: 'Spread it evenly', correct: false, feedback: 'The data does tell you something, just not what it first seems to.' },
        ],
        takeaway: 'This is survivorship bias. If you only see the survivors, the missing cases may hold the real answer.',
        concepts: ['survivorship-bias'],
      },
      {
        title: 'In your work',
        situation: ['You study "what makes a hit" using the 50 most-watched titles of the decade. All had big marketing budgets.'],
        question: 'What’s missing from this analysis?',
        choices: [
          { text: 'Nothing: big budgets make hits', correct: false, feedback: 'You haven’t looked at big-budget titles that flopped.' },
          { text: 'The titles that had big budgets and didn’t become hits', correct: true, feedback: 'Without the failures, you can’t tell whether budget separates hits from flops, or whether every big title had one anyway.' },
          { text: 'More hits', correct: false, feedback: 'More survivors only deepen the bias.' },
        ],
        takeaway: 'Always ask which cases never made it into your data.',
        concepts: ['survivorship-bias'],
      },
    ],
  },
  {
    id: 'weekly-hierarchy',
    collection: 'entertainment',
    title: 'Weekly viewing forecasts by title, genre and country',
    summary: 'Three teams forecast at three levels. The numbers don’t add up, and everyone trusts their own.',
    layers: '10B',
    concepts: ['hierarchical-forecasting', 'backtesting', 'probabilistic-forecasts'],
    chapters: [
      {
        title: 'They don’t add up',
        situation: [
          'The content team forecasts each title. The genre team forecasts each genre. Finance forecasts the total.',
          'Next week: the titles add up to 9.4m hours, the genres add up to 10.1m, and finance says 10.6m. Planning needs one set of numbers.',
        ],
        question: 'What’s the best way to get one consistent set?',
        choices: [
          { text: 'Use finance’s total and ignore the rest', correct: false, feedback: 'That gives one number but no breakdown, and throws away the detail the title forecasts contain.' },
          { text: 'Reconcile: adjust all levels together so they add up, using each level’s information', correct: true, feedback: 'Reconciliation combines the forecasts from every level and adjusts them so they add up. It’s usually more accurate than trusting any one level.' },
          { text: 'Average the three totals and leave the breakdowns as they are', correct: false, feedback: 'The breakdowns still won’t add up to the new total.' },
        ],
        takeaway: 'Forecasts at different levels rarely add up on their own. Reconcile them rather than picking a winner.',
        concepts: ['hierarchical-forecasting'],
      },
      {
        title: 'Why bottom-up falls short',
        situation: [
          'A colleague suggests forecasting only each title and adding them up: "then it always adds up".',
          'Many titles are small and noisy, with a few hundred hours a week.',
        ],
        question: 'What’s the main risk of pure bottom-up here?',
        choices: [
          { text: 'None: adding is exact', correct: false, feedback: 'The adding is exact, but the inputs are noisy.' },
          { text: 'Noisy small-title forecasts miss patterns that are clear at the genre or total level, like holiday effects', correct: true, feedback: 'Totals are smoother, so patterns like holidays and growth show up more clearly there. Reconciliation passes those patterns down to the titles.' },
          { text: 'It takes too long to run', correct: false, feedback: 'Speed isn’t the problem. Accuracy is.' },
        ],
        takeaway: 'Each level sees different patterns. Good hierarchies use them all.',
        concepts: ['hierarchical-forecasting'],
      },
      {
        title: 'Proving it works',
        situation: ['Before switching, the head of planning asks how you know reconciliation is better.'],
        question: 'What evidence should you bring?',
        choices: [
          { text: 'Last week’s numbers, where it happened to be closer', correct: false, feedback: 'One week is noise.' },
          { text: 'A test replaying the past year week by week, comparing misses at every level with the current approach', correct: true, feedback: 'Repeated "train on the past, forecast the next weeks" tests show whether it’s reliably better, and at which levels.' },
          { text: 'A paper showing reconciliation works in retail', correct: false, feedback: 'Useful background, but your data is what matters.' },
        ],
        takeaway: 'Prove a forecasting change by replaying your own history.',
        concepts: ['backtesting'],
      },
    ],
  },
  {
    id: 'flu-trends',
    collection: 'classic',
    title: 'Google Flu Trends overshooting',
    summary: 'Search data predicted flu brilliantly, until it didn’t.',
    layers: '1 · 5 · 11',
    concepts: ['correlation', 'multiple-testing', 'overfitting', 'distribution-shift'],
    chapters: [
      {
        title: 'Too good to be true',
        situation: [
          'Around 2008, Google Flu Trends estimated flu levels from search queries. Engineers screened tens of millions of search terms and kept the ones whose history best matched past flu data.',
          'Some of the selected terms were only loosely related to flu, such as seasonal searches that just happened to peak in winter.',
        ],
        question: 'What was the main statistical risk in how terms were chosen?',
        choices: [
          { text: 'Too little data', correct: false, feedback: 'There was enormous data. The risk came from how much searching was done.' },
          { text: 'Testing millions of terms guarantees some match flu by chance or only through seasonality', correct: true, feedback: 'With that many candidates, some will match by coincidence, or just because they also peak in winter. It’s the problem of testing too many things, on a huge scale.' },
          { text: 'Search data is always private', correct: false, feedback: 'Privacy matters, but it doesn’t explain the poor predictions.' },
        ],
        takeaway: 'Search through enough features and some will fit the past by luck.',
        concepts: ['multiple-testing', 'correlation'],
      },
      {
        title: 'The overshoot',
        situation: [
          'In the 2012–13 season, Flu Trends predicted roughly double the flu doctor visits that official surveillance recorded.',
          'Heavy media coverage of flu that winter had sent many healthy people searching about it. Google’s search features had also changed over the years.',
        ],
        question: 'What went wrong?',
        choices: [
          { text: 'There really was twice as much flu', correct: false, feedback: 'Official surveillance data showed otherwise.' },
          { text: 'The link between searches and flu shifted: behaviour and the search engine changed, but the model assumed the old relationship', correct: true, feedback: 'The world shifted under the model. It had learned a link, not a cause, so when people searched for other reasons, it broke.' },
          { text: 'The model was too simple', correct: false, feedback: 'Complexity wasn’t the problem. Relying on a link that could change was.' },
        ],
        takeaway: 'Correlations learned from the past can break when behaviour or measurement changes.',
        concepts: ['distribution-shift', 'overfitting'],
      },
      {
        title: 'In your work',
        situation: ['You’re building a model that predicts a title’s audience from social media buzz. It back-tests beautifully on the last two years.'],
        question: 'What protects you most from a Flu Trends-style failure?',
        choices: [
          { text: 'Adding more buzz features', correct: false, feedback: 'More features make it easier to fit the past by chance.' },
          { text: 'Monitoring live accuracy, combining buzz with stable signals, and watching for shifts like marketing pushes or platform changes', correct: true, feedback: 'Buzz can be driven by things other than real interest. Blend it with steadier inputs, and watch for changes.' },
          { text: 'Trusting the backtest', correct: false, feedback: 'Flu Trends also looked great on past data.' },
        ],
        takeaway: 'Treat noisy stand-ins with suspicion. Combine them with steadier signals, keep checking, and expect them to drift.',
        concepts: ['distribution-shift'],
      },
    ],
  },
];
