import type { ProveSection } from '../../engine/types.ts';

// "Prove it" for the more conceptual topics: the reasoning or arithmetic that makes them work.

const S = (heading: string, ...body: string[]): ProveSection => ({ heading, body });

export const prove6: Record<string, ProveSection[]> = {
  'data-types': [
    S('Encoding categories', 'One-hot encoding turns a category with k levels into k columns of 0/1. In a model with an intercept, the k columns always sum to 1, duplicating the intercept, so keep k − 1 and treat the dropped level as the baseline.'),
    S('Ordinal codes assume equal steps', 'Coding ★ = 1, ★★ = 2, ★★★ = 3 tells a linear model the jump from 1 to 2 stars equals the jump from 2 to 3. If that’s doubtful, one-hot encode instead and let the data set each step.'),
  ],
  'visualising-data': [
    S('Why bars start at zero', 'We judge bars by length. If the axis starts at 90 and values are 92 and 96, the bars are 2 and 6 long: the second looks three times bigger although it’s only 4% higher. Lines and dots, judged by position, can use a zoomed axis.'),
    S('Histogram bin width', 'Too few bins hide shape; too many show noise. A common rule (Freedman–Diaconis) sets width = 2 × IQR ÷ n^(1/3): wider bins for spread-out data, narrower for large samples.'),
  ],
  'what-is-learning': [
    S('Empirical risk minimisation', 'We want low expected loss on new data, E[L(y, f(x))], but only have samples. So we minimise the average loss on training data instead:', '$ f̂ = argmin_f (1/n) Σ L(yᵢ, f(xᵢ))', 'Generalisation is the gap between the two. It shrinks with more data and grows with model flexibility.'),
  ],
  'learning-types': [
    S('Three objectives', 'Supervised: minimise prediction loss against known labels. Unsupervised: find structure that explains the data, such as maximising likelihood under a mixture model or minimising within-cluster distance. Reinforcement: maximise expected total reward, Σ γᵗrₜ, where γ < 1 discounts the future.'),
  ],
  'features-labels': [
    S('What a model estimates', 'A supervised model estimates the relationship between features and label, typically E[y | x] for regression or P(y = 1 | x) for classification. It can only use what’s in x at prediction time. If x doesn’t carry the information, no algorithm can recover it.'),
  ],
  'no-free-lunch': [
    S('The theorem', 'Averaged over every possible problem (every way labels could relate to features), all learning algorithms have the same expected performance on unseen data. Any advantage on some problems is exactly paid for on others.'),
    S('Why it doesn’t make ML hopeless', 'Real problems aren’t uniformly random: nearby inputs tend to have similar outputs, effects are often smooth, images have local structure. An algorithm wins when its assumptions match that structure.'),
  ],
  'problem-framing': [
    S('Value of a decision', 'A model is worth building when acting on it beats the current approach:', '$ value = Σ (benefit of correct actions) − Σ (cost of wrong actions) − build and run costs', 'If retaining a churner is worth £60, a wasted offer costs £5 and the model finds 1,000 extra churners while sending 4,000 wasted offers, the gain is £60,000 − £20,000 = £40,000 before costs. Framing comes first because it decides these numbers.'),
  ],
  'survivorship-bias': [
    S('Conditioning on survival', 'Let H = hit location and R = returned. We see P(H | R), not P(H). By Bayes:', '$ P(H = engine | R) = P(R | engine) P(engine) ÷ P(R)', 'If engine hits rarely allow a return (P(R | engine) small), engine holes are rare among returners even if engines are hit often. Few holes there is evidence of danger, not safety.'),
  ],
  'when-not-ml': [
    S('Compare against the simple rule', 'A model is worth it only if its gain over the best simple rule exceeds its total cost, including maintenance and monitoring for as long as it runs. If a rule gets 90% of the value at 5% of the cost, the model has to earn the remaining 10% many times over.'),
  ],
  'data-modelling': [
    S('Grain and double counting', 'If a table’s grain is one row per user per day, then summing a user-level attribute (like plan price) across rows counts it once per active day. A user active 20 days contributes their price 20 times. Keep facts at their natural grain and look up attributes from dimensions.'),
  ],
  pipelines: [
    S('Chained reliability', 'A pipeline of n steps each succeeding with probability p completes with pⁿ. Ten steps at 99% complete 90% of nights: about three failures a month. Retries for transient errors and alerts for real ones matter more as pipelines grow.'),
  ],
  warehouses: [
    S('Why column storage is fast for analytics', 'A query summing one column of a 100-column table reads about 1% of the data in columnar storage, versus all of it in row storage. Columns of similar values also compress well (often 5–10×), so even less is read from disk.'),
  ],
  spark: [
    S('Why shuffles are expensive', 'A join or group-by must bring all rows with the same key to the same machine. Each of N rows may cross the network, and is written to disk on the way. Moving data is often far slower than computing on it.'),
    S('Skew', 'Work is split by key. If one key holds 30% of the rows, one worker gets 30% of the work while the others finish early. Run time is set by the slowest worker. Salting splits a hot key into several sub-keys to spread it out.'),
  ],
  reproducibility: [
    S('Sources of non-determinism', 'Random seeds (data splits, initial weights), unordered operations (parallel sums add floating-point numbers in different orders, and (a + b) + c can differ from a + (b + c) in the last digits), and changing library versions. Record all three to reproduce a result exactly.'),
  ],
  'feature-stores': [
    S('Point-in-time correctness', 'For a training example at time t, each feature must use only data with timestamps before t:', '$ feature(user, t) = f(events of user with time < t)', 'Joining "latest" values instead leaks the future into training. A feature store performs these as-of joins automatically and serves the same definition live.'),
  ],
  'ci-cd-ml': [
    S('Comparing models fairly before release', 'Evaluate the new and current models on the same fixed test set. If they differ on only a few hundred examples, a small headline gain may be noise: use a paired test on those disagreements before calling it an improvement.'),
  ],
  'what-is-agent': [
    S('The loop as a policy', 'At each step the agent sees a state s (the task plus everything observed so far) and chooses an action a: think, call a tool, or finish. The environment returns an observation that becomes part of the next state. Good agents pick actions that make finishing correctly more likely, and stop when that’s achieved or a budget runs out.'),
  ],
  prompting: [
    S('Prompts condition the distribution', 'A language model generates from P(output | context). Everything in the prompt is context: instructions, definitions and examples all shift that distribution. Few-shot examples work because outputs that follow the demonstrated pattern become much more probable.'),
  ],
  'tool-use': [
    S('Why tools improve accuracy', 'Recalling an exact fact or doing arithmetic purely from model weights has some error rate per answer. A tool (a database query, a calculator) returns the exact value. The model’s job becomes choosing the right call and reading the result, which it does far more reliably than memorising.'),
  ],
  'agent-loops': [
    S('Expected number of steps', 'If each iteration finishes the task with probability q, the number of iterations is geometric with mean 1 ÷ q. At q = 0.2, expect 5 loops. A step limit of k fails with probability (1 − q)ᵏ: at q = 0.2 and k = 10, about 11%. Choose k from the cost of failing versus the cost of more steps.'),
  ],
  'agent-memory': [
    S('Retrieval from memory', 'Long-term memory is usually stored as embedded notes and retrieved by similarity to the current context, the same maths as vector search. A memory is only useful if it’s retrieved at the right moment, so its precision and recall can be measured like any retrieval system.'),
  ],
  'agents-for-ds': [
    S('Why verification pays', 'If an agent’s query is right with probability 0.85 and a quick check catches 80% of the wrong ones, the share of wrong answers reaching a decision falls from 15% to 15% × 0.2 = 3%. Checking is where most of the reliability comes from.'),
  ],
};
