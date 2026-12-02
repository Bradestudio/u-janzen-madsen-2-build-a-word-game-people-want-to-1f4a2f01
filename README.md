# Rhyme Rush

A small, complete, original browser word game for make.fun's "Build a Word Game
People Want to Play" bounty.

## The twist

Most word games are about spelling. Rhyme Rush is about **sound**: you score by
typing words that *rhyme* with the seed word. DAY rhymes with SPRAY but not with
DAISY — only the ending sound counts.

## How to play

1. Each round shows one seed word (LIGHT, DAY, STAR, …).
2. Type a word that rhymes with it and press **Enter** or click **Submit**.
3. A rhyme scores **10 + its letters**. Three hits in a row **double** every hit
   after that. A word that does not rhyme, or one you already found, breaks the
   streak.
4. Three rounds of **60 seconds**. Most points wins.

## Controls

- Keyboard: type the word, **Enter** to submit.
- Mouse: Start, Submit, Next round, Play again buttons.

## Files

- `game/index.html` — the page and its four screens (title, play, round end,
  game over).
- `game/src/words.js` — the six hand-picked rhyme families.
- `game/src/game.js` — the rules as a pure state machine (rounds, scoring,
  streaks).
- `game/src/render.js` — DOM rendering of every screen.
- `game/src/main.js` — buttons, keyboard, the 60-second clock, `?shot=` scenes.
- `game/src/shots.js` — the screenshot scenes: they play the real rules forward
  with an autopilot, so each frame is a real game.
- `game/src/style.css` — warm paper, ink and one loud red.
- `main.ts` — the hand-in: copies `game/` and `screenshots/` to `/output` and
  writes `dossier.json` with the kit's `buildDossier`.

Play locally: `node serve.ts`, then open http://localhost:8080. Screenshots:
open `?shot=start|play|end&seed=1` (see `shots.json`).
