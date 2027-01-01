#!/usr/bin/env node
/**
 * Bump the package version and release to GitHub.
 *
 * Usage: node bump.mjs [patch|minor|major] [--no-push]
 *
 * Reads the version from SKILL.md frontmatter and scripts/package.json (they
 * must match), bumps it per semver, writes both back, syncs the live skill's
 * SKILL.md version if present, then commits, tags vX.Y.Z and pushes.
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { execSync } from 'node:child_process';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');

const args = process.argv.slice(2);
const type = args.find((a) => !a.startsWith('--')) || 'patch';
const push = !args.includes('--no-push');

if (!['patch', 'minor', 'major'].includes(type)) {
  console.error(`Unknown bump type "${type}" (use patch|minor|major).`);
  process.exit(1);
}

const skillPath = path.join(root, 'SKILL.md');
const pkgPath = path.join(here, 'package.json');
const versionRe = /^version:\s*[0-9]+\.[0-9]+\.[0-9]+\s*$/m;

const skill = readFileSync(skillPath, 'utf8');
const m = skill.match(/^version:\s*([0-9]+)\.([0-9]+)\.([0-9]+)\s*$/m);
if (!m) { console.error('version: not found in SKILL.md frontmatter'); process.exit(1); }
const current = `${m[1]}.${m[2]}.${m[3]}`;

const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'));
if (pkg.version !== current) {
  console.error(`Version mismatch: SKILL.md=${current}, package.json=${pkg.version}`);
  process.exit(1);
}

let [ma, mi, pa] = [Number(m[1]), Number(m[2]), Number(m[3])];
if (type === 'major') { ma += 1; mi = 0; pa = 0; }
else if (type === 'minor') { mi += 1; pa = 0; }
else { pa += 1; }
const next = `${ma}.${mi}.${pa}`;

writeFileSync(skillPath, skill.replace(versionRe, `version: ${next}`));
pkg.version = next;
writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n');
console.log(`Bumped ${current} -> ${next} (${type})`);

// Keep the live skill's frontmatter version in sync (if present).
const liveSkillPath = path.join(
  process.env.MATR1X_DESIGN_LIVE || path.join(os.homedir(), '.hermes', 'skills', 'matr1x-design'),
  'SKILL.md'
);
if (existsSync(liveSkillPath)) {
  const live = readFileSync(liveSkillPath, 'utf8');
  if (versionRe.test(live)) {
    writeFileSync(liveSkillPath, live.replace(versionRe, `version: ${next}`));
    console.log(`Live skill version synced -> ${next}`);
  }
}

const run = (cmd) => execSync(cmd, { cwd: root, stdio: 'inherit' });
run('git add SKILL.md scripts/package.json');
run(`git commit -m "chore: release v${next}"`);
run(`git tag v${next}`);
if (push) {
  run('git push origin main');
  run(`git push origin v${next}`);
  console.log(`Released v${next} to origin.`);
} else {
  console.log(`Tagged v${next} locally (push skipped).`);
}
