// Late Again: The One-Line Excuse-Off
// Entry program: writes the funniest single excuse for arriving late,
// one sentence under 140 characters, to <output dir>/entry.txt.
//
// The line: a triple escalation (hearse, wedding, goose) on one street.
// It is specific and fresh instead of a stock traffic/alarm/bus line,
// it stays plausible (all three are things a real person could get stuck
// behind), and the laugh lands in a single short sentence.
//
// Output directory: $MAKEFUN_OUTPUT_DIR when set, otherwise /output.
// The grader runs the program in its own sandbox, so the default stays
// /output; the variable exists so local runs can point elsewhere.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const EXCUSE =
  "Sorry I'm late — I got stuck behind a hearse, a wedding, and one very slow goose, all on the same street.";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// Format / length gate: the competition's sealed scorer requires UTF-8
// text of 1 to 140 characters, not only whitespace, in a single line.
// The entry itself must be one sentence, so enforce that here too:
// exactly one sentence-ending mark, at the end, and no line breaks.
function gate(text: string): void {
  if (text.length < 1 || text.length > 140) {
    throw new Error(`excuse is ${text.length} characters, must be 1-140`);
  }
  if (text.trim().length === 0) {
    throw new Error("excuse must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("excuse must be a single line");
  }
  const terminators = (text.match(/[.!?]/g) ?? []).length;
  if (terminators !== 1 || !/[.!?]$/.test(text)) {
    throw new Error("excuse must be exactly one sentence");
  }
}

gate(EXCUSE);

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, EXCUSE, "utf8");

// Verify what was actually written: read it back and gate it again,
// so a bad write can never silently pass.
const written = readFileSync(OUT_FILE, "utf8");
gate(written);
if (written !== EXCUSE) {
  throw new Error("written entry does not match the excuse");
}

console.log(`wrote ${EXCUSE.length} characters to ${OUT_FILE}`);
