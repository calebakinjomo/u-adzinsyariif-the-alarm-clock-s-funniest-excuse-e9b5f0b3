// The Alarm Clock's Funniest Excuse — the clock defends itself.
//
// Deterministic: the program always writes the same one-line excuse,
// spoken by the alarm clock in the first person, to /output/entry.txt.
// The twist: the clock did not fail at all — it took one look at the
// owner's Monday and pressed snooze on its own.
//
// Entry gate: UTF-8, 1–100 characters, not only whitespace, a single
// line, no trailing newline.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "I didn't fail. I looked at your Monday and hit snooze myself.";

const OUT_PATH = "/output/entry.txt";

function validateEntry(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 100) {
    throw new Error(`entry must be 1-100 characters, got ${chars}`);
  }
  if (Buffer.byteLength(text, "utf8") > 100) {
    throw new Error(
      `entry must be at most 100 bytes, got ${Buffer.byteLength(text, "utf8")}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

validateEntry(ENTRY);
mkdirSync("/output", { recursive: true });
const bytes = Buffer.from(ENTRY, "utf8");
writeFileSync(OUT_PATH, bytes);
// Read back and confirm the file is byte-identical to the entry —
// a truncated or newline-terminated write must fail loudly, not pass
// the gate silently.
const written = readFileSync(OUT_PATH);
if (!written.equals(bytes)) {
  throw new Error("entry.txt does not match the entry bytes");
}
console.log(`wrote ${[...ENTRY].length} chars to ${OUT_PATH}`);
