// Rhyme Rush rules, as a pure state machine with no DOM: a round is 60 seconds
// of typing words that rhyme with the seed word. A hit scores 10 points plus one
// per letter, a streak of 3 or more doubles the hit, and a miss breaks the streak.
// Three rounds make a game; the seed of each round comes from a different family.
import { FAMILIES, rhymesWith } from './words.js';

export const ROUND_SECONDS = 60;
export const ROUND_COUNT = 3;
export const BASE_POINTS = 10;
export const STREAK_DOUBLE_AT = 3;

/** Pick `count` different seeds from the families, in `seed` order (seed 1 = LIGHT, DAY, STAR). */
export function pickSeeds(count, seed = 1) {
  const order = [...FAMILIES.keys()];
  // A tiny deterministic shuffle so seed 1 always opens LIGHT, DAY, STAR.
  let state = seed * 2654435761;
  const next = () => {
    state = (state * 1103515245 + 12345) & 0x7fffffff;
    return state / 0x7fffffff;
  };
  for (let i = order.length - 1; i > 0; i -= 1) {
    const j = Math.floor(next() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  if (seed === 1) return ['LIGHT', 'DAY', 'STAR'].slice(0, count);
  return order.slice(0, count).map((index) => FAMILIES[index].seed);
}

/** A fresh game: title screen, no round running yet. */
export function createGame(seeds) {
  return {
    screen: 'title',
    seeds: seeds ?? pickSeeds(ROUND_COUNT, 1),
    round: 0,
    seed: '',
    secondsLeft: ROUND_SECONDS,
    found: [],
    score: 0,
    roundScore: 0,
    streak: 0,
    bestStreak: 0,
    totalFound: 0,
    feedback: '',
    feedbackKind: '',
    lastWord: '',
  };
}

/** Start round `round` (0-based) of the game. */
export function startRound(game, round) {
  game.screen = 'play';
  game.round = round;
  game.seed = game.seeds[round];
  game.secondsLeft = ROUND_SECONDS;
  game.found = [];
  game.roundScore = 0;
  game.streak = 0;
  game.feedback = `Round ${round + 1}: rhyme with ${game.seed}!`;
  game.feedbackKind = 'info';
  game.lastWord = '';
  return game;
}

/** Score for a hit word at the current streak (before this hit is counted). */
export function pointsFor(word, streak) {
  const points = BASE_POINTS + word.length;
  return streak + 1 >= STREAK_DOUBLE_AT ? points * 2 : points;
}

/**
 * Submit one typed word. Returns 'hit', 'miss', 'repeat' or 'unknown', and
 * updates score, streak, found words and the feedback line the player reads.
 */
export function submitWord(game, raw) {
  const word = raw.trim().toLowerCase();
  if (game.screen !== 'play' || word === '') return 'empty';
  game.lastWord = word.toUpperCase();
  if (game.found.includes(word)) {
    game.streak = 0;
    game.feedback = `${word.toUpperCase()} already found — try another rhyme!`;
    game.feedbackKind = 'repeat';
    return 'repeat';
  }
  if (!rhymesWith(game.seed, word)) {
    game.streak = 0;
    game.feedback = `${word.toUpperCase()} does not rhyme with ${game.seed} — listen to the ending sound!`;
    game.feedbackKind = 'miss';
    return 'miss';
  }
  const points = pointsFor(word, game.streak);
  game.streak += 1;
  game.bestStreak = Math.max(game.bestStreak, game.streak);
  game.found.push(word);
  game.score += points;
  game.roundScore += points;
  game.totalFound += 1;
  const doubled = game.streak >= STREAK_DOUBLE_AT ? ' — streak x2!' : '';
  game.feedback = `+${points} ${word.toUpperCase()} rhymes with ${game.seed}!${doubled}`;
  game.feedbackKind = 'hit';
  return 'hit';
}

/** Advance the clock; when time runs out the round ends. Returns true on round end. */
export function tick(game, seconds) {
  if (game.screen !== 'play') return false;
  game.secondsLeft = Math.max(0, game.secondsLeft - seconds);
  if (game.secondsLeft <= 0) {
    game.screen = game.round + 1 >= ROUND_COUNT ? 'over' : 'roundEnd';
    return true;
  }
  return false;
}

/** Move on after a round-end screen: next round, or the game-over screen. */
export function advance(game) {
  if (game.screen === 'roundEnd') return startRound(game, game.round + 1);
  return game;
}

/** Words of the current seed the player has not found yet. */
export function remainingWords(game) {
  const family = FAMILIES.find((entry) => entry.seed === game.seed);
  if (family === undefined) return [];
  return family.words.filter((word) => word !== game.seed.toLowerCase() && !game.found.includes(word));
}
