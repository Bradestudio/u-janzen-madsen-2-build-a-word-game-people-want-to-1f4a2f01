// Rhyme Rush bootstrap: wires the buttons and keyboard to the state machine,
// runs the 60-second clock, and stages a screenshot scene when the page opens
// with ?shot=start|play|end.
import { advance, createGame, startRound, submitWord, tick } from './game.js';
import { render } from './render.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(location.search);
const shot = params.get('shot');
const seed = Number(params.get('seed') ?? 1) || 1;

let game;
if (shot !== null) {
  game = stageShot(shot, seed);
} else {
  game = createGame();
}

const input = document.getElementById('word-input');
const submitButton = document.getElementById('submit-word');

function play() {
  startRound(game, 0);
  render(game);
  input.value = '';
  input.focus();
}

function submit() {
  if (game.screen !== 'play') return;
  submitWord(game, input.value);
  input.value = '';
  render(game);
  input.focus();
}

document.getElementById('start-button').addEventListener('click', play);
document.getElementById('how-button').addEventListener('click', () => {
  document.getElementById('how-panel').hidden = false;
});
document.getElementById('how-close').addEventListener('click', () => {
  document.getElementById('how-panel').hidden = true;
});
submitButton.addEventListener('click', submit);
input.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') submit();
});
document.getElementById('next-round').addEventListener('click', () => {
  advance(game);
  render(game);
  input.value = '';
  input.focus();
});
document.getElementById('again-button').addEventListener('click', () => {
  game = createGame();
  play();
});

render(game);

// The clock: one tick a second while a round runs. Screenshot scenes freeze
// it, so the staged frame never moves.
if (shot === null) {
  setInterval(() => {
    if (tick(game, 1)) render(game);
    else if (game.screen === 'play') render(game);
  }, 1000);
}
