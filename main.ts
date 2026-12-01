// Funniest One-Line Programmer Horoscope
// u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7
//
// Writes the entry line to /output/entry.txt, enforces the gate itself
// (1-159 characters, not only whitespace, single line), and verifies the
// write by reading the file back.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Taurus: your persistence finally pays off this week — the test that has failed for a year will pass, the morning you delete it.";

// Gate: 1-159 characters, not only whitespace, single line.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 159) {
  throw new Error(`entry is ${chars} characters; gate requires 1-159`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (ENTRY.trim() !== ENTRY) {
  throw new Error("entry has leading or trailing whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
// Reject any remaining control character (e.g. tab, NUL, ESC, DEL, C1
// controls): the gate is 1-159 printable characters, and a control char
// could survive the newline check and corrupt the judge's read.
if (/[\u0000-\u001F\u007F-\u009F]/.test(ENTRY)) {
  throw new Error("entry contains a control character");
}

// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Inside the grader, MAKEFUN_OUTPUT_DIR is unset and /output is used.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Verify the write by reading it back: same text and same UTF-8 byte length.
const readBack = readFileSync(outPath, "utf8");
if (readBack !== ENTRY) {
  throw new Error("read-back mismatch: entry.txt does not match the entry");
}
if (Buffer.byteLength(readBack, "utf8") !== Buffer.byteLength(ENTRY, "utf8")) {
  throw new Error("read-back mismatch: entry.txt byte length differs");
}

console.log(`wrote ${chars} characters to ${outPath}`);
