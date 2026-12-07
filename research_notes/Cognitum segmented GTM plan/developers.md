# Developer Go-to-Market for AI Developer Tools, 2025–2026 (for Cognitum), as of 7 December 2026

Research date: 2026-12-07. **Access limits for this research:** reddit.com, x.com and news.ycombinator.com were excluded by instruction. WebFetch could not reach github.blog, openuk.uk or bcg.com (the hosts are outside this session's allowed network), so no full pages were read. **Every finding below comes from web-search result summaries and snippets, not from reading the page in full.** Treat exact wording as close paraphrase unless it is in quotation marks, and check numbers against the linked page before publishing them. 17 web searches were used. Competitors, directories and memory pain are covered in the earlier landscape notes (`research_notes/Cognitum memory competitor landscape/`) and are not repeated here. Facts about Cognitum (pricing, curl|bash install, API key) come from the assignment brief.

---

## 1. Sub-segments: who has the strongest cross-tool memory pain and the shortest path to paying?

### Takeaway
On the evidence, **professional engineers at startups and small teams who already run two or more coding agents** have the strongest cross-tool pain and the shortest path to paying. Agents now start a large share of their pull requests, rate limits and credit caps push them to switch tools partway through a task, and they already pay for agents. Indie and vibe coders are the largest group and the cheapest to reach, but their money goes to platform credits and they face a free incumbent (claude-mem). Agent builders are a separate API market that Mem0 has largely taken. Open-source maintainers are a source of credibility and reach, not revenue. Nigerian and African developers are a large, fast-growing community where events and ambassadors work, but paying in dollars is hard for them.

### Cited Findings
**Professional engineers using agents (startups, small teams)**
- GitHub Octoverse 2026 (published 2026-10-28): "As of September, developers start more than 40% of pull requests with an agent". The figure was 17% in March 2026 — [GitHub Octoverse 2026](https://github.blog/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/) (search summary; page not fetched)
- Stack Overflow 2025 Developer Survey (released 2025-07-29, 49,000+ respondents; older information): 31% were using AI agents, 17% planned to and 38% did not plan to. Another summary puts daily agent use at 14% — [Stack Overflow press release](https://stackoverflow.co/company/press/archive/stack-overflow-2025-developer-survey/); [Stack Overflow blog](https://stackoverflow.blog/2025/07/29/developers-remain-willing-but-reluctant-to-use-ai-the-2025-developer-survey-results-are-here/)
- In the same survey, 69% of agent users reported higher productivity, but only 17% saw team collaboration improve — [Stack Overflow blog](https://stackoverflow.blog/2025/07/29/developers-remain-willing-but-reluctant-to-use-ai-the-2025-developer-survey-results-are-here/); [SD Times](https://sdtimes.com/softwaredev/stack-overflow-developers-trust-in-ai-outputs-is-worsening-year-over-year/)
- Distrust rose: 46% did not trust the accuracy of AI output (31% in 2024), against 33% who did trust it. Only 3% "highly trust" it. A different outlet's 29% "trust" figure could not be traced and conflicts with this — [Stack Overflow press release](https://stackoverflow.co/company/press/archive/stack-overflow-2025-developer-survey/); [The Decoder](https://the-decoder.com/developers-rely-on-ai-tools-more-than-ever-but-trust-is-slipping/)
- Rate limits interrupt professional workflows. Anthropic added weekly Claude Code caps in July 2025, saying they would affect "less than 5% of users" (older information). A 2026 Dev.to post is titled "Claude Code quota limits are breaking workflows" — [TechCrunch, 2025-07-28](https://techcrunch.com/2025/07/28/anthropic-unveils-new-rate-limits-to-curb-claude-code-power-users/); [DEV Community](https://dev.to/max_quimby/claude-code-quota-limits-are-breaking-workflows-3f6i)

**Vibe coders and indie hackers (Lovable, Bolt, Replit)**
- Lovable (July 2025, older information): $100M ARR eight months after launch, more than 2.3 million active users and 180,000 paying subscribers. That is about 8% paying, a figure the research computed and Lovable did not report — [TechCrunch, 2025-07-23](https://techcrunch.com/2025/07/23/eight-months-in-swedish-unicorn-lovable-crosses-the-100m-arr-milestone)
- Lovable said it added $100M in revenue in a single month with 146 employees (March 2026). It passed $400M ARR in February 2026 and $500M annualized revenue by June 2026, with "1 million new projects a week". One report says $600M in September 2026; this was not confirmed elsewhere — [TechCrunch, 2026-03-11](https://techcrunch.com/2026/03/11/lovable-says-it-added-100m-in-revenue-last-month-alone-with-just-146-employees/); [TechCrunch, 2026-06-09](https://techcrunch.com/2026/06/09/lovable-says-it-has-hit-500m-in-annualized-revenue-with-1-million-new-projects-a-week/); [Ecosistema Startup](https://ecosistemastartup.com/lovable-cruza-us600m-arr-y-consolida-el-vibe-coding/)
- Rival figures conflict and are older. Replit's ARR in October 2025 is given as $253M by one source and $150M by another. Bolt had about $25M ARR when it raised in January 2025 — [DemandSage](https://www.demandsage.com/lovable-statistics/); [Sacra](https://sacra.com/research/lovable-at-84m-arr-growing-36-mom/)
- One 2026 aggregator says Lovable has more than 8 million users but gives no paying count (unverified aggregator) — [DemandSage](https://www.demandsage.com/lovable-statistics/)

**Agent builders (SDK and API users)**
- Mem0 (announced 2025-10-28, older information) raised about $24M (Seed plus Series A, Series A led by Basis Set). It reported API calls rising from about 35M in Q1 2025 to 186M in Q3 2025, more than 41,000 GitHub stars and 14M Python downloads. TechCrunch gave 13M downloads — [Mem0 Series A post](https://mem0.ai/series-a); [TechCrunch](https://techcrunch.com/2025/10/28/mem0-raises-24m-from-yc-peak-xv-and-basis-set-to-build-the-memory-layer-for-ai-apps); [Entrackr](https://entrackr.com/snippets/mem0-raises-24-mn-in-series-a-round-10602602)
- Sacra reports about 30% month-over-month growth in API calls through 2025 and 80,000 registered developers on Mem0's cloud. This is secondary — [Sacra](https://sacra.com/c/mem0)

**Open-source maintainers**
- Cline paired an install milestone (5M installs) with a "$1M open source grant program" — [Cline blog](https://cline.bot/blog/5m-installs-1m-open-source-grant-program)

**Nigerian and African developers** (details in section 8)
- Nigeria has 1.77 million developers, the most in Africa, and its AI contributors tripled over three years, according to the Open Source Africa Report (March/April 2026), which cites GitHub data — [OpenUK Open Source Africa Report (PDF)](https://openuk.uk/wp-content/uploads/2026/04/Open-Source-Africa-Report.pdf) (search summary; page not fetched)
- Nigerian banks have capped international spending on naira cards, at $20/month at two large banks in 2022 (older information) and "sometimes" $500/month after spending resumed in 2025 — [TechCabal 2022](https://techcabal.com/2022/03/11/nigerian-banks-cut-dollar-spending-limit/); [TechCabal 2025](https://techcabal.com/?p=165651)

### Inferences
- **Suggested priority order for Cognitum, with reasons:**
  1. **Professional engineers in teams of 2–50 using two or more agents (Claude Code plus Codex or Cursor).** Their cross-tool pain is strongest: rate limits and credit caps (section 5) push them to switch agents partway through a task, which is exactly when a handoff that survives the switch matters. Agent-started PRs going from 17% to more than 40% in six months means more decisions an agent needs to remember. They already pay for agents, so $9.99 is a rounding error, and Teams at $199 flat is the shortest route to meaningful revenue. The 17% "team collaboration improved" figure, set against 69% personal productivity, is the gap Teams should be sold against.
  2. **Power users of Claude Code, Codex and Cursor working solo (indie hackers and freelancers).** This is the top of the funnel and the source of stars, posts and tutorials. Pain is high, but claude-mem (122k stars, free, from the earlier notes) anchors the price at $0. Expect conversion near the developer-tool median (about 5%, section 5) at best. Value them for distribution first.
  3. **Vibe coders on Lovable, Bolt and Replit.** They clearly pay (about 8% paying at Lovable in 2025), but inside closed platforms that keep their own project context, so their cross-tool pain starts only when they move to Cursor or Claude Code. A curl|bash install plus an API key is a poor fit for them. Target the moment they move ("you left Lovable; bring your decisions with you"), not the platform users themselves.
  4. **Agent builders.** This is a real but different, API-shaped market where Mem0 has scale (186M calls a quarter) and funding. Treat it as a later API segment, not the developer launch.
  5. **Open-source maintainers.** They have low willingness to pay but high leverage. A Cline-style "free Pro for maintainers" or grant program buys credibility and repositories that show Cognitum's files.
  6. **Nigerian and African developers.** This is a large, fast-growing community and an ideal pool for ambassadors and events (DevFest Lagos). Dollar-card caps make USD subscriptions fragile, so treat it as a growth and community market first and a revenue market only once local-currency payment works (section 8).

### Gaps
- No survey was found that measures how many developers use two or more coding agents. This is the key sizing number for segment 1. The Stack Overflow 2026 survey was not retrieved.
- No source on what share of Lovable or Bolt users later move to Cursor or Claude Code.
- No data on willingness to pay for memory tools specifically.

---

## 2. Developer GTM case studies with numbers: how they reached their first 1,000 developers (2020–2026)

### Takeaway
The best-documented zero-to-1,000 stories share three things. A positioning line that makes the product instantly clear (Supabase's "open source Firebase alternative"). A concentrated launch moment (a Hacker News front page, a launch week, GitHub Trending). And a founder-led follow-up while the spike is still running. The open-source agent tools (Context7, Cline, Kilo, Mem0) grew through GitHub stars and editor marketplaces, measured in tens of thousands of stars and millions of installs, but their revenue lagged that adoption.

### Cited Findings
**Supabase (2020, older information; the strongest primary source)**
- The alpha reached the top of Hacker News on 27 May 2020 and stayed on the front page for more than a day. In the following week it logged about 30,000 site visitors and more than 1,400 signups — [Supabase: Alpha Launch Postmortem](https://supabase.com/blog/alpha-launch-postmortem)
- The launch was accidental. An early GitHub follower posted it while the founders were still in alpha, and refused to take it down, calling it the official launch. Hosted databases grew roughly tenfold, passing 1,000 databases by 10 July 2020, about six weeks later — [Startup Founder Stories](https://startupfounderstories.com/stories/paul-copplestone-supabase-46k-stars); [Supabase postmortem](https://supabase.com/blog/alpha-launch-postmortem)
- Positioning did the work. "Real-time Postgres" did not land, and the same product described as "open source Firebase alternative" did — [Startup Founder Stories](https://startupfounderstories.com/stories/paul-copplestone-supabase-46k-stars); [GrowthHunt](https://www.growthhunt.ai/growth-story/supabase)
- The product was not ready for the spike: auth and functions were missing, and the infrastructure strained — [Startup Founder Stories](https://startupfounderstories.com/stories/paul-copplestone-supabase-46k-stars)
- 2026: a YC interview with Supabase's founders is titled around AI agents now deploying "a million databases a week", and a podcast summary is titled "Supabase now deploys most of the world's new databases" — [MindStudio](https://www.mindstudio.ai/blog/supabase-founding-story-interview); [BigGo summary of the YC podcast](https://finance.biggo.com/podcast/dbcfb4eee5c2fe31)

**Resend (2023–2026)**
- The first launch week shipped seven features in seven days in March 2023 (older information) — [Resend handbook: How we got here](https://www.resend.com/handbook/company/how-we-got-here)
- The first customer came through the founders' personal network (third-party account), and the launch tweet passed 1 million views (third-party claim) — [Starter Story](https://www.starterstory.com/resend-breakdown)
- 15,000 users eight months after launch — [Mintlify customer story](https://mintlify.com/customers/resend)
- 100,000 users ten months after public launch — [Resend blog](https://resend.com/blog/what-is-next-after-100-000-users)
- 0 to 1,000 paying customers in one year, then doubled in six months — [Supabase customer story: Resend](https://supabase.com/customers/resend)
- "It took us three years to reach the first 3M. The next 3M took less than six months" (6 million users post, 2026) — [Resend blog: 6 million users](https://resend.com/blog/6-million-users.md)
- Starter Story's "100,000 users in 15 months" counts from founding, while Resend's ten months counts from public launch — [Starter Story](https://www.starterstory.com/resend-breakdown); [Resend handbook](https://www.resend.com/handbook/company/how-we-got-here)

**Context7 (Upstash), the closest analogue: a free MCP server for coding agents**
- Stars: about 48,100 (2026-03-08); about 64,000–64,300 between 31 Oct and 6 Nov 2026; about 64.7k and global rank #344 on 2026-11-12, at about 484 stars a week. It reached **#1 on GitHub Trending on 30 August 2025** — [Star History](https://www.star-history.com/upstash/context7); [Enterprise DNA](https://enterprisedna.co/directories/mcp/upstash-context7); [oosmetrics](https://oosmetrics.com/repo/upstash/context7)
- MIT-licensed packages: an MCP server, a CLI, a TypeScript SDK and Vercel AI SDK tools. The README invites library authors to add a Context7 link to their own docs, so every library's docs page becomes a referral surface — [GitHub upstash/context7](https://github.com/upstash/context7); [unpkg README](https://unpkg.com/@upstash/context7-mcp@3.2.3/README.md)
- No official user count was found. One "10.1M visitors" figure is unverified — [Hashnode tag page](https://hashnode.com/tag/context7)

**Cline and Kilo Code (open-source coding agents)**
- Cline: install figures conflict. Reports range from 5M installs (one source dates it to May 2026) to "8M+ across all platforms" (company claim), against about 4.3M on the VS Code Marketplace and about 63K stars as of June 2026. It raised $32M (Seed plus Series A, Emergence leading) in 2025 — [Cline blog](https://cline.bot/blog/5m-installs-1m-open-source-grant-program); [rywalker research](https://rywalker.com/research/cline); [Sacra](https://sacra.com/c/cline)
- Sacra's headline is "Cline Monetization Lags Adoption" — [Sacra](https://sacra.com/chat/h/cb1f1f0d-2755-4f5e-8495-85418790e9ed/)
- Kilo Code raised an $8M seed in December 2025. Its company-claimed users went from more than 1.5M (March 2026) to more than 3M (June 2026) — [BusinessWire](https://www.businesswire.com/news/home/20251210195261/en); [morphllm comparison](https://www.morphllm.com/comparisons/kilo-code-vs-cline); [rywalker research](https://rywalker.com/research/kilo)

**Mem0** — see section 1 (186M API calls in Q3 2025, 41k stars, $24M).

**Cursor**
- The only source found on Cursor's first users is a non-primary 2026 "cold start playbook" blog that credits Cursor's first 10K users to three roughly equal sources and a "tightly scoped wedge" as an AI-native VS Code fork. It cites no primary data and should be treated as weak — [ReadSignal](https://www.readsignal.io/article/dev-tool-cold-start-distribution-playbook-vercel-cursor-linear)

### Inferences
- The patterns that apply to Cognitum: (1) a positioning line that makes it instantly clear, framed against something developers already know, such as "approved memory for every coding agent: claude-mem, but nothing saved until you say yes". (2) A deliberate launch spike (a Show HN-equivalent, a launch week and a GitHub Trending push on the same days). (3) A product that is actually ready for the spike, since Supabase's was not.
- Resend's numbers suggest a plausible path for a well-loved dev tool: about 15k users in 8 months and 1,000 paying in 12 months. That implies paying customers at roughly 1–7% of users over the first year, depending on which user count is used; this is arithmetic on the cited figures, not a reported rate.
- Context7 is the closest model: a free, MIT-licensed MCP client that sat at #1 on GitHub Trending and grew steadily (about 484 stars a week, late 2026) because agents call it by name. Mem0 shows that memory can be paid for through API volume. Cline shows the warning: huge install numbers do not convert to revenue on their own.

### Gaps
- No primary-source zero-to-1,000 numbers were found for Cursor, Vercel, Clerk, Neon, Warp, Raycast, Zed, Continue, Windsurf or Factory. Founder interviews (Lenny's, 20VC, Latent Space) were not retrievable within the search budget.
- No sourced data was found on YouTube creators (Theo, Fireship, AI Jason, Cole Medin, Matt Pocock): sponsorship rates, or signups attributable to a video.
- No sourced data on hackathon or template-driven acquisition for these companies.

---

## 3. Community, content and DevRel motions that work now: launch moments, agent-readable docs and "paste this to your agent"

### Takeaway
The motions with numbers behind them are launch spikes (Hacker News, launch weeks, GitHub Trending), docs-as-marketing, and a newer pattern in which the **AI agent itself is the distribution channel**: agents pick and install tools, and leading dev-tool companies now publish agent-readable Markdown versions of their pages. Little hard data exists on YouTube or creator conversion.

### Cited Findings
- Launch weeks: Resend's first launch week (March 2023) shipped seven features in seven days — [Resend handbook](https://www.resend.com/handbook/company/how-we-got-here)
- Hacker News front page: Supabase saw about 30k visitors and 1,400+ signups in seven days (2020, older information) — [Supabase postmortem](https://supabase.com/blog/alpha-launch-postmortem)
- GitHub Trending: Context7 peaked at #1 on 2025-08-30 — [Star History](https://www.star-history.com/upstash/context7)
- Docs as marketing: a docs vendor (Mintlify) publishes Resend as a customer story and cites 15,000 users eight months after launch. The search summary does not show how much growth the story credits to docs — [Mintlify customer story](https://mintlify.com/customers/resend)
- Agent-readable docs: Resend, PostHog and Cursor's forum serve `.md` versions of pages, for example [resend.com/blog/6-million-users.md](https://resend.com/blog/6-million-users.md), [resend.com/handbook/company/how-we-got-here.md](https://resend.com/handbook/company/how-we-got-here.md), [posthog.com/handbook/growth/sales/grow-an-account.md](https://posthog.com/handbook/growth/sales/grow-an-account.md) and [forum.cursor.com/t/clarifying-cursor-pro-pricing/113803.md](https://forum.cursor.com/t/clarifying-cursor-pro-pricing/113803.md). Third-party directories publish `llms.txt` files for tools, such as [everydev.ai/tools/context7/llms.txt](https://www.everydev.ai/tools/context7/llms.txt)
- Agents as the buyer: Supabase's founders describe AI agents deploying "a million databases a week" (2026) — [MindStudio](https://www.mindstudio.ai/blog/supabase-founding-story-interview). Lovable reports "1 million new projects a week" (June 2026) — [TechCrunch](https://techcrunch.com/2026/06/09/lovable-says-it-has-hit-500m-in-annualized-revenue-with-1-million-new-projects-a-week/)
- Content and community over sales: PostHog relies on word of mouth, its website and content rather than a sales team, and lets developers inside a company push for a purchase — [PostHog newsletter](https://newsletter.posthog.com/p/the-companies-that-shaped-posthog)
- Grants as DevRel: Cline announced a $1M open-source grant program alongside an install milestone — [Cline blog](https://cline.bot/blog/5m-installs-1m-open-source-grant-program)

### Inferences
- For Cognitum, "paste this to your agent" should be the main install path, not a curiosity. A page at a stable URL (for example `lamlab.ai/install.md`) that the agent reads and follows (check the key, install hooks, confirm with the user) turns the agent into the installer, and the agent's own explanation becomes the activation moment. Pair it with `llms.txt` and `.md` mirrors of every docs page, as Resend and PostHog do.
- Copy Context7's referral loop: give framework and template authors a one-line "Cognitum-ready" badge or snippet for their READMEs, plus a public skills gallery whose entries link back.
- Run one concentrated launch (Show HN-equivalent, launch week, GitHub Trending push) only once the install works first time on all four agents. Supabase's lesson is that the spike comes before the product is ready.
- Since creator-conversion data could not be found, treat YouTube as a hypothesis to test: a small paid pilot with 2–3 agentic-coding creators, measured with per-creator install links.

### Gaps
- No quantitative data on llms.txt adoption, or on how much agent-readable docs lift installs.
- No data on creator-video conversion (views to installs to paid) for any dev tool.
- No data on Discord community size against conversion for AI dev tools.

---

## 4. Open-source strategy: open core vs open client plus paid sync, licenses, stars to revenue, fork risk

### Takeaway
The successful AI dev-tool pattern in 2025–2026 is a **permissively licensed client (MIT or Apache) with a paid hosted service** (Context7, Mem0). Companies that need protection from cloud clones have moved to **Fair Source (FSL)**, which delays the open-source release (Sentry, Sourcebot). Stars do not turn into revenue on their own: Cline's adoption ran well ahead of its monetization, and Kilo grew out of a fork chain. Fork risk is real, but a fork without the hosted service gets the code and not the network.

### Cited Findings
- Context7's packages (MCP server, CLI, SDK) are MIT-licensed while Upstash runs the service — [GitHub upstash/context7](https://github.com/upstash/context7); [awesome.ecosyste.ms](https://awesome.ecosyste.ms/projects/github.com%2Fupstash%2Fcontext7)
- Mem0 is open source (41k+ stars) with a hosted platform whose revenue is tied to API-call volume (Sacra, secondary) — [Entrackr](https://entrackr.com/snippets/mem0-raises-24-mn-in-series-a-round-10602602); [Sacra](https://sacra.com/c/mem0)
- Fair Source: Sentry created the category. The Functional Source License (FSL) is the main license, and Keygen's Fair Core License and the BSL also qualify. Sentry says "the delayed publication requirement is a key differentiator of Fair Source from Open Core" — [Sentry blog: Sentry is now Fair Source](https://blog.sentry.io/sentry-is-now-fair-source); [Sentry blog: Fair source in the AI age](https://blog.sentry.io/fair-source-software-in-the-ai-age); [TechCrunch, 2024-09-22 (older)](https://techcrunch.com/2024/09/22/some-startups-are-going-fair-source-to-avoid-the-pitfalls-of-open-source-licensing/)
- Sourcebot moved its core from MIT to FSL (v4.5.3, July 2025) and said developers' rights to use, modify and redistribute it as a developer tool do not change — [Sourcebot blog](https://sourcebot.dev/blog/fair-source)
- Sentry reports more than 100,000 cloud customers and $100M in annual revenue (company claim; no isolated effect of the license; the search summary did not say which of Sentry's two fair-source posts carries the figure) — [Sentry blog: Fair source in the AI age](https://blog.sentry.io/fair-source-software-in-the-ai-age); [Sentry blog: Sentry is now Fair Source](https://blog.sentry.io/sentry-is-now-fair-source)
- GitHub's analysis of open-core economics: "the developer that grabs the free and open product today is (or works for) tomorrow's paying customer", but cloud vendors can take over the user relationship — [GitHub Blog](https://github.blog/open-source/whats-up-with-these-new-not-open-source-licenses)
- Fork chain: Kilo Code descends from Cline via Roo Code. Roo Code shut down in May 2026 and recommended its users go back to Cline (secondary sources). One analysis says GitLab holds a right of first refusal on acquiring Kilo through August 2026 — [morphllm](https://www.morphllm.com/comparisons/kilo-code-vs-cline); [rywalker research](https://rywalker.com/research/kilo); [DEV Community (Kilo)](https://dev.to/kilocode/was-cline-just-acqui-hired-by-openai-37pm)
- "Cline Monetization Lags Adoption" — [Sacra](https://sacra.com/chat/h/cb1f1f0d-2755-4f5e-8495-85418790e9ed/)
- Opinion, not measured: keep core workflows permissive and put hosting, metering and SSO behind a paid perimeter — [Level Up Coding](https://levelup.gitconnected.com/how-open-source-projects-make-millions-arr-ff86dc377e66)

### Inferences
- **Recommended for Cognitum:** open the client side under MIT or Apache-2.0: the installer, the hooks for each agent, the MCP server shim and the SKILL.md and handoff file formats. Keep the approval queue, cross-device and cross-tool sync, skill outcome scoring and team review hosted and paid. This answers the curl|bash trust question (the installer can be read), lets Cognitum appear in star rankings next to claude-mem, and puts the moat where forks cannot follow: shared, approved team state and measured skill outcomes.
- If a self-hostable server is ever released, use FSL (it becomes Apache or MIT after two years) to block a hosted clone while staying credible with developers, following Sentry and Sourcebot.
- Do not measure the open-source effort by stars. Measure stars to installs to "memory used from two or more tools" to paid. Cline shows stars and installs can grow far ahead of revenue.
- The free-competitor risk is claude-mem (122k stars, from the earlier notes). Do not compete on capture. Compete on approval, team review and measured skill outcomes, which a local-only plugin structurally lacks.

### Gaps
- No published data was found on star-to-paid conversion for any open-source dev tool.
- Not checked this session: which parts of Context7 (for example the backend and crawler) are closed source.

---

## 5. Activation, conversion and pricing benchmarks; usage vs seat pricing; the credit backlash

### Takeaway
Freemium SaaS converts at a **median of about 8%** (January 2026 report). Developer-focused products convert at about **half the rate of non-developer ones** (older Lenny's data, about 5% median for trials). Requiring a card for a trial raises conversion sharply (about 30%). In 2025–2026 developers punished opaque credit and usage changes (Cursor in June–July 2025, Claude Code's weekly limits from July 2025 onward). That makes Cognitum's flat, predictable pricing an asset, provided the free-tier meter (25 new skills a month) does not feel like a credit cap.

### Cited Findings
**Conversion benchmarks**
- ChartMogul, Growth Unhinged and ProductLed's January 2026 report: median free-to-paid conversion is 8% across all products, and free trials that require a credit card convert at 30%, more than five times those that do not — [Growth Unhinged: free-to-paid conversion report](https://growthunhinged.com/p/free-to-paid-conversion-report); [ChartMogul Conversion Report](https://chartmogul.com/reports/saas-conversion-report/)
- Lenny's Newsletter (undated, treat as older): developer-focused companies had a **median trial conversion of 5%, about half the rate** of companies that do not sell to developers — [Lenny's Newsletter: Free trial conversion guide](https://www.lennysnewsletter.com/p/free-trial-conversion-guide); see also [What is a good free-to-paid conversion rate](https://www.lennysnewsletter.com/p/what-is-a-good-free-to-paid-conversion)
- Category trial-to-paid averages (Userpilot summary of the same report): CRM 29%, cybersecurity 21.9%, enterprise software 18.6%. No developer-tools line was given, and Userpilot says these benchmarks are "very far from being perfect studies" — [Userpilot](https://userpilot.com/blog/free-trial-conversion-rate/)
- Lovable has about 8% of active users paying (180k of 2.3M, July 2025; computed by the research) — [TechCrunch](https://techcrunch.com/2025/07/23/eight-months-in-swedish-unicorn-lovable-crosses-the-100m-arr-milestone)
- Sentry is about 70% self-serve revenue, with about $128M ARR and 50,000 paying customers in 2023 (secondary, older) — [Sacra](https://sacra.com/chat/h/4fc883f3-4f5e-4ec8-9698-d1d2915daf12/)

**The credit and usage backlash**
- Cursor (June–July 2025, older): moved Pro from request limits to usage-based pricing, with unlimited Tab and Auto plus $20 of frontier-model usage at API rates. Users were hit with surprise charges. Cursor apologized ("missed the mark") and refunded unexpected charges from 16 June to 4 July 2025 — [Cursor blog: June 2025 pricing](https://cursor.com/blog/june-2025-pricing); [TechCrunch, 2025-07-07](https://techcrunch.com/2025/07/07/cursor-apologizes-for-unclear-pricing-changes-that-upset-users/); [Simon Willison](https://simonwillison.net/2025/Jul/5/cursor-clarifying-our-pricing); [HackerNoon](https://hackernoon.com/cursors-credit-based-plans-leave-developers-puzzled-frustrated)
- One later source says Cursor's business was not visibly hurt by the backlash — [GCN](https://gcn.com/coding-startup-closed-billion-round-valuing/22374/)
- Claude Code (July 2025 onward): weekly caps were added for subscribers running it "24/7". Futurism reported a user "melt down", and LeadDev criticized cuts made "without any prior communication". In 2026: a report that the prompt-cache TTL went back to 5 minutes around 6 March 2026; limits "doubled" on 6 May 2026; and an August 2026 "permanent 25% increase" that BleepingComputer reports works out to a 17% reduction against then-current limits. **These 2026 figures conflict and come from secondary sources** — [TechCrunch](https://techcrunch.com/2025/07/28/anthropic-unveils-new-rate-limits-to-curb-claude-code-power-users/); [Futurism](https://futurism.com/anthropic-users-melt-down-usage); [LeadDev](https://leaddev.com/?p=27817); [DEV Community](https://dev.to/max_quimby/claude-code-quota-limits-are-breaking-workflows-3f6i); [Level Up Coding](https://levelup.gitconnected.com/anthropic-doubles-claude-code-limits-after-cuts-0fd5c2ddca46); [BleepingComputer](https://bleepingcomputer.com/news/artificial-intelligence/anthropic-is-cutting-claude-codes-current-weekly-limits-by-17-percent); [Android Headlines, Aug 2026](https://www.androidheadlines.com/2026/08/anthropic-claude-code-weekly-limits-update.html)
- Tessl: caps frustrate power users but "sidestep the unpredictability" of token-metered or effort-based pricing. LeadDev: power users were hit hardest by Cursor's and Replit's usage-based models — [Tessl](https://tessl.io/blog/why-claude-code-is-capping-power-users-and-what-it-means/); [LeadDev](https://leaddev.com/?p=27817)
- PostHog's usage-based (not seat-based) pricing is credited with letting engineers start on their own and spread inside companies (secondary) — [Sacra](https://sacra.com/chat/h/2543e6a9-1029-4fbf-96a1-33c73bc6ff1f)

### Inferences
- **Benchmarks for Cognitum to plan against:** assume 2–5% free-to-Pro among activated developers (the developer median sits below the 8% all-SaaS median). Report conversion on *activated* users (memory used from two or more tools), not on signups. A card-required 14-day Teams trial could plausibly reach the 20–30% range that card-required trials reach, but that is an assumption to test.
- **Time-to-first-value target (inference; no benchmark found):** the user should see one approved decision recalled in a second agent within the first session, ideally under 10 minutes from install. This fits the "memory used from two or more tools" north-star metric in the earlier report.
- **Pricing message:** "Flat price. No credits. Your agent never stops mid-task because of us." Rate-limit pain also creates a feature: when Claude Code hits its weekly cap, the Cognitum handoff lets Codex or Cursor carry on. Market that directly.
- **Free-tier meter:** "25 new skills a month" meters creation, not recall, so it never interrupts a session. Keep it that way. Do not meter recalls or tokens, or Cognitum inherits the credit backlash.
- **Teams at $199 flat for 5+:** this contrasts with per-seat agent pricing and is easy to approve on a card. It risks underpricing teams of 20–50. Consider "$199 flat up to 10, then per-seat" (inference).

### Gaps
- No 2025–2026 benchmark specific to developer tools was found. Growth Unhinged's full report is paywalled, and OpenView stopped publishing after 2023 (not verified this session).
- No Stripe or Kyle Poyar data on seat vs usage pricing mix in AI dev tools for 2026 was retrieved.
- No published time-to-first-value benchmarks for developer tools.

---

## 6. Security and trust requirements for a memory tool

### Takeaway
Developers are split on curl|bash: the critics call it running unreviewed code, the defenders say it is no worse than cloning and building. The accepted mitigations are a readable script, download-then-run, a wrapper function against partial execution, and pinned or signed releases. Trust in AI output is falling (46% distrust), and Claude Code itself gates external imports behind an approval dialog. That supports Cognitum's approval-first model, but no sourced data was found on OAuth vs API keys, SOC 2 expectations for small vendors, or secret scrubbing.

### Cited Findings
- Critics: curl|bash means "executing unreviewed code with your user privileges", and a server can detect piping and serve different content — [Sysdig: Friends don't let friends curl | bash](https://sysdig.com/blog/friends-dont-let-friends-curl-bash); [Kicksecure wiki: curl bash pipe](https://www.kicksecure.com/wiki/Dev/curl_bash_pipe); [tferdinand.net](https://tferdinand.net/en/why-curl-bash-is-a-dangerous-bad-habit/); [docs.rs: scurl](https://docs.rs/crate/scurl/0.3.4)
- Defenders: there is "no fundamental difference" between `curl | sh` and cloning and building from source. Any web install comes down to trusting TLS, the vendor and its infrastructure — [arp242: curl to sh](https://arp242.net/curl-to-sh.html); [Atomic Object: The Security Spectrum of curl | sh](https://spin.atomicobject.com/security-spectrum-curl-sh/); [Medium: curl | bash, a victimless crime?](https://medium.com/@ewindisch/curl-bash-a-victimless-crime-d6676eb607c9)
- Mitigations: wrap the script in a function to prevent partial execution; downloading to disk first leaves an artifact that can be reviewed; tools such as scurl run AI-assisted review before executing — [DEV Community: trustworthy curl pipe bash workflow](https://dev.to/operous/how-to-build-a-trustworthy-curl-pipe-bash-workflow-4bb); [Atomic Object](https://spin.atomicobject.com/security-spectrum-curl-sh/); [docs.rs: scurl](https://docs.rs/crate/scurl/0.3.4)
- Agentic supply-chain security is an active research area — [KTH CHAINS project](https://chains.proj.kth.se/agentic-supply-chain-security.html)
- Developer trust in AI output fell to 33% trusting against 46% distrusting (2025) — [Stack Overflow press release](https://stackoverflow.co/company/press/archive/stack-overflow-2025-developer-survey/)
- Claude Code shows an approval dialog the first time it meets external imports, "to protect you from files other people commit to a shared project" (fetched in earlier research) — [Claude Code docs: memory](https://code.claude.com/docs/en/memory)

### Inferences
- **Minimum trust kit for Cognitum (inference):** (1) publish the installer source on GitHub and give a two-step alternative (`curl -o install.sh`, read it, then run it), plus Homebrew/npm/uv and plugin-marketplace installs; (2) wrap the script in a function, pin versions and publish checksums or signatures; (3) a clear "what it touches" list (hook files, config paths); (4) a one-command uninstall; (5) client-side secret scrubbing before anything leaves the machine, shown in the approval card; (6) OAuth or device-code login so a long-lived API key never sits in shell history, keeping keys for CI; (7) a public security page and a SOC 2 roadmap before selling Teams to companies with a security reviewer.
- "Nothing saved until you say yes" is itself a security feature against memory poisoning from untrusted files. Claude Code's own import approval dialog shows the platform treats this as a real threat.

### Gaps
- No sourced data on developer preference for OAuth vs API keys for MCP servers, or on SOC 2 expectations of small developer-tool vendors.
- No sourced incidents of memory poisoning or secrets leaking through a coding-agent memory tool.

---

## 7. Bottom-up expansion: from one developer to a team

### Takeaway
PostHog, Sentry and Linear expanded the same way. One developer adopts for free. The tool is used in a shared place (a codebase, a Slack channel, an SDK). Then the team or organization buys for the features individuals don't need (SSO, admin, shared settings). Expansion runs both deeper within a team and across into new teams. Usage-based or flat pricing makes the first step easier than per-seat. Primary data on invite mechanics and seat growth was not found.

### Cited Findings
- PostHog: developers inside a company push for the purchase. Bottom-up adoption pays off through enterprise features that free users don't need. The motion is to get in first and then cross-sell, through word of mouth, the website and content rather than sales — [PostHog newsletter: The companies that shaped PostHog](https://newsletter.posthog.com/p/the-companies-that-shaped-posthog)
- PostHog's handbook says accounts grow in two directions: deeper within a team and broader into new teams — [PostHog handbook: Playbook for growing accounts](https://posthog.com/handbook/growth/sales/grow-an-account)
- Sentry: a developer drops the SDK into an app, and then other teams in the company adopt the same workflow. About 70% of revenue is self-serve (secondary, 2023 data) — [Sacra](https://sacra.com/chat/h/4fc883f3-4f5e-4ec8-9698-d1d2915daf12/)
- Linear: a team can start free, connect Slack and GitHub and track work at once. Letting people without a Linear account file requests from Slack and email widens the seat base and speeds expansion (secondary) — [Sacra](https://sacra.com/chat/h/f9fd4b6e-1d42-44fa-9e34-b5e612c2d92a/)
- PostHog's usage-based pricing let engineers start alone and spread (secondary) — [Sacra](https://sacra.com/chat/h/2543e6a9-1029-4fbf-96a1-33c73bc6ff1f)
- Agents already work at team scope in the repository: more than 40% of PRs were started by an agent as of September 2026 — [GitHub Octoverse 2026](https://github.blog/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/)

### Inferences
- **Cognitum's expansion loop (inference):** (1) one developer approves decisions and skills. (2) Cognitum writes a small, committed pointer file into the repo (for example `.cognitum/README` or an AGENTS.md section saying "this repo's decisions live in Cognitum; run X to load them"), so every teammate's agent sees it on clone. This is the SDK-in-the-codebase move Sentry used. (3) A teammate's agent asks "load team decisions?", which leads to a one-click join. (4) Approving a decision for the team needs a reviewer, which pulls in a lead. (5) Teams adds SSO, a shared approval queue, audit, and a GitHub org install that seeds a workspace per repo.
- Like Linear's Slack and email requests, let non-users approve or reject a proposed team memory from Slack or a GitHub PR comment, so approvers don't need a seat.
- The trigger to sell Teams should be a usage signal: three or more developers in one repo or organization using personal Cognitum. That is PostHog's "get in first, then cross-sell".

### Gaps
- No primary data on invite-loop conversion, viral coefficients or time from first user to team plan for Linear, Sentry, PostHog or Graphite.
- Nothing retrieved on Graphite's expansion motion.

---

## 8. The African (especially Nigerian) developer ecosystem

### Takeaway
Africa is the fastest-growing developer region by rate: about 21% a year from 2019 to 2024 per BCG, and the Africa and Middle East region added 3.4M GitHub developers in 2024–2025. Nigeria is the largest African developer base at about 1.77M. Its community runs on large, paid-ticket Google Developer Group events (DevFest Lagos, more than 4,000 attendees in 2023). The main barrier for any USD-priced dev tool is payment: naira cards have had international caps as low as $20/month (2022) and "sometimes" $500/month (2025), and FX moves raise the naira cost of a fixed dollar price.

### Cited Findings
**Size and growth**
- Africa's developer population grew about 21% a year from 2019 to 2024, the fastest of the five continents. Nigeria has fewer developers per 1,000 people than Kenya — [BCG: Develop the Developers, 2026](https://www.bcg.com/publications/2026/develop-the-developers-a-strategic-priority-for-africa) (search summary; page not fetched)
- The Africa and Middle East region added 3.4 million GitHub developers between 2024 and 2025. Nigeria leads Africa with 1.77 million developers, and its AI contributors tripled over three years — [OpenUK Open Source Africa Report (PDF), 2026](https://openuk.uk/wp-content/uploads/2026/04/Open-Source-Africa-Report.pdf) (citing Octoverse; search summary)
- Octoverse 2025 (older): more than 36M new developers joined GitHub in a year, "a new developer joins GitHub every second". The regional breakdown cites about 6.5 a minute from Africa and the Middle East — [GitHub Octoverse 2025](https://github.blog/news-insights/octoverse/octoverse-a-new-developer-joins-github-every-second-as-ai-leads-typescript-to-1/)
- Octoverse 2026 lists Kenya, Nigeria and South Africa as fast-growing African communities (fintech, agritech, coding bootcamps) but gives no Nigeria growth figure. India has about 32M developers against the US's 38.3M — [GitHub Octoverse 2026](https://github.blog/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/); [Digit](https://www.digit.in/features/general/github-octoverse-2026-india-is-the-second-largest-developer-hub-and-growing-faster-than-the-us.html)
- GitHub and WIPO commit data: Sub-Saharan Africa is at more than five times its 2019 level, driven by Nigeria, Kenya and South Africa — [WIPO Global Innovation Index blog, 2026](https://www.wipo.int/en/web/global-innovation-index/w/blogs/2026/software-collaboration-hits-5-billion-github-commits)
- GitHub's 2018 spotlight named Nigeria the fourth fastest-growing community (1.6x contributors year on year). This is **2018 data, not current** — [GitHub Blog, 2018](https://github.blog/news-insights/the-library/regional-spotlight-nigeria/)

**Communities and events**
- DevFest Lagos 2025 ran 18–22 November 2025 over five days, with workshops, breakout sessions and panels. Tickets were ₦7,000 a day, and the free food of earlier years was dropped — [GDG Lagos event page](https://gdg.community.dev/events/details/google-gdg-lagos-presents-devfest-lagos-2025-1/); [Pulse Nigeria](https://www.pulse.ng/story/i-went-to-devfest-lagos-2025-2025112509273664085)
- Organizers say DevFest Lagos has reached more than 30,000 people since it began (cumulative) — [GDG Lagos event page](https://gdg.community.dev/events/details/google-gdg-lagos-presents-devfest-lagos-2025-1/)
- DevFest Lagos 2023 drew more than 4,000 developers, engineers and tech professionals (older) — [Vanguard](https://www.vanguardngr.com/?p=2679077)
- Smaller satellite DevFests also run in the Lagos area (for example GDG Ajah in 2025 and 2026) — [GDG Ajah DevFest 2025](https://gdg.community.dev/events/details/google-gdg-ajah-presents-devfest-ajah-2025/); [GDG Ajah DevFest 2026](https://gdg.community.dev/events/details/google-gdg-ajah-presents-devfest-ajah-2026/)
- Google's DevFest page lists Lagos among its largest editions with the number 5,662, but does not say what the number measures — [Google Developers: DevFest](https://developers.google.com/community/devfest?hl=fr)

**Payments**
- 2022 (older): at least two of Nigeria's largest banks cut international naira-card spending to $20 a month — [TechCabal, 2022-03-11](https://techcabal.com/2022/03/11/nigerian-banks-cut-dollar-spending-limit/)
- 2025: banks resumed international spending on naira cards, "sometimes capped at $500 per month" — [TechCabal](https://techcabal.com/?p=165651)
- Developers report declined payments for AWS and DigitalOcean. A subscription can fail in its second month when a bank restricts dollar transactions — [DEV Community](https://dev.to/klaus139/unable-to-pay-for-aws-services-2ke7); [Dominus Kelvin blog: Subscriptions might kill your SaaS](https://dominuskelvin.pages.dev/blog/subscriptions-might-kill-your-saas)
- Virtual dollar cards are the usual workaround, with fees and limits that vary by provider (sources conflict) — [Grey](https://grey.co/blog/virtual-dollar-card-nigeria); [Legit.ng](https://www.legit.ng/business-economy/technology/1738396-how-nigerians-pay-international-subscriptions-a-physical-dollar-card/)
- FX: the naira cost of a fixed dollar price rises as the naira depreciates (a vendor guide's example is $10 going from ₦15,000 to ₦20,000) — [Techpoint](https://techpoint.africa/?p=262072); [vendor guide](https://payment-solution-guide-for-nigerian.vercel.app/)
- Apple switched Nigerian App Store and Apple Music pricing to naira in 2016. This is old and the only local-currency pricing example found — [Quartz, 2016](https://qz.com/africa/854074/apple-will-start-charging-nigerians-in-naira-for-services-like-itunes-and-apple-music)

### Inferences
- **Playbook for Nigeria and Africa (inference):** (1) sponsor or run workshops at DevFest Lagos and the satellite DevFests (late November each year) and Google I/O Extended (mid-year), with a hands-on "give your coding agent a memory" session that ends in a working install; (2) run a campus and GDG ambassador program with free Pro for active ambassadors; (3) price in naira through a local processor (for example Paystack or Flutterwave; not verified this session) with annual or quarterly billing to reduce repeated card failures, and consider a PPP-adjusted Pro price; (4) treat the region mainly as a source of active users, templates and skills content in 2027, with revenue later.
- Because LamLab is an African-founded or Africa-adjacent brand (not verified; check with the founders), "built in Lagos" could be a real community asset at DevFest. Only use it if it is true.

### Gaps
- No primary Google, Accenture or Briter "Africa Developer Ecosystem" report figures were retrieved this session.
- Nothing retrieved on Developers Circles, DevCareer, Forloop or Tech Nation-style programs (status, size, partnership terms).
- No sourced examples of what US or EU dev tools (for example Vercel, Supabase, Paystack partnerships, GitHub Education) specifically did to win African developers.
- No sourced data on AI coding agent adoption or willingness to pay among Nigerian developers.
