/* Setup: Sign in → Connect your AI → First memory. Three steps, every state designed.
   Every state has a URL hash (v2-setup.html#connect-chatgpt-failed) and a button in Prototype controls (` key).
   What the real product swaps in is marked ENGINEERING. */
"use strict";
const { esc, icon, card } = Cog;
const $ = id => document.getElementById(id);
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
document.querySelectorAll("[data-i]").forEach(el => el.outerHTML = icon(el.dataset.i, +(el.dataset.s || 20)));

/* ---------- real values (P0) ---------- */
const LINK = "https://www.lamlab.ai/mcp/connector", LINKSHOW = LINK.replace(/^https:\/\//, "");
const CLAUDE_ADD = "https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=Cognitum&connectorUrl=" + encodeURIComponent(LINK);
const GPT_SETTINGS = "https://chatgpt.com/#settings";
const HELP = "mailto:jo@lamlab.ai?subject=" + encodeURIComponent("Help connecting Cognitum");
const WORKSPACE = "v2-workspace.html";
const SLOW_CONNECT = 120e3, SLOW_MEMORY = 180e3; // "taking too long" after 2 min and 3 min
const FLOW_KEY = "cognitum-v2-flow";

const AIS = {
  claude: { name: "Claude", short: "CL", c: "#E8AE8C", where: "claude.ai and the desktop app", how: "One click", free: "Free Claude accounts can add one custom connector.", open: q => "https://claude.ai/new?q=" + encodeURIComponent(q) },
  chatgpt: { name: "ChatGPT", short: "GP", c: "#A9D9C3", where: "chatgpt.com and the desktop app", how: "Six short steps", free: "Works on ChatGPT Free.", open: q => "https://chatgpt.com/?q=" + encodeURIComponent(q) },
  agent: { name: "your coding agent", short: ">_", c: "#A9C6EA", where: "Claude Code, Codex, Cursor, Gemini CLI and more", how: "One command", free: "Your agent signs in through your browser. No API keys." },
};
const AGENTS = { "claude-code": ["Claude Code", "CC", "#E8AE8C"], codex: ["Codex", "CX", "#F2EBDD"], cursor: ["Cursor", "CU", "#A9C6EA"], gemini: ["Gemini CLI", "GE", "#D9CB8C"], other: ["Your coding agent", ">_", "#A9C6EA"] };
const CLAUDE_CODE_CMD = `claude mcp add --transport http cognitum ${LINK}`;
const AGENT_PROMPT = `Add an MCP server named "cognitum" using the URL ${LINK} (HTTP transport). Then start the sign-in for it so I can click Allow.`;
const STARTERS = [
  ["project", "A project", "project", "I’m building a small API for online orders. We use pnpm, never npm."],
  ["answers", "How I like answers", "style", "Keep answers short: the answer first, then one line on why."],
  ["rule", "A rule I repeat", "rules", "Never commit before the tests pass."],
  ["work", "What I’m working on", "work", "I’m writing a pitch deck for a fintech seed round. Keep slides short and data-led."],
  ["interview", "Let {AI} interview me", "notes", ""],
];
/* DRAFT: product to supply the final interview prompt. */
const INTERVIEW = "[Paste-in setup prompt] Interview me so you can save my first Cognitum memories. Ask one short question at a time, five at most: what I’m working on, how I like answers, the tools I use, a rule I repeat, and anything to avoid. Then save each answer to my Cognitum memory and tell me exactly what you saved.";
const PROTO_USER = { first: "Ada", name: "Ada Okafor", email: "ada.okafor@gmail.com" };
const ACCOUNTS = [PROTO_USER, { first: "Ada", name: "Ada Okafor", email: "ada@okafor.studio" }];

/* ---------- state ---------- */
const S = {
  phase: "signin",        // see VIEWS
  note: "",               // signin: "" | cancelled | failed | slow ; email: "" | invalid ; code: "" | wrong | resent | expired | short
  user: null, email: "",
  ai: null, agentTab: "claude-code",
  live: "waiting",        // connect: waiting | connected | slow | failed
  step: 0,                // ChatGPT picture step
  connected: [],          // [{ client, at }]
  starter: "project", text: STARTERS[0][3],
  mem: "compose",         // compose | waiting | slow | failed | undone
  memory: null, undoUntil: 0, copied: true, already: false,
};
const aiName = (ai = S.ai) => ai === "agent" ? AGENTS[S.agentTab][0] : AIS[ai]?.name || "your AI";
const clientOf = (ai = S.ai) => ai === "agent" ? S.agentTab : ai;

let FLOW = {};
try { FLOW = JSON.parse(localStorage.getItem(FLOW_KEY) || "{}") || {}; } catch (_) {}
function saveFlow() {
  const ws = S.user ? `${S.user.first}’s workspace` : FLOW.ws;
  FLOW = { ...FLOW, v: 2, user: S.user, ws: FLOW.wsRenamed ? FLOW.ws : ws, connected: S.connected, memories: S.memory ? [{ ...S.memory }] : [] };
  try { localStorage.setItem(FLOW_KEY, JSON.stringify(FLOW)); } catch (_) {}
}

/* ---------- timers: one for the simulated backend, one for "taking too long" ---------- */
let simT = 0, slowT = 0, undoT = 0;
const clear = () => { clearTimeout(simT); clearTimeout(slowT); };
const sim = (fn, ms) => { clearTimeout(simT); simT = setTimeout(fn, reduced ? Math.min(ms, 900) : ms); };

/* ---------- small pieces ---------- */
const badge = (ai = S.ai, big = true) => ai === "agent"
  ? `<span class="tb${big ? " big" : ""}" style="--a:${AGENTS[S.agentTab][2]}">${AGENTS[S.agentTab][1]}</span>`
  : `<span class="tb${big ? " big" : ""}" style="--a:${AIS[ai].c}">${AIS[ai].short}</span>`;
const okline = (b, s) => `<div class="okline"><span class="okm">${icon("check", 18)}</span><span><b>${b}</b>${s ? `<small>${s}</small>` : ""}</span></div>`;
const hand = () => `<div class="hs" aria-hidden="true">${badge()}<span class="dots">${"<i></i>".repeat(9)}</span><img src="brain.png" alt=""></div>`;
const note = (kind, b, s = "") => `<div class="note n-${kind}" role="${kind === "err" ? "alert" : "status"}"><span class="nm">${kind === "err" ? "!" : kind === "ok" ? icon("check", 14) : "i"}</span><span><b>${b}</b>${s ? `<small>${s}</small>` : ""}</span></div>`;
const cap = n => `<p class="cap">Step ${n} of 3</p>`;
const cpy = (text, label = "Copy") => `<button class="cpy" type="button" data-copy-text="${esc(text)}">${icon("copy", 14)}<span>${label}</span></button>`;
const G = `<svg class="gmark" viewBox="0 0 48 48" width="20" height="20" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.6 5.4 2.6 13.2l7.9 6.2C12.4 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 7l7.4 5.7c4.3-4 6.9-9.9 6.9-17.2z"/><path fill="#FBBC05" d="M10.5 28.6c-.5-1.4-.8-3-.8-4.6s.3-3.2.8-4.6l-7.9-6.2C1 16.5 0 20.1 0 24s1 7.5 2.6 10.8l7.9-6.2z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.4-5.7c-2.1 1.4-4.8 2.3-8.5 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.2C6.6 42.6 14.6 48 24 48z"/></svg>`;

/* the live connection row: waiting / connected / slow / failed */
function liveRow() {
  const n = aiName();
  if (S.live === "connected") return okline(`${n} is connected`, "Moving on…");
  if (S.live === "slow") return `<div class="live-box">${note("warn", "Still waiting. Did you click Allow?", `Cognitum hasn’t heard from ${esc(n)} yet. It can take a minute.`)}
<div class="acts"><button class="btn ghost small" type="button" data-go="steps">Show me the steps</button><button class="btn small" type="button" data-go="retry">Try again</button></div></div>`;
  if (S.live === "failed") return `<div class="live-box">${note("err", `${esc(n)} couldn’t finish connecting.`, "Nothing was changed. Try again, or tell us and we’ll sort it out.")}
<div class="acts"><button class="btn small" type="button" data-go="retry">Try again</button><a class="btn ghost small" href="${HELP}">Get help</a></div></div>`;
  return `<div class="waiting">${hand()}<p class="wait-l" role="status"><span class="spin" aria-hidden="true"></span>Waiting for ${esc(n)}…</p></div>`;
}

/* ---------- picture steps (connect manually) ---------- */
const CLAUDE_SIDE = ["General", "Account", "Privacy", "Billing", "Capabilities", "Connectors"];
const GPT_SIDE = ["General", "Notifications", "Personalization", "Data controls", "Security", "Plugins"];
const MANUAL = {
  claude: [
    { t: "Open Claude on your computer. Click <b>your name</b> at the bottom left, then <b>Settings</b>.", tip: "In the desktop app or at claude.ai, it’s the same menu.",
      m: { url: "Claude", side: ["New chat", "Chats", "Projects"], me: 1, pop: ["Settings", "Language", "Get help", "Log out"], popHi: 0 } },
    { t: "Click <b>Connectors</b>.", tip: "It’s in the list on the left of Settings.", m: { url: "Claude · Settings", side: CLAUDE_SIDE, sideHi: 5, title: "General", rows: ["Full name", "Appearance", "Chat font"] } },
    { t: "Click <b>Add custom connector</b>.", tip: "Some versions show a + first. Choose the custom option, not Browse.", m: { url: "Claude · Settings", side: CLAUDE_SIDE, sideOn: 5, title: "Connectors", rows: ["Drive", "Calendar", "Gmail"], btn: "Add custom connector", btnHi: 1 } },
    { t: "Name it <b>Cognitum</b>, paste the link into <b>MCP server URL</b>, then click <b>Add</b>.", tip: "Free Claude accounts can add one custom connector, and this can be it.",
      m: { url: "Claude · Settings", side: CLAUDE_SIDE, sideOn: 5, title: "Connectors", dlg: { h: "Add custom connector", f: [["Name", "Cognitum"], ["MCP server URL", LINKSHOW, "Paste"]], go: "Add" } } },
    { t: "Click <b>Allow</b> on the Cognitum page.", tip: "This is Cognitum’s own page. You can disconnect any time from your workspace.", m: { url: "lamlab.ai", auth: "Claude", allow: "Allow" } },
    { t: "Open a new chat and ask <b>What do you remember about me?</b>", tip: "Nothing saved yet? Tell it one thing to remember first.", m: { url: "Claude", side: ["New chat", "Chats", "Projects"], chat: 1 } },
  ],
  /* Tested on ChatGPT Free, no developer mode, 12 Dec 2026. Keep word for word. */
  chatgpt: [
    { t: "Open <b>Settings</b>: click your name at the bottom left, then Settings.", tip: "The desktop app and chatgpt.com use the same menu.",
      m: { url: "chatgpt.com", side: ["New chat", "Library", "Projects"], me: 1, pop: ["Personalization", "Settings", "Help", "Log out"], popHi: 1 } },
    { t: "Click <b>Plugins</b>, under Integrations.", tip: "Scroll the list a little if you don’t see it.", m: { url: "chatgpt.com · Settings", side: GPT_SIDE, sideHi: 5, title: "General", rows: ["Theme", "Language", "Spoken language"] } },
    { t: "Click <b>Add</b>, then <b>Add custom MCP server</b>.", tip: "It’s at the top right of Plugins.", m: { url: "chatgpt.com · Plugins", side: GPT_SIDE, sideOn: 5, title: "Plugins", rows: ["Email", "Drive", "Calendar"], btn: "Add", menu: ["Browse plugins", "Add custom MCP server"], menuHi: 1 } },
    { t: "Name it <b>Cognitum</b>, paste the link as the <b>URL</b>, and set Authentication to <b>OAuth</b>.", tip: "Leave the icon and description empty.",
      m: { url: "chatgpt.com · Plugins", side: GPT_SIDE, sideOn: 5, title: "Plugins", dlg: { h: "Add custom MCP server", f: [["Name", "Cognitum"], ["URL", LINKSHOW, "Paste"], ["Authentication", "OAuth", "Choose"]] } } },
    { t: "Tick <b>I understand and want to continue</b>, then click <b>Create</b>.", tip: "ChatGPT shows this note for every custom server.",
      m: { url: "chatgpt.com · Plugins", side: GPT_SIDE, sideOn: 5, title: "Plugins", dlg: { h: "Add custom MCP server", f: [["Authentication", "OAuth"]], warn: 1, check: 1, go: "Create" } } },
    { t: "On the Cognitum page, click <b>Allow and return</b>.", tip: "ChatGPT brings you back, and this page moves on by itself.", m: { url: "lamlab.ai", auth: "ChatGPT", allow: "Allow and return" } },
  ],
};
const hiAttr = (on, what = "Click") => on ? ` class="hi" data-do="${what}"` : "";
function mock(m) {
  const side = m.side ? `<div class="wside">${m.side.map((s, i) => `<span${i === m.sideHi ? ' class="hi" data-do="Click"' : i === m.sideOn ? ' class="on"' : ""}>${s}</span>`).join("")}<span class="me${m.me ? " hi" : ""}"${m.me ? ' data-do="Click"' : ""}><i></i>Your name</span></div>` : "";
  let main;
  if (m.auth) main = `<div class="wauth"><img src="brain.png" alt=""><b>${m.auth} would like to use your Cognitum memory</b><small>It can recall your memories and save the ones you ask for.</small><span class="wbtn go hi" data-do="Click">${m.allow}</span></div>`;
  else if (m.chat) main = `<div class="wchat"><p class="you">What do you remember about me?</p><p class="ai">You like <b>short answers</b>, and you’re building an <b>orders API</b> with pnpm.</p></div>`;
  else if (m.tools) main = `<div class="wchat"><p class="you">Save this to my Cognitum memory…</p><div class="wcomp"><span class="wbtn hi" data-do="Click">+</span><span>Reply to ${m.tools}…</span></div><div class="wtools"><span>Add photos and files</span><span class="hi" data-do="Switch on">Cognitum <i class="wtog"></i></span></div></div>`;
  else main = `<div class="wmain">${m.title ? `<h4>${m.title}</h4>` : ""}${(m.rows || []).map(r => `<div class="wrow">${r}<i></i></div>`).join("")}${m.btn ? `<span class="wbtn"${hiAttr(m.btnHi && !m.menu)}>${m.btn}</span>` : ""}${m.menu ? `<div class="wmenu">${m.menu.map((x, i) => `<span${hiAttr(i === m.menuHi)}>${x}</span>`).join("")}</div>` : ""}</div>`;
  const pop = m.pop ? `<div class="wpop">${m.pop.map((p, i) => `<span${hiAttr(i === m.popHi)}>${p}</span>`).join("")}</div>` : "";
  const d = m.dlg, dlg = d ? `<div class="wdlg"><div><h4>${d.h}</h4>${d.f.map(([l, v, h]) => `<div class="wfield">${l}<span${hiAttr(!!h, h)}>${v}</span></div>`).join("")}${d.warn ? `<div class="wwarn">Custom MCP servers aren’t verified by ChatGPT.</div>` : ""}${d.check ? `<div class="wcheck hi" data-do="Tick"><i></i>I understand and want to continue</div>` : ""}${d.go ? `<div class="acts"><span class="wbtn">Cancel</span><span class="wbtn go${d.check ? "" : " hi"}"${d.check ? "" : ' data-do="Click"'}>${d.go}</span></div>` : ""}</div></div>` : "";
  return `<div class="win" aria-hidden="true"><div class="wbar"><i></i><i></i><i></i><span>${m.url}</span></div><div class="wbody${m.side ? "" : " solo"}">${side}${main}${pop}${dlg}</div></div>`;
}
/* the same picture steps, compact, inside the stage (ChatGPT) */
function miniWalk(tab) {
  const steps = MANUAL[tab], st = steps[S.step], last = S.step === steps.length - 1;
  return `<div class="mini-walk">${mock(st.m)}
<p class="mw-t"><em>${S.step + 1}</em><span>${st.t}</span></p><p class="mw-tip">${st.tip}</p>
<div class="mw-nav"><ol class="mw-dots" aria-label="Steps">${steps.map((_, i) => `<li><button type="button" data-wstep="${i}" aria-label="Step ${i + 1}" aria-current="${i === S.step ? "step" : "false"}"></button></li>`).join("")}</ol>
<span>${S.step ? `<button class="btn ghost small" type="button" data-wstep="${S.step - 1}">Back</button>` : ""}${last ? "" : `<button class="btn small" type="button" data-wstep="${S.step + 1}">Next step</button>`}</span></div></div>`;
}

/* ---------- coding agents ---------- */
function agentPanel() {
  const k = S.agentTab, [n] = AGENTS[k];
  const cmd = k === "claude-code"
    ? `<div class="cmdbar"><code>${esc(CLAUDE_CODE_CMD)}</code>${cpy(CLAUDE_CODE_CMD)}</div><p class="fine">Then run <code>/mcp</code> in Claude Code and click <b>Allow</b> when your browser opens.</p>`
    : k === "other" ? `<p class="fine">Copy the prompt below and paste it into your agent. It adds Cognitum and opens your browser so you can click Allow.</p>`
    : `<div class="cmdwrap"><span class="mocknote">Placeholder · engineering to confirm</span><div class="cmdbar ph"><code>[command from engineering]</code><button class="cpy" type="button" disabled>${icon("copy", 14)}<span>Copy</span></button></div></div><p class="fine">Or paste the prompt below into ${esc(n)}.</p>`;
  return `<div class="atabs2" role="tablist" aria-label="Coding agent">${Object.entries(AGENTS).map(([key, [name]]) => `<button type="button" role="tab" id="at-${key}" data-atab="${key}" aria-selected="${key === k}" tabindex="${key === k ? 0 : -1}" aria-controls="atpanel">${key === "other" ? "Other agents" : name}</button>`).join("")}</div>
<div id="atpanel" role="tabpanel" aria-labelledby="at-${k}" class="atpanel">${cmd}</div>
<div class="pact"><button class="btn ghost" type="button" data-copy-text="${esc(AGENT_PROMPT)}" data-agent-copy>${icon("copy", 16)}<span>Copy prompt for your agent</span></button><details class="vp"><summary class="link">View prompt</summary><p class="ptext">${esc(AGENT_PROMPT)}</p></details></div>
<p class="soon"><span class="tag-soon">Coming soon</span>One command for every agent: <code>npx cognitum connect</code></p>`;
}

/* ---------- the views ---------- */
const STEP_OF = { signin: 1, google: 1, email: 1, code: 1, returning: 1, connect: 2, ai: 2, memory: 3, done: 4 };
const VIEWS = {
  signin: () => `${cap(1)}<h2>Sign in</h2>
<p class="say">${S.note === "slow" ? "Still signing you in. Google can be slow sometimes." : "One click and your workspace is ready."}</p>
${{ cancelled: note("info", "No problem. Try again when you’re ready."), failed: note("err", "Google sign-in didn’t work.", "Try again, or sign in with your email instead."), slow: note("warn", "This is taking longer than usual.", "Try again, or sign in with your email instead.") }[S.note] || ""}
<button class="btn gbtn" type="button" data-go="google"><span class="gwrap">${G}</span>${S.note === "failed" || S.note === "slow" ? "Try Google again" : "Continue with Google"}</button>
<p class="alt"><button class="link" type="button" data-go="email">Use email instead</button></p>
<p class="fine">No card needed. Free plan.</p>`,

  google: () => `<div class="gscreen"><p class="gtag">Google’s screen · shown for the flow only, not ours to design</p>
<div class="gwin"><div class="gbar">${G}<span>Sign in with Google</span></div>
<div class="gbody"><h3>Choose an account</h3><p>to continue to <b>Cognitum</b></p>
<ul class="glist">${ACCOUNTS.map((a, i) => `<li><button type="button" data-account="${i}"><span class="gav" aria-hidden="true">${a.first[0]}</span><span><b>${esc(a.name)}</b><small>${esc(a.email)}</small></span></button></li>`).join("")}
<li><button type="button" data-account="other"><span class="gav o" aria-hidden="true">+</span><span><b>Use another account</b></span></button></li></ul>
<p class="gfine">Google will share your name, email and profile picture with Cognitum.</p>
<div class="gfoot"><button class="link" type="button" data-go="cancel-google">Cancel</button></div></div></div></div>`,

  returning: () => `${cap(1)}<h2>Welcome back, ${esc(S.user.first)}</h2><p class="say">${esc(aiName(S.connected[0]?.client === "chatgpt" ? "chatgpt" : "claude"))} is already connected. Opening your workspace…</p>
<div class="waiting"><p class="wait-l" role="status"><span class="spin" aria-hidden="true"></span>Opening your workspace</p></div>
<div class="row"><a class="link" href="${WORKSPACE}">Open it now</a></div>`,

  email: () => `${cap(1)}<h2>Sign in with email</h2>
<p class="say">We’ll send you a 6-digit code. No password.</p>
<label class="lbl" for="email">Your email</label><input class="mem v2in" id="email" type="email" inputmode="email" placeholder="you@company.com" autocomplete="email" value="${esc(S.email)}"${S.note === "invalid" ? ' aria-invalid="true" aria-describedby="emailErr"' : ""}>
${S.note === "invalid" ? `<p class="ferr" id="emailErr">That email doesn’t look right. Check it and try again.</p>` : ""}
<div class="acts"><button class="btn" type="button" data-go="send-code">Send code${icon("next", 18)}</button><button class="link" type="button" data-go="signin">Use Google instead</button></div>`,

  sending: () => `${cap(1)}<h2>Sending your code</h2><div class="waiting"><p class="wait-l" role="status"><span class="spin" aria-hidden="true"></span>Sending a code to ${esc(S.email)}</p></div>`,

  code: () => `${cap(1)}<h2>Check your email</h2>
<p class="say">We sent a 6-digit code to <b>${esc(S.email)}</b>. It works for 10 minutes.</p>
${{ wrong: note("err", "That code isn’t right.", "Check the email and try again."), resent: note("ok", "New code sent.", "Check your inbox. The old code no longer works."), expired: note("err", "That code has expired.", "Send a new one. It takes a second."), short: note("err", "Enter all 6 digits.") }[S.note] || ""}
<label class="lbl" for="code">6-digit code</label><input class="codein" id="code" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="[0-9]*" placeholder="······"${S.note && S.note !== "resent" ? ' aria-invalid="true"' : ""}>
<div class="acts">${S.note === "expired" ? `<button class="btn" type="button" data-go="resend">Send a new code</button>` : `<button class="btn" type="button" data-go="check-code">Continue${icon("next", 18)}</button>`}<button class="link" type="button" data-go="resend">Resend code</button><button class="link" type="button" data-go="email">Use a different email</button></div>`,

  connect: () => `${cap(2)}<h2>Connect your AI</h2>
<p class="say">Pick the one you use most. You can add more later.</p>
<div class="tools">${["claude", "chatgpt", "agent"].map(k => `<button class="tool" type="button" data-pick="${k}">${k === "agent" ? `<span class="tb big" style="--a:${AIS.agent.c}">${icon("term", 22)}</span>` : badge(k)}<span><b>${k === "agent" ? "Connect your coding agent" : "Connect " + AIS[k].name}</b><small>${AIS[k].where} · ${AIS[k].how}</small></span>${icon("next", 20)}</button>`).join("")}</div>
<p class="fine">No API keys. You sign in, then click Allow.</p>`,

  ai: () => {
    const n = esc(aiName()), back = `<button class="link" type="button" data-go="connect">Pick a different AI</button>`;
    if (S.ai === "claude") return `${cap(2)}<h2>Connect Claude</h2>
<p class="say">In Claude, click <b>Add</b>. Then click <b>Allow</b> on the Cognitum page. This page moves on by itself.</p>
${liveRow()}
<div class="row"><a class="link" href="${CLAUDE_ADD}" target="_blank" rel="noopener">Open Claude again</a>${cpy(LINK, "Copy link")}</div>
<div class="row"><a class="link" href="#manual" data-manual="claude">Having trouble? Connect manually</a>${back}</div>`;
    if (S.ai === "chatgpt") return `${cap(2)}<h2>Connect ChatGPT</h2>
<p class="say">ChatGPT has no one-click link yet, so follow these six steps. This page moves on by itself when it’s done.</p>
<div class="pact lead">${cpy(LINK, "Copy link")}<a class="btn ghost" href="${GPT_SETTINGS}" target="_blank" rel="noopener">Open ChatGPT settings${icon("next", 16)}</a></div>
${liveRow()}${miniWalk("chatgpt")}
<div class="row">${back}</div>`;
    return `${cap(2)}<h2>Connect ${n}</h2>
<p class="say">Run one command, or paste a prompt into your agent. Then click <b>Allow</b> when your browser opens.</p>
<div class="agentp">${agentPanel()}</div>${liveRow()}
<div class="row">${back}</div>`;
  },

  memory: () => {
    const n = esc(aiName()), isAgent = S.ai === "agent";
    const head = S.already ? okline(`${n} is already connected`, "So you can go straight to your first memory.") : okline(`${n} is connected`);
    if (S.mem === "waiting" || S.mem === "slow") return `${head}${cap(3)}<h2>Send it in ${n}</h2>
<p class="say">${S.copied ? "The prompt is copied. " : "Couldn’t copy here, so select the prompt and copy it yourself. "}${isAgent ? "Paste it" : "Paste it if it isn’t there already"} and send it. Your memory shows up here as soon as it’s saved.</p>
${S.mem === "slow" ? `${note("warn", "Not showing up? Make sure Cognitum is switched on in that chat.", `In ${n}, click <b>+</b> under the message box and switch on <b>Cognitum</b>. Then send the prompt again.`)}${mock({ url: AIS[S.ai]?.name || n, tools: n })}` : hand()}
<div class="row"><button class="link" type="button" data-go="compose">Change the memory</button>${S.mem === "slow" ? `<a class="link" href="${HELP}">Get help</a>` : ""}</div>`;
    if (S.mem === "failed") return `${head}${cap(3)}<h2>That didn’t save</h2>
${note("err", "Couldn’t save that memory.", `${n} tried, but the save didn’t reach Cognitum. Your connection is fine.`)}
<div class="acts"><button class="btn" type="button" data-go="compose">Try again</button><a class="btn ghost" href="${HELP}">Get help</a></div>`;
    if (S.mem === "undone") return `${cap(3)}<h2>Removed</h2>${note("info", "Your memory was removed. Nothing is kept.")}
<div class="acts"><button class="btn" type="button" data-go="compose">Save a different memory</button></div>`;
    const interview = S.starter === "interview";
    return `${head}${cap(3)}<h2>Your first memory</h2>
<p class="say">Pick a starter or write your own. ${n} saves it, and every AI you connect can use it.</p>
<div class="starters" role="group" aria-label="Starters">${STARTERS.map(([k, l]) => `<button class="chip" type="button" data-starter="${k}" aria-pressed="${S.starter === k}">${esc(l.replace("{AI}", aiName()))}</button>`).join("")}</div>
${interview ? `<p class="say sm">${n} asks you a few short questions, then saves what matters. Takes about two minutes.</p>` : `<label class="sr" for="mem">Your first memory</label><textarea class="mem" id="mem" rows="2" maxlength="220">${esc(S.text)}</textarea>`}
<div class="prompt"><span class="cap">${interview ? "The prompt · draft" : "The prompt"}</span><p id="pr"></p></div>
<div class="acts"><button class="btn" type="button" data-go="send">${icon("copy", 18)}${isAgent ? "Copy the prompt" : `Copy and open ${n}`}</button>${isAgent ? `<span class="fine">Then paste it into ${n}.</span>` : `<button class="link" type="button" data-go="copy-only">Copy the prompt only</button>`}</div>`;
  },

  done: () => {
    const m = S.memory, n = esc(aiName(m ? m.ai : S.ai)), open = AIS[m?.ai]?.open;
    const second = S.connected.length > 1 ? okline(`${esc(aiName(S.ai))} is connected too`, "Both share one memory. Ask it what it remembers.") : "";
    const undo = Date.now() < S.undoUntil ? `<p class="undo"><button class="link" type="button" data-go="undo">Undo</button><span id="undoN"></span></p>` : "";
    return `${second}<p class="cap">You’re set</p><h2>Your first memory is saved</h2>
<div class="first">${card(record(), "div")}<div class="fside"><p>${n} saved it because you asked, so it’s already approved. Every AI you connect can use it now.</p>${undo}</div></div>
<div class="acts end"><a class="btn" href="${WORKSPACE}?memory=${m.id}&amp;welcome=1">Open your workspace${icon("next", 18)}</a><button class="btn ghost" type="button" data-go="connect">Connect another AI</button></div>
<p class="tryit">${open ? `<a class="link" href="${open("What do you remember about me?")}" target="_blank" rel="noopener">Try it in ${n}</a>` : `<b>Try it in ${n}</b>`}<span>: open a new chat and ask <q>What do you remember about me?</q></span></p>`;
  },
};

/* the user's memory as a card: number and dates come from the flow, not the sample */
function record() {
  const m = S.memory;
  return { id: m.id, kind: "memory", topic: m.topic, title: m.title, rule: m.rule, live: true, from: m.client, t: { learned: m.saved_at, approved: m.saved_at }, recallList: [] };
}
function makeMemory() {
  const text = S.starter === "interview" ? "You like short answers and you’re working on a seed-round pitch deck." : S.text.trim();
  const first = text.split(/(?<=[.!?])\s/)[0].replace(/[.!?]$/, "");
  const n = (FLOW.memories?.length || 0) + 1;
  return { id: "MEM-" + String(n).padStart(3, "0"), title: first.length > 44 ? first.slice(0, 43).replace(/\s+\S*$/, "") + "…" : first, rule: text,
    topic: STARTERS.find(s => s[0] === S.starter)?.[2] || "notes", client: clientOf(), ai: S.ai, saved_at: Date.now() };
}
const prompt = () => S.starter === "interview" ? INTERVIEW : `Save this to my Cognitum memory: “${S.text.trim() || "…"}” Then tell me exactly what you saved.`;

/* ---------- render ---------- */
function render(focus = true) {
  const step = S.phase === "sending" ? 1 : STEP_OF[S.phase];
  document.documentElement.dataset.phase = S.phase;
  // ENGINEERING: setup_step_viewed {step: "signin" | "connect" | "memory" | "done"} when the step changes
  $("track").querySelectorAll("li").forEach((li, i) => {
    li.dataset.state = i + 1 < step ? "done" : i + 1 === step ? "now" : "todo";
    li.querySelector("em").innerHTML = i + 1 < step ? icon("check", 14) : i + 1;
  });
  $("track").setAttribute("aria-label", `Setup steps, step ${Math.min(step, 3)} of 3`);
  $("stage").innerHTML = VIEWS[S.phase]();
  $("freeNote").textContent = S.ai ? AIS[S.ai].free : "Free Claude accounts can add one custom connector. ChatGPT works on Free too.";
  if ($("pr")) syncPrompt();
  if (S.phase === "done" && !reduced && Date.now() < S.undoUntil) $("stage").querySelector(".card")?.classList.add("just");
  if (focus) { const h = $("stage").querySelector("h2"); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } }
  if (innerWidth <= 620 && step > 1 && S.scrolledFor !== S.phase) { S.scrolledFor = S.phase; mobileTop(); }
  Proto.redraw();
}
function mobileTop() {
  const hdr = document.querySelector(".top"), off = (hdr ? hdr.offsetHeight : 0) + 12;
  window.scrollTo(0, Math.max(0, $("stage").getBoundingClientRect().top + window.scrollY - off));
}
function syncPrompt() {
  $("pr").innerHTML = esc(prompt()).replace(/“(.*)”/, "“<b>$1</b>”").replace("[Paste-in setup prompt]", '<span class="ph">[Paste-in setup prompt]</span>');
}
let toastT = 0;
function toast(msg) { const t = $("toast"); t.innerHTML = `<img src="brain.png" alt="">${esc(msg)}`; t.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("on"), 4200); }
async function copy(text) {
  try { await navigator.clipboard.writeText(text); return true; }
  catch (_) { const t = document.createElement("textarea"); t.value = text; t.style.position = "fixed"; t.style.opacity = "0"; document.body.append(t); t.select(); let ok = false; try { ok = document.execCommand("copy"); } catch (_) {} t.remove(); return ok; }
}
async function flashCopy(b) {
  const label = b.querySelector("span:last-child"), was = b.dataset.was || label.textContent; b.dataset.was = was;
  const ok = await copy(b.dataset.copyText);
  label.textContent = ok ? "Copied" : "Couldn’t copy"; b.classList.add("done"); clearTimeout(b._t);
  b._t = setTimeout(() => { label.textContent = was; b.classList.remove("done"); }, 2000);
}

