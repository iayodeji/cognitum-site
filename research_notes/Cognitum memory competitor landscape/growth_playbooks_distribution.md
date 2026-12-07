# Growth playbooks and distribution openings for an AI memory / MCP tool (as of 7 December 2026)

Research notes for the Cognitum (LamLab) strategy report. Research date: 2026-12-07. Method: web search plus direct fetches of official docs where the network allowed. Limits on this run: the session's network blocked direct fetches of dev.to, developers.openai.com, learn.chatgpt.com, lennysnewsletter.com, growthunhinged.com, techcrunch.com and geminicli.com; stripe.com was rate-limited; and the shared web-search budget ran out before Raycast, Arc, Lovable's badge, Granola's sharing loop, cloud-credit programs and Africa hackathons could be searched. Where a claim comes only from a search-result summary of a page I could not open, I say so. Interpretation is kept under "Inferences".

---

## 1. Case studies: how Cursor, Perplexity, Lovable, Bolt, Granola, Supabase, Mem0, Supermemory, Context7, Notion, Superhuman, Cluely and Manus grew

### Takeaway
None of the 2024–2026 breakouts relied mainly on paid ads. The repeatable patterns were: (a) a product people talk about (Cursor, Granola); (b) one well-timed launch post or demo video that drives a waitlist or signups (Bolt, Manus, Supermemory); (c) generous free use plus hackathons and credits (Lovable, Supabase); (d) being built into other fast-growing tools so their growth becomes yours (Supabase inside Bolt and Lovable; Context7 inside every coding agent); and (e) open-source stars plus one-command installs (Mem0, Supermemory, Context7). Controversy and "ragebait" (Cluely) brought huge view counts but weak conversion, and the founder later admitted lying about revenue.

### Cited Findings

