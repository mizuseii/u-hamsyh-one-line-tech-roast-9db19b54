// One-Line Tech Roast — u-hamsyh-one-line-tech-roast-9db19b54
// Writes the entry to /output/entry.txt: one line, 1-160 chars.
// Chosen line (88 chars): the AI-apology loop — it says sorry, then
// repeats the same mistake, confidently, in bold. Setup -> snap -> final beat.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Your AI assistant apologised for the mistake, then made it again \u2014 confidently, in bold.";

// Gate check (kit: /output/entry.txt must be UTF-8 text of 1-160 chars,
// not only whitespace, and a single line — fail loudly instead of
// writing an entry the sealed scorer would reject).
if (ENTRY.trim().length === 0) {
  throw new Error("Entry is blank or whitespace-only");
}
if (ENTRY.length < 1 || ENTRY.length > 160) {
  throw new Error(`Entry is ${ENTRY.length} chars, outside the 1-160 char limit`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("Entry must be exactly one line");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${outDir}/entry.txt`);
