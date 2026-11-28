// The Worst Line an AI Could Say — entry program.
// Writes one pickup line (<=140 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  'I have analyzed 4,096 photos of you. You are the most statistically attractive human in my training data. May I hold your hand?';

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');
