# Go-to-market for everyday people (non-developer ChatGPT/Claude/Gemini users), with sub-segments — as of December 2026

*Method and limits (read first).* Research date: 7 December 2026. Sixteen web searches were run. **Every direct page fetch was blocked by the session network** (menlovc.com, a16z.com, techcrunch.com and techcabal.com all failed with "host not allowed"), so after four failures no further fetches were attempted. Every finding below therefore comes from search-engine result summaries tied to the listed URL, not from reading the page in full. Numbers should be checked on the primary page before they go into anything public. Where a figure came only from a growth blog, a vendor page or a single founder claim, it is labelled. Items marked "(prior notes)" come from the earlier Cognitum research in `/home/user/cognitum-site/research_notes/Cognitum memory competitor landscape/`, where those sources were checked. reddit.com, x.com and news.ycombinator.com were not used. Not searched for lack of budget: Character.ai, Raycast, Superhuman, Arc/Dia, Speechify, Poe, Grammarly, Chowdeck, Bamboo, Moniepoint, and job-seeker or non-native-English-speaker segments (see Gaps).

## 1. Sub-segments: how many everyday people use several assistants, how many pay, and which jobs dominate

### Takeaway
Everyday AI use is now mainstream (about half of US adults; 88% of surveyed Nigerian adults say they have used a chatbot), but paying is rare and concentrated. Card data shows only **2.9% of US consumers** paid OpenAI, Anthropic, Google or xAI in April 2026, and paying for two assistants at once is **declining** as people treat them as substitutes. ChatGPT dominates everyday use (44% of US adults vs 6% for Claude), and most use is non-work "asking", information and writing. The multi-AI power user exists, but it is a small, high-spending and shrinking slice, and it is the one consumer slice whose pain (context stuck in one vendor) Cognitum directly solves.

