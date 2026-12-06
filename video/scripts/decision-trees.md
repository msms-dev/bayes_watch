---
concept: decision-trees
title: Decision trees
takeaway: Ask the question that tidies things up most. Then ask again.
---

## 1 · Hook
VISUAL: 100 large glowing dots drift loosely across the stage, green and coral mixed together. On "where do you even start", an empty question bubble with a "?" fades in at the top.
SAY: Meet Sam. Sam runs a small streaming service, and every month, some subscribers quietly cancel. Sam would love to know who's about to leave. But where do you even start?

## 2 · Everyday example
VISUAL: The dots settle into one big cloud. A legend fades in above: "● stayed" in green, "● left" in coral.
SAY: Here are 100 of Sam's subscribers. Green ones stayed, and red ones left. Right now, it just looks like a mess.

## 3 · Build: the first question
VISUAL: A question card drops in at the top, "subscribed < 3 months?". Branches draw down to the left ("yes") and right ("no"), and the dots flow into two groups. The left group, mostly coral, pulses on "most of the new people left". The right group, mostly green, pulses on "stayed".
SAY: So Sam tries one simple question. Have they been subscribed for less than 3 months? Yeses go left, and nos go right. And suddenly, a pattern appears. Most of the new people left, while nearly all the long-standing ones stayed. One question, and the mess is already much tidier.

## 4 · Build: how tidy is a group?
VISUAL: Two big panels: "tidy" (12 green dots) and "mixed" (6 green, 6 coral). On "pull two people out", two dots lift out of each panel and sit side by side. The tidy pair matches, and a green tick appears. The mixed pair doesn't, and a coral cross appears. A coin flips briefly on "coin toss".
SAY: That got Sam wondering. Was it a lucky guess, or the best question there was? To find out, you need a way to measure how tidy a group is. Here's a lovely trick. Pull two people out of a group at random. If they nearly always match, the group is tidy. If it's more like a coin toss, it's a mess.

## 5 · Name it
VISUAL: "Gini impurity" appears in lavender above the panels. Under each panel, a meter fills: 0 under tidy, 0.5 under mixed. Then a column of candidate questions flicks past, each with its own meter, and "subscribed < 3 months?" glows as the winner.
SAY: That measure has a name: Gini impurity. A perfectly tidy group scores zero, and a fifty-fifty group scores a half. So the computer tries every question Sam could ask, and keeps the one that tidies things up the most.

## 6 · Build: grow the tree
VISUAL: The full tree draws itself. The root question, two branches, then the left group splits again on "watched this week?". A new white dot drops in at the top and follows its answers down the branches to a leaf, which lights up "likely to cancel".
SAY: Then it repeats this inside each group. Did they watch anything this week? Step by step, a tree grows. And when a new subscriber signs up, Sam just follows their answers down the branches.

## 7 · Payoff
VISUAL: The tree shrinks and copies itself into a forest of six slightly different trees. Small arrows from each tree meet in one "vote" circle that lights up.
SAY: There's just one catch. A single tree tends to memorise quirks in Sam's data. So instead, Sam grows hundreds of slightly different trees, and lets them vote. And that's one of the most reliable tools in machine learning.

## 8 · End card
VISUAL: Takeaway line, then the Bayes Watch wordmark.
SAY:
