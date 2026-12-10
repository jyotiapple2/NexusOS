
import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const outDir = join(root, 'public-dist');

// Clean output directory
rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });

// Copy NexusOS static files
const rootAssets = [
  'index.html',
  'KKOBank.html',
  'quize.html',
  'Universe-Search.html',
  'voice.html',
  'Wealth-Race-Cagr-Calculator.html',
  'Ultimate-Arcade'
];

for (const item of rootAssets) {
  const src = join(root, item);
  if (existsSync(src)) {
    cpSync(src, join(outDir, item), { recursive: true });
  }
}

console.log('NexusOS built successfully!');
