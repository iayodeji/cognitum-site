# Sequencing segments, one brand, pricing-page structure and resource gates for multi-segment startups (as of December 2026)

Method note (read first): research date 2026-12-07. In this session the page-fetch tool could not reach `www.sec.gov` or `www.lennysnewsletter.com` (host not on the session's network allowlist), so after two failures no further full-page fetches were attempted. Every finding below comes from web-search result summaries, which quote or paraphrase the listed pages; none of the pages was read in full. Where a summary did not make clear which of several listed URLs carried a claim, that is said explicitly. A few items are marked "(not re-fetched; from prior knowledge)": these are stable, well-known primary URLs that were not opened in this session and should be spot-checked before publication. Older information is dated. Revenue figures for private companies are mostly run-rates or third-party estimates (Sacra and others), not audited revenue.

---

## 1. Sequencing case studies: which segment came first, what triggered the next, what went wrong

### Takeaway
Every company in the set that now serves consumers, developers, teams and API/enterprise added those segments one at a time, usually 9 to 24+ months apart, and the second segment was opened after usage showed people were already bringing the first product into work (Dropbox, Slack, Notion, Canva) or after a single product broke out (Claude Code, ChatGPT). Even after a decade, the original segment often still dominates revenue (Canva's 25+ seat B2B segment was about 12.5% of revenue at end of 2025), which argues against splitting a small team four ways early.

### Cited Findings

**Notion (individuals and students, then teams, then enterprise)**
- Notion changed its free Personal plan to unlimited blocks in May 2020 (Wikipedia gives "as of May 2020"; another account says it was a response to rising remote work) — [Wikipedia: Notion](https://www.wikipedia.com/wiki/Notion_(app)); [TechCrunch: Notion drops usage limit on its personal free tier](https://techcrunch.com/?p=1990997)
- TechCrunch reported that Notion "has relied somewhat on bottom-up scaling", and that the free personal tier was meant to get personal users to move their workflows into team products — [TechCrunch](https://techcrunch.com/?p=1990997)
- Secondary histories say Notion opened a free tier for students and educators in September 2019, and that students and educators with a school email get paid-plan features free (date and terms not verified against a Notion primary page) — [Taskade: Notion history](https://www.taskade.com/blog/notion-history); [Nira: Notion history](https://nira.com/notion-history/)
- Notion pricing conflicts across sources: an older listing has Plus at $8 and Business at $15 per user per month; a 2026 source lists Plus at $10 and Business at $20 — surfaced in the same search; check notion.com/pricing before citing.

**Figma (designers, then developers and non-designers, then enterprise)**
- Commentary on Figma's 2025 IPO filing: 13M+ monthly active users, about two-thirds non-designers, about 30% developers — [SaaStr: Top 10 learnings from Figma's S-1](https://www.saastr.com/top-10-interesting-learnings-from-figmas-s-1-that-you-may-have-missed); [Clouded Judgement: Top 10 insights from Figma's IPO docs](https://cloud.substack.com/p/top-10-insights-from-figmas-ipo-docs). Primary filing (not fetched; sec.gov blocked): [Figma S-1/A](https://www.sec.gov/Archives/edgar/data/1579878/000162828025035381/figma-sx1a.htm)
- Education: Figma's Professional plan is free for educators and students, and the Organization plan is free for K-12 (per an analysis of the filing) — [SaaStr](https://www.saastr.com/top-10-interesting-learnings-from-figmas-s-1-that-you-may-have-missed); [CJ Gustafson: Figma S-1 breakdown](https://cjgustafson.substack.com/p/figma-ipo-s1-breakdown) (which of the two carried this line was not clear)
- Net dollar retention: 134% in 2024 and 132% as of Q1 2025 (summaries of the filing); Figma's Q3 2025 earnings call said NDR "increased two points to 131%". Gross retention was 96% as of March 31, 2025 (filing) — [Figma Q3 2025 earnings call transcript](https://s206.q4cdn.com/973901332/files/doc_financials/2025/q3/Figma-Q3-2025-Earnings-Call.pdf); [Figma S-1/A](https://www.sec.gov/Archives/edgar/data/1579878/000162828025035381/figma-sx1a.htm). One other source quoted 136% with an inconsistent date; treat as unreliable.

**Slack (free teams first; paid when usage spreads) — older data, 2019**
- Slack's April 2019 S-1: 88,000 "Paid Customers" (organizations with three or more paid users), up from 59,000 a year earlier; more than 500,000 organizations on the free plan; organizations usually trial Slack with the free version first and upgrade when they integrate their preferred third-party apps or spread use across the company — [Slack S-1 (2019)](https://sec.gov/Archives/edgar/data/1764925/000162828019004786/slacks-1.htm) (via search summary); [Fast Company: Only 15% of Slack's customers are paid](https://www.fastcompany.com/90340758/slack-ipo-only-15-of-customers-are-paid)

**Dropbox (consumers first; the business product followed what paying users were already doing) — older data, 2018**
- Commentary on Dropbox's 2018 S-1: over 90% of revenue came from self-serve channels; of 11 million paying users, about 30% used Dropbox for work on a Dropbox Business team plan and another 50% used it for work on an individual plan; only 2% of Dropbox users paid, against 17% at Box — [Stratechery: The Dropbox Comp (2018)](https://stratechery.com/2018/the-dropbox-comp/)

**Canva (individuals and education first; Teams, then Business, then Enterprise)**
- Sacra estimates Canva at about $4B ARR at end of 2025; Canva's own recap reported $3.5B recognized revenue for 2025 (different measures) — [Sacra: Canva](https://sacra.com/research/canva)
- Canva's B2B segment (accounts with 25+ seats) reached about $500M ARR with 100% growth, about 12.5% of total revenue (Sacra) — [Sacra: Canva](https://sacra.com/c/canva/)
- Canva relaunched Enterprise in May 2024 for teams of more than 100 people, with a dedicated customer success manager — [BusinessWire, May 2024](https://www.businesswire.com/news/home/20240523849577/en)
- Canva Business ($20 per person per month, no seat minimum) became the default plan for new team sign-ups, replacing Canva Teams; the ladder from October 2025 is Free, Pro, Business, Enterprise — [Sacra: Canva's shift from Teams to Enterprise](https://sacra.com/chat/h/eaef5fe6-9568-416e-be55-5482ebc12b83/); [TechRadar: Canva has a new plan](https://techradar.com/pro/canva-has-a-new-plan-as-it-continues-to-court-big-business)
- Canva's enterprise motion builds on organic adoption by individuals and teams inside a company, then approaches central IT with a consolidation proposal (security, support, SSO, contract pricing) — [Sacra: Bottom-up growth meets top-down sales](https://sacra.com/chat/h/14849ebf-11a7-453d-b0bb-175a744f375a/)

**Perplexity (consumer answer engine, then Enterprise Pro, then Sonar API)**
- April 23, 2024: Perplexity launched Enterprise Pro, described as "our first B2B offering"; $40 per seat per month or $400 per seat per year — [Perplexity blog](https://perplexity.ai/hub/blog/perplexity-launches-enterprise-pro); [Axios, Apr 23 2024](https://axios.com/2024/04/23/perplexity-ai-enterprise-search-answer-engine)
- January 21, 2025: Perplexity launched the Sonar API (Sonar and Sonar Pro tiers), with Sonar at $5 per 1,000 searches plus $1 per 750,000 words in or out; coverage framed it as a new revenue stream — [TechCrunch, Jan 21 2025](https://techcrunch.com/2025/01/21/perplexity-launches-sonar-an-api-for-ai-search); [VentureBeat](https://venturebeat.com/ai/perplexity-launches-sonar-api-taking-aim-at-google-and-openai-with-real-time-ai-search/)
- Sacra estimates Perplexity reached $454M annualized revenue in March 2026 (estimate) — [Sacra: Perplexity](https://sacra.com/research/perplexity)

**OpenAI (API first, then consumer ChatGPT, then ChatGPT Enterprise)**
- Launch dates (not re-fetched; from prior knowledge): OpenAI API June 2020 — [OpenAI API announcement](https://openai.com/index/openai-api/); ChatGPT Nov 30, 2022 — [Introducing ChatGPT](https://openai.com/index/chatgpt/); ChatGPT Enterprise Aug 2023 — [Introducing ChatGPT Enterprise](https://openai.com/index/introducing-chatgpt-enterprise/)
- Sacra estimates 2025 revenue was about 73% ChatGPT and 27% API (estimate) — [Sacra: OpenAI](https://sacra.com/research/openai)
- OpenAI's 2026 funding post said enterprise made up more than 40% of revenue and was "on track to reach parity with consumer by the end of 2026" (as summarized in search) — [OpenAI: A business that scales with the value of intelligence](https://openai.com/index/a-business-that-scales-with-the-value-of-intelligence/)
- On Aug 14, 2026 OpenAI's CFO reportedly told shareholders the enterprise business now brings in more revenue than the ChatGPT-led consumer business — [Unite.AI](https://www.unite.ai/?p=452881); [The Next Web](https://thenextweb.com/news/openai-enterprise-revenue-overtakes-consumer-friar)

**Anthropic (API, then Claude.ai, then Claude Code)**
- Launch dates (not re-fetched; from prior knowledge): Claude.ai public beta with Claude 2, July 2023 — [Anthropic: Claude 2](https://www.anthropic.com/news/claude-2); Claude Code announced as a limited research preview Feb 24, 2025 — [Anthropic: Claude 3.7 Sonnet and Claude Code](https://www.anthropic.com/news/claude-3-7-sonnet)
- Claude Code reached about $1B annualized run-rate within six months of launch and passed $2.5B by February 2026 — [Bloomberg, Feb 20 2026](https://www.bloomberg.com/news/articles/2026-02-20/the-surprise-hit-that-made-anthropic-into-an-ai-juggernaut-mlve4nc2); [VentureBeat](https://venturebeat.com/technology/anthropic-says-it-hit-a-30-billion-revenue-run-rate-after-crazy-80x-growth)
- Anthropic's annualized run-rate reached $30B by April 2026, up from $87M in January 2024; VentureBeat notes this is a run-rate, not trailing GAAP revenue — [VentureBeat](https://venturebeat.com/technology/anthropic-says-it-hit-a-30-billion-revenue-run-rate-after-crazy-80x-growth)
- Later, less certain: about $47B run-rate in mid-May 2026 per a Series H summary — [FourWeekMBA](https://fourweekmba.com/ai-anthropic-revenue-run-rate-series-h-valuation/); Sacra estimates about $80B by end of October 2026 (estimate) — [Sacra: Anthropic](https://sacra.com/c/anthropic)

**ElevenLabs (creators, API and enterprise at once, under one brand with product families)**
- ElevenLabs' blog: "We ended 2025 with $350 million in ARR"; its Series D post had cited "over $330M" (inconsistent) — [ElevenLabs: $500M ARR and new investors](https://elevenlabs.io/blog/500m-arr-and-new-investors); [ElevenLabs: Series D](https://elevenlabs.io/blog/series-d)
- By 2026 the CEO said (via TechCrunch, reported secondhand) ARR was about $600M, with enterprise about 55% of revenue and "a big percentage of the remaining 45%" from small and medium businesses, developers, builders and creators; at end of 2025 the split had been roughly even — [Crypto Briefing](https://cryptobriefing.com/elevenlabs-enterprise-revenue-surpasses-consumer/); Sacra separately estimates $600M in June 2026, up from $330M at end of 2025 — [Sacra: ElevenLabs](https://sacra.com/research/elevenlabs)

**Cursor (individual developers, then Business/Teams, then enterprise)**
- Cursor passed $4B annualized revenue in early June 2026 (person familiar with the matter); Sacra puts it at $1.2B at end of 2025 — [Dealroom](https://dealroom.co/news/134107-cursor-tops-4b-annualized-revenue/); [Sacra: Cursor](https://sacra.com/research/cursor)
- Reported enterprise share of revenue grew through 2026: about 60% in an April 2026 report, about 65% in one calculation, and about 75% as of May 2026 (attributed to the company via Forbes). The numbers come from several press and aggregator pages surfaced together; the exact URL for each figure was not resolved — see [Sacra: Cursor shifts revenue toward enterprise](https://sacra.com/chat/h/4af09882-2b6e-42eb-80d3-8bee554a02d8/); [HFS Research: Cursor enterprise pivot](https://www.hfsresearch.com/research/cursor-enterprise-pivot/)
- As of April 2026, large-enterprise accounts were gross-margin positive while individual developer accounts were loss-making (Sacra) — [Sacra: Cursor](https://sacra.com/research/cursor)

### Inferences
- The pattern is sequential, not simultaneous. Perplexity: consumer, then Enterprise Pro (Apr 2024), then API about nine months later (Jan 2025). OpenAI: API, then consumer about 2.5 years later, then enterprise about nine months after that. Anthropic: API, then consumer app, then a developer product about 19 months later. None opened four segments in the same quarter.
- The trigger for the next segment was evidence that the first segment was already doing the next segment's job. Dropbox's S-1 showed 80% of paying users used it for work (30% on team plans, 50% on individual plans). Slack customers trialled free and upgraded "when they spread use". Notion's free personal tier was explicitly a funnel into team products. For Cognitum the equivalent signal is students or developers inviting classmates or teammates to share approved memories without being asked.
- Starting segment is chosen by distribution advantage, not by the size of the end market. Figma's free education plans and Notion's student tier are cheap acquisition that pays off years later in teams. Developer-first (Cursor, Claude Code) monetized fastest in 2025 to 2026, but Cursor's individual accounts were still loss-making in April 2026, a warning that a cheap individual plan ($9.99 Pro) only works if per-user cost is low.
- Late-stage segments stay small for a long time: Canva's 25+ seat B2B was about 12.5% of revenue more than a decade after launch. A small team should expect teams/API to be a minority of revenue for years and should not staff them as equals.
- "What went wrong when they split focus": the search found little direct evidence in these companies; the closest are Andela's 2019 cut of its junior program (see section 6) and Cursor's loss-making individual tier. This is a gap, not proof that splitting was harmless.

### Gaps
- No primary-source data was retrieved this session for Grammarly (consumer to Grammarly Business), Loom, Zoom (S-1 2019), or GitHub (Student Developer Pack, then orgs). These were in scope but not covered within the search budget.
- The Notion line attributed to Ivan Zhao ("half our B2B customers were coming from prior personal users", strategy called "B2C2B") surfaced only on an unnamed secondary growth-strategy site; the original interview was not found. Do not quote it without finding the primary source.
- The Slack and Figma S-1 figures come from search summaries and commentary; sec.gov could not be fetched.
- No breakdown of Anthropic revenue between API and consumer was found. An aggregator claimed enterprise use is over half of Claude Code revenue; the source could not be pinned to a URL.
- No documented case in this set of a company that failed specifically because it launched four segments at once.

---

## 2. Frameworks: bottom-up vs top-down, land-and-expand (PLG to PLS), beachhead selection, single-segment focus

### Takeaway
The frameworks agree: win one narrow segment until you dominate it (Moore's beachhead, YC/Paul Graham's "deliberately narrow market"), let self-serve product usage generate the signal for a team/sales motion (Verna's product-led sales and Product Qualified Accounts), and keep sales as the exception for complex deals (Poyar). The main counterpoint is that focus can be overdone or slow; the fix is to decide fast and commit.

### Cited Findings
- Moore's beachhead: pick a segment narrow enough that you could hold 30%, 40% or 50% share within about two years; the "fish-to-pond ratio" makes partners work with you; taking any customer you can find for revenue is "like running a match under a log" that never lights the fire; dominate one segment, then move to adjacent ones (bowling-pin strategy). These lines come from summaries of Moore surfaced together; the exact page for each was not resolved — [David Skok, For Entrepreneurs: Focus and market segmentation](https://www.forentrepreneurs.com/sales-marketing-machine/focus-market-segmentation/); [Geoffrey Moore on crossing the chasm in B2B (video notes)](https://glasp.co/youtube/RBbINB5HSHk); [Market segmentation and the bowling pin strategy](https://pioneeringthoughts.substack.com/p/market-segmentation-and-the-bowling)
- One beachhead guide prefers a segment with existing budget for your kind of product over a bigger one you would have to educate for a year — [eChai: classic mistakes picking a beachhead](https://echai.ventures/startingup/beachhead-niche/what-are-the-classic-mistakes-founders-make-when-picking-a-beachhead-and-how-do-i-avoid-them)
- Over-slicing warning: a segment you can list in a spreadsheet of fewer than 50 rows is a single account, not a beachhead — [eChai: how narrow is too narrow](https://echai.ventures/startingup/beachhead-niche/how-narrow-is-too-narrow-i-keep-slicing-my-niche-smaller-and-now-i-m-not-sure-there-are-enough-buyers-left)
- Speed over perfection: "decide quickly, commit to one market, and go all in. Don't worry about finding the perfect segment — focus on winning the one you pick" — [Unusual Ventures (May 7, 2025)](https://www.unusual.vc/?p=465)
- Counterpoint (2016, older): "if you focus too acutely, you'll never become a $100 million company" — [YourStory: Too much focus can constrain your startup](https://yourstory.com/2016/10/too-much-focus-can-constrain-your-startup/)
- YC: talking to users usually produces a long, complicated feature list; Paul Buchheit suggests looking for the "90/10 solution" (about feature scope, not segment choice) — [YC's Essential Startup Advice](https://www.ycombinator.com/blog/ycs-essential-startup-advice/)
- Paul Graham, "Do Things That Don't Scale" (2013): sometimes the right unscalable trick is to focus on a deliberately narrow market, like keeping a fire contained at first to get it really hot; Facebook started as just Harvard (not re-fetched; from prior knowledge) — [paulgraham.com/ds.html](http://paulgraham.com/ds.html)
- Elena Verna frames growth as three motions (product-led, marketing-led, sales-led) crossed with levers ("Motions x Levers"); product-led sales overlays a sales process on PLG self-serve usage to extract more ACV; "Product Qualified Accounts (PQAs) are the new MQLs"; to own a market you eventually need both product-led and sales-led motions; traditional sales quotas and bonuses may not translate to a PLG selling motion. These points come from summaries of her work surfaced together; pages not fetched — [Lenny's Newsletter: The ultimate guide to product-led sales (Verna)](https://www.lennysnewsletter.com/p/the-ultimate-guide-to-product-led); [Bain Capital Ventures: Elena Verna breaks down the new B2B growth standard](https://baincapitalventures.com/insight/plg-expert-elena-verna-breaks-down-the-new-b2b-growth-standard); [TechCrunch (Sept 2022): 3 ways to implement a product-led sales motion](https://techcrunch.com/2022/09/26/3-ways-to-implement-a-product-led-sales-motion-to-unleash-plgs-revenue-potential)
- Sources differ on Verna's current role (one lists Head of Growth at Lovable, others "former head of growth at Amplitude") — [eChai: Elena Verna](https://echai.ventures/explore/voices/elena-verna); [Amplitude author page](https://www.amplitude.com/blog/author/elena-verna.md)
- Kyle Poyar (secondary summaries): self-serve works most of the time but some transactions need salespeople; sales should add value beyond what the product delivers and should be the exception (complex integrations, procurement, multi-location rollouts), not the rule — [GrowthTalent: Kyle Poyar profile](https://www.growthtalent.org/insights/kyle-poyar-profile); a third-party summary lists seven hybrid pricing patterns from his newsletter, citing GitHub, Shopify, Intercom and Zapier — [eChai: Kyle Poyar](https://echai.ventures/explore/voices/kyle-poyar)

### Inferences
- For Cognitum the frameworks point to one beachhead with budget and urgency. Students have little budget and seasonal usage; developers using coding agents already pay for AI tools (Cursor's and Claude Code's revenue growth in section 1). That is an argument for developers as the paid beachhead, with students as a free distribution channel rather than a revenue segment. This is interpretation, not something the sources prescribe for this product.
- "Land with individuals, expand to teams" only works when the individual product creates a shareable artifact. For Cognitum the shareable artifact is an approved memory/skill; the team plan should be the natural next step when one user's approved skills are worth giving to colleagues.
- PQAs give a concrete rule for when to start a team motion: wait until several accounts from the same organization or workspace show up in self-serve, rather than building a sales function first.

### Gaps
- Could not read Kyle Poyar's own pricing-page posts; "Your guide to PLG pricing 201" is paywalled — [Growth Unhinged](https://www.growthunhinged.com/p/your-guide-to-plg-pricing-201). No first-party Poyar data on how many tiers or tabs to show per segment was obtained.
- No Reforge primary material was retrieved (Reforge's PLG page surfaced but was not read — [Reforge PLG](https://www.reforge.com/previews/product/product-led-growth)).
- No YC-authored essay squarely on "serve one customer segment" was found; YC support here rests on PG's "narrow market" essay and the 90/10 advice.
- No Elena Verna text specific to multi-product (cross-sell, bundling) PLG was found.

---

## 3. Brand and site architecture: one brand with segment pages vs sub-brands; pricing pages; personalized landing pages

### Takeaway
The leading multi-segment AI companies keep one master brand and split the pricing page by audience (Claude: individual plans, Team/Enterprise, API with token rates) or by product family under a shared prefix (ElevenLabs: ElevenCreative, ElevenAgents, ElevenAPI, each with its own meter). Sub-brands appear mainly for the API (Perplexity's Sonar). Personalizing landing pages by segment shows large reported lifts, but all the numbers found are vendor case studies.

### Cited Findings
- Claude's pricing page separates plans by audience, with Team (described in one snapshot as for teams of 5 to 150), Enterprise (self-serve and sales-assisted; seat price plus usage at API rates), and a separate API section with per-model token rates and Priority, Standard and Batch tiers ("save 50% with batch processing"). Snapshots were inconsistent on seat prices — [Claude pricing](https://claude.com/pricing); [Claude Team](https://claude.com/team); [Claude Team pricing](https://claude.com/pricing/team)
- ElevenLabs splits pricing into three product families under one brand: ElevenCreative (voiceover, dubbing, music), ElevenAgents (conversational voice agents) and ElevenAPI (developers embedding speech); each uses a different meter: creative plans use credits, agents use minutes, API uses characters or hours. Enterprise is custom; one snapshot ranged from Starter at $6/month to Business at $990/month — [ElevenLabs API pricing](https://elevenlabs.io/pricing/api); [ElevenLabs agents pricing](https://elevenlabs.io/pricing/agents); [Metronome pricing index: ElevenLabs](https://metronome.com/pricing-index/elevenlabs)
- Perplexity used a separate product name for its API (Sonar) while keeping the Perplexity brand for consumer and Enterprise Pro — [TechCrunch, Jan 2025](https://techcrunch.com/2025/01/21/perplexity-launches-sonar-an-api-for-ai-search); [Perplexity blog, Apr 2024](https://perplexity.ai/hub/blog/perplexity-launches-enterprise-pro)
- Canva keeps a single brand and a single plan ladder (Free, Pro, Business, Enterprise) across consumers, teams and enterprise — [Sacra: Canva's shift from Teams to Enterprise](https://sacra.com/chat/h/eaef5fe6-9568-416e-be55-5482ebc12b83/)
- Personalization lifts (vendor-reported, not controlled studies): Livestorm and Dropbox DocSend reported that targeting by company size gave a 260% conversion lift, by persona 105%, and by customer status 127% — [Clearbit: personalization strategies from Livestorm and Dropbox DocSend](https://clearbit.com/resources/books/drive-website-conversions/personalization-strategies-Livestorm-Dropbox-DocSend)
- Leadpages cites a 30 to 35% lift when the headline matches what the visitor just searched for (attributed to Instapage and Unbounce research), and says most teams see 15 to 30% from message match alone — [Leadpages: landing page personalization for paid traffic](https://leadpages.com/blog/landing-page-personalization-paid-traffic)
- Pixers' segment pages reached up to 15% conversion with B2C customers and 5% in B2B (conversion rates, not lifts) — [Landingi case studies](https://landingi.com/blog/landing-page-personalization-case-studies/)
- Older retail test (2008): AutoAnything's segment-targeted pages gave up to a 12% increase in sales conversion against control — [MarketingProfs case study](https://www.marketingprofs.com/casestudy/2008/9317/case-study-how-an-online-business-increased-conversions-sales-on-landing-pages-by-up-to-12)

### Inferences
- One master brand ("Cognitum") with audience pages (/students, /developers, /teams, /api) matches the Claude and Canva pattern and avoids diluting a brand a small team cannot afford to build twice. A product-family prefix (as with ElevenLabs) is an option later if the API becomes a distinct product; for now a plain "Cognitum API" label is enough.
- Pricing page: lead with the beachhead segment's plans (Free and Pro), put Teams as the next column, and put the API on its own tab or page with its own meter, as Claude and ElevenLabs do. Mixing a per-month consumer plan, a flat team price and usage-based API pricing in one row of cards would confuse buyers.
- Team price check (arithmetic on Cognitum's own numbers): $199 flat for 5+ seats is $39.80 per seat at 5 seats (about 4x Pro at $9.99) and $9.95 per seat at 20 seats. The jump from Pro to Teams is steep for 2 to 5 person groups; Claude starts Team at 5 seats and Canva Business has no seat minimum. Consider showing per-seat equivalents on the page.
- Segment routing (UTM or referrer to the matching audience page) is cheap to build; given only vendor evidence, Cognitum should run its own A/B test rather than plan around a 100%+ lift.
- The live site still says "Cognition"; any brand-coherence work should fix the name before adding segment pages, so every page and ad points to one name.

### Gaps
- No independent, controlled study of segment-personalized landing pages was found; all lift figures are vendor-reported.
- Did not retrieve current pricing-page layouts for Notion, Figma, Cursor, Perplexity or OpenAI, or any data on whether tabbed (by audience) vs single-grid pricing pages convert better.
- Not researched: possible confusion with other AI companies already named "Cognition" (worth a trademark and search check).

---

## 4. Metrics and gates: when is a segment "working", and how should a small team allocate effort

### Takeaway
The leading indicators these companies disclosed are: organic multi-user adoption inside one organization (Slack counted a "paid customer" as 3+ paid users; Canva defines B2B as 25+ seats), a usage threshold tied to long-term retention (Slack's widely cited 2,000 messages, secondary source), net dollar retention well above 100% (Figma 131 to 134%) with gross retention around 96%, and evidence that individual users already use the product for work (Dropbox's 80%). No sourced rule for a 70/20/10 split was found.

### Cited Findings
- Slack defined Paid Customers as organizations with three or more paid users; organizations usually trial free first and upgrade when integrating third-party apps or spreading use across the company (2019) — [Slack S-1](https://sec.gov/Archives/edgar/data/1764925/000162828019004786/slacks-1.htm); [Fast Company](https://www.fastcompany.com/90340758/slack-ipo-only-15-of-customers-are-paid)
- Slack's often-quoted activation threshold: teams that exchanged 2,000 messages had a 93% conversion rate to long-term paid use. This comes from a PLG case-study site and book notes that do not cite Slack directly, and one source says "within their first week" while others give no window; treat as unverified — [IdeaPlan: Slack product-led growth](https://www.ideaplan.io/case-studies/slack-product-led-growth); [Goodreads notes](https://www.goodreads.com/notes/40479164-applied-artificial-intelligence/71602428-todd-willits/0fc643e7-b115-4a26-84e5-bd10296c5d51)
- Figma: NDR 134% (2024), 132% (Q1 2025), 131% (Q3 2025); gross retention 96% as of March 31, 2025 — [Figma Q3 2025 earnings call](https://s206.q4cdn.com/973901332/files/doc_financials/2025/q3/Figma-Q3-2025-Earnings-Call.pdf); [Figma S-1/A](https://www.sec.gov/Archives/edgar/data/1579878/000162828025035381/figma-sx1a.htm)
- Dropbox (2018): about 30% of 11M paying users on Business team plans plus 50% using individual plans for work — [Stratechery](https://stratechery.com/2018/the-dropbox-comp/)
- Canva defines its B2B segment as accounts with 25+ seats; that segment grew about 100% to about $500M ARR — [Sacra: Canva](https://sacra.com/c/canva/)
- Verna: Product Qualified Accounts (free-tier accounts that sales should contact) replace MQLs as the trigger for sales — [Lenny's Newsletter: product-led sales guide](https://www.lennysnewsletter.com/p/the-ultimate-guide-to-product-led); [Bain Capital Ventures](https://baincapitalventures.com/insight/plg-expert-elena-verna-breaks-down-the-new-b2b-growth-standard) (summaries; pages not fetched)
- Unit economics differ by segment: at Cursor, enterprise accounts were gross-margin positive and individual developer accounts loss-making (April 2026) — [Sacra: Cursor](https://sacra.com/research/cursor)
- Paul Graham's growth benchmark (2012): a good growth rate during YC is 5 to 7% a week (not re-fetched; from prior knowledge) — [paulgraham.com/growth.html](http://paulgraham.com/growth.html)

### Inferences
- Suggested gates for Cognitum (interpretation built from the cited patterns, to be validated on its own data):
  - Beachhead "working": a clear activation event (for example, a user approves a memory and it is recalled correctly in a later session or a second tool) reached by a stable share of sign-ups, and week-4 / month-2 retention cohorts that flatten rather than decay to zero; weekly growth in active users in the 5 to 7% range PG describes.
  - Open the Teams segment when: 3+ active users from the same organization or email domain appear unprompted (the Slack paid-customer threshold), or a meaningful share of Pro users say they use it for work (the Dropbox signal). These are PQAs in Verna's terms.
  - Open the API segment when: inbound requests from companies wanting to embed Cognitum memory exceed what one person can answer, and those requests repeat the same use case.
  - Keep paying attention to cost per user on the free and $9.99 tiers; Cursor shows a fast-growing individual tier can still lose money.
- Allocation for a tiny team: a commonly used heuristic is roughly 70% of effort on the core segment, 20% on the next most likely segment, 10% on experiments. No source was found for this in this session, so present it as a heuristic, not evidence. In practice, segments that are not yet "open" can be represented by a waitlist page that measures demand without consuming build time.

### Gaps
- No sourced 70/20/10 (or similar) allocation rule for startups was found within the search budget.
- No public activation or retention thresholds were found for Notion, Figma, Cursor, Perplexity or ElevenLabs.
- No primary Slack source for the 2,000-message figure was found.
- No public benchmarks found for "inbound API demand" as a gate.

---

## 5. Positioning across segments: one core promise, different proof per segment

### Takeaway
The companies that serve several segments keep one product promise and one brand, and change the proof and the packaging per audience: Figma stayed "design" while two-thirds of users became non-designers; ElevenLabs keeps one "Eleven" voice brand with product families for creators, agents and developers; Claude uses one model brand across a consumer app, Claude Code and the API. Direct evidence on how they wrote segment messaging was not found, so most of this section is interpretation.

### Cited Findings
- Figma's audience broadened under one brand: about two-thirds of its 13M+ MAU are non-designers and about 30% developers (S-1 commentary) — [SaaStr](https://www.saastr.com/top-10-interesting-learnings-from-figmas-s-1-that-you-may-have-missed); [Clouded Judgement](https://cloud.substack.com/p/top-10-insights-from-figmas-ipo-docs)
- ElevenLabs: one brand, three product families (ElevenCreative, ElevenAgents, ElevenAPI) with different meters — [Metronome pricing index](https://metronome.com/pricing-index/elevenlabs); [ElevenLabs API pricing](https://elevenlabs.io/pricing/api)
- Claude: one brand across individual plans, Team/Enterprise and API on one pricing page — [Claude pricing](https://claude.com/pricing)
- Canva: one brand across Free, Pro, Business and Enterprise, with enterprise built on consolidating organic team usage — [Sacra: Bottom-up growth meets top-down sales](https://sacra.com/chat/h/14849ebf-11a7-453d-b0bb-175a744f375a/)
- Perplexity: kept the consumer brand for Enterprise Pro and used a product name (Sonar) for the API — [Perplexity blog](https://perplexity.ai/hub/blog/perplexity-launches-enterprise-pro); [TechCrunch](https://techcrunch.com/2025/01/21/perplexity-launches-sonar-an-api-for-ai-search)

### Inferences
- Cognitum's core promise ("Tell it once" / human-approved memory) can stay identical on every page; what changes is the proof:
  - Students: "your study notes and preferences follow you across ChatGPT, Claude and others"; proof = a before/after of a study session, free plan limits, school-email onboarding (Figma and Notion both give students paid features free).
  - Developers: "your coding agent stops relearning your repo conventions"; proof = MCP install snippet, a diff showing a recalled rule, latency and privacy details.
  - Teams: "approved knowledge one person teaches is available to everyone"; proof = admin approval flow, who-approved-what audit, flat price.
  - API: "add human-approved memory to your own product"; proof = API reference, pricing meter, rate limits.
- Keep one hero line and one visual system across all four pages; vary the headline proof, screenshot and call to action. This mirrors the master-brand approach of the cited companies; it is not a measured result.

### Gaps
- No source found that documents how any of these companies wrote or tested per-segment messaging, or any measured effect of keeping one core promise vs per-segment promises.

---

## 6. Emerging-market startups going global: African examples and lessons for a Lagos-based AI tool

### Takeaway
The Lagos-founded companies with the clearest global paths sequenced narrowly: Paystack won Nigerian merchants first, expanded one country at a time (Ghana 2018, South Africa 2021, Kenya 2023) and was bought by Stripe in 2020 for $200M+; Andela narrowed from junior developers to senior talent and only went global (37 countries, then Latin America) once its remote model was proven. Their later moves into consumer products were built on an existing merchant or business base, not run in parallel from day one.

### Cited Findings
- Stripe led an $8M round in Paystack in 2018 and agreed to acquire it in October 2020 for over $200M, which TechCrunch called the biggest startup acquisition out of Nigeria to that date; Paystack continued to operate independently — [TechCrunch, Oct 15 2020](https://techcrunch.com/2020/10/15/stripe-acquires-nigerias-paystack-for-200m-to-expand-into-the-african-continent)
- Paystack expanded Ghana (2018), South Africa (2021), Kenya (2023) — [Wikipedia: Paystack](https://www.wikipedia.org/wiki/Paystack); the South Africa launch was announced May 2021, about seven months after the acquisition — [TechCrunch, May 6 2021](https://techcrunch.com/2021/05/06/paystack-expands-to-south-africa-seven-months-after-stripe-acquisition); by January 2026 it was also in Côte d'Ivoire and was restructuring to grow beyond payments — [Semafor, Jan 20 2026](https://www.semafor.com/article/01/20/2026/paystack-eyes-growth-beyond-payments-with-restructuring)
- Paystack's group (TSG) now houses Paystack, the consumer payments app Zap, Paystack Microfinance Bank and a venture studio; the MFB plans to win deposits through yield incentives and instant settlement for merchants already collecting via Paystack (a merchant-first route into consumers) — [BusinessDay: A decade on, Flutterwave, Paystack and Moniepoint compete for Africa's financial plumbing](https://businessday.ng/technology/article/a-decade-on-flutterwave-paystack-and-moniepoint-compete-for-africas-financial-plumbing/)
- Flutterwave secured a microfinance bank licence after acquiring open-banking startup Mono and is building cross-border rails and data infrastructure — [BusinessDay](https://businessday.ng/technology/article/a-decade-on-flutterwave-paystack-and-moniepoint-compete-for-africas-financial-plumbing/)
- Moniepoint acquired Orda, a restaurant management platform (March 2026) — [TechCabal, Mar 24 2026](https://techcabal.com/2026/03/24/techcabal-daily-orda-is-up-at-moniepoint/)
- Regulation now limits combining segments in Nigerian fintech: under a June CBN circular (reported July 2026; year of the circular assumed from the article date), an institution controlling more than 25% of consumer issuing cannot also control more than 15% of merchant acquiring — [TechCabal, Jul 20 2026](https://techcabal.com/2026/07/20/nigerias-central-bank-is-rewriting-the-rules-for-fintech-growth/)
- Andela: in September 2019 it ended its junior developer program (about 400 to 420 engineers across Kenya, Uganda and Nigeria), saying the market for junior talent was saturated; it refocused on senior talent (Egypt hub, November 2019); it piloted remote work in Ghana (2018) and Egypt (2019), went fully remote in 2020, and began global expansion across 37 countries in April 2021, later adding Latin America; the company said going global was always the plan and the pandemic accelerated it — [TechCrunch, Apr 19 2021](https://techcrunch.com/2021/04/19/andela-begins-global-expansion-in-37-countries-months-after-going-remote-across-africa); [TechCabal, Jul 2020: Andela 2.0](https://techcabal.com/2020/07/07/andela-evolution-2020/); [Quartz: Andela shuts offices, goes remote](https://qz.com/africa/1873379/andela-shuts-offices-expands-across-africa-by-going-remote); [Wikipedia: Andela](https://en.wikipedia.org/wiki/Andela)

### Inferences
- Lessons for a Lagos AI tool selling globally (interpretation):
  - Sell a single wedge globally from day one rather than a multi-segment product locally. Paystack and Andela both started with one tightly defined customer and one job; consumer and adjacent products came only after the core was proven and funded.
  - Andela's 2019 cut shows the cost of carrying a segment the market is not absorbing (junior developers); for Cognitum, a segment that is not hitting its gate should be parked behind a waitlist, not staffed.
  - A product with no physical or regulatory footprint (software memory layer) can reach developers worldwide directly, which removes the country-by-country sequencing Paystack faced; the sequencing decision becomes about segment, not geography.
  - Paystack's credibility came partly from early backing by a global player in its category (Stripe in 2018). For Cognitum, integrations or listings with the major AI tools its users already use (MCP directories, coding-agent ecosystems) are the closest equivalent.

### Gaps
- Nothing retrieved on Chipper Cash (consumer P2P to B2B/Chipper Network), Moniepoint's history from TeamApt business banking to personal banking, ALX, or Termii. A headline about Moniepoint reporting a $1.2M loss in its first UK year and acquiring FCA-regulated Bancom Europe surfaced in search, but the article URL was not resolved, so it is not cited.
- No African AI-software (rather than fintech or talent) company selling globally from Lagos was found in this session.
