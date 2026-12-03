// main.js — game state machine for Word Morph: Ladder Rush.
// Start -> 3 rounds -> settle -> restart. Keyboard and mouse playable.

import { ROUNDS, isValidWord } from "./words.js";
import { validateMove, scoreRound, gradeFor } from "./ladder.js";
import { renderWordTiles, renderChain, showFeedback, formatTime, setHidden } from "./ui.js";

const state = {
  phase: "howto", // howto | playing | roundDone | gameOver
  roundIndex: 0,
  currentWord: "",
  chain: [],
  steps: 0,
  score: 0,
  roundScores: [],
  seconds: 0,
  timerId: null,
  hintsUsed: 0
};

const el = {};
function cacheElements() {
  el.howto = document.getElementById("howto-screen");
  el.game = document.getElementById("game-screen");
  el.over = document.getElementById("gameover-screen");
  el.startBtn = document.getElementById("start-btn");
  el.restartBtn = document.getElementById("restart-btn");
  el.nextBtn = document.getElementById("next-btn");
  el.submitBtn = document.getElementById("submit-btn");
  el.hintBtn = document.getElementById("hint-btn");
  el.guessInput = document.getElementById("guess-input");
  el.feedback = document.getElementById("feedback");
  el.currentTiles = document.getElementById("current-tiles");
  el.targetTiles = document.getElementById("target-tiles");
  el.chainBox = document.getElementById("chain-box");
  el.roundLabel = document.getElementById("round-label");
  el.scoreLabel = document.getElementById("score-label");
  el.timerLabel = document.getElementById("timer-label");
  el.stepsLabel = document.getElementById("steps-label");
  el.parLabel = document.getElementById("par-label");
  el.finalScore = document.getElementById("final-score");
  el.finalGrade = document.getElementById("final-grade");
  el.roundSummary = document.getElementById("round-summary");
}

function startTimer() {
  stopTimer();
  state.seconds = 0;
  state.timerId = setInterval(() => {
    state.seconds++;
    if (el.timerLabel) el.timerLabel.textContent = formatTime(state.seconds);
  }, 1000);
}

function stopTimer() {
  if (state.timerId) {
    clearInterval(state.timerId);
    state.timerId = null;
  }
}

function startGame() {
  state.phase = "playing";
  state.roundIndex = 0;
  state.score = 0;
  state.roundScores = [];
  setHidden(el.howto, true);
  setHidden(el.over, true);
  setHidden(el.game, false);
  loadRound(0);
}

function loadRound(index) {
  state.roundIndex = index;
  const round = ROUNDS[index];
  state.currentWord = round.start;
  state.chain = [round.start];
  state.steps = 0;
  state.hintsUsed = 0;
  el.roundLabel.textContent = "Round " + round.id + " of " + ROUNDS.length;
  el.parLabel.textContent = "Par: " + round.par + " steps";
  el.scoreLabel.textContent = "Score: " + state.score;
  renderWordTiles(el.currentTiles, round.start, -1);
  renderWordTiles(el.targetTiles, round.target, -1);
  renderChain(el.chainBox, state.chain);
  updateStepsLabel();
  showFeedback(el.feedback, "Change ONE letter to make a new word. Reach " + round.target + "!", false);
  el.guessInput.value = "";
  el.guessInput.disabled = false;
  el.submitBtn.disabled = false;
  el.guessInput.focus();
  startTimer();
}

function updateStepsLabel() {
  el.stepsLabel.textContent = "Steps: " + state.steps;
}

function submitGuess() {
  if (state.phase !== "playing") return;
  const guess = el.guessInput.value.toUpperCase().trim();
  const round = ROUNDS[state.roundIndex];
  const result = validateMove(state.currentWord, guess, isValidWord);
  if (!result.ok) {
    showFeedback(el.feedback, result.reason, true);
    return;
  }
  // Find changed index for highlight
  let changedIdx = -1;
  for (let i = 0; i < guess.length; i++) {
    if (guess[i] !== state.currentWord[i]) changedIdx = i;
  }
  state.currentWord = guess;
  state.chain.push(guess);
  state.steps++;
  renderWordTiles(el.currentTiles, guess, changedIdx);
  renderChain(el.chainBox, state.chain);
  updateStepsLabel();
  el.guessInput.value = "";
  if (guess === round.target) {
    finishRound();
  } else {
    showFeedback(el.feedback, "Good! Now change one letter from " + guess + ".", false);
    el.guessInput.focus();
  }
}

function finishRound() {
  stopTimer();
  const round = ROUNDS[state.roundIndex];
  const roundScore = scoreRound(state.steps, round.par, state.seconds);
  state.roundScores.push(roundScore);
  state.score += roundScore;
  el.scoreLabel.textContent = "Score: " + state.score;
  showFeedback(el.feedback, "Round complete! +" + roundScore + " points in " + state.steps + " steps (" + formatTime(state.seconds) + ").", false);
  el.guessInput.disabled = true;
  el.submitBtn.disabled = true;
  state.phase = "roundDone";
  if (state.roundIndex + 1 < ROUNDS.length) {
    el.nextBtn.textContent = "Next Round";
    setHidden(el.nextBtn, false);
  } else {
    el.nextBtn.textContent = "See Results";
    setHidden(el.nextBtn, false);
  }
  el.nextBtn.focus();
}

function nextRound() {
  if (state.roundIndex + 1 < ROUNDS.length) {
    setHidden(el.nextBtn, true);
    state.phase = "playing";
    loadRound(state.roundIndex + 1);
  } else {
    showGameOver();
  }
}

function showGameOver() {
  stopTimer();
  state.phase = "gameOver";
  setHidden(el.game, true);
  setHidden(el.over, false);
  el.finalScore.textContent = "Final Score: " + state.score;
  el.finalGrade.textContent = "Grade: " + gradeFor(state.score);
  el.roundSummary.textContent = "Round scores: " + state.roundScores.join(" + ") + " = " + state.score;
}

function useHint() {
  const round = ROUNDS[state.roundIndex];
  showFeedback(el.feedback, "Hint: " + round.hint, false);
  state.hintsUsed++;
}

function bindEvents() {
  el.startBtn.addEventListener("click", startGame);
  el.restartBtn.addEventListener("click", startGame);
  el.nextBtn.addEventListener("click", nextRound);
  el.submitBtn.addEventListener("click", submitGuess);
  el.hintBtn.addEventListener("click", useHint);
  el.guessInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") submitGuess();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "r" || e.key === "R") {
      if (state.phase === "gameOver" || state.phase === "howto") startGame();
    }
    if (e.key === "Enter" && state.phase === "roundDone") nextRound();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  cacheElements();
  bindEvents();
  setHidden(el.game, true);
  setHidden(el.over, true);
  setHidden(el.howto, false);
});
