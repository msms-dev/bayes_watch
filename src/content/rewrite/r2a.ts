import type { Rewrite } from './types.ts';

/** Layer 2A: probability basics, rewritten in the app's voice (docs/voice.md). */
export const r2a: Record<string, Rewrite> = {
  'sample-spaces': {
    notWhen: [],
    hook: 'Every way a dice roll can land',
    oneLiner: 'List every possible outcome before you work out any chances.',
    plain: [
      'Roll one die and six things can happen: 1, 2, 3, 4, 5 or 6. That full list is called the sample space. An event is any group of outcomes you care about, such as "an even number", which is 2, 4 or 6.',
      'Getting the list right avoids classic mistakes. Roll two dice and there are 11 possible totals, from 2 to 12, but they are not equally likely. The equally likely things are the 36 ordered pairs, like (1, 6) and (6, 1), and a total of 7 can be made from six of them.',
    ],
    useWhen: ['You are setting up any probability question.', 'You need to pin down exactly what a metric counts.'],
    watchOut: ["**Check that your outcomes really are equally likely before dividing.** Dice totals aren't, but ordered pairs of dice are."],
    inWork: 'Deciding what counts as "a conversion" (per visit or per user, within a day or a week) is choosing a sample space.',
    prove: [
      {
        heading: 'Counting when everything is equally likely',
        body: [
          'If every outcome is equally likely, a probability is just a count: the outcomes you want divided by all the outcomes.',
          'With two dice there are 6 × 6 = 36 ordered pairs. A total of 7 comes from (1, 6), (2, 5), (3, 4), (4, 3), (5, 2) and (6, 1). That is 6 pairs, so the chance is 6 ÷ 36 = 1/6.',
        ],
      },
      {
        heading: 'Why counting totals goes wrong',
        body: ["If you treated the 11 totals as equally likely, you would say the chance of a 7 is 1/11. That's wrong, because a total of 12 can only come from (6, 6), while 7 has six ways to happen."],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'Rolling two dice, why is a total of 7 more likely than a total of 12?',
        options: ['Dice tend to land in the middle', 'Six pairs add up to 7, but only one pair adds up to 12', 'There are more numbers below 7 than above it', 'They are equally likely, it just feels that way'],
        answer: 1,
        why: 'Of the 36 equally likely pairs, 6 add up to 7 and only (6, 6) adds up to 12.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what is a sample space?',
      model: 'It is the complete list of everything that could happen in a situation.',
      check: 'Every possible outcome.',
    },
    detail: {
      mechanics: 'The sample space lists every possible outcome, and an event is a group of them. When every outcome is equally likely, the chance of an event is the number of outcomes in it divided by the total number of outcomes.',
      purpose: 'It makes probability concrete. You count outcomes instead of guessing.',
      steps: ['List or count every possible outcome.', 'Mark the ones that belong to your event.', 'If the outcomes are equally likely, divide the event count by the total.'],
      choices: ['List outcomes for small problems, count them with multiplication for bigger ones, or simulate when counting gets hard.'],
      practice: ['In analytics, the sample space is the population you are measuring. Write down exactly who is in it before working out any rate.'],
    },
  },

  'probability-rules': {
    hook: 'Chance of no rain is 1 minus the chance of rain',
    oneLiner: 'Three rules cover almost everything: not, and, or.',
    plain: [
      'A chance runs from 0, impossible, to 1, certain. If there is a 0.3 chance of rain, there is a 1 − 0.3 = 0.7 chance of no rain. That is the "not" rule.',
      'For "and", when two things don\'t affect each other, multiply. The chance of two sixes is 1/6 × 1/6 = 1/36. For "or", add the two chances, then take off the overlap so it isn\'t counted twice. And for "at least one", it is usually easiest to work out 1 minus the chance of none.',
    ],
    useWhen: ['You want to combine simple chances, such as "opens the email and clicks".', 'You want the chance of "at least one" across several tries.'],
    watchOut: [
      "**Only multiply when the events don't affect each other.** If one makes the other more likely, multiplying gets the answer wrong.",
      '**Adding chances without removing the overlap can give an answer above 1.** That is always a sign something is double-counted.',
    ],
    notWhen: ['One event changes the chance of the other. Then use conditional probability.'],
    inWork: 'Funnel maths, like view × click × buy, is the "and" rule, as long as each rate is measured among people who reached that step.',
    formulaExplain: {
      add: 'Add the chance of each event.',
      and: 'The overlap: cases where both happen. These were counted twice when you added.',
      minus: 'Take the overlap off once, so every case is counted exactly once.',
      or: 'The chance that at least one of them happens.',
    },
    tryIt: {
      setup: [{ label: 'DIE', value: 'fair, 6 sides' }],
      worked: {
        title: 'Worked example',
        steps: ['Flip two coins. The chance of heads is 1/2 each time, and the flips don\'t affect each other.', 'Chance of two heads: multiply, 1/2 × 1/2 = 1/4 = 0.25.', 'Chance of at least one head in two flips: work out "no heads" first. That is 1/2 × 1/2 = 1/4.', 'So at least one head is 1 − 1/4 = 3/4 = 0.75.'],
        result: 'two heads 0.25, at least one head 0.75',
      },
      yourTurn: {
        prompt: 'Now roll two fair dice.',
        fields: [
          { label: 'P(double six) ≈', answer: 0.028, tolerance: 0.001 },
          { label: 'P(at least one six) ≈', answer: 0.306, tolerance: 0.002 },
        ],
        hints: ['Multiply the chance of a six on each die: 1/6 × 1/6.', 'The chance of no six on one die is 5/6. Work out no sixes on both, then take that from 1.'],
        solution: 'Double six: 1/36 ≈ 0.028. No sixes: 5/6 × 5/6 = 25/36. At least one six: 1 − 25/36 = 11/36 ≈ 0.306.',
        success: 'Working out "at least one" as 1 minus "none" is one of the most useful tricks in probability.',
      },
    },
    prove: [
      {
        heading: 'The "not" rule',
        body: ['Either it rains or it doesn\'t. One of the two must happen and they can\'t both happen, so their chances add up to 1. That means the chance of "not rain" is 1 minus the chance of rain.'],
      },
      {
        heading: 'The "or" rule',
        body: [
          'Say 60% of users watched a drama, 40% watched a comedy and 15% watched both. Adding 60% and 40% counts the 15% who did both twice.',
          'Take it off once: 60% + 40% − 15% = 85% watched at least one.',
          '$ P(A or B) = P(A) + P(B) − P(A and B)',
          'P(A) here means "the chance of A".',
        ],
      },
      {
        heading: 'The "at least one" trick',
        body: [
          'Four separate things each have a 10% chance. Adding gives 40%, but that double-counts the cases where two or more happen.',
          'Instead, the chance that none happen is 0.9 × 0.9 × 0.9 × 0.9 ≈ 0.656. So at least one happens with chance 1 − 0.656 ≈ 0.344, or about 34%.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'SPOT THE ERROR',
        q: 'Each of 10 servers fails on a given day with chance 0.1, independently. A colleague says the chance at least one fails is 10 × 0.1 = 1. What is the right answer?',
        options: ['They are right, so a failure is certain', 'About 0.65, from 1 − 0.9¹⁰', '0.1, because each server is the same', '0.01, because failures are rare'],
        answer: 1,
        why: 'Adding counts the days when several servers fail more than once. The chance none fail is 0.9 multiplied ten times, about 0.35, so at least one fails with chance about 0.65.',
      },
    ],
    explain: {
      prompt: 'In one sentence: why work out "at least one" as 1 minus "none"?',
      model: '"None" is a single simple case you can multiply out, while "at least one" has lots of overlapping cases.',
      check: 'Say that "none" is one easy case.',
    },
    detail: {
      mechanics: 'For "not", take the chance away from 1. For "and", multiply when the events don\'t affect each other. For "or", add the two chances and subtract the overlap so it isn\'t counted twice. That\'s the formula below.',
      purpose: 'It builds the chance of a complicated event out of simple chances.',
      steps: ['Write the event in words using not, and, or.', 'Use 1 minus the chance for "not".', 'For "or", add the chances and take off the overlap.', 'For "and", multiply only if the events don\'t affect each other.'],
      choices: ["If two events can't both happen, like rolling a 1 and a 6 on the same die, there is no overlap and you can simply add."],
      tradeoffs: ['Treating related events as unrelated can badly misjudge the risk of them happening together.'],
      practice: ['A funnel is a chain of "and" steps. Its overall rate is the step rates multiplied together.'],
    },
  },

  combinatorics: {
    hook: 'Lottery odds, or how many ways to order a playlist',
    oneLiner: 'Counting arrangements where order matters, and selections where it doesn\'t.',
    plain: [
      "How many ways can you order 3 songs from a list of 10? There are 10 choices for the first, 9 for the second and 8 for the third, so 10 × 9 × 8 = 720. Order matters here, and these are called permutations.",
      'Now pick any 3 songs for a mix, where order doesn\'t matter. Each group of 3 was counted 3 × 2 × 1 = 6 times in the 720, once for each order. So there are 720 ÷ 6 = 120 different groups. These are called combinations, and lottery tickets work the same way.',
    ],
    useWhen: ['You want to count test versions, pairs of features or possible samples.', 'You are working out chances from equally likely outcomes.'],
    watchOut: [
      "**Mixing up whether order matters changes the answer a lot.** For 3 items, the difference is a factor of 6.",
      '**The numbers get huge.** Choosing 6 from 59 already gives over 45 million combinations.',
    ],
    notWhen: ["The outcomes aren't equally likely."],
    inWork: 'The number of ways to choose k from n appears inside the formula for counting successes, the binomial distribution.',
    formulaExplain: {
      n: 'n! (read "n factorial") means n × (n − 1) × … × 1. It counts every way to line up all n items.',
      k: 'The orderings that don\'t make a new group: shuffling the chosen items among themselves, and shuffling the rest.',
      div: 'Dividing removes those repeats, so each group is counted once.',
      c: 'The number of different groups of k items you can pick from n.',
    },
    tryIt: {
      setup: [{ label: 'SONGS', value: '10' }],
      worked: {
        title: 'Worked example',
        steps: ['Pick 3 songs from 10 in order: 10 × 9 × 8 = 720.', 'If order doesn\'t matter, each group of 3 appears 3 × 2 × 1 = 6 times. So divide: 720 ÷ 6 = 120.', 'Bigger numbers work the same way. Picking 4 from 20: (20 × 19 × 18 × 17) ÷ (4 × 3 × 2 × 1) = 116,280 ÷ 24 = 4,845.'],
        result: '120 groups of 3 from 10, and 4,845 groups of 4 from 20',
      },
      yourTurn: {
        prompt: 'Count two selections where order doesn\'t matter.',
        fields: [
          { label: 'Pick 2 people from 5 =', answer: 10 },
          { label: 'Pick 6 numbers from 49 =', answer: 13983816, tolerance: 0.5 },
        ],
        hints: ['In order: 5 × 4. Each pair appears 2 × 1 times, so divide by 2.', 'In order: 49 × 48 × 47 × 46 × 45 × 44. Divide by 6 × 5 × 4 × 3 × 2 × 1 = 720.'],
        solution: '5 × 4 ÷ 2 = 10. 10,068,347,520 ÷ 720 = 13,983,816. That is the old UK lottery: about a 1 in 14 million chance.',
        success: 'Combinations grow astonishingly fast, which is why trying every option quickly becomes impossible.',
      },
    },
    prove: [
      {
        heading: 'Counting in order',
        body: [
          'To choose 3 titles from 10 and rank them, there are 10 options for first place. Once that is taken, 9 remain for second, then 8 for third.',
          'Multiplying gives 10 × 9 × 8 = 720 ranked lists.',
        ],
      },
      {
        heading: 'Removing the order',
        body: [
          'Take one group, such as titles A, B and C. It shows up in 6 of those ranked lists: ABC, ACB, BAC, BCA, CAB and CBA.',
          'Every group shows up 6 times, so the number of groups is 720 ÷ 6 = 120. In general, with n! meaning n × (n − 1) × … × 1:',
          '$ C(n, k) = n! ÷ (k! × (n − k)!)',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'CHOOSE',
        q: 'You have 20 features and want to try every pair of them together. How many pairs is that?',
        options: ['20', '40', '190', '400'],
        answer: 2,
        why: 'Order doesn\'t matter for a pair, so it is 20 × 19 ÷ 2 = 190. 400 would count each pair twice and include each feature paired with itself.',
      },
    ],
    explain: {
      prompt: 'In one sentence: why divide when order doesn\'t matter?',
      model: 'Each group of items can be arranged in several orders, and all those orders are really the same group.',
      check: 'Mention the same group being counted once per order.',
    },
    detail: {
      mechanics: 'To count ordered lists, multiply the shrinking number of choices: n, then n − 1, and so on. To count groups where order doesn\'t matter, divide by the number of ways each group can be shuffled. That\'s the formula below.',
      purpose: 'It counts arrangements and selections without listing them.',
      steps: ['Decide whether order matters.', 'For ordered lists, multiply n × (n − 1) × … for each pick.', 'For groups, divide that by the number of ways to order the picked items.'],
      choices: ['Rankings and playlists are ordered. Teams, hands of cards and lottery tickets are not.'],
      practice: ['In Python, `math.comb(n, k)` counts groups and `math.perm(n, k)` counts ordered lists.'],
    },
  },

  'birthday-problem': {
    hook: 'With 23 people, a shared birthday is more likely than not',
    oneLiner: 'Coincidences are far more common than they feel.',
    plain: [
      "Put 23 people in a room and there's a better than even chance that two of them share a birthday. That sounds wrong, because we instinctively think about someone matching our own birthday, which really is unlikely.",
      'But the question is about any two people at all. 23 people make 253 different pairs, and every pair is another chance of a match. With that many chances, a coincidence somewhere becomes likely.',
    ],
    useWhen: ['You want to judge whether a "surprising" match in a big dataset is really surprising.', 'You are estimating the risk of duplicate IDs.'],
    watchOut: ['**Look at enough things and something will look remarkable.** Scan 50 segments and one will probably show an odd result purely by chance.'],
    notWhen: ['You are asking about one specific match, such as someone sharing your birthday. That really is rare.'],
    inWork: 'The same idea is why you need to be careful when checking many metrics in one test.',
    tryIt: {
      setup: [{ label: 'DAYS', value: '365, all equally likely' }],
      worked: {
        title: 'Worked example',
        steps: ['Two people. The second person must avoid one day, so the chance of no match is 364/365 ≈ 0.997.', 'So the chance of a match is about 1 − 0.997 = 0.003.', 'Counting pairs: 4 people make 4 × 3 ÷ 2 = 6 pairs. Each person pairs with 3 others, and dividing by 2 stops each pair being counted twice.'],
        result: 'two people match with chance about 0.003, and 4 people make 6 pairs',
      },
      yourTurn: {
        prompt: 'Scale it up.',
        fields: [
          { label: 'Three people: P(no match) ≈', answer: 0.992, tolerance: 0.001 },
          { label: 'Number of pairs among 23 people =', answer: 253 },
        ],
        hints: ['The second person avoids 1 day and the third avoids 2 days: 364/365 × 363/365.', 'Each person pairs with 22 others: 23 × 22, then divide by 2.'],
        solution: 'No match among 3: 364/365 × 363/365 ≈ 0.992. Pairs among 23: 23 × 22 ÷ 2 = 253.',
        success: 'It\'s the number of pairs, not the number of people, that makes coincidences likely.',
      },
    },
    prove: [
      {
        heading: 'Work out "no match" first',
        body: [
          'The first person can have any birthday. The second must avoid that day, a chance of 364/365. The third must avoid two days, 363/365, and so on.',
          'Multiplying all of these for 23 people gives about 0.493. So the chance of at least one shared birthday is 1 − 0.493 ≈ 0.507, just over a half.',
        ],
      },
      {
        heading: 'Why so few people are needed',
        body: ['The number of pairs grows much faster than the number of people. Double the people from 23 to 46 and the pairs go from 253 to 1,035. Each pair has a 1 in 365 chance of matching, so 253 pairs is already enough to make a match more likely than not.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'You check 40 user segments and one shows a "significant" uplift. What does the birthday problem suggest?',
        options: ['Roll it out to that segment straight away', 'With so many chances, a fluke somewhere is likely, so confirm it with a fresh test', 'The uplift must be real, because it passed the test', 'Segments can\'t differ, so it must be a data error'],
        answer: 1,
        why: "Checking many segments is like having many pairs in the room. Some chance \"match\" becomes likely, so one striking result needs confirming before you act on it.",
      },
    ],
    explain: {
      prompt: 'In one sentence: why is a shared birthday likely with just 23 people?',
      model: 'There are 253 different pairs, and each pair is another chance for a match.',
      check: 'Mention pairs.',
    },
    detail: {
      mechanics: 'Work out the chance that nobody matches. Each new person must avoid every birthday already taken, so multiply 364/365, then 363/365, and so on. Take the result away from 1 to get the chance of at least one match.',
      purpose: 'It shows why coincidences and duplicates are far more common than intuition suggests.',
      steps: ['Multiply the chances that each new person avoids all the earlier birthdays.', 'Take the result away from 1.'],
      assumptions: ['It assumes every birthday is equally likely and people are unrelated, which is close enough in practice.'],
      practice: ['The same maths tells you how likely it is that two randomly generated IDs collide.'],
    },
  },

  'conditional-probability': {
    hook: 'Chance of carrying an umbrella, given that it\'s raining',
    oneLiner: 'The chance of something, once you know something else has happened.',
    plain: [
      'Out of 100 days, it rained on 30, and you carried an umbrella on 27 of those rainy days. So when it rains, you carry an umbrella 27 out of 30 times, which is 0.9. That is a conditional probability, written P(umbrella | rain). The bar means "given".',
      'To work one out, you shrink your world to just the cases where the condition happened, then see how often the other thing happens inside it. Every prediction a model makes is one of these: the chance of cancelling, given this customer\'s details.',
    ],
    useWhen: ['You are working out a rate within a group, such as conversion among mobile users.', 'You are reading model outputs, which are chances given the inputs.'],
    watchOut: [
      '**Flipping the condition changes the answer.** The chance of an umbrella given rain is not the chance of rain given an umbrella.',
      '**Small groups give jumpy rates.** A rate worked out from 12 people can swing a lot.',
    ],
    notWhen: ['The two things don\'t affect each other. Then knowing one changes nothing about the other.'],
    inWork: 'Funnel step rates, segment conversion rates and every predicted probability from a model.',
    formulaExplain: {
      b: 'Throw away every case where B didn\'t happen. The B cases become your whole world.',
      joint: 'The cases inside that world where A happens too.',
      div: 'Divide by the size of the B world, so the chances inside it add up to 1 again.',
      cond: 'The answer: how common A is among the cases where B happened.',
    },
    tryIt: {
      setup: [
        { label: '100 DAYS', value: '30 rainy, 70 dry' },
        { label: 'UMBRELLA', value: '27 rainy days, 7 dry days' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['Take a different table: 200 users, 50 on TV. 20 of the TV users finished a series, and 40 of the other users did.', 'P(finished | TV): shrink to the 50 TV users. 20 of them finished, so 20 ÷ 50 = 0.4.', 'P(finished) overall: (20 + 40) ÷ 200 = 0.3.', 'P(TV | finished): now shrink to the 60 who finished. 20 of them were on TV, so 20 ÷ 60 ≈ 0.33.'],
        result: 'P(finished | TV) = 0.4, but P(TV | finished) ≈ 0.33',
      },
      yourTurn: {
        prompt: 'Back to the umbrella table. Work out the overall umbrella rate, then flip the question.',
        fields: [
          { label: 'P(umbrella) =', answer: 0.34 },
          { label: 'P(rain | umbrella) ≈', answer: 0.794, tolerance: 0.002 },
        ],
        hints: ['Umbrella days: 27 rainy plus 7 dry, out of 100.', 'Shrink to the 34 umbrella days. How many were rainy? Divide 27 by 34.'],
        solution: 'P(umbrella) = 34 ÷ 100 = 0.34. P(rain | umbrella) = 27 ÷ 34 ≈ 0.794, which is not the same as 0.9.',
        success: 'Same table, two different answers depending on which way round you ask. Keeping that straight is half of Bayes\' theorem.',
      },
    },
    prove: [
      {
        heading: 'Where the formula comes from',
        body: [
          '1,000 users, 400 of them on mobile, and 40 of those mobile users converted. Among mobile users, the conversion rate is 40 ÷ 400 = 0.1.',
          'You get the same answer from chances instead of counts. 40 out of 1,000 is 0.04, and 400 out of 1,000 is 0.4. Then 0.04 ÷ 0.4 = 0.1.',
          '$ P(A | B) = P(A and B) ÷ P(B)',
        ],
      },
      {
        heading: 'Turning it around',
        body: [
          'Multiply both sides by P(B) and you get P(A and B) = P(A | B) × P(B). You can also write the same overlap the other way round, as P(B | A) × P(A).',
          'Setting those two equal is all that Bayes\' theorem is.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'READ IT',
        q: '"80% of people who cancelled had raised a support ticket." Does that mean 80% of people who raise a ticket cancel?',
        options: ['Yes, it is the same statement said differently', "No. It tells you P(ticket | cancelled), not P(cancelled | ticket)", 'Only if tickets are rare', 'No, it means 20% of ticket-raisers cancel'],
        answer: 1,
        why: 'Flipping the condition needs the base rates. If most customers raise tickets at some point, the chance that a ticket-raiser cancels could be quite small.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what does "given" do to a probability?',
      model: 'It narrows things down to only the cases where the condition happened, then asks how often the event occurs within them.',
      check: 'Mention shrinking down to a smaller group.',
    },
    detail: {
      mechanics: 'Knowing B happened shrinks your world to just the B cases. Take the cases where both A and B happen and divide by the size of that smaller world. That\'s the formula below.',
      purpose: 'It updates a chance once you know something else is true.',
      steps: ['Name the condition, the "given" part.', 'Count the cases where both things are true.', 'Divide by the number of cases where the condition is true.'],
      tradeoffs: ['The narrower the condition, the fewer cases are left, so the rate gets noisier. A rate among 30 people can easily swing by 10 points.'],
      practice: ["In pandas, filter to the condition, then take the average. For example, `df[df.clicked].converted.mean()` gives the conversion rate among people who clicked."],
    },
  },

  independence: {
    hook: 'Two coin flips that know nothing about each other',
    oneLiner: 'When knowing one thing tells you nothing about another.',
    plain: [
      "Flip a coin twice. Getting heads the first time doesn't change the chance of heads the second time. Events like this are called independent, and for them you can multiply chances: two heads is 0.5 × 0.5 = 0.25.",
      "Drawing cards without putting them back is different. Draw an ace, and there are fewer aces left, so a second ace is less likely. There's also a subtler version. Two symptoms can go together in general, but stop being linked once you know which illness someone has. That is called conditional independence.",
    ],
    useWhen: ['You want to simplify a model by treating features as unrelated.', 'You want to check whether a second signal adds new information.'],
    watchOut: [
      "**Repeated rows from the same person aren't independent.** Many statistical tests assume they are and become overconfident.",
      '**A feature that depends on the outcome is a warning sign.** It may be leaking the answer into the model.',
    ],
    notWhen: ['Your data comes in clumps, such as many sessions per user. Then use methods that account for the grouping.'],
    inWork: 'A/B tests assume users act independently. Counting sessions instead of users quietly breaks that.',
    tryIt: {
      setup: [{ label: 'DECK', value: '52 cards, 4 aces' }],
      worked: {
        title: 'Worked example',
        steps: ['Half the deck is red: 26 of 52 cards.', 'Two reds without putting the first back: 26/52 × 25/51 ≈ 0.245. The second draw has one fewer red card to find.', 'Two reds putting the first back: 26/52 × 26/52 = 0.25. Putting it back makes the draws independent.'],
        result: '0.245 without replacing, 0.25 with replacing',
      },
      yourTurn: {
        prompt: 'Now draw two cards and look for two aces.',
        fields: [
          { label: 'P(two aces) without replacing ≈', answer: 0.0045, tolerance: 0.0002 },
          { label: 'P(two aces) replacing the first ≈', answer: 0.0059, tolerance: 0.0002 },
        ],
        hints: ['First ace: 4/52. Then there are 3 aces left in 51 cards: 4/52 × 3/51.', 'Putting the card back keeps the chance at 4/52 both times: 4/52 × 4/52.'],
        solution: 'Without replacing: 4/52 × 3/51 ≈ 0.0045. With replacing: 4/52 × 4/52 ≈ 0.0059.',
        success: 'The dependence changed the answer by about 30%. Wrongly assuming independence is a common, silent mistake.',
      },
    },
    prove: [
      {
        heading: 'What independence means',
        body: [
          'Two events are independent when knowing that one happened leaves the chance of the other unchanged. When that is true, the chance of both is the two chances multiplied.',
          '$ P(A and B) = P(A) × P(B)',
        ],
      },
      {
        heading: 'Checking it in data',
        body: [
          'Say 30% of users watch on TV and 20% finish a whole season. If the two were unrelated, about 0.3 × 0.2 = 6% would do both.',
          'If you find 6% do both, that fits independence. If you find 12%, TV viewers finish twice as often as everyone else, so the two are linked.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'SPOT THE PROBLEM',
        q: 'An A/B test counts sessions, and a few heavy users contribute hundreds of sessions each. Which assumption is broken?',
        options: ['That the data follows a bell curve', "Independence, because sessions from one user are related", 'That the sample is big enough', 'That both groups are the same size'],
        answer: 1,
        why: "One person's sessions are similar to each other, so they aren't independent pieces of evidence. The test becomes overconfident. Analyse per user instead.",
      },
    ],
    explain: {
      prompt: 'In one sentence: what does independence let you do?',
      model: 'It lets you multiply chances together, because knowing one outcome doesn\'t change the other.',
      check: 'Mention multiplying.',
    },
    detail: {
      mechanics: "Two events are independent when knowing one happened doesn't change the chance of the other. Then the chance of both is the two chances multiplied together. Conditionally independent events are only unrelated once you know a third thing.",
      purpose: 'It tells you when you can multiply chances, and when one signal carries information about another.',
      steps: ['Work out the chance of A overall.', 'Work out the chance of A among the cases where B happened.', 'If they are about the same, treat A and B as independent.'],
      choices: ['For two category columns, a chi-squared test checks whether they look independent.'],
      tradeoffs: ['Assuming independence makes models simpler, but it can badly misjudge the chance of things happening together.'],
      practice: ['When the same user appears many times, analyse per user or use methods that group rows by user.'],
    },
  },

  'total-probability': {
    hook: 'An overall pass rate is a weighted mix of each school\'s rate',
    oneLiner: 'An overall rate is a weighted mix of the rates in each group.',
    plain: [
      '60% of pupils go to school A, where 90% pass. The other 40% go to school B, where 70% pass. The overall pass rate is 0.6 × 0.9 + 0.4 × 0.7 = 0.54 + 0.28 = 0.82, so 82%.',
      'Split everyone into groups that don\'t overlap, multiply each group\'s rate by its share, and add them up. This also means an overall rate can change for two reasons. Either a group\'s rate changed, or the mix of groups did.',
    ],
    useWhen: ['You want to combine group results into a total.', 'You want to explain why an overall number moved: did the rates change, or the mix?'],
    watchOut: [
      "**A shift in the mix moves the total even when no group changes.**",
      '**The groups must not overlap.** If someone sits in two groups, the formula double-counts them.',
    ],
    notWhen: ['Your groups overlap, such as users who are in two segments at once.'],
    inWork: 'Splitting a change in conversion into "rates changed" and "mix changed" uses this formula twice.',
    formulaExplain: {
      rate: 'How common A is inside each group.',
      weight: 'How big each group is, as a share of everyone.',
      sum: 'Multiply each rate by its share, then add them all up.',
      a: 'The overall chance of A.',
    },
    tryIt: {
      setup: [
        { label: 'SCHOOL A', value: '60% of pupils · 90% pass', role: 'gradient' },
        { label: 'SCHOOL B', value: '40% of pupils · 70% pass', role: 'gradient' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['School A contributes 0.6 × 0.9 = 0.54.', 'School B contributes 0.4 × 0.7 = 0.28.', 'Add them: 0.54 + 0.28 = 0.82.', 'If anything changes, either a share or a pass rate, put the new numbers in and add again.'],
        result: 'overall pass rate 82%',
      },
      yourTurn: {
        prompt: 'Change the mix, then change a rate.',
        fields: [
          { label: 'Mix 30% A / 70% B: overall =', answer: 0.76 },
          { label: 'Mix 60/40, B improves to 80%: overall =', answer: 0.86 },
        ],
        hints: ['0.3 × 0.9 + 0.7 × 0.7.', '0.6 × 0.9 + 0.4 × 0.8.'],
        solution: 'New mix: 0.27 + 0.49 = 0.76. Better school B: 0.54 + 0.32 = 0.86.',
        success: 'In the first case neither school changed, yet the total fell by 6 points. That is a pure shift in the mix.',
      },
    },
    prove: [
      {
        heading: 'Why it works',
        body: [
          'Every user watches on either TV or mobile, never both. So anyone who finished a series is either a TV finisher or a mobile finisher.',
          'If 40% watch on TV and 70% of them finish, TV finishers make up 0.4 × 0.7 = 28% of everyone. If 60% are on mobile and 30% of them finish, that is 0.6 × 0.3 = 18%. Together, 28% + 18% = 46% of all users finish.',
          '$ P(A) = Σ P(A | Bᵢ) × P(Bᵢ)',
          'Here the Bᵢ are the groups, P(A | Bᵢ) is the rate inside each group, and Σ means add them all up.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'DIAGNOSE',
        q: 'Overall conversion fell from 5% to 4.5%, but every channel\'s conversion rate stayed the same. Why?',
        options: ['The tracking must be broken', 'More of the traffic came from channels that convert less well', 'Conversion rates always drift', 'It must be seasonal'],
        answer: 1,
        why: 'If every group\'s rate held steady, the only way the total can fall is a change in the mix, here towards weaker channels.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what two things can move an overall rate?',
      model: 'The rates inside the groups can change, or the mix of how big each group is can change.',
      check: 'Name both the rates and the mix.',
    },
    detail: {
      mechanics: 'Split everyone into groups that don\'t overlap. Multiply each group\'s rate by that group\'s share of everyone, then add up the results to get the overall rate. That\'s the formula below.',
      purpose: 'It builds an overall rate from group rates, and explains why totals move when the mix changes.',
      steps: ['Split everyone into groups that cover each person exactly once.', 'Find each group\'s rate and its share.', 'Multiply each pair and add.'],
      choices: ['You can run it forwards, from groups to a total, or use it to explain a change, by swapping in the new rates and the new mix one at a time.'],
      practice: ['When an overall rate drops, check two things: did any group get worse, or did the mix shift towards weaker groups?'],
    },
  },

  'joint-marginal': {
    hook: 'A table of weather and traffic, with totals',
    oneLiner: 'One table gives three different kinds of probability.',
    plain: [
      'Picture a table of 1,000 users, with rows for mobile and desktop and columns for converted and didn\'t convert. Each cell gives the chance of a combination, such as "on mobile and converted". That is called the joint distribution.',
      'Add up a row or column and you get a marginal, the chance of one thing on its own, such as "on mobile", whatever happened next. Divide a cell by its row or column total and you get a conditional, such as "converted, given mobile". Most analysis is just moving between these three views of the same table.',
    ],
    useWhen: ['You are reasoning about two or more columns together.', 'You are reading a cross-tab or pivot table.'],
    watchOut: ['**Dividing by the wrong total answers a different question.** Dividing by the mobile row gives the conversion rate on mobile. Dividing by the converted column gives the share of converters who were on mobile.'],
    notWhen: ['Only one column matters to your question.'],
    inWork: 'A device-by-conversion table gives you joint, marginal and conditional rates at once.',
    formulaExplain: {
      j: 'One cell of the table: both things happening together.',
      m: 'A row or column total: B happening, whatever else happened.',
      div: 'Dividing by that total zooms in on just the B row or column.',
      c: 'The result: how common A is within B. Divide by a different total and you answer a different question.',
    },
    tryIt: {
      setup: [
        { label: 'TV & FINISHED', value: '30 of 100', role: 'hyper' },
        { label: 'TV', value: '50 of 100', role: 'gradient' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['100 users: 50 on TV, 50 on other devices. 30 TV users finished a series, and 20 other users did.', 'Conditional, P(finished | TV): divide by the TV row. 30 ÷ 50 = 0.6.', 'Marginal, P(finished): add up everyone who finished. (30 + 20) ÷ 100 = 0.5.', 'The other conditional, P(TV | finished): divide by the finished column. 30 ÷ 50 = 0.6.'],
        result: '0.6, 0.5 and 0.6',
      },
      yourTurn: {
        prompt: '1,000 users: 400 on mobile and 600 on desktop. 40 mobile users converted, and 90 desktop users converted.',
        fields: [
          { label: 'P(convert | mobile) =', answer: 0.1, role: 'param' },
          { label: 'P(convert) =', answer: 0.13, role: 'gradient' },
          { label: 'P(mobile | convert) =', answer: 0.308, tolerance: 0.01, role: 'param' },
        ],
        hints: ['Divide by the mobile row: 40 ÷ 400.', 'Everyone who converted, out of everyone: (40 + 90) ÷ 1,000.', 'Divide by the converted total: 40 ÷ 130.'],
        solution: 'P(convert | mobile) = 0.1. P(convert) = 0.13. P(mobile | convert) = 40 ÷ 130 ≈ 0.31.',
        success: 'Same table, three different questions. Always check which total you are dividing by.',
      },
    },
    prove: [
      {
        heading: 'Marginals come from adding',
        body: [
          'To get the chance of converting, whatever the device, add the converted cells across both devices.',
          'Using chances out of 1,000 users: 0.04 converted on mobile and 0.09 on desktop, so 0.04 + 0.09 = 0.13 converted overall.',
        ],
      },
      {
        heading: 'Conditionals come from dividing',
        body: [
          'To get the chance of converting given mobile, divide the mobile-and-converted cell by the mobile total: 0.04 ÷ 0.4 = 0.1.',
          'Adding to get marginals and dividing to get conditionals are the two moves almost everything else in probability is built from.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'In a table of device against conversion, how do you get P(converted | mobile)?',
        options: ['Mobile-and-converted divided by all users', 'Mobile-and-converted divided by all mobile users', 'Mobile-and-converted divided by all converted users', 'All converted users divided by all users'],
        answer: 1,
        why: 'Being given mobile means you only look at the mobile row, so you divide by the mobile total. Dividing by the converted total answers a different question.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what is a marginal probability?',
      model: 'It is the chance of one thing on its own, found by adding up a row or column of the table.',
      check: 'Mention a row or column total.',
    },
    detail: {
      mechanics: 'Each cell of a two-way table is a joint probability. Adding along a row or column gives a marginal, the chance of one thing on its own. Dividing a cell by its row or column total gives a conditional. That\'s the formula below.',
      purpose: 'It shows how three kinds of probability come from one table.',
      steps: ['Build a table of counts.', 'Divide each cell by the grand total to get joint chances.', 'Add up rows and columns to get marginals.', 'Divide a cell by its row or column total to get a conditional.'],
      tradeoffs: ['When many cells hold only a handful of people, the conditionals become unreliable.'],
      practice: ["In pandas, `pd.crosstab(df.a, df.b, normalize='index')` divides each row by its total for you."],
    },
  },
};
