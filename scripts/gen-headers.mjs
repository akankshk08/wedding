// Writes vercel.json and public/_headers from security-headers.js. Run: node scripts/gen-headers.mjs
// With --check it only verifies the files are up to date (used in CI).
import { readFileSync, writeFileSync } from 'node:fs';
import { securityHeaders } from '../security-headers.js';

const entries = Object.entries(securityHeaders);
const vercel = {
  $schema: 'https://openapi.vercel.sh/vercel.json',
  cleanUrls: true,
  headers: [
    { source: '/(.*)', headers: entries.map(([key, value]) => ({ key, value })) },
    {
      source: '/static/(.*)',
      headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
    },
  ],
};
const netlify =
  `/*\n${entries.map(([k, v]) => `  ${k}: ${v}`).join('\n')}\n\n` +
  `/static/*\n  Cache-Control: public, max-age=31536000, immutable\n`;
const files = { 'vercel.json': JSON.stringify(vercel, null, 2) + '\n', 'public/_headers': netlify };

let stale = false;
for (const [file, body] of Object.entries(files)) {
  if (process.argv.includes('--check')) {
    let cur = '';
    try {
      cur = readFileSync(file, 'utf8');
    } catch {
      /* missing */
    }
    if (cur !== body) {
      console.error(`${file} is out of date — run node scripts/gen-headers.mjs`);
      stale = true;
    }
  } else writeFileSync(file, body);
}
process.exit(stale ? 1 : 0);
