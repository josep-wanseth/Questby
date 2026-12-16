# SideQuest

Turn your to-dos and calendar into side quests in an illustrated town you build yourself.

![The default look, with three characters in the town](journey/sheets/cover.png)

## What it does

- **Quests:** tasks with a date, without one, or daily. Each gives the XP you decide.
- **A town of your own:** create buildings and people, then attach quests to them. Walking somewhere shows what else is on the way.
- **Final bosses:** big goals split into smaller quests, with eight ready-made goals to start from, such as a handstand or a new language.
- **Two ways to add steps:** one box per step, or a single text where every comma is a step.
- **Your own experience:** after writing the steps, choose the XP of each one, or the same for all, and the reward for finishing.
- **Repeating quests:** every few days, or on the days of the week you choose, at a time.
- **Works without internet:** after the first visit the app keeps a copy of itself, so it opens and saves offline; with an account, changes go up when the connection is back.
- **Map size:** 36, 48 or 60 plots. A smaller map runs better on slow phones; it can only be made smaller if every building still fits.
- **Deadlines and reminders:** quests have the day you want to do them and, apart, an optional deadline; bosses and plans can have a deadline too. Choose one or more reminders before each: at the time, 10 or 30 minutes, an hour, one or two days, or a week.
- **Plans:** named lists, with an optional day, of the quests you will do in order; the map draws the route and walks you to the next stop.
- **A clean map:** only the town until you tap a building.
- **A town of tiles:** zoom with the buttons or two fingers, and decorate any free tile with water, sand, snow, paths, trees, mountains, little houses, parks, fences, lamps, benches, penguins, ducks, bunnies and foxes. Streets join every building on their own.
- **What you learn:** mark a boss or a quest as something you are learning. While you work on it, it shows under «Learning now»; when you finish, it goes to «What I have learned» in Character, with its date and the boss you beat.
- **Free-text input:** "Buy tomorrow at 6pm: milk, bread" fills in the date, place and list.
- **Calendar:** weekly view and `.ics` import.
- **Two languages:** English and Spanish, switchable at any time.
- **Attributes:** start with five bars (body, mind, social, creativity, practical life) and rename, recolour, delete or add your own. Each quest or boss raises up to three, with its XP split equally or by the percentages you choose.
- **Progress:** levels, streaks, achievements and place mastery, on a Character screen with your character on stage. Settings have their own page.
- **Accounts:** sign in with Google or with email and password to keep your game in the cloud and open it on any device, or play without an account in this browser only. Log out and delete the account from Settings.
- **Clear notices:** before signing in, a screen explains what is saved where with Google, with email and without an account, and that the app is in testing. Parts that are not built yet show «Coming soon» with what is missing.

## Make it yours

A short tutorial sets the look the first time you open the app, and everything can be changed later.

| Part | Options |
| --- | --- |
| Characters | 8 ready-made in 4 drawing styles, plus an editor for body, face, hair and clothes |
| Skin | 5 natural and 9 fantasy colours |
| Avatar | 16 images or your own photo, with frames, borders and backgrounds |
| Buildings | 15 models in 5 styles |
| Worlds | 4 map styles, 4 seasons and 3 lights, over the same tiles |
| Interface | 9 fonts, 6 colour themes, 4 button shapes, 4 map markers and 3 icon sets |

## Run it

There is nothing to install or build. Open `index.html` in a browser, or serve the folder:

```
python -m http.server 8000
```

Then go to `http://localhost:8000`. Fonts load from Google Fonts. Without an account, your data stays in your browser's local storage.

## Accounts and cloud saves

Accounts use [Firebase](https://firebase.google.com) on its free plan. To turn them on:

1. Create a Firebase project and add a web app to it.
2. Paste its `firebaseConfig` into `firebase-config.js`.
3. In Authentication, enable the Google and Email/Password providers, and add the site's domain to the authorised domains.
4. Create a Firestore database and publish the rules in `firestore.rules`, so each player can only read and write their own game.

Each game is stored at `users/{user id}` as the same text the browser keeps locally.

## Reminders

While the app is open, reminders show as notifications (or inside the app). To get them with the app closed:

1. In Firebase, go to Project settings → Cloud Messaging → Web Push certificates, generate a key pair and paste the public key into `FIREBASE_VAPID` in `firebase-config.js`.
2. In Project settings → Service accounts, generate a private key. In the GitHub repository, go to Settings → Secrets and variables → Actions and save its whole content as a secret called `FIREBASE_SERVICE_ACCOUNT`. Never commit this file.

Every 10 minutes, `.github/workflows/reminders.yml` runs `tools/send-reminders.mjs`, which sends the reminders that are due to each player's devices. GitHub pauses scheduled workflows after 60 days without changes in the repository; it sends an email and they can be turned back on with one click. On iPhone, notifications only work after adding the web to the home screen.

## Project structure

| Path | Contents |
| --- | --- |
| `index.html`, `style.css`, `app.js` | The app |
| `people.js` | Characters and pets |
| `avatar.js` | Profile avatars |
| `bosses.js` | Boss monsters: five shapes, 15 themes, colours and sizes |
| `buildings.js` | Buildings |
| `worlds.js` | The tile map, streets, decoration pieces, worlds, seasons and light |
| `theme.js` | Fonts, colours, buttons, markers and icons |
| `i18n.js` | Interface language and the Spanish texts |
| `cloud.js`, `firebase-config.js`, `firestore.rules` | Accounts and cloud saves |
| `sw.js` | Copy of the app for offline use, and reminders that arrive with the app closed |
| `manifest.json`, `tools/`, `.github/workflows/` | Reminders that arrive with the app closed |
| `design/` | Interactive design catalogues; start with `design/art-guide.html` |
| `journey/` | How the design evolved, with screenshots |

All the artwork is SVG drawn in plain JavaScript, with no dependencies.

## Status

Working prototype. Next steps: testing on real phones and packaging it as an installable app.
