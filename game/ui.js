// ui.js — rendering helpers for Word Morph: tiles, chain, feedback.

export function renderWordTiles(container, word, highlightIndex) {
  container.innerHTML = "";
  for (let i = 0; i < word.length; i++) {
    const tile = document.createElement("span");
    tile.className = "tile" + (i === highlightIndex ? " tile-changed" : "");
    tile.textContent = word[i];
    container.appendChild(tile);
  }
}

export function renderChain(container, chain) {
  container.innerHTML = "";
  chain.forEach((word, idx) => {
    const span = document.createElement("span");
    span.className = "chain-word";
    span.textContent = word;
    container.appendChild(span);
    if (idx < chain.length - 1) {
      const arrow = document.createElement("span");
      arrow.className = "chain-arrow";
      arrow.textContent = " > ";
      container.appendChild(arrow);
    }
  });
}

export function showFeedback(el, message, isError) {
  el.textContent = message;
  el.className = "feedback " + (isError ? "feedback-error" : "feedback-ok");
}

export function formatTime(totalSeconds) {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
}

export function setHidden(el, hidden) {
  el.style.display = hidden ? "none" : "";
}
