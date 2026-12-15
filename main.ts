import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Belle in the Kitchen — iris-gourmand perfume (100g)
Inspired by La Vie Est Belle's public notes, not its proprietary formula.
Weigh in grams on a kitchen scale:
Top: blackcurrant oil 2g, pear oil 3g. Heart: iris oil 2g, jasmine oil 3g, orange blossom oil 2g.
Base: praline oil 2g, vanilla oil 2g, patchouli oil 1g, tonka bean oil 1g. Perfumer's alcohol 82g.
1. (5 min) Weigh base oils into a clean jar; stir 1 min.
2. (3 min) Add heart, stir 1 min; add top, stir 30 sec.
3. (2 min) Add alcohol, cap, shake 30 sec.
4. Macerate 14 days cool/dark; shake 10 sec daily.
5. Rest 24 hours; decant to spray bottle, use within 6 months.
Variant/tip: swap 1g alcohol for 1g pear for brightness; label oils.
Patch test: dab a drop on inner elbow, wait 24 hours, do not use if irritation occurs.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, entry, "utf8");
process.stdout.write(entry);
