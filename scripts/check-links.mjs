#!/usr/bin/env node
/*
  Link check. Run with `npm run links`.

  1. Internal references (always): every /lesson/, /learn/, template and
     intelligence id used in the source must exist in the content.
  2. External URLs (with --external): requests each https link once and
     lists the ones that fail. Some sites refuse automated requests, so a
     failure means "open it and look", not "definitely broken".
*/
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]));
const files = walk('src').filter((f) => /\.(ts|tsx)$/.test(f));
const read = (f) => readFileSync(f, 'utf8');
const all = files.map(read).join('\n');
const content = files.filter((f) => f.includes('/content/')).map(read).join('\n');

const lessonIds = new Set([...content.matchAll(/^\s{2,4}id: '([a-z0-9-]+)',$/gm)].map((m) => m[1]));
const trackIds = new Set([...read('src/content/tracks.ts').matchAll(/id: '([a-z0-9-]+)'/g)].map((m) => m[1]));
const templateIds = new Set([...read('src/content/templates.ts').matchAll(/id: '(t-[a-z0-9-]+)'/g)].map((m) => m[1]));
const intelIds = new Set([...content.matchAll(/id: '(i-[a-z0-9-]+)'/g)].map((m) => m[1]));

const bad = new Set();
for (const m of all.matchAll(/\/lesson\/([a-z0-9-]+)/g)) if (!lessonIds.has(m[1])) bad.add(`lesson ${m[1]}`);
for (const m of all.matchAll(/lesson: '([a-z0-9-]+)'/g)) if (!lessonIds.has(m[1])) bad.add(`lesson ${m[1]}`);
for (const m of all.matchAll(/\/learn\/([a-z0-9-]+)/g)) if (!trackIds.has(m[1])) bad.add(`track ${m[1]}`);
for (const m of all.matchAll(/templates\?id=(t-[a-z0-9-]+)/g)) if (!templateIds.has(m[1])) bad.add(`template ${m[1]}`);
for (const m of all.matchAll(/intel\?id=(i-[a-z0-9-]+)/g)) if (!intelIds.has(m[1])) bad.add(`intelligence ${m[1]}`);

if (bad.size) {
  console.error(`Broken internal references (${bad.size}):\n  ${[...bad].join('\n  ')}`);
  process.exitCode = 1;
} else {
  console.log(`Internal references ok (${lessonIds.size} ids, ${trackIds.size} tracks, ${templateIds.size} templates).`);
}

if (process.argv.includes('--external')) {
  const urls = [...new Set([...all.matchAll(/https:\/\/[^\s'"`)<>\]\\]+/g)].map((m) => m[0].replace(/[.,;]$/, '')))]
    .filter((u) => !/\$\{|encodeURIComponent|api\.anthropic|nrb\.org\.np\/api/.test(u));
  console.log(`Checking ${urls.length} external links...`);
  const failed = [];
  const check = async (u) => {
    try {
      const r = await fetch(u, { method: 'GET', redirect: 'follow', signal: AbortSignal.timeout(15000), headers: { 'user-agent': 'Mozilla/5.0 (link check)' } });
      if (r.status >= 400) failed.push(`${r.status} ${u}`);
    } catch (e) {
      failed.push(`ERR ${u} (${e.cause?.code ?? e.name})`);
    }
  };
  for (let i = 0; i < urls.length; i += 8) await Promise.all(urls.slice(i, i + 8).map(check));
  console.log(failed.length ? `Needs a look (${failed.length}):\n  ${failed.sort().join('\n  ')}` : 'All external links answered.');
}
