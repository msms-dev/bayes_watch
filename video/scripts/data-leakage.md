---
concept: data-leakage
title: Data leakage
takeaway: Only train on what you'd actually know at the moment you predict.
---

## 1 · Hook
VISUAL: Pill "DATA LEAKAGE". A score meter shoots to 99%, then crashes to 60%. Monty pops in beside "The car repair garage".
SAY: Why do some models look brilliant, then fail completely in real life? Monty's helping a car repair garage predict which customers won't turn up for their booking.

## 2 · Too good
VISUAL: Pill "TOO GOOD". A table of last year's bookings slides in; a model card trains; the accuracy dial swings to "99%". A "suspicious?" tag wobbles.
SAY: He trains a model on last year's bookings. It's 99% accurate. Almost perfect. Suspiciously perfect.

## 3 · The clue
VISUAL: Pill "THE CLUE". Column importance bars race; "cancellation fee charged" towers over the rest. A timeline: booking → appointment → no-show → fee charged.
SAY: So Monty checks which column the model relies on most. It's cancellation fee charged. And that's the problem. The fee is only charged after someone doesn't turn up.

## 4 · The leak
VISUAL: Pill "THE LEAK". A "now" marker on the timeline at booking time; the fee column sits in the future, with a dashed arrow leaking back. Label "data leakage".
SAY: The model was peeking at the answer. That column leaks information from the future, something you'd never know at the time of the booking. That's data leakage.

## 5 · Real life
VISUAL: Pill "REAL LIFE". New bookings arrive with the fee column empty. The dial falls from 99% to 60%.
SAY: On new bookings, the fee hasn't been charged yet. So the model has nothing to go on, and its accuracy collapses to 60%.

## 6 · The fix
VISUAL: Pill "THE FIX". Only columns known at booking time stay: "booking time", "past no-shows", "reminder sent". The dial settles at "78% · real". Monty hops.
SAY: The fix is simple. Only use what you'd know at the moment you make the prediction. Booking time, past no-shows, reminder sent. Monty retrains, and gets 78%. Lower, but real.

## 7 · End card
VISUAL: The takeaway line, then Monty and the wordmark.
SAY:
