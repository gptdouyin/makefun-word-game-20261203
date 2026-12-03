// ladder.js — ladder logic: move validation and scoring for Word Morph.

export function countDifferences(a, b) {
  if (a.length !== b.length) return Infinity;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) diff++;
  }
  return diff;
}

export function isOneLetterChange(from, to) {
  return countDifferences(from.toUpperCase(), to.toUpperCase()) === 1;
}

export function validateMove(current, guess, isValidWordFn) {
  const g = guess.toUpperCase().trim();
  const c = current.toUpperCase();
  if (g.length !== c.length) {
    return { ok: false, reason: "Word must be " + c.length + " letters." };
  }
  if (!/^[A-Z]+$/.test(g)) {
    return { ok: false, reason: "Letters only, please." };
  }
  if (g === c) {
    return { ok: false, reason: "That is the same word. Change one letter." };
  }
  if (!isOneLetterChange(c, g)) {
    return { ok: false, reason: "Change exactly ONE letter from " + c + "." };
  }
  if (!isValidWordFn(g)) {
    return { ok: false, reason: g + " is not in the word list. Try another." };
  }
  return { ok: true, reason: "Good move!" };
}

export function scoreRound(stepsUsed, par, secondsUsed) {
  let score = 60;
  if (stepsUsed <= par) score += (par - stepsUsed) * 15 + 25;
  else score -= (stepsUsed - par) * 10;
  if (secondsUsed < 30) score += 10;
  if (secondsUsed < 15) score += 10;
  return Math.max(10, Math.min(120, score));
}

export function gradeFor(totalScore) {
  if (totalScore >= 300) return "Word Wizard";
  if (totalScore >= 240) return "Ladder Master";
  if (totalScore >= 180) return "Morph Expert";
  if (totalScore >= 120) return "Word Climber";
  return "Word Starter";
}