/* ---------- transitions ---------- */
function signedIn(user) {
  S.user = user; S.note = "";
  const back = FLOW.user?.email === user.email && FLOW.connected?.length;
  if (back) { S.connected = FLOW.connected; S.phase = "returning"; render(); sim(() => { location.href = WORKSPACE; }, 1800); return; }
  saveFlow(); // ENGINEERING: account_created, workspace_created (automatic, "{First name}'s workspace")
  S.phase = "connect"; render(); toast(`Welcome, ${user.first}. Your workspace is ready.`);
}
function waitFor() { // start waiting for the AI to connect (polls GET /api/cognition/setup/status every 3 s in the real product)
  clear(); S.live = "waiting";
  slowT = setTimeout(() => { if (S.phase === "ai" && S.live === "waiting") { S.live = "slow"; render(false); } }, SLOW_CONNECT);
  if (S.ai === "claude") sim(landed, 6000); // simulated: Claude's Add + Allow land after a few seconds
}
function landed() { // the connection arrived: ENGINEERING agent_connected {client}
  clear(); S.live = "connected";
  if (!S.connected.some(c => c.client === clientOf())) S.connected.push({ client: clientOf(), at: Date.now() });
  saveFlow(); render(false);
  sim(() => { S.already = false; if (S.memory) { S.phase = "done"; } else { S.phase = "memory"; S.mem = "compose"; } render(); }, 1500);
}
async function send(open) {
  const q = prompt();
  if (S.starter !== "interview" && !S.text.trim()) { $("mem").focus(); return; }
  if (open && AIS[S.ai]?.open) window.open(AIS[S.ai].open(q), "_blank", "noopener");
  S.copied = await copy(q);
  clear(); S.mem = "waiting"; render();
  slowT = setTimeout(() => { if (S.phase === "memory" && S.mem === "waiting") { S.mem = "slow"; render(false); } }, SLOW_MEMORY);
  sim(saved, 5000); // simulated: the memory lands. ENGINEERING first_mcp_call, first_memory_saved {memory_id}
}
function saved() {
  clear(); S.memory = makeMemory(); S.phase = "done"; S.undoUntil = Date.now() + 10e3; saveFlow(); render(); tickUndo();
}
function tickUndo() {
  clearInterval(undoT);
  undoT = setInterval(() => {
    const left = Math.ceil((S.undoUntil - Date.now()) / 1000), el = $("undoN");
    if (left <= 0 || S.phase !== "done") { clearInterval(undoT); $("stage").querySelector(".undo")?.remove(); return; }
    if (el) el.textContent = ` · ${left}s`;
  }, 250);
}

/* ---------- states for Prototype controls and URL hashes ---------- */
function setState(id) {
  clear(); S.note = ""; S.already = false;
  const user = () => { S.user ||= PROTO_USER; };
  const withAI = ai => { user(); S.ai = ai; if (!S.connected.length) S.connected = [{ client: clientOf(ai), at: Date.now() - 6e4 }]; };
  const mem = () => { S.memory ||= { ...makeMemoryFrom(STARTERS[1]), saved_at: Date.now() - 3e4 }; };
  const m = id.match(/^connect-(claude|chatgpt|agent)(?:-(connected|slow|failed|already))?$/);
  if (id === "signin" || id === "signin-cancelled" || id === "signin-failed" || id === "signin-slow") { S.phase = "signin"; S.note = id.split("-")[1] || ""; }
  else if (id === "signin-google") S.phase = "google";
  else if (id === "signin-returning") { S.user = PROTO_USER; S.connected = [{ client: "claude", at: Date.now() - 864e5 }]; S.phase = "returning"; }
  else if (id === "email" || id === "email-invalid") { S.phase = "email"; S.note = id === "email-invalid" ? "invalid" : ""; if (S.note) S.email = "ada.okafor@gmail"; }
  else if (id === "email-sending") { S.email ||= PROTO_USER.email; S.phase = "sending"; }
  else if (id.startsWith("code")) { S.email ||= PROTO_USER.email; S.phase = "code"; S.note = id.split("-")[1] || ""; }
  else if (id === "connect") { user(); S.ai = null; S.phase = "connect"; }
  else if (m && m[2] === "already") { withAI(m[1]); S.already = true; S.phase = "memory"; S.mem = "compose"; }
  else if (m) { user(); S.ai = m[1]; S.step = m[1] === "chatgpt" && m[2] ? 5 : 0; S.phase = "ai"; S.live = m[2] || "waiting"; if (!m[2]) waitFor(); }
  else if (id.startsWith("memory")) { withAI(S.ai || "claude"); S.phase = "memory"; S.mem = id.split("-")[1] || "compose"; S.starter = id === "memory-interview" ? "interview" : S.starter === "interview" ? "project" : S.starter; if (S.mem === "interview") S.mem = "compose"; }
  else if (id === "done" || id === "done-second") { withAI(S.ai || "claude"); mem(); if (id === "done-second") { S.ai = "chatgpt"; S.connected = [{ client: "claude", at: Date.now() - 6e5 }, { client: "chatgpt", at: Date.now() }]; } S.phase = "done"; S.undoUntil = Date.now() + 10e3; tickUndo(); }
  else return false;
  render(); return true;
}
function makeMemoryFrom([key, , topic, text]) { const keep = [S.starter, S.text]; S.starter = key; S.text = text; const m = makeMemory(); [S.starter, S.text] = keep; m.topic = topic; return m; }

