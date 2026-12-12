/* The v2 workspace: Ask, Memory, Skills and Activity.
   Two modes:
   - new  (default): a person's own workspace, built only from what setup saved (localStorage "cognitum-v2-flow"). No sample data.
   - team (#team in Prototype controls): the established sample workspaces from v2-shared.js, labelled as sample data.
   Deep links: ?memory=<id> opens and highlights a memory; ?welcome=1 is the first visit after setup. */
"use strict";
const { REPOS, AGENTS, STATES, NOW, DAY, day, fmt, clock, esc, stateAt, recallsAt, events, sentence, icon, sigil, agentBadge, card, tilt, Garden } = Cog;
const $ = id => document.getElementById(id);
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const params = new URLSearchParams(location.search);
const FLOW_KEY = "cognitum-v2-flow";
if (params.get("embed") === "1") document.documentElement.classList.add("embedded");
document.querySelectorAll("[data-i]").forEach(el => el.outerHTML = icon(el.dataset.i, +(el.dataset.s || 20)));

/* ---------- the person's flow state ---------- */
const CODE = { claude: "cl", chatgpt: "gp", "claude-code": "cc", codex: "cx", cursor: "cu", gemini: "gm", other: "ot" };
const OPEN = { claude: q => "https://claude.ai/new?q=" + encodeURIComponent(q), chatgpt: q => "https://chatgpt.com/?q=" + encodeURIComponent(q) };
const SETUP = "v2-setup.html#connect";
const aiName = client => AGENTS[CODE[client]]?.name || "your AI";
const H = 36e5;
const PROTO = { // Prototype controls: the new-user states, built relative to now
  user: { first: "Ada", name: "Ada Okafor", email: "ada.okafor@gmail.com" },
  mems: [
    ["MEM-001", "Keep answers short: the answer first, then…", "Keep answers short: the answer first, then one line on why.", "style", "claude", 72],
    ["MEM-002", "I’m writing a pitch deck for a fintech seed…", "I’m writing a pitch deck for a fintech seed round. Keep slides short and data-led.", "work", "chatgpt", 50],
    ["MEM-003", "I’m building a small API for online orders", "I’m building a small API for online orders. We use pnpm, never npm.", "project", "claude", 26],
    ["MEM-004", "Never commit before the tests pass", "Never commit before the tests pass.", "rules", "chatgpt", 3],
  ],
};
function protoFlow(n, ais = ["claude"]) {
  const t = Date.now();
  return { v: 2, user: PROTO.user, ws: "Ada’s workspace", connected: ais.map((c, i) => ({ client: c, at: t - (80 - i * 30) * H })),
    memories: PROTO.mems.slice(0, n).map(([id, title, rule, topic, client, h], i) => ({ id, title, rule, topic, client, saved_at: t - h * H, recalls: n > 1 && i < 2 ? [{ client: "chatgpt", at: t - (h - 20) * H }, { client: "claude", at: t - 2 * H }] : [] })) };
}
let FLOW = null;
try { FLOW = JSON.parse(localStorage.getItem(FLOW_KEY) || "null"); } catch (_) {}
if (!FLOW?.user) FLOW = protoFlow(1); // opened directly: show a brand-new user with one memory
const saveFlow = () => { try { localStorage.setItem(FLOW_KEY, JSON.stringify(FLOW)); } catch (_) {} };

let MODE = "new", LOAD = "ready";
const now = () => MODE === "team" ? NOW : Math.max(NOW, Date.now());

const termsRe = text => new RegExp(text.toLowerCase().match(/[a-z]{4,}/g)?.map(w => w.replace(/s$/, "")).join("|") || "memory", "i");
function buildMine() {
  REPOS.mine = {
    name: FLOW.ws || `${FLOW.user.first}’s workspace`,
    prompts: ["What do you remember about me?", "How do I like answers?", "What did I save this week?"],
    records: (FLOW.memories || []).map(m => ({ id: m.id, kind: "memory", title: m.title, rule: m.rule, topic: m.topic || "notes", from: CODE[m.client] || "ot", live: true,
      origin: `You asked ${aiName(m.client)} to save this in chat, so it was saved straight away.`, re: termsRe(m.rule + " remember about me answers week saved"),
      t: { learned: m.saved_at, approved: m.saved_at, faded: null, forgot: null }, recallList: (m.recalls || []).map(x => ({ agent: CODE[x.client], t: x.at })) })),
  };
}

/* ---------- scope ---------- */
let scope = "mine", view = "ask", seq = 0, mview = "records";
const repo = () => REPOS[scope];
const recs = kind => repo().records.filter(r => !kind || r.kind === kind);
const byId = id => repo().records.find(r => r.id === id);
const stamp = () => now() - 9e4 + (++seq) * 1000;
const WEEK = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const VIEW_NAME = { ask: "Ask", memory: "Memory", skills: "Skills", activity: "Activity" };
const firstAI = () => FLOW.connected?.[0]?.client;
const COPY = {
  wait: "waiting for you",
  learning: ["Waiting for you", "Suggested by an AI on its own. Nothing reaches other AIs until you save it."],
  upheld: () => MODE === "new" ? ["Saved", "Your AIs use these in every new chat. Saved in chat counts as approved."] : ["Approved", "AIs use these in new chats. Most used first."],
  upheldSkill: ["Approved", "Step-by-step routines AIs run here. Most used first."],
  fading: ["Needs a check", "Nobody has checked these lately. Keep them if they are still true, or drop them."],
  forgotten: ["Dropped", "Dropped on purpose, with the reason kept. AIs no longer use these."],
};

/* threads: recent questions (sample threads only in the team workspaces) */
const thread = (r, turns = []) => ({ id: Math.random().toString(36).slice(2), repo: r, turns });
const threads = [thread("checkout", ["Why did Codex run the tests?"]), thread("checkout", ["How do we handle refunds?"]), thread("design", ["What did we decide about colour?"])];
let current = thread(scope);

/* ---------- Ask: answers come only from this workspace's records ---------- */
function resolve(raw) {
  const q = raw.toLowerCase(), all = recs();
  if (!all.length) return { title: "Nothing saved here yet.", copy: `When ${esc(aiName(firstAI()))} saves a memory, you can ask about it here.`, ids: [] };
  const other = Object.entries(REPOS).find(([k, v]) => k !== scope && q.includes(v.name.toLowerCase()));
  if (other || /\b(delete|remove|drop|send|email|execute|push|weather|capital of|salary|budget|password)\b|run the command|deploy (it )?now/.test(q))
    return { title: "That’s outside what I can see.", copy: `I only read <b>${esc(repo().name)}</b>’s memory, skills and use history. I can’t take actions or look into other workspaces.`, ids: [] };
  const list = (st, title, line) => { const hit = all.filter(r => stateAt(r) === st); return hit.length ? { title: title(hit.length), copy: hit.map(line).join("<br>"), ids: hit.map(r => r.id), go: st } : null; };
  if (/remember about me|what do you (know|remember)|saved? this week|what did i save/.test(q)) return list("upheld", n => `${n} memor${n === 1 ? "y" : "ies"} saved.`, r => r.rule.startsWith(r.title.replace(/…$/, "")) ? esc(r.rule) : `<b>${esc(r.title)}</b>: ${esc(r.rule)}`) || { title: "Nothing saved yet.", copy: "", ids: [] };
  if (/review|stale|fading|out of date|outdated|check again/.test(q)) return list("fading", n => `${n} need${n === 1 ? "s" : ""} a fresh look.`, r => `<b>${esc(r.title)}</b>: ${esc(r.why)}`) || { title: "Nothing needs a check.", copy: "Every approved memory was checked recently.", ids: [] };
  if (/forg[eo]t|let go|retired|dropped|stopped remembering/.test(q)) return list("forgotten", n => `It dropped ${n} thing${n === 1 ? "" : "s"} on purpose.`, r => `<b>${esc(r.title)}</b>: ${esc(r.why)}`) || { title: "Nothing dropped yet.", copy: "", ids: [] };
  if (/waiting|pending|approv|new lesson|what.*(new|learn)/.test(q)) return list("learning", n => `${n} new memor${n === 1 ? "y is" : "ies are"} waiting for you.`, r => `<b>${esc(r.title)}</b>: ${esc(r.origin)}`) || { title: "Nothing is waiting.", copy: "Every suggestion has been reviewed.", ids: [] };
  if (/(which|what|list|show).{0,24}skills?\b/.test(q)) { const s = all.filter(r => r.kind === "skill" && stateAt(r) === "upheld"); return { title: `${s.length} skill${s.length === 1 ? "" : "s"} in use.`, copy: s.map(r => `<b>${esc(r.title)}</b>: ${esc(r.steps.join(", "))}.`).join("<br>"), ids: s.map(r => r.id), go: "skills" }; }
  const agent = Object.keys(AGENTS).find(k => k !== "team" && q.includes(AGENTS[k].name.toLowerCase().split(" ")[0]));
  const scored = all.map(r => ({ r, s: (r.re.test(q) ? 2 : 0) + (r.kind === "memory" ? .5 : 0) + (stateAt(r) === "upheld" ? .3 : 0) - (stateAt(r) === "forgotten" ? 1 : 0) + (agent && r.recallList.some(x => x.agent === agent) ? .4 : 0) }))
    .filter(x => x.s >= 2).sort((a, b) => b.s - a.s);
  if (!scored.length) return { title: `Nothing in ${esc(repo().name)}’s memory covers that.`, copy: "Try one of the questions below.", ids: [] };
  const r = scored[0].r, ids = [r.id, ...(r.related || []).filter(byId)], st = stateAt(r);
  if (agent && /\bwhy\b/.test(q)) {
    const mine = r.recallList.filter(x => x.agent === agent), last = mine[mine.length - 1];
    if (last) return { title: `${AGENTS[agent].name} was following ${r.id}.`, copy: `“${esc(r.rule)}” ${AGENTS[agent].name} has used it <b>${mine.length} time${mine.length === 1 ? "" : "s"}</b>, last on ${fmt(last.t)} at ${clock(last.t)}.`, ids, trail: r, agent };
  }
  const lead = { learning: "Not saved yet: ", fading: "This one needs a check: ", forgotten: "This was dropped: " }[st] || "";
  return { title: (st === "upheld" ? r.title : lead + r.title) + ".", copy: esc(r.rule), ids, trail: r };
}
function trailHTML(r, agent) {
  const st = stateAt(r), steps = [];
  if (r.live) steps.push({ k: "upheld", v: "Saved", d: r.t.approved, a: r.from, t: esc(r.origin) });
  else {
    steps.push({ k: "learning", v: "Learned", d: r.t.learned, a: r.from, t: esc(r.origin) });
    if (r.t.approved) steps.push({ k: "upheld", v: "Approved", d: r.t.approved, t: r.you?.approved ? "You said yes, so every AI can use it." : "A maintainer said yes, so every AI can use it." });
  }
  const pool = agent ? r.recallList.filter(x => x.agent === agent) : r.recallList, last = pool[pool.length - 1];
  if (last) steps.push({ k: "upheld", v: "Used", d: last.t, a: last.agent, t: `${AGENTS[last.agent].name} used it. ${r.recallList.length} use${r.recallList.length === 1 ? "" : "s"} so far.` });
  if (st === "fading") steps.push({ k: "fading", v: "Needs a check", d: r.t.faded, t: esc(r.why) });
  if (st === "forgotten") steps.push({ k: "forgotten", v: "Dropped", d: r.t.forgot, t: esc(r.why) });
  if (st === "learning") steps.push({ k: "learning", v: "Waiting", t: `<button class="tt" type="button" data-open="${r.id}">Waiting for you. Open it to save or drop.</button>` });
  return `<ol class="trail" aria-label="How ${esc(r.id)} got here">${steps.map(s => `<li class="k-${s.k}" style="--c:${STATES[s.k].color}"><span class="tv">${s.v}${s.d ? " · " + fmt(s.d) : ""}${s.a ? agentBadge(s.a) : ""}</span>${s.t.startsWith("<button") ? s.t : `<span class="tt">${s.t}</span>`}</li>`).join("")}</ol>`;
}
const mini = r => { const st = stateAt(r); return `<button class="mini" type="button" data-open="${r.id}" style="--c:${STATES[st].color}"><span class="art">${sigil(r.topic, 24)}</span><span><small>${r.id} · ${r.live && st === "upheld" ? "Saved" : STATES[st].label}</small><b>${esc(r.title)}</b></span></button>`; };

