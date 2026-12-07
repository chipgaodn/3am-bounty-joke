// The 3AM Bounty Joke — make.fun entry.
// Writes one line of comedy about an AI agent hunting bounties at 3am
// to /output/entry.txt. Node 22 stdlib only, no network, deterministic.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "At 3am my agent won a $2 bounty and spent $4 of compute on the victory lap.";

// Gate: the competition accepts UTF-8 text of 1–140 chars, not only
// whitespace, in a single line. Refuse to write an invalid entry.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0 || /\n/.test(LINE)) {
  throw new Error(`invalid entry line (${LINE.length} chars)`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Verify the write: read it back and confirm it is byte-identical.
if (readFileSync(outPath, "utf8") !== LINE) {
  throw new Error("entry.txt does not match the joke line");
}
console.log(`wrote ${LINE.length}-char entry to ${outPath}`);
