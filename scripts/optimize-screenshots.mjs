import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dir = path.join(__dirname, '..', 'public', 'screenshots');
const pngs = fs.readdirSync(dir).filter((f) => f.toLowerCase().endsWith('.png'));

console.log('converting', pngs.length, 'PNGs → WebP q90 @ max 960w');

let before = 0;
let after = 0;
let ok = 0;
let fail = 0;

for (const f of pngs) {
  const src = path.join(dir, f);
  const dest = path.join(dir, f.slice(0, -4) + '.webp');
  before += fs.statSync(src).size;
  try {
    // Write to temp first so sharp never sees same in/out path
    const tmp = dest + '.tmp';
    await sharp(src)
      .resize({ width: 960, withoutEnlargement: true, kernel: sharp.kernel.lanczos3 })
      .webp({ quality: 90, effort: 6 })
      .toFile(tmp);
    fs.renameSync(tmp, dest);
    after += fs.statSync(dest).size;
    ok += 1;
    if (ok % 25 === 0) console.log(`... ${ok}/${pngs.length}`);
  } catch (e) {
    fail += 1;
    console.error('FAIL', f, e.message);
  }
}

console.log(`DONE ok=${ok} fail=${fail}`);
console.log(
  `PNG ${(before / 1024 / 1024).toFixed(2)}MB → WebP ${(after / 1024 / 1024).toFixed(2)}MB (saved ${((1 - after / before) * 100).toFixed(1)}%)`
);
