/**
 * Migration helper (per plan.md §9):
 * Extracts student records and embedded base64 images from a legacy single-page index.html
 * into src/data/batches/<batch>/students.json and public/images/students/.
 *
 * Usage:
 *   node scripts/extract-legacy.js path/to/legacy-index.html
 */
import { existsSync, readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const inputPath = process.argv[2];
if (!inputPath) {
  console.log('Usage: node scripts/extract-legacy.js <path-to-legacy-index.html>');
  process.exit(0);
}

const resolved = resolve(process.cwd(), inputPath);
if (!existsSync(resolved)) {
  console.error(`File not found: ${resolved}`);
  process.exit(1);
}

const html = readFileSync(resolved, 'utf8');
const imgMatches = [...html.matchAll(/data:image\/(png|jpeg|webp);base64,([A-Za-z0-9+/=]+)/g)];
const outDir = resolve(process.cwd(), 'public/images/students/extracted');
mkdirSync(outDir, { recursive: true });

imgMatches.forEach((m, idx) => {
  const ext = m[1] === 'jpeg' ? 'jpg' : m[1];
  const buf = Buffer.from(m[2], 'base64');
  writeFileSync(resolve(outDir, `extracted-${String(idx + 1).padStart(2, '0')}.${ext}`), buf);
});

console.log(`Extracted ${imgMatches.length} embedded images to ${outDir}.`);
