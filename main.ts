// Entry for "Defend Your Weirdest Food Combo in One Line"
// (make.fun bounty u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870)
//
// Writes a single line (under 200 characters) defending a strange food
// pairing to $MAKEFUN_OUTPUT_DIR/entry.txt, or /output/entry.txt when the
// variable is unset. Node 22, standard library only, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sardines and marmalade on toast: the fish brings the salt, the marmalade brings the bitter orange, and together they taste like a seaside breakfast invented by someone braver than you.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
