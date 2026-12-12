# Cognitum v2 · design handoff

Everything a developer needs to build the v2 sign-up, connect and workspace screens, the in-chat cards and the emails. This file and the page `cognition/v2-handoff.html` have the same content: the page is built from this file by `npm run build`.

- **Prototype:** [Design screens](https://iayodeji.github.io/cognitum-site/cognition/v2-index.html). Run `npm run build` and open `dist/cognition/` to see this branch before it is deployed.
- **Prototype controls:** press the backtick key (`` ` ``) on any v2 page, or click the striped **Prototype** tab at the bottom right. Every state in this file opens from there and has its own URL hash. None of that panel is product UI.
- **Real values (from P0):** MCP URL `https://www.lamlab.ai/mcp/connector` · workspace `https://www.lamlab.ai/cognition/dashboard` · Claude add link `https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=Cognitum&connectorUrl=https%3A%2F%2Fwww.lamlab.ai%2Fmcp%2Fconnector`.
- **Rules that hold everywhere:** always “Cognitum”, never “Cognition” in copy. No API keys, ever. A memory the user asks for in chat counts as approved; only memories the AI suggests on its own wait for a decision, and that decision happens in the chat card, never in the workspace.

## Engineering to-do

What the prototype fakes and production has to wire up. Everything in the developer contract below is **proposed: engineering to confirm**.

1. **Google sign-in.** One button, Google’s own account picker, then straight to Connect your AI. Create the account and the workspace (“{First name}’s workspace”) in the same step. Returning users with an AI connected go to the workspace. Fire `account_created` and `workspace_created`.
2. **Email fallback.** “Use email instead” → 6-digit code, valid 10 minutes, resend invalidates the old code. Same account result as Google.
3. **Setup status endpoint** and polling (see contract). The setup page moves on by itself when the AI connects and when the first memory lands. The prototype simulates both with timers.
4. **Consent page** (`v2-consent.html`) as the OAuth authorise screen for every client: needs `client`, the signed-in user, the workspace name, and the return redirect. Done, cancelled, expired and signed-out states are designed.
5. **Coding-agent commands.** Claude Code is real (`claude mcp add --transport http cognitum https://www.lamlab.ai/mcp/connector`, then `/mcp` → Allow). Codex, Cursor and Gemini CLI show a marked placeholder until engineering confirms each command and whether each uses OAuth. `npx cognitum connect` is marked “Coming soon”.
6. **Undo after first save** (10 seconds on You’re set) and **Undo** on the Saved chat card: needs a delete-or-undo call.
7. **Workspace:** rename (`PATCH` the name), Connected AIs with disconnect, `?memory=<id>` deep link (scroll, highlight 3 s, open the record), `?welcome=1` toast, Getting started checklist driven by the status endpoint, dismiss state stored per user.
8. **In-chat cards** as an MCP Apps resource (Claude) and an Apps SDK component (ChatGPT): five cards, follow the host’s light or dark theme, fonts bundled with the card.
9. **Emails:** six emails, send rules and stop rules below, merge fields with fallbacks, built as tables with inline styles.
10. **Analytics events** at each step (list below), plus `setup_step_viewed`.
11. **Answer the open questions** at the end of the contract, then remove the placeholders they leave in the prototype.

## 1. Screen index

Base URL for the links: `https://iayodeji.github.io/cognitum-site/cognition/`. Each hash also opens from Prototype controls.

### Landing · `v2-landing.html`

| State | Link | What it shows |
|---|---|---|
| Default | [v2-landing.html](https://iayodeji.github.io/cognitum-site/cognition/v2-landing.html) | Promise, Get started, three steps, works-with row, how it works, pricing (Free, Pro $9.99, Teams $19.99 per seat with 3 seats minimum, Enterprise) |

Landing has one state. Get started and Sign in both open setup.

### Setup · `v2-setup.html` (P2 to P4)

| Step | State | Link |
|---|---|---|
| 1 · Sign in | Continue with Google | [#signin](https://iayodeji.github.io/cognitum-site/cognition/v2-setup.html#signin) |
| | Google account picker (Google’s screen, shown for the flow only) | [#signin-google](https://iayodeji.github.io/cognitum-site/cognition/v2-setup.html#signin-google) |
| | Google cancelled | [#signin-cancelled](https://iayodeji.github.io/cognitum-site/cognition/v2-setup.html#signin-cancelled) |
| | Google failed | [#signin-failed](https://iayodeji.github.io/cognitum-site/cognition/v2-setup.html#signin-failed) |
| | Taking too long | [#signin-slow](https://iayodeji.github.io/cognitum-site/cognition/v2-setup.html#signin-slow) |
| | Returning user, goes to workspace | [#signin-returning](https://iayodeji.github.io/cognitum-site/cognition/v2-setup.html#signin-returning) |
| | Email | [#email](https://iayodeji.github.io/cognitum-site/cognition/v2-setup.html#email) |
| | Invalid email | [#email-invalid](https://iayodeji.github.io/cognitum-site/cognition/v2-setup.html#email-invalid) |
| | Sending code (loading) | [#email-sending](https://iayodeji.github.io/cognitum-site/cognition/v2-setup.html#email-sending) |
| | Enter code | [#code](https://iayodeji.github.io/cognitum-site/cognition/v2-setup.html#code) |
| | Wrong code | [#code-wrong](https://iayodeji.github.io/cognitum-site/cognition/v2-setup.html#code-wrong) |
| | Code resent | [#code-resent](https://iayodeji.github.io/cognitum-site/cognition/v2-setup.html#code-resent) |
| | Code expired | [#code-expired](https://iayodeji.github.io/cognitum-site/cognition/v2-setup.html#code-expired) |
| 2 · Connect | Pick an AI (with “Welcome, Ada. Your workspace is ready.” toast) | [#connect](https://iayodeji.github.io/cognitum-site/cognition/v2-setup.html#connect) |
| | Claude: waiting · connected · taking too long · failed · already connected | [#connect-claude](https://iayodeji.github.io/cognitum-site/cognition/v2-setup.html#connect-claude) · [connected](https://iayodeji.github.io/cognitum-site/cognition/v2-setup.html#connect-claude-connected) · [slow](https://iayodeji.github.io/cognitum-site/cognition/v2-setup.html#connect-claude-slow) · [failed](https://iayodeji.github.io/cognitum-site/cognition/v2-setup.html#connect-claude-failed) · [already](https://iayodeji.github.io/cognitum-site/cognition/v2-setup.html#connect-claude-already) |
| | ChatGPT: picture steps · connected · slow · failed · already | [#connect-chatgpt](https://iayodeji.github.io/cognitum-site/cognition/v2-setup.html#connect-chatgpt) · [connected](https://iayodeji.github.io/cognitum-site/cognition/v2-setup.html#connect-chatgpt-connected) · [slow](https://iayodeji.github.io/cognitum-site/cognition/v2-setup.html#connect-chatgpt-slow) · [failed](https://iayodeji.github.io/cognitum-site/cognition/v2-setup.html#connect-chatgpt-failed) · [already](https://iayodeji.github.io/cognitum-site/cognition/v2-setup.html#connect-chatgpt-already) |
| | Coding agent: tabs, command · connected · slow · failed · already | [#connect-agent](https://iayodeji.github.io/cognitum-site/cognition/v2-setup.html#connect-agent) · [connected](https://iayodeji.github.io/cognitum-site/cognition/v2-setup.html#connect-agent-connected) · [slow](https://iayodeji.github.io/cognitum-site/cognition/v2-setup.html#connect-agent-slow) · [failed](https://iayodeji.github.io/cognitum-site/cognition/v2-setup.html#connect-agent-failed) · [already](https://iayodeji.github.io/cognitum-site/cognition/v2-setup.html#connect-agent-already) |
| 3 · First memory | Write it (starters) | [#memory](https://iayodeji.github.io/cognitum-site/cognition/v2-setup.html#memory) |
| | Let the AI interview me | [#memory-interview](https://iayodeji.github.io/cognitum-site/cognition/v2-setup.html#memory-interview) |
| | Waiting for it to land | [#memory-waiting](https://iayodeji.github.io/cognitum-site/cognition/v2-setup.html#memory-waiting) |
| | Taking too long | [#memory-slow](https://iayodeji.github.io/cognitum-site/cognition/v2-setup.html#memory-slow) |
| | Failed | [#memory-failed](https://iayodeji.github.io/cognitum-site/cognition/v2-setup.html#memory-failed) |
| | Undone | [#memory-undone](https://iayodeji.github.io/cognitum-site/cognition/v2-setup.html#memory-undone) |
| You’re set | First memory card, Undo (10 s), Open your workspace | [#done](https://iayodeji.github.io/cognitum-site/cognition/v2-setup.html#done) |
| | Second AI connected | [#done-second](https://iayodeji.github.io/cognitum-site/cognition/v2-setup.html#done-second) |

The empty state for setup is the first screen. A signed-in visit with no hash opens Connect.

### Consent · `v2-consent.html` (P5)

| State | Link |
|---|---|
| Claude asks for access | [#claude](https://iayodeji.github.io/cognitum-site/cognition/v2-consent.html#claude) |
| ChatGPT | [#chatgpt](https://iayodeji.github.io/cognitum-site/cognition/v2-consent.html#chatgpt) |
| Coding agent (`?client=Cursor`, default Cursor) | [#agent](https://iayodeji.github.io/cognitum-site/cognition/v2-consent.html#agent) |
| Signed out (Continue with Google first) | [#claude-signed-out](https://iayodeji.github.io/cognitum-site/cognition/v2-consent.html#claude-signed-out) |
| Link expired | [#claude-expired](https://iayodeji.github.io/cognitum-site/cognition/v2-consent.html#claude-expired) |
| Allowed, going back | [#claude-done](https://iayodeji.github.io/cognitum-site/cognition/v2-consent.html#claude-done) · [ChatGPT](https://iayodeji.github.io/cognitum-site/cognition/v2-consent.html#chatgpt-done) |
| Cancelled | [#claude-cancelled](https://iayodeji.github.io/cognitum-site/cognition/v2-consent.html#claude-cancelled) |

### Workspace · `v2-workspace.html` (P6)

| State | Link |
|---|---|
| Signed in, nothing connected | [#new-none](https://iayodeji.github.io/cognitum-site/cognition/v2-workspace.html#new-none) |
| Connected, nothing saved (empty Memory) | [#new-0](https://iayodeji.github.io/cognitum-site/cognition/v2-workspace.html#new-0) |
| First memory saved | [#new-1](https://iayodeji.github.io/cognitum-site/cognition/v2-workspace.html#new-1) |
| Four memories, two AIs | [#new-4](https://iayodeji.github.io/cognitum-site/cognition/v2-workspace.html#new-4) |
| Tabs: Ask · Memory · Skills (empty) · Activity | [#tab-ask](https://iayodeji.github.io/cognitum-site/cognition/v2-workspace.html#tab-ask) · [#tab-memory](https://iayodeji.github.io/cognitum-site/cognition/v2-workspace.html#tab-memory) · [#tab-skills](https://iayodeji.github.io/cognitum-site/cognition/v2-workspace.html#tab-skills) · [#tab-activity](https://iayodeji.github.io/cognitum-site/cognition/v2-workspace.html#tab-activity) |
| Loading | [#loading](https://iayodeji.github.io/cognitum-site/cognition/v2-workspace.html#loading) |
| Couldn’t load | [#error](https://iayodeji.github.io/cognitum-site/cognition/v2-workspace.html#error) |
| Deep link to a memory | [#deep-link](https://iayodeji.github.io/cognitum-site/cognition/v2-workspace.html#deep-link) · [?memory=MEM-001&welcome=1](https://iayodeji.github.io/cognitum-site/cognition/v2-workspace.html?memory=MEM-001&welcome=1) |
| Rename workspace | [#rename](https://iayodeji.github.io/cognitum-site/cognition/v2-workspace.html#rename) |
| Connected AIs (disconnect with confirm) | [#connected-ais](https://iayodeji.github.io/cognitum-site/cognition/v2-workspace.html#connected-ais) |
| Established team, sample data | [#team](https://iayodeji.github.io/cognitum-site/cognition/v2-workspace.html#team) |

Without a hash the workspace builds itself from what the user did in setup (stored in the browser for the prototype).

### In-chat cards · `v2-cards.html` (P7)

Each card shows on a light and a dark chat at 360 and 640 px.

| Card | States |
|---|---|
| 1 · Saved | [#saved](https://iayodeji.github.io/cognitum-site/cognition/v2-cards.html#saved) · [saving](https://iayodeji.github.io/cognitum-site/cognition/v2-cards.html#saved-saving) · [taking too long](https://iayodeji.github.io/cognitum-site/cognition/v2-cards.html#saved-slow) · [couldn’t save](https://iayodeji.github.io/cognitum-site/cognition/v2-cards.html#saved-failed) · [undone](https://iayodeji.github.io/cognitum-site/cognition/v2-cards.html#saved-undone) |
| 2 · Recalled | [one](https://iayodeji.github.io/cognitum-site/cognition/v2-cards.html#recalled-1) · [two](https://iayodeji.github.io/cognitum-site/cognition/v2-cards.html#recalled) · [three (max)](https://iayodeji.github.io/cognitum-site/cognition/v2-cards.html#recalled-3) · [couldn’t reach](https://iayodeji.github.io/cognitum-site/cognition/v2-cards.html#recalled-failed) · nothing matched: no card |
| 3 · Suggested | [#suggested](https://iayodeji.github.io/cognitum-site/cognition/v2-cards.html#suggested) · [after Save](https://iayodeji.github.io/cognitum-site/cognition/v2-cards.html#suggested-saved) · [after Not now](https://iayodeji.github.io/cognitum-site/cognition/v2-cards.html#suggested-notnow) |
| 4 · Not saved (sensitive) | [#blocked](https://iayodeji.github.io/cognitum-site/cognition/v2-cards.html#blocked) |
| 5 · Not connected | [#reconnect](https://iayodeji.github.io/cognitum-site/cognition/v2-cards.html#reconnect) |

### Emails · `v2-emails.html` (P8)

| Email | Link |
|---|---|
| Welcome · Nudge 1 to 5 | [#welcome](https://iayodeji.github.io/cognitum-site/cognition/v2-emails.html#welcome) · [#nudge-1](https://iayodeji.github.io/cognitum-site/cognition/v2-emails.html#nudge-1) · [#nudge-2](https://iayodeji.github.io/cognitum-site/cognition/v2-emails.html#nudge-2) · [#nudge-3](https://iayodeji.github.io/cognitum-site/cognition/v2-emails.html#nudge-3) · [#nudge-4](https://iayodeji.github.io/cognitum-site/cognition/v2-emails.html#nudge-4) · [#nudge-5](https://iayodeji.github.io/cognitum-site/cognition/v2-emails.html#nudge-5) |
| Views | [sample values](https://iayodeji.github.io/cognitum-site/cognition/v2-emails.html#merge-sample) · [images off](https://iayodeji.github.io/cognitum-site/cognition/v2-emails.html#images-off) · [Gmail fallback fonts](https://iayodeji.github.io/cognitum-site/cognition/v2-emails.html#fonts-fallback) |

## 2. Tokens, type, spacing, corners

### Colour tokens

All in `src/cognition/shared.css` `:root`, except where noted. No new brand colours were added in v2.

| Token | Value | Used for |
|---|---|---|
| `--bg` | `#211B21` | Page background; text on lilac, bone, tape and AI badges; email header band |
| `--rail` | `#1A151A` | Top bar and rail in the workspace, footers |
| `--raise` | `#2A222B` | Panels, cards, notes, dark in-chat card, dark email body |
| `--raise2` | `#342A35` | Ghost buttons, chips, raised controls |
| `--line` | `#3b313d` (workspace: `#3d333f`) | Hairlines, panel borders |
| `--ink` | `#F2EBDD` | Main text on dark |
| `--soft` | `#C2B5BC` | Body text that is not the main line |
| `--mute` | `#A0929C` | Captions, labels, placeholders |
| `--dusk` | `#6E5E6E` | Underline colour, separators; secondary text **only on bone** |
| `--lilac` | `#C9B6FF` | Primary buttons, focus ring, links and accents on dark, “Saved” state |
| `--bone` | `#F2EBDD` | Light card and light email surface, Codex badge, Google mark tile |
| `--tape` | `#FF8A3D` | Dropped, and the Not saved (sensitive) icon tile |
| `--fade` | `#E4A09E` | Errors and “Needs a check” |
| `--floor` | `#3a2d47` | Map floor (team sample only) |
| `--panel` | `#262027` | Workspace panels (workspace page only) |
| `--line2` | `#4b3f4e` | Stronger workspace hairline (workspace page only) |

AI badge colours (text always `--bg`): Claude and Claude Code `#E8AE8C`, ChatGPT `#A9D9C3`, Codex `#F2EBDD`, Cursor and other coding agents `#A9C6EA`, Gemini CLI `#D9CB8C`.

Page-only values that are **not** Cognitum colours, so they never ship in product UI:

| Value | Where | Why |
|---|---|---|
| `--host-light #FFFFFF`, `--host-dark #212121` | `v2-cards.html` | Mock chat backgrounds around the in-chat cards |
| `--host-light #FFFFFF`, `--host-dark #1F1F1F` | `v2-emails.html` | Mock Gmail reading pane |
| `#d9d0c0` stripes | `v2-proto.js`, Google mock tag | Prototype-only striping, so nobody mistakes it for product |
| Google “G” colours | Google button | Google’s brand asset, used as given |

### Fonts

| Token | Family | Role |
|---|---|---|
| `--disp` | Bricolage Grotesque | Headlines, card titles, wordmark |
| `--sans` | Schibsted Grotesk | Everything people read |
| `--pix` | Silkscreen | Small captions (ALL CAPS look), step numbers, AI badges |
| `--mono` | JetBrains Mono | Commands, ids, times, counts |

Emails fall back to `-apple-system, "Segoe UI", Roboto, Arial, sans-serif` (Gmail does not load web fonts). In-chat cards must bundle their fonts.

### Type scale

Sizes as rendered at 1440 px. Headlines use `clamp()` and shrink on phones.

| Role | Family | Size | Weight | Line height | Where |
|---|---|---|---|---|---|
| Hero | Bricolage | 74 (clamp 44–74) | 760 | 0.95 | Landing and setup h1 |
| Section | Bricolage | 48 | 760 | 1.0 | Landing h2 |
| Step title | Bricolage | 40 | 760 | 1.0 | Setup h2 |
| Consent title | Bricolage | 36 (2.25rem) | 760 | 1.08 | Consent h1 |
| Price | Bricolage | 34 | 760 | 1.0 | Pricing amount |
| View title | Bricolage | 28 | 720 | 1.05 | Workspace h1 |
| Panel title | Bricolage | 22 | 720 | 1.0 | Workspace h2, wordmark (780) |
| Card title | Bricolage | 15–19 | 720 | 1.08–1.2 | Memory card, chat card (16.5) |
| Lede | Schibsted | 20 / 18 | 400 | 1.55 | Landing and consent lede |
| Say | Schibsted | 17 | 400 | 1.55 | Setup step text |
| Button | Schibsted | 16 (small 14) | 680 | 1.0 | `.btn` |
| Body | Schibsted | 15 / 14 | 400 | 1.5–1.55 | Most text |
| Small | Schibsted | 13 / 12.5 | 400 | 1.5 | Hints, footers |
| Caption | Silkscreen | 10 (9 in cards) | 400 | 1.0–1.3 | `.cap`, card footers |
| Badge | Silkscreen | 9 (8 small) | 400 | 1.0 | AI badges |
| Code | JetBrains Mono | 14 / 13 | 450–500 | 1.5–1.6 | Commands, prompts |

### Spacing

Spacing comes in 2 px steps in dense UI and in this scale for layout: **4 · 8 · 12 · 16 · 24 · 32 · 48 · 56 · 96**. Panels use 14–18 px padding, cards 12–14 px, pages 40–96 px of vertical room between sections. Touch targets are at least 44 px high for links and 36–52 px for buttons (52 primary, 40 small, 34 in chat cards).

### Corners (the notch)

Cognitum never uses rounded corners. Corners are cut in pixel steps with `clip-path`:

- `--notch`: a 4 px step. Buttons, chips, inputs, small panels, notes, icon tiles.
- `--notch8`: two 4 px steps (8 px). Cards, panels, dialogs, the in-chat card.
- AI badges: a 2 px step.
- Rounded corners appear only on things that are not ours: the mock chat and mail clients, the Google screen, avatars.
- Because `clip-path` cuts off outlines, focus on a notched control is an **inset** ring: 2 px lilac, then 2 px plum (`shared.css`, last rule).

## 3. Components

| Component | Where | Variants | States |
|---|---|---|---|
| Button `.btn` | all | primary (lilac), ghost (raised), small, lead (Google) | hover (brighter), pressed (moves 3 px), focus (inset ring) |
| Google button `.gbtn` | setup, consent | one size | as button; loading in signin-slow |
| Text link `.link` | all | underlined, dusk underline turning lilac | hover, focus (outline) |
| AI badge `.agent` / `.tb` | all | CL, GP, CC, CX, CU, GE, OT; small (cards), big (setup tiles) | static |
| Step track `.track` | landing, setup | 3 steps | current, done (check), to do |
| Choice tile `.tool` | setup connect | Claude, ChatGPT, coding agent | hover, focus, selected |
| Note `.note` | setup, consent | info, ok, warn, err | with or without action |
| Waiting row `.waiting` | setup | waiting (dots), connected (check) | reduced motion: static dots |
| Picture-step mock `.mini-walk` | setup ChatGPT and manual steps | 6 steps; Claude 6 steps | current step highlighted; a wireframe of where to click, not a copy of anyone’s app |
| Command bar `.cmdbar` | setup coding agent | real, placeholder (`.ph`) | copy, copied |
| Starter chips | setup memory | 5 starters including “Let {AI} interview me” | selected |
| Toast `.toast` | setup, workspace | info | shows 4 s, polite live region |
| Memory card `.card` | workspace, setup You’re set | memory, skill; Saved, Waiting, Needs a check, Dropped; 4 tiers | hover tilt, focus, flash (deep link) |
| Status row | workspace footer, card footer | counts, last saved, AI badges | live |
| Empty state `.estate` | workspace tabs | memory, skills, activity, ask, map | with one action |
| Loading skeleton `.sk` | workspace | panels | reduced motion: still |
| Error panel `.err` | workspace | load failed | Try again, Get help |
| Sheet (dialog) | workspace | rename, Connected AIs | validation error, confirm disconnect |
| Getting started `.mlist` | workspace | 3 steps, then the Next panel | done, to do, dismissed |
| In-chat card `.cc` | chat (v2-cards) | Saved, Recalled, Suggested, Not saved, Reconnect | light/dark, 360/640, saving, slow, failed, undone, Show more |
| Email `.em` | email (v2-emails) | Welcome, Nudge 1–5 | light/dark, images off, merge fields |
| Prototype controls | every v2 page | not product UI | open/closed |

## 4. Copy deck

Every string a user sees is in **Appendix A** at the end of this file: screen, state, element, text and the source file to change it in. It was extracted from the running prototype, every state, so it matches what is on screen. Sample memories, names and dates are left out; dynamic text shows the sample person, Ada, connected to Claude.

Key strings, so nobody has to scroll:

| Screen | Element | Text |
|---|---|---|
| Landing | h1 | Connect once. Every chat remembers. |
| Landing | lede | Memory that follows you across Claude, ChatGPT and your coding agents. Connect once. Tell it what matters. Every chat can recall it. No API keys, ever. |
| Setup | Step 1 | Sign in · One click and your workspace is ready. · Continue with Google · Use email instead |
| Setup | toast | Welcome, {First name}. Your workspace is ready. |
| Setup | Step 2 | Connect your AI · Pick the one you use most. You can add more later. |
| Setup | Claude | In Claude, click Add. Then click Allow on the Cognitum page. This page moves on by itself. |
| Setup | ChatGPT step 6 | On the Cognitum page, click Allow and return. |
| Setup | Step 3 | Your first memory · Send it in {AI} |
| Setup | Done | You’re set · Your first memory is saved · Open your workspace |
| Consent | h1 | {AI} would like to use your Cognitum memory. |
| Chat card | Saved | Saved to Cognitum · View in your workspace → · Undo |
| Chat card | Sensitive | Not saved · This looks like a password or key. Cognitum never keeps those. |

## 5. Flow map

```
Landing ──Get started / Sign in──▶ Setup · Sign in
                                     │
             ┌───────────────────────┼─────────────────────────────┐
             ▼                       ▼                             ▼
   Continue with Google        Use email instead            Returning user with an AI
             │                       │                     ──▶ Workspace (Welcome back)
   Google account picker       Email ─▶ Sending ─▶ Code
     ├ cancelled ─▶ note, try again        ├ wrong code ─▶ try again
     ├ failed ─▶ note, try again or email  ├ expired ─▶ send a new code
     └ slow ─▶ note, try again or email                 └ resent
             │
   account_created + workspace_created ("Ada’s workspace", automatic)
             ▼
   Connect your AI  (toast: Welcome, Ada. Your workspace is ready.)
     ├ Claude ─▶ add link opens claude.ai ─▶ Consent page (Allow) ─▶ back to claude.ai
     ├ ChatGPT ─▶ six picture steps in ChatGPT settings ─▶ Consent page (Allow and return)
     └ Coding agent ─▶ command ─▶ browser opens Consent page ─▶ Allow
             │  setup polls status every 3 s
             ├ connected ─▶ agent_connected {client} ─▶ step 3
             ├ slow (2 min) ─▶ "Still waiting. Did you click Allow?" + steps again
             ├ failed ─▶ "{AI} couldn’t finish connecting." Try again / Get help
             └ stop polling at 10 min ─▶ slow note stays; Try again restarts it
             ▼
   First memory: pick a starter or write one ─▶ send it in the AI
             ├ lands ─▶ first_mcp_call, first_memory_saved {memory_id}
             ├ slow (3 min) ─▶ "Not showing up? Make sure Cognitum is switched on in that chat."
             └ failed ─▶ "That didn’t save" ─▶ try again
             ▼
   You’re set: the memory card, Undo for 10 s, Try it in {AI}
             ├ Undo ─▶ memory-undone ─▶ write another
             ├ Connect another AI ─▶ back to Connect
             └ Open your workspace ─▶ dashboard?memory=<id>&welcome=1
                                     ├ loading (skeleton) ─▶ error: Couldn’t load ─▶ Try again
                                     └ memory highlighted, viewer open, welcome toast

Consent page, from any AI: signed out ─▶ Continue with Google ─▶ Allow / Cancel
                           expired link ─▶ "Start again from {AI}"
```

## 6. Developer contract

**Proposed: engineering to confirm.** Nothing here exists yet; the prototype marks each spot with an `ENGINEERING:` comment.

### Events

| Event | When | Properties | Prototype spot |
|---|---|---|---|
| `setup_step_viewed` | Each time a setup step renders | `{ step: "signin" \| "connect" \| "memory" \| "done" }` | `v2-setup.js` render |
| `account_created` | Google or email sign-in creates a user | `{ method: "google" \| "email" }` | sign-in handler |
| `workspace_created` | Right after, automatically | `{ name }` (“{First}’s workspace”) | sign-in handler |
| `agent_connected` | OAuth completes for an AI | `{ client: "claude" \| "chatgpt" \| "claude-code" \| "codex" \| "cursor" \| "gemini" \| "other" }` | status poll |
| `first_mcp_call` | First tool call from any connected AI | `{ client }` | status poll |
| `first_memory_saved` | First memory saved | `{ memory_id, client }` | status poll |
| `recall_used` | An AI recalls a memory | `{ memory_id, client }` | server |

### Setup status endpoint

```
GET /api/cognition/setup/status
→ {
    "connected": [ { "client": "claude", "connected_at": "2026-12-12T15:02:11Z" } ],
    "first_memory": { "id": "MEM-001", "title": "Keep answers short", "saved_at": "2026-12-12T15:04:40Z" } | null
  }
```

- Poll every **3 s** while the page waits for a connection or a first memory. Stop after **10 minutes**; the slow note stays, and its Try again restarts polling. (The prototype simulates arrival with timers and does not stop at 10 minutes.)
- Show “taking too long” after **2 minutes** waiting for a connection and **3 minutes** waiting for the memory.
- Pause polling while the tab is hidden; poll once on return.
- The workspace Getting started checklist reads the same endpoint.

### Deep links

| Link | Opens |
|---|---|
| `https://www.lamlab.ai/cognition/dashboard?memory=<id>` | Memory tab, scrolls to the card, highlights it 3 s, opens the record. Unknown id: toast “That memory isn’t in this workspace any more.” |
| `https://www.lamlab.ai/cognition/dashboard?welcome=1` | Toast on arrival; Since your last visit and Getting started panels |
| `https://www.lamlab.ai/cognition/setup#connect` | Setup at Connect your AI (signs in first if needed) |

### Connect details (from P0)

- **Claude:** open the add link above. Free Claude accounts can add one custom connector.
- **ChatGPT (tested on Free, no developer mode, 12 Dec 2026):** Settings → Plugins (under Integrations) → Add → Add custom MCP server → Name “Cognitum”, URL `https://www.lamlab.ai/mcp/connector`, Authentication OAuth → tick “I understand and want to continue” → Create → on the Cognitum page click “Allow and return”. Keep these words exactly.
- **Claude Code:** `claude mcp add --transport http cognitum https://www.lamlab.ai/mcp/connector`, then `/mcp` and Allow.
- **Codex, Cursor, Gemini CLI:** commands to come (placeholder shown).

### Other calls the screens need

| Need | Proposed |
|---|---|
| Undo a save (You’re set, chat card) | `DELETE /api/cognition/memories/<id>` within 10 s, or an undo token |
| Rename workspace | `PATCH /api/cognition/workspace { name }`, empty name refused: “Give it a name.” |
| Disconnect an AI | `DELETE /api/cognition/connections/<client>`; memories stay |
| Dismiss Getting started | stored per user |
| Consent page | query: `client`, `return_to`; shows user email and workspace name |

### In-chat card data

| Card | Data |
|---|---|
| Saved | `{ kind: "saved", memory: { id, number, topic, title, text, saved_at, client } }` |
| Recalled | `{ kind: "recalled", memories: [ { id, number, topic, title, text } ] }`, 1 to 3; send no card when empty |
| Suggested | `{ kind: "suggested", memory: {…}, reason }` → Save / Not now |
| Not saved | `{ kind: "blocked", reason: "secret" }`; never echo the secret |
| Not connected | `{ kind: "reconnect", auth_url }` |

### Emails

Sender `Joseph Ayinde · LAM Lab <jo@lamlab.ai>`, replies go to Jo. Send rules (proposed): Welcome right after sign-up (skip if an AI is already connected); Nudge 1 at day 1 and Nudge 2 at day 3 with no AI connected; Nudge 3 one day after connecting with no memory; Nudge 4 two days after the first memory with no recall; Nudge 5 after 14 quiet days. Stop each nudge when its goal is met; at most one email every two days; “Stop these emails” ends all nudges.

| Field | Fallback |
|---|---|
| `{{first_name}}` | “there” |
| `{{agent}}` | “your AI” |
| `{{agent_url}}` | the workspace link |
| `{{first_memory_title}}` | “your first memory” |
| `{{first_memory_id}}` | link to the workspace Memory tab |
| `{{email}}` | always present |

### Open questions

1. **OAuth for Codex, Cursor and Gemini CLI:** do they all sign in through the browser like Claude Code? What is each command?
2. **curl installer:** is it key-free? The design removed it until it is.
3. **ChatGPT new accounts:** a brand-new ChatGPT account failed to connect in testing. Is it a waiting period, a plan limit or a bug? The failed state says “Nothing was changed. Try again, or tell us and we’ll sort it out.”
4. **Prefill links:** do `claude.ai/new?q=` and `chatgpt.com/?q=` prefill reliably? Used by Try it in {AI}, the workspace Next panel and Nudges 3 and 4. If not, the button copies the text instead.
5. **Button wording:** ChatGPT steps say “Allow and return” (P0, tested), while the new consent page button says “Allow” (P5). Either change the consent button for ChatGPT, or retest and update step 6.
6. **Teams price:** the new landing says $19.99 per seat, 3 seats minimum; the older `src/cognition/index.html` still says $199. Which is right?
7. **`npx cognitum connect`:** ship date, or remove the Coming soon line.
8. **Free Claude limit:** confirm “Free Claude accounts can add one custom connector.”

## 7. Accessibility

### Contrast (WCAG AA: 4.5:1 for text, 3:1 for large text)

| Text | Background | Ratio | Result |
|---|---|---|---|
| ink `#F2EBDD` | bg `#211B21` / rail / raise / raise2 | 14.24 / 15.18 / 13.00 / 11.58 | pass |
| soft `#C2B5BC` | bg / rail / raise / raise2 | 8.55 / 9.12 / 7.80 / 6.95 | pass |
| mute `#A0929C` | bg / rail / raise / raise2 | 5.70 / 6.08 / 5.20 / 4.64 | pass |
| lilac `#C9B6FF` | bg / raise / raise2 | 9.34 / 8.53 / 7.60 | pass |
| fade `#E4A09E` | bg / raise | 7.90 / 7.21 | pass |
| tape `#FF8A3D` | bg | 7.20 | pass |
| bg `#211B21` | lilac / bone / tape / fade / white | 9.34 / 14.24 / 7.20 / 7.90 / 16.89 | pass |
| dusk `#6E5E6E` | bone `#F2EBDD` (light card, light email) | 5.07 | pass |
| bg `#211B21` | AI badges CL / GP / CX / CU / GE | 8.74 / 10.78 / 14.24 / 9.61 / 10.35 | pass |
| dusk `#6E5E6E` | bg / raise | 2.81 / 2.56 | **not for text**: decorative only (underlines, the “/” in the breadcrumb, which is `aria-hidden`) |

A script also read the actual colours of every visible text node in every state of every v2 page (55 pairs). All pass except the decorative breadcrumb slash; two hits were false alarms from `color-mix()` and striped backgrounds, checked by eye.

### Focus order and keyboard

- Every page starts with a Skip link, then the logo, then the main action. Setup: Skip → Cognitum → Continue with Google → Use email instead → footer links.
- When a setup step changes, focus moves to the new step’s heading, so screen readers hear where they are. Notes are `role="status"` (errors `role="alert"`).
- Everything works with Tab, Shift Tab, Enter and Space. The code field takes digits only, pastes cleanly and fills from the email on phones (`autocomplete="one-time-code"`). Workspace dialogs are native `<dialog>`: Esc closes them and focus goes back to the button that opened them. Esc also closes the workspace menu.
- Workspace shortcuts: 1 to 4 switch views, / searches, N asks a new question (shown in the status bar).
- Focus is always visible: an outline on plain links, an inset lilac and plum ring on notched controls.

### Reduced motion

With `prefers-reduced-motion: reduce` the waiting dots, step entrances, toasts, skeleton shimmer, card tilt and flash stop. The memory map (team sample) draws a still frame. The chat card spinner stops.

## 8. Responsive

Checked by script at **375, 768 and 1440 px** for every Prototype-controls state of landing, setup, consent and workspace, plus the cards and emails pages: no sideways scrolling and no script errors in any of them. Fixes made on the way: setup hides its big heading after step 1 on phones; the coding-agent command wraps; the workspace record list drops to one column under 1000 px; the email merge-field table wraps long values; the Prototype tab moves above the phone tab bar.

`npm test` also opens the v2 pages at six sizes with motion on and off.

## 9. Clean-up search

Searched every `src/cognition/v2-*` file.

| Term | Hits | What happened |
|---|---|---|
| “Cognition” | URLs only: `lamlab.ai/cognition/…` and `/api/cognition/…` | Kept: these are the real paths. No user-facing “Cognition”. |
| “ada@example.com” | `v2-experience.html` | Earlier exploration, superseded, kept for reference. Not in the v2 flow, which uses Ada Okafor’s sample Google accounts. |
| “example” | `v2-experience.html`, `v2-first-memory-card.html`, `v2-onboarding.html` (labels “Example content”) | Earlier explorations, superseded. |
| “checkout-service” | `v2-experience.html` | Earlier exploration. Renamed to “Payments team” in the shared sample data. |
| Hard-coded dates | `v2-shared.js` sample clock (9 Dec 2026) and team sample stories; ChatGPT “tested 12 Dec 2026” comment; a sample memory in `v2-cards.html` | Sample data only. Live records use the real clock. The ChatGPT date is a note to engineering. |
| “API key” | “No API keys, ever” and similar | Kept on purpose. |
| “cog_” | none | — |
| “Developer mode” | one comment: “no developer mode” | Kept: it records that the ChatGPT path works without it. |

## 10. What changed in this pass

- **Replaced:** the setup page’s inline script moved to `v2-setup.js`; workspace naming, the API-key/terminal tab and curl installer, and the approve-or-drop step were removed from setup; the workspace’s old flow code was replaced by `v2-workspace.js` new-user mode.
- **Renamed:** sample workspaces `checkout-service` and `design-system` are now “Payments team” and “Design team”.
- **New:** `v2-proto.js`, `v2-consent.html`, `v2-cards.html`, `v2-emails.html`, this handoff.
- **Kept, superseded:** `v2-experience.html`, `v2-first-memory-card.html`, `v2-onboarding.html` (listed as earlier explorations on the index).

## Appendix A · Copy deck

Extracted from every Prototype-controls state of each page at 1440 px. **Source** is the file to edit; “built from data” means the text is assembled in code from smaller pieces (search for its parts). Sample memories, people and dates are left out.

| Screen | State (hash) | Element | Text | Source |
|---|---|---|---|---|
| Landing | `(default)` | title | Cognitum: memory that follows you across your AIs | v2-landing.html |
| Landing | `(default)` | a | Skip to content | v2-landing.html |
| Landing | `(default)` | a | Cognitum | v2-landing.html |
| Landing | `(default)` | a | How it works | v2-landing.html |
| Landing | `(default)` | a | Pricing | v2-landing.html |
| Landing | `(default)` | a | Docs | v2-landing.html |
| Landing | `(default)` | a | Sign in | v2-landing.html |
| Landing | `(default)` | a | Open workspace | v2-landing.html |
| Landing | `(default)` | h1 | Connect once. Every chat remembers. | v2-landing.html |
| Landing | `(default)` | p | Memory that follows you across Claude, ChatGPT and your coding agents. Connect once. Tell it what matters. Every chat can recall it. No API keys, ever. | v2-landing.html |
| Landing | `(default)` | a | Get started | v2-landing.html |
| Landing | `(default)` | li | Sign in with Google | v2-landing.html |
| Landing | `(default)` | small | One click | v2-landing.html |
| Landing | `(default)` | li | Connect your AI | v2-landing.html |
| Landing | `(default)` | small | One click or one command | v2-landing.html |
| Landing | `(default)` | li | First memory | v2-landing.html |
| Landing | `(default)` | small | You choose what it keeps | v2-landing.html |
| Landing | `(default)` | p | Works with | v2-landing.html |
| Landing | `(default)` | li | Claude | v2-landing.html |
| Landing | `(default)` | li | ChatGPT | v2-landing.html |
| Landing | `(default)` | li | Claude Code | v2-landing.html |
| Landing | `(default)` | li | Codex | v2-landing.html |
| Landing | `(default)` | li | Cursor | v2-landing.html |
| Landing | `(default)` | li | Gemini CLI | v2-landing.html |
| Landing | `(default)` | span | HOW IT WORKS | v2-landing.html |
| Landing | `(default)` | span | THREE STEPS | v2-landing.html |
| Landing | `(default)` | li | Connect your AI once | v2-landing.html |
| Landing | `(default)` | small | Claude, ChatGPT or your coding agent. You sign in. No keys to copy. | v2-landing.html |
| Landing | `(default)` | li | Tell it what matters | v2-landing.html |
| Landing | `(default)` | small | Say “remember this” in any chat. You choose what it keeps. | v2-landing.html |
| Landing | `(default)` | li | Every AI remembers it | v2-landing.html |
| Landing | `(default)` | small | Ask Claude, ChatGPT or Cursor tomorrow. It already knows. | v2-landing.html |
| Landing | `(default)` | h2 | Start free. Upgrade when it sticks. | v2-landing.html |
| Landing | `(default)` | a | See plans | v2-landing.html |
| Landing | `(default)` | h3 | Free | v2-landing.html |
| Landing | `(default)` | div | $0 | built from data |
| Landing | `(default)` | p | One workspace. Connect your AIs. No card needed. | v2-landing.html |
| Landing | `(default)` | h3 | Pro | v2-landing.html |
| Landing | `(default)` | div | $9.99 | v2-landing.html |
| Landing | `(default)` | small | per person / month | v2-landing.html |
| Landing | `(default)` | p | For people who use AI every day. | v2-landing.html |
| Landing | `(default)` | h3 | Teams | v2-landing.html |
| Landing | `(default)` | div | $19.99 | v2-landing.html |
| Landing | `(default)` | small | per seat / month | v2-landing.html |
| Landing | `(default)` | p | Shared memory for your team. 3 seats minimum. | v2-landing.html |
| Landing | `(default)` | h3 | Enterprise | v2-landing.html |
| Landing | `(default)` | div | Let’s talk | v2-landing.html |
| Landing | `(default)` | a | Contact us | v2-landing.html |
| Landing | `(default)` | p | Contact us for single sign-on, controls and support. | v2-landing.html |
| Landing | `(default)` | span | Memory that follows you across Claude, ChatGPT and your coding agents | v2-landing.html |
| Setup | `(default)` | title | Set up Cognitum: sign in, connect your AI, save your first memory | v2-setup.html |
| Setup | `(default)` | a | Skip to setup | v2-setup.html |
| Setup | `(default)` | a | Cognitum | v2-setup.js |
| Setup | `(default)` | h1 | Connect once. Every chat remembers. | v2-setup.html |
| Setup | `(default)` | p | Sign in with Google, connect your AI, and save your first memory. About two minutes. | v2-setup.html |
| Setup | `(default)` | small | One click | v2-setup.js |
| Setup | `(default)` | li | Connect your AI | v2-setup.js |
| Setup | `(default)` | small | One click or one command | v2-setup.html |
| Setup | `(default)` | li | First memory | v2-setup.js |
| Setup | `(default)` | small | You choose what it keeps | v2-setup.html |
| Setup | `(default)` | p | Step 1 of 3 | v2-setup.js |
| Setup | `(default)` | h2 | Sign in | v2-setup.js |
| Setup | `(default)` | p | One click and your workspace is ready. | v2-setup.js |
| Setup | `(default)` | button | Continue with Google | v2-setup.js |
| Setup | `(default)` | button | Use email instead | v2-setup.js |
| Setup | `(default)` | p | No card needed. Free plan. | v2-setup.js |
| Setup | `(default)` | h3 | No API keys, ever | v2-setup.html |
| Setup | `(default)` | p | You sign in and click Allow. Disconnect any time from your workspace. | v2-setup.html |
| Setup | `(default)` | h3 | It keeps what you ask it to | v2-setup.html |
| Setup | `(default)` | p | See, change or drop any memory in your workspace. Dropped ones keep the reason. | v2-setup.html |
| Setup | `(default)` | h3 | Works on free plans | v2-setup.html |
| Setup | `(default)` | p | Free Claude accounts can add one custom connector. ChatGPT works on Free too. | v2-setup.html |
| Setup | `(default)` | a | How it works | v2-setup.html |
| Setup | `(default)` | a | Get help | v2-setup.js |
| Setup | `(default)` | span | Memory that follows you across Claude, ChatGPT and your coding agents | v2-setup.html |
| Setup | `#signin-google` | p | Google’s screen · shown for the flow only, not ours to design | v2-setup.js |
| Setup | `#signin-google` | span | Sign in with Google | v2-setup.js |
| Setup | `#signin-google` | h3 | Choose an account | v2-setup.js |
| Setup | `#signin-google` | p | to continue to Cognitum | v2-setup.js |
| Setup | `#signin-google` | button | Use another account | v2-setup.js |
| Setup | `#signin-google` | p | Google will share your name, email and profile picture with Cognitum. | v2-setup.js |
| Setup | `#signin-google` | button | Cancel | v2-setup.js |
| Setup | `#signin-cancelled` | b | No problem. Try again when you’re ready. | v2-setup.js |
| Setup | `#signin-failed` | b | Google sign-in didn’t work. | v2-setup.js |
| Setup | `#signin-failed` | small | Try again, or sign in with your email instead. | v2-setup.js |
| Setup | `#signin-failed` | button | Try Google again | v2-setup.js |
| Setup | `#signin-slow` | p | Still signing you in. Google can be slow sometimes. | v2-setup.js |
| Setup | `#signin-slow` | b | This is taking longer than usual. | v2-setup.js |
| Setup | `#signin-returning` | h2 | Welcome back, Ada | v2-setup.js |
| Setup | `#signin-returning` | p | Claude is already connected. Opening your workspace… | v2-setup.js |
| Setup | `#signin-returning` | p | Opening your workspace | v2-setup.js |
| Setup | `#signin-returning` | a | Open it now | v2-setup.js |
| Setup | `#email` | h2 | Sign in with email | v2-setup.js |
| Setup | `#email` | p | We’ll send you a 6-digit code. No password. | v2-setup.js |
| Setup | `#email` | label | Your email | v2-setup.js |
| Setup | `#email` | button | Send code | v2-setup.js |
| Setup | `#email` | button | Use Google instead | v2-setup.js |
| Setup | `#email` | placeholder | you@company.com | built from data |
| Setup | `#email-invalid` | p | That email doesn’t look right. Check it and try again. | v2-setup.js |
| Setup | `#email-sending` | h2 | Sending your code | v2-setup.js |
| Setup | `#code` | h2 | Check your email | v2-setup.js |
| Setup | `#code` | label | 6-digit code | v2-setup.js |
| Setup | `#code` | button | Continue | v2-setup.js |
| Setup | `#code` | button | Resend code | v2-setup.js |
| Setup | `#code` | button | Use a different email | v2-setup.js |
| Setup | `#code-wrong` | b | That code isn’t right. | v2-setup.js |
| Setup | `#code-wrong` | small | Check the email and try again. | v2-setup.js |
| Setup | `#code-resent` | b | New code sent. | v2-setup.js |
| Setup | `#code-resent` | small | Check your inbox. The old code no longer works. | v2-setup.js |
| Setup | `#code-expired` | b | That code has expired. | v2-setup.js |
| Setup | `#code-expired` | small | Send a new one. It takes a second. | v2-setup.html |
| Setup | `#code-expired` | button | Send a new code | v2-setup.js |
| Setup | `#connect` | p | Step 2 of 3 | v2-setup.js |
| Setup | `#connect` | p | Pick the one you use most. You can add more later. | v2-setup.js |
| Setup | `#connect` | button | Connect Claude | v2-setup.js |
| Setup | `#connect` | small | claude.ai and the desktop app · One click | v2-setup.js |
| Setup | `#connect` | button | Connect ChatGPT | v2-setup.js |
| Setup | `#connect` | small | chatgpt.com and the desktop app · Six short steps | v2-setup.js |
| Setup | `#connect` | button | Connect your coding agent | v2-setup.html |
| Setup | `#connect` | small | Claude Code, Codex, Cursor, Gemini CLI and more · One command | v2-setup.js |
| Setup | `#connect` | p | No API keys. You sign in, then click Allow. | v2-setup.js |
| Setup | `#connect-claude` | p | In Claude, click Add. Then click Allow on the Cognitum page. This page moves on by itself. | v2-setup.js |
| Setup | `#connect-claude` | p | Waiting for Claude… | v2-setup.js |
| Setup | `#connect-claude` | a | Open Claude again | v2-setup.js |
| Setup | `#connect-claude` | button | Copy link | v2-setup.js |
| Setup | `#connect-claude` | a | Having trouble? Connect manually | v2-setup.js |
| Setup | `#connect-claude` | button | Pick a different AI | v2-setup.js |
| Setup | `#connect-claude` | p | Free Claude accounts can add one custom connector. | v2-setup.js |
| Setup | `#connect-claude-connected` | b | Claude is connected | v2-setup.js |
| Setup | `#connect-claude-connected` | small | Moving on… | v2-setup.js |
| Setup | `#connect-claude-slow` | b | Still waiting. Did you click Allow? | v2-setup.js |
| Setup | `#connect-claude-slow` | small | Cognitum hasn’t heard from Claude yet. It can take a minute. | v2-setup.js |
| Setup | `#connect-claude-slow` | button | Show me the steps | v2-setup.js |
| Setup | `#connect-claude-slow` | button | Try again | v2-setup.js |
| Setup | `#connect-claude-failed` | b | Claude couldn’t finish connecting. | v2-setup.js |
| Setup | `#connect-claude-failed` | small | Nothing was changed. Try again, or tell us and we’ll sort it out. | v2-setup.js |
| Setup | `#connect-claude-already` | b | Claude is already connected | v2-setup.js |
| Setup | `#connect-claude-already` | small | So you can go straight to your first memory. | v2-setup.js |
| Setup | `#connect-claude-already` | p | Step 3 of 3 | v2-setup.js |
| Setup | `#connect-claude-already` | h2 | Your first memory | v2-setup.js |
| Setup | `#connect-claude-already` | p | Pick a starter or write your own. Claude saves it, and every AI you connect can use it. | v2-setup.js |
| Setup | `#connect-claude-already` | button | A project | v2-setup.js |
| Setup | `#connect-claude-already` | button | How I like answers | v2-setup.js |
| Setup | `#connect-claude-already` | button | A rule I repeat | v2-setup.js |
| Setup | `#connect-claude-already` | button | What I’m working on | v2-setup.js |
| Setup | `#connect-claude-already` | button | Let Claude interview me | v2-setup.js |
| Setup | `#connect-claude-already` | span | The prompt | v2-setup.js |
| Setup | `#connect-claude-already` | button | Copy and open Claude | v2-setup.js |
| Setup | `#connect-claude-already` | button | Copy the prompt only | v2-setup.js |
| Setup | `#connect-chatgpt` | p | ChatGPT has no one-click link yet, so follow these six steps. This page moves on by itself when it’s done. | v2-setup.js |
| Setup | `#connect-chatgpt` | a | Open ChatGPT settings | v2-setup.js |
| Setup | `#connect-chatgpt` | p | Waiting for ChatGPT… | v2-setup.js |
| Setup | `#connect-chatgpt` | p | Open Settings: click your name at the bottom left, then Settings. | v2-setup.js |
| Setup | `#connect-chatgpt` | p | The desktop app and chatgpt.com use the same menu. | v2-setup.js |
| Setup | `#connect-chatgpt` | button | Next step | v2-setup.js |
| Setup | `#connect-chatgpt` | p | Works on ChatGPT Free. | v2-setup.js |
| Setup | `#connect-chatgpt` | aria-label | Step 1 | v2-setup.js |
| Setup | `#connect-chatgpt` | aria-label | Step 2 | v2-setup.js |
| Setup | `#connect-chatgpt` | aria-label | Step 3 | v2-setup.js |
| Setup | `#connect-chatgpt` | aria-label | Step 4 | v2-setup.js |
| Setup | `#connect-chatgpt` | aria-label | Step 5 | v2-setup.js |
| Setup | `#connect-chatgpt` | aria-label | Step 6 | v2-setup.js |
| Setup | `#connect-chatgpt-connected` | b | ChatGPT is connected | v2-setup.js |
| Setup | `#connect-chatgpt-connected` | p | On the Cognitum page, click Allow and return. | v2-setup.js |
| Setup | `#connect-chatgpt-connected` | p | ChatGPT brings you back, and this page moves on by itself. | v2-setup.js |
| Setup | `#connect-chatgpt-connected` | button | Back | v2-setup.js |
| Setup | `#connect-chatgpt-slow` | small | Cognitum hasn’t heard from ChatGPT yet. It can take a minute. | v2-setup.js |
| Setup | `#connect-chatgpt-failed` | b | ChatGPT couldn’t finish connecting. | v2-setup.js |
| Setup | `#connect-chatgpt-already` | b | ChatGPT is already connected | v2-setup.js |
| Setup | `#connect-chatgpt-already` | p | Pick a starter or write your own. ChatGPT saves it, and every AI you connect can use it. | v2-setup.js |
| Setup | `#connect-chatgpt-already` | button | Let ChatGPT interview me | v2-setup.js |
| Setup | `#connect-chatgpt-already` | button | Copy and open ChatGPT | v2-setup.js |
| Setup | `#connect-agent` | h2 | Connect Claude Code | v2-setup.js |
| Setup | `#connect-agent` | p | Run one command, or paste a prompt into your agent. Then click Allow when your browser opens. | v2-setup.js |
| Setup | `#connect-agent` | button | Claude Code | v2-setup.js |
| Setup | `#connect-agent` | button | Codex | v2-setup.js |
| Setup | `#connect-agent` | button | Cursor | v2-setup.js |
| Setup | `#connect-agent` | button | Gemini CLI | v2-setup.js |
| Setup | `#connect-agent` | button | Other agents | v2-setup.js |
| Setup | `#connect-agent` | code | claude mcp add --transport http cognitum https://www.lamlab.ai/mcp/connector | v2-setup.js |
| Setup | `#connect-agent` | button | Copy | v2-setup.js |
| Setup | `#connect-agent` | p | Then run /mcp in Claude Code and click Allow when your browser opens. | v2-setup.js |
| Setup | `#connect-agent` | button | Copy prompt for your agent | v2-setup.js |
| Setup | `#connect-agent` | summary | View prompt | v2-setup.js |
| Setup | `#connect-agent` | p | Coming soon One command for every agent: npx cognitum connect | v2-setup.js |
| Setup | `#connect-agent` | p | Waiting for Claude Code… | v2-setup.js |
| Setup | `#connect-agent` | p | Your agent signs in through your browser. No API keys. | v2-setup.js |
| Setup | `#connect-agent-connected` | b | Claude Code is connected | v2-setup.js |
| Setup | `#connect-agent-slow` | small | Cognitum hasn’t heard from Claude Code yet. It can take a minute. | v2-setup.js |
| Setup | `#connect-agent-failed` | b | Claude Code couldn’t finish connecting. | v2-setup.js |
| Setup | `#connect-agent-already` | b | Claude Code is already connected | v2-setup.js |
| Setup | `#connect-agent-already` | p | Pick a starter or write your own. Claude Code saves it, and every AI you connect can use it. | v2-setup.js |
| Setup | `#connect-agent-already` | button | Let Claude Code interview me | v2-setup.js |
| Setup | `#connect-agent-already` | button | Copy the prompt | v2-setup.js |
| Setup | `#connect-agent-already` | span | Then paste it into Claude Code. | v2-setup.js |
| Setup | `#memory-interview` | p | Claude asks you a few short questions, then saves what matters. Takes about two minutes. | v2-setup.js |
| Setup | `#memory-interview` | span | The prompt · draft | v2-setup.js |
| Setup | `#memory-interview` | p | [Paste-in setup prompt] Interview me so you can save my first Cognitum memories. Ask one short question at a time, five at most: what I’m working on, how I like answers, the tools I use, a rule I repeat, and anything to avoid. Then save each answer to my Cognitum memory and tell me exactly what you saved. | v2-setup.js |
| Setup | `#memory-waiting` | h2 | Send it in Claude | v2-setup.js |
| Setup | `#memory-waiting` | p | The prompt is copied. Paste it if it isn’t there already and send it. Your memory shows up here as soon as it’s saved. | v2-setup.js |
| Setup | `#memory-waiting` | button | Change the memory | v2-setup.js |
| Setup | `#memory-slow` | b | Not showing up? Make sure Cognitum is switched on in that chat. | v2-setup.js |
| Setup | `#memory-slow` | small | In Claude, click + under the message box and switch on Cognitum. Then send the prompt again. | v2-setup.js |
| Setup | `#memory-failed` | h2 | That didn’t save | v2-setup.js |
| Setup | `#memory-failed` | b | Couldn’t save that memory. | v2-setup.js |
| Setup | `#memory-failed` | small | Claude tried, but the save didn’t reach Cognitum. Your connection is fine. | v2-setup.js |
| Setup | `#memory-undone` | h2 | Removed | v2-setup.js |
| Setup | `#memory-undone` | b | Your memory was removed. Nothing is kept. | v2-setup.js |
| Setup | `#memory-undone` | button | Save a different memory | v2-setup.js |
| Setup | `#done` | p | You’re set | v2-setup.js |
| Setup | `#done` | h2 | Your first memory is saved | v2-setup.js |
| Setup | `#done` | span | style | v2-setup.js |
| Setup | `#done` | span | Not used yet | v2-setup.js |
| Setup | `#done` | span | Saved | v2-setup.js |
| Setup | `#done` | span | Saved 12 Dec | v2-setup.js |
| Setup | `#done` | p | Claude saved it because you asked, so it’s already approved. Every AI you connect can use it now. | v2-setup.js |
| Setup | `#done` | button | Undo | v2-setup.js |
| Setup | `#done` | p | Undo · 10s | v2-setup.js |
| Setup | `#done` | a | Open your workspace | v2-setup.js |
| Setup | `#done` | button | Connect another AI | v2-setup.js |
| Setup | `#done` | a | Try it in Claude | v2-setup.js |
| Setup | `#done` | p | Try it in Claude: open a new chat and ask What do you remember about me? | v2-setup.js |
| Setup | `#done-second` | b | ChatGPT is connected too | v2-setup.js |
| Setup | `#done-second` | small | Both share one memory. Ask it what it remembers. | v2-setup.js |
| Consent | `(default)` | title | Allow access · Cognitum | v2-consent.html |
| Consent | `(default)` | span | Cognitum | v2-consent.html |
| Consent | `(default)` | h1 | Claude would like to use your Cognitum memory. | v2-consent.html |
| Consent | `(default)` | p | It can recall your memories and save the ones you ask for. | v2-consent.html |
| Consent | `(default)` | button | Not you? Switch account | v2-consent.html |
| Consent | `(default)` | li | See your memories and skills | v2-consent.html |
| Consent | `(default)` | li | Save new ones when you ask | v2-consent.html |
| Consent | `(default)` | li | You can disconnect any time from your workspace | v2-consent.html |
| Consent | `(default)` | button | Allow | v2-consent.html |
| Consent | `(default)` | button | Cancel | v2-consent.html |
| Consent | `(default)` | footer | Cognitum by LAM Lab · Privacy · Help | v2-consent.html |
| Consent | `(default)` | a | Privacy | v2-consent.html |
| Consent | `(default)` | a | Help | v2-consent.html |
| Consent | `#chatgpt` | h1 | ChatGPT would like to use your Cognitum memory. | v2-consent.html |
| Consent | `#agent` | h1 | Cursor would like to use your Cognitum memory. | v2-consent.html |
| Consent | `#claude-signed-out` | title | Sign in · Cognitum | v2-consent.html |
| Consent | `#claude-signed-out` | h1 | Sign in to connect Claude to Cognitum. | v2-consent.html |
| Consent | `#claude-signed-out` | p | Then you can choose to let Claude use your memory. | v2-consent.html |
| Consent | `#claude-signed-out` | button | Continue with Google | v2-consent.html |
| Consent | `#claude-signed-out` | p | New here? This creates your free Cognitum account. No card needed. Use email instead | v2-consent.html |
| Consent | `#claude-signed-out` | a | Use email instead | v2-consent.html |
| Consent | `#claude-expired` | title | Link expired · Cognitum | v2-consent.html |
| Consent | `#claude-expired` | h1 | This link has expired. Start again from Claude. | v2-consent.html |
| Consent | `#claude-expired` | span | Sign-in links only work for a few minutes, and only once. Nothing was shared. | v2-consent.html |
| Consent | `#claude-expired` | p | Still stuck? Get help | v2-consent.html |
| Consent | `#claude-expired` | a | Get help | v2-consent.html |
| Consent | `#claude-done` | h1 | Done. Going back to Claude… | v2-consent.html |
| Consent | `#claude-done` | p | Claude can now use your memory. | v2-consent.html |
| Consent | `#claude-done` | p | Not moving? Go back to Claude | v2-consent.html |
| Consent | `#claude-done` | a | Go back to Claude | v2-consent.html |
| Consent | `#claude-cancelled` | h1 | Cancelled. Nothing was shared. | v2-consent.html |
| Consent | `#claude-cancelled` | p | Going back to Claude… | v2-consent.html |
| Consent | `#chatgpt-done` | h1 | Done. Going back to ChatGPT… | v2-consent.html |
| Consent | `#chatgpt-done` | p | ChatGPT can now use your memory. | v2-consent.html |
| Consent | `#chatgpt-done` | p | Not moving? Go back to ChatGPT | v2-consent.html |
| Consent | `#chatgpt-done` | a | Go back to ChatGPT | v2-consent.html |
| Workspace | `(default)` | title | Ada’s workspace · Cognitum | v2-workspace.html |
| Workspace | `(default)` | a | Skip to workspace | v2-workspace.html |
| Workspace | `(default)` | a | Cognitum | v2-workspace.js |
| Workspace | `(default)` | button | Ada’s workspace | v2-workspace.js |
| Workspace | `(default)` | div | / Memory | v2-workspace.js |
| Workspace | `(default)` | a | Connect another AI | v2-workspace.js |
| Workspace | `(default)` | button | New question N | v2-workspace.html |
| Workspace | `(default)` | button | Ask | v2-workspace.js |
| Workspace | `(default)` | button | Memory 1 | v2-workspace.js |
| Workspace | `(default)` | button | Skills 0 | v2-workspace.js |
| Workspace | `(default)` | button | Activity 2 | v2-workspace.js |
| Workspace | `(default)` | h2 | Recent questions | v2-workspace.js |
| Workspace | `(default)` | p | No questions yet. | v2-workspace.js |
| Workspace | `(default)` | button | Connected AIs | v2-workspace.js |
| Workspace | `(default)` | a | Back to website | v2-workspace.html |
| Workspace | `(default)` | h1 | Memory | v2-workspace.js |
| Workspace | `(default)` | p | What your AIs saved, what you kept, and what you dropped. | v2-workspace.html |
| Workspace | `(default)` | button | Records | v2-workspace.js |
| Workspace | `(default)` | button | Map | v2-workspace.js |
| Workspace | `(default)` | span | Since your last visit | v2-workspace.js |
| Workspace | `(default)` | li | Claude is connected | v2-workspace.js |
| Workspace | `(default)` | span | Next | v2-workspace.js |
| Workspace | `(default)` | li | Ask Claude: What do you remember about me? Ask Claude | v2-workspace.js |
| Workspace | `(default)` | small | Open a new chat and ask. That’s the moment it clicks. | v2-workspace.js |
| Workspace | `(default)` | a | Ask Claude | v2-workspace.js |
| Workspace | `(default)` | li | Connect a second AI Connect a second AI | v2-workspace.js |
| Workspace | `(default)` | small | They share one memory, so what you saved works there too. | v2-workspace.js |
| Workspace | `(default)` | a | Connect a second AI | v2-workspace.js |
| Workspace | `(default)` | span | memory | v2-workspace.js |
| Workspace | `(default)` | span | saved | v2-workspace.js |
| Workspace | `(default)` | label | Find a memory | v2-workspace.html |
| Workspace | `(default)` | button | Cards | v2-workspace.js |
| Workspace | `(default)` | button | List | v2-workspace.js |
| Workspace | `(default)` | h3 | Saved 1 | v2-workspace.js |
| Workspace | `(default)` | p | Your AIs use these in every new chat. Saved in chat counts as approved. | v2-workspace.js |
| Workspace | `(default)` | span | Your first memory | v2-workspace.js |
| Workspace | `(default)` | span | AI connected CL | v2-workspace.js |
| Workspace | `(default)` | span | memory · 0 skills | v2-workspace.js |
| Workspace | `(default)` | span | – 4 views / search N new question | v2-workspace.js |
| Workspace | `(default)` | placeholder | Find by number, title or topic | v2-workspace.js |
| Workspace | `(default)` | aria-label | Dismiss | v2-workspace.js |
| Workspace | `#new-none` | button | Memory 0 | v2-workspace.js |
| Workspace | `#new-none` | button | Activity 0 | v2-workspace.js |
| Workspace | `#new-none` | li | Nothing yet. Connect your AI to get started. | v2-workspace.js |
| Workspace | `#new-none` | span | Getting started | v2-workspace.js |
| Workspace | `#new-none` | span | of 3 done | v2-workspace.js |
| Workspace | `#new-none` | li | Sign in | v2-workspace.js |
| Workspace | `#new-none` | li | Connect your AI Connect your AI | v2-workspace.js |
| Workspace | `#new-none` | small | Pick Claude, ChatGPT or your coding agent. | v2-workspace.js |
| Workspace | `#new-none` | a | Connect your AI | v2-workspace.js |
| Workspace | `#new-none` | li | First memory | v2-workspace.js |
| Workspace | `#new-none` | small | Ask your AI to remember one thing about you. | v2-workspace.js |
| Workspace | `#new-none` | h2 | No memories yet | v2-workspace.js |
| Workspace | `#new-none` | p | Connect Claude, ChatGPT or your coding agent first. Then anything you ask it to remember shows up here. | v2-workspace.js |
| Workspace | `#new-none` | span | AIs connected | v2-workspace.js |
| Workspace | `#new-none` | span | memories · 0 skills | v2-workspace.js |
| Workspace | `#new-0` | button | Activity 1 | v2-workspace.js |
| Workspace | `#new-0` | small | Claude connected. | v2-workspace.js |
| Workspace | `#new-0` | li | First memory Save your first memory | v2-workspace.js |
| Workspace | `#new-0` | small | Ask Claude to remember one thing about you. | v2-workspace.js |
| Workspace | `#new-0` | a | Save your first memory | v2-workspace.js |
| Workspace | `#new-0` | p | Ask Claude to remember something, like Remember that I like short answers. It shows up here as soon as it’s saved. | v2-workspace.js |
| Workspace | `#new-4` | button | Memory 4 | v2-workspace.js |
| Workspace | `#new-4` | button | Activity 10 | v2-workspace.js |
| Workspace | `#new-4` | li | ChatGPT is connected | v2-workspace.js |
| Workspace | `#new-4` | span | memories | v2-workspace.js |
| Workspace | `#new-4` | h3 | Saved 4 | v2-workspace.js |
| Workspace | `#new-4` | span | AIs connected CL GP | v2-workspace.js |
| Workspace | `#tab-ask` | div | / Ask | v2-workspace.js |
| Workspace | `#tab-ask` | h1 | Ask Ada’s workspace | v2-workspace.js |
| Workspace | `#tab-ask` | p | Answers come only from this workspace’s approved memory, with the records behind each one. | v2-workspace.html |
| Workspace | `#tab-ask` | label | Ask this workspace’s memory | v2-workspace.html |
| Workspace | `#tab-ask` | span | Reading Ada’s workspace | v2-workspace.js |
| Workspace | `#tab-ask` | span | Enter to ask · Shift Enter for a new line | v2-workspace.html |
| Workspace | `#tab-ask` | button | What do you remember about me? | v2-workspace.js |
| Workspace | `#tab-ask` | button | How do I like answers? | v2-workspace.js |
| Workspace | `#tab-ask` | button | What did I save this week? | v2-workspace.js |
| Workspace | `#tab-ask` | placeholder | Ask about a memory or a skill | v2-workspace.js |
| Workspace | `#tab-skills` | div | / Skills | v2-workspace.js |
| Workspace | `#tab-skills` | h1 | Skills | v2-workspace.js |
| Workspace | `#tab-skills` | p | Step-by-step routines any AI in this workspace can run. | v2-workspace.html |
| Workspace | `#tab-skills` | h2 | No skills yet | v2-workspace.js |
| Workspace | `#tab-skills` | p | A skill is a step-by-step routine, like how you review a draft. When Claude helps you through one, ask: Save this as a Cognitum skill. | v2-workspace.js |
| Workspace | `#tab-activity` | div | / Activity | v2-workspace.js |
| Workspace | `#tab-activity` | h1 | Activity | v2-workspace.js |
| Workspace | `#tab-activity` | p | So far, your AIs saved 1 memory. No AI has used it yet. | v2-workspace.js |
| Workspace | `#tab-activity` | span | Uses per day | v2-workspace.html |
| Workspace | `#tab-activity` | span | Select a day to filter | v2-workspace.html |
| Workspace | `#tab-activity` | span | Less More | v2-workspace.js |
| Workspace | `#tab-activity` | span | Something was dropped | v2-workspace.js |
| Workspace | `#tab-activity` | span | Event log | v2-workspace.html |
| Workspace | `#tab-activity` | button | Everyone | v2-workspace.js |
| Workspace | `#tab-activity` | button | Claude | v2-workspace.js |
| Workspace | `#tab-activity` | li | 08:46 CL Claude connected to your workspace | v2-shared.js |
| Workspace | `#tab-activity` | p | Claude connected to your workspace | v2-shared.js |
| Workspace | `#loading` | span | Loading your workspace | v2-workspace.js |
| Workspace | `#error` | h1 | Couldn’t load your workspace. | v2-workspace.js |
| Workspace | `#error` | p | Your memories are safe. This is on our side. Try again in a moment. | v2-workspace.js |
| Workspace | `#error` | button | Try again | v2-workspace.js |
| Workspace | `#error` | a | Get help | v2-workspace.js |
| Workspace | `#deep-link` | span | style | v2-workspace.js |
| Workspace | `#deep-link` | span | Not used yet | v2-workspace.js |
| Workspace | `#deep-link` | span | Saved | v2-workspace.js |
| Workspace | `#deep-link` | span | Saved 9 Dec | v2-workspace.js |
| Workspace | `#deep-link` | dt | Where from | v2-workspace.js |
| Workspace | `#deep-link` | dd | You asked Claude to save this in chat, so it was saved straight away. | v2-workspace.js |
| Workspace | `#deep-link` | dt | Status | v2-workspace.js |
| Workspace | `#deep-link` | dd | Saved: in use | v2-workspace.js |
| Workspace | `#deep-link` | dt | Workspace | v2-workspace.js |
| Workspace | `#deep-link` | dt | Record | v2-workspace.js |
| Workspace | `#deep-link` | h3 | Uses since it was saved | v2-workspace.js |
| Workspace | `#deep-link` | p | Dec 0 uses 12 Dec | v2-workspace.js |
| Workspace | `#deep-link` | button | Drop it | v2-workspace.js |
| Workspace | `#deep-link` | aria-label | Close | v2-workspace.js |
| Workspace | `#rename` | h2 | Rename workspace | v2-workspace.js |
| Workspace | `#rename` | p | Your AIs see this name when they connect. | v2-workspace.js |
| Workspace | `#rename` | label | Workspace name | v2-workspace.js |
| Workspace | `#rename` | button | Save | v2-workspace.js |
| Workspace | `#rename` | button | Cancel | v2-workspace.js |
| Workspace | `#connected-ais` | p | These can recall your memories and save new ones when you ask. | v2-workspace.js |
| Workspace | `#connected-ais` | li | Claude Disconnect | v2-workspace.js |
| Workspace | `#connected-ais` | small | Connected 9 Dec · Last used 9 Dec, 16:46 | v2-workspace.js |
| Workspace | `#connected-ais` | button | Disconnect | v2-workspace.js |
| In-chat cards | `(default)` | title | In-chat cards · Cognitum | v2-cards.html |
| In-chat cards | `(default)` | span | Saved to Cognitum | v2-cards.html |
| In-chat cards | `(default)` | span | Saved just now by Claude | v2-cards.html |
| In-chat cards | `(default)` | a | View in your workspace → | v2-cards.html |
| In-chat cards | `(default)` | button | Undo | v2-cards.html |
| In-chat cards | `(default)` | span | From your Cognitum memory | v2-cards.html |
| In-chat cards | `(default)` | p | Claude used two memories for this answer. | v2-cards.html |
| In-chat cards | `(default)` | li | : the answer first, then one line on why. No. 001 | v2-cards.html |
| In-chat cards | `(default)` | span | Save this to Cognitum? | v2-cards.html |
| In-chat cards | `(default)` | p | You’ve said this twice, so Claude suggests remembering it. | v2-cards.html |
| In-chat cards | `(default)` | button | Show more | v2-cards.html |
| In-chat cards | `(default)` | span | Not saved yet | v2-cards.html |
| In-chat cards | `(default)` | button | Not now | v2-cards.html |
| In-chat cards | `(default)` | button | Save | v2-cards.html |
| In-chat cards | `(default)` | span | Not saved | v2-cards.html |
| In-chat cards | `(default)` | p | This looks like a password or key. Cognitum never keeps those. | v2-cards.html |
| In-chat cards | `(default)` | span | Cognitum isn’t connected | v2-cards.html |
| In-chat cards | `(default)` | p | Sign in again so Claude can use your memories. | v2-cards.html |
| In-chat cards | `(default)` | p | Your memories are safe in your workspace. | v2-cards.html |
| In-chat cards | `(default)` | a | Reconnect Cognitum | v2-cards.html |
| In-chat cards | `#saved-saving` | span | Saving to Cognitum… | v2-cards.html |
| In-chat cards | `#saved-saving` | span | Saving | v2-cards.html |
| In-chat cards | `#saved-slow` | span | Still saving… | v2-cards.html |
| In-chat cards | `#saved-slow` | p | This is taking longer than usual. You can keep chatting; this card updates when it’s saved. | v2-cards.html |
| In-chat cards | `#saved-failed` | span | Couldn’t save to Cognitum | v2-cards.html |
| In-chat cards | `#saved-failed` | p | Nothing was saved. | v2-cards.html |
| In-chat cards | `#saved-failed` | p | Try again, or ask Claude to save it later. | v2-cards.html |
| In-chat cards | `#saved-failed` | button | Try again | v2-cards.html |
| In-chat cards | `#saved-undone` | p | Undone. Cognitum won’t use this. | v2-cards.html |
| In-chat cards | `#saved-undone` | button | Save it again | v2-cards.html |
| In-chat cards | `#recalled-1` | p | Claude used one memory for this answer. | v2-cards.html |
| In-chat cards | `#recalled-3` | p | Claude used three memories for this answer. | v2-cards.html |
| In-chat cards | `#recalled-failed` | span | Couldn’t reach your Cognitum memory | v2-cards.html |
| In-chat cards | `#recalled-failed` | p | This answer doesn’t use your memories. | v2-cards.html |
| In-chat cards | `#recalled-failed` | p | Ask again in a moment to try once more. | v2-cards.html |
| In-chat cards | `#suggested-saved` | span | Saved just now by you | v2-cards.html |
| In-chat cards | `#suggested-notnow` | p | Okay. Cognitum won’t keep this. | v2-cards.html |
| In-chat cards | `#suggested-notnow` | p | You can always ask Claude to save it later. | v2-cards.html |
| Emails | `(default)` | title | Emails · Cognitum | v2-emails.html |
| Emails | `(default)` | p | You’re in. Let’s connect your AI | v2-emails.html |
| Emails | `(default)` | div | Cognitum | v2-emails.html |
| Emails | `(default)` | h3 | Your workspace is ready | v2-emails.html |
| Emails | `(default)` | p | Hi {{first_name}}, I’m Jo. I build Cognitum at LAM Lab, and I’m glad you’re here. | v2-emails.html |
| Emails | `(default)` | p | Pick Claude, ChatGPT or your coding agent. It takes a minute. After that, tell it what matters and every chat can recall it. | v2-emails.html |
| Emails | `(default)` | a | Connect my AI | v2-emails.html |
| Emails | `(default)` | p | Jo Joseph Ayinde, LAM Lab | v2-emails.html |
| Emails | `(default)` | div | You’re getting this because you signed up for Cognitum as . Reply and it comes to me. Stop these emails · LAM Lab | v2-emails.html |
| Emails | `(default)` | span | {{email}} | built from data |
| Emails | `(default)` | a | Stop these emails | v2-emails.html |
| Emails | `(default)` | p | Your AI still starts from zero | v2-emails.html |
| Emails | `(default)` | p | Hi {{first_name}}, every new chat forgets your projects, your style and the rules you keep repeating. | v2-emails.html |
| Emails | `(default)` | p | Two minutes and Claude or ChatGPT remembers how you work. No API keys, just sign in and click Allow. | v2-emails.html |
| Emails | `(default)` | a | Finish setup | v2-emails.html |
| Emails | `(default)` | p | One click left | v2-emails.html |
| Emails | `(default)` | p | Hi {{first_name}}, your workspace is ready. Connect Claude, ChatGPT or Cursor and it starts remembering today. | v2-emails.html |
| Emails | `(default)` | p | If something got stuck, reply to this email. It comes straight to me. | v2-emails.html |
| Emails | `(default)` | p | Paste this into {{agent}} | v2-emails.html |
| Emails | `(default)` | p | Hi {{first_name}}, {{agent}} is connected. Paste this into a new chat and your first memory is saved in under a minute: | v2-emails.html |
| Emails | `(default)` | small | Copy this into a new chat | v2-emails.html |
| Emails | `(default)` | a | Open | v2-emails.html |
| Emails | `(default)` | p | Ask {{agent}} what it remembers | v2-emails.html |
| Emails | `(default)` | p | Hi {{first_name}}, you saved your first memory: | v2-emails.html |
| Emails | `(default)` | span | {{first_memory_title}} | built from data |
| Emails | `(default)` | span | Any chat with {{agent}} can use it. | v2-emails.html |
| Emails | `(default)` | span | {{agent}} | v2-emails.html |
| Emails | `(default)` | p | Open a new chat and ask: What do you remember about me? That’s the moment it clicks. | v2-emails.html |
| Emails | `(default)` | a | Try it now | v2-emails.html |
| Emails | `(default)` | p | Your memories are waiting | v2-emails.html |
| Emails | `(default)` | p | Hi {{first_name}}, everything you saved is still there: {{first_memory_title}}. | v2-emails.html |
| Emails | `(default)` | p | Ask {{agent}} about it in any new chat. It remembers. | v2-emails.html |
| Emails | `(default)` | a | Open my workspace | v2-emails.html |

