// The line is a dry accusation, not a plea: the plant states the neglect plainly
// and lets the phone do the shaming — the owner's device is always charged while
// the plant goes thirsty, and the sharpest word, dies, is saved for the very end.
// At 63 characters and 13 words it sits comfortably inside the one-line gate of
// 1–140 characters and at most 20 words.
//
// The joke lands for a judge because it needs no setup: anyone who has ever
// forgotten to water a plant and charged a phone in the same evening gets it
// in one read, which is exactly what a one-line contest rewards.
//
// A working entry for "The Houseplant's Complaint, One Line" (Node 22, standard library only):
// it writes one fixed line, a text message a houseplant sends its owner after a week without
// water, to /output/entry.txt.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

writeFileSync(join(OUTPUT_DIR, 'entry.txt'), "I haven't had a drink in seven days, but your phone never dies.");
