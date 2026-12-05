// Fails if anything that looks like a secret is in the source, the build output or git history.
// Values are never printed: only file, line, pattern name and length.
import { execSync } from 'node:child_process';
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, extname } from 'node:path';

const PATTERNS = {
  'OpenAI/Anthropic key': /\bsk-(?:ant-)?[A-Za-z0-9_-]{20,}/,
  'Stripe live key': /\b(?:sk|rk)_live_[A-Za-z0-9]{16,}/,
  'AWS access key': /\bAKIA[0-9A-Z]{16}\b/,
  'Google API key': /\bAIza[0-9A-Za-z_-]{35}\b/,
  'GitHub token': /\bgh[pousr]_[A-Za-z0-9]{30,}/,
  'Slack token': /\bxox[abprs]-[A-Za-z0-9-]{10,}/,
  'Private key': /-----BEGIN [A-Z ]*PRIVATE KEY-----/,
  'Supabase service role': /service_role/,
  'Password assignment': /password\s*[=:]\s*['"][^'"]{6,}['"]/i,
  'Database URL': /\b(?:postgres|postgresql|mysql|mongodb(?:\+srv)?):\/\/[^\s'"]+:[^\s'"]+@/,
};
const SKIP_DIRS = new Set(['node_modules', '.git', 'screenshots', '.cache']);
const TEXT = new Set([
  '.js',
  '.mjs',
  '.cjs',
  '.jsx',
  '.json',
  '.html',
  '.css',
  '.md',
  '.yml',
  '.yaml',
  '.txt',
  '.py',
  '',
]);

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) {
      if (!SKIP_DIRS.has(name)) yield* walk(p);
    } else if (TEXT.has(extname(name)) && !name.includes('package-lock')) yield p;
  }
}

const hits = [];
const scanText = (label, text) =>
  text.split('\n').forEach((line, i) => {
    for (const [name, re] of Object.entries(PATTERNS)) {
      const m = line.match(re);
      if (m && !label.startsWith('scripts/secret-scan'))
        hits.push(`${label}:${i + 1}  ${name} (${m[0].length} chars)`);
    }
  });

for (const f of walk('.')) scanText(f.replace(/^\.\//, ''), readFileSync(f, 'utf8'));
if (existsSync('.git')) {
  try {
    const hist = execSync(
      'git log -p --all --no-color -- . ":(exclude)package-lock.json" ":(exclude)scripts/secret-scan.mjs"',
      {
        maxBuffer: 1 << 28,
        stdio: ['ignore', 'pipe', 'ignore'],
      },
    ).toString();
    scanText('git-history', hist);
  } catch {
    /* no commits yet */
  }
}
const envFiles = existsSync('.git')
  ? execSync('git ls-files')
      .toString()
      .split('\n')
      .filter((f) => /(^|\/)\.env(?!\.example)/.test(f))
  : [];
envFiles.forEach((f) => hits.push(`${f}  .env file is tracked by git`));

if (hits.length) {
  console.error(`Possible secrets found:\n${hits.join('\n')}`);
  process.exit(1);
}
console.log('Secret scan: clean (source, build output, git history, tracked .env files)');
