import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I found a coin in the drum. I'm keeping it. Consider it rent.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