const LIVE = ["", "-connected", "-slow", "-failed", "-already"];
Proto.init({
  page: "Setup",
  groups: [
    ["1 · Sign in", [["signin", "Continue with Google"], ["signin-google", "Google account picker"], ["signin-cancelled", "Google cancelled"], ["signin-failed", "Google failed"], ["signin-slow", "Taking too long"], ["signin-returning", "Returning user → workspace"]]],
    ["1 · Email fallback", [["email", "Email"], ["email-invalid", "Invalid email"], ["email-sending", "Sending code"], ["code", "Enter code"], ["code-wrong", "Wrong code"], ["code-resent", "Code resent"], ["code-expired", "Code expired"]]],
    ["2 · Connect your AI", [["connect", "Pick an AI"]]],
    ...["claude", "chatgpt", "agent"].map(ai => [`2 · ${ai === "agent" ? "Coding agent" : AIS[ai].name}`, LIVE.map(s => [`connect-${ai}${s}`, s ? s.slice(1).replace(/^./, c => c.toUpperCase()) : "Waiting"])]),
    ["3 · First memory", [["memory", "Write it"], ["memory-interview", "Let AI interview me"], ["memory-waiting", "Waiting"], ["memory-slow", "Taking too long"], ["memory-failed", "Failed"], ["memory-undone", "Undone"]]],
    ["You’re set", [["done", "You’re set"], ["done-second", "Second AI connected"]]],
  ],
  onPick: setState,
  extras: [["Simulate: it lands now", () => { if (S.phase === "ai") landed(); else if (S.phase === "memory") saved(); else if (S.phase === "returning") location.href = WORKSPACE; }],
    ["Reset flow data", () => { localStorage.removeItem(FLOW_KEY); FLOW = {}; Object.assign(S, { user: null, connected: [], memory: null, ai: null }); setState("signin"); }]],
});

/* ---------- wiring ---------- */
document.addEventListener("click", async e => {
  const b = e.target.closest("button, a"); if (!b) return;
  const d = b.dataset;
  if (d.copyText !== undefined) { flashCopy(b); if (d.agentCopy !== undefined && S.live === "waiting") sim(landed, 6000); return; }
  if (d.account !== undefined) { // picked a Google account (ENGINEERING: Google OAuth returns here)
    S.phase = "signin"; $("stage").innerHTML = `${cap(1)}<h2>Signing you in</h2><div class="waiting"><p class="wait-l" role="status"><span class="spin" aria-hidden="true"></span>One moment</p></div>`;
    const acct = d.account === "other" ? { first: "Sam", name: "Sam Rivera", email: "sam.rivera@gmail.com" } : ACCOUNTS[+d.account];
    sim(() => signedIn(acct), 900); return;
  }
  if (d.pick) { // chose an AI
    S.ai = d.pick; S.step = 0; S.phase = "ai";
    const done = S.connected.find(c => c.client === clientOf());
    if (done && !S.memory) { S.already = true; S.phase = "memory"; S.mem = "compose"; render(); return; }
    if (d.pick === "claude") window.open(CLAUDE_ADD, "_blank", "noopener");
    waitFor(); render(); return;
  }
  if (d.atab) { S.agentTab = d.atab; render(false); $("at-" + d.atab)?.focus(); return; }
  if (d.wstep !== undefined) { S.step = +d.wstep; render(false); if (S.step === 5 && S.live === "waiting") sim(landed, 5000); return; }
  if (d.starter) { S.starter = d.starter; const st = STARTERS.find(s => s[0] === d.starter); if (st[3]) S.text = st[3]; render(false); return; }
  if (d.manual) { openManual(d.manual); return; }
  const go = d.go; if (!go) return;
  if (go === "google") { S.phase = "google"; render(); }
  else if (go === "cancel-google") { S.phase = "signin"; S.note = "cancelled"; render(); }
  else if (go === "signin") { S.phase = "signin"; S.note = ""; render(); }
  else if (go === "email") { S.phase = "email"; S.note = ""; render(); $("email")?.focus(); }
  else if (go === "send-code") {
    const x = $("email").value.trim(); S.email = x;
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(x)) { S.note = "invalid"; render(false); $("email").focus(); return; }
    S.note = ""; S.phase = "sending"; render(); sim(() => { S.phase = "code"; render(); $("code")?.focus(); }, 1000);
  }
  else if (go === "check-code") {
    const c = $("code").value.trim();
    if (!/^\d{6}$/.test(c)) { S.note = "short"; render(false); $("code").focus(); return; }
    const local = S.email.split("@")[0].split(/[._-]/)[0], first = local.charAt(0).toUpperCase() + local.slice(1);
    signedIn({ first, name: first, email: S.email });
  }
  else if (go === "resend") { S.note = "resent"; render(false); $("code")?.focus(); }
  else if (go === "connect") { clear(); S.phase = "connect"; render(); }
  else if (go === "retry") { S.step = 0; waitFor(); render(false); if (S.ai === "claude") window.open(CLAUDE_ADD, "_blank", "noopener"); }
  else if (go === "steps") { if (S.ai === "claude") openManual("claude"); else { S.step = 0; render(false); $("stage").querySelector(".mini-walk, .agentp")?.scrollIntoView({ block: "nearest" }); } }
  else if (go === "send") send(true);
  else if (go === "copy-only") send(false);
  else if (go === "compose") { clear(); S.mem = "compose"; render(); }
  else if (go === "undo") { clearInterval(undoT); S.memory = null; S.undoUntil = 0; saveFlow(); S.phase = "memory"; S.mem = "undone"; render(); }
});
function openManual(tab) {
  document.documentElement.classList.add("manual-open"); M.tab = tab; M.i = 0; renderManual();
  setTimeout(() => $("manual").scrollIntoView({ block: "start", behavior: reduced ? "auto" : "smooth" }), 30);
}
document.addEventListener("input", e => { if (e.target.id === "mem") { S.text = e.target.value; syncPrompt(); } if (e.target.id === "code") e.target.value = e.target.value.replace(/\D/g, ""); });
document.addEventListener("keydown", e => {
  if (e.key === "Enter" && e.target.id === "email") { e.preventDefault(); $("stage").querySelector('[data-go="send-code"]').click(); }
  if (e.key === "Enter" && e.target.id === "code") { e.preventDefault(); $("stage").querySelector('[data-go="check-code"], [data-go="resend"]').click(); }
  if (e.key === "Enter" && e.target.id === "mem" && !e.shiftKey && !e.isComposing) { e.preventDefault(); send(true); }
  const at = e.target.closest("[data-atab]");
  if (at && (e.key === "ArrowRight" || e.key === "ArrowLeft")) {
    const keys = Object.keys(AGENTS), n = keys.indexOf(at.dataset.atab) + (e.key === "ArrowRight" ? 1 : -1);
    S.agentTab = keys[(n + keys.length) % keys.length]; render(false); $("at-" + S.agentTab).focus();
  }
  const tab = e.target.closest("[data-mtab]");
  if (tab && (e.key === "ArrowRight" || e.key === "ArrowLeft")) { M.tab = M.tab === "claude" ? "chatgpt" : "claude"; M.i = 0; renderManual(); $("t-" + M.tab).focus(); }
});

/* ---------- connect manually (section below the stage): Claude and ChatGPT ---------- */
const M = { tab: "claude", i: 0 };
function renderManual() {
  document.querySelectorAll("[data-mtab]").forEach(b => { b.setAttribute("aria-selected", b.dataset.mtab === M.tab); b.tabIndex = b.dataset.mtab === M.tab ? 0 : -1; });
  $("mbody").setAttribute("aria-labelledby", "t-" + M.tab);
  const steps = MANUAL[M.tab], st = steps[M.i], last = M.i === steps.length - 1;
  $("mbody").innerHTML = `<div class="walk"><ol class="msteps">${steps.map((s, i) => `<li><button type="button" data-mstep="${i}" aria-current="${i === M.i ? "step" : "false"}"><em>${i >= M.i ? i + 1 : icon("check", 12)}</em><span>${s.t}</span></button></li>`).join("")}</ol>
<div class="mview">${mock(st.m)}<div class="mfoot"><p class="tip">${st.tip}</p><div>${M.i ? `<button class="btn ghost small" type="button" data-mprev>Back</button>` : ""}${last ? "" : `<button class="btn small" type="button" data-mnext>Next step</button>`}</div></div></div></div>`;
}
document.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
  if (d.mtab) { M.tab = d.mtab; M.i = 0; renderManual(); }
  else if (d.mstep) { M.i = +d.mstep; renderManual(); }
  else if (d.mprev !== undefined) { M.i--; renderManual(); }
  else if (d.mnext !== undefined) { M.i++; renderManual(); }
  else if (d.copyLink !== undefined) copy(LINK).then(ok => { b.lastChild.textContent = ok ? "Copied" : "Select it and copy"; setTimeout(() => b.lastChild.textContent = "Copy link", 2000); });
});
$("linkShow").textContent = LINKSHOW;
renderManual();

/* ---------- start ---------- */
function fromHash() {
  const h = location.hash.slice(1);
  if (FLOW.user && !S.user) { S.user = FLOW.user; S.connected = FLOW.connected || []; S.memory = FLOW.memories?.[0] || null; }
  if (h === "manual") { openManual("claude"); return; }
  if (h && setState(h)) return;
  if (S.user) S.phase = "connect"; // signed in already: start at Connect your AI
  render(false);
}
window.addEventListener("hashchange", fromHash);
fromHash();
