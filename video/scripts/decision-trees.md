---
concept: decision-trees
title: Decision trees
takeaway: Ask the question that tidies things up most. Then ask again.
---

## 1 · Hook
VISUAL: Section pill "DECISION TREES". A root card draws on, and thick teal branches grow to three use-case cards: "Loans", "Fraud", "Churn". The cards fold away into one white card, "Monty's coffee club · 100 customers", holding a 10 × 10 grid of grey tiles. On "green" and "red", a colour wave flips the tiles to pastel green and salmon.
SAY: How does a decision tree actually work? It's the idea behind models that approve loans, flag fraud, and predict who's about to cancel. Let's build one with Monty. He runs a coffee subscription, and here are 100 of his customers. Green ones stayed, and red ones left.

## 2 · The first question
VISUAL: Pill "THE FIRST QUESTION". The question card types in. The grid splits: tiles fly into two cards, "yes · new" and "no · long-standing", sorting by colour as they land. Under each card, a meter fills and a counter ticks: "30 of 40 left", "5 of 60 left".
SAY: Monty asks one question. Have they been subscribed for less than 3 months? Yeses go left, and nos go right. Look at that. 30 of the 40 new customers left, but only 5 of the 60 long-standing ones did. One question, and the groups are much tidier.

## 3 · Measuring tidy
VISUAL: Pill "HOW TIDY?". Two cards, "tidy group" and "mixed group". In each, two tiles lift out, joined by a dashed line with "?" markers. The tidy pair matches and a tick draws on. The mixed pair flips like a coin and lands mismatched, and a cross draws on.
SAY: But how do you measure tidy? Here's a neat trick. Pick two customers from a group at random. In a tidy group, they almost always match. In a mixed group, it's a coin toss.

## 4 · Gini impurity, and the search
VISUAL: Pill "GINI IMPURITY". Dial cards spring in: the tidy dial points to 0, and the mixed dial swings to 0.5. Then four candidate questions appear as columns with peach score bars rising, and numbers count up. The lowest, "subscribed < 3 months?", turns teal: "lowest score".
SAY: That idea is called Gini impurity. Zero means perfectly tidy, and a half means a fifty-fifty mess. The computer scores every question Monty could ask, and keeps the one with the lowest score.

## 5 · Grow the tree
VISUAL: Pill "THE TREE". The tree draws on with thick teal branches: the root, "skipped a delivery?" on the yes side, and leaves "stay" in green and "cancel" in salmon. On "new customer", a lavender tile appears at the top and travels down a dashed path to "cancel", which pulses.
SAY: Then it does it again inside each group. Did they skip a delivery recently? Now, when a new customer signs up, Monty just follows their answers down the tree.

## 6 · Random forest
VISUAL: Pill "RANDOM FOREST". The tree card stacks into a pile of slightly different tree cards, with "× 100 trees" counting up. On "vote", tiles fly from the stack into a tally card with two bars, "cancel 83" and "stay 17".
SAY: One tree can memorise quirks in the data. So instead, you grow hundreds of slightly different trees, and let them vote. That's a random forest, one of the most reliable tools in machine learning.

## 7 · End card
VISUAL: The takeaway line, then the Bayes Watch wordmark.
SAY:
