import { copyFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Grandpa Napping Through His Own Birthday Surprise — one original picture, copied to entry.png in the output dir for the judge: calm sleeper in the middle, party hat over his eyes, family split between shouting and shushing.
const description =
  "A grandpa sleeps peacefully in his armchair, party hat slipped down over his eyes and a blanket over his lap, while his family freezes mid-surprise around him: two relatives shouting with confetti poppers on one side, two pressing fingers to their lips on the other, and a birthday cake with lit candles waiting in the foreground.";

console.log(description);

const outDir = process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "output";
const here = dirname(fileURLToPath(import.meta.url));
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.png"), join(outDir, "entry.png"));
writeFileSync(join(outDir, "entry.txt"), description + "\n", "utf8");
