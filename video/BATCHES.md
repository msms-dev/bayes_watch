# Overnight video batches

Twenty more concept videos in the Pastel Lab style, made in four batches of five. Each batch follows
the `bayes-watch-video` skill and `docs/video-style.md`. `video/scenes/decision-trees.js`,
`gradient-descent.js` and `base-rate-fallacy.js` are the reference scenes.

Every video has its own person and everyday business (already used: Monty's coffee club, Leo's ice
cream van, Nadia's plant shop). Don't use "Monty" as a character: it's the app's name now.

## Plan

| # | Batch | Concept id | Person and business | Story seed | Status |
|---|---|---|---|---|---|
| 1 | 1 | overfitting | Priya, a bakery | Predicting daily croissant demand: a wiggly model memorises last month and flops next week | todo |
| 2 | 1 | correlation | Tom, a bike-rental shop | Sunglasses sales and rentals rise together; sunshine drives both | todo |
| 3 | 1 | simpsons-paradox | Grace, a dog-grooming salon | One groomer wins on small dogs and on big dogs, yet loses overall | todo |
| 4 | 1 | regression-to-mean | Sam, a pizza delivery shop | The worst-rated drivers "improve" after a pep talk, but they would have anyway | todo |
| 5 | 1 | clt | Aisha, a doughnut shop | Single orders are lopsided; averages of 30 orders form a bell | todo |
| 6 | 2 | linear-regression | Jake, a window-cleaning firm | Price a job from the number of windows: the best straight line | todo |
| 7 | 2 | logistic-regression | Mia, a yoga studio | Will a trial member sign up? An S-curve of chance by classes attended | todo |
| 8 | 2 | knn | Omar, a wine subscription | Recommend a wine from the 5 most similar customers | todo |
| 9 | 2 | k-means | Chloe, a florist | Group customers into 3 types by spend and visits | todo |
| 10 | 2 | gradient-boosting | Ben, a house-cleaning service | Predict job length; each small tree fixes the last one's mistakes | todo |
| 11 | 3 | precision-recall | Ella, a farm shop | A camera flags bruised apples on the conveyor: how many flags are right, how many bruises caught | todo |
| 12 | 3 | roc-auc | Raj, a gym | Predicting cancellations; sliding the threshold traces a curve | todo |
| 13 | 3 | hypothesis-tests | Lucy, a candle shop | Does the new scent really sell more, or was it luck? Shuffle the labels | todo |
| 14 | 3 | ab-testing | Dan, a sock subscription site | Two checkout buttons, a fair split, and when to stop | todo |
| 15 | 3 | data-leakage | Zara, a car-repair garage | A no-show model that secretly used "cancellation fee charged" | todo |
| 16 | 4 | mlp | Ollie, a craft brewery | Layers of simple neurons judge a batch from sensor readings | todo |
| 17 | 4 | embeddings | Hannah, a meal-kit company | Dishes placed on a flavour map; nearby means similar | todo |
| 18 | 4 | transformers | Kofi, a furniture shop's support desk | Attention works out that "it" means the sofa | todo |
| 19 | 4 | llms | Sophie, a travel agency | Drafting replies by predicting the next word, again and again | todo |
| 20 | 4 | rag | Ahmed, a hardware store | A chatbot that looks up the store's own manuals before answering | todo |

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
