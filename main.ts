// Sauvage at Home: One DIY Recipe
// Writes a single inspired-by DIY perfume recipe to /output/entry.txt.
// The recipe rebuilds the Dior Sauvage scent from its public notes:
// Calabrian bergamot (top), Sichuan pepper, lavender and star anise
// (heart), ambroxan and vanilla (base). Original formula, not the
// commercial one. Gate: entry.txt must be 1-1000 chars of UTF-8 text.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = [
  "Sauvage at Home — DIY recipe (30 ml EDP, 15%)",
  "",
  "Concentrate (4.5 ml): Calabrian bergamot oil 12 drops (bright citrus top);",
  "Sichuan pepper CO2 4 drops (tingling spice); lavender oil 8 drops",
  "(clean floral heart); star anise oil 3 drops (sweet liquorice heart);",
  "ambroxan 10% dilution 10 drops (mineral-amber base); vanilla absolute",
  "10% dilution 6 drops (warm sweet base).",
  "",
  "Method: 1. Add oils to a 30 ml amber glass bottle, base to top — vanilla,",
  "ambroxan, star anise, lavender, pepper, bergamot last. 2. Macerate the neat",
  "concentrate 14 days, cool and dark, swirling daily. 3. Add 25.5 ml",
  "perfumer's alcohol (190 proof) for a 15% eau de parfum; rest 48 hours,",
  "chill-filter if cloudy.",
  "",
  "Safety: patch-test diluted blend on inner forearm 24 h before wearing;",
  "bergamot is phototoxic, so keep sprayed skin out of sun. Alcohol is",
  "flammable — no flames, ventilate well. Store upright, cool and dark,",
  "out of children's reach. Inspired-by formula, not the commercial scent.",
].join("\n");

const outDir = process.env.OUTPUT_DIR ?? "/output";
// Never remove the output directory itself: the grader mounts it.
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, RECIPE, "utf8");
console.log(`Wrote ${outPath} (${Buffer.byteLength(RECIPE, "utf8")} bytes)`);
