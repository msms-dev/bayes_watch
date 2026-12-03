# Bayes Watch: build progress

## Done

- [x] Expo SDK 58 project, Expo Router, Night Lab design tokens, fonts (IBM Plex Sans, JetBrains Mono)
- [x] Learning engine: spaced repetition (Again 10 min / Hard 1 day / Good 3 days / Easy 7 days, growing intervals), memory strength decay, streaks, recall accuracy
- [x] Progress saved on the phone (AsyncStorage), with safe migration
- [x] Full syllabus as data: 223 concepts in 20 sections, with prerequisite links for the Atlas
- [x] Every concept: See it page, 2 auto-generated recall cards, Gym reviews, Atlas node
- [x] Screens: Home, Atlas, Gym, Case Files, Me (with settings), concept overview, See it, Try it, Play with it, Prove it, Lock it in, layer pages, case chapters
- [x] Full walkthroughs: Layer 0 (all 9), Layer 1 (all 9), Layer 2 (25 of 46, including all the core Bayes concepts), gradient descent
- [x] 25 interactive playgrounds
- [x] 4 complete case files: hit show (5 chapters), Bayesian trailer test (3), rare-disease test (3), Monty Hall (2)
- [x] Tests: engine maths and content integrity (`npm test`)
- [x] README with Mac and iPhone setup

## Next

- [ ] Full walkthroughs: Layer 3 (statistical inference)
- [ ] Full walkthroughs: Layer 5 (core ML) and Layer 7 (evaluation)
- [ ] Full walkthroughs: Layer 4 (linear algebra and calculus)
- [ ] More case files (the "coming soon" list in `src/content/cases.ts`)
- [ ] Animated formula build-ups (the "Play build-up" idea from the designs)
- [ ] Evening reminder notification (needs `expo-notifications`)
- [ ] Your-work case files

## Content to spot-check

All explanations, formulas, worked answers and quiz answers were written for this build. Numeric answers were checked by running the maths, but please flag anything that reads wrong. The newest content is listed at the top of each `src/content/concepts/*.ts` file's git history.

## Known limitations

- Tested here as a web build in a phone-sized browser, plus TypeScript and unit tests. The first run on a real iPhone is the first device test.
- The Home "from your work" prompt is fixed to cross-validation for now.
