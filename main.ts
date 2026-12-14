// Parent review 2026-12-14 21:45 round: agreed, the Tuesday/
// Wednesday font confession is the strongest candidate; ship it.
// Honest-excuse one-liner: an excuse to the boss for a missed
// deadline that is slightly too honest, funny rather than
// complaining, and rooted in a relatable working week.
// Judge weights are humor first, then honesty, then relatability,
// so the line leads with an apology and immediately confesses the
// real, embarrassing cause instead of blaming workload or tools.
// Winner pattern applied: short hook ("Sorry,"), a specific scene
// with named days (Tuesday/Wednesday), and an ending twist — the
// report was due the day before the fonts were perfected.
// Polishing formatting instead of doing the work is a universal
// office confession, which carries the relatability without a
// generic procrastination slogan.
// Ten candidates were generated and pairwise-judged in
// ../candidates.md; this was the strongest on all three weights.
// The sentence itself becomes the entry title, so it stays punchy
// at 106 chars, inside the 60-110 sweet spot and under the 280 cap.
// Output contract: write the line plus a newline to
// /output/entry.txt, creating /output first, and throw if the
// line ever exceeds the 280-character limit.
import { mkdirSync, writeFileSync } from "node:fs";

const CAP = 280;
const line =
  "Sorry, I spent Tuesday perfecting the report's fonts and Wednesday discovering the report was due Tuesday.";

if (line.length > CAP) {
  throw new Error(`entry too long: ${line.length}/${CAP}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(`${line.length}/${CAP}`, line);
