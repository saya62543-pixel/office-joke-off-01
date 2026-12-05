// The One-Sentence Office Joke-Off — entry program.
// Writes one original office-life joke, a single sentence, to /output/entry.txt.
// Node 22, standard library only. Deterministic: same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I finally achieved inbox zero — by getting fired, which turns out to be the only unsubscribe button that actually works.";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// Gate self-check: the bounty gate requires /output/entry.txt to be UTF-8
// text of 1 to 199 characters, not only whitespace. Fail loudly before
// writing anything if the line ever stops satisfying that gate.
if (LINE.length < 1 || LINE.length > 199 || LINE.trim().length === 0) {
  throw new Error(
    `entry line fails the gate: ${LINE.length} characters (must be 1-199, not only whitespace)`,
  );
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, LINE, "utf8");
