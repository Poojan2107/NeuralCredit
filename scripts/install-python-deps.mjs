// Runs after `npm run build`. On Render (or when INSTALL_PYTHON_DEPS=1) it installs the
// Python packages the model needs, so the default "npm install && npm run build" works.
import { execFileSync } from 'node:child_process';

if (!process.env.RENDER && process.env.INSTALL_PYTHON_DEPS !== '1') {
  console.log('[python] Skipping Python install (not on Render).');
  process.exit(0);
}

const python = process.env.PYTHON || 'python3';
const base = ['-m', 'pip', 'install', '--user', '--no-cache-dir', '-r', 'backend/model/requirements.txt'];

const run = (extra = []) =>
  execFileSync(python, [...base, ...extra], { stdio: 'inherit' });

try {
  run();
} catch {
  console.log('[python] Retrying for an externally managed Python install...');
  run(['--break-system-packages']);
}
console.log('[python] Model dependencies installed.');
