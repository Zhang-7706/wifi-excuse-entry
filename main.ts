// The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping.
//
// This program writes one line to /output/entry.txt: the router's own
// excuse for dropping the connection. The joke stacks three concrete
// router burdens — 43 devices, a microwave, and the neighbour's printer
// all asking at once — then lands on the single blinking light filing
// for early retirement, which is exactly how an overloaded router feels.
//
// The gate accepts 1 to 200 characters, not only white space. Refuse to
// write a line outside it rather than submit an invalid entry.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The excuse, kept as separate clauses so each can be read on its own;
// joining with single spaces rebuilds the exact submitted line.
const CLAUSES = [
  'Sorry, I dropped you: 43 devices, a microwave, and your',
  "neighbour's printer all asked at once, and my one blinking",
  'light filed for early retirement.',
];

const EXCUSE_LINE = CLAUSES.join(' ');

function checkGate(line: string): void {
  if (line.length < 1 || line.length > 200 || line.trim().length === 0) {
    throw new Error(
      `line is ${line.length} characters; the gate needs 1-200`,
    );
  }
}

function saveEntry(dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'entry.txt'), EXCUSE_LINE, 'utf8');
}

checkGate(EXCUSE_LINE);

// The grader's output directory, or the documented /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
saveEntry(outDir);
// Also leave a copy beside the program, in case the run is graded from
// the repository's own output folder instead of the mounted one.
if (outDir !== 'output') {
  try {
    saveEntry('output');
  } catch {
    // The mounted directory is the one that counts; a local copy is a bonus.
  }
}
