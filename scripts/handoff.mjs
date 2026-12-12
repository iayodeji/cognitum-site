// Turns HANDOFF.md into cognition/v2-handoff.html, so the page and the file never drift.
// Handles the Markdown HANDOFF.md uses: headings, paragraphs, lists, tables, code blocks, inline code, bold, links.
const SITE = 'https://iayodeji.github.io/cognitum-site/cognition/';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const slug = s => s.toLowerCase().replace(/<[^>]+>/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function inline(s) {
  const code = [];
  s = s.replace(/``\s?(.+?)\s?``|`([^`]+)`/g, (_, a, b) => `\u0000${code.push(esc(a ?? b)) - 1}\u0000`);
  s = esc(s)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, t, h) => `<a href="${h.startsWith(SITE) ? h.slice(SITE.length) : h}">${t}</a>`);
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${code[i]}</code>`);
}

const cells = row => row.trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map(c => inline(c.trim().replace(/\\\|/g, '|')));

export function render(md) {
  const lines = md.split('\n'), out = [], toc = [];
  for (let i = 0; i < lines.length;) {
    const l = lines[i];
    if (l.startsWith('```')) {
      const body = []; for (i++; i < lines.length && !lines[i].startsWith('```'); i++) body.push(lines[i]);
      out.push(`<pre><code>${esc(body.join('\n'))}</code></pre>`); i++; continue;
    }
    const h = l.match(/^(#{1,4}) (.*)/);
    if (h) {
      const n = h[1].length, t = inline(h[2]), id = slug(h[2]);
      if (n === 2) toc.push(`<a href="#${id}">${t}</a>`);
      out.push(`<h${n} id="${id}">${t}</h${n}>`); i++; continue;
    }
    if (l.startsWith('|')) {
      const rows = []; for (; i < lines.length && lines[i].startsWith('|'); i++) rows.push(lines[i]);
      const [head, , ...body] = rows;
      out.push(`<div class="tw"><table><thead><tr>${cells(head).map(c => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${body.map(r => `<tr>${cells(r).map(c => `<td>${c}</td>`).join('')}</tr>`).join('\n')}</tbody></table></div>`);
      continue;
    }
    const li = l.match(/^(\s*)(-|\d+\.) (.*)/);
    if (li) {
      const tag = /\d/.test(li[2]) ? 'ol' : 'ul', items = [];
      for (; i < lines.length && /^(\s*)(-|\d+\.) /.test(lines[i]); i++) items.push(inline(lines[i].replace(/^(\s*)(-|\d+\.) /, '')));
      out.push(`<${tag}>${items.map(x => `<li>${x}</li>`).join('')}</${tag}>`); continue;
    }
    if (!l.trim()) { i++; continue; }
    const para = []; for (; i < lines.length && lines[i].trim() && !/^(#|\||```|\s*(-|\d+\.) )/.test(lines[i]); i++) para.push(lines[i]);
    out.push(`<p>${inline(para.join(' '))}</p>`);
  }
  return { body: out.join('\n'), toc: toc.join('') };
}

export function page(md) {
  const { body, toc } = render(md);
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>Design handoff · Cognitum</title>
<link rel="icon" href="brain.png">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fontsource-variable/bricolage-grotesque@5.3.1/standard.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fontsource-variable/schibsted-grotesk@5.3.1/wght.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fontsource/silkscreen@5.3.1/400.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fontsource-variable/jetbrains-mono@5.3.1/wght.css">
<link rel="stylesheet" href="shared.css">
<style>
/* Built from HANDOFF.md by scripts/handoff.mjs. Edit the Markdown, not this page. */
:root{--mono:"JetBrains Mono Variable","JetBrains Mono",ui-monospace,monospace}
*{box-sizing:border-box;min-width:0}
html{background:var(--bg);scroll-padding-top:20px}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.6 var(--sans);-webkit-font-smoothing:antialiased}
a{color:var(--lilac);text-underline-offset:3px}
:focus-visible{outline:2px solid var(--lilac);outline-offset:2px}
.skip{position:fixed;left:12px;top:-60px;padding:10px 14px;background:var(--lilac);color:var(--bg);font-weight:650}
.skip:focus{top:12px}
.top{border-bottom:1px solid var(--line)}
.top div{width:min(1180px,100% - 40px);margin:0 auto;display:flex;align-items:center;gap:16px;min-height:64px}
.mark{display:flex;align-items:center;gap:10px;font:780 20px/1 var(--disp);letter-spacing:-.03em;text-decoration:none;color:var(--ink)}
.mark img{width:28px;image-rendering:pixelated}
.top nav{margin-left:auto;display:flex;gap:18px;font-size:15px}
.top nav a{color:var(--soft);text-decoration:none}
.layout{width:min(1180px,100% - 40px);margin:0 auto;display:grid;grid-template-columns:220px minmax(0,1fr);gap:48px;padding:40px 0 96px}
.toc{position:sticky;top:20px;align-self:start;display:grid;gap:2px;font-size:14px}
.toc a{padding:5px 10px;color:var(--soft);text-decoration:none;clip-path:var(--notch)}
.toc a:hover{background:var(--raise);color:var(--ink)}
main h1{font:760 clamp(34px,5vw,52px)/1.02 var(--disp);letter-spacing:-.035em;margin:0 0 16px}
main h2{font:760 30px/1.1 var(--disp);letter-spacing:-.03em;margin:64px 0 14px;padding-top:24px;border-top:1px solid var(--line)}
main h3{font:720 20px/1.2 var(--disp);letter-spacing:-.02em;margin:36px 0 10px}
main p,main li{color:var(--soft);max-width:78ch}
main strong{color:var(--ink)}
main ul,main ol{padding-left:22px}
main li{margin:4px 0}
code{font:.88em var(--mono);color:var(--ink);background:var(--raise);padding:1px 5px;overflow-wrap:anywhere}
pre{margin:16px 0;padding:18px;background:var(--rail);overflow:auto;clip-path:var(--notch8);box-shadow:inset 0 0 0 1px var(--line)}
pre code{background:none;padding:0;font-size:13px;line-height:1.5;overflow-wrap:normal;white-space:pre}
.tw{overflow-x:auto;margin:14px 0}
table{width:100%;border-collapse:collapse;font-size:14px}
th{text-align:left;font:400 9px/1.4 var(--pix);color:var(--mute);padding:8px 14px 8px 0;border-bottom:1px solid var(--line);white-space:nowrap}
td{padding:9px 14px 9px 0;border-bottom:1px solid var(--line);color:var(--soft);vertical-align:top;overflow-wrap:anywhere}
td code{white-space:normal}
@media (max-width:520px){.top nav{display:none}}
@media (max-width:900px){.layout{grid-template-columns:minmax(0,1fr)}.toc{position:static;grid-template-columns:repeat(auto-fill,minmax(160px,1fr))}}
</style>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top"><div><a class="mark" href="v2-index.html"><img src="brain.png" alt="" width="28" height="24">Cognitum</a><nav aria-label="Design screens"><a href="v2-setup.html">Setup</a><a href="v2-workspace.html?welcome=1">Workspace</a><a href="v2-cards.html">Chat cards</a><a href="v2-emails.html">Emails</a></nav></div></header>
<div class="layout"><nav class="toc" aria-label="Sections">${toc}</nav>
<main id="main">
${body}
</main></div>
<script src="v2-proto.js"></script>
<script>if (typeof Proto !== "undefined") Proto.init({ page: "Handoff", onPick: id => document.getElementById(id)?.scrollIntoView(), groups: [] });</script>
</body>
</html>
`;
}
