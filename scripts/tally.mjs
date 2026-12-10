#!/usr/bin/env node
/*
  Version tally: compares package.json, the current git commit, GitHub main
  and the live site. Run with: npm run tally
*/
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const LIVE = 'https://saphalism007.github.io/saphal-learns/version.json';
const git = (...a) => {
  try {
    return execFileSync('git', a, { encoding: 'utf8' }).trim();
  } catch {
    return '';
  }
};
git('fetch', '-q', 'origin', 'main');
const { version } = JSON.parse(readFileSync('package.json', 'utf8'));
const head = git('rev-parse', '--short=7', 'HEAD');
const remote = git('rev-parse', '--short=7', 'origin/main');
let live = null;
try {
  live = await (await fetch(`${LIVE}?t=${Date.now()}`, { cache: 'no-store' })).json();
} catch {
  /* offline */
}
const row = (k, v) => console.log(`  ${k.padEnd(14)} ${v}`);
console.log('Version tally');
row('package.json', version);
row('Local commit', head + (git('status', '--porcelain') ? ' (with uncommitted changes)' : ''));
row('GitHub main', remote);
row('Live site', live ? `${live.version} (${live.build ?? 'no build code'})` : 'not reachable');
// Commits after the live build that touch only docs, tests or tooling need no deploy.
const NOT_APP = /^(docs\/|tests\/|e2e\/|scripts\/|\.claude\/|README\.md$|CHANGELOG\.md$|PROGRESS\.md$|playwright\.config\.ts$)/;
let ok = false;
let note = '';
if (live && live.version === version && head === remote && !git('status', '--porcelain')) {
  if (live.build === head) ok = true;
  else if (live.build) {
    const changed = git('diff', '--name-only', live.build, head).split('\n').filter(Boolean);
    const app = changed.filter((f) => !NOT_APP.test(f));
    ok = changed.length > 0 && app.length === 0;
    note = ok ? ` Later commits change only: ${changed.join(', ')}.` : app.length ? ` App files changed since the live build: ${app.join(', ')}. Deploy.` : '';
  }
}
console.log((ok ? 'Matched.' : 'Not matched.') + note);
process.exitCode = ok ? 0 : 1;
