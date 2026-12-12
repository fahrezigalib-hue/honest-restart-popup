// Restart Required to Update: The Honest One-Line Popup
// make.fun bounty: u-bryanphan-restart-required-to-update-the-honest-one-38780de7
// Writes the one-line popup entry to entry.txt in the output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Restart now, mid-deadline: this 'security update' adds a Copilot button, resets Edge as your default, breaks your printer, and treats your 40 unsaved tabs as a suggestion.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
