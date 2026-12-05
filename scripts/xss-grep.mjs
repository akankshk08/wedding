// Fails if source code uses an unsafe HTML sink or dynamic code execution.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const SINKS = [
  /dangerouslySetInnerHTML/,
  /\.innerHTML\s*=/,
  /\.outerHTML\s*=/,
  /insertAdjacentHTML/,
  /document\.write/,
  /\beval\s*\(/,
  /new\s+Function\s*\(/,
  /setTimeout\s*\(\s*['"`]/,
  /href=\{?\s*['"`]?javascript:/i,
];
function* walk(d) {
  for (const n of readdirSync(d)) {
    const p = join(d, n);
    if (statSync(p).isDirectory()) yield* walk(p);
    else if (/\.(jsx?|mjs|html)$/.test(n)) yield p;
  }
}
const hits = [];
for (const f of [...walk('src'), 'index.html']) {
  readFileSync(f, 'utf8')
    .split('\n')
    .forEach((line, i) => {
      if (SINKS.some((re) => re.test(line))) hits.push(`${f}:${i + 1}: ${line.trim()}`);
    });
}
// Every target="_blank" link must carry rel="noopener noreferrer".
for (const f of walk('src')) {
  const s = readFileSync(f, 'utf8');
  const blank = (s.match(/target="_blank"/g) || []).length;
  const rel = (s.match(/rel="noopener noreferrer"/g) || []).length;
  if (blank > rel) hits.push(`${f}: target="_blank" without rel="noopener noreferrer"`);
}
if (hits.length) {
  console.error(`Unsafe patterns:\n${hits.join('\n')}`);
  process.exit(1);
}
console.log('XSS grep: clean (no HTML sinks, no eval, safe external links)');
