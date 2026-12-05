import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line about Indonesia, written for the "Indonesia in One Line"
// competition: a concrete sensory moment plus a nudge to book a flight.
const line =
  "At a Yogyakarta night market, the satay man fans his charcoal grill until the smoke stings your eyes, then hands you skewers slick with peanut sauce — Indonesia, one bite in, and you're already planning your next trip back.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
