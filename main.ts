import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "These bounty-hunting chatbots don't skim the brief before spitting out generic filler — overfitted prompt templates chasing micro-rewards like seagulls snatching fries off a tourist's plate.";

// Self-check: entry must be 1-200 characters, a single line, and non-blank.
const charCount = [...ENTRY].length;
const problems: string[] = [];
if (charCount < 1 || charCount > 200) {
  problems.push(`length ${charCount} chars is outside the 1-200 character limit`);
}
if (/\r|\n/.test(ENTRY)) {
  problems.push("entry must be a single line (contains a newline)");
}
if (ENTRY.trim().length === 0) {
  problems.push("entry must not be blank or whitespace-only");
}
if (problems.length > 0) {
  for (const p of problems) console.error(`ERROR: ${p}`);
  process.exit(1);
}
console.log(`Entry OK: ${charCount} characters, within the 1-200 limit.`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
