// One Word for Your Wi-Fi — make.fun entry
// Writes the single-word answer to entry.txt in the grader output dir.
// Answer (locked): "Ceremonial" — 10 characters, one word, no newline.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "Ceremonial";

// Gate mirror: the sealed scorer requires 1–20 UTF-8 characters,
// not only whitespace. Fail loudly instead of writing an invalid entry.
if (WORD.length < 1 || WORD.length > 20 || WORD.trim().length === 0) {
  console.error(`Invalid entry word: ${JSON.stringify(WORD)}`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
