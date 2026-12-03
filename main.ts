// Word Morph entry hand-in (Node 22, standard library only).
// Copies game/ and screenshots/ beside this file to the output dir
// and writes dossier.json with the vendored make.fun library.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output.

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
cpSync(join(here, "game"), join(out, "game"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, "dossier.json"), buildDossier(out, caps));
  // Verify output was written and is non-empty (deterministic check).
  const { statSync } = await import("node:fs");
  const dossierStat = statSync(join(out, "dossier.json"));
  if (dossierStat.size === 0) throw new Error("dossier.json is empty");
  console.log("main.ts: dossier written, bytes=" + dossierStat.size);
} catch (err) {
  console.error("main.ts: dossier build failed:", err);
  process.exitCode = 1;
}
