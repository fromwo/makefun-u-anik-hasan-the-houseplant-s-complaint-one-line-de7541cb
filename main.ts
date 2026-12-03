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
