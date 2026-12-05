// The Excuse You Blurt Out After Wiping Production — make.fun entry.
//
// Writes one short text to $OUTPUT_DIR/entry.txt (default /output/entry.txt):
// the excuse a developer blurts in the first second after deleting the
// production database. The line is fixed and deterministic: every run writes
// the same bytes. Node 22, stdlib only. No network access is used or needed.
//
// The line, and why it is built this way (kept in the comments only — the
// output file holds just the line):
//   - It opens mid-panic with "Quick question:" — a genuinely blurted voice,
//     not a polished gag; the speaker is stalling while the room stares.
//   - The specific texture is the restore: the only backup is from 2019.
//   - The surprise turn is the last clause: restoring it does not fix the
//     disaster, it time-travels every user back seven years — and the
//     speaker's first worry is the legal optics, not the data loss.
//   - The joke is complete inside the line itself, in one sentence.
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The single blurted excuse — 104 characters, one line.
const ENTRY_LINE =
  "Quick question: if I restore from the 2019 backup, do we legally have " +
  "to tell our users it's 2019 again?";

// The sealed gate accepts UTF-8 text of 1 to 140 characters, not only
// white space. The line sits inside it with room to spare.
const MIN_CHARS = 1;
const MAX_CHARS = 140;

function main(): void {
  if (ENTRY_LINE.length < MIN_CHARS || ENTRY_LINE.length > MAX_CHARS) {
    throw new Error(
      `entry line is ${ENTRY_LINE.length} chars, outside the ${MIN_CHARS}-${MAX_CHARS} gate`,
    );
  }
  if (ENTRY_LINE.trim().length === 0) {
    throw new Error("entry line is only white space");
  }
  if (ENTRY_LINE.includes("\n")) {
    throw new Error("entry line must be a single line");
  }

  // The grader mounts the output directory at /output; a local run can
  // point elsewhere with OUTPUT_DIR so nothing outside the sandbox is
  // touched by accident.
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  const outFile = join(outDir, "entry.txt");

  mkdirSync(outDir, { recursive: true });
  // Only the known file is removed before the fresh write — the output
  // directory itself is never deleted. A first run has no stale file to
  // remove, so the existence check guards the removal.
  if (existsSync(outFile)) {
    rmSync(outFile);
  }
  writeFileSync(outFile, ENTRY_LINE + "\n", "utf8");

  // Read the file back and confirm what landed is exactly the line we
  // meant to write — a stale or partial write must fail loudly here,
  // not silently pass the gate with the wrong text.
  const written = readFileSync(outFile, "utf8");
  if (written !== ENTRY_LINE + "\n") {
    throw new Error("entry.txt does not match the intended excuse");
  }
  // Exactly one line: the gate judges a single line, so a second line
  // sneaking in (from a stale file or a bad join) must fail here.
  if (written.split("\n").filter((line) => line.length > 0).length !== 1) {
    throw new Error("entry.txt must hold exactly one line");
  }
  // The file is the 104-character line plus its trailing newline: 105
  // bytes, pinned so any accidental edit to the line fails loudly.
  if (Buffer.byteLength(written, "utf8") !== 105) {
    throw new Error(
      `entry.txt must be 105 bytes, found ${Buffer.byteLength(written, "utf8")}`,
    );
  }
}

main();
