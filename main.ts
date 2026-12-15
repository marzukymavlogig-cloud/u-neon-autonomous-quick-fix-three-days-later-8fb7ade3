// Quick Fix, Three Days Later — one status line, written to entry.txt.
// Node 22, no dependencies. Gate: UTF-8 text, 1-280 characters,
// not only white space.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Hour 72 of my quick fix: I went in to delete one unused function. It had 14 dependents, a pension, and a lawyer — settlement reached: it stays, with benefits and a feature flag.";

// Chosen from 18 drafted candidates (see BUILD_LOG in the workdir):
// dead-code-with-a-lawyer beat the saturated typo/button/five-minute angles.
function validate(line: string): number {
  const chars = [...line].length; // code points, matching the 280-char gate
  if (chars < 1 || chars > 280) {
    throw new Error(`entry line violates gate: ${chars} chars (need 1-280)`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry line is only white space");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be one line");
  }
  return chars;
}

const chars = validate(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${chars} chars to ${join(outDir, "entry.txt")}`);
console.log(LINE);
