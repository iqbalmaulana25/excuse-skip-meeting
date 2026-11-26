// The Funniest Excuse for Skipping a Meeting
// Writes one funny excuse for skipping a meeting to /output/entry.txt
// Entry is 121 chars, inside the 200-char limit.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I can't make it — my calendar and I are in couples therapy. It says I never listen; I say it double-books. We need space.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
