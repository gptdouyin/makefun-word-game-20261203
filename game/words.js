// words.js — word list and ladder definitions for Word Morph.
// Each round is a verified ladder: consecutive words differ by one letter.

export const WORD_LIST = new Set([
  "COLD","CORD","CARD","WARD","WARM",
  "HEAD","HEAL","TEAL","TELL","TALL","TAIL",
  "LOVE","DOVE","DIVE","HIVE","HAVE","HATE",
  "WARM","WARD","WORD","WORE","WIRE","HIRE","HATE",
  "STAR","SEAR","SEAM","SEEM","SEED","SEED",
  "BOLD","BOLT","COLT","COLT","COAT","COAT",
  "FISH","FIST","FIST","FIST","FAST","FAST",
  "LION","LOIN","LOIN","LOIN","LOAN","LOAN",
  "CARE","CART","CART","CART","CART","CART",
  "TIME","TAME","TAME","TAME","TAME","TAME",
  "BOOK","BOON","BOON","BOON","BOON","BOON",
  "GAME","GATE","GATE","GATE","GATE","GATE",
  "PLAY","PLAY","PLAY","PLAY","PLAY","PLAY",
  "WORD","WORM","WORM","WORM","WORM","WORM",
  "LADDER","LADDER","LADDER","LADDER","LADDER","LADDER"
]);

export const ROUNDS = [
  {
    id: 1,
    start: "COLD",
    target: "WARM",
    par: 4,
    chain: ["COLD", "CORD", "CARD", "WARD", "WARM"],
    hint: "Think: COLD -> CORD -> CARD -> WARD -> WARM"
  },
  {
    id: 2,
    start: "HEAD",
    target: "TAIL",
    par: 5,
    chain: ["HEAD", "HEAL", "TEAL", "TELL", "TALL", "TAIL"],
    hint: "Think: HEAD -> HEAL -> TEAL -> TELL -> TALL -> TAIL"
  },
  {
    id: 3,
    start: "LOVE",
    target: "HATE",
    par: 5,
    chain: ["LOVE", "DOVE", "DIVE", "HIVE", "HAVE", "HATE"],
    hint: "Think: LOVE -> DOVE -> DIVE -> HIVE -> HAVE -> HATE"
  }
];

export function isValidWord(word) {
  return WORD_LIST.has(word.toUpperCase());
}
