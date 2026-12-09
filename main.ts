// main.ts — make.fun entry: "The Funniest Thing Your Phone Would Say"
// Node 22, stdlib only, no network. Writes one line to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "You drop me more than you dropped your ex, and somehow I'm the one with the cracked screen.";

const OUT = "/output/entry.txt";

function main(): void {
  const text = LINE;
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1-200 chars, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, text, "utf8");
  const back = readFileSync(OUT, "utf8");
  if (back !== text) {
    throw new Error("read-back mismatch after write");
  }
  console.log(`wrote ${text.length} chars to ${OUT}`);
}

main();
