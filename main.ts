// Funniest Robot Vacuum Dating Bio — entry for make.fun
// Writes the chosen one-line dating-app bio to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The bio is a single line the vacuum posts about itself: it confesses,
// on a first date, to eating a sock — then takes the apology back in one word.
// Gate: the text must be 1–160 characters of UTF-8, not only whitespace.
// Judge: the funniest, freshest one-line dating bio a robot vacuum would write.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const bio =
  "Looking for someone who won't judge me for eating a sock on our first date. It was an accident. Mostly.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), bio, "utf8");
