# AI memory infrastructure startups and open-source projects: positioning, pricing, traction, growth tactics (as of 7 Dec 2026)

Research notes for Cognitum (LamLab). Compiled 2026-12-07.

**Method and coverage limits (read first):**
- GitHub star/fork counts were read from each repo's public github.com page on **2026-12-07**. The pages show rounded figures (for example "70.1k"), not exact counts. The GitHub REST API was blocked in this session, so star history and growth rates could not be pulled.
- Many primary domains could not be fetched from this session's network: mem0.ai, docs.mem0.ai, supermemory.ai, techcrunch.com, hn.algolia.com, postmortem.io and pricingsaas.com. For those, facts come from search-engine snippets of the pages, cited to the page URL. Where those snippets disagree, the disagreement is noted.
- The session's web-search budget ran out partway through. No Hacker News threads were retrieved, and a Reddit search returned no relevant threads, so most developer-sentiment evidence comes from GitHub issues, vendor rebuttal posts, X posts and third-party write-ups. Treat the sentiment section as incomplete.

---

## Q1. Competitor-by-competitor fact sheet: product, buyer, price, integration, funding, GitHub traction, partners

### Takeaway
The category has split into (a) developer memory APIs and SDKs (Mem0, Supermemory, Zep, Cognee, Hindsight, Honcho, Memobase, MemOS), (b) agent runtimes with memory built in (Letta, now centred on Letta Code), and (c) adjacent "memory" plays such as video memory (Memories.ai). Every funded player sells to developers. Self-serve paid plans cluster around **$19–20/month**, enterprise and team tiers run **$125–$399+/month**, and the largest open-source communities are Mem0 (~70k stars) and Hindsight (~65k stars).

### Cited Findings

