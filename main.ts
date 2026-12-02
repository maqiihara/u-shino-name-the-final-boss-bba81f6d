import { mkdirSync, writeFileSync, readdirSync, rmSync } from "node:fs";
import { join } from "node:path";

// Final boss name: "The Unwritten End"
// Three words, 17 characters — inside the 1-60 character gate.
// An end that was never written: no fate, no script, no mercy.
// It hints at scale and menace without explaining itself, and it
// lands like a last encounter's title when said aloud.
const NAME = "The Unwritten End";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
for (const f of readdirSync(outDir)) {
  rmSync(join(outDir, f), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), NAME, "utf8");
