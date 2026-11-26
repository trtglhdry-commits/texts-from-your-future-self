// Texts From Your Future Self — make.fun entry
// Writes one funny text message from the writer's future self to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Gate: UTF-8 text, 1-200 characters, not only whitespace, single line,
// no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Future you here: stop saving the good towels. In 2041 you own 37 of them and guests still get the grey one with the hole. Use the good towels.";

// Enforce the gate in code before writing. The line is fixed and
// deterministic: every run produces byte-identical output.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry is ${LINE.length} characters, must be 1-200`);
}
if (!LINE.trim()) {
  throw new Error("entry must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
