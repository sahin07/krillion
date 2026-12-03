import sharp from 'sharp';
import { promises as fs } from 'fs';

const src =
  'C:/Users/SAHIN/.cursor/projects/d-tools-krillionpro/assets/wonderhop-crisp.jpg';
const out = 'd:/tools/krillionpro/public/wonderhop-1920-v3.jpg';
const outPrimary = 'd:/tools/krillionpro/public/wonderhop-1920.jpg';

const m = await sharp(src).metadata();
const w = m.width;
const h = m.height;

const sample = await sharp(src)
  .extract({
    left: Math.round(w * 0.72),
    top: Math.round(h * 0.02),
    width: 80,
    height: 80,
  })
  .raw()
  .toBuffer({ resolveWithObject: true });

let r = 0;
let g = 0;
let b = 0;
const n = sample.info.width * sample.info.height;
for (let i = 0; i < sample.data.length; i += 3) {
  r += sample.data[i];
  g += sample.data[i + 1];
  b += sample.data[i + 2];
}
r = Math.round(r / n);
g = Math.round(g / n);
b = Math.round(b / n);

const pw = Math.round(w * 0.72);
const ph = Math.round(h * 0.22);
const svg = `<svg width="${pw}" height="${ph}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="rgb(${r},${g},${b})"/>
      <stop offset="55%" stop-color="rgb(${Math.min(255, r + 6)},${Math.min(255, g + 10)},${Math.min(255, b + 16)})" stop-opacity="0.97"/>
      <stop offset="100%" stop-color="rgb(${r},${g},${b})" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#g)"/>
</svg>`;

const left = Math.round((w - pw) / 2);
await sharp(src)
  .composite([{ input: Buffer.from(svg), left, top: 0 }])
  .resize(1920, 1080, {
    fit: 'cover',
    position: 'centre',
    kernel: sharp.kernel.lanczos3,
  })
  .sharpen({ sigma: 1.4, m1: 1.25, m2: 0.85 })
  .jpeg({ quality: 96, mozjpeg: true, chromaSubsampling: '4:4:4' })
  .toFile(out);

await fs.copyFile(out, outPrimary);
const st = await fs.stat(out);
console.log('sky', r, g, b, 'saved', Math.round(st.size / 1024) + 'kb');
