import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I found a coin in the drum. I'm keeping it. Consider it rent.";

// The gate only accepts 1-280 characters of non-blank UTF-8 text,
// so fail loudly instead of submitting an entry the gate would refuse.
if (LINE.length < 1 || LINE.length > 280 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-280 non-blank characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
