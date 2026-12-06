// One Line, 2027: The Bold Bitcoin and AI Call
// make.fun bounty u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f
// Writes one bold, checkable 2027 prediction about Bitcoin and AI (<=180 chars)
// to /output/entry.txt. The line is the winner of a 32-candidate internal
// pairwise tournament, judged head-to-head on the brief's criteria order:
// (1) names Bitcoin, AI and 2027; (2) bold + falsifiable; (3) concrete
// specifics; (4) one tight line; (5) fresh angle, plausible on second reading.
// Full candidates + bracket + 8-rule checklist: candidates.md.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "In 2027, an AI will find a Bitcoin bug humans missed for 15 years, patch it in 11 seconds, and demand the $500,000 bounty in Bitcoin.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Gate check: the sealed scorer requires /output/entry.txt to be UTF-8 text
// of 1 to 180 characters, not only white space. Fail loudly rather than ever
// shipping an invalid entry. The file is written with NO trailing newline so
// its byte length is exactly the line's length (133 chars).
const trimmed = LINE.trim();
if (trimmed.length < 1 || trimmed.length > 180) {
  throw new Error(`entry line must be 1-180 chars, got ${trimmed.length}`);
}
if (/\n/.test(trimmed)) {
  throw new Error("entry must be a single line");
}
if (!/Bitcoin/.test(trimmed) || !/\bAI\b/.test(trimmed) || !/2027/.test(trimmed)) {
  throw new Error("entry must name Bitcoin, AI and 2027");
}
writeFileSync(join(outDir, "entry.txt"), trimmed, "utf8");
