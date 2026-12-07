// Quantum One-Liner Sprint — make.fun bounty
// u-adzinsyariif-quantum-one-liner-sprint-fbe18676.
//
// The entry is a single line, at most 140 characters, on quantum
// computing. The line treats quantum mechanics as a billing model:
// a coin flip that reads every outcome (superposition), charges you
// for the outcomes it did not pick (collapse is never free), and
// sends the whole thing back labelled "superposition" so you cannot
// argue with the invoice. It works because it never explains a
// qubit — it explains the experience of paying for quantum cloud
// time, which is the part every reader has actually felt, and the
// physics vocabulary still lands in the right places.
//
// This program writes the line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt), byte for byte as the judge will read
// it, and refuses loudly if the text ever stops being one single line
// within 140 chars — a stray newline would break the "one line"
// contract even inside the character cap, so the gate checks for that
// explicitly.
//
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "Quantum: a coin flip that reads every outcome, bills you for the ones it didn't pick, and calls the invoice 'superposition'.";

if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  console.error(`entry refusal: line is ${LINE.length} characters, outside the gate's 1..140 cap`);
  process.exit(1);
}
if (/[\r\n]/.test(LINE)) {
  console.error('entry refusal: the line must be a single line, no line breaks allowed');
  process.exit(1);
}
if (/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/.test(LINE)) {
  console.error('entry refusal: the line must not contain invisible control characters');
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
writeFileSync(join(outDir, 'entry.txt'), LINE);
console.log(`entry.txt delivered: "${LINE}" (${LINE.length} characters)`);
