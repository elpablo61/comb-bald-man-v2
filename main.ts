import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line sales pitch: a comb sold to a bald fisherman on a windy pier
// just after sunset. The line names the comb, gives a price, a reason to
// buy now, and a nudge about the wind changing.
const ENTRY =
  "You, at 7 p.m. on the pier, your last three hairs streaming sideways in the salt wind — this comb, two dollars, lines them up like a crew at attention before the wind turns again.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Guard: the competition allows 1–199 characters. Fail loudly instead of
// writing an entry the judge would reject.
if (ENTRY.length < 1 || ENTRY.length > 199) {
  throw new Error(`entry is ${ENTRY.length} characters, must be 1–199`);
}
// Guard: the competition requires a single line. Fail loudly instead of
// writing an entry that breaks the one-line rule.
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
