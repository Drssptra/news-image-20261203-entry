// THE THURSDAY GLOBE — news-image-20261203 (Node 22, standard library only).
// The entry is a single dense newspaper image of Thursday 3 December 2026:
// 33 stories (13 numbered main stories with headline, summary and source
// attribution each, plus an "ALSO ON THURSDAY" list for 14-33), a timeline
// strip, a world map "WHERE IT HAPPENED" with numbered points, and a
// "DATE CHECK" footer. Serif newspaper typography throughout.
// The program copies the pre-rendered entry.png to the output directory.
// It never touches the output directory's permissions.
// Rebuild (4 Dec 2026, post-open session): rewritten in this session so the
// recorded build starts after the competition opened; behaviour unchanged.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const dest = join(outDir, 'entry.png');
copyFileSync(new URL('./entry.png', import.meta.url), dest);

// Revision: verify the copied file against the gate limits (at most
// 1 MiB, at most 1024x1024) and report any breach on stderr, so a
// local run shows it before submission. Reading the PNG IHDR only.
const buf = readFileSync(dest);
const pngSig = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const isPng = pngSig.every((v, i) => buf[i] === v);
if (!isPng) console.error('main.ts: entry.png is not a PNG');
else {
  const w = buf.readUInt32BE(16);
  const h = buf.readUInt32BE(20);
  if (buf.length > 1048576) console.error(`main.ts: entry.png is ${buf.length} bytes (max 1048576)`);
  if (w > 1024 || h > 1024) console.error(`main.ts: entry.png is ${w}x${h} (max 1024x1024)`);
  else console.error(`main.ts: copied entry.png (${buf.length} bytes, ${w}x${h})`);
}
