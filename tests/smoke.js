// Smoke test against live YouTube: loads the extension into Chromium, opens a video and
// checks that YouTube's elements still land in the tabs. Catches a changed selector in
// SELECTORS (src/content.js) before users do.
//   npm i --no-save playwright@1.62.1 && npx playwright install chromium && node tests/smoke.js
const assert = require('assert');
const path = require('path');
const os = require('os');
const fs = require('fs');
const { chromium } = require('playwright');

const EXT = path.resolve(__dirname, '..');
const VIDEO = 'https://www.youtube.com/watch?v=jNQXAC9IVRw'; // "Me at the zoo": unlikely to disappear
const SHOT = path.join(EXT, 'smoke-failure.png');

(async () => {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'yts-'));
  const ctx = await chromium.launchPersistentContext(profile, {
    channel: 'chromium', // the full browser: headless with extensions
    headless: true,
    locale: 'en-US',
    viewport: { width: 1400, height: 900 },
    args: [`--disable-extensions-except=${EXT}`, `--load-extension=${EXT}`],
  });
  const page = await ctx.newPage();
  try {
    await page.goto(VIDEO);
    // EU cookie consent: decline.
    const reject = page.locator('button:has-text("Reject all")').first();
    if (await reject.isVisible({ timeout: 5000 }).catch(() => false)) {
      await reject.click();
      await page.waitForURL(/youtube\.com\/watch/);
    }

    await page.waitForSelector('#yts-panel', { timeout: 30000 });
    const tabs = () => page.$$eval('#yts-tabs .yts-tab:not([hidden])', (b) => b.map((x) => x.getAttribute('aria-selected') === 'true'));
    await page.waitForFunction(() => document.querySelectorAll('#yts-tabs .yts-tab:not([hidden])').length === 3);

    // Each fixed tab holds YouTube's own element (the selectors still match).
    await page.waitForSelector('#yts-pane-related #related', { state: 'attached', timeout: 20000 });
    await page.waitForSelector('#yts-pane-description #description', { state: 'attached', timeout: 20000 });
    await page.waitForSelector('#yts-pane-comments #comments', { state: 'attached', timeout: 20000 });
    await page.waitForSelector('#yts-pane-related ytd-compact-video-renderer, #yts-pane-related yt-lockup-view-model', { timeout: 20000 });

    // Comments tab: header pinned, comments load.
    await page.keyboard.press('Alt+Shift+Digit3');
    assert.deepStrictEqual(await tabs(), [false, false, true], 'Alt+Shift+3 selects Comments');
    await page.waitForSelector('#yts-pinned-commentsHeader ytd-comments-header-renderer', { timeout: 20000 });
    await page.waitForSelector('#yts-pane-comments ytd-comment-thread-renderer', { timeout: 30000 });

    console.log('smoke ok');
  } catch (e) {
    await page.screenshot({ path: SHOT }).catch(() => {});
    console.error(e);
    process.exitCode = 1;
  } finally {
    await ctx.close();
    fs.rmSync(profile, { recursive: true, force: true });
  }
})();
