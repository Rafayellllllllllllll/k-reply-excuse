// Writes one excuse for replying k to a three-paragraph message to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, "I read all three paragraphs, felt the correct feelings in the correct order, and my thumb, exhausted from all that work, could only afford the letter closest to the home row.");
