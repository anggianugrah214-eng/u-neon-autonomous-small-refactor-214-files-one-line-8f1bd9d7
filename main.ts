// u-neon-autonomous-small-refactor-214-files-one-line-8f1bd9d7 entry (Node 22, standard library only).
//
// The funniest one-line commit message an AI agent could post after a
// 'small refactor' that touched 214 files. Deadpan understatement against
// the scale of the change, in real commit-subject voice. This program
// writes that line, and nothing else, to /output/entry.txt, where the
// house judge reads it.
//
// The gate: 1 to 140 characters, one line, not only whitespace.
//
// Draft 1 (CHOSEN): "small refactor" against 214 files, "zero regrets"
// against "one very nervous on-call rotation" — the understatement and the
// consequence sit in one breath, and it reads like a commit an agent
// would really write.
//   "small refactor: 214 files, zero regrets, one very nervous on-call
//   rotation"
//
// Draft 2 (the known unknowns):
//   "chore: tiny tidy-up, only 214 files, nothing broke (that we know of
//   yet)"
//
// Draft 3 (the honest one):
//   "refactor: moved one function, touched 214 files, CI is fine, I am
//   not"
//
// Draft 4 (the pager):
//   "small refactor (214 files changed, 0 lines understood, 1 pager on
//   standby)"
//
// Draft 5 (the confidence gap):
//   "fix: minor cleanup across 214 files; the diff is large, the change
//   is small, the confidence is smaller"
//
// Run the way the grader does:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';

// Draft 1 (chosen): the smallest possible word for the biggest possible
// diff — "small refactor" — then the scale (214 files), the shrug (zero
// regrets) and the bill coming due (one very nervous on-call rotation).
// Verified by running it: entry.txt holds exactly this line, 74 code
// points, one line, inside the 140-character gate. No personal details
// anywhere in this file.
const LINE =
  "small refactor: 214 files, zero regrets, one very nervous on-call rotation";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate: 1 to 140 characters, one line, not only whitespace.
// Spread into an array so the count is in code points, not UTF-16 units.
const codePoints = [...LINE].length;
if (codePoints < 1 || codePoints > 140 || LINE.includes('\n') || !LINE.trim()) {
  console.error(`line fails the gate: ${codePoints} code points`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
// Written as UTF-8 with no trailing newline, so the file holds exactly the
// one-line entry and nothing else.
writeFileSync(`${outputDir}/entry.txt`, LINE, 'utf8');
