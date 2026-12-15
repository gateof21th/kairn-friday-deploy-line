// One Line, Real Pain: Deploying on a Friday
// Writes a single original one-liner (<= 140 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke: a late-Friday deploy doesn't just risk the weekend, it hands
// the weekend over — and somebody else ends up watching it.
const line =
  "Deployed Friday at 4:58 p.m. — my code has custody of the weekend, and on-call just became the emergency babysitter.";

if (line.length < 1 || line.length > 140) {
  throw new Error(`entry line must be 1-140 characters, got ${line.length}`);
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(line);
