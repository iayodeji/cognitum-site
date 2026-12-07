# What the data says about Cognitum: PostHog read, 7 December 2026

Source: PostHog project LAMLab.ai (US cloud), events from 17 July to 7 December 2026, test accounts and the team excluded. Replay Vision: 300 summaries from the "Session highlights" scanner, plus 57 abandoned sign-ups classified with one question ("what stopped it?"), about 290 free replay credits. Counts are people unless they say calls or events. Only 26 people have used Cognitum in an agent, so treat any share of fewer than 30 people as a direction, not a proof.

Site: https://claude.ai/artifact/K1iVwDaM1366TtwCEieVdv (private until shared)

## Who our users are, by the compass rings

| Ring | Compass definition | Measured |
|---|---|---|
| Power | Teaches every day, saves many lessons, invites teammates | 3 people used Cognitum on 14+ days (28, 21, 14). They make 1,957 of 4,010 agent calls (49%). Their use is hand-off, not teaching: 717 hand-off calls, 23 lessons or skills saved. 0 invites. One has not been back since 23 November. 2 of 3 use a company or own-domain address. |
| Core | Developers on two or more coding agents | 0 on two coding agents. 19 people on one named agent: Claude 9, Codex 7, Cursor 2, Gemini CLI 1. 1 person used two chat apps (ChatGPT and Claude chat). 5 unlabelled. Came back on another day: Codex 6 of 7, Claude 4 of 9, Cursor 2 of 2. |
| Adjacent now | Student developers | Not visible: 2 of 107 sign-ups use a university address (1 key, 0 agent use). The visitor question offers only individual, clinic and clinical AI. |
| Next | Chat-first students on ChatGPT or Claude Free | 2 people on chat apps. Through ChatGPT, saving failed 6 times in 13. |
| Later | Everyday people on phones | 222 visitors answered "individual": 23 signed up, 8 made a key, 7 used an agent. 62% of sign-up starts are on phones. |
| Teams | 5 to 50 person teams on several AI vendors | 79 people clicked "Book a call". Company or own-domain addresses: 6 of 13 used an agent, against 20 of 92 personal addresses. 7 added a member; 0 invites sent; invite_accepted has never fired. Clinics: 16 answered the visitor question, 1 used an agent. |

Arrival: 8 of the 26 agent users have no website visit on record; 6 of them came back in a second week, against 6 of the 18 who came through the site. They also started earlier, so part of that is time.

Hand-off as the return signal: 8 of the 12 people who came back in a second week had used the hand-off tools (recent sessions, save session summary, checkpoint), against 6 of the 14 who did not. Saving lessons made less difference: 7 of 12 against 7 of 14.

## Traffic and sources

- Weekly visitors: 10 in the week of 13 July, 1,170 in the week of 30 November.
- Since 24 November, first touch (landed / started sign-up / finished): X 879 / 86 / 9; direct or shared link 434 / 61 / 28; Google 30 / 5 / 2; LinkedIn 29 / 0 / 0. The sign-up site sends no UTM tags.
- Country of first visit (visitors / started / key / connected): US 1,626 / 43 / 2 / 3; India 361 / 27 / 9 / 3; Nigeria 73 / 14 / 8 / 5; Belgium 119 / 8 / 1 / 2; China 230 / 0 / 0 / 0. Another 11 people connected through the installer without a site visit.
- Pages, last 30 days: /cognition 1,551; lamlab.ai home 679 (leads with clinical intelligence); /pricing 293; /start 271; agent docs 114; clinical pages 121.
- Visitor question: shown 2,002, dismissed 714, answered 246 (222 individual, 16 clinic, 8 clinical AI).

## Sign-up

- Funnel since 24 November, 14-day window: 1,374 saw the page, 153 started sign-up (11%), 36 finished (24%), 19 made a key (53%), 4 connected an agent (21%), 3 saved a first memory, 2 recalled it.
- By surface (started / finished): X in-app browser 60 / 2; desktop 68 / 31; phone browser 52 / 26. 541 of 1,374 visitors arrived inside the X app.
- 57 abandoned sign-ups watched: left at "Let's connect your account" with the Google button working 34; closed setup before it 8; can't tell 8; finished but not tracked 4; bounced by a redirect 2; Google step hung 1. In the X app, 6 tapped Google and never came back.
- Phones: 110 of 177 sign-up starts. 36 picked Google on the flow the code labels "mobile waitlist". 1 person has ever clicked the browser hand-off on /start.
- Visible breaks: the sign-in widget failed to load for 40 people in 60 days; "Developer" on /pricing redirects to the landing page (8 replays); /start bounces back mid sign-up (3 replays); Google sign-in lands on the lamlab.ai home page; new accounts open a blank dashboard with 404s; the support widget returned 404 and 503; 61 people rage-clicked, 15 on an empty part of /cognition. 140 of 297 summarised replays close a setup modal or the visitor question.

## Setup and use

- Keys to first agent call (38 keys): never 28; within 10 minutes 5; 10 to 60 minutes 2; 1 to 24 hours 2; before the key 1.
- Install failures since 27 October, 17 people: agent never connected 9; "new workspace would start empty" 9; "key exists" 8; key status unavailable 5. Installs that worked, 24 people: Claude Code 12, Claude connector 7, Codex 3, Cursor 1, Gemini 1. Nobody installed on two agents.
- Agents (people / calls / median wait): Claude 9 / 108 / 1.4 s; Codex 7 / 1,133 / 2.2 s; Cursor 2 / 25 / 1.7 s; Gemini CLI 1 / 1 / 0.3 s; not labelled 24 / 2,743 / 0.9 s.
- Retention of the 26: 16 came back on another day, 12 were active in two or more weeks, 3 used it on 14 days or more, 10 on one day only.
- Tools: recent sessions 12 people / 232 calls; recall 10; save session summary 9 / 350; checkpoint 8 / 388; save skill 8; remember 6.
- Activation events: first_memory_saved 9, recall_used 11, activated 3.

## Tracking gaps

- Label the agent on every call (2,743 calls say "generic").
- Fire signup_completed every time (4 finished sign-ups had none).
- Tag shared links and the sign-up site with UTMs; add "student" and "developer" to the visitor question.
- lead_created fires on any Start click (193 people), not on a lead.
- Server events carry no country.
- Make "activated" match the compass, and fire install_stall, which has never fired.

## Six fixes, in order

1. Show it working before the account.
2. Catch the X and LinkedIn app browsers with "Open in your browser" or an email link.
3. Turn the phone into a hand-off to the laptop, and track it.
4. Let the installer reuse an existing key or workspace.
5. Fix the visible breaks, the sign-in widget and the pricing redirect first.
6. Stop opening things on arrival.

Read again two weeks after the fixes, against three numbers: X app sign-ups that finish (3% to 25%+), keys used in an agent within a day (9 of 38 to half), people who recall in a second agent (not measured to five).
