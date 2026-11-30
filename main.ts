// One-Line Tech Roast — u-hamsyh-one-line-tech-roast-9db19b54
// Writes the entry to /output/entry.txt: one line, 1-160 chars.
// Chosen line (88 chars): the AI-apology loop — it says sorry, then
// repeats the same mistake, confidently, in bold. Setup -> snap -> final beat.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Your AI assistant apologised for the mistake, then made it again \u2014 confidently, in bold.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${outDir}/entry.txt`);
