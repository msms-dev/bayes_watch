---
concept: mlp
title: Neural networks
takeaway: Simple neurons, stacked in layers, learning their weights from examples.
---

## 1 · Hook
VISUAL: Pill "NEURAL NETWORKS". A network of circles lights up layer by layer. Monty pops in beside "The brewery", with three sensor gauges: temperature, sugar, acidity.
SAY: How does a neural network actually make a decision? Monty's helping a craft brewery. Sensors measure every batch: temperature, sugar and acidity. Is the batch good, or should it be poured away?

## 2 · One neuron
VISUAL: Pill "ONE NEURON". Three inputs flow into a circle along lines of different thickness (weights); the sum squashes through an S into a score "0.72". A small chart shows its one straight dividing line.
SAY: Start with one neuron. It takes the three readings, multiplies each by a weight, adds them up, and squashes the total into a score between 0 and 1. On its own, it can only draw one straight dividing line.

## 3 · A layer
VISUAL: Pill "A LAYER". Three neurons side by side, labelled "too warm?", "too sweet?", "too sour?". Each lights for its own pattern.
SAY: So put several neurons side by side. One learns to spot when it's too warm. Another, too sweet. Another, too sour. That's a layer. Each neuron looks for its own pattern.

## 4 · More layers
VISUAL: Pill "MORE LAYERS". A second layer connects to the first; "warm + sweet = bad". The dividing line on the chart bends into a curvy boundary.
SAY: Then add a second layer that listens to the first. It combines those clues. Too warm and too sweet together is a bad sign. Stack layers like this, and the network can learn really curvy dividing lines.

## 5 · Training
VISUAL: Pill "TRAINING". Weights start as random thicknesses. A guess vs "brewer says: bad"; an error pulse travels backwards and every line nudges. A counter of batches climbs; accuracy rises.
SAY: At first, all the weights are random, and it guesses badly. So it compares each guess with the brewer's verdict, and nudges every weight a little to be less wrong. That's backpropagation. After thousands of batches, it gets good.

## 6 · Name it
VISUAL: Pill "NEURAL NETWORKS". The full network glows; tiles "images" and "speech". Monty hops.
SAY: That's a neural network, or multi-layer perceptron. Simple neurons, stacked in layers, learning their weights from examples. The same idea, scaled up, powers image and speech recognition.

## 7 · End card
VISUAL: The takeaway line, then Monty and the wordmark.
SAY:
