/**
 * Dusk Valley Run — make.fun hand-in program (Node 22+, standard library only).
 *
 * Copies game/ and screenshots/ from beside this file into the output
 * directory (/output in the grader, MAKEFUN_OUTPUT_DIR locally) and writes
 * dossier.json there with buildDossier from the vendored make.fun library.
 * Deterministic: same repository in, same bytes out, every run.
 *
 * Local check:  MAKEFUN_OUTPUT_DIR=out node main.ts
 * Play:         open game/index.html in desktop Chrome (offline, no assets).
 */
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const root: string = dirname(fileURLToPath(import.meta.url));
const out: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

for (const dir of ["game", "screenshots"]) {
  if (!existsSync(join(root, dir))) {
    console.error(`Missing ${dir}/ beside main.ts`);
    process.exit(1);
  }
}

mkdirSync(out, { recursive: true });
cpSync(join(root, "game"), join(out, "game"), { recursive: true });
cpSync(join(root, "screenshots"), join(out, "screenshots"), { recursive: true });

// The gate's caps: text_max_bytes shapes dossier.json; the rest refuse an
// entry the scorer would refuse (screenshot count/size, game tree limits).
const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
});
writeFileSync(join(out, "dossier.json"), dossier);
console.log(`Dusk Valley Run handed in: game/, screenshots/, dossier.json -> ${out}`);
