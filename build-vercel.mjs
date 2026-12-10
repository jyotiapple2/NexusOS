
import { cpSync, mkdirSync, rmSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const outDir = join(root, 'public-dist');

rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });

// Automatically copy all HTML files
for (const file of readdirSync(root)) {
  if (file.endsWith('.html')) {
    cpSync(join(root, file), join(outDir, file));
  }
}

// Preserve old Ultimate Arcade links
const arcadeDir = join(outDir, 'Ultimate-Arcade');
mkdirSync(arcadeDir, { recursive: true });

const games = [
  'Ultimate-Arcade.html',
  '2048.html',
  'CircuitConnect.html',
  'Forensic-Grid.html',
  'LogicLock.html',
  'Math.html',
  'Memory.html'
];

for (const game of games) {
  cpSync(join(root, game), join(arcadeDir, game));
}

console.log('NexusOS deployed successfully!');
