/* Prototype controls: a panel for designers to jump between states. NOT product UI.
   Toggle with the ` key or the striped tab at the bottom right. Every state has a URL hash,
   so v2-setup.html#connect-chatgpt-failed opens that state directly.
   Usage: Proto.init({ page: "Setup", groups: [["Sign in", [["signin", "Continue with Google"], ...]]], onPick: id => ..., extras: [["Reset", fn]] }) */
"use strict";
const Proto = (() => {
  const css = `
.proto-tab{position:fixed;z-index:200;right:10px;bottom:40px;display:flex;align-items:center;gap:8px;height:28px;padding:0 10px;border:0;font:400 10px/1 "Silkscreen",ui-monospace,monospace;color:#211B21;
 background:repeating-linear-gradient(135deg,#F2EBDD 0 8px,#d9d0c0 8px 16px);box-shadow:0 0 0 2px #211B21;cursor:pointer}
.proto-tab kbd{font:inherit;padding:2px 4px;background:#211B21;color:#F2EBDD}
.proto{position:fixed;z-index:201;right:10px;bottom:76px;width:min(340px,calc(100vw - 20px));max-height:min(72vh,640px);overflow:auto;padding:0 0 10px;color:#211B21;background:#F2EBDD;
 box-shadow:0 0 0 2px #211B21,0 18px 50px rgba(0,0,0,.5);font:13px/1.4 ui-sans-serif,system-ui,sans-serif;scrollbar-width:thin}
@media (max-width:700px){.proto-tab{bottom:72px}.proto{bottom:108px}}
.proto header{position:sticky;top:0;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;background:repeating-linear-gradient(135deg,#F2EBDD 0 8px,#d9d0c0 8px 16px);border-bottom:2px solid #211B21;font:400 10px/1 "Silkscreen",ui-monospace,monospace}
.proto header button{border:0;background:#211B21;color:#F2EBDD;font:inherit;padding:4px 6px;cursor:pointer}
.proto p.note{margin:8px 10px 0;font-size:11.5px;color:#5d4f58}
.proto h4{margin:12px 10px 4px;font:400 9px/1 "Silkscreen",ui-monospace,monospace;color:#5d4f58}
.proto .pg{display:flex;flex-wrap:wrap;gap:4px;padding:0 10px}
.proto .pg button,.proto .pg a{border:1px solid #211B21;background:none;color:#211B21;font:500 12px/1.2 ui-sans-serif,system-ui,sans-serif;padding:5px 7px;cursor:pointer;text-decoration:none}
.proto .pg button:hover,.proto .pg a:hover{background:#211B21;color:#F2EBDD}
.proto .pg button[aria-current=true]{background:#211B21;color:#F2EBDD}
.proto code{font:11px ui-monospace,monospace}
@media print{.proto,.proto-tab{display:none}}`;
  let open = false, cfg = null, panel, tab;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  function draw() {
    const cur = location.hash.slice(1);
    panel.innerHTML = `<header><span>Prototype controls · ${esc(cfg.page)}</span><button type="button" data-proto-close aria-label="Close prototype controls">Close \`</button></header>
<p class="note">For designers and developers only. None of this is product UI. Each state has a link: <code>#state-id</code>.</p>
${cfg.groups.map(([name, states]) => `<h4>${esc(name)}</h4><div class="pg">${states.map(([id, label]) => `<button type="button" data-proto="${esc(id)}" aria-current="${id === cur}" title="#${esc(id)}">${esc(label)}</button>`).join("")}</div>`).join("")}
${cfg.extras?.length ? `<h4>Tools</h4><div class="pg">${cfg.extras.map(([label, fn], i) => typeof fn === "string" ? `<a href="${esc(fn)}">${esc(label)}</a>` : `<button type="button" data-proto-x="${i}">${esc(label)}</button>`).join("")}</div>` : ""}
<h4>Other screens</h4><div class="pg"><a href="v2-landing.html">Landing</a><a href="v2-setup.html">Setup</a><a href="v2-consent.html">Consent</a><a href="v2-workspace.html?welcome=1">Workspace</a><a href="v2-cards.html">Chat cards</a><a href="v2-emails.html">Emails</a><a href="v2-handoff.html">Handoff</a></div>`;
  }
  function toggle(on = !open) { open = on; panel.hidden = !open; tab.setAttribute("aria-expanded", open); if (open) draw(); }
  function pick(id) { history.replaceState(null, "", "#" + id); cfg.onPick(id); if (open) draw(); }
  function init(c) {
    cfg = c;
    const st = document.createElement("style"); st.textContent = css; document.head.append(st);
    tab = document.createElement("button"); tab.type = "button"; tab.className = "proto-tab"; tab.setAttribute("aria-expanded", "false");
    tab.innerHTML = "Prototype <kbd>`</kbd>"; tab.title = "Prototype controls (not product UI)";
    panel = document.createElement("aside"); panel.className = "proto"; panel.hidden = true; panel.setAttribute("aria-label", "Prototype controls");
    document.body.append(tab, panel);
    tab.addEventListener("click", () => toggle());
    panel.addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.proto) pick(b.dataset.proto);
      else if (b.dataset.protoX) { cfg.extras[+b.dataset.protoX][1](); draw(); }
      else if (b.dataset.protoClose !== undefined) toggle(false);
    });
    document.addEventListener("keydown", e => { if (e.key === "`" && !e.target.closest("input, textarea")) { e.preventDefault(); toggle(); } });
  }
  const ids = () => cfg.groups.flatMap(([, s]) => s.map(x => x[0]));
  return { init, pick, ids, redraw: () => open && draw() };
})();
