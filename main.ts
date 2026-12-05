import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// One-line doomsday prediction generator for make.fun's
// "The End Is Nigh: Funniest Doomsday Prediction" bounty.
// Deterministic: every run writes the exact same line.

// Final entry (round 1: "finds pi's last digit" -> "calculates pi's
// last digit", and dropped the trailing "just stops" — "runs out of
// numbers" already lands the joke; 119 chars).
// Center: Pi Day (March 14). Twist: pi's last digit is found, so the
// universe runs out of numbers — the date and the reason are one idea.
const PREDICTION =
  "The world ends on March 14, 2027, when someone finally calculates pi's last digit and the universe runs out of numbers.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entry = PREDICTION;

// Validates the entry before writing: 1-200 chars, single non-blank line.
function validateEntry(text: string): void {
  if (text.length === 0 || text.length > 200) {
    console.error(`entry must be 1-200 characters, got ${text.length}`);
    process.exit(1);
  }
  if (text.includes("\n") || text.includes("\r") || text.trim().length === 0) {
    console.error("entry must be a single non-blank line");
    process.exit(1);
  }
}

validateEntry(entry);

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${entry.length} chars to ${join(outputDir, "entry.txt")}`);
