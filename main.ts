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

// Usage: node main.ts [--help]
// Writes the one-line defense to $MAKEFUN_OUTPUT_DIR/entry.txt
// (or /output/entry.txt when the variable is unset).
if (process.argv.includes("--help")) {
  console.log("Usage: node main.ts [--help]");
  console.log(
    "Writes the one-line food-combo defense to " +
      "$MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt).",
  );
  process.exit(0);
}

// The brief's gate: the entry line must be 1-199 characters. Fail loudly
// instead of silently writing an entry that cannot pass.
if (ENTRY.length < 1 || ENTRY.length > 199) {
  console.error(
    `error: entry line must be 1-199 characters, got ${ENTRY.length}`,
  );
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
