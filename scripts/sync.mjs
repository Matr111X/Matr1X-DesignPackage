#!/usr/bin/env node
/**
 * Pull the live skill into this repo.
 *
 * Usage: node sync.mjs
 *
 * rsyncs ~/.hermes/skills/matr1x-design/ into the repo root, preserving
 * repo-only files (README.md, LICENSE, .gitignore) and skipping
 * scripts/node_modules, .git, and the two non-open-source references
 * (references/atlassian.md, references/apple-hig.md), which stay local-only.
 * Override the live path with MATR1X_DESIGN_LIVE.
 */
import { execSync } from 'node:child_process';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const live = process.env.MATR1X_DESIGN_LIVE || path.join(os.homedir(), '.hermes', 'skills', 'matr1x-design');

console.log(`Syncing ${live} -> ${root}`);
execSync(
  `rsync -a --exclude='scripts/node_modules/' --exclude='.git/' --exclude='references/atlassian.md' --exclude='references/apple-hig.md' '${live}/' '${root}/'`,
  { stdio: 'inherit' }
);
console.log('Done. Review `git status` before committing.');
