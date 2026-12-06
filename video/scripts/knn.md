---
concept: knn
title: k nearest neighbours
takeaway: To predict something new, ask the most similar examples you've already seen.
---

## 1 · Hook
VISUAL: Pill "K NEAREST NEIGHBOURS". A new dot appears among coloured dots; lines reach out to its closest ones. Monty pops in beside "The wine club".
SAY: How can a computer recommend something, with no rules at all? Monty's helping a wine subscription. A new customer has just rated a few wines. What should they get next?

## 2 · A taste map
VISUAL: Pill "A TASTE MAP". Axes: "likes dry →" and "likes bold ↑". Customer dots flow in, coloured red (salmon), white (peach), rosé (lavender), forming loose regions.
SAY: Monty places every customer on a taste map. Left to right, how much they like dry wines. Bottom to top, how much they like bold ones. Each dot is a customer, coloured by the wine they loved most. Red, white, or rosé.

## 3 · The neighbours
VISUAL: Pill "THE NEIGHBOURS". A grey "new" dot drops in. A circle grows from it until it holds 5 dots; lines draw to each.
SAY: Now the new customer lands here. Monty draws a circle, and finds the 5 closest customers. Their nearest neighbours.

## 4 · The vote
VISUAL: Pill "THE VOTE". The 5 neighbours fly into a ballot row: 3 red, 1 white, 1 rosé. Red wins and the new dot turns red.
SAY: Then they vote. Three loved a red. One a white. One a rosé. Red wins. So the new customer gets a bold red.

## 5 · Choosing k
VISUAL: Pill "CHOOSING K". A slider "k": at 1 the circle catches one odd white dot; at 50 it covers half the map and just picks the most common wine. A teal sweet spot in between.
SAY: That's k nearest neighbours, and k is how many neighbours get a vote. Too few, and one odd customer can swing it. Too many, and you're just picking the most popular wine for everyone.

## 6 · No training
VISUAL: Pill "NO TRAINING". The map fills with thousands of dots and a clock spins. Tiles: "simple ✓" and "slow with millions". Monty hops.
SAY: There's no training step at all. It just remembers every customer, and asks the neighbours. That's why it's simple, and why it slows down when you have millions of customers.

## 7 · End card
VISUAL: The takeaway line, then Monty and the wordmark.
SAY:
