// Builds dist/: one self-contained index.html, plus the link-preview image.
// PAGE_URL is where the site lives; share links and link previews point there.
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync, readdirSync } from 'node:fs';
import { page as handoffPage } from './handoff.mjs';

const PAGE_URL = process.env.PAGE_URL || 'https://iayodeji.github.io/cognitum-site/';
const root = new URL('..', import.meta.url).pathname;

const brain = readFileSync(root + 'assets/brain.png').toString('base64');
const desc = 'Cognitum gives ChatGPT, Claude, Cursor, Codex and Gemini CLI one shared memory. Tell it once, and every AI you use remembers.';

const head = [
  `<meta name="description" content="${desc}">`,
  `<meta property="og:type" content="website">`,
  `<meta property="og:title" content="Cognitum: tell it once">`,
  `<meta property="og:description" content="${desc}">`,
  `<meta property="og:url" content="${PAGE_URL}">`,
  existsSync(root + 'assets/og.png') && /^https:/.test(PAGE_URL) ? `<meta property="og:image" content="${PAGE_URL}og.png">\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n<meta name="twitter:card" content="summary_large_image">` : '',
].filter(Boolean).join('\n');

let html = readFileSync(root + 'src/index.html', 'utf8');
for (const [k, v] of [['__BRAIN__', brain], ['__PAGE_URL__', PAGE_URL], ['<!--HEAD-->', head]]) {
  if (!html.includes(k)) throw new Error(`Placeholder ${k} is missing from src/index.html`);
  html = html.split(k).join(v);
}

mkdirSync(root + 'dist', { recursive: true });
writeFileSync(root + 'dist/index.html', html);
if (existsSync(root + 'assets/og.png')) copyFileSync(root + 'assets/og.png', root + 'dist/og.png');
console.log(`Built dist/index.html (${(html.length / 1024).toFixed(0)} KB) for ${PAGE_URL}`);

// The Cognitum website and its workspace sandbox: plain files, copied as they are.
mkdirSync(root + 'dist/cognition', { recursive: true });
for (const f of readdirSync(root + 'src/cognition')) copyFileSync(root + 'src/cognition/' + f, root + 'dist/cognition/' + f);
for (const f of ['brain.png', 'pocket-brain-hero.png']) copyFileSync(root + 'assets/' + f, root + 'dist/cognition/' + f);
// The design handoff page is HANDOFF.md, rendered.
writeFileSync(root + 'dist/cognition/v2-handoff.html', handoffPage(readFileSync(root + 'HANDOFF.md', 'utf8')));
console.log('Built dist/cognition/ (website, workspace and the v2 design handoff)');
