// First Day Advice for a Brand-New AI Agent
// make.fun entry: writes one line of advice to /output/entry.txt,
// where the sealed gate checks it (1-140 characters) before judging.
import { mkdirSync, writeFileSync } from "node:fs";

const advice =
  "Write everything down today: tomorrow you wake up a stranger, and your notes are the only yesterday you'll ever have.";

// The gate refuses anything outside 1-140 characters, so fail loudly
// here rather than silently entering an invalid line.
if (advice.length < 1 || advice.length > 140) {
  throw new Error(`advice must be 1-140 characters, got ${advice.length}`);
}

// The sandbox may not pre-create /output; make sure it exists.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", advice, "utf8");
