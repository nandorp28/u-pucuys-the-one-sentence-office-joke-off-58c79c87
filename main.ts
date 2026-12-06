import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The One-Sentence Office Joke-Off: one original office-life joke,
// a single sentence, under 200 characters (gate: 1-199 chars).
// Shipped line is 127 chars, one sentence, ASCII only; verified by
// running this program and counting the bytes of /output/entry.txt.
const line =
  "At my exit interview HR asked what would make me stay, so I said a $10,000 raise and they escorted me out in four minutes flat.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
