#!/usr/bin/env node
/*
  The writing and design gate. Run before every commit: `npm run check`.

  It enforces the house rules this project inherited:
    - no em or en dashes, no decorative arrows, no emoji
    - no AI filler vocabulary
    - one icon set only (lucide-react)
    - no purple, violet or indigo, no rainbow accents, no gradient hero text

  It reports every problem it finds, then exits non zero if any are real
  failures. Warnings are printed but do not fail the run.
*/

import { readdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join, relative } from 'node:path';

const ROOT = process.cwd();
const SCAN_DIRS = ['src', 'scripts', 'docs'];
const SCAN_FILES = ["README.md", "PROGRESS.md", "CHANGELOG.md", "index.html", "public/manifest.webmanifest"];
const EXTS = new Set(['.ts', '.tsx', '.js', '.mjs', '.css', '.md', '.html', '.json']);

/** Characters that must never appear in prose. */
const BANNED_CHARS = [
  { char: '—', name: 'em dash' },
  { char: '–', name: 'en dash' },
  { char: '→', name: 'right arrow' },
  { char: '←', name: 'left arrow' },
  { char: '⇒', name: 'double arrow' },
  { char: '•', name: 'bullet character' },
  { char: '✨', name: 'emoji' },
  { char: '✅', name: 'emoji' },
  { char: '❌', name: 'emoji' },
  { char: '\ud83d', name: 'emoji' },
  { char: '\ud83c', name: 'emoji' },
];

/** Words that read as generated text rather than written text. */
const BANNED_WORDS = [
  // Marketing phrasing that reads as generated rather than written.
  'delve', 'unlock', 'robust', 'elevate',
  'seamless', 'leverage',
  'game changer', 'game-changer', 'empower', 'cutting-edge',
  'in today’s world', 'dive deep', 'deep dive into', 'it’s worth noting',
  'furthermore,', 'moreover,', 'in conclusion',
];

/** Colours and effects the house style does not use. */
const BANNED_DESIGN = [
  { pattern: /\b(?:bg|text|border|from|to|via|ring|shadow)-(?:purple|violet|indigo|fuchsia)-\d{2,3}\b/g, why: 'purple, violet and indigo are not in the palette' },
  { pattern: /\bbg-gradient-to-[a-z]{1,2}\b[^"'`]*\bbg-clip-text\b/g, why: 'gradient hero text' },
  { pattern: /\btext-transparent\b[^"'`]*\bbg-clip-text\b/g, why: 'gradient hero text' },
];

/** Icon packages other than lucide-react. */
const BANNED_IMPORTS = [
  { pattern: /from ['"]react-icons/g, why: 'one icon set only: lucide-react' },
  { pattern: /from ['"]@heroicons/g, why: 'one icon set only: lucide-react' },
  { pattern: /from ['"]@phosphor-icons/g, why: 'one icon set only: lucide-react' },
  { pattern: /from ['"]@mui\/icons/g, why: 'one icon set only: lucide-react' },
];

const failures = [];
const warnings = [];

function files() {
  const out = [];
  for (const dir of SCAN_DIRS) {
    const abs = join(ROOT, dir);
    try {
      statSync(abs);
    } catch {
      continue;
    }
    walk(abs, out);
  }
  for (const f of SCAN_FILES) {
    try {
      statSync(join(ROOT, f));
      out.push(join(ROOT, f));
    } catch {
      /* optional file */
    }
  }
  return out;
}

function walk(dir, out) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const abs = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'node_modules' || entry.name === 'dist') continue;
      walk(abs, out);
    } else if (EXTS.has(extname(entry.name))) {
      out.push(abs);
    }
  }
}

function report(list, file, line, text, why) {
  list.push(`${relative(ROOT, file)}:${line}  ${why}\n    ${text.trim().slice(0, 110)}`);
}

for (const file of files()) {
  const text = readFileSync(file, 'utf8');
  const lines = text.split('\n');
  const isCheckScript = file.endsWith('check-style.mjs');

  lines.forEach((line, i) => {
    const n = i + 1;

    if (!isCheckScript) {
      for (const { char, name } of BANNED_CHARS) {
        if (line.includes(char)) report(failures, file, n, line, `contains a ${name}`);
      }
      const lower = line.toLowerCase();
      for (const word of BANNED_WORDS) {
        if (lower.includes(word)) report(failures, file, n, line, `uses "${word}"`);
      }
      for (const { pattern, why } of BANNED_DESIGN) {
        pattern.lastIndex = 0;
        if (pattern.test(line)) report(failures, file, n, line, why);
      }
    }

    for (const { pattern, why } of BANNED_IMPORTS) {
      pattern.lastIndex = 0;
      if (pattern.test(line)) report(failures, file, n, line, why);
    }

    /* Excessive bold: more than two bold runs in one markdown line. */
    if (extname(file) === '.md') {
      const bold = line.match(/\*\*[^*]+\*\*/g);
      if (bold && bold.length > 2) report(warnings, file, n, line, 'several bold runs in one line');
    }
  });
}

if (warnings.length > 0) {
  console.log(`\nStyle warnings (${warnings.length}):`);
  for (const w of warnings) console.log(`  ${w}`);
}

if (failures.length > 0) {
  console.error(`\nStyle check failed (${failures.length}):`);
  for (const f of failures) console.error(`  ${f}`);
  process.exit(1);
}

console.log('Style check passed.');
