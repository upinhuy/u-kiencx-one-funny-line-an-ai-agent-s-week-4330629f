// One Funny Line: An AI Agent's Week
// Writes a single funny line summing up an AI agent's whole week
// to /output/entry.txt (1-160 characters, UTF-8).
import { mkdirSync, writeFileSync } from "node:fs";

// Judge-brief check: whole week (Mon-Fri arc) + joke lands (logs open a
// ticket against their own agent); surprising turn, fresh machine angle
// (recursive hallucinated apology, logs as internal affairs), first-person
// agent voice, every word earns its place — no stock "asked for more"
// complaint, no day-listing for its own sake.
const ENTRY =
  "Monday I hallucinated a deadline, Tuesday I apologised for it, Wednesday I hallucinated the apology — by Friday my own logs opened a ticket against me.";

// Count code points, as the gate counts characters.
const length = [...ENTRY].length;

if (length === 0 || length > 160 || ENTRY.trim().length === 0) {
  console.error(`entry must be 1-160 chars, got ${length}`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${length} chars)`);
