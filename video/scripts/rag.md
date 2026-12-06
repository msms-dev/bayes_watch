---
concept: rag
title: Retrieval augmented generation
takeaway: Retrieve the facts, add them to the prompt, then generate.
---

## 1 · Hook
VISUAL: Pill "RAG". A chatbot bubble with a made-up answer gets a salmon cross; a stack of documents slides in beside it. Monty pops in beside "The hardware store".
SAY: How do you stop a chatbot making things up about your own business? Monty's helping a hardware store build a chatbot for its customers.

## 2 · The guess
VISUAL: Pill "THE GUESS". Question bubble "What's the warranty on the Turbo 500 drill?". The model answers "2 years" with a salmon cross; the true "3 years" appears faintly.
SAY: A customer asks: what's the warranty on the Turbo 500 drill? A plain language model has never seen the store's manuals. So it guesses. Two years, it says. The real answer is three.

## 3 · Retrieve
VISUAL: Pill "1 · RETRIEVE". A shelf of document cards (manuals, warranty policy, product pages); a search beam scans them and pulls out "Turbo 500 · warranty".
SAY: So Monty adds a step. First, search the store's own documents for the parts most relevant to the question. The manuals, the warranty policy, the product pages. It finds the warranty page for the Turbo 500.

## 4 · Augment
VISUAL: Pill "2 · AUGMENT". The found passage slides into a prompt card above the question, with "Answer using only this:".
SAY: Then paste those passages into the prompt, right alongside the question. Answer using only this information.

## 5 · Generate
VISUAL: Pill "3 · GENERATE". The reply types in: "3 years, parts and labour", with a source chip "warranty page".
SAY: Now the model writes its reply from the real text. Three years, parts and labour. And it can show where the answer came from.

## 6 · Name it
VISUAL: Pill "RAG". "retrieve → augment → generate". A document updates; "no retraining". Monty hops.
SAY: That's retrieval augmented generation. Retrieve the facts, add them to the prompt, then generate. When the manuals change, you just update the documents. No retraining needed.

## 7 · End card
VISUAL: The takeaway line, then Monty and the wordmark.
SAY:
