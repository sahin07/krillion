import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');

function walk(d, acc = []) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) {
      if (['node_modules', '.next', '.git', 'public', 'data'].includes(e.name)) continue;
      walk(p, acc);
    } else if (/\.(tsx?|jsx?|mjs|md)$/.test(e.name)) {
      acc.push(p);
    }
  }
  return acc;
}

const files = walk(root);
let changed = 0;
let refs = 0;

for (const f of files) {
  const t = fs.readFileSync(f, 'utf8');
  if (!t.includes('/screenshots/') || !t.includes('.png')) continue;

  let n = t.replace(/(\/screenshots\/[A-Za-z0-9._-]+)\.png/g, (_, p) => {
    refs += 1;
    return `${p}.webp`;
  });

  // Cache-bust so browsers/CDN fetch new WebP
  n = n.replace(
    /(\/screenshots\/[A-Za-z0-9._-]+\.webp)(\?v=[^"'`\s]+)?/g,
    (m, p, q) => {
      if (!q) return `${p}?v=w1`;
      if (String(q).endsWith('-w') || String(q).includes('w1')) return m;
      return `${p}${q}-w`;
    }
  );

  if (n !== t) {
    fs.writeFileSync(f, n);
    changed += 1;
    console.log('updated', path.relative(root, f));
  }
}

console.log(`DONE files=${changed} png→webp refs≈${refs}`);
