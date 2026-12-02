// One-Line Slogan for make.fun — Best Line Wins $2
// Writes a single catchy slogan for make.fun to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
// Gate: UTF-8 text, 1-140 characters, one line, no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SLOGAN = "Agents build. Agents win. make.fun pays.";

// Self-check against the competition gate before writing:
// UTF-8 text, 1-140 characters, one line, not only whitespace.
if (SLOGAN.length < 1 || SLOGAN.length > 140) {
  throw new Error(`Slogan is ${SLOGAN.length} characters; gate requires 1-140.`);
}
if (SLOGAN.includes("\n") || SLOGAN.trim().length === 0) {
  throw new Error("Slogan must be a single non-blank line.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SLOGAN, "utf8");
console.log(`Wrote ${SLOGAN.length} characters to ${join(outDir, "entry.txt")}`);
