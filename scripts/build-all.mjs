import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const root = process.cwd();
const entries = fs.readdirSync(root, { withFileTypes: true });
for (const entry of entries) {
  if (!entry.isDirectory() || entry.name.startsWith('.') || entry.name === 'node_modules') continue;
  const manifest = path.join(root, entry.name, 'manifest.json');
  if (fs.existsSync(manifest)) {
    execFileSync(process.execPath, [path.join(root, 'package.mjs'), entry.name], { stdio: 'inherit' });
  }
}
