// Functional checks in a real browser: auto-advance, pause/resume, keyboard, music toggle,
// replay, link safety and console errors. Needs `npx vite preview --port 4173` running.
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
import { safeHttpsUrl } from '../src/lib/safeUrl.js';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const BASE = process.env.BASE_URL || 'http://localhost:4173/';
const results = [];
const check = async (name, fn) => {
  try {
    await fn();
    results.push(['PASS', name]);
  } catch (e) {
    results.push(['FAIL', `${name} — ${e.message.split('\n')[0]}`]);
  }
};

// Unit: map links must be https only.
await check('safeHttpsUrl blocks unsafe links', () => {
  assert.equal(safeHttpsUrl('javascript:alert(1)'), null);
  assert.equal(safeHttpsUrl('http://maps.example.com'), null);
  assert.equal(safeHttpsUrl('data:text/html,hi'), null);
  assert.equal(safeHttpsUrl(''), null);
  assert.equal(safeHttpsUrl('https://maps.app.goo.gl/abc'), 'https://maps.app.goo.gl/abc');
});

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
const current = () =>
  page
    .locator('.hud-seg')
    .evaluateAll((els) => els.findIndex((e) => e.getAttribute('aria-current') === 'step'));

await page.goto(BASE);
await check('loading screen then Open Invitation button', async () => {
  await page.getByRole('button', { name: 'Open Invitation' }).waitFor({ timeout: 20000 });
});
await page.getByRole('button', { name: 'Open Invitation' }).click();

await check('music starts after the tap (button shows on)', async () => {
  await page.getByRole('button', { name: 'Turn music off' }).waitFor({ timeout: 3000 });
});
await check('auto-advances to scene 2', async () => {
  await page.waitForFunction(
    () => document.querySelectorAll('.hud-seg')[1].getAttribute('aria-current') === 'step',
    null,
    { timeout: 12000 },
  );
});
await check('pause stops progression', async () => {
  await page.getByRole('button', { name: 'Pause' }).click();
  const a = await current();
  const fillA = await page.locator('.hud-seg.is-current .hud-seg-fill').getAttribute('style');
  await page.waitForTimeout(2500);
  assert.equal(await current(), a);
  assert.equal(
    await page.locator('.hud-seg.is-current .hud-seg-fill').getAttribute('style'),
    fillA,
  );
});
await check('Space resumes, Space pauses', async () => {
  await page.locator('body').click({ position: { x: 5, y: 5 } });
  await page.keyboard.press('Space');
  await page.getByRole('button', { name: 'Pause' }).waitFor({ timeout: 1500 });
  await page.keyboard.press('Space');
  await page.getByRole('button', { name: 'Resume' }).waitFor({ timeout: 1500 });
});
await check('ArrowRight / ArrowLeft navigate', async () => {
  const a = await current();
  await page.keyboard.press('ArrowRight');
  assert.equal(await current(), a + 1);
  await page.keyboard.press('ArrowLeft');
  assert.equal(await current(), a);
});
await check('M toggles music', async () => {
  await page.keyboard.press('m');
  await page.getByRole('button', { name: 'Turn music on' }).waitFor({ timeout: 1500 });
  await page.keyboard.press('m');
  await page.getByRole('button', { name: 'Turn music off' }).waitFor({ timeout: 1500 });
});
await check('progress bar jumps to the last scene; Replay returns to scene 1', async () => {
  await page.locator('.hud-seg').last().click();
  await page.getByRole('button', { name: 'Replay', exact: true }).click({ timeout: 10000 });
  assert.equal(await current(), 0);
});
await check('no inline scripts and no external requests', async () => {
  assert.equal(await page.locator('script:not([src])').count(), 0);
  const external = await page.evaluate(() =>
    performance
      .getEntriesByType('resource')
      .map((r) => r.name)
      .filter((u) => !u.startsWith(location.origin)),
  );
  assert.deepEqual(external, []);
});
await check('no console errors', () => assert.deepEqual(errors, []));
await browser.close();

for (const [s, n] of results) console.log(`${s}  ${n}`);
process.exit(results.some(([s]) => s === 'FAIL') ? 1 : 0);
