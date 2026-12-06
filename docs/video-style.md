# Bayes Watch video style guide

Every concept video follows this guide, so all 223 feel like one series while each explains its own idea.
The look blends three things:

- **3Blue1Brown's approach.** The maths moves. Shapes and equations change smoothly into one another, one idea at a time, and colour always carries meaning. The pictures do the explaining, and the words point at them.
- **Short-form explainer reels.** Vertical, fast to start, captions that follow the voice word by word, tilted 3D-style planes and glowing points.
- **The app's Night Lab look.** Same background, colours, fonts and formula colour code as the app, so a video feels like part of it.

Story structure follows short explainer reels: a bold hook question, why it matters, straight into the example data, the worked example with real numbers, then the scale-up. Our videos must look like our own work. Never copy another creator's scenes, characters, layouts or wording.

## Format

- 1080 × 1920 (9:16), 30 fps, H.264 MP4.
- 80 to 92 seconds.
- One master video per concept. It works in the app and on TikTok and Instagram. A shorter social cut, if needed, drops a middle section and keeps the hook and ending.
- **Safe zones for social apps:** keep anything important out of the top 220 px and the bottom 420 px. The platforms' like and share buttons sit on the right, low down, so keep the lower right clear too.
- **Centre everything on x = 540.** The stage runs from y ≈ 340 to 1180.

## Look

The videos and the app share the **Pastel Lab** theme: a warm paper background, white cards with soft shadows, and pastel fills.

| Element | Value |
|---|---|
| Background | `#F4F2EC`, with faint grid-paper squares (`#E7E3D9`, 54 px) |
| Cards | `#FFFFFF`, border `#E4DFD4`, radius 24, soft shadow |
| Text | `#1F2427`, secondary `#7A776F` |
| Fonts | IBM Plex Sans (words), JetBrains Mono (numbers and labels) |

| Colour | Fill | Deep (text and strokes) | Used for |
|---|---|---|---|
| Teal | `#8AC6C0` | `#3F9C94` | section pills, tree branches, the winning answer, slopes |
| Blue | `#AECCE4` | `#4F7FA3` | neutral word tiles and labels |
| Salmon | `#EAA296` | `#C9695B` | the "bad" class (left, cancel), operations |
| Peach | `#F0BA90` | `#C97A3C` | settings you choose, score bars |
| Lavender | `#C0B4DE` | `#7466B8` | what's learned or estimated, named ideas (such as "Gini impurity") |
| Green | `#C4E4CD` | `#4E9A68` | the "good" class (stayed), correct answers |

The building blocks are word tiles (pastel fill with a darker bottom edge), white question cards with a thick teal outline, thick teal branches, bar columns with numbers, dials, meters and stacked cards.

## Layout

- **Section pill** at the top, below the safe zone: a teal-tinted pill that names the current part ("THE FIRST QUESTION", "GINI IMPURITY"), and changes at each beat.
- **Stage** in the middle 60% of the screen. One main visual at a time.
- **Captions** in the band from 62% to 72% of the height, centred.
  - Show 2 to 5 words at a time, in IBM Plex Sans SemiBold, 54 px.
  - The word being spoken is dark ink, and the rest of the phrase is faded.
  - Key terms take their colour role. For example, "learning rate" appears in amber.
- **End card**, 2.5 s: the takeaway in one line, then the "Bayes Watch" wordmark. No tagline.

## Size

The visuals should fill the stage. On a phone, small things get lost.

- Dots have a radius of 13 to 18 px, labels are 34 to 42 px, and card text is 36 to 42 px. Headline terms are 60 px or more.
- Captions stay at 56 px. Don't make them bigger, because the visuals should be the focus.

## Motion

Be creative. Every beat should have movement that shows the idea, in the spirit of 3Blue1Brown. The engine's tools for this are:

- **Pop in.** Things spring into place with a slight overshoot (`back` easing): cards, rings, chips, gauges.
- **Draw on.** Borders, branches, ticks, crosses and arrows draw themselves (`strokeOn`). Card text types in as it's spoken.
- **Flow.** Crowds of dots travel along curves (`quad`), each starting a little after the last, and regroup into new shapes.
- **Waves.** Reveal colour or labels as a wave sweeping across a crowd, rather than all at once.
- **Camera.** Start close on the hook object and pull back. Push in a little on a key moment, and follow a moving object (`SCENE.camera`).
- **Physical metaphors.** Show the story's objects behaving: a box shaking open, a coin flipping, a gauge needle swinging, bars racing, a tree sprouting twigs, votes flying into a ballot.
- **Counters.** Numbers tick up to their value.
- **Bursts and glows.** A small particle burst or glow pulse marks the payoff moment.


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

- The voice is **Mark – Natural Conversations** (ElevenLabs voice `UgBBYS2sOqTuMpoF3BR0`), with model `eleven_multilingual_v2` at speed 1.05.
- Each beat is recorded separately, with its neighbours sent as context, then joined with 0.5 s of real silence. Never use pause tags or big speed changes: they cause small repeats and skips in the voice.
- **Tell it as a story, starring Monty.** Monty (the app's guide) is the only named character. In each video he helps a different everyday business with a real problem: "Monty's helping a bakery predict how many croissants to bake…". Use everyday businesses (bakeries, gyms, plant shops), not streaming. Businesses stay unnamed, and extra people appear only by role when the story needs them. Each beat follows from the last ("So Monty tries…", "There's just one catch…"). The idea arrives as the answer to the problem. Draw Monty on screen with `E.monty()` in the hook and at the payoff.
- **Sound like a curious friend, in the spirit of 3Blue1Brown.** Use "let's", "here's a lovely trick", "and look at that", and questions the viewer would ask. Admit when something is surprising. Never sound like an advert or a lecture.
- Go light on the maths. Name the idea, and show at most one simple formula or score. The picture does the work.
- Write the way the app is written (see `docs/voice.md`): example first, then the idea, then the name. Short sentences. Explain every number.
- Write numbers as digits only where the voice reads them correctly ("100", "3 months"). Otherwise use words ("fifty-fifty", "a half").
- Never write stage directions in the narration text.
- Aim for about 250 words, which comes to about 90 to 95 seconds with this voice.

## Script format

Each script lives in `video/scripts/<concept-id>.md`:

```
---
concept: <concept-id>
title: <title on the chip>
takeaway: <one line for the end card>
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
