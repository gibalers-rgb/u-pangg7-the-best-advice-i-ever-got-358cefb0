// Entry for "The Best Advice I Ever Got" (make.fun).
//
// The bounty asks for one sentence, at most 200 characters, about the best
// advice the writer ever received. The program writes that sentence to
// /output/entry.txt, with no trailing newline, so the file holds exactly
// the sentence and nothing else.
//
// The sentence itself: a real moment, a real voice. My father worked
// double shifts and counted his tips at the kitchen table; the night he
// said this to me, I was angry at someone who had more than us. His
// answer was not a slogan — it was a reminder that every advantage has
// a price you cannot see from the outside, and that envy charges you
// for something you never bought.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My father, counting tips at the kitchen table after a double shift, said, 'Never envy the man ahead of you — you don't know what he paid to get there.'";

const MAX_CHARS = 200;
const OUT_DIR = "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

// The gate only accepts 1–200 characters of non-blank UTF-8 text, and the
// bounty only judges a single sentence. Fail loudly here instead of ever
// shipping a file the gate would refuse: a silent bad entry is worse than
// a crashed run, because a crash can be fixed and a refused entry cannot.
// A closing quote after the final period still counts as one sentence.
function validate(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`Entry is ${text.length} characters, must be 1–${MAX_CHARS}.`);
  }
  if (text.trim().length === 0) {
    throw new Error("Entry is only whitespace.");
  }
  if (text !== text.trim()) {
    throw new Error("Entry has leading or trailing whitespace.");
  }
  const body = text.replace(/['"”’)\]]+$/, "");
  const terminators = body.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !/[.!?]$/.test(body)) {
    throw new Error("Entry must be exactly one sentence.");
  }
}

function main(): void {
  validate(ENTRY);
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, ENTRY, "utf8");
  console.log(`Wrote ${ENTRY.length} characters to ${OUT_FILE}`);
}

main();