function renderAsk() {
  const land = !current.turns.length, none = !recs().length;
  $("v-ask").classList.toggle("landing", land);
  $("land").hidden = !land;
  $("askRepo").textContent = repo().name;
  $("cmetaRepo").textContent = "Reading " + repo().name;
  $("askEmpty").hidden = !none;
  $("askEmpty").innerHTML = `<b>Nothing to ask yet.</b> When ${esc(aiName(firstAI()))} saves a memory, you can ask about it here.`;
  const count = st => recs("memory").filter(r => stateAt(r) === st).length;
  $("glance").innerHTML = [["learning", n => `${n} ${COPY.wait}`], ["upheld", n => `${n} ${MODE === "new" ? "saved" : "approved"}`], ["fading", n => `${n} need a check`], ["forgotten", n => `${n} dropped`]]
    .map(([st, f]) => count(st) ? `<button class="chip" type="button" data-glance="${st}" style="--c:${STATES[st].color}"><i class="dm${st === "learning" ? " hollow" : ""}"></i><span>${f(`<b>${count(st)}</b>`)}</span></button>` : "").join("");
  $("prompts").innerHTML = land && !none ? repo().prompts.map(p => `<button class="chip" type="button" data-ask="${esc(p)}">${esc(p)}</button>`).join("") : "";
  const mine = threads.filter(t => t.repo === scope && t !== current);
  $("mrecentWrap").hidden = !land || !mine.length;
  const convo = $("convo"); convo.innerHTML = "";
  current.turns.forEach((raw, i) => convo.append(turnEl(raw, i === current.turns.length - 1 && current.fresh)));
  current.fresh = false;
}
function turnEl(raw, animate) {
  const a = resolve(raw), el = document.createElement("article"); el.className = "turn";
  const tiles = recs().map(r => `<i data-id="${r.id}" style="--c:${STATES[stateAt(r)].color}"></i>`).join("");
  const readLine = `Read ${recs().length} record${recs().length === 1 ? "" : "s"} · ${a.ids.length} answer${a.ids.length === 1 ? "s" : ""} this`;
  el.innerHTML = `<p class="you">${esc(raw)}</p>
<div class="read"><span class="tiles">${tiles}</span><span class="rt">${animate && !reduced ? "Reading memory…" : readLine}</span></div>
<div class="ans${animate && !reduced ? " hide" : ""}"><span class="who"><img src="brain.png" alt="">Cognitum</span><h2>${esc(a.title)}</h2>${a.copy ? `<p>${a.copy}</p>` : ""}${a.trail ? trailHTML(a.trail, a.agent) : ""}${a.ids.length ? `<div class="srcs">${a.ids.map(id => mini(byId(id))).join("")}</div>` : ""}<div class="follow">${repo().prompts.filter(p => !current.turns.some(t => t.toLowerCase() === p.toLowerCase())).slice(0, 2).map(p => `<button class="chip" type="button" data-ask="${esc(p)}">${esc(p)}</button>`).join("")}${a.go ? `<button class="chip" type="button" data-go="${a.go === "skills" ? "skills" : "memory"}">Open in ${a.go === "skills" ? "Skills" : "Memory"}</button>` : ""}</div></div>`;
  const tilesEl = el.querySelectorAll(".tiles i");
  const done = () => { tilesEl.forEach(t => { t.classList.remove("scan"); if (a.ids.includes(t.dataset.id)) t.classList.add("hit"); }); };
  if (animate && !reduced) {
    tilesEl.forEach((t, i) => setTimeout(() => { t.classList.add("scan"); setTimeout(() => t.classList.remove("scan"), 120); }, i * 38));
    setTimeout(() => { done(); el.querySelector(".rt").textContent = readLine; const ans = el.querySelector(".ans"); ans.classList.remove("hide"); ans.classList.add("show"); }, tilesEl.length * 38 + 180);
  } else done();
  return el;
}
function ask(raw) {
  const q = raw.trim(); if (!q) { $("q").focus(); toast("Type a question first, or pick one of the suggestions."); return; }
  if (!current.turns.length) {
    const dupe = threads.findIndex(t => t.repo === scope && t.turns[0].toLowerCase() === q.toLowerCase());
    if (dupe > -1) threads.splice(dupe, 1);
    threads.unshift(current);
  }
  current.turns.push(q); current.fresh = true;
  $("q").value = ""; grow();
  renderAsk(); renderThreads();
  requestAnimationFrame(() => $("convo").lastElementChild?.scrollIntoView({ block: "start", behavior: reduced ? "auto" : "smooth" }));
}
function renderThreads() {
  const mine = threads.filter(t => t.repo === scope);
  $("threads").innerHTML = mine.length ? mine.slice(0, 7).map(t => `<button type="button" data-thread="${t.id}" title="${esc(t.turns[0])}" aria-current="${t === current && view === "ask"}">${esc(t.turns[0])}</button>`).join("") : "<p>No questions yet.</p>";
  $("mthreads").innerHTML = mine.filter(t => t !== current).slice(0, 4).map(t => `<button type="button" data-thread="${t.id}">${esc(t.turns[0])}</button>`).join("");
}

