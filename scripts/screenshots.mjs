// Screenshots every scene on desktop and phone, failing on console errors.
// Usage: npm run build && npx vite preview --port 4173 &  then  npm run shots [-- --only=phone]
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';

const require = createRequire(import.meta.url);
const { chromium, devices } = require('playwright'); // uses the machine's pre-installed Playwright
const BASE = process.env.BASE_URL || 'http://localhost:4173/';
const OUT = 'screenshots/tmp';
const only = (process.argv.find((a) => a.startsWith('--only=')) || '').split('=')[1];
const settle = Number(process.env.SETTLE_MS || 7600);
mkdirSync(OUT, { recursive: true });

const targets = [
  { name: 'desktop', opts: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 } },
  {
    name: 'phone',
    opts: { ...devices['iPhone 13'], viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 },
  },
].filter((t) => !only || t.name === only);

const browser = await chromium.launch();
let problems = 0;
for (const t of targets) {
  const ctx = await browser.newContext(t.opts);
  const page = await ctx.newPage();
  page.on('console', (m) => {
    if (m.type() === 'error' || m.type() === 'warning') {
      problems += m.type() === 'error' ? 1 : 0;
      console.log(`[${t.name}] console.${m.type()}: ${m.text()}`);
    }
  });
  page.on('pageerror', (e) => {
    problems += 1;
    console.log(`[${t.name}] pageerror: ${e.message}`);
  });
  await page.goto(BASE);
  await page.getByRole('button', { name: 'Open Invitation' }).waitFor({ timeout: 30000 });
  await page.screenshot({ path: `${OUT}/${t.name}-00-intro.png` });
  await page.getByRole('button', { name: 'Open Invitation' }).click();
  await page.getByRole('button', { name: 'Pause' }).click();
  const segs = page.locator('.hud-seg');
  const n = await segs.count();
  for (let i = 0; i < n; i += 1) {
    await segs.nth(i).click();
    await page.waitForTimeout(settle);
    await page.screenshot({ path: `${OUT}/${t.name}-${String(i + 1).padStart(2, '0')}.png` });
    console.log(`[${t.name}] scene ${i + 1} ✓`);
  }
  await ctx.close();
}
await browser.close();
console.log(problems ? `${problems} console errors` : 'no console errors');
process.exit(problems ? 1 : 0);
