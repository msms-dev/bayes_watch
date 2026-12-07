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
| 16 | 4 | mlp | a craft brewery | Layers of simple neurons judge a batch from sensor readings | done |
| 17 | 4 | embeddings | a meal-kit company | Dishes placed on a flavour map; nearby means similar | done |
| 18 | 4 | transformers | a furniture shop's support desk | Attention works out that "it" means the sofa | done |
| 19 | 4 | llms | a travel agency | Drafting replies by predicting the next word, again and again | done |
| 20 | 4 | rag | a hardware store | A chatbot that looks up the store's own manuals before answering | done |

## Round 2: filling layers from the foundations

Batches 5–8 cover layer 0 (maths foundations), layer 1 (describing data) and the start of layer 2A.
After each batch: upload the mp4s to R2 (`python3 scripts/upload-videos.py <ids>`), check the public
links, add the ids and lengths to `src/content/videos.ts`, run tsc and the tests, then commit and push.

| # | Batch | Concept id | Business Monty helps | Story seed | Status |
|---|---|---|---|---|---|
| 21 | 5 | functions | a taxi firm | Fare as a function of distance: a machine that takes miles in and gives pounds out | done |
| 22 | 5 | straight-lines | a plumber | A call-out fee plus an hourly rate: intercept and slope on one line | done |
| 23 | 5 | slope | a gym | Members gained per month: rise over run, steep vs flat months | done |
| 24 | 5 | area-under-curve | a solar panel installer | Power through the day; the area under the curve is the energy made | done |
| 25 | 5 | exponentials | a nail salon going viral | Followers doubling every week vs adding a fixed number | done |
| 26 | 6 | logarithms | an indie record label | Streams from 10 to 10 million: a log scale makes them fit on one chart | done |
| 27 | 6 | sigma | a market stall | Adding up a week of takings: what Σ actually means | done |
| 28 | 6 | counting-sets | a burrito bar | How many different burritos from the fillings, and overlaps between sets of customers | done |
| 29 | 6 | distance | a courier firm | Straight-line vs street-grid distance between drops, and why distance drives similarity | done |
| 30 | 6 | data-types | a vet clinic | Records with categories, counts and measurements, and what you can do with each | done |
| 31 | 7 | mean-median-mode | an estate agent | One mansion drags the mean up; the median tells the real story | done |
| 32 | 7 | spread | a bike repair shop | Two mechanics with the same average time but very different consistency | done |
| 33 | 7 | percentiles | a delivery firm | Promising "95% within 40 minutes": percentiles instead of averages | done |
| 34 | 7 | distribution-shape | a cinema | Ticket sales per film: skew, long tails and what shape tells you | done |
| 35 | 7 | z-scores | a running club | Comparing a 5k time with a marathon time on one fair scale | done |
| 36 | 8 | visualising-data | a hotel | The same numbers in a bad chart and a good one | done |
| 37 | 8 | sample-spaces | a board game café | Every outcome of two dice, laid out before asking any question | done |
| 38 | 8 | probability-rules | an insurance broker | AND, OR and NOT for claims, and the overlap you must not count twice | done |
| 39 | 8 | combinatorics | a wedding planner | Seating plans: why the number of arrangements explodes | done |
| 40 | 8 | birthday-problem | a coworking space | 23 members, a 50% chance two share a birthday | done |

## Round 3: probability, Bayesian reasoning and inference

20 more, in 4 batches of 5, following the order most personalised paths take through 2A, 2B and 3.

| # | Batch | Concept | The business Monty helps | Story | Status |
|---|---|---|---|---|---|
| 41 | 9 | conditional-probability | a dog groomer | Chance a dog needs a de-matting, given it's a long-haired breed | done |
| 42 | 9 | independence | a car garage | Does one fault make another more likely? When you can and can't multiply | done |
| 43 | 9 | total-probability | an escape room | Overall escape rate from easy, medium and hard rooms, weighted by bookings | done |
| 44 | 9 | joint-marginal | a bookshop | A table of genre by age group: joint chances, row and column totals | done |
| 45 | 9 | bayes-theorem | a dental practice | A positive X-ray: flipping "chance of shadow given cavity" into "cavity given shadow" | done |
| 46 | 10 | prior-posterior | a sandwich shop | Belief about a new sandwich's sell-out rate, before and after a week of sales | done |
| 47 | 10 | inverse-conditional | a recruitment agency | "Most top hires had a degree" is not "most graduates become top hires" | done |
| 48 | 10 | bayes-odds | a pizza takeaway | Odds a late order means a driver problem, multiplied by each new clue | done |
| 49 | 10 | sequential-updating | a window cleaner | Updating the chance of rain-free days as each forecast comes in | done |
| 50 | 10 | beta-binomial | a brewery | A new beer's repeat-order rate: counting wins and losses into a belief | done |
| 51 | 11 | conjugate-pairs | a ski school | Why the update is just adding counts: lesson rebookings, step by step | done |
| 52 | 11 | choosing-priors | a theatre box office | How much a new show's first night should count against past shows | done |
| 53 | 11 | posterior-predictive | a pet food brand | Predicting next month's subscriptions, uncertainty included | done |
| 54 | 11 | credible-intervals | a tutoring service | "90% sure the pass rate is between 70% and 85%" | done |
| 55 | 11 | bayesian-ab | a pharmacy | Two reminder texts: the chance B really beats A | done |
| 56 | 12 | thompson-sampling | a car wash | Trying three offers while mostly using the best so far | done |
| 57 | 12 | bayesian-networks | a festival organiser | Rain, traffic and late arrivals: reasoning across causes | done |
| 58 | 12 | sampling-bias | a ski hire shop | A feedback survey that only reached the happiest customers | done |
| 59 | 12 | standard-error | a smoothie bar | How sure is the average order value from 25 orders, and from 400? | done |
| 60 | 12 | confidence-intervals | a museum | Average visit length, with a range you can put in a report | done |

## After batch 4: bring the first three in line

So all 23 match, re-record and re-render the first three with Monty as the helper. Only the wording
and the names on screen change, not the animation.
- decision-trees: "Monty runs a coffee subscription" → "Monty's helping a coffee subscription"; the card title "Monty's coffee club" → "The coffee club".
- gradient-descent: Leo → Monty, helping an ice cream van ("Leo's ice cream van" card → "The ice cream van"); draw Monty in the hook.
- base-rate-fallacy: Nadia → Monty, helping an online plant shop ("Nadia's plant shop" → "The plant shop"); draw Monty in the hook.
Status: done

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
