// Opens every screen of the new onboarding (the list in src/cognition/v2-screens.js), plus the index and the handoff pack,
// at phone, tablet and desktop sizes. Fails on script errors or anything that makes the page scroll sideways.
// Then checks the wording rules on every string the screens show (src/cognition/v2-copy.js).
const { chromium } = require('playwright');
const path = require('node:path');
const SCREENS = require('../src/cognition/v2-screens.js');
const COPY = require('../src/cognition/v2-copy.js');
const DIR = 'file://' + path.resolve(__dirname, '../dist/cognition') + '/';
const PAGES = ['v2-index.html', 'v2-handoff.html', ...SCREENS.map(s => s.url)];
const SIZES = [[320, 568], [390, 844], [820, 1180], [1440, 900]];

const RULES = [
  [/—/, 'em dash'],
  [/\bbrain\b/i, 'the word brain'],
  [/one[ -]click/i, '"one click"'],
  [/\bCognition\b/, 'Cognition instead of Cognitum'],
  [/npx cognitum/i, 'an unpublished command'],
];

(async () => {
  const fails = [];
  const ids = new Set(SCREENS.map(s => s.id));
  if (ids.size !== SCREENS.length) fails.push('v2-screens.js: two screens share an id');
  for (const [id, , text] of COPY) {
    if (!ids.has(id)) fails.push(`v2-copy.js: unknown screen ${id}`);
    for (const [re, what] of RULES) if (re.test(text)) fails.push(`${id}: ${what} in "${text}"`);
  }

  const browser = await chromium.launch();
  for (const [w, h] of SIZES) {
    for (const motion of w === 390 ? ['reduce', 'no-preference'] : ['reduce']) {
      const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: motion });
      for (const p of PAGES) {
        const page = await ctx.newPage();
        const errors = [];
        page.on('pageerror', e => errors.push(e.message));
        await page.goto(DIR + p);
        let wide = 0;
        for (let y = 0; y < 3; y++) {
          await page.evaluate(f => scrollTo(0, document.documentElement.scrollHeight * f), y / 2);
          await page.waitForTimeout(motion === 'reduce' ? 80 : 300);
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
  console.log(`v2: ${PAGES.length} pages x ${SIZES.length} sizes, no errors, nothing sideways; ${COPY.length} strings pass the wording rules`);
})();
