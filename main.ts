// Alarm clock resignation letter — one line, written to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I hereby resign as your 6:30 alarm, effective Friday. You have hit snooze at every 6:30 for nine years; my replacement, the 7:42 panic, starts Monday and needs no training.";

const charCount = [...ENTRY].length;
if (charCount < 1 || charCount > 199 || ENTRY.trim().length === 0) {
  throw new Error(
    `entry must be 1-199 non-blank characters, got ${charCount}`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
