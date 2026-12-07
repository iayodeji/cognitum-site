// Walks every scene for every audience at phone, tablet and desktop sizes,
// in portrait and landscape, then resizes live mid-visit.
// Fails on script errors, anything sticking out sideways, or a scene with no room to read.
// Scenes that need a short scroll inside them on small screens are listed, not failed.
const { chromium } = require('playwright');
const path = require('node:path');
const fs = require('node:fs');

const PAGE = 'file://' + path.resolve(__dirname, '../dist/index.html');
const OUT = path.resolve(__dirname, '../test-results');
const AUDIENCES = ['students', 'builders', 'everyday', 'teams'];
const SIZES = [
  [320, 568], [360, 640], [390, 844], [430, 932],       // phones
  [667, 375], [844, 390],                               // phones on their side
  [720, 900], [768, 1024], [1024, 768],                 // side panes and tablets
  [1280, 800], [1440, 900], [1920, 1080], [2560, 1440], // laptops and big screens
];
const SCENES = 11;

// Optional: serve the jsDelivr fonts from a local folder (for machines without internet).
const FONTS = process.env.LOCAL_FONTS;

async function open(browser, w, h, hash) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  if (FONTS) await page.route('https://cdn.jsdelivr.net/**', r => {
    const m = new URL(r.request().url()).pathname.match(/npm\/@([^/]+)\/([^@]+)@[^/]+\/(.*)/);
    r.fulfill({ path: `${FONTS}/${m[1]}-${m[2]}-5.3.1/package/${m[3]}` });
  });
  await page.goto(PAGE + '#' + hash);
  await page.waitForTimeout(1200);
  return { ctx, page, errors };
}

// Measures the scene in view. Content inside a sideways scroller (chips, terminal) is allowed to be wider.
const measure = () => {
  const scene = document.querySelector('.scene.now');
  const col = scene.querySelector('.col');
  const W = innerWidth;
  const scrollsX = el => { for (let p = el.parentElement; p && p !== col; p = p.parentElement) { const o = getComputedStyle(p).overflowX; if (o === 'auto' || o === 'scroll' || o === 'hidden') return true; } return false; };
  let wide = null;
  for (const el of col.querySelectorAll('*')) {
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height || el.closest('[hidden]')) continue;
    if ((r.right > W + 1 || r.left < -1) && !scrollsX(el)) { wide = `${el.id || el.className || el.tagName} ${Math.round(r.left)}..${Math.round(r.right)}`; break; }
  }
  const sr = scene.getBoundingClientRect();
  return {
    k: scene.dataset.k,
    scroll: col.scrollHeight - col.clientHeight,
    room: Math.round(col.clientHeight),
    pageWide: document.documentElement.scrollWidth - W,
    wide,
    offset: Math.round(Math.abs(sr.top) + Math.abs(sr.left)),
  };
};

async function shot(page, name) {
  fs.mkdirSync(OUT, { recursive: true });
  await page.screenshot({ path: path.join(OUT, name + '.png') });
}

async function walk(browser, seg) {
  const fails = [], notes = [];
  for (const [w, h] of SIZES) {
    const { ctx, page, errors } = await open(browser, w, h, seg);
    const scrolls = [];
    for (let i = 0; i < SCENES; i++) {
      await page.waitForTimeout(700);
      const m = await page.evaluate(measure);
      const tag = `${seg} ${w}x${h} ${m.k}`;
      if (m.pageWide > 0) fails.push(`${tag}: page is ${m.pageWide}px wider than the screen`);
      if (m.wide) fails.push(`${tag}: sticks out sideways (${m.wide})`);
      if (m.room < 150 && m.scroll > 10) fails.push(`${tag}: only ${m.room}px of room to read`);
      if (m.scroll > 10) scrolls.push(`${m.k} +${m.scroll}`);
      if (m.pageWide > 0 || m.wide || (m.room < 150 && m.scroll > 10)) await shot(page, `${seg}-${w}x${h}-${m.k}`);
      await page.keyboard.press('ArrowDown');
      await page.waitForTimeout(950);
    }
    if (errors.length) fails.push(`${seg} ${w}x${h}: script error: ${errors.join(' | ')}`);
    if (scrolls.length) notes.push(`${seg} ${w}x${h}: short scroll in ${scrolls.join(', ')}`);
    await ctx.close();
  }
  return { fails, notes };
}

// Resize while a visitor is mid-way through: the scene must stay put and nothing may stick out.
async function liveResize(browser, seg) {
  const fails = [];
  const { ctx, page, errors } = await open(browser, 1280, 800, seg);
  for (let i = 0; i < 4; i++) { await page.keyboard.press('ArrowDown'); await page.waitForTimeout(950); }
  for (const [w, h] of [[390, 844], [844, 390], [768, 1024], [320, 568], [1920, 1080], [1280, 800]]) {
    await page.setViewportSize({ width: w, height: h });
    await page.waitForTimeout(500);
    const m = await page.evaluate(measure);
    const tag = `${seg} live resize to ${w}x${h} (${m.k})`;
    if (m.offset > 2) fails.push(`${tag}: scene slid ${m.offset}px out of place`);
    if (m.pageWide > 0 || m.wide) fails.push(`${tag}: sticks out sideways (${m.wide || m.pageWide + 'px'})`);
    if (m.offset > 2 || m.pageWide > 0 || m.wide) await shot(page, `${seg}-resize-${w}x${h}`);
  }
  if (errors.length) fails.push(`${seg} live resize: script error: ${errors.join(' | ')}`);
  await ctx.close();
  return fails;
}

(async () => {
  const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  const results = await Promise.all(AUDIENCES.map(async seg => {
    const r = await walk(browser, seg);
    r.fails.push(...await liveResize(browser, seg));
    return r;
  }));
  await browser.close();
  const fails = results.flatMap(r => r.fails), notes = results.flatMap(r => r.notes);
  console.log(`Checked ${AUDIENCES.length} audiences × ${SIZES.length} sizes × ${SCENES} scenes, plus live resizing.`);
  if (notes.length) console.log('\nShort scrolls inside a scene (fine on small screens):\n  ' + notes.join('\n  '));
  if (fails.length) { console.log('\nProblems:\n  ' + fails.join('\n  ')); process.exit(1); }
  console.log('\nNo problems found.');
})().catch(e => { console.error(e); process.exit(1); });
