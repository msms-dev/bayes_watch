---
concept: transformers
title: Transformers
takeaway: Attention lets every word look at every other word, and borrow meaning from the ones that matter.
---

## 1 · Hook
VISUAL: Pill "TRANSFORMERS". Words in a sentence with arcs between them. Monty pops in beside "The furniture shop · support desk". A message types in.
SAY: How does an AI work out what a word means from the words around it? Monty's helping a furniture shop's support desk. A customer writes: The sofa arrived with the cushion, but it was torn.

## 2 · Which "it"?
VISUAL: Pill "WHICH IT?". "it" glows; question arrows to "sofa" and "cushion".
SAY: What does it mean here? The sofa, or the cushion? You can tell from context. But a computer has to look back and decide.

## 3 · Attention
VISUAL: Pill "ATTENTION". From "it", arcs to every word with thickness by score: cushion thickest, sofa medium, others faint. A score bar per word.
SAY: That's what attention does. Every word asks every other word, how relevant are you to me? It scores each one. Here, it looks hardest at cushion, and a bit at sofa.

## 4 · Blend
VISUAL: Pill "BLEND". Colour flows along the arcs into "it": mostly cushion's peach, some sofa's lavender. Then every word sends arcs at once.
SAY: Then it blends in meaning from the words it paid attention to. So it now carries some cushion inside it. Every word does this at once, in parallel.

## 5 · Layers
VISUAL: Pill "LAYERS". The sentence repeats in stacked rows; early rows have short arcs between neighbours, later rows long arcs. A "complaint: damage" tag appears at the top.
SAY: A transformer stacks many layers of attention. Early layers link nearby words. Later ones pick up the bigger picture, like the fact this is a complaint about damage.

## 6 · Use it
VISUAL: Pill "USE IT". Tiles "sort messages", "spot complaints", "draft replies". "GPT" with the T highlighted. Monty hops.
SAY: So the support desk can sort messages, spot complaints, and draft replies. And the same design, the transformer, is the T in GPT.

## 7 · End card
VISUAL: The takeaway line, then Monty and the wordmark.
SAY:
