# Bayes Watch: build progress

## Done

- [x] Expo SDK 58 project, Expo Router, Night Lab design tokens, fonts (IBM Plex Sans, JetBrains Mono)
- [x] Learning engine: spaced repetition (Again 10 min / Hard 1 day / Good 3 days / Easy 7 days, growing intervals), memory strength decay, streaks, recall accuracy
- [x] Progress saved on the phone (AsyncStorage), with safe migration
- [x] Full syllabus as data: 223 concepts in 20 sections, with prerequisite links for the Atlas
- [x] Every concept: See it page, 2 auto-generated recall cards, Gym reviews, Atlas node
- [x] Screens: Home, Atlas, Gym, Case Files, Me (with settings), concept overview, See it, Try it, Play with it, Prove it, Lock it in, layer pages, case chapters
- [x] **All 223 concepts have full walkthroughs** (plain English, formula with tappable parts and animated build-up, use it when / watch out / not the right tool, recall cards, explain-it-back), 168 with a worked "Try it", 146 with a tappable formula, all 223 with a drawn picture, every one with an interactive playground (32 hand-built, 145 formula labs in `src/playgrounds/labs/`) and a Prove it section
- [x] 32 interactive playgrounds
- [x] 15 complete case files: hit show (5 chapters), Bayesian trailer test (3), new-release forecast (4), finale churn (2), watch time vs satisfaction (2), weekly forecasts by title/genre/country (3), rare-disease test (3), Monty Hall (2), Berkeley admissions (2), bomber armour (2), Google Flu Trends (3), plus the Netflix Prize (3), Spotify's shuffle (2), the 1936 Literary Digest poll (3) and an artwork-bandit scenario (3)
- [x] Answer options are shuffled (fixed order per question), so the right answer isn’t always in the same place
- [x] Daily reminder notification (Me → settings; local notification, not yet tested on a device)
- [x] Settings: daily goal, start at See it / Try it, Prove it by default, code appendix (Python / SQL / both), reduce motion, reset
- [x] Tests: engine maths and content integrity (`npm test`); end-to-end click-through checked in a phone-sized browser
- [x] README with Mac and iPhone setup

### Full walkthroughs by section

| Section | Full / total |
| --- | --- |
| 0 Maths foundations | 9 / 9 |
| 1 Describing data | 9 / 9 |
| 2A Probability foundations | 8 / 8 |
| 2B Bayesian reasoning | 14 / 14 |
| 2C Distributions | 17 / 17 |
| 2D Limits, simulation, information | 7 / 7 |
| 3 Inference | 12 / 12 |
| 4A Linear algebra | 9 / 9 |
| 4B Calculus | 6 / 6 |
| 5 Core ML | 11 / 11 |
| 6 Supervised models | 11 / 11 |
| 7 Evaluation | 12 / 12 |
| 8 Unsupervised | 9 / 9 |
| 9 Neural networks | 12 / 12 |
| 10A Causal inference | 16 / 16 |
| 10B Forecasting | 19 / 19 |
| 10C Specialist | 7 / 7 |
| 11 Practitioner judgement | 10 / 10 |
| 12 ML engineering | 13 / 13 |
| 13 Agentic AI | 12 / 12 |

Walkthroughs added later (sections 8–13 and the second half of 2–7) are compact: plain English, use it when, watch out, not the right tool, one scenario card plus explain-it-back. Earlier ones also have formulas and worked Try it steps.

## Next

- [ ] Formulas for the remaining concepts are mostly conceptual ones (ML engineering, agents, problem framing) where a formula would be forced; add only where one genuinely helps
- [x] Every concept opens with a drawn picture (`src/components/drawn*.tsx`; concepts that share a playground share its picture unless they have their own)

## Content to spot-check

All explanations, formulas, worked answers and quiz answers were written for this build. Numeric answers were checked by running the maths, but please flag anything that reads wrong.

## Known limitations

- Tested as a web build in a phone-sized browser, plus TypeScript and unit tests. The first run on a real iPhone is the first device test.
- Sliders use `@react-native-community/slider`, which is included in Expo Go.
