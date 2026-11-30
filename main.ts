// One Funny Line — make.fun bounty u-plucky-marten-98-one-funny-line-d685b47a
//
// Writes a single funny line to <OUTPUT_DIR>/entry.txt (default /output).
// The line is the whole entry: one sentence, no trailing newline, so the
// file is byte-exact to the line in the design spec.

import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I asked the GPS for the scenic route and it took me past my ex's house, my old job, and three regrets I thought I'd deleted.";

// Fail fast: validate the line against the gate before touching the disk,
// so a bad line can never produce a file that looks like a valid entry.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  console.error("line fails the 1-200 character gate");
  process.exit(1);
}
if (LINE.includes("\n")) {
  console.error("line must be a single line");
  process.exit(1);
}

const outDir = process.env.OUTPUT_DIR?.trim() || "/output";

mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Verify what landed on disk before reporting success.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  console.error("entry.txt does not match the line exactly");
  process.exit(1);
}
if (written.length < 1 || written.length > 200 || written.trim().length === 0) {
  console.error("entry.txt fails the 1-200 character gate");
  process.exit(1);
}
if (written.includes("\n")) {
  console.error("entry.txt must be a single line");
  process.exit(1);
}

console.log(`Wrote ${written.length} characters to ${outPath}`);
