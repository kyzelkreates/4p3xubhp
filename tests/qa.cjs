const fs = require('fs');
const path = require('path');
const assert = require('assert');
const { chromium } = require(path.join(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES, 'playwright'));

const base = process.env.SHOWCASE_URL || 'http://127.0.0.1:4173';
const output = path.resolve(__dirname, '../qa');
fs.mkdirSync(output, { recursive: true });

async function exerciseDesktop(browser) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
  const problems = [];
  page.on('console', message => { if (message.type() === 'error') problems.push('console: ' + message.text()); });
  page.on('pageerror', error => problems.push('page: ' + error.message));
  await page.goto(base, { waitUntil: 'networkidle' });
  await assert.doesNotReject(() => page.locator('h1').waitFor({ state: 'visible' }));
  assert.match(await page.locator('h1').innerText(), /Audio built/i);
  assert.equal(await page.locator('.product-card').count(), 2);
  assert.equal(await page.locator('.gallery-item').count(), 3);

  await page.locator('[data-view="engineering"]').click();
  assert.equal(await page.locator('.engineering-svg').count(), 1);
  await page.locator('[data-view="exploded"]').click();
  assert.equal(await page.locator('.engineering-svg.exploded').count(), 1);
  await page.locator('.component-chip').nth(4).click();
  assert.notEqual(await page.locator('#component-name').innerText(), 'Continuous Flex Headband');
  await page.locator('#xray-toggle').click();
  assert.equal(await page.locator('#xray-toggle').getAttribute('aria-pressed'), 'true');
  await page.locator('[data-product-select="buds"]').click();
  assert.match(await page.locator('#component-number').innerText(), /^B/);

  await page.locator('#drop-height').evaluate(element => { element.value = '2'; element.dispatchEvent(new Event('input', { bubbles:true })); });
  assert.match(await page.locator('#energy-result').innerText(), /J$/);
  await page.locator('#run-drop').click();

  await page.locator('[data-lab="audio-lab"]').click();
  await page.locator('#sound-level').evaluate(element => { element.value = '85'; element.dispatchEvent(new Event('input', { bubbles:true })); });
  assert.match(await page.locator('#dose-state').innerText(), /EXCEEDED|NEAR/);
  await page.locator('[data-lab="battery-lab"]').click();
  assert.match(await page.locator('#runtime-result-large').innerText(), /^\d/);

  await page.locator('[data-event="pair"]').click();
  await page.locator('[data-event="lesson"]').click();
  await page.locator('[data-event="release"]').click();
  await page.locator('[data-event="reattach"]').click();
  await page.waitForTimeout(650);
  assert.ok(await page.locator('#event-log li').count() >= 5);

  await page.locator('[data-blueprint="flexlock"]').first().click();
  assert.match(await page.locator('#sheet-number').innerText(), /H-020/);
  assert.equal(await page.locator('.blueprint-svg').count(), 1);
  await page.locator('[data-gallery="headphones"]').click();
  assert.equal(await page.locator('#image-dialog').getAttribute('open'), '');
  await page.locator('#image-dialog .dialog-close').click();

  const manifest = await page.request.get(base + '/manifest.webmanifest');
  assert.equal(manifest.status(), 200);
  const sw = await page.request.get(base + '/sw.js');
  assert.equal(sw.status(), 200);
  await page.screenshot({ path: path.join(output, 'desktop.png'), fullPage: true });
  assert.deepEqual(problems, []);
  await page.close();
}

async function exerciseMobile(browser) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
  const problems = [];
  page.on('console', message => { if (message.type() === 'error') problems.push('console: ' + message.text()); });
  page.on('pageerror', error => problems.push('page: ' + error.message));
  await page.goto(base, { waitUntil: 'networkidle' });
  await page.locator('.nav-toggle').click();
  assert.equal(await page.locator('.nav-toggle').getAttribute('aria-expanded'), 'true');
  await page.locator('#primary-nav a[href="#twin"]').click();
  await page.waitForTimeout(250);
  assert.equal(await page.locator('.nav-toggle').getAttribute('aria-expanded'), 'false');
  await page.locator('[data-view="engineering"]').click();
  assert.equal(await page.locator('.engineering-svg').count(), 1);
  const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
  assert.ok(bodyWidth <= 400, 'mobile layout overflows: ' + bodyWidth + 'px');
  await page.screenshot({ path: path.join(output, 'mobile.png'), fullPage: true });
  assert.deepEqual(problems, []);
  await page.close();
}

(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    await exerciseDesktop(browser);
    await exerciseMobile(browser);
    console.log('QA PASS: desktop + mobile interactions, layout, console, manifest and service worker');
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exit(1); });
