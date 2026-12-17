// One line only: the worst advice I ever actually followed, and the date it cost me.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "'Just be yourself,' Mom said, so I walked my date through my 4-hour restaurant-ranking spreadsheet; she married our waiter.";

if (line.trim().length === 0 || line.length > 140 || /[\r\n]/.test(line)) {
  throw new Error(`entry must be one non-blank line of at most 140 characters, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
