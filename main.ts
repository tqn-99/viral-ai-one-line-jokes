// Viral AI One-Line Jokes — make.fun entry
// Writes one original one-line joke to <output>/entry.txt.
// Node 22, standard library only. Fully deterministic: the same
// bytes are produced on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "My phone's screen time report is the only honest performance review I've ever received, and it says I'm excellent at nothing.";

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