#### Mem0 (incl. OpenMemory, OpenMemory MCP, browser extension)
- **What it is:** The repo describes itself as "The Memory Layer for AI Agents" and is pitched as drop-in memory infrastructure "Built for production." It has **70.1k stars and 8.4k forks** (github.com page, 2026-12-07). — [GitHub mem0ai/mem0](https://github.com/mem0ai/mem0)
- **Benchmark claims in the README, attributed to the managed platform rather than the OSS SDK:** LoCoMo **92.5** (previously 71.4) at about 7.0K tokens and 0.88s p50; LongMemEval **94.4** (previously 67.8) at 1.09s p50; BEAM 1M **64.1**; BEAM 10M **48.6**. The README says OSS users should expect "directionally similar" gains, not identical numbers. — [GitHub mem0ai/mem0](https://github.com/mem0ai/mem0)
- **Integrations listed in the README:** a ChatGPT-with-memory demo; a browser extension for ChatGPT, Perplexity and Claude; LangGraph; CrewAI; "agent skills" for Claude Code, Codex, Cursor, Windsurf, OpenCode and OpenClaw; and a Vercel AI SDK skill. — [GitHub mem0ai/mem0](https://github.com/mem0ai/mem0)
- **Funding:** $24M was announced on Oct 28, 2025. That is a $3.9M seed led by Kindred Ventures plus a $20M Series A led by Basis Set Ventures, with Peak XV, GitHub Fund and Y Combinator participating. — [TechCrunch](https://techcrunch.com/2025/10/28/mem0-raises-24m-from-yc-peak-xv-and-basis-set-to-build-the-memory-layer-for-ai-apps); [Mem0 Series A page](https://mem0.ai/series-a). CB Insights dates the Series A to July 24, 2025, which conflicts with the announcement date. — [CB Insights](https://www.cbinsights.com/company/mem0/financials). No 2026 round was found.
- **Pricing (conflicting sources; verify live):**
  - Hobby (free) has consistently been listed at **10,000 memory adds and 1,000 retrievals per month**, with 1 project. — [Mem0 docs pricing](https://docs.mem0.ai/platform/pricing); [Activepieces 2026 summary](https://www.activepieces.com/blog/mem0-pricing-plans-limits-and-what-you-pay-2026.md)
  - Starter is listed at **$19/mo** (50k adds, 5k retrievals). Pro is **$249/mo**. Enterprise is custom. — [Activepieces](https://www.activepieces.com/blog/mem0-pricing-plans-limits-and-what-you-pay-2026.md); [usagepricing](https://usagepricing.com/blueprint/mem0)
  - A pricing tracker headline for 2026 Q2 reads "new Growth plan added; Pro plan capacity now capped at 500K requests/month." — [PricingSaaS 2026Q2](https://pricingsaas.com/companies/mem0/diffs/2026Q2)
  - A later tracker entry says the $79 Growth tier was retired in July 2026, and that around **Nov 2026 (week 45)** the four tiers were replaced by **Free + Custom**, with self-serve Starter and Pro removed. This comes from a single source and is not verified. — [PricingSaaS 2026W45](https://pricingsaas.com/companies/mem0/diffs/2026W45)
- **OpenMemory Chrome extension (consumer, cross-assistant):** Mem0 describes it as a client-side memory layer for ChatGPT, Claude, Perplexity, Grok and Gemini, with one-click import of existing ChatGPT memories. Claude needs manual activation (button or Ctrl+M); on the other sites memory is applied automatically. — [Mem0 blog: Introducing the OpenMemory Chrome Extension](https://mem0.ai/blog/introducing-the-openmemory-chrome-extension); [Product Hunt](https://www.producthunt.com/products/openmemory-chrome-extension)
- **The extension repo was archived on Mar 23, 2026** ("This repository was archived by the owner on Mar 23, 2026. It is now read-only"; "no longer actively maintained"). It had 679 stars. — [GitHub mem0ai/mem0-chrome-extension](https://github.com/mem0ai/mem0-chrome-extension). A separate Chrome Web Store listing also named "OpenMemory" is from a different developer. — [Chrome Web Store listing](https://chromewebstore.google.com/detail/openmemory/onihkkbipkfeijkadecaafbgagkhglop)
- **OpenMemory (local MCP server):** a GitHub issue reports "[OpenMemory] Cannot connect, 404 on messages route, wrong URL" (#2695, closed May 2025). — [Mem0 issues list](https://github.com/mem0ai/mem0/issues?q=is%3Aissue%20sort%3Acomments-desc). No current status page for OpenMemory MCP could be fetched (see Gaps).
- **Architecture changes in 2026:** by June 5, 2026 a contributor listed shipped features, including "a token-efficient single-pass ADD-only algorithm, temporal reasoning, and memory decay." — [GitHub issue #4573](https://github.com/mem0ai/mem0/issues/4573)

#### Supermemory (API, MCP, plugins, consumer app "Nova", "Company Brain")
- **What it is:** the repo calls itself a "Memory and context engine + app that is extremely fast, scalable, and can be run fully locally" and "The Memory API for the AI era." It has **32.1k stars and 2.8k forks** (2026-12-07). — [GitHub supermemoryai/supermemory](https://github.com/supermemoryai/supermemory)
- **Integration surface:**
  - Hosted MCP server at `mcp.supermemory.ai/mcp` with `memory`, `recall` and `context` tools.
  - Plugins for Claude Code, Cursor, Codex, OpenCode, OpenClaw, Hermes and Muse Code.
  - Framework integrations: Vercel AI SDK, LangChain, LangGraph, OpenAI Agents SDK, Mastra, Agno, Claude Memory Tool and n8n.
  - Connectors: Google Drive, Gmail, Notion, OneDrive, GitHub and a web crawler.
  - A local single binary ("One binary. Zero config.").
  - — [GitHub supermemoryai/supermemory](https://github.com/supermemoryai/supermemory)
- **"Infinite Chat," the memory router and the browser extension are not mentioned in the current README.** — [GitHub supermemoryai/supermemory](https://github.com/supermemoryai/supermemory) (current status unverified; see Gaps)
- **Benchmark claims:** "#1 on every major AI memory benchmark" (LongMemEval, LoCoMo, ConvoMem), 95% Recall@15 on LongMemEval at about 720 tokens of context, and "~50ms user profiles." — [GitHub supermemoryai/supermemory](https://github.com/supermemoryai/supermemory)
- **Pricing (official table, via snippet):**
  - Free: $5 of credits, 1M tokens.
  - Pro: $20 of credits, 4M tokens. Third-party sites list Pro at $19 with 3M tokens and 100K queries.
  - Max: $100/mo with $130 of credits.
  - Scale: $399/mo with $600 of credits.
  - Enterprise: custom.
  - Overages: $0.01 per 1K tokens and $0.10 per 1K queries.
  - — [Supermemory pricing](https://supermemory.ai/pricing); [Toolradar](https://toolradar.com/tools/supermemory/pricing)
- **Funding:** an Oct 2025 seed reported as **$2.6M** by TechCrunch and **$3M** on the company blog. It was led by Susa Ventures, Browder Capital and SF1.vc, with angels including Dane Knecht (Cloudflare CTO), Theo Browne and David Cramer. Founder Dhravya Shah was 19. — [TechCrunch](https://techcrunch.com/2025/10/06/a-19-year-old-nabs-backing-from-google-execs-for-his-ai-memory-startup-supermemory/); [Supermemory blog](https://supermemory.ai/blog/supermemory-raises-3-million-and-building-the-best-memory-engine-for-llms)
- **Consumer app history:** the consumer app was relaunched as "Nova" (late Dec 2025) and opened to everyone in Feb 2026 for chatting with saved memories. It was redesigned in May 2026. — [Changelog: Nova opens to everyone](https://supermemory.ai/changelog/nova-opens-to-everyone.md); [Changelog: Nova redesign 2026-05-06](https://supermemory.ai/changelog/2026-05-06-nova-redesign-week.md)
- **Shutdown of the consumer and team apps (Sept 2026):** "An update to supermemory: discontinuing company brain and Nova." Both stopped on **9 September 2026** and charged users were refunded. The company said the MCP and plugins keep working and it is "going all in on the memory API." — [Supermemory blog](https://supermemory.ai/blog/an-update-to-supermemory/); [Dhravya Shah on X](https://x.com/DhravyaShah/status/2098212180831473840). A later update says `app.supermemory.ai` now forwards to the developer console, where memories and API keys are kept. — [Supermemory web changelog](https://supermemory.ai/changelog/web) (snippet-level; date given as Oct 16, 2026)
- **Company Brain was then open-sourced** as "a multi-player slack harness … an AI employee with all the knowledge of your company," deployable "with one click." — [Dhravya Shah on X](https://x.com/DhravyaShah/status/2103668051468300701)

#### Zep / Graphiti
- **Graphiti (OSS):** "Build Real-Time Knowledge Graphs for AI Agents," a framework for temporal context graphs where facts carry validity windows. It has **33.4k stars and 3.5k forks** (2026-12-07). It supports Neo4j, FalkorDB, Amazon Neptune and others, plus OpenAI, Anthropic, Gemini, Groq, Azure and Ollama. — [GitHub getzep/graphiti](https://github.com/getzep/graphiti)
- **Graphiti's reference MCP server ships with an explicit warning:** "The reference servers have no authentication, no authorization, and no prompt-injection protection." — [GitHub getzep/graphiti](https://github.com/getzep/graphiti)
- **Zep (commercial):**
  - Graphiti is "the graph construction framework inside Zep."
  - Zep is "the unified context layer for enterprises," offered fully managed or BYOC, with its own graph database service "Konig."
  - The README distances both products from the category label: "Neither is an agent memory product."
  - — [GitHub getzep/graphiti](https://github.com/getzep/graphiti)
  - The getzep/zep repo (5.0k stars) is now examples and integrations only. It describes Zep as "the enterprise context layer for reliable agents," and adds **Zep Agent Skills**, which "Turns the tasks of your agents into skills that the agents follow," with MCP access. — [GitHub getzep/zep](https://github.com/getzep/zep); [Zep pricing page banner "Introducing Zep Agent Skills!"](https://getzep.com/pricing)
- **Pricing (conflicting):**
  - The official page advertises a free tier of **10,000 credits/month**. Some third parties list 1,000.
  - Paid plans start at **$125/mo ($104/mo annual)**, with Flex Plus at $312/mo.
  - The former **$25/mo Flex tier was removed** and paid plans are now annual.
  - — [Zep pricing](https://getzep.com/pricing); [Activepieces](https://www.activepieces.com/blog/zep-ai-pricing-in-2026-plans-and-what-you-pay); [CostBench](https://www.costbench.com/software/ai-memory-context/zep/); [Ry Walker research](https://rywalker.com/research/zep)
  - Zep previously introduced "Start-up Credits" with a pricing revamp. — [Zep blog](https://blog.getzep.com/introducing-zeps-new-pricing-more-value-start-up-credits)
- **Enterprise go-to-market signals:**
  - A 451 Research reprint on Zep dated 10 Apr 2026. — [getzep.com PDF](https://www.getzep.com/downloads/451Research_Reprint_ZepSoftware_10APR2026.pdf)
  - CEO Daniel Chalef interviewed on "Using Metering to Land & Expand Enterprise AI Deals." — [Schematic](https://schematichq.com/monetizing-ai/daniel-chalef-using-metering-to-land-and-expand-enterprise-ai-deals)
  - Zep was repositioned as a "context engineering platform" with v3. — [Activepieces](https://www.activepieces.com/blog/zep-ai-pricing-in-2026-plans-and-what-you-pay)
- **Funding:** not found in this session (see Gaps).

#### Letta (formerly MemGPT)
- **What it is:** "Platform for stateful agents: AI with advanced memory that can learn and self-improve over time." It has **25.7k stars and 2.7k forks** (2026-12-07). The README says **active source has moved to `letta-ai/letta-code`**. — [GitHub letta-ai/letta](https://github.com/letta-ai/letta)
- **Letta Code** ("Agents that self-improve with experience") has **4.0k stars**.
  - Memory blocks and all context are "tracked via git."
  - Skills are global, project-scoped or agent-scoped, and can be installed from GitHub, ClawHub and the Hermes Skills Hub.
  - Channels include Telegram, Slack and Discord. There is a web client at chat.letta.com.
  - Models are swappable via `/connect` and `/model`.
  - — [GitHub letta-ai/letta-code](https://github.com/letta-ai/letta-code)
  - Its release date is listed as Dec 16, 2025. — [Terminal Trove](https://terminaltrove.com/ai-coding-agents/letta-code/)
- **Pricing:** Letta Code is free with your own API keys (BYOK) and fully open source. **Pro is $20/mo** of model credits plus remote sandboxes. The API plan is $20/mo with unlimited agents. — [Letta pricing](https://www.letta.com/pricing); [Letta Code pricing docs](https://docs.letta.com/letta-code/pricing)
- **Funding:** a **$10M seed (Sept 2024)** led by Felicis, with Sunflower Capital and Essence VC. It is a UC Berkeley (BAIR) spinout. No newer round was found. — [PR Newswire](https://prnewswire.com/news-releases/berkeley-ai-research-lab-spinout-letta-raises-10m-seed-financing-led-by-felicis-to-build-ai-with-memory-302257004.html); [TechCrunch 2024](https://techcrunch.com/2024/09/23/letta-one-of-uc-berkeleys-most-anticipated-ai-startups-has-just-come-out-of-stealth)
- An aggregator page carries critic commentary that LangChain Deep Agents' memory, consolidation and skills "commoditize Letta's core platform" by Aug 2026. This is opinion, not reporting. — [Exa websets: Letta](https://exa.ai/websets/directory/letta-funding)

#### Cognee
- **What it is:** "the open-source AI memory platform for agents," which "Runs locally for free — no API key required" using small CPU models. Its core operations are remember, recall, improve and forget. It has **33.9k stars and 3.6k forks**. The latest release is **v1.6.1 (Sep 24, 2026)**, which added Google Drive and Gmail connectors. — [GitHub topoteretes/cognee](https://github.com/topoteretes/cognee)
- **Open-core monetization visible in the README:**
  - Postgres-as-graph-store is a "demo feature," and the production version is a licensed product.
  - The bundled GLiNER extractor is a demo, with a production version for a fee.
  - "Cognee Cloud provides the managed option."
  - — [GitHub topoteretes/cognee](https://github.com/topoteretes/cognee)
- **Integrations:** MCP (Cursor, Cline), Claude Code and Codex plugins, an OpenClaw package, Python and TypeScript SDKs, Rust (cognee-rs), and a REST API. It also offers **migration from Mem0, Letta, Zep and Graphiti via a "COGX" format**. — [GitHub topoteretes/cognee](https://github.com/topoteretes/cognee)
- **Benchmarks:** it publishes BEAM scores with unusually candid caveats (0.79 at 100K tokens and 0.67 at 10M), warning the 10M figure was selected and scored on the same question set. — [GitHub topoteretes/cognee](https://github.com/topoteretes/cognee)
- **Funding:** a **$7.5M seed (Feb 19, 2026)** led by Pebblebed, with 42CAP, Vermilion Ventures and angels from Google DeepMind, n8n and Snowplow. The company is Berlin-based. — [Cognee announcement](https://www.cognee.ai/cognee-raises-seven-million-five-hundred-thousand-dollars-seed); [Dealroom](https://dealroom.co/news/125999-cognee-raises-7-5m-to-build-memory-layer-for-ai-agents/). CB Insights labels it a $8.83M Series A, which conflicts. — [CB Insights](https://www.cbinsights.com/company/cognee/financials)

#### LangMem (LangChain)
- **What it is:** a library that "helps agents learn and adapt from their interactions over time," with a background memory manager and the ability to "optimize agent behavior through prompt refinement." It is natively integrated with LangGraph's long-term memory store. It has **1.8k stars and 215 forks**. **No managed memory service** is described. — [GitHub langchain-ai/langmem](https://github.com/langchain-ai/langmem)

#### Memobase
- **What it is:** "User Profile-Based Long-Term Memory for AI Chatbot Applications," aimed at companions, educational tools and personalized assistants.
  - Claims: "top-tier" or SOTA on LOCOMO, under 100ms online latency, and a fixed three LLM calls per run (40–50% lower token cost in v0.0.40).
  - Cloud: the README says "Memobase Cloud provides a free tier enough for your testing."
  - It ships an MCP server.
  - It has **3.0k stars**.
  - — [GitHub memodb-io/memobase](https://github.com/memodb-io/memobase)

#### MemOS (MemTensor)
- **What it is:** a "Self-evolving memory OS for LLM & AI Agents: ultra-persistent memory, hybrid-retrieval, and cross-task skill reuse." It has **12.6k stars and 1.1k forks**.
  - Self-reported scores: LoCoMo 88.83 and LongMemEval 89.20.
  - Hosted Cloud API at memos.memtensor.cn.
  - OpenClaw cloud and local plugins, plus Hermes and DeepSeek plugins.
  - Backed by arXiv papers 2507.03724 and 2505.22101.
  - — [GitHub MemTensor/MemOS](https://github.com/MemTensor/MemOS)
- Funding was not found (see Gaps).

#### Memories.ai (adjacent: visual/video memory)
- **What it is:** a "Large Visual Memory Model" (LVMM) for persistent video memory. Founders Shawn Shen and Ben Zhou are ex-Meta Reality Labs. — [TechCrunch Jul 2025](https://techcrunch.com/2025/07/24/samsung-backs-a-video-ai-startup-that-can-analyze-thousands-of-hours-of-footage); [Samsung Next](https://samsungnext.com/blog/why-we-invested-in-memories)
- **Funding:** an **$8M seed (Jul 2025)** led by Susa Ventures, with Samsung Next, Crane, Fusion Fund, Seedcamp and Creator Ventures. — [TechCrunch](https://techcrunch.com/2025/07/24/samsung-backs-a-video-ai-startup-that-can-analyze-thousands-of-hours-of-footage). A seed extension reportedly brought the total to **$16M** (Dealroom dates it Jun 23, 2026). — [Dealroom](https://dealroom.co/news/135651-memories-ai-raises-8m-seed-extension-for-visual-memory-ai/); [ChainCatcher](https://h.chaincatcher.com/en/tags/Memories.ai)
- **Partnership:** in March 2026 it was building a visual memory layer for wearables and robotics using Nvidia tooling (Cosmos-Reason 2, Metropolis). — [TechCrunch Mar 2026](https://techcrunch.com/2026/03/16/memories-ai-is-building-the-visual-memory-layer-for-wearables-and-robotics)

#### Hindsight (Vectorize, now "Hindsight AI")
- **What it is:** "Hindsight: Agent Memory That Learns," built on retain, recall and reflect.
  - **65.3k stars and 7.5k forks** (2026-12-07). The page states "Vectorize is now Hindsight AI" and the repo moved to github.com/hindsightai. MIT license.
  - Built-in MCP endpoint per memory bank.
  - "60+ integrations": Claude Code, Cursor, LangGraph, CrewAI, n8n and others.
  - Hindsight Cloud is usage-based with free starting credits and "no fixed monthly or per-seat fee."
  - It claims production use at Fortune 500 enterprises (self-reported).
  - — [GitHub vectorize-io/hindsight](https://github.com/vectorize-io/hindsight)
- **Benchmarks:** it claims SOTA on LongMemEval, with results reportedly reproduced independently by Virginia Tech's Sanghani Center and The Washington Post. It hosts a live leaderboard (benchmarks.hindsight.ai). — [GitHub](https://github.com/vectorize-io/hindsight). VentureBeat headline: "With 91% accuracy, open source Hindsight agentic memory provides 20/20 vision." — [VentureBeat](https://venturebeat.com/data/with-91-accuracy-open-source-hindsight-agentic-memory-provides-20-20-vision)
- **Third-party validation:** listed on the Thoughtworks Technology Radar, with an ACL 2026 demo paper. — [Thoughtworks Radar](https://www.thoughtworks.com/en-sg/radar/languages-and-frameworks/hindsight); [ACL Anthology](https://aclanthology.org/2026.acl-demo.27.pdf)
- **History and funding:** launched in Dec 2025. Vectorize was founded in 2023 with CEO Chris Latimer. An aggregator lists a **$4M seed (Oct 2024) led by True Ventures**, unverified against a primary source. — [VentureBeat](https://venturebeat.com/data/with-91-accuracy-open-source-hindsight-agentic-memory-provides-20-20-vision); [StartupHub](https://www.startuphub.ai/startups/vectorize)

#### Other 2025–2026 entrants found
- **Honcho (Plastic Labs):** "memory infrastructure for building stateful agents" that models users, agents, groups and projects as entities.
  - **8.4k stars**, AGPL-3.0.
  - First-party plugins "for every major coding agent" (Claude Code, Codex, Cursor, OpenCode, Hermes) plus MCP.
  - Managed API at api.honcho.dev.
  - It claims to have "defined the Pareto Frontier of Agent Memory" (self-reported).
  - — [GitHub plastic-labs/honcho](https://github.com/plastic-labs/honcho)
- **memU (NevaMind-AI):** "Personal memory across agents," giving users "a shared LLM wiki across sessions, agents, and devices."
  - **14.7k stars**.
  - Cloud option advertised as "Cross-device · Free · Unlimited."
  - Supports Codex, Claude Code, Cursor, OpenClaw, Hermes and others.
  - — [GitHub NevaMind-AI/memU](https://github.com/NevaMind-AI/memU)

#### Snapshot table (GitHub stars read 2026-12-07; funding as last announced)
| Project | Stars | Funding (date) | Cheapest paid self-serve | Primary buyer |
|---|---|---|---|---|
| Mem0 | 70.1k | $24M seed+A (Oct 2025) | $19/mo Starter (may have been removed Nov 2026) | Developers / enterprises |
| Hindsight | 65.3k | ~$4M seed, Vectorize (Oct 2024, aggregator) | Usage-based, free credits | Developers / enterprises |
| Cognee | 33.9k | $7.5M seed (Feb 2026) | Not found | Developers / enterprises (open core) |
| Graphiti/Zep | 33.4k (Graphiti) | Not found | $125/mo ($104 annual) | Enterprises |
| Supermemory | 32.1k | $2.6–3M seed (Oct 2025) | ~$19–20/mo Pro | Developers (consumer app shut Sept 2026) |
| Letta / Letta Code | 25.7k / 4.0k | $10M seed (Sept 2024) | $20/mo Pro | Developers / power users |
| memU | 14.7k | Not found | Free cloud | Individual agent users |
| MemOS | 12.6k | Not found | Not found | Developers |
| Honcho | 8.4k | Not found | Not found | Developers |
| Memobase | 3.0k | Not found | Not found (free cloud tier) | Developers |
| LangMem | 1.8k | (LangChain) | No managed service | LangGraph developers |

Sources for the table are the per-company citations above.

### Inferences
- Cognitum's **Pro at $9.99/mo is about half the going self-serve price** ($19–20/mo at Mem0 Starter, Supermemory Pro and Letta Pro). **Teams at $199 flat** sits between Zep's $125–312 floor, Mem0 Pro at $249 and Supermemory Scale at $399, but those are developer and API plans, not end-user team plans, so the comparison is loose.
- Several players now ship **"skills"** language (Zep Agent Skills, Letta Code skills, MemOS "cross-task skill reuse," Mem0 "agent skills" that are integration recipes). So "skills" alone is becoming a crowded word, while **human-approved** skills and memories is not claimed by anyone found.
- Zep and Letta are moving *away* from the "agent memory" label: Zep toward the "enterprise context layer," Letta toward a coding agent. That leaves Mem0, Supermemory, Cognee, Hindsight and Honcho as the pure-play memory APIs.

### Gaps
- Zep, MemOS, Honcho, memU and Memobase funding could not be found; web-search budget ran out.
- Mem0's current pricing (whether Starter and Pro were removed in Nov 2026) is unconfirmed, because mem0.ai was unreachable.
- OpenMemory MCP's current status (maintained, folded into the platform, or deprecated) is unconfirmed.
- Supermemory "Infinite Chat" / memory router status is unconfirmed: it is absent from the README, and supermemory.ai was unreachable.
- Partnerships with AWS, Microsoft or OpenAI could not be verified this session. For example, prior reporting tied Mem0 to AWS's agent SDK, but no source was retrieved, so it is excluded.
- Star growth rates (stars per month) were not available because the API was blocked. The only growth hint is a Towards AI headline calling Mem0 "the 61k-star memory layer" (date not captured) versus 70.1k now. — [Towards AI](https://pub.towardsai.net/mem0-vs-zep-vs-letta-a-folder-of-text-files-shouldnt-beat-the-61k-star-memory-layer-9d7e65c5799c)

---

## Q2. Who targets consumers vs developers, and who offers cross-assistant memory for end users?

### Takeaway
As of Dec 2026, **every funded memory company found is developer- or enterprise-first.** The two best-funded attempts at consumer cross-assistant memory were wound down in 2026: Mem0's OpenMemory Chrome extension (archived Mar 2026) and Supermemory's Nova app (discontinued Sept 2026). End-user cross-AI memory is now served mainly through MCP and coding-agent plugins, which assume developer skills, plus small open-source projects like memU.

### Cited Findings
- **Mem0 OpenMemory Chrome extension:** cross-assistant memory for ChatGPT, Claude, Perplexity, Grok and Gemini, with ChatGPT memory import. — [Mem0 blog](https://mem0.ai/blog/introducing-the-openmemory-chrome-extension). **Archived Mar 23, 2026, "no longer actively maintained."** — [GitHub](https://github.com/mem0ai/mem0-chrome-extension). The main README still lists a browser extension for ChatGPT, Perplexity and Claude. — [GitHub mem0ai/mem0](https://github.com/mem0ai/mem0)
- **Supermemory Nova (consumer "personal memory companion") and Company Brain (Slack team product)** were discontinued on 9 Sept 2026. The company is "going all in on the memory API." — [Supermemory blog](https://supermemory.ai/blog/an-update-to-supermemory/)
- Hiten Shah on X: "Supermemory launched a Slack company brain. 500k+ impressions on X. Hundreds of companies using it. One month later, they shut it down and refunded everyone… Supermemory's core business is memory infrastruct[ure]…" — [X/@hnshah](https://x.com/hnshah/status/2098492271427731783)
- Supermemory's surviving end-user path is the hosted MCP plus plugins for Claude Code, Cursor, Codex, OpenCode, OpenClaw and Hermes. — [GitHub](https://github.com/supermemoryai/supermemory)
- **memU** targets individual users of multiple agents ("Personal memory across agents," "shared LLM wiki across sessions, agents, and devices," free unlimited cloud), but its integrations are coding and agent tools (Codex, Claude Code, Cursor, OpenClaw), not ChatGPT or Claude consumer apps. — [GitHub NevaMind-AI/memU](https://github.com/NevaMind-AI/memU)
- **Letta Code** reaches power users through chat.letta.com (web and mobile) and Telegram, Slack and Discord channels, with model-portable agents. It is still a developer-flavoured product. — [GitHub letta-ai/letta-code](https://github.com/letta-ai/letta-code)
- **Developer-and-enterprise-first positioning, in the companies' own words:** Zep ("enterprise context layer"), Cognee ("AI memory platform for agents"), Hindsight ("agent memory"), Honcho ("stateful agents"), Memobase (chatbot app builders) and MemOS. — [Zep](https://github.com/getzep/zep); [Cognee](https://github.com/topoteretes/cognee); [Hindsight](https://github.com/vectorize-io/hindsight); [Honcho](https://github.com/plastic-labs/honcho); [Memobase](https://github.com/memodb-io/memobase); [MemOS](https://github.com/MemTensor/MemOS)
- Third-party write-ups on "syncing context across ChatGPT, Claude and Perplexity" pointed users to Mem0's extension. — [DEV Community](https://dev.to/anmolbaranwal/how-to-sync-context-across-ai-assistants-chatgpt-claude-perplexity-in-your-browser-2k9l)

### Inferences
- The consumer and "everyday people" lane for cross-AI memory has been **vacated by the funded infra players**. Both retreats framed the core business as the API. That is an opening for Cognitum, but also a warning: two well-resourced teams decided consumer memory apps were not worth running alongside an API business. One plausible reading, from Hiten Shah's commentary, is channel conflict with API customers who build apps.
- Supermemory's Company Brain shutdown, after "hundreds of companies" per a third party, suggests team memory demand exists. The decision was strategic focus, not lack of interest, so a team-memory product from a company *not* selling an infra API to app builders avoids that conflict.

### Gaps
- No standalone consumer cross-assistant memory products from 2026 were confirmed (for example ChatGPT, Claude and Gemini browser-extension startups), because web search was exhausted before this could be searched. Likely candidates should be checked separately.
- Native memory in ChatGPT, Claude and Gemini (including memory import and export) is out of scope here and was not researched.

---

## Q3. Growth tactics that are working: open source, benchmark wars, launches, founder content, integrations, credits, hackathons

### Takeaway
The dominant playbook is **open-source repo → benchmark headline → plugin for every coding agent (Claude Code, Codex, Cursor, OpenClaw, Hermes) → managed cloud with free credits.** Benchmark claims are now universal and mutually contradictory. Founder-led virality on X (Supermemory) and research-lab credibility (Letta, MemOS, Hindsight's ACL paper) are the main secondary levers.

### Cited Findings
- **Open source as the top of the funnel:**
  - Every company profiled ships an OSS core: Mem0 (Apache, 70.1k stars), Hindsight (MIT, 65.3k), Cognee (Apache, 33.9k), Graphiti (33.4k), Supermemory (32.1k), Letta (25.7k), memU (14.7k), MemOS (12.6k) and Honcho (AGPL, 8.4k). — repo links in Q1.
  - Monetization comes via managed cloud (Mem0 Platform, Zep Cloud, Cognee Cloud, Hindsight Cloud, Supermemory API, Letta Cloud) or licensed production features (Cognee's Postgres graph store and production GLiNER). — [Cognee README](https://github.com/topoteretes/cognee)
- **Benchmark wars:**
  - Mem0 headlines LoCoMo 92.5 and LongMemEval 94.4. — [Mem0 README](https://github.com/mem0ai/mem0)
  - Supermemory claims "#1 on every major AI memory benchmark." — [Supermemory README](https://github.com/supermemoryai/supermemory)
  - Hindsight claims "the most accurate agent memory system ever tested." — [Hindsight README](https://github.com/vectorize-io/hindsight)
  - MemOS says it "leads across multiple benchmarks." — [MemOS README](https://github.com/MemTensor/MemOS)
  - Memobase claims "SOTA" on LOCOMO. — [Memobase README](https://github.com/memodb-io/memobase)
  - Honcho claims the "Pareto Frontier." — [Honcho README](https://github.com/plastic-labs/honcho)
- **Benchmark disputes:**
  - Zep's rebuttal of Mem0's paper ("Lies, damn lies, statistics: Is Mem0 really SOTA in agent memory?") argued Mem0 misconfigured Zep: wrong user model, timestamps appended to message text, sequential searches. Zep also corrected its own LoCoMo score to **75.14% ± 0.17**. — [Zep blog](https://blog.getzep.com/lies-damn-lies-statistics-is-mem0-really-sota-in-agent-memory/)
  - Mem0 countered on category handling, alleging Zep's score should be 58.44%. A cited point: a full-context baseline scored about 73%, versus about 68% for Mem0's best variant. — [Atlan: Zep vs Mem0](https://atlan.com/know/zep-vs-mem0/); [Mem0 blog: AI memory benchmarks](https://mem0.ai/blog/ai-memory-benchmarks)
  - 2026 self-reported figures are Mem0 92.5% and Zep 94.7% on LoCoMo, using different models and setups, so they are not comparable. — [DEV: The state of AI memory in 2026, claimed vs observed](https://dev.to/gaurav_dadhich/the-state-of-ai-memory-in-2026-claimed-vs-observed-1n94)
  - Mem0's own GitHub has a long thread, "Unable to reproduce locomo eval scores locally" (#2800). Users reported overall LLM scores of **0.34–0.49** against the paper's figures. A maintainer said paper scores came from the SaaS platform, not OSS, and promised a new eval script. The issue was closed Mar 23, 2026 without a reproduction path. — [GitHub issue #2800](https://github.com/mem0ai/mem0/issues/2800)
  - Some vendors moved toward **third-party reproduction** as a differentiator: Hindsight cites Virginia Tech and The Washington Post, and Cognee publishes caveated BEAM numbers. — [Hindsight](https://github.com/vectorize-io/hindsight); [Cognee](https://github.com/topoteretes/cognee)
  - Challenger posts benchmark *against* Mem0, for example "LoCoMo — Hebb Mind vs mem0." — [Hebb Mind](https://afx-team.github.io/hebb-mind/benchmarks/locomo/vs-mem0.html). There are also "a folder of text files" comparisons. — [Towards AI](https://pub.towardsai.net/mem0-vs-zep-vs-letta-a-folder-of-text-files-shouldnt-beat-the-61k-star-memory-layer-9d7e65c5799c)
- **Coding-agent plugins as distribution (2026 pattern):**
  - Mem0: skills for Claude Code, Codex, Cursor, Windsurf, OpenCode and OpenClaw. — [GitHub](https://github.com/mem0ai/mem0)
  - Supermemory: plugins for Claude Code, Cursor, Codex, OpenCode, OpenClaw and Hermes. — [GitHub](https://github.com/supermemoryai/supermemory)
  - Cognee: Claude Code and Codex plugins plus OpenClaw. — [GitHub](https://github.com/topoteretes/cognee)
  - Honcho: "first-party memory plugin for every major coding agent." — [GitHub](https://github.com/plastic-labs/honcho)
  - MemOS: OpenClaw, Hermes and DeepSeek plugins. — [GitHub](https://github.com/MemTensor/MemOS)
  - memU: Codex, Claude Code, Cursor, OpenClaw and Hermes. — [GitHub](https://github.com/NevaMind-AI/memU)
  - Hindsight: "60+ integrations." — [GitHub](https://github.com/vectorize-io/hindsight)
- **Framework integrations:**
  - Supermemory: Vercel AI SDK, LangChain/LangGraph, OpenAI Agents SDK, Mastra, Agno, Claude Memory Tool and n8n. — [GitHub](https://github.com/supermemoryai/supermemory)
  - Mem0: LangGraph, CrewAI and Vercel AI SDK. — [GitHub](https://github.com/mem0ai/mem0)
  - LangMem lives inside LangGraph's store. — [GitHub](https://github.com/langchain-ai/langmem)
- **Switching-cost attack:** Cognee offers import from Mem0, Letta, Zep and Graphiti via the "COGX" format. — [GitHub](https://github.com/topoteretes/cognee)
- **Free credits and startup programs:**
  - Zep "Start-up Credits." — [Zep blog](https://blog.getzep.com/introducing-zeps-new-pricing-more-value-start-up-credits)
  - Mem0 says "for your first 30 days, Mem0 pays for the model calls." — [Mem0 docs pricing (snippet)](https://docs.mem0.ai/platform/pricing)
  - Supermemory gives $5 of free credits. — [Supermemory pricing](https://supermemory.ai/pricing)
  - Hindsight Cloud has "free starting credits." — [GitHub](https://github.com/vectorize-io/hindsight)
  - memU cloud is "Free · Unlimited." — [GitHub](https://github.com/NevaMind-AI/memU)
- **Hackathons and events:** Cognee promoted an "Agentic AI Hackathon in SF, April 25th." — [Cognee blog banner](https://cognee.ai/blog/cognee-news/cognee-raises-seven-million-five-hundred-thousand-dollars-seed)
- **Founder-led virality and press narrative:**
  - Supermemory's story drew wide press: "A 19-year-old nabs backing from Google execs," plus Indian and Brazilian outlets. — [TechCrunch](https://techcrunch.com/2025/10/06/a-19-year-old-nabs-backing-from-google-execs-for-his-ai-memory-startup-supermemory/); [Exame](https://exame.com/carreira/jovem-de-19-anos-capta-us-26-mi-do-google-e-openai-para-corrigir-ia/)
  - Its Company Brain launch reportedly drew "500k+ impressions on X." — [X/@hnshah](https://x.com/hnshah/status/2098492271427731783)
  - It ran a "Launch Week." — [Supermemory blog](https://supermemory.ai/blog/catch-up-with-our-unforgettable-launch-week/)
- **Product Hunt:** OpenMemory Chrome Extension had a Product Hunt launch, with awards and reviews pages. — [Product Hunt](https://www.producthunt.com/products/openmemory-chrome-extension)
- **Research credibility:**
  - Letta is a BAIR spinout. — [PR Newswire](https://prnewswire.com/news-releases/berkeley-ai-research-lab-spinout-letta-raises-10m-seed-financing-led-by-felicis-to-build-ai-with-memory-302257004.html)
  - MemOS has arXiv papers. — [GitHub](https://github.com/MemTensor/MemOS)
  - Zep has an arXiv paper ("Zep: A Temporal Knowledge Graph Architecture"). — [Graphiti README](https://github.com/getzep/graphiti)
  - Hindsight has an ACL 2026 demo paper. — [ACL Anthology](https://aclanthology.org/2026.acl-demo.27.pdf)
- **Analyst coverage for enterprise:** Zep has a 451 Research report and Hindsight is on the Thoughtworks Radar. — [Zep 451 PDF](https://www.getzep.com/downloads/451Research_Reprint_ZepSoftware_10APR2026.pdf); [Thoughtworks](https://www.thoughtworks.com/en-sg/radar/languages-and-frameworks/hindsight)

### Inferences
- Benchmark claims have stopped differentiating, because every vendor claims #1. Independent reproduction, and honesty about caveats as Cognee does, is the emerging credibility play. Cognitum's human-approval angle may be better argued through **memory-quality and junk-rate evidence** than through LoCoMo or LongMemEval.
- **"Plugin for every coding agent" is table stakes.** OpenClaw and Hermes appear across many 2026 READMEs (Supermemory, Cognee, MemOS, memU, Honcho, Letta Code skills hub), which suggests these agent ecosystems are current distribution channels Cognitum's installer list does not mention.
- Hindsight reached 65k stars within about a year of its Dec 2025 launch. That suggests late entrants can still win the OSS race with a strong benchmark story plus broad integrations. This is an inference from launch date plus current stars; no star-history data was retrieved.

### Gaps
- No Hacker News launch threads (points and comments) were retrieved: hn.algolia.com was unreachable and search was exhausted.
- No Product Hunt ranks or vote counts were retrieved.
- Hackathon and startup-program details beyond the items above were not found.

---

## Q4. What developers say: praise and complaints (latency, cost, accuracy, bloat, retrieval, lock-in, privacy, self-hosting)

### Takeaway
The best-documented complaints are about **memory quality**: junk, duplicates, hallucinated facts, stale or contradictory facts, and silent loss. Close behind are **benchmark reproducibility** and **self-hosting friction** (LLM, embedder and vector-store config bugs). That directly supports a human-review or quality-gate approach. Reddit and HN evidence could not be gathered this session.

### Cited Findings
- **Mem0 junk audit (GitHub #4573, opened Mar 27, 2026):** "What we found after auditing 10,134 mem0 entries: 97.8% were junk." — [GitHub issue #4573](https://github.com/mem0ai/mem0/issues/4573)
  - Only 224 of 10,134 entries survived, and 186 of those needed rewrites.
  - One hallucinated preference, "User prefers Vim," appeared **808 times** via a recall-then-re-extract feedback loop.
  - A small model invented a fictional user, "John Doe."
  - The author recommended a quality gate before storage and a REJECT action.
  - A maintainer closed it on Jun 5, 2026: "Closing this as the major architectural gaps identified have been addressed with shipped features." The maintainer said extraction-prompt permissiveness and feedback-loop prevention remained "ongoing areas of improvement."
- **Most-commented open Mem0 issues (as of 2026-12-07):** — [Mem0 issues sorted by comments](https://github.com/mem0ai/mem0/issues?q=is%3Aissue%20sort%3Acomments-desc)
  - #5352 "Workaround: Solving time-blindness, semantic conflicts, and missing CRUD in Mem0 OSS + Qdrant" (56 comments, Jun 2026)
  - #4956 "ADD-only extraction in v3 may surface stale/contradictory facts for time-sensitive attributes" (Apr 2026)
  - #5245 "Silent memory loss when batch embedding partially fails in V3 add pipeline" (May 2026)
  - #7452 "delete_all() leaves the scope's session messages, which are re-sent to the LLM" (Sept 2026)
  - #7283 "Faithfulness check before memory write, interested in contributing a pluggable verification hook" (Sept 2026)
- **Self-hosting and config pain (Mem0):** heavily discussed issues cover metadata filtering not working (#3284), Ollama JSON errors (#3391, #1814), Gemini embedder config being ignored (#2963), PGvector pool leaks (#3332), remote Qdrant URL failures (#3092), and OpenMemory 404s (#2695). — [Mem0 issues](https://github.com/mem0ai/mem0/issues?q=is%3Aissue%20sort%3Acomments-desc)
- **Reproducibility frustration (Mem0 #2800):** "Seeing issues about reproducibility bearly addressed leaves a sour taste in my mouth." (user LevinFaber, Nov 2025)
  - One user found platform memories dated "January 2026" instead of the dataset timestamps: "This looks like the system is using the current date/time."
  - — [GitHub issue #2800](https://github.com/mem0ai/mem0/issues/2800)
- **Security of self-hosted MCP:** Graphiti's reference MCP server has "no authentication, no authorization, and no prompt-injection protection" (vendor's own warning). — [GitHub getzep/graphiti](https://github.com/getzep/graphiti)
- **Zep self-hosting effort:** a review notes self-hosting the free Graphiti engine "is a real project, not a config flag." — [Activepieces Zep pricing review](https://www.activepieces.com/blog/zep-ai-pricing-in-2026-plans-and-what-you-pay)
- **Zep price-floor change:** the $25/mo Flex tier was removed, so paid plans now start around $104–125/mo on annual terms. — [Ry Walker research](https://rywalker.com/research/zep); [CostBench](https://www.costbench.com/software/ai-memory-context/zep/)
- **Lock-in and vendor-trust concerns (X commentary):** Supermemory's Company Brain shutdown one month after launch, with refunds, was publicly discussed as a cautionary tale. — [X/@hnshah](https://x.com/hnshah/status/2098492271427731783); [Digg: "Supermemory shut down its Slack 'company brain' a month after launch, a user says"](https://digg.com/ai/omlxbqvy); [The AI Cemetery](https://theaicemetery.com/supermemory-company-brain/)
- **"Simple beats complex" sentiment:** a Towards AI piece is headlined "Mem0 vs Zep vs Letta: a folder of text files shouldn't beat the 61k-star memory layer." Only the headline was captured; the body was not read. — [Towards AI](https://pub.towardsai.net/mem0-vs-zep-vs-letta-a-folder-of-text-files-shouldnt-beat-the-61k-star-memory-layer-9d7e65c5799c)
- **"Claimed vs observed" commentary** notes that independent tests put Zep at about 75.1% on LoCoMo versus its 94.7% self-claim. — [DEV Community](https://dev.to/gaurav_dadhich/the-state-of-ai-memory-in-2026-claimed-vs-observed-1n94)

### Inferences
- Automatic LLM extraction writes too much, too loosely, and amplifies itself. The community is *asking for* write-time verification hooks (#7283) and REJECT actions (#4573). This is the clearest public evidence for Cognitum's "human-approved memory" thesis, and the junk-rate framing ("97.8% junk") is a ready-made comparison point for messaging.
- Shutdowns at Supermemory and Mem0 create a trust and portability talking point: user-owned, exportable memory that will not disappear when a vendor refocuses.

### Gaps
- **Reddit** (r/LocalLLaMA, r/LangChain, r/AI_Agents, r/ClaudeAI, r/mcp): one site-restricted search returned nothing relevant, and the budget ran out before retrying. No Reddit quotes are included.
- **Hacker News**: no threads retrieved.
- **X**: only the Hiten Shah and Dhravya Shah posts surfaced, so developer sentiment on X is largely uncollected.
- Latency and cost complaints specifically were not found in the sources retrieved; the Mem0 issues page snapshot did not surface them.
- No GitHub issue reviews were done for Supermemory, Zep, Letta, Cognee or Hindsight.

---

## Q5. Consolidation: acquisitions, shutdowns, pivots (2025–2026)

### Takeaway
No acquisition of an AI agent-memory startup was found. 2026 was instead marked by **retreats from consumer and app layers back to the API** (Supermemory, Mem0), **repositioning away from "memory"** (Zep to "enterprise context layer," Letta to a coding-agent harness), a **rebrand** (Vectorize to Hindsight AI), and **pricing consolidation** (Zep's floor raised; Mem0 reportedly collapsed to Free + Custom).

### Cited Findings
- **Supermemory:** discontinued Nova (consumer) and Company Brain (Slack team product) on Sept 9, 2026, refunded users, kept the MCP and plugins, and is "going all in on the memory API." It later open-sourced the Company Brain harness. — [Supermemory blog](https://supermemory.ai/blog/an-update-to-supermemory/); [Dhravya Shah on X](https://x.com/DhravyaShah/status/2103668051468300701)
- **Mem0:** archived the OpenMemory Chrome extension repo on Mar 23, 2026. — [GitHub](https://github.com/mem0ai/mem0-chrome-extension). It reportedly retired its Growth tier (Jul 2026) and moved to Free + Custom (around Nov 2026); this is a single tracker source. — [PricingSaaS 2026W45](https://pricingsaas.com/companies/mem0/diffs/2026W45)
- **Zep:**
  - The OSS memory server was replaced by Graphiti, and the getzep/zep repo is now "not Zep's product or service" (examples only).
  - The product is positioned as an "enterprise context layer" with BYOC and the Konig graph DB.
  - The README says "Neither is an agent memory product."
  - — [GitHub getzep/zep](https://github.com/getzep/zep); [GitHub getzep/graphiti](https://github.com/getzep/graphiti)
  - The low-end $25 tier was removed. — [Ry Walker research](https://rywalker.com/research/zep)
- **Letta:** the main repo now points to `letta-code` as the active source. The company's centre of gravity is a "memory-first coding agent" (released Dec 2025). — [GitHub letta-ai/letta](https://github.com/letta-ai/letta); [Terminal Trove](https://terminaltrove.com/ai-coding-agents/letta-code/)
- **Vectorize → Hindsight AI:** "Vectorize is now Hindsight AI," and the repo moved to the hindsightai org. — [GitHub](https://github.com/vectorize-io/hindsight)
- **Not relevant despite the "memory" label:** AMD acquired MEXT (AI-driven *hardware/DRAM* memory optimization) on Jun 15, 2026. This is not agent memory. — [AMD blog](https://www.amd.com/en/blogs/2026/amd-acquires-mext-for-memory-optimization.html)

### Inferences
- Every pivot ran toward either the **infra API** or a **developer agent harness**. Nobody pivoted toward consumers or students. That suggests investors and teams see near-term revenue in developers and enterprises, and that the consumer cross-AI "brain" is under-served rather than proven unviable.
- Because Supermemory, Letta, Mem0, Zep, Cognee, Hindsight and Honcho all ship OSS cores, acqui-hires by labs or platforms (OpenAI, Anthropic, LangChain, Vercel) are plausible. No evidence of that was found.

### Gaps
- Comprehensive M&A search (for example lab or platform acqui-hires of memory teams in 2025–2026) was not completed because search was exhausted.
- No shutdowns of smaller memory startups were catalogued.

---

## Q6. Gaps none of them do well (opportunity map for Cognitum)

### Takeaway
No one found offers **human-approved memory writes** as a core feature. **End-user, non-developer, cross-assistant memory** is now essentially unserved by funded players. **Students** are not a stated audience for anyone. **Team memory governance** is either enterprise-priced (Zep) or abandoned (Supermemory Company Brain). "Skills" or procedural memory is emerging (Zep, Letta, MemOS) but is agent-authored, not human-curated.

### Cited Findings
- **Human approval / write gating is absent and actively requested:**
  - Mem0 users propose a "faithfulness check before memory write" (#7283). — [Mem0 issues](https://github.com/mem0ai/mem0/issues?q=is%3Aissue%20sort%3Acomments-desc)
  - The junk audit recommends a quality gate and a REJECT action after finding 97.8% junk. — [GitHub #4573](https://github.com/mem0ai/mem0/issues/4573)
  - The competitor READMEs reviewed describe automatic extraction pipelines (retain/recall/reflect, remember/recall/improve/forget, scheduled background memorization) with no human review step. — [Hindsight](https://github.com/vectorize-io/hindsight); [Cognee](https://github.com/topoteretes/cognee); [memU](https://github.com/NevaMind-AI/memU)
- **Skills / procedural memory:**
  - Zep Agent Skills "Turns the tasks of your agents into skills that the agents follow." — [GitHub getzep/zep](https://github.com/getzep/zep)
  - Letta Code supports global, project and agent skills and external skill hubs. — [GitHub letta-ai/letta-code](https://github.com/letta-ai/letta-code)
  - MemOS advertises "cross-task skill reuse." — [GitHub MemTensor/MemOS](https://github.com/MemTensor/MemOS)
  - LangMem frames procedural learning as "prompt refinement." — [GitHub langchain-ai/langmem](https://github.com/langchain-ai/langmem)
- **Session handoff and continuity:** Letta Code agents persist across models, with context "tracked via git." — [GitHub letta-ai/letta-code](https://github.com/letta-ai/letta-code). Letta Cloud keeps memory "available across computers." — [GitHub letta-ai/letta](https://github.com/letta-ai/letta)
- **Non-developer UX:** the main consumer products from Mem0 (extension) and Supermemory (Nova) were archived or discontinued in 2026. — [GitHub](https://github.com/mem0ai/mem0-chrome-extension); [Supermemory blog](https://supermemory.ai/blog/an-update-to-supermemory/)
- **Team governance:**
  - Zep sells enterprise BYOC starting around $125/mo. — [Zep pricing](https://getzep.com/pricing)
  - Hindsight Cloud lists "team collaboration." — [GitHub](https://github.com/vectorize-io/hindsight)
  - Supermemory exited team memory (Company Brain). — [Supermemory blog](https://supermemory.ai/blog/an-update-to-supermemory/)
- **Students and education:** the only education mention found is Memobase's target list ("educational tools"). It targets developers building them, not students. — [GitHub memodb-io/memobase](https://github.com/memodb-io/memobase)
- **Security and privacy of MCP memory:** Graphiti's MCP reference server has no auth or prompt-injection protection. — [GitHub getzep/graphiti](https://github.com/getzep/graphiti)

### Inferences
- **Most defensible wedge for Cognitum:** human-approved, high-precision memory plus reusable human-curated skills for non-developers, working across ChatGPT, Claude, Gemini, Cursor, Codex and Claude Code. Competitors optimise recall benchmarks, and their users complain about precision (junk, duplicates, stale facts). Cognitum can compete on precision and trust instead.
- **Skills is contested; "approved skills" is not.** Zep, Letta and MemOS now say "skills," but theirs are agent-generated or developer-authored. Cognitum should differentiate on *who approves* and *portability across assistants*, not on having skills.
- **Pricing headroom:** at $9.99/mo, Cognitum is the cheapest paid tier in the set. memU's free unlimited cloud and generous OSS self-hosting are the real price competition for technical users. Students and everyday users are not served by any of these developer-priced plans.
- **Distribution to borrow:** an OSS core or skill plugins for OpenClaw and Hermes (recurring in 2026 READMEs), a Cognee-style migration importer (import from Mem0, Supermemory and ChatGPT memory exports), and published junk-rate and precision evaluations instead of another LoCoMo claim.
- **Risk:** two funded teams exited consumer and team memory apps in 2026. Cognitum should expect that consumer retention, or support cost, may be harder than API revenue. It also needs to show why it will not hit the same channel conflict, which it avoids by not selling a memory API to app builders in the near term.

### Gaps
- No evidence was gathered on native memory features in ChatGPT, Claude and Gemini (including memory import and export), which are likely the strongest competitor for end users. This was out of scope for this note and should be covered elsewhere.
- No user-research or survey data on demand for human-approved memory was found. The case rests on GitHub issue evidence.
