// The Funniest Excuse for Missing a Meeting — one English sentence,
// at most 20 words, an employee could say to their boss after
// completely forgetting an important meeting. Writes the entry to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set, for
// local checks). Deterministic: no network, no randomness, no clock.
// Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sorry boss, I rehearsed it so hard in the shower that my brain marked me present.";

function selfCheck(text: string): void {
  const chars = [...text].length;
  // Gate: 1-150 characters; the trailing newline written below counts too.
  if (chars < 1 || chars + 1 > 150) throw new Error(`gate: ${chars} chars, need 1-149`);
  if (!text.trim()) throw new Error("gate: whitespace only");
  // Brief: a single English sentence of at most 20 words.
  const words = text.trim().split(/\s+/).length;
  if (words > 20) throw new Error(`brief: ${words} words, need at most 20`);
  const sentenceEnds = (text.match(/[.!?]/g) ?? []).length;
  if (sentenceEnds !== 1 || !text.endsWith(".")) {
    throw new Error("brief: must be exactly one sentence ending in a period");
  }
  // The joke needs both halves: the over-preparation ("so hard") and
  // the brain marking the speaker present, roll-call style.
  const required = [
    "Sorry boss",
    "rehearsed it so hard",
    "in the shower",
    "my brain marked me present",
  ];
  for (const term of required) {
    if (!text.includes(term)) throw new Error(`missing required element: ${term}`);
  }
}

selfCheck(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${[...ENTRY].length} chars to ${join(outDir, "entry.txt")}`);
