---
concept: gradient-descent
title: Gradient descent
takeaway: Feel the slope, step downhill, repeat. That's how models learn.
---

## 1 · Hook
VISUAL: Pill "GRADIENT DESCENT". A smooth peach valley curve draws itself on, and a teal ball rolls down it and settles. The curve folds away into a white card, "The ice cream van", with a cone icon. A chart card pops in: temperature along the bottom, cones sold up the side, and 8 blue day dots drop in one by one.
SAY: How does a machine learning model actually learn? It walks downhill. Let's see it with Monty. He's helping an ice cream van predict how many cones it'll sell from the temperature.

## 2 · A first guess
VISUAL: Pill "A FIRST GUESS". A lavender line swings in through the dots, with a tile "2 cones per degree". A marker runs up from "20°" to the line: "predicts 40". A green dot pulses at 60: "sold 60". A salmon gap bar draws between them.
SAY: Monty's model is simple. Cones sold equals some number times the temperature. That number is the weight. He starts with a guess, 2 cones per degree. On a 20 degree day, that predicts 40 cones. The van actually sold 60.

## 3 · The loss valley
VISUAL: Pill "THE LOSS". Salmon gap bars draw from every dot to the line, then fly into a stacked counter: "loss". Then the line swings through other weights while a second card below plots each weight's loss as a peach point, tracing out a valley. A star marks the bottom at "3".
SAY: So how wrong is the model, overall? Add up the misses on every day. That total is called the loss. Now try lots of different weights, and plot the loss for each. You get a valley. The best weight sits right at the bottom.

## 4 · Feel the slope
VISUAL: Pill "FEEL THE SLOPE". The valley card fills the stage. Fog covers everything except a small window around a teal ball on the left slope. A short teal tangent line tilts under the ball, and an arrow points downhill. The ball takes a step, then another.
SAY: But the computer can't see the whole valley. It's like standing on a hillside in thick fog. All you can feel is the slope under your feet. So you take a small step downhill. Then you feel again, and step again.

## 5 · Name it
VISUAL: Pill "THE RULE". Fog lifts. The rule builds term by term above the valley: "new weight" (lavender) "=" "old weight" (lavender) "−" (salmon) "step size" (peach) "×" "slope" (teal). The minus pulses on "downhill". "step size" gets a peach label: "learning rate".
SAY: That's gradient descent. Every step follows one rule. New weight equals old weight, minus the step size times the slope. The minus sign sends you downhill. And the step size has a name, the learning rate.

## 6 · Step size
VISUAL: Pill "STEP SIZE". Three small valley cards side by side: "too small" with a ball crawling, "too big" with a ball zigzagging and flying off, "just right" with a ball settling. Then back to the van's chart: the line swings into place through the dots, with "3 cones per degree".
SAY: There's just one catch. Make the steps too small, and Monty waits forever. Too big, and he leaps right over the valley. Get it right, and the steps shrink as the ground flattens, until the line fits the van's days.

## 7 · Every model
VISUAL: Pill "EVERY MODEL". The van's card shrinks into a grid of many small valley cards, each with a ball rolling down, and "millions of weights" counts up.
SAY: Real models have millions of weights, not just one. But every one of them learns the same way. Feel the slope, step downhill, repeat.

## 8 · End card
VISUAL: The takeaway line, then the Monty wordmark.
SAY:
