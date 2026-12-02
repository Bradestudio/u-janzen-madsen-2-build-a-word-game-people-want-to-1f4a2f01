// The screenshot scenes behind ?shot=start|play|end. Each one plays the real
// rules forward from a fresh game, steered by a simple autopilot that types real
// rhymes (and one wrong word, so the feedback line shows a miss), so every frame
// is what a short game really looks like and the same seed always gives the
// same frame.
import { createGame, startRound, submitWord, tick } from './game.js';
import { familyWords } from './words.js';

/** The autopilot's words for a round: one wrong word first, then real rhymes, so the feedback line ends on a hit. */
function playRound(game, words, secondsToSpend) {
  submitWord(game, 'banana');
  for (const word of words) submitWord(game, word);
  tick(game, secondsToSpend);
}

/**
 * Set `game` to the named scene (start, play or end; any other name is start)
 * and return it, ready to render.
 */
export function stageShot(name, seed) {
  const game = createGame(['LIGHT', 'DAY', 'STAR']);
  if (name !== 'play' && name !== 'end') return game;
  startRound(game, 0);
  const first = familyWords('LIGHT').filter((word) => word !== 'light').slice(0, 5);
  playRound(game, first, 23);
  if (name === 'play') return game;
  tick(game, 60);
  startRound(game, 1);
  const second = familyWords('DAY').filter((word) => word !== 'day').slice(0, 4);
  playRound(game, second, 60);
  tick(game, 60);
  startRound(game, 2);
  const third = familyWords('STAR').filter((word) => word !== 'star').slice(0, 6);
  playRound(game, third, 60);
  tick(game, 60);
  return game;
}
