// Hearth & Ledger — hand-in program (Node 22, standard library only).
//
// It assembles the entry the grader reviews: the site in app/, the four
// screenshots of it running, and the dossier the judge reads. The dossier
// is written by the kit's vendored library and must match, byte for byte,
// what the scorer's own copy of that library writes — so vendor/ is left
// exactly as the kit shipped it and the caps below mirror the scorer's.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function copyTree(from, to) {
  if (!existsSync(from)) return;
  mkdirSync(to, { recursive: true });
  for (const name of readdirSync(from)) {
    const src = join(from, name);
    const dst = join(to, name);
    cpSync(src, dst, { recursive: true });
  }
}

function copyIfPresent(file) {
  const src = join(repoRoot, file);
  if (existsSync(src)) copyFileSync(src, join(outDir, file));
}

// The site itself.
copyTree(join(repoRoot, "app"), join(outDir, "app"));

// Its screenshots (the first by name is the cover; the phone view is last).
copyTree(join(repoRoot, "screenshots"), join(outDir, "screenshots"));

// The manifest naming which view each screenshot shows.
copyIfPresent("shots.json");

// The judge's view of the entry: screenshots, first-load files and bytes,
// and the source outline. The caps are the scorer's own (see the kit's
// gate): at most 4 screenshots of 256 KiB, app/ within 993 files and
// 16 MiB, the dossier text within 160 KiB.
const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outDir, "dossier.json"), dossier);

console.log(`hearth-and-ledger: wrote ${outDir} (app, screenshots, dossier.json)`);
