---
concept: roc-auc
title: ROC curve and AUC
takeaway: AUC is the chance the model scores a real case above a non-case.
---

## 1 · Hook
VISUAL: Pill "ROC AND AUC". A curve sweeps up from the bottom left, and the area under it fills teal. Monty pops in beside "The gym", with members getting score tags.
SAY: How do you judge a model that gives scores, not answers? Monty's helping a gym predict which members will cancel. The model gives every member a risk score, from zero to one.

## 2 · The scores
VISUAL: Pill "THE SCORES". 20 member dots on a vertical score line: salmon "cancelled" mostly high, teal "stayed" mostly low, overlapping in the middle.
SAY: Line up 20 members by their score. The ones who really cancelled are mostly near the top. The ones who stayed are mostly near the bottom. But they overlap.

## 3 · A threshold
VISUAL: Pill "A THRESHOLD". A dashed peach line slides up: few calls, most leavers missed. Slides down: every leaver caught, many stayers called too.
SAY: To act, you pick a threshold. Everyone above it gets a call. Set it high, and you call only a few, but you miss lots of leavers. Set it low, and you catch them all, but you call loads of happy members too.

## 4 · The curve
VISUAL: Pill "THE ROC CURVE". A square chart: "stayers bothered →" and "leavers caught ↑". As the threshold slides, a point traces a staircase curve.
SAY: Now try every threshold. For each one, plot the share of leavers you caught, against the share of stayers you bothered. Join the dots, and you get the ROC curve.

## 5 · The area
VISUAL: Pill "AUC". A perfect curve hugs the top-left corner; a dashed diagonal is "coin flip". The area under the real curve fills teal: "AUC = 0.85".
SAY: A perfect model hugs the top left corner. A coin flip follows the diagonal. The area under the curve, called AUC, sums it up in one number. Here it's 0.85.

## 6 · What it means
VISUAL: Pill "WHAT IT MEANS". One leaver and one stayer pop out side by side with scores; the leaver's is higher, with a tick. A counter: "85 out of 100 pairs". Monty hops.
SAY: And it has a neat meaning. Pick one leaver and one stayer at random. 85% of the time, the model gives the leaver the higher score.

## 7 · End card
VISUAL: The takeaway line, then Monty and the wordmark.
SAY:
