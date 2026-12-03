# Bayes Watch

A phone app for mastering data science, machine learning and the maths behind them: visually, with real-life examples, and with spaced repetition so it sticks.

Built with Expo (React Native) and TypeScript. Everything is stored on your phone. There are no accounts and no servers.

## Run it on your iPhone (Mac, first time)

You need your Mac and your iPhone on the same Wi-Fi network.

1. **Install Node.js on your Mac.** Download the LTS installer from [nodejs.org](https://nodejs.org) and run it. Check it worked by opening **Terminal** and typing `node -v`. You should see a version number such as `v22.x`.
2. **Install Expo Go on your iPhone** from the App Store (free).
3. **Get the code.** In Terminal:
   ```bash
   git clone https://github.com/msms-dev/bayes_watch.git
   cd bayes_watch
   npm install
   ```
   If `git` asks to install the Command Line Tools, say yes, then run the commands again.
4. **Start the app:**
   ```bash
   npx expo start
   ```
   A QR code appears in Terminal.
5. **Open it on your phone:** point the iPhone **Camera** at the QR code and tap the banner. It opens in Expo Go. The first load takes up to a minute while the app is sent to your phone.

Keep Terminal open while you use the app. To stop, press `Ctrl + C` in Terminal.

### Next time

```bash
cd bayes_watch
git pull          # get the latest version
npm install       # only needed if packages changed
npx expo start
```

### If something goes wrong

- **Phone can't connect:** run `npx expo start --tunnel` instead (works across networks; it may ask to install a small helper the first time).
- **"Incompatible SDK version" in Expo Go:** update Expo Go from the App Store. This project uses Expo SDK 58.
- **Strange errors after pulling new code:** run `npx expo start --clear`.
- **Want to start your progress again:** Me tab → Reset all progress.

## Use it without your laptop (free)

The steps above load the app live from your Mac, so the Mac has to be on. To put a copy on Expo's servers instead, do this once from the Mac:

1. **Create a free Expo account** at [expo.dev/signup](https://expo.dev/signup).
2. In Terminal, inside the `bayes_watch` folder:

   ```bash
   npm install --global eas-cli
   eas login
   eas update:configure
   eas update --channel main --environment production --message "First version"
   ```

   `eas update:configure` links the project to your account and adds a project ID to `app.json`. Say yes if it offers to install anything. Commit that change (`git commit -am "Link to Expo account" && git push`) so it isn't lost.
3. **On your iPhone,** open Expo Go and sign in with the same Expo account. Then open the link that `eas update` printed (or go to the update on expo.dev and tap **Preview**, then scan the QR code with the Camera). The app opens in Expo Go over mobile data, with no laptop.

Expo Go only opens published projects that belong to your own account, which is fine here.

**When there's new content:** on the Mac, run `git pull`, then `eas update --channel main --environment production --message "New content"` again. Your progress on the phone is kept.

**For a proper app with its own icon** that works fully offline, you need a paid Apple Developer account, then an EAS build installed through TestFlight. See "Later: the App Store" below.

## What's in the app

| Tab | What it does |
| --- | --- |
| **Home** | Today's session (reviews due, the concept you're on, what's next, a case file), search, fading concepts and progress by band. |
| **Atlas** | All 223 concepts across 20 layer sections, coloured by mastered / learning / fading / not started. Tap any concept for its links and to open it. |
| **Gym** | Daily spaced-repetition reviews. Your Again / Hard / Good / Easy rating sets when each concept comes back. |
| **Cases** | Real-world stories solved in short chapters (entertainment and classic). |
| **Me** | Streak, recall accuracy, activity, progress by layer, and settings. |

Every concept follows the same path:

1. **See it**: picture, plain English, the formula with tappable labelled parts, use it when, watch out for, not the right tool when.
2. **Try it**: a worked example with small numbers, then your turn with answer checking and specific hints.
3. **Play with it**: an interactive playground. Change the numbers and watch the graph and output respond.
4. **Prove it**: optional full maths.
5. **Lock it in**: recall questions, explain-it-back, then a rating that schedules the next review.

## Project layout

```
src/
  app/            Screens (Expo Router: every file is a route)
    (tabs)/       Home, Atlas, Gym, Cases, Me
    concept/[id]/ Overview, see, try, play, prove, lock
    case/[id].tsx Case file chapters
    layer/[id].tsx A layer's concept list
  components/     Shared UI (Night Lab design system), formula and quiz blocks, visuals
  content/        The syllabus: syllabus.ts (every concept), concepts/*.ts (full walkthroughs),
                  prereqs.ts (the Atlas links), cases.ts (case files)
  engine/         Spaced repetition (srs.ts), app state (state.ts), storage (progress.tsx),
                  maths helpers (maths.ts), selectors
  playgrounds/    Interactive "Play with it" screens
  theme/          Night Lab tokens
tests/            Engine maths and content-integrity tests
```

## Adding or editing content

- **A new concept:** add a row to `src/content/syllabus.ts` under its layer: `[id, title, picture/hook, why it matters]`. It immediately gets a See it page, two auto-generated recall cards and a place on the Atlas.
- **A full walkthrough:** add an entry with the same id in `src/content/concepts/*.ts` (see `calculus.ts` for gradient descent as a complete example).
- **Prerequisite links:** `src/content/prereqs.ts`.
- Run `npm test` afterwards. The content tests catch broken links, bad answer indexes and duplicate options.

## Developer commands

```bash
npm test             # engine + content tests
npm run typecheck    # TypeScript
npx expo start       # dev server
```

## Later: the App Store

The app is structured to ship as-is. When you're ready you'll need an Apple Developer account (paid yearly), then `npx eas-cli@latest build -p ios` and `npx eas-cli@latest submit -p ios`. The bundle identifier is set in `app.json` (`dev.msms.bayeswatch`); change it before your first build if you'd like a different one.
