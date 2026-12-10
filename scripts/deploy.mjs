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

if (!existsSync('dist/index.html')) {
  console.error('No build found. Run npm run build first.');
  process.exit(1);
}
const { version } = JSON.parse(readFileSync('package.json', 'utf8'));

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
  execFileSync('git', ['-C', WORKTREE, 'commit', '-q', '-m', `Deploy v${version}`], { stdio: 'inherit' });
  execFileSync('git', ['-C', WORKTREE, 'push', '-u', 'origin', BRANCH], { stdio: 'inherit' });
  console.log(`Deployed v${version} to ${BRANCH}. Pages can take a minute or two to update.`);
}

rmSync(WORKTREE, { recursive: true, force: true });
quietGit('worktree', 'prune');
