/* Cognitum shared: sample memory, pixel icons, collectible cards and the memory garden.
   Used by the website (index.html) and the workspace sandbox (workspace.html). Plain JS, no build step. */
"use strict";
const Cog = (() => {
  const YEAR = 2026, DAY = 864e5, TAU = Math.PI * 2;
  const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const day = s => Date.UTC(YEAR, +s.slice(0, 2) - 1, +s.slice(3, 5));
  const NOW = day("12-09") + 15 * 36e5;
  const hash = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
  const h01 = s => (hash(s) % 10007) / 10007;
  const fmt = t => { const d = new Date(t); return d.getUTCDate() + " " + MONTHS[d.getUTCMonth()]; };
  const clock = t => { const d = new Date(t); return String(d.getUTCHours()).padStart(2, "0") + ":" + String(d.getUTCMinutes()).padStart(2, "0"); };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  const AGENTS = {
    cc: { name: "Claude Code", short: "CC", color: "#E8AE8C" },
    cx: { name: "Codex", short: "CX", color: "#F2EBDD" },
    cu: { name: "Cursor", short: "CU", color: "#A9C6EA" },
    gm: { name: "Gemini CLI", short: "GE", color: "#D9CB8C" },
    cl: { name: "Claude", short: "CL", color: "#E8AE8C" },
    gp: { name: "ChatGPT", short: "GP", color: "#A9D9C3" },
    team: { name: "Team review", short: "TM", color: "#C9B6FF" },
    ot: { name: "Coding agent", short: ">_", color: "#A9C6EA" },
  };
  const STATES = {
    learning: { label: "Waiting", verb: "Approve or drop it", color: "#F2EBDD" },
    upheld: { label: "Approved", verb: "In use", color: "#C9B6FF" },
    fading: { label: "Needs a check", verb: "Not checked lately", color: "#E4A09E" },
    forgotten: { label: "Dropped", verb: "Dropped on purpose", color: "#FF8A3D" },
  };

  /* Sample team workspaces ("Established team" in Prototype controls). Every record is illustrative. */
  const REPOS = {
    checkout: {
      name: "Payments team",
      prompts: ["Why did Codex run the tests?", "How do we handle refunds?", "What needs a review?", "What did we drop?"],
      records: [
        { id: "MEM-042", kind: "memory", title: "Run tests before every commit", topic: "tests", from: "cc", learned: "11-20", approved: "11-20", terms: "test|commit|suite|pnpm", shared: ["Payments team", "Design team"],
          rule: "Run the test suite before every commit. If it fails, stop and report the failure instead of committing.",
          origin: "You told Claude Code: “Don’t commit before pnpm test passes.”",
          recalls: "cx:11-22 cu:11-24 cx:11-27 cc:11-29 cx:12-01 gm:12-02 cx:12-03 cu:12-04 cc:12-05 cx:12-06 cx:12-07 cu:12-08 cx:12-08", related: ["SKL-008", "MEM-060"] },
        { id: "MEM-051", kind: "memory", title: "Keep refunds idempotent", topic: "payments", from: "team", learned: "11-24", approved: "11-24", terms: "refund|idempoten|retr",
          rule: "Use the provider’s refund ID to spot repeats. If that refund ID is already logged, return the first result instead of refunding again.",
          origin: "Agreed in a team review after a double refund on 23 Nov.",
          recalls: "cc:11-25 cx:11-28 cu:12-01 cc:12-03 cx:12-05 cc:12-07", related: ["SKL-012"] },
        { id: "MEM-057", kind: "memory", title: "Store money as integer cents", topic: "money", from: "cu", learned: "10-22", approved: "10-23", terms: "money|cent|price|amount|float",
          rule: "Keep every amount in integer cents. Turn it into a display string only at the edge, never in between.",
          origin: "You corrected Cursor after it added two prices as floats.",
          recalls: "cu:10-27 cx:11-02 cc:11-06 cu:11-10 cx:11-17 cc:11-23 cu:11-30 cx:12-04 gm:12-06" },
        { id: "MEM-060", kind: "memory", title: "Use the test account in tests", topic: "tests", from: "cx", learned: "11-03", approved: "11-04", terms: "sandbox|test account|env|secret",
          rule: "Tests use the payment provider’s test account from .env.test. Never the live account, even for a quick check.",
          origin: "Codex asked which account to use. A maintainer answered once.",
          recalls: "cx:11-08 cc:11-15 cx:11-22 cu:11-29 cx:12-05", related: ["MEM-042"] },
        { id: "MEM-063", kind: "memory", title: "Verify webhook signatures first", topic: "security", from: "cc", learned: "11-12", approved: "11-13", terms: "webhook|signature|sign",
          rule: "Check the webhook signature before reading the body. Reject anything unsigned with a 400 and log the event ID.",
          origin: "Claude Code read a webhook body before checking it. You stopped it.",
          recalls: "cc:11-19 cx:11-26 cc:12-02 cu:12-07" },
        { id: "MEM-048", kind: "memory", title: "Ask before changing the schema", topic: "ops", from: "team", learned: "11-21", approved: "11-21", terms: "schema|migration|database|table",
          rule: "Changes to the orders or payments schema need a maintainer’s yes before the migration is written.",
          origin: "Agreed after an unplanned migration on 20 Nov.",
          recalls: "cx:11-30 cc:12-06" },
        { id: "MEM-058", kind: "memory", title: "Format dates with date-fns", topic: "conventions", from: "cu", learned: "11-15", approved: "11-15", terms: "date|moment|time",
          rule: "Use date-fns to parse and format dates. moment.js is on its way out.",
          origin: "You told Cursor the team was moving off moment.js.",
          recalls: "cu:11-19 cx:11-28 cc:12-03", related: ["MEM-031"] },
        { id: "MEM-031", kind: "memory", title: "Format dates with moment.js", topic: "conventions", from: "cc", learned: "10-05", approved: "10-06", forgot: "11-15", terms: "date|moment",
          rule: "Use moment.js for all date formatting.", why: "Replaced by MEM-058 when the team moved to date-fns.",
          origin: "An early convention from a Claude Code session.", recalls: "cc:10-12 cu:10-20 cx:11-01", related: ["MEM-058"] },
        { id: "MEM-024", kind: "memory", title: "Friday deploys are fine", topic: "ops", from: "cx", learned: "10-14", approved: "10-15", forgot: "10-31", terms: "deploy|friday|release",
          rule: "Deploying checkout on a Friday afternoon is fine if the tests pass.", why: "A maintainer dropped it after the 31 Oct incident.",
          origin: "Codex suggested it after a smooth release.", recalls: "cx:10-17 cx:10-24" },
        { id: "MEM-019", kind: "memory", title: "Resetting staging data", topic: "ops", from: "cc", learned: "10-10", approved: "10-11", faded: "11-06", terms: "staging|reset|seed",
          rule: "Run make reset-staging, then reseed with the fixtures in seeds/checkout.", why: "Staging was rebuilt on 2 Nov. Nobody has checked these steps since.",
          origin: "You walked Claude Code through a staging reset.", recalls: "cc:10-16 cx:10-28", related: ["SKL-015"] },
        { id: "MEM-066", kind: "memory", title: "Retry payment calls 3 times at most", topic: "payments", from: "cx", learned: "12-06", terms: "retry|payment|backoff",
          rule: "Retry a failed payment call at most 3 times, waiting 1, 2, then 4 seconds. Then stop and surface the error.",
          origin: "Codex made the same retry fix in three sessions this week." },
        { id: "MEM-072", kind: "memory", title: "Use pnpm, not npm", topic: "conventions", from: "cc", learned: "12-09", terms: "pnpm|npm|install|package|ci",
          rule: "This project installs packages with pnpm. Use pnpm in every command, including CI.",
          origin: "Claude Code fixed a CI install that ran npm ci. There is no package-lock.json here." },
        { id: "MEM-070", kind: "memory", title: "Log order IDs, never card numbers", topic: "security", from: "cc", learned: "12-09", terms: "log|card|pii|order id",
          rule: "Logs may include order IDs. They never include card numbers, not even the last four digits.",
          origin: "You stopped Claude Code from logging a whole payment object." },
        { id: "SKL-008", kind: "skill", title: "Pre-commit check", topic: "tests", from: "team", learned: "11-20", approved: "11-20", terms: "skill|pre.?commit|verif|check",
          rule: "Before any commit: run the tests, look at what changed, and stop if anything fails.",
          steps: ["Run pnpm test", "Check the changed paths", "Stop and report on a failure"],
          origin: "Written from MEM-042 and MEM-060 in a team review.",
          recalls: "cx:11-22 cx:11-27 cc:11-29 cu:12-01 cx:12-03 cc:12-05 cx:12-06 cu:12-07 cx:12-08 gm:12-08 cx:12-08", related: ["MEM-042", "MEM-060"] },
        { id: "SKL-012", kind: "skill", title: "Issue a safe refund", topic: "payments", from: "team", learned: "11-25", approved: "11-25", terms: "refund",
          rule: "The steps every agent follows to refund an order without paying twice.",
          steps: ["Find the provider’s refund ID", "Check the idempotency log", "Retry only with the same refund ID"],
          origin: "Written after the double refund on 23 Nov.", recalls: "cc:11-28 cx:12-02 cc:12-05 cu:12-07", related: ["MEM-051"] },
        { id: "SKL-015", kind: "skill", title: "Reset staging", topic: "ops", from: "cc", learned: "10-11", approved: "10-12", faded: "11-06", terms: "staging|reset",
          rule: "How to put staging back to a clean state.", why: "Staging was rebuilt on 2 Nov. These steps point at the old setup.",
          steps: ["Snapshot the current data", "Run make reset-staging", "Reseed from seeds/checkout"],
          origin: "Saved from a Claude Code session.", recalls: "cc:10-16", related: ["MEM-019"] },
        { id: "SKL-017", kind: "skill", title: "Triage a failed webhook", topic: "security", from: "cc", learned: "12-07", terms: "webhook|triage|replay",
          rule: "What to check when a payment webhook fails.",
          steps: ["Find the event ID in the logs", "Check the signature result", "Replay it from the dashboard"],
          origin: "Claude Code did these steps twice this week and suggests keeping them." },
      ],
    },
    design: {
      name: "Design team",
      prompts: ["Which spacing rule did Cursor use?", "What did we decide about colour?", "What needs a review?", "What did we drop?"],
      records: [
        { id: "MEM-113", kind: "memory", title: "Use semantic spacing tokens", topic: "spacing", from: "cu", learned: "11-22", approved: "11-22", terms: "spac|token|pixel|px|gap|margin",
          rule: "Use the semantic spacing tokens from the theme. No raw pixel values unless a maintainer approves the exception.",
          origin: "You corrected Cursor after it hardcoded 13px in a dialog.",
          recalls: "cu:11-25 cu:11-28 cc:12-01 cu:12-03 cx:12-05 cu:12-06 cc:12-07 cu:12-08" },
        { id: "MEM-118", kind: "memory", title: "Colours come from theme roles", topic: "tokens", from: "cc", learned: "11-02", approved: "11-03", terms: "colou?r|theme|dark|hex",
          rule: "Never hardcode a colour. Use the theme role (surface, ink, accent) so dark mode keeps working.",
          origin: "Claude Code shipped a hex value that broke dark mode.",
          recalls: "cc:11-06 cu:11-10 cx:11-14 cc:11-18 cu:11-24 cc:11-29 cu:12-02 cx:12-04 cc:12-06 cu:12-08", related: ["SKL-024"] },
        { id: "MEM-104", kind: "memory", title: "Set type in rem", topic: "tokens", from: "cu", learned: "11-09", approved: "11-09", terms: "rem|font|type|text size",
          rule: "Font sizes use rem so text grows with the reader’s own settings.",
          origin: "Agreed in an accessibility review.", recalls: "cu:11-16 cc:11-27 cu:12-04 cx:12-07", related: ["MEM-090"] },
        { id: "MEM-121", kind: "memory", title: "Focus rings stay visible", topic: "a11y", from: "cx", learned: "11-14", approved: "11-15", terms: "focus|outline|keyboard|ring",
          rule: "Never remove a focus outline. Restyle it with the focus token instead.",
          origin: "You caught Codex removing outlines from buttons.", recalls: "cx:11-20 cu:11-26 cc:12-01 cx:12-05 cu:12-08" },
        { id: "MEM-109", kind: "memory", title: "Dialogs trap focus", topic: "a11y", from: "cc", learned: "11-18", approved: "11-18", terms: "dialog|modal|trap",
          rule: "A dialog keeps focus inside until it closes, then hands it back to the button that opened it.",
          origin: "You fixed a dialog with Claude Code and asked it to remember.", recalls: "cc:11-24 cu:12-02 cc:12-07" },
        { id: "MEM-096", kind: "memory", title: "Legacy icon export", topic: "icons", from: "team", learned: "10-08", approved: "10-08", faded: "11-12", terms: "icon|export|svg|sprite",
          rule: "Export icons with the old exporter script at 1x and 2x.", why: "The team switched exporters on 12 Nov. These steps point at the old one.",
          origin: "An older team convention.", recalls: "cc:10-15 cu:10-29" },
        { id: "MEM-090", kind: "memory", title: "Set type in px", topic: "tokens", from: "cu", learned: "10-03", approved: "10-04", forgot: "11-09", terms: "px|font",
          rule: "Font sizes are written in px.", why: "Replaced by MEM-104 after an accessibility review.",
          origin: "An early Cursor habit that got approved.", recalls: "cu:10-10 cx:10-21 cu:11-02", related: ["MEM-104"] },
        { id: "MEM-125", kind: "memory", title: "Name variants by intent", topic: "tokens", from: "cu", learned: "12-05", terms: "variant|name|naming",
          rule: "Name component variants by what they mean (danger, quiet), not how they look (red, grey).",
          origin: "Cursor saw you rename red to danger in four components." },
        { id: "SKL-021", kind: "skill", title: "Check component accessibility", topic: "a11y", from: "team", learned: "11-25", approved: "11-25", terms: "skill|accessib|a11y|review",
          rule: "Run before any component change is reviewed.",
          steps: ["Run the accessibility checks", "Tab through every control", "Confirm focus is visible"],
          origin: "Written from MEM-121 and MEM-109.", recalls: "cu:11-27 cx:12-01 cu:12-03 cc:12-05 cu:12-07 cx:12-08", related: ["MEM-121", "MEM-109"] },
        { id: "SKL-024", kind: "skill", title: "Add a new token", topic: "tokens", from: "cc", learned: "11-10", approved: "11-11", terms: "token|add",
          rule: "How a new design token gets in without breaking themes.",
          steps: ["Add it to tokens.json", "Run the theme build", "Use the role, not the value"],
          origin: "Saved from a Claude Code session.", recalls: "cc:11-19 cu:12-02", related: ["MEM-118"] },
        { id: "SKL-026", kind: "skill", title: "Export icons", topic: "icons", from: "cu", learned: "12-07", terms: "icon|export",
          rule: "The new icon export, step by step.",
          steps: ["Run the new exporter", "Check 1x and 2x", "Commit the sprite"],
          origin: "Cursor did this export twice and suggests keeping it." },
      ],
    },
  };

  function prep(r) {
    const off = (k, base) => base + (6 + (hash(r.id + k) % 1000) / 1000 * 11) * 36e5;
    const learned = off("l", day(r.learned));
    const approved = r.approved ? Math.max(learned + 36e5, off("a", day(r.approved))) : null;
    r.t = { learned, approved, faded: r.faded ? off("f", day(r.faded)) : null, forgot: r.forgot ? off("g", day(r.forgot)) : null };
    r.recallList = (r.recalls || "").split(" ").filter(Boolean).map((s, i) => {
      const [agent, d] = s.split(":");
      return { agent, t: Math.min(NOW - 6e5, Math.max((approved || learned) + 18e5, off("r" + i, day(d)))) };
    });
    r.re = new RegExp(r.terms, "i");
    return r;
  }
  Object.values(REPOS).forEach(repo => repo.records.forEach(prep));

  /* A user's own records (live: true) carry real timestamps, so they are read against the real clock. */
  const nowFor = r => r.live ? Math.max(NOW, Date.now()) : NOW;
  function stateAt(r, t = nowFor(r)) {
    if (t < r.t.learned) return null;
    if (r.t.forgot && t >= r.t.forgot) return "forgotten";
    if (r.t.faded && t >= r.t.faded) return "fading";
    if (r.t.approved && t >= r.t.approved) return "upheld";
    return "learning";
  }
  const recallsAt = (r, t = nowFor(r)) => r.recallList.filter(x => x.t <= t).length;
  const tier = r => { const n = recallsAt(r); return stateAt(r) === "learning" ? 1 : n >= 10 ? 4 : n >= 5 ? 3 : n >= 1 ? 2 : 1; };
  const TIER_NAME = ["", "Fresh", "Kept", "Trusted", "Core"];

  function events(records) {
    const ev = [];
    for (const r of records) {
      if (r.live) ev.push({ t: r.t.approved, kind: "saved", r, agent: r.from }); // saved in chat = approved
      else {
        ev.push({ t: r.t.learned, kind: "learned", r, agent: r.from });
        if (r.t.approved) ev.push({ t: r.t.approved, kind: "approved", r, agent: "team", you: !!r.you?.approved });
      }
      for (const x of r.recallList) ev.push({ t: x.t, kind: "recalled", r, agent: x.agent });
      if (r.t.faded) ev.push({ t: r.t.faded, kind: "faded", r, agent: "team" });
      if (r.t.kept) ev.push({ t: r.t.kept, kind: "kept", r, agent: "team", you: true });
      if (r.t.forgot) ev.push({ t: r.t.forgot, kind: "forgot", r, agent: "team", you: !!r.you?.forgot });
    }
    return ev.sort((a, b) => a.t - b.t);
  }
  function sentence(ev) {
    const name = AGENTS[ev.agent].name;
    if (ev.kind === "connected") return `${name} connected to your workspace`;
    const q = `<b>${esc(ev.r.title)}</b>`;
    return {
      learned: ev.agent === "team" ? `The team agreed ${q}` : `${name} learned ${q}`,
      saved: `${name} saved ${q}`,
      approved: ev.you ? `You approved ${q}` : `A maintainer approved ${q}`,
      recalled: `${name} recalled ${q}`,
      faded: `${q} needs a check`,
      kept: `You confirmed ${q} is still true`,
      forgot: ev.you ? `You dropped ${q}` : `Dropped ${q} on purpose`,
    }[ev.kind];
  }

  /* Pixel icons, drawn on a 10×10 grid and scaled by whole pixels. */
  const ICONS = {
    ask: ".########.|#........#|#.##.###.#|#........#|#.####...#|#........#|.###.####.|...#.#....|...##.....|..........",
    memory: "..........|.###..###.|#...##...#|#....#...#|.###.#.##.|.....#....|.....#....|..######..|.#......#.|..........",
    skills: "......##..|.....##...|....##....|...#####..|.....##...|....##....|...##.....|..##......|..#.......|..........",
    activity: "..........|...#......|...#......|..#.#.....|##..#...##|....#..#..|.....#.#..|.....#.#..|......#...|..........",
    plus: "..........|....#.....|....#.....|....#.....|.#######..|....#.....|....#.....|....#.....|..........|..........",
    search: "..####....|.#....#...|#......#..|#......#..|#......#..|.#....#...|..####.#..|.......##.|........##|..........",
    repo: "..........|.###......|#...#####.|#........#|#........#|#........#|#........#|.########.|..........|..........",
    home: "....##....|...#..#...|..#....#..|.#......#.|##......##|.#......#.|.#..##..#.|.#..##..#.|.########.|..........",
    x: "..........|.#......#.|..#....#..|...#..#...|....##....|....##....|...#..#...|..#....#..|.#......#.|..........",
    play: "..........|..#.......|..##......|..###.....|..####....|..####....|..###.....|..##......|..#.......|..........",
    pause: "..........|..##..##..|..##..##..|..##..##..|..##..##..|..##..##..|..##..##..|..##..##..|..##..##..|..........",
    send: "..........|........#.|........#.|........#.|...#....#.|..#.....#.|.########.|..#.......|...#......|..........",
    down: "..........|..........|..........|.#......#.|..#....#..|...#..#...|....##....|..........|..........|..........",
    cards: "..........|.###..###.|.#.#..#.#.|.#.#..#.#.|.###..###.|..........|.###..###.|.#.#..#.#.|.###..###.|..........",
    list: "..........|.##.#####.|..........|..........|.##.#####.|..........|..........|.##.#####.|..........|..........",
    copy: "..........|...######.|...#....#.|.####...#.|.#..#...#.|.#..#...#.|.#..######|.#....#...|.######...|..........",
    check: "..........|........##|.......##.|......##..|#....##...|##..##....|.####.....|..##......|..........|..........",
    term: "..........|##########|#........#|#.#......#|#..#.....#|#.#..###.#|#........#|##########|..........|..........",
    desk: "..........|##########|#........#|#........#|#........#|#........#|##########|....##....|..######..|..........",
    next: "..........|..........|......#...|......##..|.########.|......##..|......#...|..........|..........|.........."
  };
  const SIGILS = {
    tests: "............|.##########.|.#........#.|.#......#.#.|.#.....##.#.|.#.#..##..#.|.#.####...#.|.#..##....#.|.#........#.|.##########.|............|............",
    payments: "...######...|..#......#..|.#...##...#.|.#..####..#.|.#..##....#.|.#...##...#.|.#....##..#.|.#..####..#.|.#...##...#.|..#......#..|...######...|............",
    money: "............|...######...|..#......#..|..########..|..#......#..|..########..|..#......#..|..########..|..#......#..|..########..|............|............",
    security: "....####....|..##....##..|.#........#.|.#...##...#.|.#..####..#.|.#..#..#..#.|.#.######.#.|.#.######.#.|..#.####.#..|...#....#...|....#..#....|.....##.....",
    ops: "............|.##########.|.#........#.|.#.##...#.#.|.##########.|.#........#.|.#.##...#.#.|.##########.|.#........#.|.#.##...#.#.|.##########.|............",
    conventions: "...#....#...|.##########.|.#........#.|.##########.|.#........#.|.#.##.##..#.|.#........#.|.#.##.##..#.|.#........#.|.##########.|............|............",
    spacing: "............|#..........#|#..........#|#..#....#..#|#.##....##.#|############|#.##....##.#|#..#....#..#|#..........#|#..........#|............|............",
    a11y: "............|............|....####....|..##....##..|.#...##...#.|#...####...#|#...####...#|.#...##...#.|..##....##..|....####....|............|............",
    icons: ".....##.....|.....##.....|....####....|############|.##########.|..########..|...######...|..###..###..|..##....##..|.#........#.|............|............",
    tokens: "............|.####.......|.#..#####...|.#..#...####|.#..#...#..#|.####...#..#|.#..#####..#|.#..#...#..#|.####...####|.#..#.......|.####.......|............",
  };
  /* plain-word topics for a person's own memories, drawn with the existing sigils */
  Object.assign(SIGILS, { project: SIGILS.ops, style: SIGILS.conventions, rules: SIGILS.tests, work: SIGILS.tokens, notes: SIGILS.conventions });
  function pathOf(grid) {
    let d = "";
    grid.split("|").forEach((row, y) => {
      for (let x = 0; x < row.length;) {
        if (row[x] !== "#") { x++; continue; }
        const s = x; while (row[x] === "#") x++;
        d += `M${s} ${y}h${x - s}v1h-${x - s}z`;
      }
    });
    return d;
  }
  function px(grid, size = 20, cls = "px") {
    const rows = grid.split("|"), w = rows[0].length, h = rows.length;
    return `<svg class="${cls}" viewBox="0 0 ${w} ${h}" width="${size}" height="${size * h / w}" aria-hidden="true" shape-rendering="crispEdges"><path d="${pathOf(grid)}" fill="currentColor"/></svg>`;
  }
  const icon = (name, size = 20) => px(ICONS[name], size);
  const sigil = (topic, size = 48) => px(SIGILS[topic], size, "sigil");
  const agentBadge = a => `<span class="agent" style="--a:${AGENTS[a].color}" title="${AGENTS[a].name}">${AGENTS[a].short}</span>`;

  /* A collectible card. Learning cards arrive sealed. */
  function card(r, tag = "button") {
    const st = stateAt(r), n = recallsAt(r), tr = tier(r), agents = [...new Set(r.recallList.map(x => x.agent))];
    const num = r.id.split("-")[1];
    const pips = [1, 2, 3, 4].map(i => `<i class="${i <= tr ? "on" : ""}"></i>`).join("");
    const since = { learning: "Proposed " + fmt(r.t.learned), upheld: (r.live ? "Saved " : "Since ") + fmt(r.t.approved), fading: "Check since " + fmt(r.t.faded), forgotten: "Dropped " + fmt(r.t.forgot) }[st];
    const body = r.kind === "skill"
      ? `<span class="c-steps">${r.steps.map((s, i) => `<span><em>${i + 1}</em>${esc(s)}</span>`).join("")}</span>`
      : `<span class="c-stat"><span>${n ? `<b>${n}</b> use${n === 1 ? "" : "s"}` : "Not used yet"}</span><span class="c-agents">${agents.map(a => agentBadge(a)).join("")}</span></span>`;
    return `<${tag} class="card s-${st} k-${r.kind} t${tr}" data-id="${r.id}" ${tag === "button" ? 'type="button"' : ""} style="--c:${STATES[st].color}" aria-label="${esc(r.title)}, ${r.live && st === "upheld" ? "Saved" : STATES[st].label}${n ? ", " + n + " recalls" : ""}">
<span class="c-in">
<span class="c-top"><span class="c-no">${r.kind === "skill" ? "Skill" : "No."} ${num}</span><span class="c-tier" title="${TIER_NAME[tr]}">${pips}</span></span>
<span class="c-art">${sigil(r.topic, r.kind === "skill" ? 36 : 48)}<span class="c-topic">${esc(r.topic)}</span></span>
<span class="c-title">${esc(r.title)}</span>${r.shared ? `<span class="c-shared"><i></i>Shared with ${r.shared.map(esc).join(", ")}</span>` : ""}
${body}
<span class="c-foot"><span class="c-state">${r.live && st === "upheld" ? "Saved" : STATES[st].label}</span><span>${since}</span></span>
</span>${st === "forgotten" ? '<span class="c-tape" aria-hidden="true">dropped</span>' : ""}${tr === 4 ? '<span class="c-foil" aria-hidden="true"></span>' : ""}</${tag}>`;
  }
  function tilt(root) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !matchMedia("(hover: hover)").matches) return;
    root.addEventListener("pointermove", e => {
      const c = e.target.closest(".card"); if (!c) return;
      const b = c.getBoundingClientRect(), x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5;
      c.style.setProperty("--rx", (-y * 9).toFixed(2) + "deg"); c.style.setProperty("--ry", (x * 11).toFixed(2) + "deg");
      c.style.setProperty("--fx", ((x + .5) * 100).toFixed(1) + "%");
    });
    root.addEventListener("pointerout", e => {
      const c = e.target.closest(".card"); if (c && !c.contains(e.relatedTarget)) { c.style.removeProperty("--rx"); c.style.removeProperty("--ry"); }
    });
  }

  /* The memory garden: memories grow outward like tree rings (older near the centre),
     rise taller each time an agent recalls them, sprout pale while learning, droop when fading
     and sink into the ground in tape orange when forgotten. Canvas 2D, a few dozen shapes. */
  // state colours darkened to read on the bone label plate
  const LABEL_INK = { upheld: "#6A4ED6", learning: "#8a7a86", fading: "#a8605c", forgotten: "#B24A0A" };
  class Garden {
    constructor(cv, o = {}) {
      this.cv = cv; this.ctx = cv.getContext("2d"); this.o = o;
      this.yaw = o.yaw ?? -0.55; this.tilt = .5; this.t = NOW; this.nodes = []; this.pulses = []; this.crumbs = [];
      this.hover = null; this.filter = null; this.playing = null; this.raf = 0; this.last = 0;
      this.visible = true; this.hold = 0; this.nextAmb = 0; this.nextCrumb = 0;
      this.mq = matchMedia("(prefers-reduced-motion: reduce)"); this.reduced = this.mq.matches;
      this.mq.addEventListener("change", () => { this.reduced = this.mq.matches; this.kick(); });
      this.frame = this.frame.bind(this);
      this.dither = this.makeDither();
      new ResizeObserver(() => { this.resize(); this.kick(); }).observe(cv);
      new IntersectionObserver(([e]) => { this.visible = e.isIntersecting; this.kick(); }).observe(cv);
      document.addEventListener("visibilitychange", () => this.kick());
      this.bind();
      this.setRecords(o.records);
    }
    makeDither() {
      const p = document.createElement("canvas"); p.width = p.height = 4;
      const c = p.getContext("2d"); c.fillStyle = "rgba(201,182,255,.11)"; c.fillRect(0, 0, 2, 2); c.fillRect(2, 2, 2, 2);
      return this.ctx.createPattern(p, "repeat");
    }
    setRecords(records) {
      const prev = new Map(this.nodes.map(n => [n.r.id, n]));
      this.records = records; this.events = events(records);
      this.topics = [...new Set(records.map(r => r.topic))];
      this.t0 = Math.min(...records.map(r => r.t.learned)) - 5 * DAY;
      const n = this.topics.length;
      this.nodes = records.map(r => {
        const i = this.topics.indexOf(r.topic);
        const a = i / n * TAU - TAU / 4 + (h01(r.id) - .5) * TAU / n * .64;
        const rad = this.radius(r.t.learned) + (h01(r.id + "r") - .5) * .05;
        const old = prev.get(r.id);
        return { r, a, x: Math.cos(a) * rad, z: Math.sin(a) * rad, h: old ? old.h : 0, al: old ? old.al : 0, flash: 0, sx: 0, sy: 0, s: 0, d: 0 };
      });
      this.byId = new Map(this.nodes.map(n => [n.r.id, n]));
      this.kick();
    }
    radius(t) { return .2 + .74 * Math.max(0, Math.min(1, (t - this.t0) / (NOW - this.t0))); }
    resize() {
      const b = this.cv.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1);
      if (!b.width || !b.height) return;
      this.cv.width = Math.round(b.width * dpr); this.cv.height = Math.round(b.height * dpr);
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      this.W = b.width; this.H = b.height;
      const top = this.o.top ?? 58, bot = b.height - (this.o.bottom ?? 26);
      this.S = Math.max(60, Math.min(b.width / (b.width < 560 ? 2.9 : 2.8), (bot - top) / 1.56));
      this.cx = b.width / 2; this.cy = (top + .94 * this.S + bot - .64 * this.S) / 2;
    }
    proj(x, y, z) {
      const c = Math.cos(this.yaw), s = Math.sin(this.yaw), sp = this.tilt, cp = Math.sqrt(1 - sp * sp);
      const xr = x * c - z * s, zr = x * s + z * c, d = zr * cp + y * sp, k = this.S * 5 / (5 - d);
      return { x: this.cx + xr * k, y: this.cy + (zr * sp - y * cp * .74) * k, k: k / this.S, d };
    }
    bind() {
      const cv = this.cv; let drag = null;
      cv.addEventListener("pointerdown", e => { drag = { x: e.clientX, y: e.clientY, moved: 0 }; cv.setPointerCapture(e.pointerId); });
      cv.addEventListener("pointermove", e => {
        const b = cv.getBoundingClientRect(), mx = e.clientX - b.left, my = e.clientY - b.top;
        if (drag) {
          const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.moved += Math.abs(dx) + Math.abs(dy);
          this.yaw += dx * .009; this.tilt = Math.max(.3, Math.min(.78, this.tilt + dy * .004));
          drag.x = e.clientX; drag.y = e.clientY; this.hold = performance.now() + 4000; this.kick();
        }
        const hit = this.hit(mx, my);
        if (hit !== this.hover) { this.hover = hit; cv.style.cursor = hit ? "pointer" : "grab"; this.kick(); }
      });
      const up = e => {
        if (drag && drag.moved < 6) { const b = cv.getBoundingClientRect(), hit = this.hit(e.clientX - b.left, e.clientY - b.top); if (hit) this.o.onPick?.(hit.r.id); }
        drag = null;
      };
      cv.addEventListener("pointerup", up);
      cv.addEventListener("pointercancel", () => { drag = null; });
      cv.addEventListener("pointerleave", () => { if (this.hover) { this.hover = null; this.kick(); } });
      cv.addEventListener("keydown", e => {
        const m = { ArrowLeft: [-.18, 0], ArrowRight: [.18, 0], ArrowUp: [0, .05], ArrowDown: [0, -.05] }[e.key];
        if (!m) return; e.preventDefault();
        this.yaw += m[0]; this.tilt = Math.max(.3, Math.min(.78, this.tilt + m[1])); this.hold = performance.now() + 4000; this.kick();
      });
    }
    hit(mx, my) {
      let best = null, bd = 18 * 18;
      for (const n of this.nodes) { if (n.al < .3) continue; const dx = n.sx - mx, dy = n.sy - my, dd = dx * dx + dy * dy; if (dd < bd) { bd = dd; best = n; } }
      return best;
    }
    setFilter(set) { this.filter = set; this.kick(); }
    setTime(t) { this.playing = null; this.t = Math.max(this.t0, Math.min(NOW, t)); this.o.onTime?.(this.t); this.kick(); }
    play(dur = 10000) {
      if (this.reduced) { this.setTime(NOW); this.o.onEnd?.(); return; }
      if (this.t >= NOW - DAY) this.t = this.t0;
      this.playing = { from: this.t, start: performance.now(), dur: dur * (NOW - this.t) / (NOW - this.t0) };
      this.kick();
    }
    pause() { this.playing = null; this.kick(); }
    pulse(n, agent) {
      if (this.pulses.length > 18) return;
      this.pulses.push({ n, agent, t: 0, dur: 900 + Math.random() * 400 });
    }
    kick() {
      if (!this.W) this.resize();
      if (this.W && !this.raf) this.raf = requestAnimationFrame(this.frame);
    }
    frame(now) {
      this.raf = 0;
      const dt = this.last ? Math.min(64, now - this.last) : 16; this.last = now;
      const busy = this.step(dt, now);
      this.draw(now);
      if (this.visible && !document.hidden && (busy || !this.reduced)) this.raf = requestAnimationFrame(this.frame); else this.last = 0;
    }
    step(dt, now) {
      let busy = false;
      if (this.playing) {
        const p = this.playing, t = Math.min(NOW, p.from + (NOW - p.from) * Math.min(1, (now - p.start) / p.dur));
        for (const ev of this.events) {
          if (ev.t <= this.t || ev.t > t) continue;
          const n = this.byId.get(ev.r.id);
          if (ev.kind === "recalled") this.pulse(n, ev.agent); else { n.flash = 1; this.o.onEvent?.(ev); }
        }
        this.t = t; this.o.onTime?.(t);
        if (t >= NOW) { this.playing = null; this.o.onEnd?.(); }
        busy = true;
      } else if (!this.reduced && this.t >= NOW && now > this.nextAmb && this.visible) {
        const pool = this.nodes.filter(n => stateAt(n.r, this.t) === "upheld" && n.r.recallList.length);
        if (pool.length && this.nextAmb) {
          const n = pool[Math.floor(Math.random() * pool.length)], a = n.r.recallList[Math.floor(Math.random() * n.r.recallList.length)].agent;
          this.pulse(n, a); this.o.onAmbient?.(n.r, a);
        }
        this.nextAmb = now + 2400 + Math.random() * 2600;
      }
      if (!this.reduced && !this.playing && now > this.hold) this.yaw += dt * .00005;
      const ease = this.reduced ? 1 : 1 - Math.exp(-dt / 260);
      for (const n of this.nodes) {
        const st = stateAt(n.r, this.t), c = recallsAt(n.r, this.t);
        const grown = .14 + .78 * (1 - Math.exp(-c / 4.5));
        let h = 0, al = st ? 1 : 0;
        if (st === "upheld") h = grown;
        else if (st === "fading") h = grown * .55;
        else if (st === "learning") h = .03 + .09 * Math.min(1, (this.t - n.r.t.learned) / (1.5 * DAY));
        else if (st === "forgotten") { h = -.05; al = .55; }
        if (this.filter && st && !this.filter.has(st)) al *= .14;
        if (Math.abs(n.h - h) > .002 || Math.abs(n.al - al) > .01) busy = true;
        n.h += (h - n.h) * ease; n.al += (al - n.al) * ease; n.st = st; n.c = c;
        if (n.flash > 0) { n.flash = Math.max(0, n.flash - dt / 900); busy = true; }
      }
      for (const p of this.pulses) p.t += dt;
      this.pulses = this.pulses.filter(p => { if (p.t >= p.dur) { p.n.flash = 1; return false; } return true; });
      if (this.pulses.length) busy = true;
      if (!this.reduced && now > this.nextCrumb) {
        for (const n of this.nodes) if (n.st === "forgotten" && n.al > .3 && Math.random() < .5) this.crumbs.push({ x: n.sx + (Math.random() - .5) * 8, y: n.sy, life: 1 });
        this.nextCrumb = now + 380;
      }
      for (const c of this.crumbs) { c.y += dt * .018; c.life -= dt / 1300; }
      this.crumbs = this.crumbs.filter(c => c.life > 0);
      return busy || this.crumbs.length > 0;
    }
    ring(r, y = 0) {
      const ctx = this.ctx; ctx.beginPath();
      for (let i = 0; i <= 64; i++) { const a = i / 64 * TAU, p = this.proj(Math.cos(a) * r, y, Math.sin(a) * r); i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y); }
      ctx.closePath();
    }
    diamond(x, y, s) { const c = this.ctx; c.beginPath(); c.moveTo(x, y - s); c.lineTo(x + s, y); c.lineTo(x, y + s); c.lineTo(x - s, y); c.closePath(); }
    draw(now) {
      const ctx = this.ctx, W = this.W, H = this.H; if (!W) return;
      ctx.clearRect(0, 0, W, H);
      const R = Math.min(1.02, this.radius(this.t) + .06);
      // ground: a dithered disc that widens as time passes
      this.ring(R); ctx.fillStyle = "rgba(58,45,71,.55)"; ctx.fill(); ctx.fillStyle = this.dither; ctx.fill();
      ctx.strokeStyle = "rgba(201,182,255,.18)"; ctx.lineWidth = 1; ctx.stroke();
      ctx.font = "9px Silkscreen, ui-monospace, monospace"; ctx.textAlign = "left"; ctx.textBaseline = "middle";
      for (const m of ["10-01", "11-01", "12-01"]) {
        const tm = day(m); if (tm <= this.t0 || tm > this.t) continue;
        const rr = this.radius(tm); this.ring(rr); ctx.setLineDash([2, 5]); ctx.strokeStyle = "rgba(201,182,255,.2)"; ctx.stroke(); ctx.setLineDash([]);
        const p = this.proj(rr * Math.sin(this.yaw), 0, rr * Math.cos(this.yaw));
        ctx.fillStyle = "rgba(242,235,221,.42)"; ctx.fillText(MONTHS[+m.slice(0, 2) - 1], p.x + 5, p.y + 6);
      }
      ctx.textAlign = "center";
      this.topics.forEach((name, i) => {
        const a = i / this.topics.length * TAU - TAU / 4, p = this.proj(Math.cos(a) * (R + .1), 0, Math.sin(a) * (R + .1));
        if (!this.nodes.some(n => n.r.topic === name && n.al > .2)) return;
        ctx.fillStyle = `rgba(242,235,221,${.28 + .3 * (p.d + 1) / 2})`; ctx.fillText(name, p.x, p.y);
      });
      // project nodes
      for (const n of this.nodes) {
        const b = this.proj(n.x, 0, n.z), h = this.proj(n.x, Math.max(0, n.h), n.z);
        n.bx = b.x; n.by = b.y; n.sx = h.x; n.sy = n.h < 0 ? b.y + 3 : h.y; n.k = h.k; n.d = h.d;
        n.s = (3.4 + 4.2 * Math.min(1, n.c / 10)) * h.k * (this.S / 190) ** .5;
      }
      // threads: memories of one topic strung together in the order they were learned
      ctx.lineWidth = 1.2;
      for (const topic of this.topics) {
        const list = this.nodes.filter(n => n.r.topic === topic && n.al > .05 && n.st && n.st !== "forgotten").sort((a, b) => a.r.t.learned - b.r.t.learned);
        for (let i = 1; i < list.length; i++) {
          const a = list[i - 1], b = list[i], mid = this.proj((a.x + b.x) / 2, Math.max(0, (a.h + b.h) / 2 - .16), (a.z + b.z) / 2);
          const faded = a.st === "fading" || b.st === "fading";
          ctx.strokeStyle = faded ? `rgba(228,160,158,${.32 * Math.min(a.al, b.al)})` : `rgba(201,182,255,${.34 * Math.min(a.al, b.al)})`;
          ctx.setLineDash(faded ? [3, 4] : []);
          ctx.beginPath(); ctx.moveTo(a.sx, a.sy); ctx.quadraticCurveTo(mid.x, mid.y, b.sx, b.sy); ctx.stroke();
        }
      }
      ctx.setLineDash([]);
      for (const n of this.nodes) for (const id of n.r.related || []) {
        const m = this.byId.get(id); if (!m || m.r.id < n.r.id || n.al < .1 || m.al < .1 || n.st === "forgotten" || m.st === "forgotten") continue;
        const mid = this.proj((n.x + m.x) / 2, Math.max(n.h, m.h) + .22, (n.z + m.z) / 2);
        ctx.strokeStyle = `rgba(242,235,221,${.14 * Math.min(n.al, m.al)})`;
        ctx.beginPath(); ctx.moveTo(n.sx, n.sy); ctx.quadraticCurveTo(mid.x, mid.y, m.sx, m.sy); ctx.stroke();
      }
      // agents: four satellites on the outer ring
      const ar = R + .2, agents = (this.o.agents || ["cc", "cx", "cu", "gm"]).map((a, i) => { const ang = TAU / 8 + i * TAU / 4; return { a, p: this.proj(Math.cos(ang) * ar, .5, Math.sin(ang) * ar), g: this.proj(Math.cos(ang) * ar, 0, Math.sin(ang) * ar) }; });
      this.agentPos = Object.fromEntries(agents.map(g => [g.a, g.p]));
      const draws = [...this.nodes.map(n => ({ d: n.d, n })), ...agents.map(g => ({ d: g.p.d, g }))].sort((a, b) => a.d - b.d);
      const blink = this.reduced ? 1 : .6 + .4 * Math.sin(now / 280);
      for (const it of draws) {
        if (it.g) {
          const { a, p, g } = it.g, w = 22 * p.k, hh = 15 * p.k;
          ctx.globalAlpha = .55 + .45 * (p.d + 1) / 2;
          ctx.fillStyle = "rgba(10,6,12,.45)"; ctx.beginPath(); ctx.ellipse(g.x, g.y, 7 * g.k, 7 * g.k * this.tilt, 0, 0, TAU); ctx.fill();
          ctx.strokeStyle = AGENTS[a].color; ctx.globalAlpha *= .35; ctx.setLineDash([1, 3]); ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(g.x, g.y); ctx.lineTo(p.x, p.y + hh / 2); ctx.stroke(); ctx.setLineDash([]);
          ctx.globalAlpha = .55 + .45 * (p.d + 1) / 2;
          ctx.fillStyle = AGENTS[a].color; ctx.fillRect(Math.round(p.x - w / 2), Math.round(p.y - hh / 2), Math.round(w), Math.round(hh));
          ctx.fillStyle = "#211B21"; ctx.font = `${Math.round(8 * p.k)}px Silkscreen, ui-monospace, monospace`; ctx.textAlign = "center"; ctx.fillText(AGENTS[a].short, p.x, p.y + .5);
          ctx.globalAlpha = 1; continue;
        }
        const n = it.n; if (n.al < .02) continue;
        const col = STATES[n.st || "upheld"].color;
        ctx.globalAlpha = n.al;
        ctx.fillStyle = "rgba(10,6,12,.45)"; ctx.beginPath(); ctx.ellipse(n.bx, n.by, 6 * n.k, 6 * n.k * this.tilt, 0, 0, TAU); ctx.fill();
        if (n.h > 0) {
          ctx.strokeStyle = col; ctx.globalAlpha = n.al * (n.st === "learning" ? .55 : .6); ctx.lineWidth = 1.4;
          ctx.setLineDash(n.st === "fading" ? [2, 3] : []);
          ctx.beginPath(); ctx.moveTo(n.bx, n.by);
          if (n.st === "fading") ctx.quadraticCurveTo(n.bx, (n.by + n.sy) / 2, n.sx, n.sy); else ctx.lineTo(n.sx, n.sy);
          ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = n.al;
        }
        if (n.st === "upheld") { ctx.fillStyle = "rgba(201,182,255,.16)"; this.diamond(n.sx, n.sy, n.s * 2.3); ctx.fill(); }
        if (n.st === "learning") {
          ctx.globalAlpha = n.al * blink; ctx.fillStyle = "rgba(242,235,221,.16)"; this.diamond(n.sx, n.sy, n.s * 1.25); ctx.fill();
          ctx.strokeStyle = col; ctx.lineWidth = 1.5; ctx.stroke();
        } else if (n.st === "forgotten") {
          ctx.strokeStyle = col; ctx.lineWidth = 1.4; ctx.setLineDash([2, 2]); this.diamond(n.sx, n.sy, n.s); ctx.stroke(); ctx.setLineDash([]);
          ctx.fillStyle = col; ctx.save(); ctx.translate(n.sx, n.sy); ctx.rotate(-.5); ctx.fillRect(-n.s * 1.6, -1.5, n.s * 3.2, 3); ctx.restore();
        } else { ctx.fillStyle = col; this.diamond(n.sx, n.sy, n.s); ctx.fill(); }
        if (n.flash > 0) {
          ctx.globalAlpha = n.flash * n.al; ctx.strokeStyle = col; ctx.lineWidth = 1.5;
          this.diamond(n.sx, n.sy, n.s + (1 - n.flash) * 18); ctx.stroke();
        }
        ctx.globalAlpha = 1;
      }
      // recall pulses travel from an agent to the memory it used
      for (const p of this.pulses) {
        const a = this.agentPos[p.agent] || Object.values(this.agentPos)[0], n = p.n, f = p.t / p.dur;
        if (!a) continue;
        const cx = (a.x + n.sx) / 2, cy = Math.min(a.y, n.sy) - 40;
        ctx.fillStyle = AGENTS[p.agent].color;
        for (let i = 0; i < 6; i++) {
          const u = Math.max(0, f - i * .035), v = 1 - u;
          const x = v * v * a.x + 2 * v * u * cx + u * u * n.sx, y = v * v * a.y + 2 * v * u * cy + u * u * n.sy;
          ctx.globalAlpha = (1 - i / 6) * .9; const s = 4 - i * .5; ctx.fillRect(Math.round(x - s / 2), Math.round(y - s / 2), s, s);
        }
        ctx.globalAlpha = 1;
      }
      ctx.fillStyle = STATES.forgotten.color;
      for (const c of this.crumbs) { ctx.globalAlpha = c.life * .8; ctx.fillRect(Math.round(c.x), Math.round(c.y), 2, 2); }
      ctx.globalAlpha = 1;
      if (this.hover?.al > .2) this.label(this.hover);
    }
    label(n) {
      const ctx = this.ctx, t = n.r.title, st = STATES[n.st || "upheld"];
      ctx.font = "600 13px 'Schibsted Grotesk Variable', 'Schibsted Grotesk', system-ui, sans-serif";
      const w = Math.ceil(ctx.measureText(t).width) + 20, h = 40;
      let x = n.sx + 14, y = n.sy - h - 8;
      if (x + w > this.W - 6) x = n.sx - 14 - w;
      if (y < 6) y = n.sy + 12;
      ctx.fillStyle = "#F2EBDD"; ctx.fillRect(Math.round(x), Math.round(y), w, h);
      ctx.fillStyle = "#211B21"; ctx.textAlign = "left"; ctx.textBaseline = "alphabetic";
      ctx.fillText(t, x + 10, y + 31);
      ctx.fillStyle = LABEL_INK[n.st] || LABEL_INK.upheld;
      this.diamond(x + 13, y + 12, 3.5); ctx.fill();
      ctx.font = "8px Silkscreen, ui-monospace, monospace"; ctx.fillStyle = "#5d4f58";
      ctx.fillText(`${n.r.id}  ${st.label}${n.c ? "  " + n.c + " recalls" : ""}`, x + 21, y + 15);
      ctx.textBaseline = "middle";
    }
  }

  return { prep, DAY, NOW, REPOS, AGENTS, STATES, day, fmt, clock, esc, stateAt, recallsAt, events, sentence, icon, sigil, agentBadge, card, tilt, Garden };
})();
