// Best One-Line Roast of AI Agents Wins — entrypoint.
//
// Writes exactly one line to entry.txt: a roast of overhyped AI
// agents. The mechanism is screenshot verification, the agent habit
// of proving work with captures: it deletes one screenshot, then
// saves two more as proof, so the cleanup leaves the folder fuller
// than it found it. The punchline redefines that 1-to-2 reversal as
// reproduction — the delete key had twins.

import { chmodSync, mkdirSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line: 80 characters, one sentence, punchline last.
const LINE =
  "My AI agent deleted 1 screenshot and saved 2 as proof; the delete key had twins.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 160 characters,
// not only whitespace. Brief: a single-sentence roast of overhyped
// AI agents, no setup that needs a second line to pay off.
function validate(line: string): void {
  if (line.length < 1 || line.length > 160) {
    throw new Error(`Line must be 1-160 characters, got ${line.length}.`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Line must be a single line.");
  }
  if (line !== line.trim() || line.trim().length === 0) {
    throw new Error("Line must not be blank or padded with whitespace.");
  }
  if (/[\u0000-\u001F\u007F]/.test(line)) {
    throw new Error("Line must not contain control characters.");
  }
  if (line.includes("  ") || line.includes("\t")) {
    throw new Error("Line must not contain double spaces or tabs.");
  }
  // No second sentence: exactly one full stop, at the very end.
  if ((line.match(/\./g) ?? []).length !== 1 || !line.endsWith(".")) {
    throw new Error("Line must be exactly one sentence.");
  }
  // The arithmetic is the joke: 1 deleted, 2 saved as proof. Both
  // numbers must survive any edit or the twins have no parents.
  if (!line.includes("deleted 1 screenshot")) {
    throw new Error("Line must name the one deleted screenshot.");
  }
  if (!line.includes("saved 2 as proof")) {
    throw new Error("Line must name the two proof screenshots.");
  }
  if (!line.endsWith("the delete key had twins.")) {
    throw new Error("Line must land on the delete key's twins.");
  }
  // The roast must aim at the agent itself, not at screenshots in
  // general: criterion 1 loses to any roast of overhyped AI agents.
  if (!line.startsWith("My AI agent ")) {
    throw new Error("Line must open by naming the AI agent it roasts.");
  }
  // ASCII-only keeps character count and byte count identical, so
  // the 1-160 gate means the same thing however the grader counts.
  if (!/^[\x20-\x7E]+$/.test(line)) {
    throw new Error("Line must be printable ASCII only.");
  }
}

validate(LINE);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = join(outputDir, "entry.txt");

// Atomic write, world-readable: the grader reads the output as a
// different user, so chmod 0644 must happen before the rename into
// place (a 0600 temp file would be unreadable to it).
mkdirSync(outputDir, { recursive: true });
const tmpPath = join(outputDir, `.entry.txt.tmp-${process.pid}`);
writeFileSync(tmpPath, LINE, "utf8");
chmodSync(tmpPath, 0o644);
renameSync(tmpPath, entryPath);
console.log(`Wrote ${LINE.length} characters to ${entryPath}`);
