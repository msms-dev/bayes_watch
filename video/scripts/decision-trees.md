---
concept: decision-trees
title: Decision trees
takeaway: Ask the question that tidies things up most. Then ask again.
---

## 1 · Hook
VISUAL: Straight in: a wide, glowing 3D sheet tilted towards the viewer, covered in 100 customers as dots (tenure across, skipped deliveries deep). The camera drifts in. On "green" and "red", a colour wave sweeps across the dots. On "mess", they jitter.
SAY: How does a decision tree actually work? Meet Monty. He runs a coffee subscription, and he wants to know which customers are about to cancel. Here are 100 of them. Green ones stayed, and red ones left. Right now, it's a mess.

## 2 · The first question
VISUAL: A question card types in at the top: "subscribed < 3 months?". A glowing wall rises out of the sheet at 3 months and slices it in two. The new side tints coral and the long-standing side tints green. Counters tick up: "30 of 40 left" and "55 of 60 stayed".
SAY: So Monty asks one question. Have they been subscribed for less than 3 months? Yeses go left, and nos go right. Most new customers left, while nearly all the long-standing ones stayed. One question, and the mess is much tidier.

## 3 · How tidy is a group?
VISUAL: The sheet slides up and shrinks. Two coffee bags pop in: "tidy" (all green beans) and "mixed" (half and half). On "grab two", two beans arc out of each bag, spinning. A green tick draws on for "same kind". On "coin toss", a gold coin flips and a coral cross draws on.
SAY: But was that the best question? To know, you need to measure how tidy a group is. Think of each group as a bag of coffee beans, and grab two at random. If they're nearly always the same kind, the bag is tidy. If it's a coin toss, it's a mess.

## 4 · Name it, then search
VISUAL: "Gini impurity" types on. Gauges spring in under the bags: 0 for tidy, with the needle swinging to 0.5 for mixed. On "tries", the bags clear and the sheet returns. The slicing wall sweeps across it while a live score updates, then snaps back and locks at 3 months: "best split".
SAY: That score is called Gini impurity. A tidy bag scores zero, and a fifty-fifty bag scores a half. The computer tries every question Monty could ask, and keeps the one that tidies things up the most.

## 5 · Grow the tree
VISUAL: A second wall rises across the new-customer side at "skipped a delivery", splitting it again, and the tree diagram at the top grows a second level. On "when a new customer", a bright white dot drops onto the sheet, lands in the coral region, and the matching path in the tree lights up: "likely to cancel".
SAY: Then it repeats this inside each group. Did they skip a delivery recently? Now, when a new customer signs up, Monty just follows their answers down the branches.

## 6 · Payoff
VISUAL: On "catch", the sheet fractures into tiny jagged regions (memorising quirks). On "grows hundreds", six small sheets pop out, each sliced slightly differently. On "vote", a dot flies from each into a ballot circle, which fills like a pie: "5 of 6 say: cancel".
SAY: There's one catch. A single tree tends to memorise quirks in the data. So Monty grows hundreds of slightly different trees, and lets them vote. That's a random forest, one of the most reliable tools in machine learning.

## 7 · End card
VISUAL: The takeaway line, then the Bayes Watch wordmark. No tagline.
SAY:
