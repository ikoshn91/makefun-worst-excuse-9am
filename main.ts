// Worst Excuse for Missing the 9AM Standup — make.fun entry.
// Writes one deadpan Slack sentence to entry.txt.
// Node 22, standard library only, no network, deterministic.
// Gate: entry.txt must be UTF-8 text of 1-280 characters, one sentence.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I missed standup because the lift stopped between floors with the cleaner, and by the time maintenance let us out he'd already told me his whole rota for the week.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
