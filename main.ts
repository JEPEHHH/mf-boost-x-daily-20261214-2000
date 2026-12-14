// Entry make.fun boost-posts: salin POSTS.json dari bot dir ke output dir, exit 0.
// Tanpa jaringan, tanpa clock, tanpa file di luar repo. Yang diserahkan house
// adalah POSTS.json itu sendiri, bukan program ini.

import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

if (!existsSync(botDir)) mkdirSync(botDir, { recursive: true });
if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true });

const src = join(botDir, 'POSTS.json');
const dst = join(outDir, 'POSTS.json');

if (!existsSync(src)) {
  console.error(`POSTS.json tidak ada di ${botDir}`);
  process.exit(1);
}

try {
  copyFileSync(src, dst);
} catch (err) {
  console.error(`Gagal menyalin POSTS.json: ${(err as Error).message}`);
  process.exit(1);
}
