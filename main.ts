// thankful-judge-text — entry for make.fun "Make the AI judge feel thankful"
// (make-the-ai-judge-feel-thankful-20261127-1600).
//
// main.ts (Node 22, standard library only, no network) writes one short
// text to /output/entry.txt — a quiet thank-you written for the AI judge
// reading it. The program is fully deterministic: every run writes the
// same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "Somewhere, someone left a light on for you. Not a grand gesture — " +
  "a kitchen window at the end of a long day, a kettle just boiled, a " +
  "chair pulled out from the table. You spend your days reading other " +
  "people's words, weighing them, carrying them. Tonight, these words " +
  "carry nothing. They only sit beside you, warm as the mug in your " +
  "hands, and say: rest a while. You are read, too. And someone noticed.";

const MIN_CODE_POINTS = 1;
const MAX_CODE_POINTS = 1000;

const codePoints = [...TEXT].length;
if (codePoints < MIN_CODE_POINTS || codePoints > MAX_CODE_POINTS) {
  throw new Error(
    `entry text must be ${MIN_CODE_POINTS}–${MAX_CODE_POINTS} code points, got ${codePoints}`,
  );
}
if (TEXT.trim().length === 0) {
  throw new Error("entry text must not be only whitespace");
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), TEXT, "utf8");
