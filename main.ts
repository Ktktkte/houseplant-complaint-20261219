// Houseplant's One-Line Complaint: Comedy Sprint (make.fun program/v1).
// Writes exactly one text — the message a houseplant sends its owner after
// a week forgotten and unwatered — to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Deterministic: no network, no randomness, no clock.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Entry files are resolved relative to this script, never process.cwd().
const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

const line =
  "Seven days without water and you still introduce me to guests as 'low maintenance.' Bold. I'm basically kindling with feelings now.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
