// Opens the /cognition website, the setup page, every workspace view (both iterations) and the v2 design screens at phone, tablet and desktop sizes,
// with motion on and off. Fails on script errors or anything that makes the page scroll sideways.
const { chromium } = require('playwright');
const path = require('node:path');

const DIR = 'file://' + path.resolve(__dirname, '../dist/cognition') + '/';
const SIZES = [[320, 568], [360, 780], [390, 844], [820, 1180], [1024, 768], [1440, 900]];
const VIEWS = ['conversation', 'memory', 'skills', 'activity'];
const PAGES = ['index.html', 'setup.html', ...VIEWS.flatMap(v => [`workspace.html?view=${v}`, `workspace.html?view=${v}&repo=design`, `workspace-2.html?view=${v}`])];
// v2 design screens: one key state per page (scripts/handoff.mjs builds v2-handoff.html from HANDOFF.md).
const V2 = ['v2-landing.html', 'v2-setup.html', 'v2-setup.html#connect-chatgpt', 'v2-setup.html#memory', 'v2-setup.html#done', 'v2-consent.html#claude',
  'v2-workspace.html#new-1', 'v2-workspace.html#tab-activity', 'v2-cards.html', 'v2-emails.html', 'v2-handoff.html'];
PAGES.push(...V2);

(async () => {
  const browser = await chromium.launch();
  const fails = [];
  for (const motion of ['reduce', 'no-preference']) {
    for (const [w, h] of SIZES) {
      const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: motion });
      for (const p of PAGES) {
        const page = await ctx.newPage();
        const errors = [];
        page.on('pageerror', e => errors.push(e.message));
        await page.goto(DIR + p);
        // Scroll through so lazy parts (garden, relay, iframe) start, then measure the widest moment.
        let wide = 0;
        for (let y = 0; y < 5; y++) {
          await page.evaluate(f => scrollTo(0, document.documentElement.scrollHeight * f), y / 4);
          await page.waitForTimeout(motion === 'reduce' ? 150 : 600);
          wide = Math.max(wide, await page.evaluate(() => document.documentElement.scrollWidth - innerWidth));
        }
        const at = `${p} ${w}x${h} motion=${motion}`;
        if (errors.length) fails.push(`${at}: ${errors.join('; ')}`);
        if (wide > 0) fails.push(`${at}: page scrolls sideways by ${wide}px`);
        await page.close();
      }
      await ctx.close();
    }
  }
  await browser.close();
  if (fails.length) { console.error(fails.join('\n')); process.exit(1); }
  console.log(`cognition: ${PAGES.length} pages x ${SIZES.length} sizes x 2 motion settings, no errors, nothing sideways`);
})();
