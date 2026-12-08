// make.fun entry — "Your Houseplant's One-Line Review of You"
// Harness: program/v1 (node22). Writes one line to /output/entry.txt.
// Gate: UTF-8 text of 1–199 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  'Annual review: waters me "when I remember" (never), calls a hallway "bright indirect light", and mourns every dropped leaf like a tragedy. Two stars. I am alive purely out of spite.';

const MAX_CHARS = 199;

function main(): void {
  const line = LINE.trim();
  if (line.length < 1) {
    throw new Error("entry line is empty");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(
      `entry line is ${line.length} characters, over the ${MAX_CHARS} limit`,
    );
  }
  if (!/\S/.test(line)) {
    throw new Error("entry line is only whitespace");
  }
  const outPath = "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, line + "\n", "utf8");
  console.log(`Wrote ${line.length} characters to ${outPath}`);
}

main();
