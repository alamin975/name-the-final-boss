// Name the Final Boss — make.fun entry (u-shino-name-the-final-boss-bba81f6d)
// Writes one boss name (1-3 words, 1-60 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "Landlord of Eternity";

function main(): void {
  const text = ENTRY.trim();
  const words = text.split(/\s+/).filter(Boolean);
  if (text.length < 1 || text.length > 60) {
    throw new Error(`entry length ${text.length} outside 1-60`);
  }
  if (words.length < 1 || words.length > 3) {
    throw new Error(`entry word count ${words.length} outside 1-3`);
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text, "utf8");
  console.log(`wrote "${text}" (${words.length} words, ${text.length} chars) to /output/entry.txt`);
}

main();
