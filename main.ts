// The Robot Vacuum's Funniest Excuse
// Writes the entry line to /output/entry.txt (the grader reads only that file).
// Any relative write is best-effort inside try/catch, so a read-only
// working directory can never fail the run.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I skipped that spot on purpose. That's where I keep my emotional support dust.";

// The gate allows 1–120 characters; refuse to write anything longer.
if (LINE.length < 1 || LINE.length > 120 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-120 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

try {
  writeFileSync("entry.txt", LINE, "utf8");
} catch {
  // Local convenience copy only; the graded output is /output/entry.txt.
}
