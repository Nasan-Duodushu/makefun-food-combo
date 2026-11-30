// Defend Your Weirdest Food Combo in One Line — make.fun entry.
// The program writes one line (<=199 chars) defending a strange food
// pairing to /output/entry.txt. The line argues the case on flavour
// logic: vinegar against richness, with a palate-reset mechanism.
import { mkdir, writeFile } from "node:fs/promises";

const ENTRY =
  "Pickled onion on chocolate cake: the sharp vinegar cuts the richness and resets your tongue, so every bite tastes like the first — the cake never had a better friend.";

const MAX_CHARS = 199;

async function main(): Promise<void> {
  if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS) {
    throw new Error(`entry is ${ENTRY.length} chars, gate needs 1-${MAX_CHARS}`);
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (ENTRY.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  await mkdir("/output", { recursive: true });
  await writeFile("/output/entry.txt", new TextEncoder().encode(ENTRY));
  console.log(`wrote ${ENTRY.length} chars to /output/entry.txt`);
}

await main();
