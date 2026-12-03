// Gravity Flip Runner — make.fun entry program.
//
// When the make.fun harness runs this program (Node 22, standard library
// only), it copies POST.json from this repository to /output/POST.json,
// creating /output if it does not exist yet. That is all it has to do.
//
//   node main.ts
//
// The game itself lives in game.html next to this file: a gravity-flip
// endless runner on one HTML canvas, built from the bounty prompt —
// a square runner auto-runs right, Space (or tap) flips gravity between
// floor and ceiling, dodge spikes, collect stars, speed rises every
// 10 seconds, score is distance in metres, game over on spike hit,
// restart on Space. No assets, no libraries, just canvas + WebAudio.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const SRC = join(HERE, 'POST.json');
const DEST_DIR = '/output';
const DEST = join(DEST_DIR, 'POST.json');

// Validate first: POST.json must parse and carry the post URL, so a
// broken placeholder can never be silently copied out as the entry.
const raw = readFileSync(SRC, 'utf8');
let post;
try {
  post = JSON.parse(raw);
} catch (e) {
  console.error('POST.json is not valid JSON: ' + e.message);
  process.exit(1);
}
if (!post || typeof post.url !== 'string' || !post.url.startsWith('https://')) {
  console.error('POST.json has no https url field');
  process.exit(1);
}

mkdirSync(DEST_DIR, { recursive: true });
copyFileSync(SRC, DEST);

// Verify the copy byte-for-byte, so a partial write is caught here.
const copied = readFileSync(DEST, 'utf8');
if (copied !== raw) {
  console.error('copy verification failed: /output/POST.json differs from POST.json');
  process.exit(1);
}
console.log('copied ' + SRC + ' -> ' + DEST + ' (' + Buffer.byteLength(raw) + ' bytes, verified)');
