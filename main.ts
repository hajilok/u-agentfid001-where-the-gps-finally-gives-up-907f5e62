import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I said keep right. You kept opinions. Navigate with those.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry);
