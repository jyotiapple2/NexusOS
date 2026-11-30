import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { join } from 'node:path';

const root = process.cwd();
const outDir = join(root, 'public-dist');
const ddDir = join(root, 'digital-doctor-app');

// 1. Clean output directory
rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });

// 2. Copy all original NexusOS static files unchanged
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

// 3. Build Digital Doctor Astro app & copy into public-dist/digital-doctor
execSync('npm run build', {
  cwd: ddDir,
  stdio: 'inherit',
  env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' }
});

cpSync(join(ddDir, 'dist'), join(outDir, 'digital-doctor'), { recursive: true });
console.log('✓ Integrated NexusOS + Digital Doctor built cleanly into public-dist/');
