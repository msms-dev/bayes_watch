# Bayes Watch video style guide

Every concept video follows this guide, so all 223 feel like one series while each explains its own idea.
The look blends three things:

- **3Blue1Brown's approach.** The maths moves. Shapes and equations change smoothly into one another, one idea at a time, and colour always carries meaning. The pictures do the explaining, and the words point at them.
- **Short-form explainer reels.** Vertical, fast to start, captions that follow the voice word by word, tilted 3D-style planes and glowing points.
- **The app's Night Lab look.** Same background, colours, fonts and formula colour code as the app, so a video feels like part of it.

Our videos must look like our own work. Never copy another creator's scenes, characters, layouts or wording.

## Format

- 1080 × 1920 (9:16), 30 fps, H.264 MP4.
- 60 to 90 seconds. About 150 spoken words a minute, so 150 to 230 words.
- One master video per concept. It works in the app and on TikTok and Instagram. A shorter social cut, if needed, drops a middle section and keeps the hook and ending.
- **Safe zones for social apps:** keep anything important out of the top 220 px and the bottom 420 px, and away from the right-hand 140 px, where the platforms put buttons.

## Look

| Element | Value |
|---|---|
| Background | `#0E1116`, with a faint grid (`#1E232C`, 60 px squares) that drifts very slowly |
| Panels | `#161A21`, border `#262C36`, corner radius 24 px |
| Main text | `#E8EAEE` |
| Secondary text | `#9AA3B2` |
| Accent | teal `#2DD4BF` |
| Fonts | IBM Plex Sans (words), JetBrains Mono (numbers, formulas and labels) |

**Colour means something, and it means the same thing in every video and in the app:**

| Colour | Hex | Used for |
|---|---|---|
| Lavender | `#A5B4FC` | the thing being learned or estimated: a weight, a probability, a current value |
| Amber | `#FBBF24` | a setting you choose: learning rate, threshold, k |
| Teal | `#2DD4BF` | slopes, rates and changes |
| Coral | `#FB7185` | operations that give direction (minus, divide), and the "bad" class |
| Green | `#4ADE80` | the "good" class, correct answers |
| White | `#E8EAEE` | everything else |

Data points are small glowing dots (soft outer glow, 25% opacity). Two-class data is always green for good or stayed, and coral for bad or left.

## Layout

- **Title chip** at the top, below the safe zone: concept name in JetBrains Mono, teal, small caps, inside a pill. It stays all the way through.
- **Stage** in the middle 60% of the screen. One main visual at a time.
- **Captions** in the band from 62% to 72% of the height, centred.
  - Show 2 to 5 words at a time, in IBM Plex Sans SemiBold, 54 px.
  - The word being spoken is white, and the rest of the phrase is `#9AA3B2`.
  - Key terms take their colour role. For example, "learning rate" appears in amber.
  - Captions show numbers as digits ("99%"), even when the narration spells them out.
- **End card**, 2.5 s: the takeaway in one line, then the "Bayes Watch" wordmark with "Learn it properly. 5 minutes a concept."

## Motion

- Things change smoothly, never cut. A number becomes a bar. A bar becomes a term in an equation. A dot moves to its group.
- Ease in and out on every move. Moves last 0.4 to 0.8 s.
- At most two things move at once. Hold still for at least 0.5 s after anything appears, so it can be read.
- Equations build term by term, in sync with the narration. Each term appears in its colour, the moment it is named.
- Plane and surface shots use a gentle 3D tilt (about 55° from overhead), with a slow camera drift of 2 to 4° over the shot.
- Highlight with a soft glow or a thin outline that draws itself on. Never flash or shake.

## Story structure

Every script follows these beats. Timings are a guide.

1. **Hook (0 to 4 s).** A surprising fact or a question, spoken over a striking image. No greeting, no "in this video".
2. **Everyday example (4 to 20 s).** A concrete situation with small, friendly numbers.
3. **Build (20 to 55 s).** Show the mechanism step by step. The picture changes as the words say it.
4. **Name it (around 55 to 70 s).** Give the proper term, and build the formula piece by piece in colour. Every symbol is explained the moment it appears.
5. **Payoff (70 to 85 s).** The twist, or the place the idea shows up in real work.
6. **End card (last 2.5 s).**

## Narration

- The voice is **Mark – Natural Conversations** (ElevenLabs voice `UgBBYS2sOqTuMpoF3BR0`), with model `eleven_multilingual_v2`.
- Write the way the app is written (see `docs/voice.md`): example first, then the idea, then the name, then the symbol. Short sentences. Explain every number.
- Speak to "you". Calm, curious and friendly, never hyped.
- Spell out awkward numbers for the voice ("one in a thousand"). Captions convert them back to digits.
- Leave a breath after the hook and before the formula, using a full stop or a new paragraph. Never write stage directions in the narration text.

## Script format

Each script lives in `video/scripts/<concept-id>.md`:

```
---
concept: <concept-id>
title: <title on the chip>
takeaway: <one line for the end card>
captionDigits: { "ninety-nine percent": "99%", ... }
---

## 1 · Hook
VISUAL: what is on screen and how it moves
SAY: the narration for this beat

## 2 · ...
```

`SAY` lines, joined in order, are the full narration. `VISUAL` lines are the animator's brief.

## Production steps

1. Write the script in the format above, following this guide.
2. Generate the narration and word timings: `node scripts/make-voice.mjs <concept-id>`. This needs `ELEVENLABS_API_KEY` set. It writes `video/audio/<id>.mp3` and `video/audio/<id>.words.json`.
3. Write the animation in `video/scenes/<id>.js`, using the shared engine in `video/engine/engine.js`. The engine provides the grid, title chip, captions, glowing dots, arrows, panels, 3D camera, the equation builder and the end card. Time every move to words, using `at('word', afterSeconds)` and `beat(n)`, never with hard-coded seconds.
4. Check a few frames first: `python3 video/engine/render.py <id> stills 2 14 34`. They are saved to `/tmp/stills`.
5. Render the video: `python3 video/engine/render.py <id> video`. It writes `video/out/<id>.mp4`. That folder isn't stored in git, because the videos are hosted separately.
6. Watch it on a phone, then fix and re-render.
