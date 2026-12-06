---
concept: gradient-boosting
title: Gradient boosting
takeaway: Gradient boosting adds many small trees, each one fixing the mistakes left by the last.
---

## 1 · Hook
VISUAL: Pill "GRADIENT BOOSTING". Small trees stack up one after another while an error bar shrinks. Monty pops in beside "The cleaning service".
SAY: How do some of the best models on spreadsheet data actually work? They learn from their own mistakes. Monty's helping a house cleaning service predict how long each job will take.

## 2 · A first guess
VISUAL: Pill "A FIRST GUESS". Job bars (real hours) with a flat dashed line at "3 hours". Salmon gaps show how far off it is for big houses and small flats.
SAY: Start simple. Guess the average for every house. About 3 hours. That's way off for big houses, and for small flats.

## 3 · Tree one
VISUAL: Pill "TREE ONE". The gaps lift out as their own row: "mistakes". A tiny tree pops in: "bedrooms ≥ 3?" with + and − leaves. A little of it is added and the guess steps up and down.
SAY: So look at the mistakes. Big houses took longer than guessed. Small flats took less. Monty grows a tiny tree, just one question, number of bedrooms, to predict those mistakes. Then he adds a little of it to the guess.

## 4 · Tree two
VISUAL: Pill "TREE TWO". The remaining gaps; a second tiny tree: "pets?". Added; the guess hugs the bars more closely.
SAY: Now look at the mistakes that are left. Homes with pets still take longer. So the next tiny tree learns that. Add a little more. Each tree fixes what the ones before it got wrong.

## 5 · Hundreds of trees
VISUAL: Pill "HUNDREDS OF TREES". A row of tiny trees multiplies; an error meter falls step by step; the guess line settles onto the real bars.
SAY: Repeat a few hundred times. The errors shrink, step by step, and the predictions creep closer to the truth.

## 6 · Name it
VISUAL: Pill "GRADIENT BOOSTING". "small tree + small tree + … = strong model". Tiles: "pricing", "fraud", "forecasting". Monty hops.
SAY: That's gradient boosting. Lots of small, weak trees, each one correcting the last. Add them together, and you get one of the strongest models there is. It's behind a lot of pricing, fraud and forecasting systems.

## 7 · End card
VISUAL: The takeaway line, then Monty and the wordmark.
SAY:
