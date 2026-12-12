/* The workspace sandbox: Ask, Memory, Skills and Activity over the sample records in shared.js.
   Shared by workspace.html and workspace-2.html; each page brings its own markup (same ids) and styles. */
"use strict";
const { REPOS, AGENTS, STATES, NOW, DAY, day, fmt, clock, esc, stateAt, recallsAt, events, sentence, icon, sigil, agentBadge, card, tilt, Garden } = Cog;
const $ = id => document.getElementById(id);
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const params = new URLSearchParams(location.search);
const FLOW_KEY = "cognitum-v2-flow";
let FLOW = null;
try { FLOW = JSON.parse(localStorage.getItem(FLOW_KEY) || "null"); } catch (_) {}
if (params.get("embed") === "1") document.documentElement.classList.add("embedded");

/* A signed-up person's workspace shows only their own data: their workspace name, their connected AIs and
   the memory they approved. ?sample=1 opens the sample workspace instead. ?flow=1 with nothing saved in this
   browser shows Ada, a demo person, so links from emails and chat cards still work. */
if (!FLOW && params.get("flow") === "1") FLOW = { email: "ada@example.com", ws: "ada-workspace", agent: "claude", agents: ["claude"], signedUp: true, connected: true, approved: true,
  memory: { id: "MEM-001", title: "You’re vegetarian", rule: "I’m vegetarian." } };
const OWN = !!FLOW && params.get("sample") !== "1";
const CODE_OF = { claude: "cl", chatgpt: "gp", "claude-code": "cc", codex: "cx", cursor: "cu", gemini: "gm", other: "cc" };
if (OWN) {
  Object.assign(AGENTS, { cl: { name: "Claude", short: "CL", color: "#E8AE8C" }, gp: { name: "ChatGPT", short: "GP", color: "#A9D9C3" } });
  for (const k of Object.keys(REPOS)) if (k !== "checkout") delete REPOS[k];
  const own = REPOS.checkout;
  own.name = FLOW.ws || "my-workspace";
  own.prompts = ["What do you remember about me?", "What’s waiting for me?", "What did I drop?"];
  own.records = [];
  if (FLOW.approved && FLOW.memory) {
    const from = CODE_OF[FLOW.agent] || "cl";
    const words = FLOW.memory.rule.toLowerCase().match(/[a-z]{4,}/g) || [];
    own.records.push(Cog.prep({ id: FLOW.memory.id || "MEM-001", kind: "memory", topic: "conventions", from, learned: "12-09", approved: "12-09",
      terms: ["remember", "about me", "know", ...words].join("|"), title: FLOW.memory.title, rule: FLOW.memory.rule,
      origin: `You told ${AGENTS[from].name} and approved it during setup.`, you: { approved: true } }));
  }
  document.documentElement.classList.add("own");
}
document.querySelectorAll("[data-i]").forEach(el => el.outerHTML = icon(el.dataset.i, +(el.dataset.s || 20)));

let scope = params.get("repo") === "design" ? "design" : "checkout", view = "ask", seq = 0;
const repo = () => REPOS[scope];
const recs = kind => repo().records.filter(r => !kind || r.kind === kind);
const byId = id => repo().records.find(r => r.id === id);
const stamp = () => NOW - 9e4 + (++seq) * 1000;
const WEEK = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
const VIEW_NAME = { ask: "Ask", memory: "Memory", skills: "Skills", activity: "Activity" };
/* shelf names and lines: workspace-2 (data-tone="serious") speaks more plainly */
const COPY = document.documentElement.dataset.tone === "serious" ? {
  wait: "waiting for you",
  learning: ["Waiting for you", "Suggested by an agent. Nothing reaches other agents until you approve it."],
  upheld: ["Approved", "Agents use these in new sessions. Most used first."],
  upheldSkill: ["Approved", "Step-by-step tasks agents run here. Most used first."],
  fading: ["Needs a check", "Nobody has checked these lately. Keep them if they are still true, or drop them."],
  forgotten: ["Dropped", "Dropped on purpose, with the reason kept. Agents no longer use these."],
} : {
  wait: "waiting for your yes",
  learning: ["Waiting for your yes", "Nothing is saved until someone approves it. Approve to add the card to the collection."],
  upheld: ["Upheld", "Agents recall these in new sessions. Every recall makes the card stronger."],
  upheldSkill: ["Upheld", "Routines agents run here. The more they’re used, the rarer the card."],
  fading: ["Fading", "Not confirmed for a while. Keep it if it’s still true, or let it go."],
  forgotten: ["Forgotten", "Let go on purpose, with the reason kept. Agents won’t recall these."],
};

/* threads: recent questions per repository */
const thread = (r, turns = []) => ({ id: Math.random().toString(36).slice(2), repo: r, turns });
const threads = OWN ? [] : [thread("checkout", ["Why did Codex run the tests?"]), thread("checkout", ["How do we handle refunds?"]), thread("design", ["What did we decide about colour?"])];
let current = thread(scope);

/* answers come only from the sample records of the chosen repository */
function resolve(raw) {
  const q = raw.toLowerCase(), all = recs();
  const other = Object.entries(REPOS).find(([k, v]) => k !== scope && q.includes(v.name));
  if (other || /\b(delete|remove|drop|send|email|execute|push|weather|capital of|salary|budget|password)\b|run the command|deploy (it )?now/.test(q))
    return { title: "That’s outside what I can see.", copy: `I only read <b>${repo().name}</b>’s memory, skills and use history. I can’t take actions or look into other repositories.`, ids: [] };
  const list = (st, title, line) => { const hit = all.filter(r => stateAt(r) === st); return hit.length ? { title: title(hit.length), copy: hit.map(line).join("<br>"), ids: hit.map(r => r.id), go: st } : null; };
  if (/review|stale|fading|out of date|outdated|check again/.test(q)) return list("fading", n => `${n} need${n === 1 ? "s" : ""} a fresh look.`, r => `<b>${esc(r.title)}</b>: ${esc(r.why)}`) || { title: "Nothing needs a check.", copy: "Every approved memory was checked recently.", ids: [] };
  if (/forg[eo]t|let go|retired|dropped|stopped remembering/.test(q)) return list("forgotten", n => `It dropped ${n} thing${n === 1 ? "" : "s"} on purpose.`, r => `<b>${esc(r.title)}</b>: ${esc(r.why)}`) || { title: "Nothing dropped yet.", copy: "", ids: [] };
  if (/waiting|pending|approv|new lesson|what.*(new|learn)/.test(q)) return list("learning", n => `${n} new memor${n === 1 ? "y is" : "ies are"} waiting for you.`, r => `<b>${esc(r.title)}</b>: ${esc(r.origin)}`) || { title: "Nothing is waiting.", copy: "Every suggestion has been reviewed.", ids: [] };
  if (/(which|what|list|show).{0,24}skills?\b/.test(q)) { const s = all.filter(r => r.kind === "skill" && stateAt(r) === "upheld"); return { title: `${s.length} skill${s.length === 1 ? "" : "s"} in use.`, copy: s.map(r => `<b>${esc(r.title)}</b>: ${esc(r.steps.join(", "))}.`).join("<br>"), ids: s.map(r => r.id), go: "skills" }; }
  const agent = ["cc", "cx", "cu", "gm"].find(k => q.includes(AGENTS[k].name.toLowerCase().split(" ")[0]));
  const scored = all.map(r => ({ r, s: (r.re.test(q) ? 2 : 0) + (r.kind === "memory" ? .5 : 0) + (stateAt(r) === "upheld" ? .3 : 0) - (stateAt(r) === "forgotten" ? 1 : 0) + (agent && r.recallList.some(x => x.agent === agent) ? .4 : 0) }))
    .filter(x => x.s >= 2).sort((a, b) => b.s - a.s);
  if (!scored.length) return { title: `Nothing in ${repo().name}’s memory covers that.`, copy: "Try one of the questions below, or switch repository at the top.", ids: [] };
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
  steps.push({ k: "learning", v: "Learned", d: r.t.learned, a: r.from, t: esc(r.origin) });
  if (r.t.approved) steps.push({ k: "upheld", v: "Approved", d: r.t.approved, t: r.you?.approved ? "You said yes, so every agent can use it." : "A maintainer said yes, so every agent can use it." });
  const pool = agent ? r.recallList.filter(x => x.agent === agent) : r.recallList, last = pool[pool.length - 1];
  if (last) steps.push({ k: "upheld", v: "Used", d: last.t, a: last.agent, t: `${AGENTS[last.agent].name} used it. ${r.recallList.length} use${r.recallList.length === 1 ? "" : "s"} so far.` });
  if (st === "fading") steps.push({ k: "fading", v: "Needs a check", d: r.t.faded, t: esc(r.why) });
  if (st === "forgotten") steps.push({ k: "forgotten", v: "Dropped", d: r.t.forgot, t: esc(r.why) });
  if (st === "learning") steps.push({ k: "learning", v: "Waiting", t: `<button class="tt" type="button" data-open="${r.id}">Waiting for you. Open it to approve or drop.</button>` });
  return `<ol class="trail" aria-label="How ${esc(r.id)} got here">${steps.map(s => `<li class="k-${s.k}" style="--c:${STATES[s.k].color}"><span class="tv">${s.v}${s.d ? " · " + fmt(s.d) : ""}${s.a ? agentBadge(s.a) : ""}</span>${s.t.startsWith("<button") ? s.t : `<span class="tt">${s.t}</span>`}</li>`).join("")}</ol>`;
}
const mini = r => { const st = stateAt(r); return `<button class="mini" type="button" data-open="${r.id}" style="--c:${STATES[st].color}"><span class="art">${sigil(r.topic, 24)}</span><span><small>${r.id} · ${STATES[st].label}</small><b>${esc(r.title)}</b></span></button>`; };

function renderAsk() {
  const land = !current.turns.length;
  $("v-ask").classList.toggle("landing", land);
  $("land").hidden = !land;
  $("askRepo").textContent = repo().name;
  $("cmetaRepo").textContent = "Reading " + repo().name;
  const count = st => recs("memory").filter(r => stateAt(r) === st).length;
  $("glance").innerHTML = [["learning", n => `${n} ${COPY.wait}`], ["upheld", n => `${n} approved`], ["fading", n => `${n} need a check`], ["forgotten", n => `${n} dropped`]]
    .map(([st, f]) => count(st) ? `<button class="chip" type="button" data-glance="${st}" style="--c:${STATES[st].color}"><i class="dm${st === "learning" ? " hollow" : ""}"></i><span>${f(`<b>${count(st)}</b>`)}</span></button>` : "").join("");
  $("prompts").innerHTML = land ? repo().prompts.map(p => flowPrompt(p)).map(p => `<button class="chip" type="button" data-ask="${esc(p)}">${esc(p)}</button>`).join("") : "";
  const mine = threads.filter(t => t.repo === scope && t !== current);
  $("mrecentWrap").hidden = !land || !mine.length;
  const convo = $("convo"); convo.innerHTML = "";
  current.turns.forEach((raw, i) => convo.append(turnEl(raw, i === current.turns.length - 1 && current.fresh)));
  current.fresh = false;
}
function turnEl(raw, animate) {
  const a = resolve(raw), el = document.createElement("article"); el.className = "turn";
  const tiles = recs().map(r => `<i data-id="${r.id}" style="--c:${STATES[stateAt(r)].color}"></i>`).join("");
  const readLine = `Read ${recs().length} records · ${a.ids.length} answer${a.ids.length === 1 ? "s" : ""} this`;
  el.innerHTML = `<p class="you">${esc(raw)}</p>
<div class="read"><span class="tiles">${tiles}</span><span class="rt">${animate && !reduced ? "Reading memory…" : readLine}</span></div>
<div class="ans${animate && !reduced ? " hide" : ""}"><span class="who"><img src="brain.png" alt="">Cognitum</span><h2>${esc(a.title)}</h2>${a.copy ? `<p>${a.copy}</p>` : ""}${a.trail ? trailHTML(a.trail, a.agent) : ""}${a.ids.length ? `<div class="srcs">${a.ids.map(id => mini(byId(id))).join("")}</div>` : ""}<div class="follow">${repo().prompts.filter(p => !current.turns.some(t => t.toLowerCase() === p.toLowerCase())).slice(0, 2).map(p => `<button class="chip" type="button" data-ask="${esc(p)}">${esc(p)}</button>`).join("")}${a.go ? `<button class="chip" type="button" data-go="${a.go}">Open in ${a.go === "skills" ? "Skills" : "Memory"}</button>` : ""}</div></div>`;
  const tilesEl = el.querySelectorAll(".tiles i");
  const done = () => { tilesEl.forEach(t => { t.classList.remove("scan"); if (a.ids.includes(t.dataset.id)) t.classList.add("hit"); }); };
  if (animate && !reduced) {
    tilesEl.forEach((t, i) => setTimeout(() => { t.classList.add("scan"); setTimeout(() => t.classList.remove("scan"), 120); }, i * 38));
    setTimeout(() => {
      done(); el.querySelector(".rt").textContent = readLine;
      const ans = el.querySelector(".ans"); ans.classList.remove("hide"); ans.classList.add("show");
    }, tilesEl.length * 38 + 180);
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
  const html = mine.length ? mine.slice(0, 7).map(t => `<button type="button" data-thread="${t.id}" title="${esc(t.turns[0])}" aria-current="${t === current && view === "ask"}">${esc(t.turns[0])}</button>`).join("") : "<p>No questions yet.</p>";
  $("threads").innerHTML = html;
  $("mthreads").innerHTML = mine.filter(t => t !== current).slice(0, 4).map(t => `<button type="button" data-thread="${t.id}">${esc(t.turns[0])}</button>`).join("");
}

/* collection: shelves of cards, sealed lessons first */
function sealed(r) {
  return `<div class="sealed" data-id="${r.id}"><span class="seal"><span>New ${r.kind === "skill" ? "skill" : "memory"}</span><span>${r.id}</span></span><img class="emb" src="brain.png" alt="">
<button class="open" type="button" data-open="${r.id}"><small>From ${AGENTS[r.from].name}</small><b>${esc(r.title)}</b><span>${agentBadge(r.from)}Proposed ${fmt(r.t.learned)}</span></button>
<span class="acts"><button class="btn" type="button" data-act="approve" data-id="${r.id}">Approve</button><button class="btn ghost" type="button" data-act="reject" data-id="${r.id}">Drop</button></span></div>`;
}
function shelves(kind) {
  const id = kind === "skill" ? "skl" : "mem", q = $(id + "Find").value.trim().toLowerCase();
  const list = recs(kind).filter(r => !q || [r.id, r.title, r.rule, r.topic].join(" ").toLowerCase().includes(q));
  const of = st => list.filter(r => stateAt(r) === st);
  const noun = kind === "skill" ? "skill" : "lesson";
  const shelf = st => {
    const items = st === "upheld" ? of(st).sort((a, b) => recallsAt(b) - recallsAt(a)) : of(st);
    const [h, p] = COPY[kind === "skill" && st === "upheld" ? "upheldSkill" : st], head = `<h3>${h} <em>${items.length}</em></h3>`;
    const body = `<p>${p}</p>${items.length ? `<div class="grid">${items.map(r => st === "learning" ? sealed(r) : card(r)).join("")}</div>` : `<p class="empty">No approved ${noun}s match.</p>`}`;
    return st === "forgotten" ? `<details class="shelf"${q ? " open" : ""}><summary>${head}</summary>${body}</details>` : `<section class="shelf">${head}${body}</section>`;
  };
  if (!recs(kind).length) {
    $(id + "Shelves").innerHTML = kind === "skill"
      ? `<div class="emptyp"><b>No skills yet</b><p>Skills are step-by-step routines your coding agents suggest while they work. When one does, it shows up here for you to approve or drop.</p><a class="btn ghost" href="v2-setup.html?step=connect" target="_top">Connect a coding agent</a></div>`
      : `<div class="emptyp"><b>No memories yet</b><p>Tell Claude, ChatGPT or your coding agent something worth keeping. It suggests a memory, and it waits here for you.</p><a class="btn ghost" href="v2-setup.html?state=memory" target="_top">Save your first memory</a></div>`;
    $(id + "Bar").innerHTML = ""; $(id + "Key").innerHTML = `<span><b>0</b>&nbsp;${kind === "skill" ? "skills" : "memories"}</span>`;
    return;
  }
  let html = ["learning", "upheld", "fading", "forgotten"].filter(st => st === "upheld" || of(st).length).map(shelf).join("");
  if (q && !list.length) html = `<p class="empty" style="margin-top:28px">No ${noun}s match “${esc(q)}”.</p>`;
  $(id + "Shelves").innerHTML = html;
  // the collection bar: one segment per card, whatever the search
  const all = recs(kind), order = ["upheld", "learning", "fading", "forgotten"], n = st => all.filter(r => stateAt(r) === st).length;
  $(id + "Bar").innerHTML = order.flatMap(st => Array.from({ length: n(st) }, () => `<i class="${st === "learning" ? "hollow" : ""}" style="--c:${STATES[st].color};flex:1"></i>`)).join("");
  $(id + "Key").innerHTML = `<span><b>${all.length}</b>&nbsp;${kind === "skill" ? "skills" : "memories"}</span>` + order.filter(n).map(st => `<span><i class="dm${st === "learning" ? " hollow" : ""}" style="--c:${STATES[st].color}"></i>${n(st)} ${STATES[st].label.toLowerCase()}</span>`).join("");
}

/* the garden */
let garden = null, gardenRepo = null, shown = new Set(["learning", "upheld", "fading", "forgotten"]);
function renderGarden() {
  const list = recs("memory");
  $("gardenBox").hidden = !list.length; if (!list.length) return;
  if (!garden) {
    garden = new Garden($("garden"), {
      records: list, onPick: openCard, agents: flowAgentCodes(),
      onTime: t => { $("when").value = Math.round((t - garden.t0) / DAY); $("whenOut").textContent = fmt(t); syncPlay(); },
      onEvent: ev => { $("say").innerHTML = `<span class="d">${fmt(ev.t)}</span>${sentence(ev)}`; },
      onEnd: () => { syncPlay(); $("say").innerHTML = `<span class="d">${fmt(NOW)} · now</span>${list.filter(r => stateAt(r) === "upheld").length} upheld, growing each time an agent recalls one.`; },
      onAmbient: (r, a) => { if (OWN) return; if (!garden.playing) { const codes = flowAgentCodes(); const ag = codes && !codes.includes(a) ? codes[0] : a; $("say").innerHTML = `<span class="d">just now</span>${AGENTS[ag].name} recalled <b>${esc(r.title)}</b>`; } },
    });
  }
  if (gardenRepo !== scope) {
    gardenRepo = scope; garden.setRecords(list);
    $("when").max = Math.round((NOW - garden.t0) / DAY);
    $("legend").innerHTML = ["upheld", "learning", "fading", "forgotten"].map(st => `<button class="chip" type="button" data-show="${st}" aria-pressed="${shown.has(st)}" style="--c:${STATES[st].color}"><i class="dm${st === "learning" ? " hollow" : ""}"></i>${STATES[st].label}<b data-n="${st}"></b></button>`).join("");
    if (FLOW && (params.get("flow") === "1" || FLOW.ws)) { garden.t = NOW; $("when").value = $("when").max; $("whenOut").textContent = fmt(NOW); syncPlay(); }
    else { garden.t = garden.t0; garden.play(9000); }
  } else garden.setRecords(list);
  const n = st => list.filter(r => stateAt(r) === st).length;
  $("legend").querySelectorAll("[data-n]").forEach(b => b.textContent = n(b.dataset.n));
  $("garden").setAttribute("aria-label", `Memory map for ${repo().name}: ${n("upheld")} approved, ${n("learning")} waiting, ${n("fading")} need a check, ${n("forgotten")} dropped. Every memory is also listed as a card below.`);
}
function syncPlay() { const on = !!garden?.playing; $("play").innerHTML = icon(on ? "pause" : "play", 20); $("play").setAttribute("aria-label", on ? "Pause" : "Replay how it grew"); }

/* activity */
let agentFilter = null, dayFilter = null, feedLimit = 30, liveTimer = 0, liveCount = 0;
function renderActivity() {
  const ev = events(recs()).reverse();
  const month = ev.filter(e => e.t > NOW - 30 * DAY);
  const c = k => month.filter(e => e.kind === k).length;
  $("sum").innerHTML = `In the last 30 days, agents used memory <b class="l">${c("recalled")} times</b>, suggested <b class="n">${c("learned")} new memor${c("learned") === 1 ? "y" : "ies"}</b> and dropped <b class="o">${c("forgot")}</b>.`;
  // heatmap: one square a day, Monday at the top
  const start = day("09-28");
  const days = Math.floor((NOW - start) / DAY) + 1, cols = Math.ceil(days / 7);
  const per = {}; ev.forEach(e => { const k = Math.floor((e.t - start) / DAY); (per[k] ||= []).push(e); });
  let cells = "";
  for (let w = 0; w < cols; w++) {
    const firstOf = [0, 1, 2, 3, 4, 5, 6].map(d => start + (w * 7 + d) * DAY).find(t => new Date(t).getUTCDate() === 1);
    cells += `<span class="m" style="grid-column:${w + 1}">${firstOf ? fmt(firstOf).split(" ")[1] : ""}</span>`;
    for (let d = 0; d < 7; d++) {
      const k = w * 7 + d, t = start + k * DAY;
      if (k >= days) { cells += `<span class="blank" style="grid-column:${w + 1};grid-row:${d + 2}"></span>`; continue; }
      const list = per[k] || [], n = list.length, lv = [6, 28, 48, 48, 72, 72][n] ?? 100;
      const fg = list.some(e => e.kind === "forgot");
      cells += `<button type="button" style="grid-column:${w + 1};grid-row:${d + 2};--lv:${lv}%" class="${fg ? "fg" : ""}${k === days - 1 ? " today" : ""}" data-day="${k}" aria-pressed="${dayFilter === k}" title="${WEEK[new Date(t).getUTCDay()]} ${fmt(t)}: ${n} event${n === 1 ? "" : "s"}${fg ? ", something dropped" : ""}" aria-label="${fmt(t)}: ${n} event${n === 1 ? "" : "s"}"></button>`;
    }
  }
  const top = recs().map(r => ({ r, n: r.recallList.filter(x => x.t > NOW - 30 * DAY).length })).filter(x => x.n).sort((a, b) => b.n - a.n).slice(0, 4);
  const most = top.length ? `<div class="most"><h3>Leaned on most this month</h3><ol>${top.map(x => `<li><button type="button" data-open="${x.r.id}"><span>${esc(x.r.title)}</span><b>${x.n}</b><i aria-hidden="true">${Array.from({ length: top[0].n }, (_, i) => `<em class="${i < x.n ? "" : "c"}"></em>`).join("")}</i></button></li>`).join("")}</ol></div>` : "";
  $("heat").innerHTML = `<div class="hcol"><div class="hgrid">${cells}</div><div class="hkey"><span>Less <i style="--lv:6%"></i><i style="--lv:28%"></i><i style="--lv:48%"></i><i style="--lv:72%"></i><i style="--lv:100%"></i> More</span><span><i class="fg"></i>Something was dropped</span></div></div>${most}`;
  // filters
  const counts = a => ev.filter(e => e.agent === a).length;
  $("afil").innerHTML = `<button class="chip" type="button" data-agent="" aria-pressed="${!agentFilter}">Everyone</button>` + ["cc", "cx", "cu", "gm", "team"].filter(counts).map(a => `<button class="chip" type="button" data-agent="${a}" aria-pressed="${agentFilter === a}">${agentBadge(a)}${a === "team" ? "You and the team" : AGENTS[a].name}</button>`).join("") + (dayFilter !== null ? `<button class="chip" type="button" data-day="clear" aria-pressed="true" aria-label="Clear ${fmt(start + dayFilter * DAY)} filter">${fmt(start + dayFilter * DAY)}${icon("x", 12)}</button>` : "");
  const list = ev.filter(e => (!agentFilter || e.agent === agentFilter) && (dayFilter === null || Math.floor((e.t - start) / DAY) === dayFilter));
  let html = "", lastDay = null;
  for (const e of list.slice(0, feedLimit)) {
    const k = Math.floor((e.t - start) / DAY);
    if (k !== lastDay) { lastDay = k; const t = start + k * DAY; html += `<li class="dayh">${k === days - 1 ? "Today" : k === days - 2 ? "Yesterday" : WEEK[new Date(t).getUTCDay()] + " " + fmt(t)}</li>`; }
    const col = { learned: STATES.learning.color, approved: STATES.upheld.color, recalled: STATES.upheld.color, faded: STATES.fading.color, forgot: STATES.forgotten.color, kept: STATES.upheld.color }[e.kind];
    html += `<li class="ev k-${e.kind}${e.fresh ? " fresh" : ""}" style="--c:${col}"><span class="nd"></span><time>${e.t > NOW - 12e4 ? "now" : clock(e.t)}</time><p>${agentBadge(e.agent)}<button class="open" type="button" data-open="${e.r.id}">${sentence(e)}</button></p><span class="id">${e.r.id}</span></li>`;
    e.fresh = false;
  }
  $("feed").innerHTML = html || `<li class="empty">${ev.length ? "Nothing matches those filters." : "Nothing yet. When an AI suggests or uses a memory, it shows up here."}</li>`;
  $("more").hidden = list.length <= feedLimit;
}
function goLive() {
  clearInterval(liveTimer);
  if (reduced || OWN || view !== "activity") return;
  liveTimer = setInterval(() => {
    if (document.hidden || view !== "activity" || liveCount > 8) return;
    const pool = recs().filter(r => stateAt(r) === "upheld" && r.recallList.length);
    const r = pool[Math.floor(Math.random() * pool.length)], a = r.recallList[Math.floor(Math.random() * r.recallList.length)].agent;
    r.recallList.push({ agent: a, t: stamp(), live: true }); liveCount++;
    renderActivity(); chrome();
    const first = $("feed").querySelector(".ev"); if (first && !agentFilter && dayFilter === null) first.classList.add("fresh");
  }, 6500);
}

/* the card viewer */
function openCard(id) {
  const r = byId(id); if (!r) return;
  const st = stateAt(r), n = recallsAt(r), c = STATES[st].color;
  const span = Math.max(1, Math.ceil((NOW - r.t.learned) / DAY)), cols = Math.min(span, 40), per = span / cols;
  const beats = Array.from({ length: cols }, (_, i) => {
    const a = r.t.learned + i * per * DAY, b = a + per * DAY;
    const on = r.recallList.some(x => x.t >= a && x.t < b), ap = r.t.approved && r.t.approved >= a && r.t.approved < b;
    return `<i class="${on ? "on" : ap ? "ap" : ""}"></i>`;
  }).join("");
  const acts = {
    learning: `<button class="btn" type="button" data-act="approve" data-id="${id}">Approve</button><button class="btn ghost" type="button" data-act="reject" data-id="${id}">Drop</button>`,
    upheld: `<button class="btn warn" type="button" data-act="forget" data-id="${id}">Drop it</button>`,
    fading: `<button class="btn" type="button" data-act="keep" data-id="${id}">Still true</button><button class="btn warn" type="button" data-act="forget" data-id="${id}">Drop it</button>`,
    forgotten: `<button class="btn ghost" type="button" data-act="restore" data-id="${id}">Bring it back</button>`,
  }[st];
  const rel = (r.related || []).map(byId).filter(Boolean);
  $("vw").style.setProperty("--c", c);
  $("vw").innerHTML = `${card(r, "div")}
<div class="vd"><button class="vx" type="button" data-close aria-label="Close">${icon("x", 20)}</button>
<h2 id="vTitle">${esc(r.title)}</h2>
<p class="rule">${esc(r.rule)}</p>
${r.steps ? `<ol class="c-steps" style="font-size:15px;gap:6px;margin:0;padding:0;list-style:none">${r.steps.map((s, i) => `<li style="display:flex;gap:10px"><em style="font:400 10px/1.9 var(--pix);color:var(--c)">${i + 1}</em>${esc(s)}</li>`).join("")}</ol>` : ""}
${r.why && (st === "fading" || st === "forgotten") ? `<p class="why">${esc(r.why)}</p>` : ""}
<dl class="facts"><dt>Where from</dt><dd>${esc(r.origin)}</dd><dt>Status</dt><dd>${STATES[st].label}: ${STATES[st].verb.toLowerCase()}</dd><dt>${OWN ? "Workspace" : "Repository"}</dt><dd>${repo().name}</dd><dt>Record</dt><dd>${r.id} · learned ${fmt(r.t.learned)}${r.t.approved ? ", approved " + fmt(r.t.approved) : ""}</dd></dl>
<div class="beat"><h3>Uses since it was suggested</h3><div class="beats" aria-hidden="true">${beats}</div><p><span>${fmt(r.t.learned)}</span><span>${n} use${n === 1 ? "" : "s"}</span><span>${fmt(NOW)}</span></p></div>
${rel.length ? `<div class="rel"><h3>Connected</h3><div class="srcs">${rel.map(mini).join("")}</div></div>` : ""}
<div class="vacts">${acts}<button class="btn ghost" type="button" data-copylink="${id}">Copy link</button></div></div>`;
  if (!$("viewer").open) $("viewer").showModal();
  setMemoryParam(id);
  $("vw").scrollTop = 0;
}

/* changes in the sample stay in this tab */
function act(kind, id) {
  const r = byId(id); if (!r) return;
  r.you ||= {};
  const t = stamp();
  if (kind === "approve") { r.t.approved = t; r.you.approved = true; toast(`Approved. Every agent in ${repo().name} can use it now.`); }
  if (kind === "reject") { r.t.forgot = t; r.why = "You dropped it just now."; r.you.forgot = true; toast("Dropped. Nothing was saved."); }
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

/* views */
function counts() {
  const wait = k => recs(k).filter(r => stateAt(r) === "learning").length;
  const live = k => recs(k).filter(r => stateAt(r) !== "forgotten").length;
  $("cMem").innerHTML = wait("memory") ? `<span class="wait">${wait("memory")} new</span>` : live("memory");
  $("cSkl").innerHTML = wait("skill") ? `<span class="wait">${wait("skill")} new</span>` : live("skill");
  $("mwMem").hidden = !wait("memory"); $("mwMem").textContent = wait("memory");
  $("mwSkl").hidden = !wait("skill"); $("mwSkl").textContent = wait("skill");
  $("cAct").textContent = events(recs()).filter(e => e.t > NOW - 30 * DAY).length;
}
/* workspace-2 has a title bar and a status line; the first workspace has neither */
function chrome() {
  if (!$("status")) return;
  $("crumb").innerHTML = `<b>${repo().name}</b><span>/</span>${VIEW_NAME[view]}`;
  const recalls = recs().flatMap(r => r.recallList.map(x => ({ ...x, r }))).sort((a, b) => b.t - a.t), last = recalls[0];
  const agents = [...new Set(recalls.map(x => x.agent))];
  $("status").innerHTML = `<span class="ok"><i></i>${agents.length} agents connected<span class="ags">${agents.map(agentBadge).join("")}</span></span><span>${recs("memory").length} memories · ${recs("skill").length} skills</span>${last ? `<span>Last used <b>${clock(last.t)}</b> · ${AGENTS[last.agent].name} · ${last.r.id}</span>` : ""}<span class="keys"><kbd>1</kbd>–<kbd>4</kbd> views <kbd>/</kbd> search <kbd>N</kbd> new question</span>`;
}
function refresh() {
  counts(); renderThreads(); chrome();
  if (view === "ask") renderAsk();
  if (window.v2Extras) window.v2Extras();
  if (view === "memory") { shelves("memory"); renderGarden(); }
  if (view === "skills") shelves("skill");
  if (view === "activity") renderActivity();
}
function go(next, focus) {
  view = next;
  document.querySelectorAll("[data-tab]").forEach(b => b.setAttribute("aria-current", b.dataset.tab === view ? "page" : "false"));
  ["ask", "memory", "skills", "activity"].forEach(v => $("v-" + v).hidden = v !== view);
  document.title = `${VIEW_NAME[view]} · ${repo().name} · Cognitum`;
  refresh(); goLive();
  if (focus) $("main").focus({ preventScroll: true });
  window.scrollTo(0, 0);
}
function setRepo(next) {
  scope = next; current = thread(scope);
  $("repoName").textContent = repo().name;
  $("repoMenu").innerHTML = Object.entries(REPOS).map(([k, v]) => `<button type="button" role="option" data-repo="${k}" aria-selected="${k === scope}"><span>${v.name}</span><small>${v.records.filter(r => r.kind === "memory").length} memories · ${v.records.filter(r => r.kind === "skill").length} skills</small></button>`).join("");
  go(view);
}

/* wiring */
const newQuestion = () => { current = thread(scope); go("ask"); $("q").focus(); };
const closeRepo = () => { $("repoMenu").hidden = true; $("repoBtn").setAttribute("aria-expanded", "false"); };
document.addEventListener("click", e => {
  const t = e.target.closest("button, a"); if (!t) return;
  const d = t.dataset;
  if (d.tab) { if (d.tab === "ask" && view === "ask" && current.turns.length) { current = thread(scope); } go(d.tab, true); }
  else if (d.ask) ask(d.ask);
  else if (d.open) openCard(d.open);
  else if (t.classList.contains("card") && !t.closest("dialog")) openCard(d.id);
  else if (d.act) act(d.act, d.id);
  else if (d.close !== undefined) $("viewer").close();
  else if (d.copylink) { const u = new URL(location.href); u.searchParams.set("memory", d.copylink); navigator.clipboard?.writeText(u.href).then(() => toast("Link copied. It opens this memory."), () => toast(u.href)); }
  else if (d.retry !== undefined) location.href = location.pathname + (OWN ? "?flow=1" : "");
  else if (d.thread) { current = threads.find(x => x.id === d.thread) || current; go("ask"); }
  else if (d.glance) go(d.glance === "learning" ? (recs("memory").some(r => stateAt(r) === "learning") ? "memory" : "skills") : "memory");
  else if (d.go) go(d.go);
  else if (d.layout) { document.documentElement.dataset.layout = d.layout; document.querySelectorAll("button[data-layout]").forEach(b => b.setAttribute("aria-pressed", b.dataset.layout === d.layout)); }
  else if (d.repo) { closeRepo(); setRepo(d.repo); }
  else if (d.show) { shown.has(d.show) ? shown.delete(d.show) : shown.add(d.show); if (!shown.size) ["learning", "upheld", "fading", "forgotten"].forEach(s => shown.add(s)); $("legend").querySelectorAll("[data-show]").forEach(b => b.setAttribute("aria-pressed", shown.has(b.dataset.show))); garden.setFilter(shown.size === 4 ? null : shown); }
  else if (d.agent !== undefined) { agentFilter = d.agent || null; feedLimit = 30; renderActivity(); }
  else if (d.day !== undefined) { dayFilter = d.day === "clear" || +d.day === dayFilter ? null : +d.day; feedLimit = 30; renderActivity(); }
});
$("repoBtn").addEventListener("click", () => { const open = $("repoMenu").hidden; $("repoMenu").hidden = !open; $("repoBtn").setAttribute("aria-expanded", open); if (open) $("repoMenu").querySelector("[aria-selected=true]")?.focus(); });
document.addEventListener("pointerdown", e => { if (!e.target.closest(".repo")) closeRepo(); });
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
document.addEventListener("keydown", e => {
  if (e.target.closest("input, textarea, select") || $("viewer").open || e.metaKey || e.ctrlKey || e.altKey) return;
  const tabs = { 1: "ask", 2: "memory", 3: "skills", 4: "activity" };
  if (tabs[e.key]) go(tabs[e.key], true);
  else if (e.key === "/") { e.preventDefault(); ($("v-" + view).querySelector("input[type=search]") || $("q")).focus(); }
  else if (e.key.toLowerCase() === "n") { e.preventDefault(); newQuestion(); }
  else if (e.key === "Escape") closeRepo();
});
tilt(document.body);

const start = params.get("view");
if (start === "conversation") { current = threads[0]; }
setRepo(scope);
go(["memory", "skills", "activity"].includes(start) ? start : "ask");

/* the sample workspace: four first steps, labelled as example data */
if (!OWN) window.v2Extras = function () {
  const list = $("mlist"); if (!list) return;
  const ok = id => { const r = REPOS.checkout.records.find(x => x.id === id); return !!r && stateAt(r) === "upheld"; };
  const M = [
    ["Connect an agent", "Claude Code is connected.", true],
    ["Approve your first memory", "Use pnpm, not npm is waiting.", ok("MEM-072")],
    ["Approve your first skill", "Triage a failed webhook is waiting.", ok("SKL-017")],
    ["See a memory used in another repo", "Happens when a second repo uses it.", false],
  ];
  list.innerHTML = M.map(([t, d, done], i) => `<li data-done="${done}"><span class="mk">${done ? "&#10003;" : i + 1}</span><span><b>${t}</b><small>${done ? "Done." : d}</small></span></li>`).join("");
  $("milesN").textContent = `${M.filter(m => m[2]).length} of 4 done`;
};

/* the person's own workspace: their steps, their AIs, nothing borrowed from the sample */
function flowAgentCodes() {
  if (!OWN) return null;
  const list = (FLOW.agents && FLOW.agents.length ? FLOW.agents : [FLOW.agent]).map(a => CODE_OF[a]).filter(Boolean);
  return list.length ? [...new Set(list)] : null;
}
function flowPrompt(p) { return p; }
if (OWN) {
  const names = (flowAgentCodes() || []).map(c => AGENTS[c].name);
  const mem = REPOS.checkout.records[0];
  let visits = 0; try { visits = +(localStorage.getItem("cognitum-v2-visits") || 0); localStorage.setItem("cognitum-v2-visits", visits + 1); } catch (_) {}
  window.v2Extras = function () {
    const used = !!(mem && mem.recallList.length);
    const M = [
      ["Sign up", FLOW.email ? `Signed in as ${FLOW.email}.` : "", true, ""],
      ["Connect your AI", names.length ? `${names.join(" and ")} connected.` : "Connect Claude, ChatGPT or a coding agent.", names.length > 0, "v2-setup.html?step=connect"],
      ["Approve your first memory", mem ? `“${mem.title}”` : FLOW.dropped ? "You dropped it, so nothing was kept. Try another one." : "Tell your AI one thing to remember.", !!mem, "v2-setup.html?state=memory"],
      ["See it used in a new chat", "Ask “What do you remember about me?” in a new chat.", used, ""],
      ["Connect a second AI", "Then both share one memory.", names.length > 1, "v2-setup.html?step=connect"],
    ];
    $("mlist").innerHTML = M.map(([t, d, done, href], i) => `<li data-done="${done}"><span class="mk">${done ? "&#10003;" : i + 1}</span><span><b>${esc(t)}</b><small>${done ? "Done. " : ""}${esc(d)}${!done && href ? ` <a href="${href}" target="_top">Do it now</a>` : ""}</small></span></li>`).join("");
    $("milesN").textContent = `${M.filter(m => m[2]).length} of ${M.length} done`;
    const since = document.querySelector(".since");
    if (since) since.hidden = visits < 1;
    const sl = document.querySelector(".slist");
    if (sl) sl.innerHTML = `<li><span class="si">${mem ? "&#10003;" : "+"}</span><span>${mem ? `<button class="lk" type="button" data-open="${mem.id}">You approved: ${esc(mem.title)}</button>` : "Nothing approved yet."}</span></li>${(flowAgentCodes() || []).map(c => `<li><span class="tb" style="--a:${AGENTS[c].color}">${AGENTS[c].short}</span><span>${esc(AGENTS[c].name)} is connected. ${used ? "" : "Not used yet."}</span></li>`).join("")}`;
    const st = $("status");
    if (st) st.innerHTML = `<span class="ok"><i></i>${names.length} AI${names.length === 1 ? "" : "s"} connected<span class="ags">${(flowAgentCodes() || []).map(agentBadge).join("")}</span></span><span>${recs("memory").length} memor${recs("memory").length === 1 ? "y" : "ies"} · ${recs("skill").length} skills</span><span>${FLOW.email ? esc(FLOW.email) : ""}</span>`;
    const rm = $("repoMenu"); if (rm && !rm.querySelector(".repo-add")) rm.insertAdjacentHTML("beforeend", `<p class="repo-add">One workspace for now. Rename it in settings.</p>`);
    document.querySelectorAll(".tag, .live").forEach(t => { if (/sample|example/i.test(t.textContent)) t.hidden = true; });
    const sub = document.querySelector("#v-ask .sub"); if (sub) sub.textContent = "Answers come only from the memories you approved, with the record behind each one.";
    $("q").placeholder = "Ask about anything you approved";
    const sk = document.querySelector("#v-skills .vhead p"); if (sk) sk.textContent = "Step-by-step routines your coding agents suggest. You approve each one.";
    const mm = document.querySelector("#v-memory .vhead p"); if (mm) mm.textContent = "What your AIs suggested, what you approved, and what you dropped.";
  };
}

/* links that open one memory: ?memory=MEM-001. Opening a card puts its id in the address, closing takes it out. */
function setMemoryParam(id) {
  const u = new URL(location.href);
  if (id) u.searchParams.set("memory", id); else u.searchParams.delete("memory");
  history.replaceState(null, "", u);
}
$("viewer").addEventListener("close", () => setMemoryParam(null));

/* error screens: ?state=error (the workspace didn't load) and a memory link that points at nothing */
function problem(title, body, actions) {
  $("main").innerHTML = `<section class="view problem" aria-labelledby="pH"><span class="pm">!</span><h1 id="pH">${title}</h1><p>${body}</p><div class="pacts">${actions}</div></section>`;
}
refresh();
const wantMem = params.get("memory");
if (params.get("state") === "error") problem("We couldn’t load your workspace", "Your memories are safe. This is a problem on our side or with your connection. Try again in a moment.", `<button class="btn" type="button" data-retry>Try again</button><a class="link" href="https://status.lamlab.ai">Check the status page</a>`);
else if (wantMem && byId(wantMem)) openCard(wantMem);
else if (wantMem) { const bad = wantMem; setMemoryParam(null); toast(`${bad} isn’t in this workspace. It may have been dropped, or it’s in another workspace.`); }
