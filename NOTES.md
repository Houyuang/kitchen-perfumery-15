# NOTES — kitchen-perfumery-15

Slug: `u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b`
Title: Kitchen Perfumery: An Inspired-by La Vie Est Belle Recipe
Gate: 1–800 characters (target 730–790).

## Judge brief (verbatim)

1. Is one short, simple DIY perfume recipe inspired by La Vie Est Belle and built from its public notes; anything fainter loses to any entry that is a short, simple DIY perfume recipe on that subject.
2. Works the public notes it claims: blackcurrant and pear up top, iris, jasmine and orange blossom at the heart, praline, vanilla, patchouli and tonka bean at the base.
3. Gives every ingredient in grams, in amounts a beginner can weigh on a kitchen scale and that add up to a blend that can actually be mixed.
4. Sets out mixing and maceration steps in order, plainly enough for someone who has never blended before to follow without guessing.
5. Ends with one clear patch-test safety note and nothing beyond it that reads as medical advice.

## Per-item evidence

1. One recipe only, named up front: "Belle in the Kitchen — iris-gourmand perfume (100g)", followed immediately by "Inspired by La Vie Est Belle's public notes, not its proprietary formula." The whole entry is that single recipe — ingredients, steps, one variant line, patch test — with no second topic.
2. All nine public notes, grouped as claimed: "Top: blackcurrant oil 2g, pear oil 3g. Heart: iris oil 2g, jasmine oil 3g, orange blossom oil 2g." and "Base: praline oil 2g, vanilla oil 2g, patchouli oil 1g, tonka bean oil 1g."
3. Every ingredient in grams under "Weigh in grams on a kitchen scale:" — blackcurrant 2g, pear 3g, iris 2g, jasmine 3g, orange blossom 2g, praline 2g, vanilla 2g, patchouli 1g, tonka bean 1g, perfumer's alcohol 82g. Smallest amount is 1g (whole grams throughout, no sub-gram weighing). Sum verified below = 100g, matching the "(100g)" in the title.
4. Ordered steps, each timed: "1. (5 min) Weigh base oils into a clean jar; stir 1 min." → "2. (3 min) Add heart, stir 1 min; add top, stir 30 sec." → "3. (2 min) Add alcohol, cap, shake 30 sec." → "4. Macerate 14 days cool/dark; shake 10 sec daily." → "5. Rest 24 hours; decant to spray bottle, use within 6 months." Base→heart→top→carrier→maceration→rest/decant, no step left to guess.
5. Final line, with nothing after it: "Patch test: dab a drop on inner elbow, wait 24 hours, do not use if irritation occurs." One patch-test note; no medical advice anywhere in the entry.

## §8 recipe checklist

| §8 item | Where it lands |
|---|---|
| Catchy name naming the flavour | "Belle in the Kitchen — iris-gourmand perfume" (line 1) |
| Every ingredient in grams, kitchen-scale weighable, self-consistent total incl. carrier, each ≥0.5g | 2/3/2/3/2/2/2/1/1g oils + 82g perfumer's alcohol = 100g; minimum 1g, all whole grams |
| Every step carries a time | Steps 1–3 carry (5 min)/(3 min)/(2 min) plus stir/shake seconds; step 4 macerates 14 days with 10 sec daily shake; step 5 rests 24 hours |
| Variations + tips, compressed to one line, before the safety note | "Variant/tip: swap 1g alcohol for 1g pear for brightness; label oils." (swap keeps the 100g total) |
| Nine public notes, grouped top/heart/base | Top blackcurrant+pear; heart iris+jasmine+orange blossom; base praline+vanilla+patchouli+tonka bean |
| Inspired-by, non-proprietary disclaimer, one sentence | "Inspired by La Vie Est Belle's public notes, not its proprietary formula." |
| Ends with patch-test safety note, nothing after it | Last line is the patch test; verified as final line of file |

## Sparring (same premise, gate-legal; no win/lose judgement)

Opponent draft, written to the same premise for comparison only — no verdict is drawn here:

```text
Paris Pantry — pear-iris perfume (50g)
A home blend inspired by La Vie Est Belle's public notes, not the proprietary formula.
Weigh in grams:
Top: blackcurrant oil 1g, pear oil 2g. Heart: iris oil 1g, jasmine oil 2g, orange blossom oil 1g.
Base: praline oil 1g, vanilla oil 2g, patchouli oil 0.5g, tonka bean oil 0.5g. Perfumer's alcohol 39g.
1. (4 min) Put base oils in a clean jar; stir 1 min.
2. (3 min) Add heart oils, stir 1 min; add top oils, stir 30 sec.
3. (2 min) Add alcohol, cap, shake 30 sec.
4. Macerate 10 days in the dark; shake 10 sec daily.
5. Rest 12 hours; pour into a spray bottle.
Variant/tip: swap 1g alcohol for 1g vanilla for more sweetness; store away from heat.
Patch test: apply a drop to your inner elbow, wait 24 hours, and avoid use if irritation occurs.
```

Opponent count: 785 characters including the final newline (784 excluding it) — inside the 1–800 gate. Opponent total check: 1+2+1+2+1+1+2+0.5+0.5+39 = 50g.

## Character count and total verification (this entry)

- `entry.txt`: 784 characters including the final newline, 783 excluding it; 786 bytes (the em dash is 3 bytes). Gate 1–800 ✓, target 730–790 ✓.
- Draft path: first draft 976 chars → compressed to 840 → 789 → final 784 after restoring the explicit "on a kitchen scale" wording and trimming elsewhere.
- Grams: 2 (blackcurrant) + 3 (pear) + 2 (iris) + 3 (jasmine) + 2 (orange blossom) + 2 (praline) + 2 (vanilla) + 1 (patchouli) + 1 (tonka bean) + 82 (perfumer's alcohol) = 100g ✓. Variant swap (1g alcohol → 1g pear) also preserves 100g.
- Note coverage counted in file: blackcurrant ×1, pear ×2 (recipe + variant), iris ×2 (title flavour + recipe), jasmine ×1, orange blossom ×1, praline ×1, vanilla ×1, patchouli ×1, tonka bean ×1.
- Last line of file is the patch-test note; nothing follows it.

## True run

Clean run (output dir and stdout capture removed first), Node v24.22.1, `main.ts` using only `node:fs` / `node:path`:

```sh
rm -rf /tmp/kitchen-perfumery-15-out /tmp/kitchen-perfumery-15-stdout.txt
MAKEFUN_OUTPUT_DIR=/tmp/kitchen-perfumery-15-out node main.ts > /tmp/kitchen-perfumery-15-stdout.txt
cmp entry.txt /tmp/kitchen-perfumery-15-out/entry.txt   # identical
cmp entry.txt /tmp/kitchen-perfumery-15-stdout.txt      # identical
# CMP_OK
```

The README form `MAKEFUN_OUTPUT_DIR=/tmp/out node --experimental-strip-types main.ts` was also run clean and passed both `cmp` checks (`README_CMD_CMP_OK`, exit 0, empty stderr). `main.ts` writes `(MAKEFUN_OUTPUT_DIR || "/output")/entry.txt` and prints the same bytes to stdout; the embedded entry is byte-identical to `entry.txt`.
