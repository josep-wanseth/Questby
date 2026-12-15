# SideQuest

Turn your to-dos and calendar into side quests in an illustrated town you build yourself.

![The default look, with three characters in the town](journey/sheets/cover.png)

## What it does

- **Quests:** tasks with a date, without one, or daily. Each gives the XP you decide.
- **A town of your own:** create buildings and people, then attach quests to them. Walking somewhere shows what else is on the way.
- **Final bosses:** big goals split into smaller quests, with eight ready-made goals to start from, such as a handstand or a new language.
- **Two ways to add steps:** one box per step, or a single text where every comma is a step.
- **Your own experience:** after writing the steps, choose the XP of each one, or the same for all, and the reward for finishing.
- **Repeating quests:** every day, every 2 days, weekly...
- **Plans:** named lists, with an optional day, of the quests you will do in order; the map draws the route and walks you to the next stop.
- **A clean map:** only the town until you tap a building.
- **A town of tiles:** zoom with the buttons or two fingers, and decorate any free tile with water, sand, snow, paths, trees, mountains, little houses, parks, fences, lamps, benches, penguins, ducks, bunnies and foxes. Streets join every building on their own.
- **Skill trees:** things to learn, unlocked step by step.
- **Free-text input:** "Buy tomorrow at 6pm: milk, bread" fills in the date, place and list.
- **Calendar:** weekly view and `.ics` import.
- **Two languages:** English and Spanish, switchable at any time.
- **Progress:** levels, attributes, streaks, achievements and place mastery.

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

Then go to `http://localhost:8000`. Fonts load from Google Fonts. Your data stays in your browser's local storage.

## Project structure

| Path | Contents |
| --- | --- |
| `index.html`, `style.css`, `app.js` | The app |
| `people.js` | Characters and pets |
| `avatar.js` | Profile avatars and boss monsters |
| `buildings.js` | Buildings |
| `worlds.js` | The tile map, streets, decoration pieces, worlds, seasons and light |
| `theme.js` | Fonts, colours, buttons, markers and icons |
| `i18n.js` | Interface language and the Spanish texts |
| `design/` | Interactive design catalogues; start with `design/art-guide.html` |
| `journey/` | How the design evolved, with screenshots |

All the artwork is SVG drawn in plain JavaScript, with no dependencies.

## Status

Working prototype. Next steps: testing on real phones and packaging it as an installable app.
