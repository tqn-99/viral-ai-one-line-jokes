// Viral AI One-Line Jokes — make.fun entry (v2 resubmit)
// Writes one original one-line joke to <output>/entry.txt.
// Node 22, standard library only. Fully deterministic: the same
// bytes are produced on every run.
//
// v2 joke — replaces the screen-time line (dev rank 1207/5363, cut
// from the 500-seat final heat): one scene, one named victim (Gary),
// exact paired numbers (400 words in four seconds), and a closing
// reversal that only fits this text: the AI judges the fiancee's own
// reply as written by a better model. No "as an AI" / apology bit —
// the brief's most obvious default.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "Gary asked the AI to write his wedding vows, and it produced 400 words in four seconds — then flagged his fiancée's reply as 'likely written by a better model.'";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function main(): void {
  // The grader hands the program its output folder through
  // MAKEFUN_OUTPUT_DIR; fall back to /output for local runs.
  // The sealed gate accepts 1–280 UTF-8 characters, one line,
  // so the checks below mirror it exactly.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

  const text = JOKE.trim();

  if (text.length === 0) fail("joke is empty");
  if (text.length > 280) fail(`joke is ${text.length} characters, over the 280 limit`);
  if (text.includes("\n") || text.includes("\r")) {
    fail("joke must be a single line");
  }

  mkdirSync(outDir, { recursive: true });
  // No trailing newline: the file holds exactly the one line.
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
  console.log(`wrote entry.txt (${text.length} characters)`);
}

main();
