---
concept: gradient-descent
title: Gradient descent
takeaway: Feel the slope, step downhill, repeat. That's how models learn.
captionDigits: {}
---

## 1 · Hook
VISUAL: A tilted 3D loss surface (a smooth bowl, lavender wireframe on the dark grid) slowly rotates. A small glowing ball sits high on one side.
SAY: How does a machine learning model actually learn? It walks downhill. Blindfolded.

## 2 · Everyday example
VISUAL: Soft fog rolls over the surface until only a small patch around the ball is visible. A short teal arrow appears at the ball's feet, pointing downhill.
SAY: Imagine you're on a hillside in thick fog, trying to reach the bottom of the valley. You can't see it. But you can feel the slope under your feet. So you take a step downhill. Then you feel again, and step again.

## 3 · Build: what the hill means
VISUAL: The fog clears. Labels draw on: the height axis becomes "loss: how wrong the model is" (white), the floor axis becomes "weight: the model's setting" (lavender), and the arrow is labelled "slope" (teal). The view flattens smoothly into a 2D curve.
SAY: That's gradient descent. The height of the hill is the model's error, called the loss. Where you're standing is the model's setting, called a weight. And the slope tells you which way is down.

## 4 · Name it
VISUAL: The update rule builds term by term above the curve: "new weight" (lavender) "=" "old weight" (lavender) "−" (coral) "learning rate" (amber) "×" "slope" (teal). Each term glows as it is named, and the minus sign pulses on "against the slope".
SAY: Every step follows one rule. New weight equals old weight, minus the learning rate, times the slope. The minus sign means go against the slope, so downhill. The learning rate sets how big each step is.

## 5 · Build: step size
VISUAL: Three side-by-side mini curves, each with an amber step-size label. Left, "too small": tiny dots crawl slowly. Middle, "too big": the ball zigzags across the valley and flies off the top. Right, "just right": the ball settles neatly at the bottom.
SAY: Set it too small, and you creep along for ages. Too big, and you leap right over the valley, bouncing from side to side, or even flying off. Just right, and you settle into the bottom.

## 6 · Build: steps shrink
VISUAL: Back to one curve. The ball's last few steps are drawn as shrinking teal arrows, and the slope label's value counts down towards 0.
SAY: Notice the steps get smaller near the bottom on their own. That's because the slope flattens out.

## 7 · Payoff
VISUAL: The curve morphs back into the 3D surface, then the surface subtly multiplies into a faint grid of many surfaces, with "millions of weights" in mono.
SAY: Real models have millions of weights, so the hill has millions of directions. But every step is the same idea. Feel the slope, step downhill, repeat.

## 8 · End card
VISUAL: Takeaway line, then the Bayes Watch wordmark.
SAY:
