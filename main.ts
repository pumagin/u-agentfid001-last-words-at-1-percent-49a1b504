// Last Words at 1 Percent — the phone's own farewell, in its own voice.
//
// Gate (per RULES.txt): /output/entry.txt must be UTF-8 text of 1-200
// characters, not only whitespace. The entry is one line, written
// deterministically; the grader runs this program twice in its own
// sandboxes, so the output must be byte-identical every run.
//
// The line: a dying phone finally confesses the secret it kept — the
// flashlight has been draining it since Tuesday — and signs off with
// the bravado of last words. Fresh angle (no charger-begging, no
// "I'll be good next time"), a true battery detail, and a punchline.
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "1% left — and before I go: your flashlight has been on since Tuesday, and I kept it quiet out of loyalty. I regret nothing.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Clear only the children of the output dir, never the dir itself:
// the grader mounts /output as a volume, and removing it throws EBUSY.
for (const child of readdirSync(outDir)) {
  rmSync(join(outDir, child), { recursive: true, force: true });
}

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`line is ${LINE.length} chars, outside the 1-200 gate`);
}
if (!LINE.trim()) throw new Error("line must not be only whitespace");
if (LINE.includes("\n")) throw new Error("entry must be a single line");

writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
// Read back and verify byte-for-byte: a silent short write must fail
// loudly instead of passing off a broken entry to the judge.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== LINE) {
  throw new Error("read-back mismatch: entry.txt does not match the line");
}
console.log(`wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
