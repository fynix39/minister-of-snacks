// Minister of Snacks — one-line excuse for being late.
// Writes the single excuse line to /output/entry.txt, deterministically,
// then reads it back and verifies the bytes match what was intended.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line =
  "Sorry I'm late — a toddler on the bus appointed me Minister of Snacks, and my resignation required a juice box.";

// Gate checks, mirroring the sealed scorer: UTF-8 text, 1..200 characters,
// not only white space — plus our own rule that it stays a single line.
const charCount = [...line].length;
if (charCount < 1 || charCount > 200) {
  throw new Error(`line is ${charCount} characters, outside 1..200`);
}
if (line.trim().length === 0) {
  throw new Error("line is only white space");
}
if (/[\r\n]/.test(line)) {
  throw new Error("excuse must be exactly one line");
}

const payload = Buffer.from(line + "\n", "utf8");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", payload);

const readBack = readFileSync("/output/entry.txt");
if (!readBack.equals(payload)) {
  throw new Error("readback does not match the line that was written");
}
console.log(`wrote ${charCount} chars (${payload.length} bytes), readback verified`);
