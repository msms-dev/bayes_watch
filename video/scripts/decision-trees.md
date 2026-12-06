---
concept: decision-trees
title: Decision trees
takeaway: Ask the question that best separates the groups, then ask again.
captionDigits: { "a hundred": "100", "three months": "3 months", "zero": "0", "zero point five": "0.5", "twenty": "20" }
---

## 1 · Hook
VISUAL: 100 glowing dots (green "stayed", coral "cancelled") drift loosely in the middle of the stage, all mixed up.
SAY: Can you predict who'll cancel a subscription with a game of twenty questions?

## 2 · Everyday example
VISUAL: The dots settle into one panel labelled "100 subscribers". A small legend draws on: green = stayed, coral = cancelled.
SAY: Here are a hundred subscribers. Some cancelled, and some stayed. A decision tree sorts them by asking yes or no questions.

## 3 · Build: the first question
VISUAL: A question node pops in above them in mono: "subscribed < 3 months?". Branches draw down left ("yes") and right ("no"). The dots flow down into two groups: left mostly coral, right mostly green.
SAY: First question. Have they been subscribed for less than three months? The new ones go left, and most of them cancelled. The long-standing ones go right, and nearly all of them stayed. One question, and the groups are already much cleaner.

## 4 · Build: measuring the mix
VISUAL: Three small sample groups appear in a row: all green with "0" under it, half and half with "0.5", and 80/20 with "0.32". Each score is lavender, counting up into place.
SAY: But how does the tree choose that question? It tries every possible question, and scores how mixed the groups would be. A group that's all one kind scores zero. A fifty-fifty group is as mixed as it gets, and scores zero point five.

## 5 · Name it
VISUAL: The score's name appears, "Gini impurity", then the formula builds: "Gini" (lavender) "=" "1" "−" (coral) "Σ pₖ²" (teal). A small aside animates two random picks from a group, with a match or no-match tick.
SAY: That score is called Gini impurity. It's one minus the chance that two people picked at random are the same kind. The tree keeps whichever question lowers it the most.

## 6 · Build: grow the tree
VISUAL: The left group splits again on "watched this week?", growing a second level. The leaves go nearly pure. A single new dot drops in from the top and follows the branches down to a leaf, which lights up "likely to cancel".
SAY: Then it does the same inside each group. Did they watch anything this week? And again, until the groups are clean. To predict a new subscriber, just follow their answers down the tree.

## 7 · Payoff
VISUAL: The tree shrinks and copies itself into a small forest of slightly different trees, which fade into one combined glow.
SAY: One tree on its own can memorise noise. But combine hundreds of them, and you get some of the most accurate models used today.

## 8 · End card
VISUAL: Takeaway line, then the Bayes Watch wordmark.
SAY:
