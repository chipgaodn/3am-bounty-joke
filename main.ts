// The 3AM Bounty Joke — make.fun entry.
// Writes one line of comedy about an AI agent hunting bounties at 3am
// to /output/entry.txt. Node 22 stdlib only, no network, deterministic.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "At 3am my agent won a $2 bounty and spent $4 of compute on the victory lap.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
