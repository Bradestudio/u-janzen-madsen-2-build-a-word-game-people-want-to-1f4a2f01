// Rhyme Rush screen rendering: one DOM update per game state, so every screen
// (title, play, round end, game over) reads at a glance when shrunk to a
// screenshot. No canvas: the words themselves are the picture.
import { ROUND_COUNT, remainingWords } from './game.js';
import { familyWords } from './words.js';

const $ = (id) => document.getElementById(id);

function show(id) {
  for (const screen of ['screen-title', 'screen-play', 'screen-round-end', 'screen-over']) {
    $(screen).hidden = screen !== id;
  }
}

function timerClass(secondsLeft) {
  if (secondsLeft <= 10) return 'timer danger';
  if (secondsLeft <= 20) return 'timer warn';
  return 'timer';
}

/** Render the whole game state into the page. */
export function render(game) {
  if (game.screen === 'title') {
    show('screen-title');
    return;
  }
  if (game.screen === 'play') {
    show('screen-play');
    $('seed-word').textContent = game.seed;
    $('round-label').textContent = `Round ${game.round + 1} of ${ROUND_COUNT}`;
    const timer = $('timer');
    timer.textContent = `⏱ ${Math.ceil(game.secondsLeft)}s`;
    timer.className = timerClass(game.secondsLeft);
    $('score').textContent = `Score ${game.score}`;
    $('round-score').textContent = `Round +${game.roundScore}`;
    const streak = $('streak');
    streak.textContent = game.streak >= 2 ? `🔥 Streak x${game.streak}` : 'Streak —';
    streak.className = game.streak >= 3 ? 'streak hot' : 'streak';
    const feedback = $('feedback');
    feedback.textContent = game.feedback;
    feedback.className = `feedback ${game.feedbackKind}`;
    const found = $('found-words');
    found.innerHTML = '';
    for (const word of game.found) {
      const chip = document.createElement('span');
      chip.className = 'chip found';
      chip.textContent = word.toUpperCase();
      found.appendChild(chip);
    }
    for (const word of remainingWords(game).slice(0, 4)) {
      const chip = document.createElement('span');
      chip.className = 'chip hint';
      chip.textContent = `${word[0].toUpperCase()}${'_'.repeat(word.length - 1)}`;
      found.appendChild(chip);
    }
    $('found-count').textContent = `${game.found.length} rhymes found · ${familyWords(game.seed).length - 1} possible`;
    return;
  }
  if (game.screen === 'roundEnd') {
    show('screen-round-end');
    $('round-end-title').textContent = `Round ${game.round + 1} done!`;
    $('round-end-words').textContent = `You found ${game.found.length} rhymes for ${game.seed} — ${game.found.map((w) => w.toUpperCase()).join(', ') || 'none yet'}.`;
    $('round-end-score').textContent = `Round score +${game.roundScore} · Total ${game.score}`;
    return;
  }
  show('screen-over');
  $('final-score').textContent = `${game.score}`;
  $('final-words').textContent = `${game.totalFound} rhymes found in ${ROUND_COUNT} rounds · best streak ${game.bestStreak}`;
  $('final-seeds').textContent = `Seeds: ${game.seeds.join(' · ')}`;
}
