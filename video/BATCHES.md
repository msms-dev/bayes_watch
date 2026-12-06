# Overnight video batches

Twenty more concept videos in the Pastel Lab style, made in four batches of five. Each batch follows
the `bayes-watch-video` skill and `docs/video-style.md`. `video/scenes/decision-trees.js`,
`gradient-descent.js` and `base-rate-fallacy.js` are the reference scenes.

**Monty is the only named character.** He's the app's guide, so in every video he's the one helping a
different everyday business with its data: "Monty's helping a bakery predict…". Businesses stay
unnamed ("the bakery", "the owner"). Only add other people when the story truly needs two or more
(then use roles: "one groomer", "the other groomer"), never extra first names.
Draw Monty on screen with `E.monty(ctx, x, y, size, angle)`: beside the business card in the hook,
and reacting at the payoff (a quick hop or a faster orbit). Keep him small (90–140 px) and out of the
caption band. Already used businesses: ice cream van, plant shop, coffee subscription.

## Plan

| # | Batch | Concept id | Business Monty helps | Story seed | Status |
|---|---|---|---|---|---|
| 1 | 1 | overfitting | a bakery | Predicting daily croissant demand: a wiggly model memorises last month and flops next week | done |
| 2 | 1 | correlation | a bike-rental shop | Sunglasses sales and rentals rise together; sunshine drives both | done |
| 3 | 1 | simpsons-paradox | a dog-grooming salon | One groomer wins on small dogs and on big dogs, yet loses overall | done |
| 4 | 1 | regression-to-mean | a pizza delivery shop | The worst-rated drivers "improve" after a pep talk, but they would have anyway | done |
| 5 | 1 | clt | a doughnut shop | Single orders are lopsided; averages of 30 orders form a bell | done |
| 6 | 2 | linear-regression | a window-cleaning firm | Price a job from the number of windows: the best straight line | done |
| 7 | 2 | logistic-regression | a yoga studio | Will a trial member sign up? An S-curve of chance by classes attended | done |
| 8 | 2 | knn | a wine subscription | Recommend a wine from the 5 most similar customers | done |
| 9 | 2 | k-means | a florist | Group customers into 3 types by spend and visits | done |
| 10 | 2 | gradient-boosting | a house-cleaning service | Predict job length; each small tree fixes the last one's mistakes | done |
| 11 | 3 | precision-recall | a farm shop | A camera flags bruised apples on the conveyor: how many flags are right, how many bruises caught | done |
| 12 | 3 | roc-auc | a gym | Predicting cancellations; sliding the threshold traces a curve | done |
| 13 | 3 | hypothesis-tests | a candle shop | Does the new scent really sell more, or was it luck? Shuffle the labels | done |
| 14 | 3 | ab-testing | a sock subscription site | Two checkout buttons, a fair split, and when to stop | done |
| 15 | 3 | data-leakage | a car-repair garage | A no-show model that secretly used "cancellation fee charged" | done |
| 16 | 4 | mlp | a craft brewery | Layers of simple neurons judge a batch from sensor readings | todo |
| 17 | 4 | embeddings | a meal-kit company | Dishes placed on a flavour map; nearby means similar | todo |
| 18 | 4 | transformers | a furniture shop's support desk | Attention works out that "it" means the sofa | todo |
| 19 | 4 | llms | a travel agency | Drafting replies by predicting the next word, again and again | todo |
| 20 | 4 | rag | a hardware store | A chatbot that looks up the store's own manuals before answering | todo |

## After batch 4: bring the first three in line

So all 23 match, re-record and re-render the first three with Monty as the helper. Only the wording
and the names on screen change, not the animation.
- decision-trees: "Monty runs a coffee subscription" → "Monty's helping a coffee subscription"; the card title "Monty's coffee club" → "The coffee club".
- gradient-descent: Leo → Monty, helping an ice cream van ("Leo's ice cream van" card → "The ice cream van"); draw Monty in the hook.
- base-rate-fallacy: Nadia → Monty, helping an online plant shop ("Nadia's plant shop" → "The plant shop"); draw Monty in the hook.
Status: todo

## Each video

1. Read the concept in `src/content` (and its rewrite) so the video matches the app.
2. Write `video/scripts/<id>.md`: 230–260 words, hook question first, story-led, light on maths.
3. Voice: `ELEVENLABS_API_KEY=$(cat ~/.secrets/elevenlabs_key) node scripts/make-voice.mjs <id>`. Never commit the key.
4. Scene: `video/scenes/<id>.js`. When timing with `at(word, after)`, always pass `after` for common
   words: `at('learning')` once matched "machine learning" in the first line.
5. Check about 15 stills with `python3 video/engine/render.py <id> stills …`, look at them and fix
   overlaps, empty stretches and anything off-centre. Then render: `… <id> video` (run in the foreground).
6. Mark the row done, commit scripts, scenes and audio (not the mp4s), push, and send the batch's mp4s
   to the user.
