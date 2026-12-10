#!/usr/bin/env node
/*
  Renders every raster icon from public/icon.svg, so the installed icon and
  the in-app logo are always the same drawing. Run: npm run icons
*/
import sharp from 'sharp';
import { readFileSync, writeFileSync } from 'node:fs';

const svg = readFileSync('public/icon.svg', 'utf8');

// Maskable: full-bleed background, artwork kept inside the 80 percent safe zone.
const inner = svg
  .replace(/<svg[^>]*>/, '')
  .replace('</svg>', '')
  .replace(/<rect[^>]*\/>/, '');
const maskable = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" fill="#0f3a33"/><g transform="translate(51.2 51.2) scale(.8)">${inner}</g></svg>`;
writeFileSync('public/icon-maskable.svg', maskable);

// Apple touch icons must be opaque and square: iOS adds its own rounding.
const square = svg.replace(/rx="114"/, 'rx="0"');

const jobs = [
  [svg, 16, 'favicon-16.png'],
  [svg, 32, 'favicon-32.png'],
  [square, 180, 'apple-touch-icon.png'],
  [square, 167, 'apple-touch-icon-167.png'],
  [square, 152, 'apple-touch-icon-152.png'],
  [svg, 192, 'icon-192.png'],
  [svg, 512, 'icon-512.png'],
  [maskable, 192, 'icon-maskable-192.png'],
  [maskable, 512, 'icon-maskable-512.png'],
  [svg, 1024, 'icon-1024.png'],
];

for (const [source, size, name] of jobs) {
  await sharp(Buffer.from(source), { density: 384 }).resize(size, size).png({ compressionLevel: 9 }).toFile(`public/${name}`);
  console.log(`public/${name}`);
}
