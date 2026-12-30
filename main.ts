import * as fs from 'node:fs';
import * as path from 'node:path';
import { fileURLToPath } from 'node:url';

const src = path.join(path.dirname(fileURLToPath(import.meta.url)), 'cat.jpg');

if (!fs.existsSync(src)) {
  throw new Error(`Source image is missing: ${src}`);
}

let dest = '/output/entry.png';
let copiedToOutput = false;
try {
  fs.mkdirSync('/output', { recursive: true });
  fs.copyFileSync(src, dest);
  copiedToOutput = true;
} catch {
  // /output is unavailable on non-Linux dev machines; use ./output instead.
}

if (!copiedToOutput) {
  dest = path.join(process.cwd(), 'output', 'entry.png');
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
}

const size = fs.statSync(dest).size;
if (size === 0) {
  throw new Error(`Copied image is empty: ${dest}`);
}

console.log(`${dest} (${size} bytes)`);
