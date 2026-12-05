import type { Rewrite } from './types.ts';

/** Layer 7, part 1: evaluating models, rewritten in the app's voice (docs/voice.md). */
export const r7a: Record<string, Rewrite> = {
  baselines: {
    hook: "Always predicting yesterday's number",
    oneLiner: 'If your model can\'t beat "same as last week", it isn\'t helping.',
    plain: [
      "A baseline is the simplest sensible prediction: the average, the most common answer, or last week's number. Before getting excited about a model, compare it with one. A churn model that is \"96% accurate\" sounds great, until you notice that predicting \"nobody cancels\" is 95% accurate.",
      "Baselines catch broken pipelines and over-engineering. Sometimes the baseline wins outright, and that is worth knowing before you build anything more complicated.",
    ],
    useWhen: ['Always, before and after building any model.'],
    watchOut: ['**A weak baseline flatters your model.** For data with a weekly pattern, "same day last week" is a fairer test than "yesterday".'],
    notWhen: [],
    inWork: 'Every forecasting review should show the model\'s error next to the error of "same as last week".',
    formulaExplain: {
      m: "Your model's error, measured however you like: average miss, squared miss, or error rate.",
      b: "The baseline's error, measured the same way. The baseline is a simple rule, such as predicting the average or last week's value.",
      div: 'Dividing compares the two.',
      s: 'The skill score. 0 means no better than the baseline, 1 is perfect, and below 0 is worse than the baseline.',
    },
    tryIt: {
      setup: [
        { label: 'MODEL MAE', value: '8', role: 'hyper' },
        { label: 'BASELINE MAE', value: '10', role: 'gradient' },
      ],
      worked: {
        title: 'Worked example',
        steps: ["A forecast misses by 8 on average, and \"same as last week\" misses by 10.", 'Skill = 1 − 8 ÷ 10 = 0.2. The model removes 20% of the baseline\'s error.', 'For yes/no predictions, compare error rates. If 10% of users cancel, "nobody cancels" is wrong 10% of the time.', 'A model wrong 7% of the time has skill 1 − 7 ÷ 10 = 0.3.'],
        result: 'skill 0.2 for the forecast, and 0.3 for the cancellation model',
      },
      yourTurn: {
        prompt: 'A cancellation model has a 4% error rate, and 5% of users cancel. Separately, a forecast has an error of 45 against a baseline\'s 50.',
        fields: [
          { label: 'churn model skill =', answer: 0.2, role: 'param' },
          { label: 'forecast skill =', answer: 0.1, role: 'param' },
        ],
        hints: ['"Nobody cancels" is wrong 5% of the time. Work out 1 − 4 ÷ 5.', '1 − 45 ÷ 50.'],
        solution: 'Cancellation model: 1 − 0.8 = 0.2. Forecast: 1 − 0.9 = 0.1.',
        success: '96% accuracy sounded great. The baseline shows it is only a modest improvement.',
      },
    },
    prove: [
      {
        heading: 'Why accuracy alone misleads',
        body: [
          'If 95% of users stay, "everyone stays" is right 95% of the time without any model at all.',
          'A model that is 96% accurate has cut the error from 5% to 4%. That removes 20% of the baseline\'s mistakes, which is a fair summary. "96%" on its own hides how little it added.',
        ],
      },
      {
        heading: 'Matching the baseline to the measure',
        body: ['Use the toughest simple rule for the measure you report. For average absolute miss, predict the median. For squared miss, predict the mean. For forecasts, use the last period or the same period last season.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'CHOOSE',
        q: 'Daily viewing has a strong weekly pattern. Which baseline is fairest?',
        options: ['The overall average', "Yesterday's value", 'The same day last week', 'Zero'],
        answer: 2,
        why: '"Same day last week" already captures the weekly pattern, so beating it means the model adds something real.',
      },
    ],
    explain: {
      prompt: 'In one sentence: why compare a model against a baseline?',
      model: 'It shows whether the model adds anything beyond the simplest sensible guess, and catches problems early.',
      check: 'Value beyond a simple guess.',
    },
    detail: {
      mechanics: "A baseline is the simplest sensible prediction, such as the average or \"same as last week\". Compare your model's error with the baseline's to get a skill score. That\'s the formula below.",
      purpose: 'It shows whether a model adds anything over doing something simple.',
      steps: ['Pick one or two simple baselines.', 'Score them on exactly the same test data as your model.', "Report your model's improvement over them."],
      choices: ['Common baselines are the average, the most common answer, last week\'s value, or a business rule already in use.'],
      tradeoffs: ['Beating a weak baseline proves little, so pick the toughest simple one.'],
      practice: ["If a model can't beat \"same as last week\", don't ship it. scikit-learn's `DummyClassifier` gives quick baselines."],
    },
  },

  'regression-metrics': {
    hook: 'Usually £10 off, or occasionally £1,000 off',
    oneLiner: 'What makes a forecast "good" depends on which mistakes hurt.',
    plain: [
      "Two forecasts can be wrong in very different ways. One is always about £10 off. The other is usually spot on but occasionally £1,000 off. Which is better depends on what the mistakes cost, and different scores capture different answers.",
      "MAE is the average size of the misses. RMSE squares the misses first, so a few big ones dominate. MAPE averages the misses as percentages, which breaks down near zero. R² says how much better the model is than just predicting the average every time.",
    ],
    useWhen: ['You are judging any prediction of a number, such as demand, revenue or watch time.'],
    watchOut: [
      "**MAPE blows up when actual values are near zero,** and it quietly rewards forecasting too low.",
      '**R² can look high on data with a trend,** even for a model that adds nothing useful.',
    ],
    notWhen: ['Over- and under-forecasting cost different amounts. Use a lopsided score instead.'],
    inWork: 'Forecast reviews usually compare MAE or RMSE with a simple baseline.',
    tryIt: {
      setup: [{ label: 'ERRORS (£)', value: '10, 10, 10, 1,000', role: 'gradient' }],
      worked: {
        title: 'Worked example',
        steps: ['Four misses of 1, 1, 1 and 9.', 'MAE: average their sizes. (1 + 1 + 1 + 9) ÷ 4 = 3.', 'RMSE: square them to get 1, 1, 1 and 81. Average: 84 ÷ 4 = 21. Square root: √21 ≈ 4.58.', 'RMSE is bigger, because the one large miss counts much more once squared.'],
        result: 'MAE 3, RMSE about 4.58',
      },
      yourTurn: {
        prompt: 'Now three misses of £10 and one of £1,000. Score them both ways.',
        fields: [
          { label: 'MAE (£) =', answer: 257.5, tolerance: 0.1 },
          { label: 'RMSE (£) ≈', answer: 500.07, tolerance: 0.1 },
        ],
        hints: ['(10 + 10 + 10 + 1,000) ÷ 4.', 'Squares: 100, 100, 100 and 1,000,000. Average them, then take the square root.'],
        solution: 'MAE: 1,030 ÷ 4 = £257.50. RMSE: √(1,000,300 ÷ 4) ≈ £500.07, almost double, driven by the one big miss.',
        success: 'If one big miss is a disaster, RMSE reflects that. If not, MAE is fairer.',
      },
    },
    prove: [
      {
        heading: 'RMSE is never smaller than MAE',
        body: [
          'When every miss is the same size, MAE and RMSE are equal. As soon as some misses are bigger than others, squaring makes the big ones count extra, so RMSE comes out higher.',
          'So a big gap between the two is a quick sign that a few large misses are hiding among small ones.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'CHOOSE',
        q: 'Some weeks have almost zero sales. Which score should you avoid?',
        options: ['MAE', 'RMSE', 'MAPE', 'The average miss, with its sign'],
        answer: 2,
        why: 'MAPE divides by the actual value, so a week with sales of 1 turns a small miss into a huge percentage.',
      },
    ],
    explain: {
      prompt: 'In one sentence: when would you prefer RMSE to MAE?',
      model: 'When big misses are disproportionately costly, because RMSE squares them and so punishes them more.',
      check: 'Big misses cost more.',
    },
    detail: {
      mechanics: 'MAE averages the sizes of the misses. RMSE squares the misses first, so big ones count more. R² is the share of the variation explained, compared with predicting the average. MAPE averages the misses as percentages.',
      purpose: 'It measures how good a forecast is in a way that matches which mistakes hurt.',
      steps: ['Decide which mistakes are costly: big misses, all misses equally, or misses relative to size.', 'Pick the score that matches.', 'Compare against a baseline on held-out data.'],
      choices: ['MAE is in real units and not swayed by outliers. RMSE punishes big misses. MAPE is in percent but fails near zero. MASE compares with a simple baseline, so it works across series of different sizes.'],
      practice: ['Report MAE in business units, such as "off by 1,200 streams on average". People understand that instantly.'],
    },
  },

  'confusion-matrix': {
    hook: 'The four possible outcomes of a medical test',
    oneLiner: 'The four outcomes of every yes/no prediction.',
    plain: [
      "Every yes/no prediction lands in one of four boxes. A true positive is a real case caught. A false positive is a false alarm. A false negative is a real case missed. And a true negative is a non-case correctly left alone. Laid out in a 2 × 2 grid, that is the confusion matrix.",
      "Every classification score is built from these four counts. Looking at the counts directly often tells you more than any single number.",
    ],
    useWhen: ['You are judging any classifier.', 'You want to explain a model\'s mistakes to stakeholders in counts, not percentages.'],
    watchOut: [
      '**Accuracy hides rare outcomes.** With 1% positives, always predicting "no" scores 99%.',
      '**The counts depend on the threshold.** Change the cut-off and every box changes.',
    ],
    notWhen: ['You only care about how well the model ranks cases. AUC measures that.'],
    inWork: 'The four numbers behind precision, recall and every other classification score.',
    tryIt: {
      setup: [
        { label: 'TP', value: '40' },
        { label: 'FP', value: '10' },
        { label: 'FN', value: '20' },
        { label: 'TN', value: '930' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['A different model: 30 caught, 20 false alarms, 10 missed and 940 correctly ignored.', 'Precision, the share of alerts that were real: 30 ÷ (30 + 20) = 0.6.', 'Recall, the share of real cases caught: 30 ÷ (30 + 10) = 0.75.', 'Accuracy is (30 + 940) ÷ 1,000 = 97%, which hides both of these.'],
        result: 'precision 0.6, recall 0.75, accuracy 97%',
      },
      yourTurn: {
        prompt: 'Now the counts above: 40 caught, 10 false alarms, 20 missed and 930 correctly ignored.',
        fields: [
          { label: 'precision = TP ÷ (TP + FP) =', answer: 0.8 },
          { label: 'recall = TP ÷ (TP + FN) ≈', answer: 0.667, tolerance: 0.002 },
        ],
        hints: ['40 ÷ (40 + 10).', '40 ÷ (40 + 20).'],
        solution: 'Precision: 40 ÷ 50 = 0.8. Recall: 40 ÷ 60 ≈ 0.67.',
        success: 'Accuracy is 97%, but recall shows the model misses a third of the cases you care about.',
      },
    },
    prove: [
      {
        heading: 'Why precision depends on how rare the outcome is',
        body: [
          'Take a model that catches 80% of real cases and wrongly flags 2% of non-cases. Use it on 1,000 people where 100 are real cases: it catches 80 and gives 18 false alarms. Precision is 80 ÷ 98 ≈ 82%.',
          'Use exactly the same model where only 10 in 1,000 are real cases: it catches 8 and gives about 20 false alarms. Precision drops to 8 ÷ 28 ≈ 29%. The model didn\'t change, the base rate did.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'NAME IT',
        q: 'A churn model flags a customer as about to cancel, and then they stay. Which box is that?',
        options: ['True positive', 'False positive', 'False negative', 'True negative'],
        answer: 1,
        why: 'The model said "yes, cancelling", but the real answer was "no". A wrong "yes" is a false positive.',
      },
    ],
    explain: {
      prompt: 'In one sentence: why can 99% accuracy be useless?',
      model: 'If only 1% of cases are positive, a model that always says "no" is 99% accurate while catching none of them.',
      check: 'Rare outcomes.',
    },
    detail: {
      mechanics: 'Every yes/no prediction lands in one of four boxes: a real case caught, a false alarm, a real case missed, or a non-case correctly ignored. Every classification score is built from these four counts.',
      purpose: 'It shows exactly how a classifier is right and wrong.',
      steps: ['Pick a threshold.', 'Count the predictions in each of the four boxes.', 'Work out the scores you care about from those counts.'],
      choices: ['Dividing each row by its total shows recall for each class. Dividing each column shows precision.'],
      tradeoffs: ['One grid reflects one threshold. Move the threshold and the counts move.'],
      practice: ['Put a cost on each box, such as £5 per false alarm and £40 per miss, to compare thresholds in money.'],
    },
  },

  'precision-recall': {
    hook: 'A fishing net: catch every fish, or catch only fish?',
    oneLiner: 'Catch every fish, or catch only fish?',
    plain: [
      "Precision asks: of everything I flagged, how much was real? Recall asks: of everything real, how much did I flag? A huge fishing net catches every fish, which is high recall, but plenty of old boots too, which is low precision.",
      "You can usually trade one for the other by moving the threshold. A score called F1 combines them into one number, but the right balance depends on what each kind of mistake costs.",
    ],
    useWhen: ['The thing you are looking for is rare, such as fraud, cancellations or defects.', 'False alarms and misses cost different amounts.'],
    watchOut: [
      '**Precision drops when real cases get rarer,** even if the model is unchanged.',
      '**F1 treats precision and recall as equally important.** Often they aren\'t.',
    ],
    notWhen: ['The two outcomes are equally common and both mistakes cost the same. Plain accuracy is fine then.'],
    inWork: 'Fraud teams set thresholds by how many alerts they can staff. Marketing teams set them by how many people they need to reach.',
    formulaExplain: {
      tp: 'The real cases you caught: flagged, and genuinely positive.',
      fp: 'Everything you flagged, real and false alarms together.',
      div: 'Dividing gives the share of flags that were real. Recall uses the same top line, but divides by every real case instead.',
      p: 'Precision: how often you can trust an alert.',
    },
    prove: [
      {
        heading: 'Why F1 punishes a weak side',
        body: [
          'F1 is 2 × precision × recall ÷ (precision + recall). This kind of average gets pulled towards the smaller number.',
          'With precision 0.9 and recall 0.1, the ordinary average would be 0.5, but F1 is 0.18. You can\'t hide a terrible recall behind a great precision.',
        ],
      },
      {
        heading: 'Choosing the balance with costs',
        body: ['If a missed case costs £40 and a false alarm costs £5, the total cost at any threshold is £40 × misses + £5 × false alarms. Choose the threshold that makes that total smallest, rather than defaulting to F1.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'CHOOSE',
        q: 'You are screening for a serious disease, and follow-up tests are cheap. What should you prioritise?',
        options: ['Precision', 'Recall', 'Accuracy', 'F1 score'],
        answer: 1,
        why: 'Missing a real case is very costly, and false alarms are cheap to check, so catch as many real cases as possible.',
      },
      {
        kind: 'mcq',
        label: 'CHOOSE',
        q: 'An alert wakes an engineer at 3am. What should you prioritise?',
        options: ['Recall', 'Precision', 'Accuracy', 'Speed'],
        answer: 1,
        why: 'Every false alarm has a real human cost, so the alerts need to be trustworthy.',
      },
    ],
    explain: {
      prompt: 'In one sentence each: what do precision and recall measure?',
      model: 'Precision is the share of flagged cases that are real. Recall is the share of real cases that get flagged.',
      check: 'Flagged that are real, and real that are flagged.',
    },
    detail: {
      mechanics: 'Precision divides the real cases you caught by everything you flagged, so it measures how far you can trust an alert. That\'s the formula below. Recall divides the real cases you caught by every real case. F1 combines the two.',
      purpose: 'It measures a classifier when false alarms and misses cost different amounts.',
      steps: ['At a chosen threshold, count the catches, false alarms and misses.', 'Precision = catches ÷ (catches + false alarms).', 'Recall = catches ÷ (catches + misses).', 'Move the threshold to trade one for the other.'],
      choices: ['Prioritise precision when alerts are expensive, and recall when misses are dangerous. A version of F1 called Fβ lets you weight one more than the other.'],
      tradeoffs: ['Raising one usually lowers the other.'],
      practice: ['Report results in operational terms, such as "precision when we catch 80% of cases" or "how many real cases are in the top 1,000 alerts".'],
    },
  },

  thresholds: {
    hook: 'Setting how sensitive a smoke alarm is',
    oneLiner: 'Turning a score into a decision, based on what mistakes cost.',
    plain: [
      "Most classifiers give a probability, and you decide the cut-off for acting on it. 0.5 is a default, not a rule. The right cut-off depends on what each kind of mistake costs.",
      "Say a retention offer costs £2 if it goes to someone who would have stayed anyway, and losing a customer costs £20. Then it's worth acting whenever the chance of cancelling is above 2 ÷ (2 + 20), which is about 0.09. Set the threshold from the costs, not from habit.",
    ],
    useWhen: ["Any time a model's score drives an action."],
    watchOut: [
      "**This only works if the probabilities are honest.** Check the model is calibrated first.",
      '**Sometimes capacity sets the threshold.** If a team can only review 200 cases a day, the cut-off is whatever gives 200.',
    ],
    notWhen: ['You only need a ranking, such as the top 100 users, rather than a yes/no decision.'],
    inWork: 'Retention offers, fraud reviews and content moderation queues all hinge on this cut-off.',
    formulaExplain: {
      cfp: 'C_FP, the cost of a false alarm: acting on someone who didn\'t need it, such as a wasted offer.',
      sum: 'C_FP + C_FN, the total stakes: both kinds of mistake added together.',
      div: 'Dividing gives the break-even probability, where acting and not acting cost the same on average.',
      act: 'Act if the probability is above this. It only works if the probabilities are honest.',
    },
    tryIt: {
      setup: [
        { label: 'FALSE ALARM', value: '£2 (wasted offer)', role: 'hyper' },
        { label: 'MISS', value: '£20 (lost customer)', role: 'gradient' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['If both mistakes cost the same, the threshold is 1 ÷ 2 = 0.5.', 'If a false alarm costs £5 and a miss costs £45, the threshold is 5 ÷ (5 + 45) = 0.1.', 'Swap them, so a false alarm costs £45 and a miss £5: 45 ÷ 50 = 0.9.', 'Cheap false alarms mean you act early. Expensive ones mean you act only when sure.'],
        result: '0.5, 0.1 and 0.9',
      },
      yourTurn: {
        prompt: 'Now use the costs above: a false alarm costs £2 and a miss costs £20.',
        fields: [
          { label: 'threshold ≈', answer: 0.091, tolerance: 0.002, role: 'param' },
          { label: 'if a miss cost £2 and a false alarm £20 ≈', answer: 0.909, tolerance: 0.002, role: 'param' },
        ],
        hints: ['2 ÷ (2 + 20).', '20 ÷ (20 + 2).'],
        solution: 'About 0.09, and about 0.91 when the costs are swapped.',
        success: 'Cheap false alarms mean act early. Expensive ones mean act only when sure.',
      },
    },
    prove: [
      {
        heading: 'Where the break-even point comes from',
        body: [
          'Say the chance someone cancels is p. If you send an offer, you waste £2 whenever they would have stayed, which happens with chance 1 − p. If you don\'t, you lose £20 whenever they cancel, with chance p.',
          'Acting is worth it when the expected cost of not acting is bigger: p × 20 > (1 − p) × 2. Rearranging gives p > 2 ÷ 22 ≈ 0.09.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'Raising the threshold from 0.5 to 0.8 usually…',
        options: ['Catches more real cases', 'Makes alerts more trustworthy but misses more real cases', 'Changes nothing', 'Improves both precision and recall'],
        answer: 1,
        why: 'You flag fewer cases, and only the confident ones. More of your flags are right, but more real cases slip through.',
      },
    ],
    explain: {
      prompt: "In one sentence: why isn't 0.5 always the right threshold?",
      model: 'False alarms and misses usually cost different amounts, so the break-even probability moves away from 0.5.',
      check: 'Different costs.',
    },
    detail: {
      mechanics: 'Act only when the expected cost of acting is lower than the expected cost of doing nothing. That means acting when the probability is above the cost of a false alarm divided by the total cost of both mistakes. That\'s the formula below.',
      purpose: 'It turns model scores into decisions that cost the least.',
      steps: ['Estimate what a false alarm costs and what a miss costs.', 'Work out the break-even threshold.', 'Check the model\'s probabilities are honest.', 'Check the chosen threshold on held-out data.'],
      choices: ['You can set the threshold from costs, from capacity (the top N cases), or from a target precision or recall.'],
      tradeoffs: ['0.5 is almost never the right threshold for a business decision.'],
      practice: ['Revisit the threshold whenever the costs change, such as when the price of an offer changes.'],
    },
  },

  'roc-auc': {
    hook: "Sliding an alarm's sensitivity dial from 0 to 100",
    oneLiner: 'How well a model ranks real cases above non-cases, at every threshold.',
    plain: [
      "Imagine sliding a model's threshold from very strict to very relaxed. At each setting, plot the share of real cases it catches against the share of non-cases it wrongly flags. That curve is the ROC curve, and the area under it is called AUC.",
      "AUC has a simple meaning. It is the chance that a randomly chosen real case gets a higher score than a randomly chosen non-case. 0.5 is no better than a coin flip, and 1.0 is perfect ranking. It ignores thresholds and how rare the cases are, which is both its strength and its weakness.",
    ],
    useWhen: ['You want to compare how well models rank cases, without picking a threshold first.'],
    watchOut: [
      '**When real cases are rare, a high AUC can still come with poor precision.** Look at the precision–recall curve too.',
      "**AUC says nothing about whether the probabilities are honest.**",
    ],
    notWhen: ['You care about performance at one particular threshold. Measure precision and recall there.'],
    inWork: 'The default score in many classification reviews.',
    formulaExplain: {
      pos: 'The score of a randomly picked real case.',
      neg: 'The score of a randomly picked non-case.',
      gt: 'Did the model rank the real case higher?',
      a: 'AUC: the share of real-case and non-case pairs ranked the right way round. 0.5 is random and 1 is perfect.',
    },
    tryIt: {
      setup: [
        { label: 'POSITIVES', value: '0.9, 0.6', role: 'hyper' },
        { label: 'NEGATIVES', value: '0.7, 0.2', role: 'gradient' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['Pair every real case with every non-case. Two of each makes 4 pairs.', '0.9 beats 0.7 and 0.2. That is 2 correct.', '0.6 beats 0.2 but not 0.7. That is 1 correct and 1 wrong.', 'So 3 of the 4 pairs are ranked correctly: AUC = 3 ÷ 4 = 0.75.'],
        result: 'AUC = 0.75',
      },
      yourTurn: {
        prompt: 'Real cases scored 0.8, 0.4 and 0.3. Non-cases scored 0.5 and 0.1.',
        fields: [
          { label: 'pairs ranked correctly =', answer: 4 },
          { label: 'AUC =', answer: 0.667, tolerance: 0.01, role: 'param' },
        ],
        hints: ['There are 3 × 2 = 6 pairs. Check each one.', 'Divide the correct pairs by 6.'],
        solution: '0.8 beats both non-cases, while 0.4 and 0.3 only beat 0.1. That is 4 of 6, so AUC ≈ 0.67.',
        success: 'AUC only cares about the order of the scores, not whether the probabilities themselves are right.',
      },
    },
    prove: [
      {
        heading: 'Reading the curve',
        body: [
          "At a very strict threshold, the model flags almost nothing, so the curve starts at the bottom left. As the threshold relaxes, it catches more real cases and more false alarms, moving up and to the right.",
          'A model that guesses at random moves along the diagonal. A good model shoots up quickly, catching real cases before it starts raising false alarms.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'READ IT',
        q: 'What does AUC = 0.8 mean?',
        options: ['The model is 80% accurate', 'A random real case outranks a random non-case 80% of the time', '80% of alerts are real', 'The model catches 80% of real cases'],
        answer: 1,
        why: 'AUC is about ranking pairs, not accuracy or precision at any particular threshold.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what does AUC measure?',
      model: 'It measures how often the model scores a random real case above a random non-case, across all thresholds.',
      check: 'Ranking real cases above non-cases.',
    },
    detail: {
      mechanics: 'AUC is the chance that a random real case gets a higher score than a random non-case. That\'s the formula below. The ROC curve plots the share of real cases caught against the share of false alarms, at every threshold.',
      purpose: 'It measures how well a model ranks real cases above non-cases, without choosing a threshold.',
      steps: ['Score every example.', 'Slide the threshold from strict to relaxed.', 'Plot the share of real cases caught against the share of false alarms.', 'Measure the area under the curve.'],
      choices: ['ROC AUC suits outcomes that are not too rare. When real cases are rare, the area under the precision–recall curve is more informative.'],
      tradeoffs: ['It can look great while precision is poor on rare outcomes, and it ignores whether probabilities are honest.'],
      evaluate: ['0.5 is random, and 0.7 to 0.8 is usually useful. Above about 0.95 on a hard problem, check for leakage.'],
      practice: ['In scikit-learn, `roc_auc_score` works it out.'],
    },
  },
};
