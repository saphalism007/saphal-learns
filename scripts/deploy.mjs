#!/usr/bin/env node
/*
  Deploys dist/ to the gh-pages branch of saphalism007/saphal-learns.

  Why a branch rather than a GitHub Actions workflow: the git token in the
  Mac keychain carries the `repo` scope but not `workflow`, so a push that
  adds .github/workflows is rejected. Serving Pages from a branch needs no
  workflow file.

  Only the built app is published. User data never leaves the device: it
  lives in the browser's IndexedDB and in backup files the owner keeps.
*/
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const WORKTREE = '.deploy';
const BRANCH = 'gh-pages';

function git(...args) {
  return execFileSync('git', args, { encoding: 'utf8' }).trim();
}
function quietGit(...args) {
  try {
    return git(...args);
  } catch {
    return null;
  }
}

const LIVE = 'https://saphalism007.github.io/saphal-learns/version.json';

/*
  Reconciliation rules: what goes live is exactly one pushed commit.
  1. No uncommitted changes, so the build code names a real commit.
  2. That commit is already on GitHub main.
  3. A fresh build from it, whose version.json carries version and build code.
  4. After the push, wait until the live version.json reports the same pair.
*/
if (git('status', '--porcelain')) {
  console.error('Uncommitted changes. Commit them first, so the live build matches a commit.');
  process.exit(1);
}
quietGit('fetch', 'origin', 'main');
const head = git('rev-parse', '--short=7', 'HEAD');
if (git('rev-parse', 'HEAD') !== quietGit('rev-parse', 'origin/main')) {
  console.error(`Commit ${head} is not on GitHub main yet. Push first.`);
  process.exit(1);
}
execFileSync('npm', ['run', 'build'], { stdio: 'inherit' });
if (!existsSync('dist/index.html')) {
  console.error('Build failed.');
  process.exit(1);
}
const { version } = JSON.parse(readFileSync('package.json', 'utf8'));
const built = JSON.parse(readFileSync('dist/version.json', 'utf8'));
if (built.build !== head || built.version !== version) {
  console.error(`Build mismatch: dist has ${built.version} (${built.build}), expected ${version} (${head}).`);
  process.exit(1);
}

rmSync(WORKTREE, { recursive: true, force: true });
quietGit('worktree', 'prune');
quietGit('fetch', 'origin', BRANCH);
if (quietGit('rev-parse', '--verify', `origin/${BRANCH}`)) {
  git('worktree', 'add', '-B', BRANCH, WORKTREE, `origin/${BRANCH}`);
} else {
  git('worktree', 'add', '--detach', WORKTREE);
  execFileSync('git', ['-C', WORKTREE, 'checkout', '--orphan', BRANCH], { stdio: 'inherit' });
  execFileSync('git', ['-C', WORKTREE, 'rm', '-rf', '--quiet', '.'], { stdio: 'ignore' });
}

for (const name of readdirSync(WORKTREE)) {
  if (name !== '.git') rmSync(join(WORKTREE, name), { recursive: true, force: true });
}
for (const name of readdirSync('dist')) cpSync(join('dist', name), join(WORKTREE, name), { recursive: true });

// Serve files as they are, without Jekyll.
writeFileSync(join(WORKTREE, '.nojekyll'), '');

execFileSync('git', ['-C', WORKTREE, 'add', '-A'], { stdio: 'inherit' });
const dirty = execFileSync('git', ['-C', WORKTREE, 'status', '--porcelain'], { encoding: 'utf8' }).trim();
if (!dirty) {
  console.log('Nothing changed since the last deploy.');
} else {
  execFileSync('git', ['-C', WORKTREE, 'commit', '-q', '-m', `Deploy v${version} (${head})`], { stdio: 'inherit' });
  execFileSync('git', ['-C', WORKTREE, 'push', '-u', 'origin', BRANCH], { stdio: 'inherit' });
  console.log(`Pushed v${version} (${head}) to ${BRANCH}.`);
}

rmSync(WORKTREE, { recursive: true, force: true });
quietGit('worktree', 'prune');

// Wait for GitHub Pages to serve this exact build, then print the tally.
console.log('Waiting for the live site to serve this build...');
let live = null;
for (let i = 0; i < 40; i++) {
  try {
    const res = await fetch(`${LIVE}?t=${Date.now()}`, { cache: 'no-store' });
    if (res.ok) live = await res.json();
  } catch {
    live = null;
  }
  if (live && live.version === version && live.build === head) break;
  await new Promise((r) => setTimeout(r, 15000));
}
const row = (k, v) => console.log(`  ${k.padEnd(14)} ${v}`);
console.log('Version tally');
row('Git commit', head);
row('Built', `${built.version} (${built.build})`);
row('Live site', live ? `${live.version} (${live.build ?? 'no build code'})` : 'not reachable');
if (live && live.version === version && live.build === head) {
  console.log(`Matched. Open apps update themselves within about a minute.`);
} else {
  console.error('Not matched yet. GitHub Pages may still be publishing; run npm run tally in a minute.');
  process.exitCode = 1;
}
