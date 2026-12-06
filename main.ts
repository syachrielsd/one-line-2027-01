// One Line, 2027 — make.fun bounty u-coral-puffin-64-5894-one-line-2027-20187d89
// Writes a single bold 2027 prediction sentence (<=200 chars) to /output/entry.txt.
// The line is the tournament winner of 30 generated candidates, judged head-to-head
// on the brief's criteria order: specificity, boldness, wit, punchiness, memorability.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Bitcoin falls under $10,000 in 2027, gold doubles, and the 'have fun staying poor' crowd quietly updates their LinkedIn to 'open to work.'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Gate check: the brief requires exactly one sentence, 1-200 chars, non-blank.
// Fail loudly rather than ever shipping an invalid entry.
const trimmed = LINE.trim();
if (trimmed.length < 1 || trimmed.length > 200) {
  throw new Error(`entry line must be 1-200 chars, got ${trimmed.length}`);
}
if (trimmed.replace(/["']+$/, "").split(/[.!?]/).filter(Boolean).length !== 1) {
  throw new Error("entry must be a single sentence");
}
writeFileSync(join(outDir, "entry.txt"), trimmed + "\n", "utf8");
