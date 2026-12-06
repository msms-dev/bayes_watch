---
concept: overfitting
title: Overfitting
takeaway: Learn the pattern, not the noise. Always test on data the model hasn't seen.
---

## 1 · Hook
VISUAL: Pill "OVERFITTING". A wiggly lavender line threads perfectly through dots, a teal tick appears, then the tick flips to a salmon cross. Monty pops in beside a white card, "The bakery · croissants sold", and 30 blue day dots drop into a chart.
SAY: Why does a model that's perfect on old data fail on new data? Monty's helping a bakery predict how many croissants to bake each morning. Here are the last 30 days of sales.

## 2 · Two models
VISUAL: Pill "TWO MODELS". A gentle teal curve draws through the cloud, with small gap bars to a few dots. Then a lavender line wiggles through every single dot. Counters: "misses: small" and "misses: 0", and a "perfect?" tile.
SAY: Monty tries two models. The first is a simple, gentle curve. It misses most days by a little. The second bends through every single point. Zero mistakes. It looks perfect.

## 3 · Next week
VISUAL: Pill "NEXT WEEK". Seven new peach dots arrive. The teal curve stays close to them. The lavender line swings wildly; on Tuesday it predicts 80 while the dot sits at 40, with a big salmon gap bar.
SAY: Then next week arrives. The simple curve does fine, close to most days. But the wiggly one is way off. It predicts 80 croissants on Tuesday, and they sell 40.

## 4 · Pattern and luck
VISUAL: Pill "PATTERN + LUCK". Each dot splits into a teal "pattern" part on the curve and a small salmon "luck" nudge, with icons: rain, school trip, road closure. The wiggly line traces the nudges.
SAY: Here's what happened. Every day's sales are part pattern and part luck. A rainy morning, a school trip, a road closure. The wiggly model learned the luck too. It memorised last month instead of learning the pattern.

## 5 · Name it
VISUAL: Pill "OVERFITTING". Three small charts: a flat line "too simple · underfitting", a smooth curve "just right", a wiggle "too flexible · overfitting". The middle one glows.
SAY: That's called overfitting. Too simple, and you miss the pattern. That's underfitting. Too flexible, and you learn the noise. The sweet spot is in between.

## 6 · Catch it
VISUAL: Pill "CATCH IT". The 30 days split: 24 blue "training" tiles and 6 peach "test" tiles slide behind a curtain. Two score bars: "days it saw 100%" and "days it didn't 40%". A salmon "overfitting" stamp. Monty hops.
SAY: So how do you catch it? Hide some days from the model while it learns. Then test it on those. If it's brilliant on the days it saw, but poor on the ones it didn't, it's overfitting.

## 7 · End card
VISUAL: The takeaway line, then Monty and the wordmark.
SAY:
