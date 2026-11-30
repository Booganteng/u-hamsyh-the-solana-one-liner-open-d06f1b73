// The Solana One-Liner Open — entry program.
//
// Writes a single line of copy pitching Solana to /output/entry.txt
// (the directory the grader sets in MAKEFUN_OUTPUT_DIR).
// The line is a constant: the program is deterministic, writes the
// exact same bytes on every run, and needs no input, no network and
// no secrets.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, 200 characters max, pitched at someone who has never
// used the network. Why this line:
// - Names something real Solana does well: sub-cent fees and
//   ~half-second settlement (criterion 1 — specific to Solana).
// - Says something specific and surprising: the fee does not grow
//   with the amount — $1 and $1,000 cost the same (criterion 2).
// - Short, parallel rhythm ("a dollar or a thousand ... either
//   way") a reader can repeat to a friend (criterion 3).
// - About the network itself, not a coin, a price or a return
//   (criterion 4). No jargon: dollar, penny, half a second
//   (criterion 5).
const LINE =
  "Send a dollar or a thousand on Solana — the fee is under a penny either way, and it lands in about half a second.";

// Resolve where the grader wants the entry written. The grader sets
// MAKEFUN_OUTPUT_DIR; fall back to /output so a local run still works.
function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv !== undefined && fromEnv !== "" ? fromEnv : "/output";
}

// Write the line to entry.txt inside the resolved output directory,
// creating the directory first if it does not exist yet.
function writeEntry(line: string): void {
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line, "utf8");
}

writeEntry(LINE);
