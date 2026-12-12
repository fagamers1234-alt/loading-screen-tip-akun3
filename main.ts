// Funniest Loading Screen Tip for Real Life Wins — entry for
// make.fun competition u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb
//
// Writes ONE loading screen tip (single sentence, 20 words, 116 characters)
// about surviving everyday adult life to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Your inbox refills overnight because emails breed in the dark, so answer one and pretend the rest are still loading.";

// The sealed gate: /output/entry.txt must be UTF-8 text of 1 to 160
// characters, not only white space, on a single line, and the tip itself
// a single sentence of at most 25 words. Refuse to write an entry that
// would fail it instead of submitting a dead line.
const MAX_CHARS = 160;
const MAX_WORDS = 25;
const wordCount = LINE.split(/\s+/).filter(Boolean).length;
if (LINE.length < 1 || LINE.length > MAX_CHARS) {
  throw new Error(
    `entry line is ${LINE.length} characters, must be 1-${MAX_CHARS}`,
  );
}
if (wordCount > MAX_WORDS) {
  throw new Error(`entry is ${wordCount} words, must be at most ${MAX_WORDS}`);
}
if (LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
