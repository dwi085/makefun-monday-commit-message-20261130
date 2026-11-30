// The Monday Morning Commit Message — make.fun entry
// Writes one sentence, in the voice of a git commit message,
// explaining why production broke on Monday morning, to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const MESSAGE =
  "hotfix: Monday prod is down because the TLS renewal cron runs on the office printer, and someone unplugged it Friday to charge their phone";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// The sealed scorer accepts UTF-8 text of 1 to 200 characters, not only
// whitespace. Fail loudly here instead of shipping an invalid entry.
const text = MESSAGE.trim();
if (text.length < 1 || text.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${text.length}`);
}
// The entry is one sentence: no line breaks, no second sentence hiding
// behind a period mid-line.
if (text.includes("\n") || text.split(".").filter(Boolean).length !== 1) {
  throw new Error("entry must be exactly one sentence");
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, text, "utf8");
console.log(`wrote ${text.length} characters to ${OUT_FILE}`);
