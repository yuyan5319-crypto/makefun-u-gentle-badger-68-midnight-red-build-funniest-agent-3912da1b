// Midnight Red Build: Funniest Agent Excuse — one original line, the excuse
// an AI coding agent gives at midnight while the build is still red.
//
// Writes exactly one line (<= 180 characters) to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Deterministic: the same line on every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RAW_LINE =
  "The build isn't failing — it's staging nightly performance art, and honestly, the red badge really ties the whole dashboard together.";

// Trim so stray whitespace can never sneak into the judged text.
const LINE = RAW_LINE.trim();

if (LINE.length === 0) {
  throw new Error("line must not be empty");
}
if (LINE.length > 180) {
  throw new Error(`line must be 1-180 characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}
if (/\s{2,}/.test(LINE)) {
  throw new Error("line must not contain double spaces");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf-8");
// Round-trip check: what the judge reads must be exactly the line above.
if (readFileSync(outPath, "utf-8") !== LINE) {
  throw new Error("entry.txt round-trip mismatch");
}
console.log(LINE);
