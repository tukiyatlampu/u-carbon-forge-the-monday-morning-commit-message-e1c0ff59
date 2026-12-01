// The Monday Morning Commit Message — a one-sentence git commit message
// explaining why production broke on Monday morning. The whole entry is
// this single line; the program checks it against the kit gate (1–200
// characters, one line, real text) and writes it to /output/entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "hotfix: move cert renewal off my laptop; I closed it Friday at five, the cert expired Sunday, and production took Monday off before I could";

const CHAR_LIMIT = 200;

function reject(reason: string): never {
  throw new Error("entry rejected: " + reason);
}

if (ENTRY.length < 1 || ENTRY.length > CHAR_LIMIT) {
  reject(`length ${ENTRY.length} is outside the 1–${CHAR_LIMIT} character gate.`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  reject("entry must be a single line with no line breaks.");
}
if (ENTRY.trim() !== ENTRY) {
  reject("entry must not start or end with whitespace.");
}
if (ENTRY.trim().length === 0) {
  reject("entry must not be only whitespace.");
}
if (ENTRY.includes("  ")) {
  reject("entry must not contain double spaces.");
}
// The gate counts characters only (1–200), so no closing period is
// required: a commit message in this voice may trail off mid-thought,
// which is part of the joke. The checks below enforce the gate exactly
// as the kit states it, nothing more.
if (!ENTRY.startsWith("hotfix:")) {
  reject("entry must read as a git commit message (expected a hotfix: prefix).");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const target = join(outputDir, "entry.txt");
writeFileSync(target, ENTRY, "utf8");

const roundTrip = readFileSync(target, "utf8");
if (roundTrip !== ENTRY) {
  reject("entry.txt read back differently from the line it was written from.");
}

console.log(ENTRY);
