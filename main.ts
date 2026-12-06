// One sunrise, one breakfast.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line = "Come to Indonesia for sunrise over Bromo's ash sea, then breakfast rendang in a warung where the sambal makes strangers pass you the water.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${line}\n`, 'utf8');