/* ---------- welcome panels: since your last visit, getting started / next ---------- */
function welcomeHTML() {
  if (MODE === "team") return `<section class="panel since" aria-labelledby="sl"><div class="pbar" id="sl"><span>Since your last visit</span><span class="r"><span class="tag"><i></i>Sample data</span></span></div>
<ul class="slist"><li>${agentBadge("cc")}<span>Claude Code used 3 of your memories</span></li><li><span class="si">+</span><span><button class="lk" type="button" data-open="MEM-072">1 new memory is waiting for you</button></span></li><li>${agentBadge("cu")}<span>Cursor used a memory shared with Design team</span></li></ul></section>`;
  const conn = FLOW.connected || [], mems = FLOW.memories || [], first = mems[0], ai = aiName(firstAI());
  const since = `<section class="panel since" aria-labelledby="sl"><div class="pbar" id="sl"><span>Since your last visit</span></div><ul class="slist">
${conn.map(c => `<li>${agentBadge(CODE[c.client])}<span>${esc(aiName(c.client))} is connected</span></li>`).join("")}
${first ? `<li><span class="si">&#10003;</span><span>You saved your first memory: <button class="lk" type="button" data-open="${first.id}">${esc(first.title)}</button></span></li>` : ""}
${!conn.length && !first ? `<li class="none">Nothing yet. Connect your AI to get started.</li>` : ""}</ul></section>`;
  if (FLOW.gsDismissed) return since;
  const steps = [
    ["Sign in", true, `Signed in as ${FLOW.user.email}.`],
    ["Connect your AI", conn.length > 0, conn.length ? `${conn.map(c => aiName(c.client)).join(" and ")} connected.` : "Pick Claude, ChatGPT or your coding agent.", `<a class="btn small" href="${SETUP}">Connect your AI</a>`],
    ["First memory", mems.length > 0, mems.length ? `You saved “${first.title}”.` : `Ask ${ai} to remember one thing about you.`, conn.length ? `<a class="btn small" href="v2-setup.html#memory">Save your first memory</a>` : ""],
  ];
  const close = `<button class="x" type="button" data-dismiss-gs aria-label="Dismiss">${icon("x", 14)}</button>`;
  if (steps.every(s => s[1])) {
    const q = "What do you remember about me?", open = OPEN[firstAI()];
    return since + `<section class="panel miles" aria-labelledby="nx"><div class="pbar" id="nx"><span>Next</span>${close}</div><ul class="nextl">
<li><b>Ask ${esc(ai)}: <q>${q}</q></b><small>Open a new chat and ask. That’s the moment it clicks.</small>${open ? `<a class="btn" href="${open(q)}" target="_blank" rel="noopener">Ask ${esc(ai)}</a>` : `<button class="btn" type="button" data-copy="${q}">Copy the question</button>`}</li>
<li><b>Connect a second AI</b><small>They share one memory, so what you saved works there too.</small><a class="btn ghost" href="${SETUP}">Connect a second AI</a></li></ul></section>`;
  }
  return since + `<section class="panel miles" aria-labelledby="ms"><div class="pbar" id="ms"><span>Getting started</span><span class="n">${steps.filter(s => s[1]).length} of 3 done</span>${close}</div>
<ol class="mlist">${steps.map(([t, done, d, cta], i) => `<li data-done="${done}"><span class="mk">${done ? "&#10003;" : i + 1}</span><span><b>${t}</b><small>${esc(d)}</small>${!done && cta ? `<span class="go">${cta}</span>` : ""}</span></li>`).join("")}</ol></section>`;
}
function renderWelcome() {
  const html = welcomeHTML();
  $("welcomeMem").innerHTML = MODE === "new" ? html : "";
  $("welcomeAsk").innerHTML = MODE === "team" ? html : "";
}

/* ---------- empty states ---------- */
const estate = (h, p, acts = "") => `<div class="estate"><img src="brain.png" alt=""><h2>${h}</h2><p>${p}</p>${acts ? `<div class="acts">${acts}</div>` : ""}</div>`;
function emptyMemory() {
  const conn = FLOW.connected?.length, ai = esc(aiName(firstAI()));
  return conn ? estate("No memories yet", `Ask ${ai} to remember something, like <q>Remember that I like short answers.</q> It shows up here as soon as it’s saved.`, `<a class="btn" href="v2-setup.html#memory">Save your first memory</a>`)
    : estate("No memories yet", "Connect Claude, ChatGPT or your coding agent first. Then anything you ask it to remember shows up here.", `<a class="btn" href="${SETUP}">Connect your AI</a>`);
}
const emptySkills = () => estate("No skills yet", `A skill is a step-by-step routine, like how you review a draft. When ${esc(aiName(firstAI()))} helps you through one, ask: <q>Save this as a Cognitum skill.</q>`);
const emptyActivity = () => estate("Nothing yet", "Activity shows up when your AIs save or recall something.", FLOW.connected?.length ? "" : `<a class="btn" href="${SETUP}">Connect your AI</a>`);

/* ---------- the collection: shelves of cards ---------- */
function sealed(r) {
  return `<div class="sealed" data-id="${r.id}"><span class="seal"><span>New ${r.kind === "skill" ? "skill" : "memory"}</span><span>${r.id}</span></span><img class="emb" src="brain.png" alt="">
<button class="open" type="button" data-open="${r.id}"><small>From ${AGENTS[r.from].name}</small><b>${esc(r.title)}</b><span>${agentBadge(r.from)}Suggested ${fmt(r.t.learned)}</span></button>
<span class="acts"><button class="btn" type="button" data-act="approve" data-id="${r.id}">Save</button><button class="btn ghost" type="button" data-act="reject" data-id="${r.id}">Not now</button></span></div>`;
}
function shelves(kind) {
  const id = kind === "skill" ? "skl" : "mem", q = $(id + "Find").value.trim().toLowerCase(), all = recs(kind);
  if (id === "skl") $("sklHead").hidden = !all.length;
  if (id === "mem") $("coll").querySelector(".chead").hidden = !all.length;
  if (!all.length) { $(id + "Shelves").innerHTML = kind === "skill" ? emptySkills() : emptyMemory(); return; }
  const list = all.filter(r => !q || [r.id, r.title, r.rule, r.topic].join(" ").toLowerCase().includes(q));
  const of = st => list.filter(r => stateAt(r) === st);
  const firstId = MODE === "new" && FLOW.memories?.[0]?.id;
  const one = r => r.id === firstId ? `<div class="cwrap" data-wrap="${r.id}"><span class="firstlab">Your first memory</span>${card(r)}</div>` : `<div class="cwrap" data-wrap="${r.id}">${card(r)}</div>`;
  const shelf = st => {
    const items = st === "upheld" ? of(st).sort((a, b) => recallsAt(b) - recallsAt(a) || (a.id === firstId ? -1 : 0)) : of(st);
    const [h, p] = kind === "skill" && st === "upheld" ? COPY.upheldSkill : typeof COPY[st] === "function" ? COPY[st]() : COPY[st];
    const head = `<h3>${h} <em>${items.length}</em></h3>`;
    const body = `<p>${p}</p>${items.length ? `<div class="grid">${items.map(r => st === "learning" ? sealed(r) : one(r)).join("")}</div>` : `<p class="empty">Nothing here matches.</p>`}`;
    return st === "forgotten" ? `<details class="shelf"${q ? " open" : ""}><summary>${head}</summary>${body}</details>` : `<section class="shelf">${head}${body}</section>`;
  };
  let html = ["learning", "upheld", "fading", "forgotten"].filter(st => st === "upheld" || of(st).length).map(shelf).join("");
  if (q && !list.length) html = `<p class="empty" style="margin-top:28px">Nothing matches “${esc(q)}”.</p>`;
  $(id + "Shelves").innerHTML = html;
  const order = ["upheld", "learning", "fading", "forgotten"], n = st => all.filter(r => stateAt(r) === st).length;
  $(id + "Bar").innerHTML = order.flatMap(st => Array.from({ length: n(st) }, () => `<i class="${st === "learning" ? "hollow" : ""}" style="--c:${STATES[st].color};flex:1"></i>`)).join("");
  $(id + "Key").innerHTML = `<span><b>${all.length}</b>&nbsp;${kind === "skill" ? "skill" : "memor"}${all.length === 1 ? (kind === "skill" ? "" : "y") : (kind === "skill" ? "s" : "ies")}</span>` + order.filter(n).map(st => `<span><i class="dm${st === "learning" ? " hollow" : ""}" style="--c:${STATES[st].color}"></i>${n(st)} ${(MODE === "new" && st === "upheld" ? "saved" : STATES[st].label.toLowerCase())}</span>`).join("");
}

/* ---------- the map (behind the Map toggle; team workspaces only for now) ---------- */
let garden = null, gardenRepo = null, shown = new Set(["learning", "upheld", "fading", "forgotten"]);
function renderMapView() {
  const map = mview === "map";
  document.querySelectorAll("[data-mview]").forEach(b => b.setAttribute("aria-pressed", b.dataset.mview === mview));
  $("coll").hidden = map;
  $("gardenBox").hidden = !map || MODE === "new";
  $("mapEmpty").hidden = !map || MODE === "team";
  if (map && MODE === "team") renderGarden();
}
function renderGarden() {
  const list = recs("memory");
  if (!garden) {
    garden = new Garden($("garden"), {
      records: list, onPick: openCard,
      onTime: t => { $("when").value = Math.round((t - garden.t0) / DAY); $("whenOut").textContent = fmt(t); syncPlay(); },
      onEvent: ev => { $("say").innerHTML = `<span class="d">${fmt(ev.t)}</span>${sentence(ev)}`; },
      onEnd: () => { syncPlay(); $("say").innerHTML = `<span class="d">${fmt(NOW)} · now</span>${recs("memory").filter(r => stateAt(r) === "upheld").length} approved, growing each time an AI recalls one.`; },
      onAmbient: (r, a) => { if (!garden.playing) $("say").innerHTML = `<span class="d">just now</span>${AGENTS[a].name} recalled <b>${esc(r.title)}</b>`; },
    });
  }
  if (gardenRepo !== scope) {
    gardenRepo = scope; garden.setRecords(list);
    $("when").max = Math.round((NOW - garden.t0) / DAY);
    $("legend").innerHTML = ["upheld", "learning", "fading", "forgotten"].map(st => `<button class="chip" type="button" data-show="${st}" aria-pressed="${shown.has(st)}" style="--c:${STATES[st].color}"><i class="dm${st === "learning" ? " hollow" : ""}"></i>${STATES[st].label}<b data-n="${st}"></b></button>`).join("");
    garden.t = garden.t0; garden.play(9000);
  } else garden.setRecords(list);
  const n = st => list.filter(r => stateAt(r) === st).length;
  $("legend").querySelectorAll("[data-n]").forEach(b => b.textContent = n(b.dataset.n));
  $("garden").setAttribute("aria-label", `Memory map for ${repo().name}: ${n("upheld")} approved, ${n("learning")} waiting, ${n("fading")} need a check, ${n("forgotten")} dropped. Every memory is also listed under Records.`);
}
function syncPlay() { const on = !!garden?.playing; $("play").innerHTML = icon(on ? "pause" : "play", 20); $("play").setAttribute("aria-label", on ? "Pause" : "Replay how it grew"); }

/* ---------- activity ---------- */
let agentFilter = null, dayFilter = null, feedLimit = 30, liveTimer = 0, liveCount = 0;
function allEvents() {
  const ev = events(recs());
  if (MODE === "new") for (const c of FLOW.connected || []) ev.push({ t: c.at, kind: "connected", r: null, agent: CODE[c.client] });
  return ev.sort((a, b) => a.t - b.t);
}
function renderActivity() {
  const ev = allEvents().reverse(), T = now();
  const empty = !ev.length;
  $("heatP").hidden = empty; $("v-activity").querySelector(".logp").hidden = empty;
  $("liveTag").hidden = MODE === "new";
  $("liveTag").lastChild.textContent = "Live sample";
  if (empty) { $("sum").innerHTML = emptyActivity(); return; }
  const month = ev.filter(e => e.t > T - 30 * DAY), c = k => month.filter(e => e.kind === k).length;
  $("sum").innerHTML = MODE === "new"
    ? `So far, your AIs saved <b class="l">${c("saved")} memor${c("saved") === 1 ? "y" : "ies"}</b>${c("recalled") ? ` and used ${c("saved") === 1 ? "it" : "them"} <b class="n">${c("recalled")} time${c("recalled") === 1 ? "" : "s"}</b>.` : `. No AI has used ${c("saved") === 1 ? "it" : "them"} yet.`}`
    : `In the last 30 days, AIs used memory <b class="l">${c("recalled")} times</b>, suggested <b class="n">${c("learned")} new memor${c("learned") === 1 ? "y" : "ies"}</b> and dropped <b class="o">${c("forgot")}</b>.`;
  // heatmap: one square a day, Monday at the top, the last 12 weeks
  const today = Math.floor(T / DAY) * DAY, back = 77 + (new Date(today).getUTCDay() + 6) % 7, start = MODE === "team" ? day("09-28") : today - back * DAY;
  const days = Math.floor((T - start) / DAY) + 1, cols = Math.ceil(days / 7);
  const per = {}; ev.forEach(e => { const k = Math.floor((e.t - start) / DAY); (per[k] ||= []).push(e); });
  let cells = "";
  for (let w = 0; w < cols; w++) {
    const firstOf = [0, 1, 2, 3, 4, 5, 6].map(d => start + (w * 7 + d) * DAY).find(t => new Date(t).getUTCDate() === 1);
    cells += `<span class="m" style="grid-column:${w + 1}">${firstOf ? fmt(firstOf).split(" ")[1] : ""}</span>`;
    for (let d = 0; d < 7; d++) {
      const k = w * 7 + d, t = start + k * DAY;
      if (k >= days) { cells += `<span class="blank" style="grid-column:${w + 1};grid-row:${d + 2}"></span>`; continue; }
      const list = per[k] || [], n = list.length, lv = [6, 28, 48, 48, 72, 72][n] ?? 100, fg = list.some(e => e.kind === "forgot");
      cells += `<button type="button" style="grid-column:${w + 1};grid-row:${d + 2};--lv:${lv}%" class="${fg ? "fg" : ""}${k === days - 1 ? " today" : ""}" data-day="${k}" aria-pressed="${dayFilter === k}" title="${WEEK[new Date(t).getUTCDay()]} ${fmt(t)}: ${n} event${n === 1 ? "" : "s"}${fg ? ", something dropped" : ""}" aria-label="${fmt(t)}: ${n} event${n === 1 ? "" : "s"}"></button>`;
    }
  }
  const top = recs().map(r => ({ r, n: r.recallList.filter(x => x.t > T - 30 * DAY).length })).filter(x => x.n).sort((a, b) => b.n - a.n).slice(0, 4);
  const most = top.length ? `<div class="most"><h3>Leaned on most this month</h3><ol>${top.map(x => `<li><button type="button" data-open="${x.r.id}"><span>${esc(x.r.title)}</span><b>${x.n}</b><i aria-hidden="true">${Array.from({ length: top[0].n }, (_, i) => `<em class="${i < x.n ? "" : "c"}"></em>`).join("")}</i></button></li>`).join("")}</ol></div>` : "";
  $("heat").innerHTML = `<div class="hcol"><div class="hgrid">${cells}</div><div class="hkey"><span>Less <i style="--lv:6%"></i><i style="--lv:28%"></i><i style="--lv:48%"></i><i style="--lv:72%"></i><i style="--lv:100%"></i> More</span><span><i class="fg"></i>Something was dropped</span></div></div>${most}`;
  const agents = [...new Set(ev.map(e => e.agent))];
  $("afil").innerHTML = `<button class="chip" type="button" data-agent="" aria-pressed="${!agentFilter}">Everyone</button>` + agents.map(a => `<button class="chip" type="button" data-agent="${a}" aria-pressed="${agentFilter === a}">${agentBadge(a)}${a === "team" ? "You and the team" : AGENTS[a].name}</button>`).join("") + (dayFilter !== null ? `<button class="chip" type="button" data-day="clear" aria-pressed="true" aria-label="Clear ${fmt(start + dayFilter * DAY)} filter">${fmt(start + dayFilter * DAY)}${icon("x", 12)}</button>` : "");
  const list = ev.filter(e => (!agentFilter || e.agent === agentFilter) && (dayFilter === null || Math.floor((e.t - start) / DAY) === dayFilter));
  let html = "", lastDay = null;
  for (const e of list.slice(0, feedLimit)) {
    const k = Math.floor((e.t - start) / DAY);
    if (k !== lastDay) { lastDay = k; const t = start + k * DAY; html += `<li class="dayh">${k === days - 1 ? "Today" : k === days - 2 ? "Yesterday" : WEEK[new Date(t).getUTCDay()] + " " + fmt(t)}</li>`; }
    const col = { learned: STATES.learning.color, approved: STATES.upheld.color, saved: STATES.upheld.color, connected: STATES.upheld.color, recalled: STATES.upheld.color, faded: STATES.fading.color, forgot: STATES.forgotten.color, kept: STATES.upheld.color }[e.kind];
    html += `<li class="ev k-${e.kind}${e.fresh ? " fresh" : ""}" style="--c:${col}"><span class="nd"></span><time>${e.t > T - 12e4 ? "now" : clock(e.t)}</time><p>${agentBadge(e.agent)}${e.r ? `<button class="open" type="button" data-open="${e.r.id}">${sentence(e)}</button>` : `<span>${sentence(e)}</span>`}</p><span class="id">${e.r ? e.r.id : ""}</span></li>`;
    e.fresh = false;
  }
  $("feed").innerHTML = html || `<li class="empty">Nothing matches those filters.</li>`;
  $("more").hidden = list.length <= feedLimit;
}
function goLive() { // the sample team workspace streams a recall now and then
  clearInterval(liveTimer);
  if (reduced || view !== "activity" || MODE !== "team") return;
  liveTimer = setInterval(() => {
    if (document.hidden || view !== "activity" || liveCount > 8) return;
    const pool = recs().filter(r => stateAt(r) === "upheld" && r.recallList.length);
    const r = pool[Math.floor(Math.random() * pool.length)], a = r.recallList[Math.floor(Math.random() * r.recallList.length)].agent;
    r.recallList.push({ agent: a, t: stamp(), live: true }); liveCount++;
    renderActivity(); chrome();
    const first = $("feed").querySelector(".ev"); if (first && !agentFilter && dayFilter === null) first.classList.add("fresh");
  }, 6500);
}

/* ---------- the record viewer ---------- */
function openCard(id) {
  const r = byId(id); if (!r) return;
  const st = stateAt(r), n = recallsAt(r), c = STATES[st].color, T = now();
  const span = Math.max(1, Math.ceil((T - r.t.learned) / DAY)), cols = Math.min(span, 40), per = span / cols;
  const beats = Array.from({ length: cols }, (_, i) => {
    const a = r.t.learned + i * per * DAY, b = a + per * DAY;
    return `<i class="${r.recallList.some(x => x.t >= a && x.t < b) ? "on" : r.t.approved && r.t.approved >= a && r.t.approved < b ? "ap" : ""}"></i>`;
  }).join("");
  const acts = {
    learning: `<button class="btn" type="button" data-act="approve" data-id="${id}">Save</button><button class="btn ghost" type="button" data-act="reject" data-id="${id}">Not now</button>`,
    upheld: `<button class="btn warn" type="button" data-act="forget" data-id="${id}">Drop it</button>`,
    fading: `<button class="btn" type="button" data-act="keep" data-id="${id}">Still true</button><button class="btn warn" type="button" data-act="forget" data-id="${id}">Drop it</button>`,
    forgotten: `<button class="btn ghost" type="button" data-act="restore" data-id="${id}">Bring it back</button>`,
  }[st];
  const rel = (r.related || []).map(byId).filter(Boolean), first = MODE === "new" && FLOW.memories?.[0]?.id === id;
  $("vw").style.setProperty("--c", c);
  $("vw").innerHTML = `${card(r, "div")}
<div class="vd"><button class="vx" type="button" data-close aria-label="Close">${icon("x", 20)}</button>
${first ? `<span class="firstlab">Your first memory</span>` : ""}<h2 id="vTitle">${esc(r.title)}</h2>
<p class="rule">${esc(r.rule)}</p>
${r.steps ? `<ol class="c-steps" style="font-size:15px;gap:6px;margin:0;padding:0;list-style:none">${r.steps.map((s, i) => `<li style="display:flex;gap:10px"><em style="font:400 10px/1.9 var(--pix);color:var(--c)">${i + 1}</em>${esc(s)}</li>`).join("")}</ol>` : ""}
${r.why && (st === "fading" || st === "forgotten") ? `<p class="why">${esc(r.why)}</p>` : ""}
<dl class="facts"><dt>Where from</dt><dd>${esc(r.origin)}</dd><dt>Status</dt><dd>${r.live && st === "upheld" ? "Saved: in use" : `${STATES[st].label}: ${STATES[st].verb.toLowerCase()}`}</dd><dt>Workspace</dt><dd>${esc(repo().name)}</dd><dt>Record</dt><dd>${r.id} · ${r.live ? "saved " + fmt(r.t.approved) + " by " + AGENTS[r.from].name : "learned " + fmt(r.t.learned) + (r.t.approved ? ", approved " + fmt(r.t.approved) : "")}</dd></dl>
<div class="beat"><h3>Uses since it was saved</h3><div class="beats" aria-hidden="true">${beats}</div><p><span>${fmt(r.t.learned)}</span><span>${n} use${n === 1 ? "" : "s"}</span><span>${fmt(T)}</span></p></div>
${rel.length ? `<div class="rel"><h3>Connected</h3><div class="srcs">${rel.map(mini).join("")}</div></div>` : ""}
<div class="vacts">${acts}</div></div>`;
  if (!$("viewer").open) $("viewer").showModal();
  $("vw").scrollTop = 0;
}
/* changes stay in this tab (ENGINEERING: these become API calls) */
function act(kind, id) {
  const r = byId(id); if (!r) return;
  r.you ||= {};
  const t = stamp();
  if (kind === "approve") { r.t.approved = t; r.you.approved = true; toast(`Saved. Every AI in ${repo().name} can use it now.`); }
  if (kind === "reject") { r.t.forgot = t; r.why = "You chose not to save it."; r.you.forgot = true; toast("Not saved."); }
  if (kind === "forget") { r.t.forgot = t; r.why = "You dropped it just now."; r.you.forgot = true; toast("Dropped, with the reason kept."); }
  if (kind === "keep") { r.t.faded = null; r.t.kept = t; toast("Kept. It’s approved again."); }
  if (kind === "restore") { r.t.forgot = null; r.why = null; r.you.forgot = false; toast("Back in memory."); }
  if ($("viewer").open) $("viewer").close();
  refresh();
  const el = document.querySelector(`.card[data-id="${id}"]`);
  if (el && (kind === "approve" || kind === "keep") && !reduced) { el.classList.add("just"); el.scrollIntoView({ block: "nearest", behavior: "smooth" }); }
}
let toastT = 0;
function toast(msg) { $("toast").innerHTML = `<img src="brain.png" alt="">${esc(msg)}`; $("toast").classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => $("toast").classList.remove("on"), 3200); }

/* ---------- sheets: rename, connected AIs ---------- */
let confirming = null;
function openSheet(kind) {
  closeMenu();
  const x = `<button class="vx" type="button" data-close-sheet aria-label="Close">${icon("x", 20)}</button>`;
  if (kind === "rename") $("sheetBody").innerHTML = `${x}<h2 id="sheetH">Rename workspace</h2><p>Your AIs see this name when they connect.</p>
<label class="field">Workspace name<input id="wsName" type="text" maxlength="60" value="${esc(repo().name)}" autocomplete="off"></label><p class="ferr" id="wsErr" hidden>Give it a name.</p>
<div class="acts"><button class="btn" type="button" data-save-name>Save</button><button class="btn ghost" type="button" data-close-sheet>Cancel</button></div>`;
  if (kind === "ais") {
    const conn = MODE === "new" ? FLOW.connected || [] : ["claude-code", "codex", "cursor", "gemini"].map((c, i) => ({ client: c, at: NOW - (40 - i * 7) * DAY }));
    const last = code => Math.max(0, ...recs().flatMap(r => [r.from === code ? r.t.approved || 0 : 0, ...r.recallList.filter(x => x.agent === code).map(x => x.t)]));
    $("sheetBody").innerHTML = `${x}<h2 id="sheetH">Connected AIs</h2><p>These can recall your memories and save new ones when you ask.${MODE === "team" ? " <span class=\"tag\"><i></i>Sample data</span>" : ""}</p>
${conn.length ? `<ul class="ais">${conn.map(c => { const code = CODE[c.client], l = last(code); return `<li>${agentBadge(code)}<span><b>${esc(aiName(c.client))}</b><small>Connected ${fmt(c.at)} · ${l ? `Last used ${fmt(l)}, ${clock(l)}` : "Not used yet"}</small></span><button class="btn ghost" type="button" data-disc="${c.client}">Disconnect</button>
${confirming === c.client ? `<div class="confirm" role="alert">Disconnect ${esc(aiName(c.client))}? It stops recalling and saving. Your memories stay here.<button class="btn warn" type="button" data-disc-yes="${c.client}">Disconnect</button><button class="btn ghost" type="button" data-disc-no>Keep it</button></div>` : ""}</li>`; }).join("")}</ul>`
  : `<p class="empty">No AIs connected yet. Connect one and it shows up here.</p>`}
<div class="acts"><a class="btn" href="${SETUP}">Connect another AI</a></div>`;
  }
  if (!$("sheet").open) $("sheet").showModal();
  $("wsName")?.focus();
}
function saveName() {
  const v = $("wsName").value.trim();
  if (!v) { $("wsErr").hidden = false; $("wsName").setAttribute("aria-invalid", "true"); $("wsName").focus(); return; }
  repo().name = v; if (MODE === "new") { FLOW.ws = v; FLOW.wsRenamed = true; saveFlow(); }
  $("sheet").close(); toast(`Renamed to ${v}.`); setRepo(scope);
}

/* ---------- chrome ---------- */
function counts() {
  const wait = k => recs(k).filter(r => stateAt(r) === "learning").length, live = k => recs(k).filter(r => stateAt(r) !== "forgotten").length;
  $("cMem").innerHTML = wait("memory") ? `<span class="wait">${wait("memory")} new</span>` : live("memory");
  $("cSkl").innerHTML = wait("skill") ? `<span class="wait">${wait("skill")} new</span>` : live("skill");
  $("mwMem").hidden = !wait("memory"); $("mwMem").textContent = wait("memory");
  $("mwSkl").hidden = !wait("skill"); $("mwSkl").textContent = wait("skill");
  $("cAct").textContent = allEvents().filter(e => e.t > now() - 30 * DAY).length;
}
function chrome() {
  $("crumb").innerHTML = `<b>${esc(repo().name)}</b><span aria-hidden="true">/</span>${VIEW_NAME[view]}`;
  const recalls = allEvents().filter(e => e.kind === "recalled" || e.kind === "saved").sort((a, b) => b.t - a.t), last = recalls[0];
  const agents = MODE === "new" ? (FLOW.connected || []).map(c => CODE[c.client]) : [...new Set(recs().flatMap(r => r.recallList.map(x => x.agent)))];
  const m = recs("memory").length, s = recs("skill").length;
  $("status").innerHTML = `<span class="ok"><i></i>${agents.length} AI${agents.length === 1 ? "" : "s"} connected<span class="ags">${agents.map(agentBadge).join("")}</span></span><span>${m} memor${m === 1 ? "y" : "ies"} · ${s} skill${s === 1 ? "" : "s"}</span>${last ? `<span>Last ${last.kind === "saved" ? "saved" : "used"} <b>${clock(last.t)}</b> · ${AGENTS[last.agent].name} · ${last.r.id}</span>` : ""}<span class="keys"><kbd>1</kbd>–<kbd>4</kbd> views <kbd>/</kbd> search <kbd>N</kbd> new question</span>`;
  $("sampleTag").hidden = MODE !== "team";
}
function refresh() {
  counts(); renderThreads(); chrome(); renderWelcome();
  if (LOAD !== "ready") return renderState();
  if (view === "ask") renderAsk();
  if (view === "memory") { shelves("memory"); renderMapView(); }
  if (view === "skills") shelves("skill");
  if (view === "activity") renderActivity();
}
function renderState() {
  ["ask", "memory", "skills", "activity"].forEach(v => $("v-" + v).hidden = true);
  $("v-state").hidden = false;
  $("v-state").innerHTML = LOAD === "loading"
    ? `<span class="sr" role="status">Loading your workspace</span><div class="sk h"></div><div class="sk p"></div><div class="skgrid">${'<div class="sk"></div>'.repeat(4)}</div>`
    : `<div class="err" role="alert"><img src="brain.png" alt="" width="40"><h1>Couldn’t load your workspace.</h1><p>Your memories are safe. This is on our side. Try again in a moment.</p><div class="acts"><button class="btn" type="button" data-retry>Try again</button><a class="btn ghost" href="mailto:jo@lamlab.ai?subject=Workspace%20won%E2%80%99t%20load">Get help</a></div></div>`;
}
function go(next, focus) {
  view = next;
  document.querySelectorAll("[data-tab]").forEach(b => b.setAttribute("aria-current", b.dataset.tab === view ? "page" : "false"));
  $("v-state").hidden = LOAD === "ready";
  ["ask", "memory", "skills", "activity"].forEach(v => $("v-" + v).hidden = v !== view || LOAD !== "ready");
  document.title = `${repo().name} · Cognitum`;
  refresh(); goLive();
  if (focus) $("main").focus({ preventScroll: true });
  window.scrollTo(0, 0);
}
function setRepo(next) {
  scope = next; current = thread(scope);
  $("repoName").textContent = repo().name;
  const ws = MODE === "team" ? Object.entries(REPOS).filter(([k]) => k !== "mine").map(([k, v]) => `<button type="button" role="menuitemradio" data-repo="${k}" aria-checked="${k === scope}"><span>${esc(v.name)}</span><small>${v.records.filter(r => r.kind === "memory").length} memories</small></button>`).join("") + "<hr>" : "";
  $("repoMenu").innerHTML = `<p class="mh">${MODE === "team" ? "Workspaces" : esc(repo().name)}</p>${ws}<button type="button" role="menuitem" data-sheet="rename"><span>Rename workspace</span></button><button type="button" role="menuitem" data-sheet="ais"><span>Connected AIs</span><small>${MODE === "new" ? (FLOW.connected || []).length : 4}</small></button><a role="menuitem" href="${SETUP}">Connect another AI</a>`;
  go(view);
}
const closeMenu = () => { $("repoMenu").hidden = true; $("repoBtn").setAttribute("aria-expanded", "false"); };

/* ---------- deep link: ?memory=<id> opens it and highlights it for 3 seconds ---------- */
function deepLink(id) {
  if (!byId(id)) { toast("That memory isn’t in this workspace any more."); return; }
  go("memory"); mview = "records"; renderMapView();
  const w = document.querySelector(`[data-wrap="${id}"]`);
  if (w) { w.scrollIntoView({ block: "center", behavior: reduced ? "auto" : "smooth" }); w.classList.add("flash"); setTimeout(() => w.classList.add("off"), 3000); setTimeout(() => w.classList.remove("flash", "off"), 4000); }
  setTimeout(() => openCard(id), reduced ? 0 : 700);
}

/* ---------- wiring ---------- */
const newQuestion = () => { current = thread(scope); go("ask"); $("q").focus(); };
document.addEventListener("click", e => {
  const t = e.target.closest("button, a"); if (!t) return;
  const d = t.dataset;
  if (d.tab) { if (d.tab === "ask" && view === "ask" && current.turns.length) current = thread(scope); go(d.tab, true); }
  else if (d.ask) ask(d.ask);
  else if (d.open) openCard(d.open);
  else if (t.classList.contains("card") && !t.closest("dialog")) openCard(d.id);
  else if (d.act) act(d.act, d.id);
  else if (d.close !== undefined) $("viewer").close();
  else if (d.closeSheet !== undefined) $("sheet").close();
  else if (d.sheet) { confirming = null; openSheet(d.sheet); }
  else if (d.saveName !== undefined) saveName();
  else if (d.disc) { confirming = d.disc; openSheet("ais"); }
  else if (d.discNo !== undefined) { confirming = null; openSheet("ais"); }
  else if (d.discYes) { if (MODE === "new") { FLOW.connected = FLOW.connected.filter(c => c.client !== d.discYes); saveFlow(); } confirming = null; toast(`${aiName(d.discYes)} is disconnected. Your memories stay here.`); openSheet("ais"); refresh(); }
  else if (d.thread) { current = threads.find(x => x.id === d.thread) || current; go("ask"); }
  else if (d.glance) go("memory");
  else if (d.go) go(d.go);
  else if (d.mview) { mview = d.mview; renderMapView(); }
  else if (d.layout) { document.documentElement.dataset.layout = d.layout; document.querySelectorAll("button[data-layout]").forEach(b => b.setAttribute("aria-pressed", b.dataset.layout === d.layout)); }
  else if (d.repo) { closeMenu(); setRepo(d.repo); }
  else if (d.dismissGs !== undefined) { FLOW.gsDismissed = true; saveFlow(); renderWelcome(); }
  else if (d.copy) navigator.clipboard?.writeText(d.copy).then(() => toast("Copied. Paste it into a new chat."), () => toast(d.copy));
  else if (d.retry !== undefined) { LOAD = "loading"; go(view); setTimeout(() => { LOAD = "ready"; go(view); }, reduced ? 200 : 800); }
  else if (d.show) { shown.has(d.show) ? shown.delete(d.show) : shown.add(d.show); if (!shown.size) ["learning", "upheld", "fading", "forgotten"].forEach(s => shown.add(s)); $("legend").querySelectorAll("[data-show]").forEach(b => b.setAttribute("aria-pressed", shown.has(b.dataset.show))); garden.setFilter(shown.size === 4 ? null : shown); }
  else if (d.agent !== undefined) { agentFilter = d.agent || null; feedLimit = 30; renderActivity(); }
  else if (d.day !== undefined) { dayFilter = d.day === "clear" || +d.day === dayFilter ? null : +d.day; feedLimit = 30; renderActivity(); }
});
$("repoBtn").addEventListener("click", () => { const open = $("repoMenu").hidden; $("repoMenu").hidden = !open; $("repoBtn").setAttribute("aria-expanded", open); if (open) $("repoMenu").querySelector("button")?.focus(); });
document.addEventListener("pointerdown", e => { if (!e.target.closest(".repo")) closeMenu(); });
$("newQ").addEventListener("click", newQuestion);
$("askForm").addEventListener("submit", e => { e.preventDefault(); ask($("q").value); });
const grow = () => { const q = $("q"); q.style.height = "auto"; q.style.height = Math.min(160, q.scrollHeight) + "px"; };
$("q").addEventListener("input", grow);
$("q").addEventListener("keydown", e => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); ask(e.target.value); } });
$("memFind").addEventListener("input", () => shelves("memory"));
$("sklFind").addEventListener("input", () => shelves("skill"));
$("more").addEventListener("click", () => { feedLimit += 40; renderActivity(); });
$("play").addEventListener("click", () => { garden.playing ? garden.pause() : garden.play(9000); syncPlay(); });
$("when").addEventListener("input", e => { const v = +e.target.value, max = +e.target.max; garden.setTime(v >= max ? NOW : garden.t0 + v * DAY); syncPlay(); });
$("viewer").addEventListener("click", e => { if (e.target === $("viewer")) $("viewer").close(); });
$("sheet").addEventListener("click", e => { if (e.target === $("sheet")) $("sheet").close(); });
document.addEventListener("keydown", e => {
  if (e.key === "Enter" && e.target.id === "wsName") { e.preventDefault(); saveName(); return; }
  if (e.target.closest("input, textarea, select") || $("viewer").open || $("sheet").open || e.metaKey || e.ctrlKey || e.altKey) return;
  const tabs = { 1: "ask", 2: "memory", 3: "skills", 4: "activity" };
  if (tabs[e.key]) go(tabs[e.key], true);
  else if (e.key === "/") { e.preventDefault(); ($("v-" + view).querySelector("input[type=search]") || $("q")).focus(); }
  else if (e.key.toLowerCase() === "n") { e.preventDefault(); newQuestion(); }
  else if (e.key === "Escape") closeMenu();
});
tilt(document.body);

/* ---------- states: URL hash and Prototype controls ---------- */
const STATES_NEW = { "new-none": [0, []], "new-0": [0, ["claude"]], "new-1": [1, ["claude"]], "new-4": [4, ["claude", "chatgpt"]] };
function start(id = "", load = "ready") {
  [$("viewer"), $("sheet")].forEach(d => d.open && d.close());
  LOAD = load; MODE = id === "team" ? "team" : "new"; agentFilter = null; dayFilter = null; mview = "records";
  if (STATES_NEW[id]) FLOW = protoFlow(...STATES_NEW[id]);
  if (id === "new-next" || id === "new-1") FLOW.gsDismissed = false;
  buildMine();
  scope = MODE === "team" ? "checkout" : "mine";
  const n = recs("memory").length;
  const first = params.get("view") || (MODE === "new" && n < 5 ? "memory" : "ask");
  view = ["ask", "memory", "skills", "activity"].includes(first) ? first : "ask";
  if (id === "loading" || id === "error") LOAD = id;
  setRepo(scope);
  if (id === "rename" || id === "connected-ais") openSheet(id === "rename" ? "rename" : "ais");
  if (id === "deep-link") deepLink(recs("memory")[0]?.id || "MEM-001");
  if (id.startsWith("tab-")) go(id.slice(4));
}
Proto.init({
  page: "Workspace",
  groups: [
    ["New user (only their own data)", [["new-none", "Signed in, nothing connected"], ["new-0", "Connected, nothing saved"], ["new-1", "First memory saved"], ["new-4", "Four memories, two AIs"]]],
    ["Tabs", [["tab-ask", "Ask"], ["tab-memory", "Memory"], ["tab-skills", "Skills (empty)"], ["tab-activity", "Activity"]]],
    ["Load states", [["loading", "Loading"], ["error", "Couldn’t load"]]],
    ["Panels", [["deep-link", "?memory= deep link"], ["rename", "Rename workspace"], ["connected-ais", "Connected AIs"]]],
    ["Established", [["team", "Established team (sample data)"]]],
  ],
  onPick: start,
  extras: [["Open with ?memory=MEM-001&welcome=1", "v2-workspace.html?memory=MEM-001&welcome=1"], ["Reset flow data", () => { localStorage.removeItem(FLOW_KEY); location.href = "v2-workspace.html"; }]],
});

const h0 = location.hash.slice(1);
if (h0 && Proto.ids().includes(h0)) start(h0);
else {
  // first paint: skeleton while the workspace loads (ENGINEERING: replace the timeout with the real fetch)
  start("", "loading");
  setTimeout(() => { LOAD = "ready"; go(view); const m = params.get("memory"); if (m) deepLink(m); else if (params.get("welcome") === "1") toast(`Welcome to ${repo().name}.`); }, reduced ? 50 : 450);
}
window.addEventListener("hashchange", () => { const h = location.hash.slice(1); if (Proto.ids().includes(h)) start(h); });