### Cited Findings
**Scale and paying (global/US)**
- Menlo Ventures' "2026: The State of Consumer AI" (dated 15–16 September 2026) says the share of US adults using AI "barely moved" year on year, while global consumer AI spend more than tripled from **$12B to $40B**. It estimates about **2 billion users** in 2026 (about 24% of the world's population). Payers are nearly **2x more likely to use AI daily** and **5x more likely to use AI agents** than non-payers. — [Menlo Ventures](https://www.menlovc.com/perspective/2026-the-state-of-consumer-ai/); [Menlo PDF](https://menlovc.com/wp-content/uploads/2026/09/menlo_ventures_consumer_ai_report-2026.pdf)
- A search summary attributes to Menlo's 2026 survey (5,067 US adults, fielded with Morning Consult in July 2026) the figure that **55% of US AI users say they pay for at least one AI product**, with spending concentrated in the **top 14% of payers (about 60% of spend)**. This was not confirmed against the report itself. — [Digg summary of Menlo chart](https://digg.com/ai/9l2yyt1h); [Menlo Ventures](https://www.menlovc.com/perspective/2026-the-state-of-consumer-ai/)
- The 2025 Menlo report (older) put the consumer AI market at $12B and about 1.8B global users. — [National Law Review press release](https://natlawreview.com/press-releases/menlo-ventures-2025-consumer-ai-report-12b-market-18-billion-global-users)
- **Card-data contradiction of the survey figure:** a Harvard-linked NBER working paper ("Competition in Generative AI: Evidence from Consumer Demand", Egan, Russel, Shi and Yao), using transaction data on **174 million US consumers**, finds about **2.9% of US consumers paid for at least one of OpenAI, Anthropic, Google or xAI in April 2026**. Adoption is highest among younger and higher-income consumers. Not peer reviewed; US only; enterprise spend excluded. — [NBER w35953](https://www.nber.org/papers/w35953); [HBS Working Knowledge](https://library.hbs.edu/working-knowledge/gen-ai-has-many-fans-but-few-consumers-pay-for-it); [Fortune, 6 Dec 2026](https://fortune.com/2026/12/06/ai-subscription-retention-harvard-study/)
- OpenAI reported more than **50 million consumer subscribers** in February 2026 against more than 900 million weekly users; another report claims over 100 million paying subscribers across all markets and plans. The two figures conflict and the second is unverified. — [Whizi roundup](https://whizi.io/resources/ai-subscription-statistics/)

**Multi-AI users (people who pay for or use 2+ assistants)**
- Paying for more than one assistant is common but **declining**: the share of Anthropic payers who also paid OpenAI fell from **about 45% in June 2024 to under 30% by April 2026**. Consumers increasingly see ChatGPT, Claude and Gemini as close substitutes, and **switching rises around major model releases**. — [NBER w35953](https://www.nber.org/papers/w35953); [Fortune](https://fortune.com/2026/12/06/ai-subscription-retention-harvard-study/); [i10X summary](https://i10x.ai/news/harvard-study-how-many-americans-pay-for-ai-subscription-retention)
- UK open-banking data (Datta, Lambert and Schneider, "Who Pays for AI?", 2022–mid-2026): ChatGPT held **74%** of direct AI subscription spending in late 2025, then lost **21 percentage points** by mid-2026 while **Claude rose from 7% to 29%**. — [Who Pays for AI? (PDF)](https://whopaysfor.ai/paper/who-pays-for-ai.pdf); [Warwick working paper](https://warwick.ac.uk/fac/soc/economics/research/workingpapers/2026/twerp_1640-datta-et-al.pdf)
- a16z's seventh "Top 100 Gen AI Consumer Apps" (article dated 5 October 2026 in search results; a podcast listing shows a March 2026 date, so the date is uncertain) adds spending data: **7.3% of Claude's consumer payers are on Max ($100+/month)** vs 1.3% for Google and 1.1% for ChatGPT on comparable tiers; the **top 1% of payers account for 19.5%** of observed consumer AI spend. — [a16z Top 100, 7th edition](https://a16z.com/100-gen-ai-apps-7/)
- a16z's sixth edition (Similarweb and Sensor Tower data from January 2026) ranked mobile apps by users as ChatGPT, CapCut, Gemini, Canva, AI Gallery. — [a16z Top 100, 6th edition](https://a16z.com/100-gen-ai-apps-6/)
- No survey was found that directly measures how many consumers *use* (not pay for) ChatGPT, Claude and Gemini at the same time. — (search result, [Whizi](https://whizi.io/resources/ai-subscription-statistics/))

**Which assistants everyday people use (US)**
- Pew (survey 17–23 February 2026, 5,119 US adults, published 17 June 2026): about **half of US adults use AI chatbots**, up from a third in 2024; about **a quarter use them daily** (12% several times a day, 4% "almost constantly"). Brand use: **ChatGPT 44%, Gemini 24%, Copilot 17%, Meta AI 14%, Grok 8%, Claude 6%, Character.ai 3%**. Adults under 50 are about twice as likely as those 50+ to use ChatGPT (57% vs 28%); about three-quarters of adults 65+ never use chatbots. About **10%** use chatbots for emotional support or advice and **4%** for companionship. — [Pew Research Center](https://www.pewresearch.org/internet/2026/06/17/americans-and-ai-2026/); [Pew chart](https://www.pewresearch.org/chart/about-half-of-u-s-adults-now-use-ai-chatbots-up-from-a-third-in-2024/); [Pew chart: daily use](https://www.pewresearch.org/chart/about-a-quarter-of-u-s-adults-use-chatbots-daily/)
- 451 Research (via S&P Global, April 2026): about **54% of US consumers** say they have used generative AI tools. — [S&P Global](https://www.spglobal.com/energy/en/technology-ai-research-insights/blogs/are-we-the-data-data-ownership-and-control-dynamics-in-the-genai-age)

**Which jobs dominate**
- OpenAI's "How people are using ChatGPT" study (NBER working paper; published September 2025, so older info; analysis of 1.5 million conversations on consumer plans, classified automatically): about **70% of consumer use is non-work**; about **three-quarters of conversations are practical guidance, seeking information and writing**; **writing is the most common work task**; coding and self-expression are niche. **49% of messages are "Asking"** (advice), **40% "Doing"** (drafting, planning, programming). — [OpenAI](https://openai.com/index/how-people-are-using-chatgpt/)

**Nigeria and SMEs**
- A Google/Ipsos study released 20 January 2026 reports **88% of Nigerian adults have used an AI chatbot**, up 18 points from 2024 (one outlet calls it a 2025 study, so the survey year is inconsistent; online-sample surveys of this type usually over-represent connected urban adults). — [Business Metrics NG](https://businessmetricsng.com/nigerians-leading-global-ai-adoption-as-88-use-chatbots-google-survey-shows/)
- Contradicting measure: Microsoft's AI Diffusion Report is cited as putting Nigeria's national AI use rate at **10.1% in Q1 2026, 110th of 147 countries** (secondary citation, not checked against Microsoft). — [African Tech Pulse Q2 2026 (secondary)](https://durodola.africa/african-tech-pulse-quarterly.html)
- A "Meta-linked report" is cited as saying **93% of Meta AI prompts in Sub-Saharan Africa are made via WhatsApp** (secondary; primary not found). — [African Tech Pulse Q2 2026 (secondary)](https://durodola.africa/african-tech-pulse-quarterly.html)
- Nigerian SME AI adoption figures conflict by definition: one study says adoption is **under 18%** of SMEs (about 32% of larger firms); another says only **about 9%** of Nigerian and South African SMEs have embedded AI in daily operations; a narrow survey of digitally active firms in Lagos, Abuja and Rivers says **74.1%**. — [IJOIS paper](https://ijois.com/ijoisjournal/uploads/publications/Artificial_Intelligence_Adoption_and_Organizational_Performance_among_Small_and_Medium_Enterprises_in_Nigeria_7729fe3b3364.pdf); [Cureus Journals paper](https://assets.cureusjournals.com/artifacts/upload/original_article/pdf/13324/CureusJournals_1332420260824-26917-kqxuvf.pdf); [Svedberg Open paper](https://www.svedbergopen.com/index.php/ijaiml/article/download/9/9/136)
- A Nigerian outlet headlines that SMEs add about **$2bn of social-media-based sales** to GDP (headline only seen). — [Economic Confidential](https://economicconfidential.com/smes-boost-nigerias-gdp/)

### Inferences
- **The two "how many pay" numbers are not comparable.** Menlo's 55% is self-reported, among AI users, for any AI product; the NBER 2.9% is observed card spend, among all consumers, for four providers only. Card data probably also misses subscriptions billed through Apple/Google app stores (an assumption, not checked in the paper). Use 2.9% as the floor for "pays a frontier assistant directly" and treat 55% as an upper bound on "pays for something AI".
- **Multi-AI payers are a real but shrinking niche.** Fewer than 30% of Anthropic payers also pay OpenAI (April 2026), down from 45%. The pitch "one memory across all your assistants" therefore fits fewer people each quarter. The growing behaviour is **switching** (spikes at model releases, ChatGPT losing UK spend share to Claude), which suggests positioning Cognitum as **"take your context with you when you switch"** rather than only "use many AIs at once".
- **Claude power users are the highest-value consumer pool and Cognitum's easiest technical fit.** Claude has the highest share of $100+/month payers (7.3%) and Claude allows custom connectors on every plan. But Claude reaches only 6% of US adults (Pew), so this is a prosumer niche, not "everyday people" at large.
- **ChatGPT is where everyday people are (44% of US adults), and that is exactly where Cognitum's connector does not work on Free** (see section 3). An "everyday people" plan that depends on the MCP connector addresses the minority.
- **Dominant jobs map unevenly to memory.** Practical guidance and advice ("Asking", 49%) benefits from stable personal context (job, family, health constraints, goals), which is the native-memory use case. Writing (the top work job) benefits from voice, audience and client context, which fits knowledge workers, freelancers and creators.
- **Nigerian SMEs live in WhatsApp, not in Claude or ChatGPT desktop.** If 93% of Meta AI prompts in the region go through WhatsApp (unverified), an MCP connector for Claude/ChatGPT misses where Nigerian small businesses actually use AI.

Sub-segment assessment (interpretation built on the findings above):

| Sub-segment | Pain Cognitum solves | Evidence of willingness to pay | Reachable with current product? | Verdict |
|---|---|---|---|---|
| Multi-AI / Claude power users (pay $20–100+/mo) | High: context split across vendors and coding agents; switching at model releases | Strongest: already pay, Claude Max share 7.3% | Yes on Claude (any plan); ChatGPT only on paid/Business tiers | **First** |
| Knowledge workers, freelancers, consultants | High: per-client context, writing voice, re-explaining projects | Indirect: Gamma's micro-creators were teachers and consultants; work budgets | Mostly yes if on Claude or paid ChatGPT | **First (overlaps with above)** |
| Creators and marketers | Medium: brand voice, audience, offers | Unknown; they buy specialised tools (CapCut, Canva top mobile) | Partly | Second; best as a **channel** (they make the videos) |
| Solopreneurs / Nigerian SMEs on WhatsApp/Instagram | Medium-high in theory (product catalogue, prices, customer tone) | Low evidence; low embedded AI adoption (9–18%); price anchor ₦7,000 | No: they use WhatsApp/Meta AI and ChatGPT Free | Later, only with a WhatsApp-native or copy-paste product |
| Job seekers | Episodic (CV, cover letters) | None found; short need implies churn | Weak | Not a target |
| Health / family / life admin | High sensitivity; approval-first is a strong fit | None found; trust bar highest | Weak (ChatGPT Free) | Message, not segment: use as trust proof |
| Non-native English speakers | Unknown | No data found | — | Gap |

### Gaps
- No primary measurement of simultaneous *use* (not payment) of 2+ assistants by consumers.
- Menlo's 55% paying figure and the top-14% concentration could not be confirmed against the PDF.
- No usage-by-job split for Claude consumer users in 2026 was searched (Anthropic Economic Index not checked for budget reasons).
- No Nigeria-specific data on how many people pay for AI, or on which assistants they use beyond "88% have used a chatbot".
- No data found on job seekers, health/life-admin users or non-native English speakers as distinct AI-paying segments.

## 2. How consumer AI tools actually acquired and kept everyday users (playbooks with numbers)

### Takeaway
The 2024–2026 consumer AI breakouts grew mainly through **word of mouth from a product people show to others**, **a shareable output that carries the brand** (Granola notes, Gamma decks), **large cohorts of paid micro-creators** (Gamma: 32% of signups; Turbo AI: about $5 per video), **controversy plus clippers** (Cluely), and **distribution bundles** (Perplexity with Airtel and other telcos). Almost none relied mainly on paid ads. Most figures come from founders and growth blogs, not audited data.

### Cited Findings
**Wispr Flow (voice dictation)**
- CEO interview: growth "at about 50% month over month, both in revenue and user base. Primarily it's driven by word of mouth." — [Computerworld](https://www.computerworld.com/article/4107331/wispr-ceo-interview-post-keyboard-office.html)
- Investor Forerunner says about **90% of growth has been word of mouth with near-zero paid spend**. — [Forerunner Ventures](https://forerunnerventures.com/perspectives/investing-in-wispr-nothing-speaks-louder-than-a-product-s-cult-love)
- A GTM breakdown estimates traffic mix at about **30% organic search, 25% direct, 20% paid search, 7.3% referrals, 7% paid social**, and about **$10M ARR by October 2025**; it argues word of mouth shows up as direct and branded search, not as referral clicks (third-party estimate). — [Postbeam](https://www.postbeam.ai/blog/how-wisprflow-grows)
- Reported **ARR up 10x in five months** with a $25M extension at a $700M valuation (November 2025, older). — [The Bridge (JP)](https://thebridge.jp/2025/11/slug-wispr-flow-25m-funding-notable-capital)
- A stats roundup claims **70–80% of users retained after one year and about 19% converting to paid** (secondary, unverified). — [Tenet](https://www.wearetenet.com/blog/wispr-flow-statistics)

**Granola (meeting notes)**
- Usage grew mostly through word of mouth among VCs and founders, who passed it to teammates (2024, older). — [TechCrunch, Oct 2024](https://techcrunch.com/2024/10/23/vcs-love-using-the-ai-meeting-notepad-granola-so-they-gave-it-20m); [Sacra](https://sacra.com/c/granola/)
- Co-founder Sam Stephenson: growth has been almost entirely word of mouth, people recommending it or **sharing notes with each other**. — [Cognitive Revolution podcast](https://www.cognitiverevolution.ai/calm-ai-for-crazy-days-inside-granola-s-design-philosophy-with-co-founder-sam-stephenson/)
- Sacra describes a "Superhuman strategy": deliberately targeting influential, high-value users who become evangelists. — [Sacra](https://sacra.com/c/granola/)
- Named invite links: Granola's referral page reads "Lenny invited you to try Granola". — [Granola referral page](https://www.granola.ai/?referee=Lenny)
- No meeting bot joins calls, so a human has to bring Granola up and vouch for it (growth analysis). — [The VC Corner](https://www.thevccorner.com/p/granola-growth-playbook-unicorn-2026)
- Raised $43M at a $250M valuation (May 2025) and later became a unicorn. — [TechCrunch, May 2025](https://techcrunch.com/2025/05/14/ai-note-taking-app-granola-raises-43m-at-250m-valuation-launches-collaborative-features); [Betaworks](https://www.betaworks.com/writing/granola-has-officially-become-a-unicorn)

**Gamma (AI presentations)**
- A post attributed to Gamma's growth lead: "Creator marketing is our #1 channel. It drove **32% of signups** as we scaled $0 to $100M ARR." — [The GTM Newsletter](https://thegtmnewsletter.substack.com/p/how-gamma-grew-to-100m-arr-and-a); [GTMnow](https://gtmnow.com/how-gamma-grew-to-100m-arr-and-a-2-1b-valuation/)
- Gamma paid **thousands of micro-creators** rather than celebrities, in tight communities such as **teachers and consultants**; CEO Grant Lee reportedly onboarded creators personally. — [HubSpot Startups magazine](https://startups.hubspot.com/magazine/issue06/gamma); [The GTM Newsletter](https://thegtmnewsletter.substack.com/p/how-gamma-grew-to-100m-arr-and-a)
- Gamma's stated rules: "90% of your reach comes from <10% of content", so go broad and spend enough to find that 10%; judge creators in **monthly cohorts by signups**, not one by one. — [The GTM Newsletter](https://thegtmnewsletter.substack.com/p/how-gamma-grew-to-100m-arr-and-a)
- Product loop: slides created become slides shared and viewed, which brings new users. — [The GTM Newsletter](https://thegtmnewsletter.substack.com/p/how-gamma-grew-to-100m-arr-and-a)
- **$100M ARR with about 50 employees, profitably**; signups grew from 5,000 a day to 50,000 a day after a viral launch post. — [SaaStr](https://www.saastr.com/how-gamma-hit-100m-arr-with-a-team-of-50-grant-lees-4-lessons-at-saastr-ai-2026/); [SaaSRise](https://www.saasrise.com/news/gamma-hits-100m-arr-with-50-employees-ceo-shares-growth-playbook-99cfd8b1-da14-418d-9e00-2186dd601b32)
- A HubSpot promotional page claims Gamma reached $50M ARR spending only $5M via creators; this is marketing copy, not audited. — [HubSpot offer page](https://offers.hubspot.com/influencer-led-growth-prompts)

**Cluely (controversial "cheat" assistant)**
- Growth blog estimate: about **$5M ARR in about three months** via controversial content, a "creator army of clippers" and a16z funding; based on a founder tweet. — [Postbeam](https://www.postbeam.ai/blog/how-cluely-grows)
- Conflicting newsletter figures: about $3M ARR in June rising to $7M by early July, with 70,000 users. — [The Signal](https://signalhub.substack.com/p/learning-in-shorts-grew-arr-10x-to)

**Perplexity (answer engine)**
- Airtel in India bundled free Perplexity Pro with mobile plans; India users reportedly grew **640% year on year in Q2 2025** (older; growth blog). — [AI Funding Tracker](https://aifundingtracker.com/perplexity-ai-valuation-growth-strategy/)
- Similar distribution deals with SoftBank and Deutsche Telekom. — [Product Growth blog](https://www.productgrowth.blog/p/how-perplexity-hacked-its-growth)
- Reported about **$200M ARR by October 2025 "with no advertising budget"** (growth blogs). — [Read Signal](https://www.readsignal.io/article/perplexity-growth-breakdown); [AI Funding Tracker](https://aifundingtracker.com/perplexity-ai-valuation-growth-strategy/)

**Other playbooks from prior notes**
- Turbo AI (study notes) paid TikTok creators about **$5 per video plus bonuses for viral videos**; grew from 1M to 5M users in about six months on $750K of funding. — [TechCrunch, 23 Oct 2025](https://techcrunch.com/2025/10/23/20-year-old-dropouts-built-ai-notetaker-turbo-ai-to-5-million-users/) (prior notes)
- Lovable reports "double-digit conversion rates" from free users after heavy freemium spend, and a newsletter partnership giving paid subscribers free access converted at **over 40%**. — [Stripe customer story](https://stripe.com/en-br/customers/lovable-elena-verna) (prior notes)
- Notion's Builders Program pays **$50 per approved startup trial**. — [Notion Builders](https://www.notion.com/builders) (prior notes)
- Anthropic made Claude memory free and added a ChatGPT-memory import tool, framed by Bloomberg as an attempt to "win users from ChatGPT". — [Bloomberg, 3 Mar 2026](https://www.bloomberg.com/news/articles/2026-03-03/anthropic-tries-to-win-users-from-chatgpt-with-memory-feature) (prior notes)
- Supermemory began as an open-source consumer "second brain" app, reached 50,000+ users and 10,000 stars, then moved to selling an API to teams. — [Supermemory blog](https://supermemory.ai/blog/supermemory-raises-3-million-and-building-the-best-memory-engine-for-llms) (prior notes)

### Inferences
- **Cognitum lacks the strongest loop the winners had: a visible, shareable output.** Gamma decks and Granola notes carry the brand to non-users. Memory is invisible by design. Candidate shareable artifacts (untested): a "my AI profile" card someone can show; a "what my AI knows about me" before/after screenshot; a shareable project or client "context pack" a freelancer sends to a collaborator.
- **Creator cohorts are the cheapest proven paid channel for a small team.** Turbo AI's ~$5/video and Gamma's micro-creator cohorts suggest a budget of a few hundred dollars per month can test 20–50 small creators (teachers, consultants, Claude/ChatGPT tip accounts) and judge them by signups per monthly cohort. This is an extrapolation; no memory-product creator campaign data was found.
- **Wispr Flow and Granola show that "people show it to each other" beats acquisition spend**, but both have a visible daily moment (dictating, the notes after a meeting). Cognitum's equivalent moment is the approval prompt ("Save this?"), which could double as the demo in short videos.
- **Switching moments are an acquisition calendar.** Because switching spikes at model releases (section 1), "move your context to the new model in one step" content timed to each major release is a plausible low-cost hook (inference).
- **Bundles work but are out of reach early.** Perplexity's telco deals required scale. For a Lagos team, the reachable version is bundling with a newsletter, community or course (Lovable's >40% newsletter conversion) rather than a telco.
- **Controversy (Cluely) is a poor fit** for a product whose core promise is trust.

### Gaps
- No primary numbers found for Character.ai, Raycast, Superhuman, Arc/Dia, Speechify, Poe or Grammarly acquisition (not searched; budget).
- No data on waitlist-to-activation or invite-only conversion for consumer AI tools.
- Wispr Flow's referral program terms and Granola's referral reward could not be confirmed.
- No creator-campaign results for any AI memory product.

## 3. Onboarding friction for non-technical users: connectors vs extensions vs apps

### Takeaway
For everyday people the MCP connector is a hard gate. **ChatGPT Free cannot add custom connectors**, and on paid individual ChatGPT plans support is limited or unclear; full MCP with write actions is documented for Business/Enterprise/Edu. **Claude allows one custom connector on Free**, but shows warnings about unverified services and "hidden instructions", and Claude reaches about 6% of US adults. No published drop-off data for MCP setup by non-technical users was found.

### Cited Findings
- OpenAI's help article says "Apps, full MCP support and developer mode" are available for **ChatGPT Business and Enterprise/Edu** on web; it does not mention Plus or Free. — [OpenAI Help](https://help.openai.com/en/articles/12584461)
- Boomi's setup guide says **Plus and Pro** users can use **read-only** custom MCP servers in developer mode; write-capable connectors are limited to Business, Enterprise and Education. — [Boomi docs](https://help.boomi.com/docs/Atomsphere/Platform/Connect_chatgpt_setup)
- An OpenAI community thread is titled "Feature Request: Enable Custom MCP Server Connections for Individual ChatGPT Plans", indicating individual plans lacked it when posted (date not shown). — [OpenAI Community](https://community.openai.com/t/feature-request-enable-custom-mcp-server-connections-for-individual-chatgpt-plans/1418205)
- A forum post reports OpenAI later removed the need to switch on an explicit "developer mode" to connect custom MCP servers; date unclear. — [OpenAI Community](https://community.openai.com/t/mcp-server-tools-now-in-chatgpt-developer-mode/1357233)
- OpenAI's developer docs label Developer Mode "elevated risk" and warn about prompt injection, destructive writes and malicious servers; VentureBeat headlined it "powerful but dangerous". — [OpenAI developer docs](https://developers.openai.com/api/docs/guides/developer-mode.md); [VentureBeat](https://venturebeat.com/dev/openai-adds-powerful-but-dangerous-support-for-mcp-in-chatgpt-dev-mode)
- "Free — no custom connectors" on ChatGPT. — [Coworker.ai](https://coworker.ai/blog/chatgpt-mcp) (prior notes)
- Claude: custom connectors via remote MCP are available on Free (limited to **one** custom connector), Pro, Max, Team and Enterprise. Warnings shown include "Custom connectors allow you to connect Claude to services that haven't been verified by Anthropic", "Malicious MCP servers may include hidden instructions", and "Only connect Claude to servers built and hosted by organizations and applications you trust." — [Claude Help Center](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp) (prior notes)
- Security researchers demonstrated data exfiltration through a malicious custom MCP in ChatGPT. — [PromptArmor](https://promptarmor.substack.com/p/chatgpt-custom-mcp-data-exfiltration) (prior notes)
- Browser extensions were the earlier consumer route for cross-AI memory, and several retreated: Mem0's OpenMemory Chrome extension was reportedly archived in March 2026 (competitor's claim); MemoryPlugin's extension injects a panel into ChatGPT, Claude and Gemini pages. — [MemoryPlugin on OpenMemory](https://www.memoryplugin.com/alternatives/openmemory); [MemoryPlugin](https://www.memoryplugin.com/) (prior notes)
- Clutch (May 2026): **78% of smartphone users** say they have become more cautious about granting app permissions since AI took off. — [Clutch](https://clutch.co/press-releases/app-permissions-survey)
- Pew: ChatGPT 44% vs Claude 6% of US adults. — [Pew Research Center](https://www.pewresearch.org/internet/2026/06/17/americans-and-ai-2026/)

### Inferences
- **The connector path selects for prosumers, which is fine if Cognitum targets prosumers and fatal if it targets "everyday people".** The everyday ChatGPT Free user cannot install it at all; the Claude Free user must spend their only connector slot on Cognitum and click past a malware warning.
- **A zero-install fallback is required for any broader consumer play.** Options (all untested): a copy-paste "context card" the user pastes into any chat (mirrors Claude's own import prompt); a mobile/web app where users approve and edit memories and then copy them out; a WhatsApp bot for Nigerian users. A browser extension adds reach on desktop ChatGPT but adds a second permission scare (78% more cautious about permissions) and has a record of retreat in this category.
- **Pre-empt the warning in onboarding.** Show the exact warning text with a screenshot before the user meets it, and say plainly that every custom connector shows it. This is a common onboarding tactic; no data on its effect was found.
- **The single Claude Free slot is contested.** Cognitum competes with every other connector for it, which argues for being "the one connector you need" (memory plus handoffs) in copy aimed at Claude Free users.

### Gaps
- **No published conversion or drop-off data** for non-technical users adding MCP connectors, nor for multi-step consumer AI onboarding in general.
- ChatGPT custom-connector eligibility for Free, Go, Plus and Pro as of December 2026 remains unconfirmed; the official help page could not be opened.
- No data on mobile support for custom connectors in the Claude or ChatGPT apps (most everyday use is mobile in Nigeria; not checked).

## 4. Willingness to pay and pricing: benchmarks, churn, Nigeria/Africa pricing

### Takeaway
Consumer AI apps convert to paid somewhat better than other apps but **lose subscribers much faster**: RevenueCat puts annual retention at about **21% for AI apps vs 31% for others**, and card data shows the big assistants keep only **20–45% of subscribers a year**. In Nigeria the price anchor is **ChatGPT Go at ₦7,000/month** (Plus ₦31,500), so Cognitum Pro at $9.99 converted at OpenAI's own Plus naira ratio (about ₦15,700, an inference) would cost more than twice ChatGPT Go.

### Cited Findings
- RevenueCat "State of Subscription Apps 2026" (115,000+ apps, $16B+ revenue, published March 2026): AI apps make up **27.1%** of apps on the platform; median **trial-to-paid 8.5% vs 5.6%** for non-AI apps; **download-to-paid 2.4% vs 2.0%**; median realized lifetime value per payer **$18.92 vs $13.59**; refund rate **4.2% vs 3.5%**; annual-subscription churn about **30% faster** for AI apps. — [TechCrunch, 10 Mar 2026](https://techcrunch.com/2026/03/10/ai-powered-apps-struggle-with-long-term-retention-new-report-shows/); [RevenueCat report](https://www.revenuecat.com/state-of-subscription-apps-2026/)
- Annual subscription retention **21.1% for AI apps vs 30.7%** for non-AI apps; AI apps "earn 41% more per user but churn 30% faster". — [PPC Land](https://ppc.land/ai-apps-earn-41-more-per-user-but-churn-30-faster-revenuecat-finds/); [DEV Community summary](https://dev.to/zaraai_0b75675ddc9204c716/ai-apps-generate-41-more-revenue-per-user-but-lose-79-of-annual-subscribers-before-month-13-485a)
- Weekly retention is the one measure where AI apps lead. — [TechCrunch](https://techcrunch.com/2026/03/10/ai-powered-apps-struggle-with-long-term-retention-new-report-shows/)
- Major AI providers' **annual customer retention ranges from 20% to 45%**, lower than many other subscription products; "the biggest providers keep fewer than half their subscribers a year". — [HBS Working Knowledge](https://library.hbs.edu/working-knowledge/gen-ai-has-many-fans-but-few-consumers-pay-for-it); [Fortune, 6 Dec 2026](https://fortune.com/2026/12/06/ai-subscription-retention-harvard-study/)
- Consumer memory/second-brain products cluster at **$8–12/month** (Recall $10, Saner $8–12, Bee Pro $12, MemoryPlugin about $4–15). — prior notes, `/home/user/cognitum-site/research_notes/Cognitum memory competitor landscape/consumer_and_student_memory.md` (sources there)
- Mem's pricing page reportedly says it "is winding down and no longer offers new paid subscriptions". — [Mem](https://get.mem.ai/pricing) (prior notes)

**Nigeria/Africa**
- OpenAI launched ChatGPT Go in Nigeria, Kenya and South Africa (October 2025). — [TechCabal, 23 Oct 2025](https://techcabal.com/2025/10/23/openai-brings-chatgpts-cheapest-plan-to-nigeria-kenya-south-africa/); [Technext, 17 Oct 2025](https://technext24.com/2025/10/17/chatgpt-naira-pricing/)
- A pricing page checked on 18 November 2026 lists **Go ₦7,000, Plus ₦31,500, Pro from ₦144,900** per month including VAT, with Go and Plus billed **monthly only**. Third-party source; OpenAI's naira prices were not seen directly. — [Zemith](https://www.zemith.com/id/learn/chatgpt-price-nigeria); [Techuncode (₦7,000)](https://techuncode.com/?p=53454)
- OpenAI's Go announcement gives the US price as **$8/month** and notes Go pricing is localized in some markets. — [OpenAI, Introducing ChatGPT Go](https://openai.com/am-ET/index/introducing-chatgpt-go/)

### Inferences
- **Implied exchange rates (inference from the Zemith prices):** Plus at ₦31,500 for a $20 plan implies about ₦1,575 per dollar (VAT included). Go at ₦7,000 for an $8 plan implies about ₦875 per dollar, so **Go is priced about 44% below the Plus-implied rate in Nigeria**: OpenAI already discounts its cheapest plan regionally. At the Plus ratio, Cognitum Pro ($9.99) would be about ₦15,700, more than double ChatGPT Go.
- **A Nigerian price needs to sit well under ₦7,000** to make sense as an add-on to an assistant people already pay for. No Nigerian willingness-to-pay data for AI add-ons was found, so any specific naira figure is a guess to be tested.
- **Annual plans protect revenue but do not fix churn.** With AI-app annual retention near 21%, upfront annual billing collects a year of revenue before most churn. The Zemith listing implies ChatGPT does not offer annual billing in Nigeria, which leaves an opening, but naira devaluation risk makes annual naira prices risky for the seller.
- **Memory is a retention feature for the assistant, not a standalone purchase.** The evidence that people churn from the assistants themselves (20–45% annual retention) and that consumer memory startups shut or pivoted means a $9.99 consumer memory subscription faces both problems. Pricing that ties to work value (per client/project, or a team plan) is more defensible than "memory" alone (interpretation).
- **Lifetime deals:** no evidence found either way for consumer AI; with variable inference/storage costs and a churn-heavy category, an LTD would front-load cash but create a permanent cost liability (interpretation).

### Gaps
- RevenueCat's regional breakdown (Africa/low-income markets) and price-point mix were not seen.
- No app-store price tier data for Nigeria, and no data on how many Nigerians pay for ChatGPT Go.
- No evidence on bundles or lifetime deals for consumer AI tools.
- Claude's naira or African pricing not checked.

## 5. Trust and privacy: what reassures people to give a startup their personal context

### Takeaway
Distrust is the norm: roughly 9 in 10 privacy-minded respondents worry about AI using their data without consent, and half of consumers in a seven-market study trust AI less than humans with personal data. Default training on chats by big vendors and the Limitless/Meta terms change give Cognitum's "nothing saved without approval, every memory removable" a real contrast. No evidence was found that local-first design, open source or certifications measurably lift consumer conversion.

### Cited Findings
- Malwarebytes (March 2026, self-selected newsletter readers who skew privacy-conscious): nearly **9 in 10** worry about AI using their data without consent; respondents report declining to share personal details with AI tools; **63%** feel resigned that their data is already out there (down from 74% a year earlier). — [Malwarebytes](https://www.malwarebytes.com/blog/privacy/2026/03/90-of-people-dont-trust-ai-with-their-data)
- Usercentrics/Cookiebot "State of Digital Trust" 2026 (11,000 consumers, seven markets): about **52%** trust AI less than humans with their personal data, up from 48%. — [Cookiebot](https://www.cookiebot.com/us/digital-trust-report-ai-retail/)
- 451 Research (S&P Global, April 2026): OpenAI and Anthropic consumer terms collect prompts and responses and **train on them by default unless users opt out**. — [S&P Global](https://www.spglobal.com/energy/en/technology-ai-research-insights/blogs/are-we-the-data-data-ownership-and-control-dynamics-in-the-genai-age)
- Clutch (May 2026): **96%** of smartphone users are concerned about how apps use their personal data. — [Clutch](https://clutch.co/press-releases/app-permissions-survey)
- Deloitte Connected Consumer (2025 data, 3,524 US consumers, older): only **20%** say tech providers are very clear about what data they collect. — [Deloitte](https://www.deloitte.com/us/en/about/press-room/connectivity-mobile-trends-survey.html)
- F-Secure (April 2026, US/UK): trust in chatbots is situational and depends on the task and its stakes. — [F-Secure](https://www.f-secure.com/en/partners/illuminate-research/consumer-ai-survey-april-2026)
- Only **4%** of 2,050 real ChatGPT memories were initiated by users; **28%** contained GDPR-defined personal data. — [arXiv 2602.01450](https://arxiv.org/html/2602.01450v1) (prior notes)
- After Meta acquired Limitless, users had to accept updated privacy terms to keep using it, and the Rewind desktop app was shut. — [TechCrunch, 5 Dec 2025](https://www.techcrunch.com/2025/12/05/meta-acquires-ai-device-startup-limitless/) (prior notes)
- Claude publishes a list of data its memory never saves (such as government ID numbers and immigration status) and offers per-project memory. — [Claude Help](https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context) (prior notes)
- In Nigeria, PiggyVest is described as operating in a "low trust environment"; its users publicly vouch for it during outages. — [PYMNTS](https://pymnts.com/?p=1250254); [Condia](https://thecondia.com/nigerian-startups-community-led-growth/)

### Inferences
- **Lead with consent and deletion, backed by specifics people can check**: "nothing saved until you tap yes", a visible list of every memory, one-tap delete with a stated deletion time, "we never train on your memories", and what happens if LamLab is acquired or shuts down (an export-and-delete promise answers the Limitless fear). These are standard trust signals; no conversion data on their effect was found.
- **Name and face matter more than badges for a small startup.** In Nigeria's low-trust market, PiggyVest's growth came from visible founders and community vouching rather than certifications (section 6). For a Lagos team, founder-led video and named early users are likely stronger than an early SOC 2 claim (interpretation).
- **Health/family/life-admin users are where approval-first matters most**, but also where a small startup is least trusted. Use these scenarios in messaging ("it won't remember your diagnosis unless you say so") rather than as a paid target segment.

### Gaps
- No evidence found on whether local-first storage, open-sourcing or certifications (SOC 2, ISO 27001) change consumer sign-up or payment rates.
- No Nigeria-specific survey on trust in AI startups with personal data.
- Privacy-focused consumer app case studies (Proton, Signal, DuckDuckGo) not searched (budget).

## 6. Africa-specific channels and examples of African consumer apps that grew through them

### Takeaway
The best-documented Nigerian consumer growth story, PiggyVest, grew largely by **word of mouth and playful Twitter presence with next to nothing spent on marketing**, adding offline marketing only later, and is sustained by community vouching. WhatsApp is the dominant AI surface in the region (93% of Meta AI prompts, unverified). Evidence for Chowdeck, Bamboo and Moniepoint channel tactics was not found.

### Cited Findings
- PiggyVest's CMO and co-founder Joshua Chibueze says the company grew largely through **word-of-mouth marketing** and began offline marketing only in the last two years of the period discussed. — [Condia, Zero to Scale](https://thecondia.com/wp-content/zero-to-scale-joshua-chibueze-cmo-and-co-founder-piggyvest/)
- Co-founder Odunayo Eweniyi (2020, older) described **Twitter-enabled bootstrapping with next to nothing spent on marketing** and building through multiple trials. — [TechCabal, 2 Jun 2020](https://techcabal.com/2020/06/02/tclive-piggyvest-odun-eweniyi/)
- PiggyVest and Abeg regularly traded public banter on Twitter; celebrities and influencers sponsored by Abeg used the app to send money to fans during Big Brother Naija (secondary). — [The Playbook by Suzanna](https://theplaybookbysuzanna.substack.com/p/from-tweet-to-trending-movement-how)
- "Whenever we experience glitches, we always have users vouching for us" (a PiggyVest product marketer, in a write-up on community-led growth in Nigerian startups). — [Condia](https://thecondia.com/nigerian-startups-community-led-growth/)
- PiggyVest had paid out ₦1.1 trillion to users in six years (August 2023, older). — [TechCabal, 31 Aug 2023](https://techcabal.com/2023/08/31/piggyvest-1-1trillion/)
- An essay argues trust, community and social proof drive tech adoption in Africa (opinion). — [Consonance Club](https://consonanceclub.substack.com/p/rethinking-growth-how-trust-community)
- WhatsApp: 93% of Meta AI prompts in Sub-Saharan Africa are reportedly made via WhatsApp (secondary). — [African Tech Pulse Q2 2026](https://durodola.africa/african-tech-pulse-quarterly.html)
- Nigerian SME customer interaction runs largely over WhatsApp and Instagram, per an SME study and a blog. — [Svedberg Open paper](https://www.svedbergopen.com/index.php/ijaiml/article/download/9/9/136); [Cterling blog](https://cterling.com/ai-for-small-businesses-nigeria/)
- Perplexity's telco bundle (Airtel India) is the main documented AI-distribution precedent in an emerging market. — [AI Funding Tracker](https://aifundingtracker.com/perplexity-ai-valuation-growth-strategy/)

### Inferences
- **For a Lagos team, the PiggyVest pattern is the closest local precedent**: founder-visible, playful, consistent presence on X (Nigerian tech Twitter), plus early users who vouch publicly. Cognitum could run "show your approved memories" threads and short videos of the approval moment. This is untested for an AI tool.
- **WhatsApp is the reach channel; it is not a product surface for Cognitum today.** WhatsApp Status and Channels can spread videos and invite links cheaply, but the product cannot plug into Meta AI inside WhatsApp, so a WhatsApp audience would land on a product that works on Claude (rarely used) or on paid ChatGPT (rare in Nigeria).
- **Nigerian everyday users are a poor first paying market but a good first community**: high chatbot use (88% "have used"), English-speaking, reachable on X/WhatsApp/TikTok by the team at low cost, and useful for testimonials, bug reports and content. Revenue should be expected first from international prosumers paying in dollars (inference).
- **Tech influencer and community partnerships** (Nigerian tech X accounts, developer and student communities, freelancer groups) are the plausible paid channel; no costs or results for AI tools were found.

### Gaps
- No sourced growth tactics found for Chowdeck, Bamboo, Moniepoint consumer, or for any African AI consumer app (not searched beyond one query; budget).
- A claim that PiggyVest onboarded "over 70,000 nano-influencers across Kenya, Uganda and Tanzania" appeared in a search summary of a Substack piece. It looks misattributed (PiggyVest is Nigeria-focused) and is **excluded as unreliable**.
- No data on Nairaland, X Spaces or TikTok effectiveness for Nigerian tech products.
- No data on WhatsApp Channel or Status reach for startup marketing in Nigeria.

## 7. Overall: should Cognitum go after everyday people, and how?

### Takeaway
Not as a mass segment. The evidence points to **prosumers, not everyday people**: people who already pay for Claude (or Claude plus another assistant), and knowledge workers, freelancers and consultants who re-explain clients and projects. Everyday ChatGPT Free users cannot install the connector, rarely pay (2.9% of US consumers pay a frontier assistant), and already get free native memory. Use everyday people, including Nigerian users, as a **community and content audience**, and keep the paid funnel on prosumers.

### Cited Findings
- 2.9% of US consumers pay any of OpenAI/Anthropic/Google/xAI; providers retain 20–45% of payers a year; multi-homing is falling. — [NBER w35953](https://www.nber.org/papers/w35953); [Fortune](https://fortune.com/2026/12/06/ai-subscription-retention-harvard-study/)
- ChatGPT reaches 44% of US adults, Claude 6%. — [Pew](https://www.pewresearch.org/internet/2026/06/17/americans-and-ai-2026/)
- ChatGPT Free has no custom connectors; Claude Free has one. — [Coworker.ai](https://coworker.ai/blog/chatgpt-mcp); [Claude Help](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp)
- Claude has the highest share of $100+/month consumer payers (7.3%) and gained UK spend share from 7% to 29%. — [a16z](https://a16z.com/100-gen-ai-apps-7/); [Who Pays for AI?](https://whopaysfor.ai/paper/who-pays-for-ai.pdf)
- AI apps: trial-to-paid 8.5% median, annual retention about 21%. — [TechCrunch](https://techcrunch.com/2026/03/10/ai-powered-apps-struggle-with-long-term-retention-new-report-shows/); [PPC Land](https://ppc.land/ai-apps-earn-41-more-per-user-but-churn-30-faster-revenuecat-finds/)
- Gamma's micro-creator cohorts (32% of signups; teachers and consultants) and Turbo AI's ~$5/video creators. — [The GTM Newsletter](https://thegtmnewsletter.substack.com/p/how-gamma-grew-to-100m-arr-and-a); [TechCrunch](https://techcrunch.com/2025/10/23/20-year-old-dropouts-built-ai-notetaker-turbo-ai-to-5-million-users/)

### Inferences
**Recommended sequencing (interpretation, not tested):**
1. **Primary consumer target: "Claude-first prosumers"**: paying Claude users, especially those who also use ChatGPT or a coding agent, and freelancers/consultants who juggle clients. Pitch: "Your context follows you when you switch models, and nothing is saved unless you say yes." Acquisition: Claude tip creators and consultant/teacher micro-creators paid per video in monthly cohorts (Gamma/Turbo pattern); content timed to model releases (switching spikes); named invite links (Granola pattern).
2. **Secondary: knowledge workers on paid ChatGPT** once ChatGPT individual-plan connector eligibility is confirmed; until then, a copy-paste "context card" fallback so ChatGPT users get value without installing anything.
3. **Everyday people and Nigerian users: community, not revenue, for now.** Build a founder-visible presence on Nigerian tech X, WhatsApp Status/Channels and TikTok with the approval moment as the hook (PiggyVest pattern). Offer a naira price well below ChatGPT Go's ₦7,000 only after testing demand; the dollar-denominated $9.99 Pro sits at about twice the Go price at OpenAI's own Plus naira ratio.
4. **Do not target** job seekers (episodic), health/life-admin (trust bar too high for paid acquisition) or Nigerian WhatsApp SMEs (product does not reach WhatsApp) with paid effort now. Revisit SMEs only with a WhatsApp-native or copy-paste product.
- **Single metric to watch** (consistent with the prior report): activated users whose memory is used from two or more tools; for consumers, add **memories approved per week** as the habit signal, because memory invisible to the user cannot be shared or recommended.
- **The biggest unsolved GTM problem for consumers is the lack of a shareable output.** Without one, word of mouth (the main engine for Wispr Flow, Granola and Gamma) has nothing to carry.

### Gaps
- No evidence that any consumer will pay for cross-AI memory as a standalone product (consistent with the prior report).
- No tested data on copy-paste or extension fallbacks for ChatGPT Free users.
- No Nigeria-specific willingness-to-pay data for AI add-ons; any naira price is a hypothesis.
- All numbers in this file come from search-result summaries because page fetches were blocked; verify headline figures (NBER 2.9%, Pew brand shares, RevenueCat ratios, ChatGPT Go ₦7,000, Gamma 32%) on the primary pages before publication.
