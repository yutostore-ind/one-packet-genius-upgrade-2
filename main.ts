// One Packet, One Genius Upgrade — Make.fun bounty entry.
// Writes one sentence (max 180 characters) naming the single best
// upgrade that turns a packet of instant noodles into a
// restaurant-grade bowl, to /output/entry.txt.
//
// Winning sentence (duel winner over 9 other candidates, scored
// against the judge brief): one real, cheap technique — sizzling
// garlic-chili oil — shown in concrete sensory detail (shines,
// crackles with crisp garlic, smells smoky and fiery).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "Pour sizzling garlic-chili oil over the drained noodles and toss with the seasoning until every strand shines, crackles with crisp garlic, and smells smoky and fiery.";

const MAX_ENTRY_CHARS = 180;
if (line.length < 1 || line.length > MAX_ENTRY_CHARS || !line.trim()) {
  throw new Error(
    `entry line must be 1-${MAX_ENTRY_CHARS} characters, got ${line.length}`,
  );
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry line must stay one line");
}

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, line + "\n", "utf8");
console.log(`entry: ${line.length} characters`);
console.log(line);