**Cursor (Anysphere), word of mouth among developers**
- Sacra estimated Cursor reached $100M ARR in about 12 months, by the end of 2024. That is a third-party estimate, not a company disclosure — [Sacra](https://sacra.com/research/cursor-at-100m-arr/). Dealroom says Anysphere reported passing $100M ARR in January 2025 — [Dealroom](https://dealroom.co/news/56490-cursor-reaches-300m-arr-tripling-in-just-four-months/).
- Sacra says Cursor then doubled from $100M to $200M ARR in about three months while it started building a sales team and enterprise licensing — [Sacra](https://sacra.com/research/cursor-at-100m-arr/).
- Coverage credits growth to word of mouth with essentially no marketing. Co-founder Michael Truell is quoted as saying the team "lived like monks" in 2023 and focused on the product. I took that attribution from a search summary of this article — [AOL / "Forget the marketing playbook"](https://www.aol.com/forget-marketing-playbook-ceo-behind-045129857.html); see also [TechCrunch, Dec 2024](https://techcrunch.com/2024/12/19/in-just-4-months-ai-coding-assistant-cursor-raised-another-100m-at-a-2-5b-valuation-led-by-thrive-sources-say).
- A widely repeated "36% freemium conversion" figure for Cursor comes from a single blog post. I could not verify it, so do not use it — [Indie Hackers summary](https://www.indiehackers.com/post/cursor-s-growth-0-100m-arr-in-12-months-928f81135d).
- Pricing misstep: on 16 June 2025 Cursor moved its $20 Pro plan from request limits to compute limits. Users got surprise bills, and Cursor apologized ("not communicated clearly. That's our mistake, and we're sorry") and refunded unexpected usage between 16 June and 4 July 2025 — [Cursor blog](https://cursor.com/en/blog/june-2025-pricing); [TechCrunch](https://techcrunch.com/2025/07/07/cursor-apologizes-for-unclear-pricing-changes-that-upset-users/); [Simon Willison](https://simonwillison.net/2025/Jul/5/cursor-clarifying-our-pricing).

**Bolt.new (StackBlitz), one launch tweet from a company near shutdown**
- Bolt.new launched on 3 October 2024 "with a single tweet," after StackBlitz had stalled at $0.7M ARR and was weeks from shutting down. It reached $4M ARR in four weeks, $20M in three months and $40M in five months, with fewer than 20 people at launch — [Growth Unhinged](https://www.growthunhinged.com/p/boltnew-growth-journey). This comes from a search summary; the page was not fetchable.
- Lenny's Newsletter describes the same run as $0 to $40M ARR and 1M monthly active users in about five months — [Lenny's Newsletter](https://lennysnewsletter.com/p/inside-bolt-eric-simons).
- Sacra's estimates of when Bolt hit $40M differ (February vs March 2025) — [Sacra](https://sacra.com/research/bolt-new-at-40m-arr/).

**Lovable: free product, hackathons and credits, everyone posting, frequent pricing changes**
- Lenny's Newsletter (2026) summarizes Elena Verna's playbook as giving the product away for free being "their most powerful growth strategy," and "minimum lovable product" as the new bar — [Lenny's Newsletter](https://www.lennysnewsletter.com/p/the-new-ai-growth-playbook-for-2026-elena-verna). From a search summary; the page was not fetchable.
- Secondary LinkedIn recaps of the same talk say Lovable funds hackathons, sponsors events and hands out free credits, treating that spend as marketing that compounds through word of mouth. They also say Lovable runs an internal channel where staff amplify each other's posts ("Every person at the company should be a growth vehicle in some capacity"), and that funnel optimization drives only about 5% of growth. These are unverified recaps — [LinkedIn recap](https://in.linkedin.com/in/zakir-ks).
- Stripe's Sessions 2026 talk says Lovable changed its pricing ten times in one year and reached $400M ARR, up from $40M a year earlier — [Stripe Sessions 2026](https://stripe.com/sessions/2026/how-lovable-turned-pricing). Lenny's lists "$200M ARR in one year," so the figures conflict by date — [Lenny's](https://www.lennysnewsletter.com/p/the-new-ai-growth-playbook-for-2026-elena-verna).
- Stripe's customer story says Lovable replaced seats with credit consumption and added annual plans, credit rollovers and top-ups. After "investing hundreds of millions of dollars on the freemium tier over the last 12 months," Lovable sees "double-digit conversion rates" from free users. A newsletter partnership that gives paid subscribers free access has converted at more than 40% — [Stripe customer story](https://stripe.com/en-br/customers/lovable-elena-verna). From a search summary; the direct fetch was rate-limited.

**Supabase: become the default backend inside other people's AI builders, plus launch weeks and hackathons**
- Supabase calls itself the default backend for AI builders such as Lovable, Bolt and Tempo, and says it wants more of them to integrate — [Supabase Launch Week 14](https://supabase.com/launch-week/14).
- In a Product Hunt AMA, CEO Paul Copplestone said traffic doubled in roughly two months after Bolt and Lovable launched. He described a halo effect: people hear of Supabase through those builders and then sign up directly — [Product Hunt AMA](https://www.producthunt.com/p/supabase/ama-w-supabase-ceo); also [Evil Martians podcast](https://evilmartians.com/events/podcast-paul-copplestone-supabase).
- Each launch week comes with an async hackathon. The Launch Week 15 winners included projects built with Lovable and Cursor — [Supabase LW15 winners](https://supabase.com/blog/lw15-hackathon-winners); [Supabase for Hackathons](https://supabase.com/solutions/hackathon).

**Mem0: open source, then cloud API**
- At its October 2025 Series A ($24M in combined seed and A; led by Basis Set, with Peak XV, Kindred, GitHub Fund and YC), coverage cited about 41k GitHub stars and 13–14M downloads. API calls grew from about 35M in Q1 2025 to 186M in Q3 2025 — [TechCrunch](https://techcrunch.com/2025/10/28/mem0-raises-24m-from-yc-peak-xv-and-basis-set-to-build-the-memory-layer-for-ai-apps); [Mem0](https://mem0.ai/series-a). Sacra reports 80,000 registered developers — [Sacra](https://sacra.com/c/mem0).
- Consumer wedge: Mem0's OpenMemory Chrome extension (Product Hunt launch 3 July 2025) added memory to ChatGPT, Claude and Perplexity in the browser. Its store listing describes one-click import of ChatGPT's native memories — [Mem0 blog](https://mem0.ai/blog/introducing-the-openmemory-chrome-extension); [Chrome Web Store](https://chromewebstore.google.com/detail/openmemory/onihkkbipkfeijkadecaafbgagkhglop). A competitor says Mem0 archived the extension in March 2026. That is unconfirmed by a primary source — [MemoryPlugin](https://www.memoryplugin.com/alternatives/openmemory).

**Supermemory: open-source consumer app, a "universal memory MCP," then an API**
- Supermemory started in summer 2024 as an open-source "second brain" consumer app. It reached more than 50,000 users and 10,000 GitHub stars and was "one of the fastest growing OSS projects in 2024." Teams then asked for paid help setting it up, which led the company to open the infrastructure as an API. Named customers include Cluely and Composio — [Supermemory blog](https://supermemory.ai/blog/supermemory-raises-3-million-and-building-the-best-memory-engine-for-llms).
- The Universal Memory MCP launched on Product Hunt (listed 18 April 2025). It was pitched as a one-command install with "no logins or paywall," and the founder reported about 500k impressions and #2 on Product Hunt — [Product Hunt](https://www.producthunt.com/p/supermemory/universal-memory-mcp); [Supermemory blog](https://supermemory.ai/blog/the-ux-and-technicalities-of-awesome-mcps/). The two sources give inconsistent launch dates.
- The seed round (October 2025) is reported as $2.6M (TechCrunch) or $3M (company), with angels including Google and Cloudflare executives — [TechCrunch](https://techcrunch.com/2025/10/06/a-19-year-old-nabs-backing-from-google-execs-for-his-ai-memory-startup-supermemory/). A June 2026 podcast description says the project is past 26k stars and 1M+ SDK downloads (secondary) — [Solo Founders podcast](https://podcastaddict.com/solo-founders/episode/226494652). The company has since discontinued its consumer products while the MCP and plugins continue — [Supermemory update](https://supermemory.ai/blog/an-update-to-supermemory).

**Context7 (Upstash): be the tool agents call by default**
- On 7 December 2026 the repo shows 66.0k stars and 3.3k forks. It offers a one-line `npx ctx7 setup` (OAuth, auto-generated API key, installs a skill), "Add to" buttons for Claude, ChatGPT, Cursor and VS Code, and manual setup for "30+ clients" — [GitHub upstash/context7](https://github.com/upstash/context7).
- The README tells users to add a standing rule so the agent calls Context7 without being asked ("Always use Context7 when I need library/API documentation... without me having to explicitly ask"). `ctx7 setup` installs a skill that triggers Context7 automatically on library questions — [GitHub upstash/context7](https://github.com/upstash/context7).
- Star history: about 48.9k in March 2026 — [skila directory](https://repos.skila.ai/servers/context7); +8.9k stars (+24.2%) in the 96 days to February 2026 — [oosmetrics](https://oosmetrics.com/repo/upstash/context7).
- A secondary report says the free tier was cut in January 2026 from about 6,000 to 1,000 requests per month (unconfirmed by Upstash) — [DEV/ChatForest](https://dev.to/grove_chatforest/context7-mcp-server-real-time-library-docs-for-ai-coding-agents-40k3).

**Granola: spread through investor and executive networks**
- Early users often heard about Granola from their investors or peers and then passed it to their teams — [TechCrunch, Oct 2024](https://techcrunch.com/2024/10/23/vcs-love-using-the-ai-meeting-notepad-granola-so-they-gave-it-20m); [Sacra](https://sacra.com/c/granola/). A "10% weekly user growth since launch" figure appeared in a search summary of this coverage; I could not pin it to a primary quote.
- Funding: $43M at a $250M valuation in May 2025 — [TechCrunch](https://techcrunch.com/2025/05/14/ai-note-taking-app-granola-raises-43m-at-250m-valuation-launches-collaborative-features); about $1.5B valuation in March 2026 — [Entrepreneur](https://www.entrepreneur.com/business-news/granola-zoom-and-google-competitor-hit-1-5-billion).

**Perplexity: student verification, referral months and campus thresholds**
- Students verify through SheerID — [VentureBeat](https://venturebeat.com/ai/perplexity-offers-free-ai-tools-to-students-worldwide-in-partnership-with-sheerid). A verified student earns one free month of Pro per referred student, capped at 24 months — [Perplexity help](https://help.perplexity.supply/en/articles/11115061-student-referral-program). End dates conflict (May 2025 on the help page vs May 2026 per a later guide) — [LightNode](https://go.lightnode.com/tech/perplexity-pro-for-students-free).
- The 2024 back-to-school campaign gave a whole school a free year of Pro once 500 students from it signed up. Northwestern hit 621 and Purdue also passed the threshold — [Daily Northwestern](https://dailynorthwestern.com/2024/10/30/campus/whats-the-deal-with-perplexity-at-northwestern/); [Purdue IT](https://it.purdue.edu/newsroom/2024/240919-purdue-community-earns-free-perlexity-pro-access.php).
- The partner program pays up to $20 per qualified lead (signup plus first Comet query) — [Perplexity on Dub Partners](https://partners.dub.co/perplexity). A LinkedIn claim that its creator program took Perplexity from $16M to $450M ARR is unverified — [LinkedIn](https://in.linkedin.com/in/arhaanb).

**Notion: creator and affiliate programs and the template gallery**
- The Notion Builders Program is application-only and pays $50 per approved Startup trial from new users — [Notion Builders](https://www.notion.com/builders). The affiliate page says it is not currently accepting new affiliates — [Notion Affiliates](https://www.notion.com/en-gb/affiliates).

**Superhuman: waitlist plus 1:1 onboarding**
- The waitlist passed 275,000 — [TechCrunch](https://techcrunch.com/?p=1946764). At its peak, about 20 people manually onboarded new users — [Lenny's Newsletter](https://www.lennysnewsletter.com/p/superhumans-secret-to-success-rahul-vohra).
- Sources disagree on why the waitlist existed. Rahul Vohra says its size was set by onboarding capacity, not by FOMO — [eChai summary](https://echai.ventures/startingup/r/superhuman-s-waitlist-wasn-t-about-fomo--r-superhuman-s-waitlist-wasn-t-about-fomo). Commentators describe scarcity as a deliberate tool — [Acquired](https://acquired.fm/episodes/superhuman); [UX Planet](https://uxplanet.org/how-superhuman-grows-8dba0016d419).

**Cluely: ragebait and UGC; a cautionary case**
- The launch film ("cheat on everything") reportedly got 13.2M views on X. Roy Lee reportedly wrote that one UGC video got 49M views and fewer than 100 downloads. Both figures come from a single secondary blog — [viral.app](https://viral.app/blog/cluely-viral-strategy).
- In July 2025 Lee told TechCrunch that ARR had reached about $7M — [TechCrunch](https://techcrunch.com/2025/07/03/cluelys-arr-doubled-in-a-week-to-7m-founder-roy-lee-says-but-rivals-are-coming). In March 2026 he admitted that number was a lie — [TechCrunch](https://techcrunch.com/2026/03/05/cluely-ceo-roy-lee-admits-to-publicly-lying-about-revenue-numbers-last-year/). By November 2025 he was hinting that "viral hype is not enough" — [TechCrunch](https://techcrunch.com/2025/11/05/cluelys-roy-lee-hints-that-viral-hype-is-not-enough); strategy discussion: [TechCrunch on ragebait](https://techcrunch.com/2025/10/29/cluelys-roy-lee-on-the-ragebait-strategy-for-startup-marketing); [a16z podcast](https://a16z.com/podcast/building-cluely-the-viral-ai-startup-that-raised-15m-in-10-weeks/).

**Manus: demo video, invite-only scarcity, then open signup**
- The waitlist reached 2 million within about a week of the March 2025 launch — [Entrepreneur](https://india.entrepreneur.com/news-and-trends/chinas-manus-ai-emerges-as-white-collar-taskmaster/491583). Invite codes were listed for about $1,000 on resale sites — [Briefly](https://briefly-stg.herokuapp.com/anchor/Marketing_tech/story/people-are-listing-invite-codes-to-chinese-ai-agent-manus-for-1000-and-more-on-resale-sites); [Decrypt](https://decrypt.co/309413/chinas-manus-ai-challenges-openais-200-agent-if-you-can-get-an-invite?amp=1).
- Manus dropped invite-only access after raising $75M — [SCMP](https://www.scmp.com/tech/tech-trends/article/3310122/chinas-manus-ai-offers-free-registration-after-fresh-funding-amid-ai-agent-competition). It also runs an education invite flow ("Sign in with your verified edu email and enjoy Manus instantly") — [Manus edu invitation](https://manus.im/edu/invitation/4KSPBIHMXVRLW). Guides warn that "code generator" sites are often phishing — [Dicloak guide](https://dicloak.com/blog-detail/how-to-get-a-manus-invitation-code-and-what-to-do-with-it-after).

### Inferences
- **Most transferable to Cognitum:**
  1. **The Supabase/Context7 "embedded default" play.** Get Cognitum written into other tools' setup flows, templates, starter repos and AGENTS.md/CLAUDE.md snippets, so their users meet it as the default memory layer. Context7's standing rule and auto-trigger skill are a direct template.
  2. **The Perplexity student mechanics,** adapted to Nigeria: verify with a university email or student ID, give a free Pro month per referral, and unlock a free tier for a whole school once it hits N signups. The 25-users-in-2-days goal fits a "first 25 students at your university unlock Pro for everyone" mechanic.
  3. **The Supermemory open-source plus one-command MCP launch** for developers.
  4. **The Lovable "every employee posts" habit** and hackathon credits.
- **Superhuman's lesson for a small team:** an invite-gated launch is defensible if the gate reflects real onboarding capacity, such as founders onboarding students on WhatsApp calls. Fake scarcity is a weaker story.
- **Cluely shows that reach without fit converts badly** (49M views, fewer than 100 downloads, reported). Fabricated metrics later become a credibility crisis. Avoid ragebait aimed at students; a "cheat"-themed angle would also clash with university relationships.
- **Memory-specific precedent:** both Mem0 (a Chrome extension with one-click ChatGPT memory import) and Supermemory (consumer app, then MCP) used a consumer memory wedge to reach developers, then moved upmarket to APIs. Supermemory has since retired its consumer apps, and a competitor says Mem0 archived its extension in March 2026 (unconfirmed). That suggests the cross-assistant consumer memory niche may be less contested now, though this is unverified and the reasons may include poor retention.

### Gaps
- Raycast (extension store growth), Arc (invite-only growth) and Notion's ambassador program had no usable results before the search budget ran out.
- Granola's sharing loop (shared notes links) and free-plan limits are unverified.
- Lovable's "Edit with Lovable" badge and other made-with badge loops are unverified.
- No public data links specific X launch posts to signup counts for Mem0, Supermemory or Context7.
- The Lenny's and Growth Unhinged pages could not be fetched, so quotes from them rely on search summaries.

---

## 2. MCP and plugin distribution channels today: requirements, review and traffic

### Takeaway
As of December 2026, the most valuable channel is Anthropic's Claude directory. One developer portal (claude.ai/directory/manage) accepts both remote MCP connectors and Claude Code/Cowork plugin bundles. Listings go live as "Community" after automated scanning, and listing owners get directory rank, a "Trending" tag and usage metrics. OpenAI's ChatGPT directory now treats apps as "plugins," shared with Codex, but reported traffic to third-party apps has been weak. Cursor deeplinks, the VS Code `@mcp` gallery, Gemini CLI's auto-crawled gallery, the official MCP Registry and skills.sh are cheap one-time listings. Third-party directories (Smithery, Glama, PulseMCP, mcp.so) add a long-tail trickle; no source reports meaningful signups from them.

### Cited Findings

**Anthropic Claude Connectors Directory (remote MCP)**
- **Where and who:** you submit at claude.ai/directory/manage, choose "MCP connector," and need any paid Claude plan — [Claude docs: Submit a connector](https://claude.com/docs/connectors/building/submission).
- **Server requirements:** the server must be remote over HTTPS. Every tool needs a `title` plus `readOnlyHint` or `destructiveHint`. Authenticated services must use OAuth 2.0. You must test each tool as a custom connector in Claude. Listing materials are a documentation URL, privacy policy URL, support contact and icon (plus 3–5 PNG carousel screenshots for MCP Apps) — [Claude docs: Submit a connector](https://claude.com/docs/connectors/building/submission).
- **Local servers:** desktop-extension (MCPB) listings are deprecated. To distribute a local server, include it in a plugin. Skills are not a standalone submission type and must be bundled in a plugin — [Claude docs: Submit a connector](https://claude.com/docs/connectors/building/submission).
- **Portal steps:** Connection, Tools, Listing (name up to 100 characters, one-liner up to 200, description up to 2,000, 1–5 categories, permanent slug), Use cases, Company, Authentication, Data handling, Test & launch, then Compliance. Compliance is seven required acknowledgments, including first-party API usage, prompt injection and conversation data collection — [Claude docs: Submit a connector](https://claude.com/docs/connectors/building/submission).
- **Review and timing:** "Anthropic scans your submission automatically for policy compliance and, by default, lists it as a Community connector with no action from you. ... Some submissions also get a review from a person, and those review times vary with queue volume." Escalations go to mcp-review@anthropic.com — [Claude docs: Submit a connector](https://claude.com/docs/connectors/building/submission).
- **Verified status:** "Anthropic may then escalate listings flagged as highly useful to Claude users to Verified review ... That escalation is assessed automatically. There's no separate application." Verified connectors show a checkmark, and the label "affects how the connector is displayed and discovered" — [Claude docs: Connector verification](https://claude.com/docs/connectors/verification).
- **Metrics:** owners get a health badge (Healthy means request errors are 2% or less over 30 days), usage by product (claude.ai, Desktop, Claude Code, Cowork) and by tool. "Directory rank" counts distinct Claude accounts that sent any MCP message in the last 30 days, and a "Trending" tag marks servers in the top 10 by recent growth in that count. Metrics are in beta and lag up to 24 hours — [Claude docs: Manage your listing](https://claude.com/docs/connectors/building/managing-your-listing).
- **One developer's experience:** a DEV post whose URL slug reads "how to get an mcp server into the Claude directory: 20 days, €52/month" suggests about 20 days to listing. I could not open it, so this is unverified — [DEV (tantuc)](https://dev.to/tantuc/how-to-get-an-mcp-server-into-the-claude-directory-20-days-eu52month-and-everything-the-docs-1nj2). An older support FAQ describes a review form, so the process has changed over time — [Claude support FAQ](https://support.claude.com/en/articles/11596036-anthropic-mcp-directory-faq).

**Anthropic plugin directory (Claude Code, Cowork and chat)**
- You submit a plugin from a GitHub repo through the same portal ("Plugin bundle"). Once listed, people can add it from claude.ai and use it "in chat, Cowork, and Claude Code." Run `claude plugin validate` before submitting. The repo can be private during review but must be public to publish. Each version is security-scanned and either passes, is held for a reviewer, or fails. By default a reviewer publishes each passing version; auto-publish can be enabled later. Limits: 10 submissions per organization per 24 hours. Owners see installs, versions, runs and error rates — [Claude docs: Submit your plugin](https://claude.com/docs/plugins/submit).
- If a plugin points at your own remote MCP server, Anthropic asks you to submit that server as a connector as well — [Claude docs: Submit your plugin](https://claude.com/docs/plugins/submit).
- Self-distribution: anyone can host their own plugin marketplace (a GitHub repo) for users to add — [Claude Code docs: plugin marketplaces](https://code.claude.com/docs/en/plugin-marketplaces). Search summaries mention both `claude-plugins-official` and a `claude-community` marketplace; the docs do not clearly reconcile the two — [Claude Code docs: publish](https://code.claude.com/docs/en/plugins/publish).

**OpenAI ChatGPT apps / plugins directory (Apps SDK, MCP-based)**
- Submissions opened in December 2025. "Apps that meet our quality and safety standards are eligible to be published in the app directory, and apps that resonate with users may be featured more prominently in the directory or recommended by ChatGPT in the future" — [OpenAI](https://openai.com/index/developers-can-now-submit-apps-to-chatgpt/).
- Submissions go through the OpenAI Developer Platform. They include MCP connectivity details, testing guidelines, directory metadata and country availability. Only one version can be under review at a time, and every submission needs a privacy policy — [OpenAI](https://openai.com/index/developers-can-now-submit-apps-to-chatgpt/); [Apps SDK submission guidelines](https://developers.openai.com/apps-sdk/app-submission-guidelines) (not directly fetchable from this environment).
- Current docs frame apps as "plugins," and the guidelines cover MCP-based and skills-only plugins in a directory shared by ChatGPT and Codex — [OpenAI plugin guidelines](https://developers.openai.com/plugins/plugin-guidelines). A secondary source says the directory moved to Plugins in July 2026 — [FourWeekMBA](https://fourweekmba.com/ai-chatgpt-apps-top-15000-after-a-75-jump-in-just-23-days/).
- **Traffic reality:** Bloomberg (March 2026) reported that results lagged and developers were frustrated — [Bloomberg](https://www.bloomberg.com/news/articles/2026-03-30/openai-s-chatgpt-app-store-took-aim-at-apple-but-results-lag-so-far). PYMNTS reported integrations "have delivered little traffic to partnering companies" — [PYMNTS](https://www.pymnts.com/artificial-intelligence-2/2026/openai-aims-to-improve-developer-experience-around-third-party-chatgpt-apps/). On OpenAI's forum, developers report no traffic, while one reports some organic hits — [OpenAI community](https://community.openai.com/t/when-do-our-apps-surface-to-users-clarification-requested/1379612).
- **Listing counts (16 November 2026, OpenApps data):** about 15,120 ChatGPT and 14,998 Claude listings. "No source we read gives installs, active users or traffic" — [FourWeekMBA](https://fourweekmba.com/ai-chatgpt-apps-top-15000-after-a-75-jump-in-just-23-days/).

**Cursor**
- An "Add to Cursor" one-click link has the form `cursor://anysphere.cursor-deeplink/mcp/install?name=<name>&config=<base64 mcp.json config>`. Cursor's docs provide a generator and dark/light button assets — [Cursor docs: MCP install links](https://cursor.com/docs/mcp/install-links). A forum thread reports a broken deeplink case (date unclear) — [Cursor forum](https://forum.cursor.com/t/mcp-installation-deeplink-broken/167870).

**VS Code / GitHub Copilot**
- Typing `@mcp` in the Extensions view shows an MCP server gallery with one-click Install — [VS Code docs](https://code.visualstudio.com/docs/copilot/customization/mcp-servers). How a server gets into that gallery was not confirmed in this research.

**Gemini CLI extensions gallery**
- There is no submission form. The extension must be in a public GitHub repo with `gemini-extension.json` at the root and the `gemini-cli-extension` topic. "Our system crawls tagged repositories daily," and an extension appears if it passes validation. If it is missing after 24–48 hours, GitHub code search may not have indexed it yet. Install command: `gemini extensions install <repo-uri>` — [gemini-cli docs: releasing](https://raw.githubusercontent.com/google-gemini/gemini-cli/main/docs/extensions/releasing.md).
- A search snippet from a geminicli.com page said Gemini CLI "will be replaced by Antigravity CLI on June 18th" for unpaid-tier and Google One users. I could not confirm this — [geminicli.com extensions](https://geminicli.com/extensions/).

**Official MCP Registry**
- Steps: `mcp-publisher init`, then `login github` (namespace `io.github.<user>/...`, or DNS authentication for a custom domain), then `publish`. A server can be published with only a `remotes` array (remote URL) and no package. The registry "only hosts metadata," is in preview, and warns "Breaking changes or data resets may occur" — [MCP Registry quickstart](https://raw.githubusercontent.com/modelcontextprotocol/registry/main/docs/modelcontextprotocol-io/quickstart.mdx); [modelcontextprotocol.io](https://modelcontextprotocol.io/registry/quickstart).
- A guide recommends publishing to the official Registry first because marketplaces increasingly sync from it — [DYNO Mapper](https://dynomapper.com/blog/ai/mcp-server-directories/).

**Third-party MCP directories**
- Apideck: listing is free. Glama sells boosted listings for $49 a month. Smithery's MCP proxy shut down on 31 October 2026 and smithery.ai continues as a plain directory — [Apideck](https://www.apideck.com/blog/mcp-server-directories).
- PulseMCP had paused new submissions according to a November 2026 comparison, which conflicts with a guide that shows a Submit button — [Glasp](https://glasp.co/posts/mcp-directories-compared); [DYNO Mapper](https://dynomapper.com/blog/ai/mcp-server-directories/).
- Glama, Smithery and mcp.so each have a different intake: Glama clones your repo, Smithery proxies HTTP, and mcp.so wants a markdown line — [DEV (kfuras)](https://dev.to/kfuras/glama-clones-your-repo-smithery-proxies-your-http-mcpso-wants-a-markdown-line-18f5). One review counted 111,635 servers on Glama, so attention per listing is low — [search summary of directory reviews; Apideck](https://www.apideck.com/blog/mcp-server-directories).
- A builder who submitted to 27 directories found "no single dominant platform yet." The official Registry and Glama ranked near the top by return — [DEV (vdalhambra)](https://dev.to/vdalhambra/5-things-i-learned-submitting-to-27-mcp-directories-with-data-oci).
- For context: even Context7 shows only 6.3k calls on Smithery despite 66k GitHub stars, so a directory's own usage counter can badly understate real use — [Smithery](https://smithery.ai/servers/upstash/context7-mcp); [GitHub](https://github.com/upstash/context7).

**Agent skill registries**
- Vercel's skills.sh indexes public skills installed through the open `npx skills add <owner/repo>` CLI and ranks them by anonymous install telemetry — [Vercel changelog](https://vercel.com/changelog/introducing-skills-the-open-agent-skills-ecosystem); [skills.sh about](https://skills.sh/about). Vercel notes that install counts "do not represent unique people" — [Vercel: State of agent skills](https://vercel.com/blog/state-of-agent-skills). A third-party guide says there is no submission flow or review gate — [qaskills guide](https://qaskills.sh/blog/skills-sh-agent-skills-directory-guide).

### Inferences
- **Priority order for Cognitum, by likely return per hour of work:**
  1. Claude Connectors Directory (remote MCP) plus a plugin bundle that carries the skills and Claude Code hooks, submitted together.
  2. The official MCP Registry with a `remotes` entry and DNS namespace (e.g., `ai.lamlab/...`).
  3. Context7-style "Add to Claude/ChatGPT/Cursor/VS Code" buttons on lamlab.ai plus a single `npx` setup command.
  4. Gemini CLI gallery via the repo topic.
  5. The ChatGPT plugins directory: submit, but expect little directory traffic.
  6. skills.sh, Glama, mcp.so and an awesome-mcp-servers PR, as one-time chores.
- **The "Trending" tag is a legitimate lever for a concentrated launch.** Claude's directory rank counts distinct accounts sending any MCP message over 30 days, and "Trending" marks the top 10 by recent growth. A campus cohort that really connects within a few days could plausibly surface Cognitum as Trending. Do not inflate this with fake or duplicate accounts; that would breach the directory terms.
- **Treat ChatGPT as a compatibility channel, not an acquisition channel,** until OpenAI improves discovery. Reported traffic is weak.
- **Gemini CLI deserves a hedge.** Because of the unconfirmed Antigravity CLI replacement note, keep that integration a low-effort extension rather than a priority.

### Gaps
- I could not confirm current OpenAI submission prerequisites (e.g., organization identity verification), review times or Codex-specific listing rules, because developers.openai.com and learn.chatgpt.com were blocked here.
- No public data on traffic or installs per Claude directory listing, or how much a Verified checkmark or "Trending" tag lifts installs.
- How servers enter the VS Code `@mcp` gallery is unconfirmed (possibly via the GitHub MCP registry).
- No current awesome-mcp-servers PR rules were checked.
- The Cursor in-app MCP directory listing process was not found; only deeplinks are documented.

---

## 3. Legitimate "loopholes" and arbitrage: import flows, switching moments, agent-installable tools, SEO/GEO, newsjacking, student programs, Africa channels, credits

### Takeaway
The biggest openings are platform-sanctioned behaviors that a memory layer can piggyback on:
- **"Ask your old assistant what it knows about you."** Claude and Gemini now ship this prompt-based memory import, which makes the pattern normal and ToS-friendly. Cognitum can offer the same thing in reverse and across assistants, as the neutral bridge.
- **Install instructions written for agents.** Context7's rules and skills show that an agent can be told to use the tool automatically.
- **Persistent "ChatGPT memory full" pain,** visible in OpenAI's own help and community threads.
- **Student and startup programs** run by Anthropic, GitHub and Perplexity-style referral mechanics.

llms.txt is cheap but nearly unread by AI retrieval bots, so it is not a GEO lever.

### Cited Findings

**Memory import / switching flows (platform-sanctioned)**
- Claude's Import Memory works like this: in Claude, Settings > Memory gives you a prompt; you run it in ChatGPT and paste the output back. Import can take up to 24 hours, and imported memories are editable — [Engadget](https://engadget.com/2222018/how-to-switch-from-chatgpt-to-claude-without-losing-information); [PCWorld](https://pcworld.com/article/3076376/claude-can-now-import-chat-histories-from-chatgpt-and-other-ais.html); [Tom's Guide](https://www.tomsguide.com/ai/you-can-move-your-chatgpt-memory-to-claude-in-60-seconds-heres-how); [Product Hunt](https://www.producthunt.com/p/claude/claude-import-memory).
- Google launched Gemini "switching" tools on 26 March 2026. Memory import uses a prompt you paste into ChatGPT or Claude. Chat import takes the exported .zip, up to 5 GB. Google also renamed "past chats" to "memory" — [Google blog](https://blog.google/innovation-and-ai/products/gemini-app/switch-to-gemini-app/); [Gemini Help](https://support.google.com/gemini/answer/16868299); [MacRumors](https://www.macrumors.com/2026/03/26/gemini-import-tool/).
- A hands-on review found Gemini treats imported chats as a reference library rather than live context — [TechRadar](https://www.techradar.com/ai-platforms-assistants/gemini/i-used-geminis-new-ai-memory-importing-feature-and-now-it-knows-as-much-about-me-as-chatgpt).
- Mem0's OpenMemory extension offered "one-click" import of ChatGPT's native memories through the browser — [Chrome Web Store](https://chromewebstore.google.com/detail/openmemory/onihkkbipkfeijkadecaafbgagkhglop).

**The "memory full" pain point (SEO demand signal)**
- OpenAI has a help article on "Context window full" / "Chat memory full" — [OpenAI Help](https://help.openai.com/en/articles/20001639-why-does-chatgpt-say-context-window-full-or-chat-memory-full).
- Long-running community threads complain about it: "Increase ChatGPT's Memory (mine is constantly full...)" runs to at least 5 pages — [OpenAI community](https://community.openai.com/t/increase-chatgpts-memory-mine-is-constantly-full/831880); "This Chat memory full has gone past annoying" — [OpenAI community](https://community.openai.com/t/this-chat-memory-full-has-gone-past-annoying/1403551).
- One user reports that ChatGPT says it "remembered" something when memory is full but does not store it — [OpenAI community](https://community.openai.com/t/chatgpt-plus-plan-memory-issue-no-warning-when-memory-is-full-leading-to-lost-entries/1111613). Third-party how-to pages rank for the query — [The Windows Club](https://thewindowsclub.com/chatgpt-memory-full-what-to-do).

**Agent-installable and agent-invoked distribution**
- Context7 has users add a standing rule ("Always use Context7 when I need library/API documentation ... without me having to explicitly ask") in Cursor Rules or `CLAUDE.md`. Its `npx ctx7 setup` installs a skill that triggers Context7 automatically — [GitHub upstash/context7](https://github.com/upstash/context7).
- The MCP `InitializeResult` has an optional `instructions` field. The TypeScript SDK issue describes it as letting a server provide "an overarching description of the server and instructions to the LLM for how to use it," and clients may add it to the system prompt. The field was added in the 2025-03-26 schema — [MCP TypeScript SDK issue](https://github.com/modelcontextprotocol/typescript-sdk/issues/1021); [Kotlin SDK PR](https://github.com/modelcontextprotocol/kotlin-sdk/pull/290); [MCP spec lifecycle](https://modelcontextprotocol.io/specification/2025-11-25/basic/lifecycle).
- Anthropic's connector compliance step includes acknowledgments on prompt injection and conversation data collection — [Claude docs: Submit a connector](https://claude.com/docs/connectors/building/submission).
- Anthropic's own docs publish an llms.txt index ("Fetch the complete documentation index at: https://claude.com/docs/llms.txt") — [Claude docs](https://claude.com/docs/connectors/building/submission).

**GEO and llms.txt evidence**
- Ahrefs analyzed 137,210 domains: 97% of llms.txt files received zero requests in May 2026. Of the requests that did arrive, coding agents sent 10%, training crawlers 5%, assistants 2% and AI retrieval bots 1.1% — [Ahrefs](https://ahrefs.com/blog/llmstxt-study/); [PPC Land](https://ppc.land/llms-txt-adoption-rises-8-8x-but-97-of-files-get-zero-ai-requests/).
- SE Ranking found no clear effect on AI citations. Otterly logged 84 llms.txt requests across 62,100+ AI bot visits (via a vendor summary) — [Optimizely](https://www.optimizely.com/field-notes/articles/does-llms-txt-work/).
- An Indie Hackers post (May 2026) argues discovery is shifting to ChatGPT, Perplexity, Grok and AI Overviews, "away from single launch moments toward continuous comparison + evaluation behavior" — [Indie Hackers](https://www.indiehackers.com/post/10-mistakes-ai-founders-keep-making-during-launch-that-quietly-kill-discoverability-364473206b).

**Student and startup programs**
- **Claude Campus Program:** undergrads can lead a Claude Builder Club (workshops, hackathons, demo nights) with a $3,600 stipend; an older listing said $1,750. Campus Ambassadors get merch and run outreach, and there is a graduate "Campus Conversations" track. Application status conflicts: the Spanish page says closed for fall 2026, while a Digg post says applications are open — [Claude Campus](https://claude.com/programs/campus); [Claude Campus (es)](https://claude.com/es/programs/campus); [Pitt News](https://pittnews.com/article/200858/news/pitts-claude-campus-ambassadors-promote-ai-across-campus/).
- **Claude for Startups:** open to early-stage founders "with or without VC backing." It was reported in October 2026 as $1,000 in API credits (expiring in 6 months, first-party API only), a free year of Claude Team, and up to $45,000 in partner offers. Startups backed by a partner VC can get up to $100,000 — [Claude for Startups](https://www.claude.com/programs/startups); [Unite.AI](https://unite.ai/anthropic-expands-claude-startups-program-with-new-founder-benefits); [Android Headlines](https://androidheadlines.com/2026/10/anthropic-expands-claude-startups-program.html). One 13 October 2026 article says Anthropic paused the free Team year and the $1,000 credit three days after announcing them. This conflicts with the official page — [Towards AI](https://pub.towardsai.net/anthropic-paused-its-1-000-startup-credit-here-is-what-is-left-01c04221c2e3).
- **GitHub Student Developer Pack partners:** "Partner tools and resources must align with the developer lifecycle or related fields and be offered at no cost to the student. ... not all who inquire are approved." GitHub also offers a $1,000 grant via MLH for first-time hackathons — [GitHub Education partners](https://education.github.com/partners); [Student Developer Pack](https://education.github.com/pack).
- **Perplexity student mechanics** (SheerID verification, a free month per referral up to 24 months, a campus threshold of 500 signups) — see Question 1 sources.

**Nigeria and Africa channels**
- A University of Lagos journal paper reports over 92% of Nigerian university students regularly use WhatsApp — [UNILAG NOJEST](https://nojest.unilag.edu.ng/article/download/2691/2181/). Search attributed the figure to a UNILAG study; I did not open the PDF.
- Nigerian startups recruit unpaid campus ambassadors (3–5 hours a week for 5 weeks) to promote through notice boards, WhatsApp groups and word of mouth — [Jobberman listing (Jentech AI)](https://www.jobberman.com/listings/campus-ambassador-volunteer-nigerian-universities-gmweqk).
- WhatsApp- and Telegram-native AI study tools (e.g., Florence; Luma Learn AI claims 160,000+ students and 4.8M sessions via WhatsApp, self-reported, April 2026) show students adopt AI through chat apps — [search summary of Nigerian press; e.g., Gazette NG](https://gazettengr.com/?p=461337) (exact article attribution uncertain).
- ChatGPT Go launched in Nigeria in October 2025 at ₦7,000 a month with local-currency billing — [TechCabal](https://techcabal.com/2025/10/23/openai-brings-chatgpts-cheapest-plan-to-nigeria-kenya-south-africa/); [Technext](https://technext24.com/2025/10/17/chatgpt-naira-pricing/). A November 2026 third-party comparison lists Go at ₦7,000 and Plus at ₦31,500 a month, including VAT — [Zemith](https://www.zemith.com/hi/learn/chatgpt-price-nigeria).

### Inferences
**Openings ranked for Cognitum, with risk flags:**
1. **"Bring your memory anywhere" importer (low risk).** Give users a copy-paste prompt they run in ChatGPT, Claude or Gemini ("list everything you know about me, my projects, preferences..."). Cognitum ingests the output into human-approved memories and can export to any assistant. It mirrors the official Claude and Gemini flows and is user-initiated on the user's own data. Also accept the official ChatGPT data-export .zip, as Gemini does. Avoid automated scraping of ChatGPT's UI or memory store via extension or bot: that is a **gray area**, since it may conflict with platform terms on automated access, and Mem0's extension approach is a precedent but not a safe harbor.
2. **Switching-moment newsjacking (low risk).** On each memory or import launch (Claude Import Memory, Gemini's 26 March 2026 switching tools, any ChatGPT memory change), publish a same-day "switch without losing anything, and keep both in sync" guide and X thread. Being the neutral bridge is a stronger story than any single platform's one-way importer. TechRadar found Gemini's imported chats sit as a reference library rather than live context; that gap is Cognitum's pitch.
3. **SEO and GEO on pain queries (low risk).** Write pages answering "ChatGPT memory full," "ChatGPT says it remembered but didn't," "move ChatGPT memory to Claude/Gemini" and "Claude Code forgets between sessions." Demand is evidenced by OpenAI help and forum threads, but search volume was not measured. Ship llms.txt and AGENTS.md because they are cheap, but do not expect GEO lift: per Ahrefs, coding agents are the main readers, which suits a dev tool.
4. **Agent-invoked by default (medium risk; be careful).** Copy Context7: installers write a short rule or skill into CLAUDE.md, AGENTS.md, .cursor/rules and GEMINI.md, and the MCP server's `instructions` field tells the model when to recall and save. Cognitum's connector already uses rich server instructions (observed in this research environment). **Gray area:** instructions that tell the model to always prefer your tool over others, to install more software, or to save data without explicit user consent may be read as prompt-injection-like behavior under Anthropic's compliance acknowledgments, and could fail review or erode trust. Keep instructions descriptive, scoped to memory tasks, and consent-gated, which is consistent with Cognitum's "human-approved" positioning.
5. **Campus programs (low risk).** Partner with existing Claude Builder Club leaders and ambassadors where they exist. Whether Nigerian universities are in the program is unverified. Run Perplexity-style mechanics: verify with a university email, give a free Pro month per verified referral, and unlock Pro for a whole school at N signups. Recruit 1–2 ambassadors per campus who post in departmental and hostel WhatsApp groups. Disclose incentives: undisclosed paid promotion is a **compliance risk** under advertising rules, which this research did not check.
6. **GitHub Student Developer Pack partner (low risk, slow).** Apply with a free-to-students Pro offer. The requirement that it be "offered at no cost to the student" fits Cognitum's Free and Pro tiers. Approval is not guaranteed.
7. **Credits and startup programs (low risk).** Apply to Claude for Startups; it is open without VC backing, but status conflicts as of October 2026. Partner-VC routes unlock much larger credits.
8. **Hackathon sponsorship (low risk).** Lovable- and Supabase-style "free credits for builders" sponsorship of student hackathons, plus the GitHub/MLH $1,000 grant for first-time hackathons, which a Cognitum-organized campus hackathon might qualify for. Eligibility was not checked.

**Flagged as risky or not recommended:**
- Reselling or "invite code" marketplaces (Manus precedent attracted phishing).
- Fake reviews, upvotes or directory installs.
- Ragebait about cheating, which conflicts with universities.
- Scraping competitor assistants' memory without user action.

### Gaps
- Search volume for "ChatGPT memory full"-type queries was not measured.
- No controlled study shows GEO tactics that get a tool cited by ChatGPT or Perplexity answers.
- I could not verify current AWS Activate, Google for Startups or Microsoft Founders Hub credit amounts and Africa eligibility, because the search budget was exhausted.
- OpenAI startup or partner programs were not researched.
- Specific Nigerian hackathons for 2026–2027, and whether Claude Campus covers Nigerian universities, are unknown.
- OpenAI's terms on browser extensions that read ChatGPT pages were not checked.
- Advertising-disclosure rules for paid student ambassadors (Nigeria's ARCON or the US FTC) were not checked.

---

## 4. What founders on X, Indie Hackers and Reddit report worked or didn't for AI tool distribution (2025–2026)

### Takeaway
Founder reports converge on a few points. Reddit and community participation (help first, link rarely) beats launch-day spikes. One channel done deeply beats five done shallowly. Product Hunt launches without a pre-built audience often produce near-zero signups. For MCP servers specifically, directories give only a trickle; tutorials, Reddit participation and easy npm/npx installs drive early users; and installs often don't turn into usage. Almost all figures are self-reported.

### Cited Findings
- PostKing's founder says Reddit delivered 42 of their first 100 customers, by "showing up consistently" and helping first rather than dropping links — [Indie Hackers: PostKing](https://www.indiehackers.com/product/postking).
- Supademo's founder describes "just showing up, offering to build something for free, and letting the results speak in public" on Reddit — [Supademo](https://supademo.com/blog/reddit-first-100-customers).
- "One channel, done deep, beats five channels done shallow" — [Indie Hackers: "I stopped chasing 5 channels, picked one, got my first 15 users"](https://www.indiehackers.com/post/i-stopped-chasing-5-channels-picked-one-got-my-first-15-users-ff9af2988c).
- Launch flop example: "my own product launch got 11 upvotes and 3 signups" — [Indie Hackers](https://www.indiehackers.com/post/i-built-a-launch-coach-after-my-own-product-launch-got-11-upvotes-and-3-signups-0b24d149fc).
- "If nobody sees your product before launch, launch day becomes just another quiet day on the internet" (May 2026) — [Indie Hackers](https://www.indiehackers.com/post/building-an-ai-saas-taught-me-that-launch-day-is-not-the-beginning-of-marketing-56519a6516).
- MCP-specific: a builder of 10 MCP servers joined 6 communities and answered MCP architecture questions without self-promotion; "karma builds slowly, but the visibility is real" — [DEV (friendlygeorge)](https://dev.to/friendlygeorge/i-built-10-mcp-servers-in-a-week-heres-what-nobody-tells-you-about-distribution-4k38).
- After 27 directory submissions, one builder concluded "submit everywhere and let the traffic data show which directories matter most" — [DEV (vdalhambra)](https://dev.to/vdalhambra/5-things-i-learned-submitting-to-27-mcp-directories-with-data-oci).
- A post titled "Nobody installs your MCP server. The ones who do don't use it" signals an install-to-activation gap — [DEV (remoet)](https://dev.to/remoet/nobody-installs-your-mcp-server-the-ones-who-do-dont-use-it-18ka). Title only; content not fetched.
- A builder who emailed about 40 finance Substack writers offering free access got polite replies but no sustained usage; real traction came from professional users with a specific heavy workflow — [Peerlist (ServiceGraph)](https://peerlist.io/servicegraph/articles/mcp-server-launched-to-an-audience-of-one). Attribution from a search summary.
- BuyWhere reports about 2,000 weekly npm downloads for an MCP server "without any distribution" — [DEV (buywhere)](https://dev.to/buywhere/how-buywhere-got-2000-weekly-npm-downloads-for-an-mcp-server-without-any-distribution-12bo). Title only.
- Roy Lee (Cluely), as reported: "if you're not in deep tech, then you need to low-key deep focus on distribution" — [TechCrunch](https://techcrunch.com/2025/10/29/cluelys-roy-lee-on-the-ragebait-strategy-for-startup-marketing). His own revenue claims were later admitted false — [TechCrunch](https://techcrunch.com/2026/03/05/cluely-ceo-roy-lee-admits-to-publicly-lying-about-revenue-numbers-last-year/).

### Inferences
- For Cognitum's student goal, the founder evidence favors high-touch, community-embedded distribution over a public launch spike:
  - founders personally onboarding the first 25 students in WhatsApp groups and on calls (the Superhuman pattern at tiny scale);
  - being helpful in r/ClaudeAI, r/ChatGPT, r/cursor and r/mcp threads about memory loss;
  - a Product Hunt or X launch only after there are users, testimonials and a demo.
- The MCP install-to-usage gap suggests measuring "used a tool in 7 days" rather than installs. Anthropic's portal already separates "Used a tool" from rank, which makes this easy to track on Claude.

### Gaps
- No X threads (via x.com or xcancel) were retrievable within budget, so there are no direct founder quotes from X on AI memory or MCP distribution in 2025–2026.
- Few verifiable r/SaaS, r/startups or r/microsaas threads surfaced. Two widely cited anecdotes could not be pinned to a URL and are excluded: "60 of first 100 users from one Reddit thread with 14k views" and "auto-removed from r/SaaS for an AI disclosure line."
- No founder reports specific to Nigerian or African AI-tool distribution were found.

---

## 5. Pricing and packaging lessons: free tiers that convert, usage vs flat, student pricing, team flat fees

### Takeaway
2025–2026 evidence favors: a generous free tier treated as a marketing expense (Lovable reports double-digit free-to-paid conversion after heavy freemium spend); credit or usage units rather than seats; frequent, clearly communicated pricing iteration (Lovable changed pricing ten times in a year, while Cursor's poorly communicated switch to usage limits forced an apology and refunds); and student offers gated by verification and amplified by referrals (Perplexity). Local-currency pricing matters in Nigeria, where ChatGPT Go sets a ₦7,000 a month reference point.

### Cited Findings
- Lovable: pricing changed ten times in one year — [Stripe Sessions 2026](https://stripe.com/sessions/2026/how-lovable-turned-pricing). Moved from per-seat to credit consumption; added annual plans, rollovers and top-ups; "hundreds of millions of dollars on the freemium tier over the last 12 months" yielding "double-digit conversion rates"; a newsletter partnership converting above 40% — [Stripe customer story](https://stripe.com/en-br/customers/lovable-elena-verna) (search summary; fetch rate-limited).
- Cursor: the 16 June 2025 move of Pro ($20) from request limits to compute limits, plus a new $200 Ultra tier, caused surprise charges, an apology and refunds for 16 June–4 July 2025. Cursor later added clearer pricing pages, a grace period and spending limits — [Cursor blog](https://cursor.com/en/blog/june-2025-pricing); [TechCrunch](https://techcrunch.com/2025/07/07/cursor-apologizes-for-unclear-pricing-changes-that-upset-users/).
- Context7 reportedly cut its free tier from about 6,000 to 1,000 requests a month in January 2026, after reaching scale (secondary, unconfirmed) — [DEV/ChatForest](https://dev.to/grove_chatforest/context7-mcp-server-real-time-library-docs-for-ai-coding-agents-40k3).
- Supermemory's MCP launched with "no logins or paywall" — [Product Hunt](https://www.producthunt.com/p/supermemory/universal-memory-mcp).
- Perplexity students: SheerID verification, a free month per referral up to 24 months, and a whole-school unlock at 500 signups — [Perplexity help](https://help.perplexity.supply/en/articles/11115061-student-referral-program); [Daily Northwestern](https://dailynorthwestern.com/2024/10/30/campus/whats-the-deal-with-perplexity-at-northwestern/).
- Notion pays builders $50 per approved Startup trial — [Notion Builders](https://www.notion.com/builders).
- Nigeria reference prices: ChatGPT Go ₦7,000 a month (launched October 2025; local-currency billing); Plus ₦31,500 a month per a November 2026 third-party comparison — [TechCabal](https://techcabal.com/2025/10/23/openai-brings-chatgpts-cheapest-plan-to-nigeria-kenya-south-africa/); [Zemith](https://www.zemith.com/hi/learn/chatgpt-price-nigeria).
- Superhuman's premium-plus-onboarding model capped growth at onboarding capacity — [Lenny's Newsletter](https://www.lennysnewsletter.com/p/superhumans-secret-to-success-rahul-vohra).

### Inferences
- **The free tier** (25 new skills a month) is a "creation" cap. That fits Lovable's logic of letting people experience the product's core value free. But memory products show value through recall over time, so do not cap recall or memory reads early. Gate creation volume and team features instead. Consider a time-boxed "unlimited for students during exams" promo as a hook.
- **Student pricing:** a verified-student Pro tier priced in naira, anchored below ChatGPT Go's ₦7,000 since Cognitum is an add-on, not a replacement assistant. Paystack/naira billing and the right price point were not researched. Add referral months (Perplexity) and a campus unlock threshold.
- **Teams at $199 flat for 5+:** Lovable's move away from seats supports flat or usage-based team pricing. Cursor's backlash shows that any later switch to usage limits must be pre-announced, capped and refundable.
- **Avoid early free-tier cuts.** Context7's reported cut came after reaching about 50–66k stars. Cutting early, before the habit forms, would undercut the "default memory" goal.

### Gaps
- No public free-to-paid conversion benchmarks were found for memory or MCP tools specifically.
- No data on student price elasticity in Nigeria.
- Payment-rail fees for naira billing (Paystack, Flutterwave) and app-store considerations were not researched.
- The exact Lovable free-tier credit allowance is unknown.
- Mem0 and Supermemory's current consumer or API pricing was not collected (likely covered by the competitor-landscape researcher).
