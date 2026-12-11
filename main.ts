// The Houseplant's Long Memory
// A note from a neglected houseplant to the person who forgot to water it.
// The plant keeps records: dates, favourites, and every small betrayal,
// delivered with perfect courtesy.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Lovely of you to remember the basil on Tuesday — I noted the date, as I note everything; my soil cracked on the 3rd, but please, do take your time.";

function main(): void {
  const outputDir = process.env.OUTPUT_DIR ?? "/output";
  // Create the directory if needed; never remove it (it may be a mount).
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
}

main();
