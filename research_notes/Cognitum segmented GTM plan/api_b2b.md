# B2B / API go-to-market for a governed memory and context API (Cognitum by LamLab), as of 7 Dec 2026

How these notes were made. This session's fetch tool could not reach any website: mem0.ai, supermemory.ai, getzep.com and aws.amazon.com all failed DNS. So every finding below comes from **web-search result summaries of the cited pages**, not full-page reads. Treat exact figures as "reported on that page, per search summary" and check them live before quoting them externally. 18 web searches were used. Vendor-authored case studies are marked as vendor claims. Items dated 2025 or earlier are marked "older". Material already covered in `research_notes/Cognitum memory competitor landscape/memory_infra_startups.md` (funding, stars, benchmark disputes, the Mem0/Supermemory/Zep/Letta price tables) is referenced, not repeated.

---

## Q1. Buyer segments and use cases: who has budget and urgency in 2026?

### Takeaway
Memory-API customers named in public are overwhelmingly **AI-native app builders**: consumer companions and wellness, edtech, AI search, note-taking, sales and research agents, and recommendation engines. They buy for **retention, personalization and lower token spend**, and they integrate in hours or days. Enterprise budget is real, with Zep citing Fortune 500 growth, but it flows through security review, and hyperscaler-native memory (AWS AgentCore Memory, Google Vertex Memory Bank) is now the default for enterprises building internal agents. Agent platforms act more as **distribution partners** than buyers. No public case study shows a regulated-industry buyer choosing a memory API *for governance*. That is an open lane, but an unproven one.

### Cited Findings
**AI-native app builders (consumer, wellness, edtech, search), the best-documented buyers**
- **Sunflower (Mem0, vendor claim).** A recovery-support app with 80,000+ users integrated Mem0 into its AI companion "in just one day," with no custom retrieval logic. It reported a roughly 70–80% drop in token usage from sending only summarized, relevant memory. — [Mem0 case study](https://mem0.ai/blog/how-sunflower-scaled-personalized-recovery-support-to-80-000-users-with-mem0)
- **Study Dojo (Mem0), edtech.** It struggled to build memory at scale and integrated Mem0 in less than a day. — [SiliconIndia profile of Mem0 CEO](https://www.siliconindia.com/mem0)
- **Scira (Supermemory, vendor claim).** Scira is an open-source Perplexity alternative that switched from Mem0. Supermemory reports:
  - usage grew ~32% after the memory feature launched;
  - 10 customers signed up because of memory;
  - mean retrieval latency was 37.4% lower than Mem0's.
  - — [Supermemory: Why Scira switched](https://supermemory.ai/case-studies/why-scira-ai-switched); [Supermemory case studies](https://supermemory.ai/case-studies)
  - Supermemory also published "Scira memory migration evaluation lessons." Its content was not retrieved. — [Supermemory blog](https://supermemory.ai/blog/scira-memory-migration-evaluation-lessons/)
- **Flow (Supermemory, vendor claim).** A note-taking app. Supermemory says the continuity from memory drove retention to 40%. — [Supermemory case study](https://supermemory.ai/case-studies/the-wow-factor-of-memory-how-flow-used-supermemory-to-build-smarter-stickier-products)
- **Chatarmin (Supermemory, vendor claim).** It went "memory-only," and average AI response time fell from 40s to 12s. — [Supermemory case studies](https://supermemory.ai/case-studies)
- **Adapta (Supermemory, vendor claim).** Described as an AI workspace scaled to 100,000+ companies. — [Supermemory case study](https://supermemory.ai/case-studies/adapta-scaling-conversations)
- Supermemory also markets a **customer-experience** use-case page, aimed at support agents. — [Supermemory use cases](https://supermemory.ai/use-cases/customer-experience)

**Sales, research and recommendation agents (Letta)**
- **11x.** It built its "Alice Deep Research Agent" on Letta in 72 hours, querying a Pinecone knowledge base. Its Head of Growth cited development speed as the reason for choosing Letta. — [Letta case study: 11x](https://www.letta.com/case-studies/11x/)
- **Bilt.** It built a recommendation system of per-user agents that learn about users over time. It uses Anthropic's batch capability to write memory blocks cheaply. A Bilt engineer says one memory-block update can change the behaviour of hundreds of thousands of agents. An aggregator says "over a million" agents, which is Bilt's own claim and unverified. — [Letta case study: Bilt](https://www.letta.com/case-studies/bilt/); [casestudies.com](https://www.casestudies.com/company/letta/case-study/how-bilt-built-a-million-agent-recommendation-system-with-letta)
- Letta also lists **Kognitos** and **Hunt Club**. — [Letta case studies](https://www.letta.com/case-studies/)

**Enterprise and regulated-adjacent (Zep)**
- **Athena Intelligence** builds agents for "high-stakes decision-making across finance, healthcare, and enterprise." The cached page showed no metrics. — [Zep case study](https://www.getzep.com/case-studies/athena-intelligence)
- **FlockX** has a case study ("Enabling Real-World Connections through Context Engineering"); content was not retrieved. — [Zep customers](https://www.getzep.com/customers/flockx)
- **451 Research (10 Apr 2026)**, reprinted by Zep:
  - Zep's Fortune 500 customer base is growing quickly.
  - Enterprise features include attribute-based access control (ABAC), ontology controls and flexible deployment.
  - S&P Global Market Intelligence is quoted saying Zep "could become a de facto partner" in this layer of the enterprise agent stack.
  - — [451 Research reprint (PDF)](https://www.getzep.com/downloads/451Research_Reprint_ZepSoftware_10APR2026.pdf)
- Zep pitches memory as a graph built from **chat, CRM, support tickets, billing, documents and app events**, with sub-200ms retrieval (vendor claim). That is a business-data context pitch, not a chat-memory one. — [Zep agent memory](https://www.getzep.com/product/agent-memory)

**SaaS vendors selling agents to enterprises (compliance as a pass-through)**
- Mem0 publishes SEO and FAQ content aimed at this buyer, for example "Our enterprise deal stalled because the prospect asked if our AI memory layer is SOC 2 certified," "How to Pass Fortune 500 Security Reviews with an Enterprise AI Memory Layer," and "AI Memory for Regulated Workloads: What Will Satisfy an Infosec Review?" — [Mem0 guide FAQ](https://guide.mem0.ai/faq/our-enterprise-deal-stalled-because-the-prospect-asked-if-our-ai-memory-layer-is-soc-2-certified-and-fea30c); [Mem0 Fortune 500 guide](https://mem0.ai/guide/how-to-pass-fortune-500-security-reviews-ai-memory-layer); [Mem0 regulated workloads guide](https://mem0.ai/guide/ai-memory-regulated-workloads-infosec-review)

**Enterprises building internal agents (hyperscaler-native memory is the default)**
- **AWS Bedrock AgentCore Memory** can be used with the AWS SDK or any popular framework, including Strands Agents. AWS ships a Strands session-manager integration. — [AWS AgentCore docs: Strands memory](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/strands-sdk-memory.html)
- AgentCore Memory added **direct ingestion to long-term memory** (Sept 2026 announcement). — [AWS What's New](https://aws.amazon.com/about-aws/whats-new/2026/09/agentcore-memory-direct-ingest)
- **Google Vertex AI Agent Engine Sessions and Memory Bank** went GA under a 16 Dec 2025 release-notes heading, and billing started 28 Jan 2026. — [Vertex AI Agent Builder release notes](https://docs.cloud.google.com/agent-builder/release-notes); [G-gen pricing-change note (JP)](https://support.g-gen.co.jp/hc/ja/articles/53422468115993--2025-12-17-Vertex-AI-Agent-Engine%E3%81%AE%E6%96%99%E9%87%91%E5%A4%89%E5%8B%95)

**Agent platforms and frameworks (partners more than buyers)**
- **Mem0 and AWS** announced a partnership on 19 May 2025 (older) to integrate Mem0 into the Strands Agents SDK. — [Mem0 blog](https://mem0.ai/blog/aws-and-mem0-partner-to-bring-persistent-memory-to-next-gen-ai-agents-with-strands)
  - Sacra calls Mem0 the "exclusive memory provider" for Strands but not for all of AgentCore. This is not confirmed by AWS. — [Sacra](https://sacra.com/chat/h/450f932a-e162-43ed-be21-bf610836f834/)
- **Zep and Amazon Neptune** integrated for long-term memory (Sept 2025, older). — [AWS What's New](https://aws.amazon.com/about-aws/whats-new/2025/09/aws-neptune-zep-integration-long-term-memory-genai)

**Market framing**
- Bessemer's "AI Infrastructure Roadmap: Five Frontiers for 2026" (dated about 11 Apr 2026 by secondary sources) makes "harness" infrastructure (memory, context management, evaluation and observability) its first frontier. Secondary summaries say memory and context are becoming their own categories rather than side features. The primary text was not read. — [Bessemer Atlas](https://www.bvp.com/atlas/ai-infrastructure-roadmap-five-frontiers-for-2026); [Next Big Teng summary](https://nextbigteng.substack.com/p/ai-infrastructure-roadmap-five-frontiers-for-2026)

### Inferences
- **Budget and urgency, ranked for 2026 (interpretation):**
  1. **SaaS companies and agent builders selling into enterprises.** They have budget and their own customers' security reviews create urgency. Their pain is passing review, proving what the agent "knows," and deleting it on request. Mem0's content strategy shows this pain is common enough to target.
  2. **AI-native consumer and prosumer apps** (companions, tutoring, recovery, search). They have proven urgency (retention, tokens) and fast buying, but low price tolerance. They want *automatic* capture. Human approval is friction for them, so they are a poor fit for Cognitum's approval-first design.
  3. **Enterprises building internal agents.** They have large budgets but default to AgentCore or Vertex memory bundled with their cloud. A small vendor wins here only through a partner or a differentiated governance feature.
  4. **Agent platforms and frameworks.** These are integration partners, not revenue, and are mostly locked up by Mem0, Zep and the hyperscalers' own products.
  5. **Regulated industries.** Governance is a natural fit, but the slowest sales cycle, and no public case study yet shows them buying memory *as* a governance product.
- **Cognitum's most coherent B2B wedge** is "governed team knowledge for agents" rather than "personalization memory for apps." The buyer is a company deploying internal or customer-facing agents that must only use approved facts and skills, with audit. That matches Zep's move toward business-data context and ABAC, and steps away from the Mem0 and Supermemory consumer-app base.
- Most published case studies stress **one-day integration** and **token savings**. Any Cognitum API pitch will be compared on those two axes even if governance is the hook.

### Gaps
- None of these case studies gives contract values, ARR or seat counts for customers. Volumes are limited to end-user counts (Sunflower 80k+; Adapta 100k+ companies; Bilt "hundreds of thousands" of agents).
- No independent (non-vendor) memory-API customer case study was found.
- One search summary said Letta announced on 16 Mar 2026 that it would sunset much of its server-side memory architecture to focus on a coding-agent harness. The originating source could not be identified, so it is unverified (it is consistent with the repo pointing to letta-code, per prior notes).
- No public case study of a bank, insurer or health provider buying a third-party memory API was found.

---

## Q2. How developers and companies evaluate memory APIs

### Takeaway
No published RFP or evaluation framework for memory APIs was found. In practice, evaluation shows up in vendors' own case studies and comparison pages on six axes:
- time-to-integrate (hours to days);
- token or cost reduction;
- retrieval latency (sub-200ms to sub-2s claims);
- benchmark accuracy (LongMemEval, LoCoMo; disputed, see prior notes);
- framework and SDK compatibility;
- security posture and deployment options (SOC 2, HIPAA BAA, BYOC, self-host continuity).

Enterprise deals hinge on the last one.

### Cited Findings
- **Integration speed** is the most repeated proof point. Sunflower took "one day" ([Mem0](https://mem0.ai/blog/how-sunflower-scaled-personalized-recovery-support-to-80-000-users-with-mem0)), Study Dojo "less than a day" ([SiliconIndia](https://www.siliconindia.com/mem0)), and 11x built a deep-research agent in 72 hours ([Letta](https://www.letta.com/case-studies/11x/)).
- **Cost and tokens.**
  - Sunflower reported a ~70–80% token reduction. — [Mem0](https://mem0.ai/blog/how-sunflower-scaled-personalized-recovery-support-to-80-000-users-with-mem0)
  - Bilt uses batch inference to cut memory-write cost. — [Letta](https://www.letta.com/case-studies/bilt/)
  - A GroqCloud customer story claims Mem0 combines high accuracy, sub-2-second latency and "minimal token use" (vendor or partner claim). — [Groq](https://groq.com/customer-stories/mem0-redefines-ai-memory-with-real-time-performance-on-groqcloud)
- **Latency claims (all vendor):** Zep sub-200ms retrieval ([Zep](https://www.getzep.com/product/agent-memory)); Scira's 37.4% lower mean retrieval latency than Mem0 ([Supermemory](https://supermemory.ai/case-studies/why-scira-ai-switched)); Chatarmin's 40s→12s response time ([Supermemory](https://supermemory.ai/case-studies)).
- **Retrieval quality is a component choice.** Mem0 moved production rerank traffic to ZeroEntropy's zerank-1 ([ZeroEntropy](https://www.zeroentropy.dev/articles/mem0-improves-memory-retrieval-accuracy-with-zeroentropy/)). Mem0 Platform runs on turbopuffer after starting on pgvector on AWS Aurora ([turbopuffer](https://turbopuffer.com/customers/mem0)).
- **Framework and version compatibility is a real filter.**
  - The Vercel AI SDK has no built-in long-term memory, and each vendor ships its own provider. — [AI SDK memory docs](https://ai-sdk.dev/docs/agents/memory)
  - Zep's package requires AI SDK v6 and the Zep v4 SDK and does not work with v5. — [Zep help: Vercel AI memory](https://help.getzep.com/vercel-ai-memory)
  - Supermemory's guide notes that enabling both of Zep's persistence paths writes every turn twice (competitor claim). — [Supermemory guide](https://supermemory.ai/guides/vercel-ai-sdk-persistent-memory/)
- **Self-host continuity matters.**
  - Mem0 targets teams leaving Zep's deprecated Community Edition. — [Mem0 migration guide](https://mem0.ai/guide/migrating-from-zep-to-mem0-enterprise-agent-memory)
  - A review says self-hosting Zep's Graphiti "is a real project, not a config flag." — [Activepieces](https://www.activepieces.com/blog/zep-ai-pricing-in-2026-plans-and-what-you-pay)
- **Security review is the enterprise gate.** Mem0's guide titles include "Security-Auditable AI Memory: Why Compliance Teams Block Tools and How Mem0 Passes Scrutiny" and "Enterprise AI Memory Options That Stand Up to Security Review." — [Mem0 guide](https://mem0.ai/guide/security-auditable-ai-memory-compliance-teams); [Mem0 guide](https://mem0.ai/guide/enterprise-ai-memory-security-review-options)
- **Skeptical evaluator view:** Atlan argues that neither Zep nor Mem0 solves enterprise *data* context (governed business definitions, lineage). — [Atlan: Zep vs Mem0](https://atlan.com/know/zep-vs-mem0/)
- **Protocol support is now a listing attribute.** AWS Marketplace AI agent and tool listings show whether a product supports MCP or A2A. — [AWS APN blog](https://aws.amazon.com/blogs/apn/aws-partner-guide-to-ai-agents-and-tools-in-aws-marketplace)

### Inferences
- A credible Cognitum API evaluation kit should lead with:
  1. a 15-minute MCP or HTTP quickstart, plus Vercel AI SDK, LangGraph and OpenAI Agents SDK snippets;
  2. a token-savings and latency report on a public dataset;
  3. a **governance demo** that is unique to Cognitum: an approval queue, an audit trail, "show me why the agent believed X," privacy review and deletion proof;
  4. a security pack (data flow diagram, subprocessors, DPA, NDPA and GDPR posture).
- Benchmark wars (LongMemEval and LoCoMo, covered in prior notes) are a crowded and disputed arena. Cognitum can instead define its own evaluation: share of agent answers grounded in *approved* memories, time-to-approve, and rate of stale or contradicted memories caught. This is an inference, and no source proposes these metrics.

### Gaps
- No published enterprise RFP, analyst rubric (Gartner or Forrester) or buyer survey for memory APIs was found.
- No independent latency or cost benchmark across vendors was found this session. All figures are vendor-reported.

---

## Q3. Pricing models for infra and memory APIs in 2026, and margins

### Takeaway
2026 infra pricing has converged on **free tier → cheap flat "builder" plan → usage plan with a monthly minimum → enterprise minimum or committed contract**.
- Pinecone shows the pattern most clearly: free, a $20 Builder plan, a $50 Standard minimum and a $500 Enterprise minimum.
- Hyperscaler memory is metered **per stored record and per retrieval**. AWS AgentCore long-term memory is ~$0.75 per 1,000 records/month with built-in extraction, ~$0.25 with self-managed extraction, and $0.50 per 1,000 retrievals. Those rates are the price floor any memory API is compared against.
- Memory startups pulled up-market in 2026: Zep removed its $25 tier, and Mem0 reportedly moved to Free + Custom.

Memory extraction needs LLM calls, so pricing must pass that cost through. AWS charges roughly 3× more per record when it runs the extraction itself.

### Cited Findings
**Pinecone (vector DB benchmark)**
- Standard has a **$50/month minimum** and Enterprise **$500/month**. Usage counts toward the minimum, and anything above it is billed pay-as-you-go. — [Pinecone pricing](https://www.pinecone.io/pricing/)
- Worked example in the docs: $20 of usage in a month is still billed $50. — [Pinecone docs: understanding cost](https://docs.pinecone.io/guides/manage-cost/understanding-cost)
- A **$20 flat-rate Builder plan** now sits between the free Starter and Standard plans (reported Nov 2026). — [Markaicode, Nov 2026](https://markaicode.com/pricing/pinecone-pricing/); [Pinecone docs](https://docs.pinecone.io/guides/manage-cost/understanding-cost)
- The Standard trial gives $300 of credits over 21 days and is unavailable to orgs already on a paid plan. — [Pinecone docs: Standard trial](https://docs.pinecone.io/guides/organizations/manage-billing/standard-trial.md)
- Conflict: an Orb pricing page describes Standard with no platform fee or minimum. That appears outdated or to refer to hosted-model token rates. — [Orb pricing atlas](https://www.withorb.com/pricing-atlas/pinecone)
- Pinecone is also sold through the **Microsoft (Azure) Marketplace** as SaaS. — [Microsoft Marketplace listing](https://marketplace.microsoft.com/product/saas/pineconesystemsinc1688761585469.pineconesaas)

**AWS Bedrock AgentCore Memory (hyperscaler benchmark; rates via secondary sources)**
- **Long-term storage:** ~$0.75 per 1,000 records/month with built-in strategies and ~$0.25 per 1,000 with override or self-managed strategies.
- **Retrieval:** $0.50 per 1,000.
- The same rates appeared in VentureBeat's launch coverage (2025, older).
- — [AWS AgentCore pricing](https://aws.amazon.com/bedrock/agentcore/pricing/); [Techloy breakdown](https://www.techloy.com/amazon-bedrock-agentcore-pricing-what-the-components-cost-to-run/); [VentureBeat launch](https://venturebeat.com/ai/aws-unveils-bedrock-agentcore-a-new-platform-for-building-enterprise-ai-agents-with-open-source-frameworks-and-tools)
- **Short-term memory** moved from a flat ~$0.25 per 1,000 events to **usage-based pricing in October 2026**. Secondary sources say effective 6 Oct and announced 12 Oct; the dates are inconsistent. The new rates are reported as $1.00/GB ingested, $0.20/GB retrieved and $0.10/GB-month stored, with each event billed at a minimum of 12 KB and a maximum of 64 KB. — [AWS AgentCore release notes](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/release-notes.md); [AWS Builder Center cost breakdown](https://builder.aws.com/content/3JpfQcT4rM40BW7AdJTPshIv5Ht/building-ai-agents-on-amazon-bedrock-agentcore-the-real-bill-component-by-component)

**Google Vertex AI Memory Bank**
- GA in Dec 2025; usage billing began 28 Jan 2026. Unit rates were not retrieved. — [Vertex release notes](https://docs.cloud.google.com/agent-builder/release-notes); [G-gen](https://support.g-gen.co.jp/hc/ja/articles/53422468115993--2025-12-17-Vertex-AI-Agent-Engine%E3%81%AE%E6%96%99%E9%87%91%E5%A4%89%E5%8B%95)

**Memory startups (detail in prior notes; summarized only)**
- **Supermemory:** credit-based tiers (Free $5 credits; Pro ~$20; Max $100; Scale $399/mo) with overages of $0.01 per 1K tokens and $0.10 per 1K queries. — [Supermemory pricing](https://supermemory.ai/pricing)
- **Zep:** paid plans from $125/mo ($104/mo annual), annual-only; the $25 Flex tier was removed. — [Zep pricing](https://getzep.com/pricing); [Ry Walker](https://rywalker.com/research/zep)
- **Mem0:** reportedly moved to Free + Custom around Nov 2026 (single tracker source, unverified). — [PricingSaaS 2026W45](https://pricingsaas.com/companies/mem0/diffs/2026W45)
- **Mem0 subsidized model calls for new users:** "for your first 30 days, Mem0 pays for the model calls." — [Mem0 docs pricing](https://docs.mem0.ai/platform/pricing)

**Adjacent API business (ElevenLabs)**
- Creator plans start at $22/month. Enterprise pricing is custom and based on usage volume. — [Value Add VC](https://valueaddvc.com/blog/how-does-elevenlabs-make-money-api-enterprise-voice-agents-and-the-business-model-breakdown)

### Inferences
- **Price anchor (calculation from the AgentCore rates above, not a quoted figure):** 100,000 stored long-term memories with built-in extraction cost about $75/month on AWS, and 1M retrievals about $500. A generic memory API cannot charge far above hyperscaler storage-plus-retrieval rates for the same workload. Cognitum should **price the governance layer** (approval workflows, audit log retention, privacy review, skill-outcome weighting, seats for reviewers) rather than raw memory operations.
- **Suggested structure for Cognitum's API (interpretation):**
  - a free developer tier capped on approved memories and retrievals;
  - a low flat "Builder" tier, Pinecone-style, at around $20–29;
  - a **Team API tier with a monthly minimum** in the $99–249 range, bundling the approval queue, audit export and SSO later;
  - an **Enterprise floor**, as Pinecone sets at $500/mo, plus annual commits, NDPA/GDPR DPAs and optional region pinning;
  - usage metered on *stored approved memories* plus *retrievals*, with LLM-extraction or summarization calls either BYO-key or passed through at cost plus margin.
- **Margin risk:** every capture, summarization or privacy-review pass is an LLM call. AWS's 3× record-price gap between built-in and self-managed extraction ($0.75 vs $0.25) roughly prices that cost. Cognitum's human-approval design is a margin advantage, because fewer, curated memories mean fewer embeddings, less storage and smaller retrieval payloads. It should market "fewer, better memories" as lower total token cost, echoing Sunflower's 70–80% token claim.
- The 2026 pull up-market (Zep removing $25, Mem0 to Free + Custom) suggests self-serve memory API revenue alone did not sustain these vendors. The money is in custom contracts.

### Gaps
- Upstash and Neon 2026 pricing were not researched (search budget). Their usage-based plans, such as per-request and scale-to-zero, would be useful extra benchmarks.
- No vendor discloses gross margins for memory APIs. Whether LLM extraction costs compress margins could not be quantified.
- Vertex Memory Bank unit rates were not retrieved.

---

## Q4. Distribution: frameworks, cloud marketplaces, partner programs

### Takeaway
Memory APIs are distributed mainly through:
1. **framework provider packages** (Vercel AI SDK, LangChain and LangGraph, OpenAI Agents SDK, Mastra, CrewAI, ADK), where every leading vendor maintains its own adapter;
2. **hyperscaler co-marketing**: Mem0 with AWS Strands, Zep with Amazon Neptune, and AWS blogs showing Mem0 on ElastiCache and Neptune;
3. **the AWS Marketplace "AI Agents & Tools" category** (launched July 2025), where API-based SaaS listings qualify for the SaaS co-sell benefit and small memory vendors are already listed;
4. **"customer of" stories from infra vendors** (Groq, turbopuffer, ZeroEntropy) that market the memory vendor for free.

### Cited Findings
- **Vercel AI SDK packages:**
  - `@mem0/vercel-ai-provider` (wraps the model and adds `addMemories` and `retrieveMemories` helpers)
  - `@supermemory/tools/ai-sdk`
  - `@letta-ai/vercel-ai-sdk-provider`
  - `@getzep/zep-vercel-ai`
  - The AI SDK docs list Mem0 and Supermemory as community providers. — [AI SDK memory docs](https://ai-sdk.dev/docs/agents/memory); [AI SDK community provider: Mem0](https://ai-sdk.dev/providers/community-providers/mem0); [AI SDK community provider: Supermemory](https://ai-sdk.dev/providers/community-providers/supermemory.md); [npm @mem0/vercel-ai-provider](https://npmjs.com/package/%40mem0%2Fvercel-ai-provider)
- **Supermemory's integration surface** (prior notes): Vercel AI SDK, LangChain, LangGraph, OpenAI Agents SDK, Mastra, Agno, Claude Memory Tool and n8n, plus plugins for Claude Code, Cursor and Codex. — [GitHub supermemoryai/supermemory](https://github.com/supermemoryai/supermemory)
- **Google ADK and Vertex Memory Bank:** Memory Bank integrates natively with ADK. For LangGraph or CrewAI, you wrap Memory Bank in tools and callbacks. — [Vertex Memory Bank overview](https://cloud.google.com/vertex-ai/generative-ai/docs/agent-engine/memory-bank/overview)
- **AWS and Mem0:**
  - The partnership was announced 19 May 2025 (older). — [Mem0 blog](https://mem0.ai/blog/aws-and-mem0-partner-to-bring-persistent-memory-to-next-gen-ai-agents-with-strands)
  - AWS Database Blog reference architecture: Mem0 OSS with Amazon ElastiCache for Valkey and Neptune Analytics, with a managed option of Mem0 Platform *or* AgentCore Memory. — [AWS Database Blog](https://aws.amazon.com/blogs/database/build-persistent-memory-for-agentic-ai-applications-with-mem0-open-source-amazon-elasticache-for-valkey-and-amazon-neptune-analytics)
  - AWS China blog on Mem0 and enterprise AI. — [AWS China blog](https://aws.amazon.com/cn/blogs/china/complementary-strengths-mem0-memory-framework-and-amazon-cloud-technologys-enterprise-level-ai-practices)
  - Community AWS Builder Center tutorials pair AgentCore, Strands and Mem0. — [AWS Builder Center](https://builder.aws.com/content/3FTjylst0EDoQakXIVcwUPNiFAt/building-persistent-memory-multi-agent-ai-with-amazon-bedrock-agentcore-mem0)
- **AWS and Zep:** Amazon Neptune integrated with Zep for long-term memory (Sept 2025, older). — [AWS What's New](https://aws.amazon.com/about-aws/whats-new/2025/09/aws-neptune-zep-integration-long-term-memory-genai)
- **AWS Marketplace "AI Agents & Tools":**
  - The category launched in July 2025. — [AWS What's New](https://aws.amazon.com/about-aws/whats-new/2025/07/ai-agents-tools-aws-marketplace)
  - API-based delivery is eligible for the **SaaS Co-Sell Benefit**, which gives the AWS field incentives to co-sell. Partners must validate architecture details. — [AWS APN blog: partner guide](https://aws.amazon.com/blogs/apn/aws-partner-guide-to-ai-agents-and-tools-in-aws-marketplace)
  - Listings show MCP and A2A support. Select agents run on AgentCore Runtime, and API tools connect via AgentCore Gateway. — same source
  - Memory vendors already listed include **Memori Labs** ("production-grade memory infrastructure," citing Bessemer's harness thesis) and **MemVerge** (enterprise AI memory with professional services). — [AWS Marketplace AI Agents & Tools](https://aws.amazon.com/marketplace/solutions/ai-agents-and-tools)
  - AWS Marketplace later added solutions-based offers and an "Agent Mode." — [Constellation Research](https://www.constellationr.com/blog-news/insights/aws-marketplace-adds-solutions-based-offers-agent-mode)
- **Infra-partner "customer stories" as distribution:** Groq ([Groq](https://groq.com/customer-stories/mem0-redefines-ai-memory-with-real-time-performance-on-groqcloud)), turbopuffer ([turbopuffer](https://turbopuffer.com/customers/mem0)) and ZeroEntropy ([ZeroEntropy](https://www.zeroentropy.dev/articles/mem0-improves-memory-retrieval-accuracy-with-zeroentropy/)) all publish Mem0 stories.
- **Analyst coverage as enterprise distribution:** Zep distributes a 451 Research (S&P Global) reprint. — [451 reprint](https://www.getzep.com/downloads/451Research_Reprint_ZepSoftware_10APR2026.pdf)

### Inferences
- **Order of distribution bets for a small team (interpretation):**
  1. Ship **MCP plus OpenAPI first**, then thin adapters for the **Vercel AI SDK** (community provider listing), **LangGraph** store, **OpenAI Agents SDK** and **Claude Agent SDK** memory tool. Each is a docs page or package that compounds search and agent-discovery traffic.
  2. Earn "customer of" stories from the infra Cognitum already uses (model, vector DB, hosting providers). They are free, credible distribution.
  3. List on **AWS Marketplace AI Agents & Tools** as an API-based SaaS listing once there is a paying customer and a security pack. Co-sell needs architecture validation, and the payoff is procurement convenience for enterprises that draw down AWS commits.
- The hyperscalers both partner with and compete against memory startups. AWS promotes Mem0 and Zep and also sells AgentCore Memory. The partnerships that stick are ones that pull the hyperscaler's own database or compute (Mem0 → ElastiCache and Neptune; Zep → Neptune). Cognitum's pitch to a cloud partner should name which of the partner's services it consumes.
- Framework "exclusive" slots are mostly taken (Mem0 for Strands, Memory Bank for ADK). Cognitum should not chase a default-provider slot. It should aim for a **"governance/approval" niche listing** inside existing memory docs pages.

### Gaps
- Startup and partner programs (AWS Activate, ISV Accelerate, Google for Startups Cloud, Microsoft for Startups, Anthropic and OpenAI partner or startup programs, Claude Partner Network) were not researched (search budget).
- **AWS Marketplace seller eligibility for a Nigeria-domiciled entity was not checked.** This could require a US, UK or EU entity and must be verified before planning around Marketplace.
- No system-integrator channel (Accenture, Andela, local SIs) evidence for memory APIs was found.
- LangChain/LangGraph, CrewAI, Mastra and OpenAI Agents SDK memory-provider pages were not checked individually.

---

## Q5. Enterprise requirements, and the minimum to win first mid-market API customers

### Takeaway
The three funded memory vendors converge on a common enterprise checklist:
- **SOC 2** (Type II for Zep and Supermemory; Type I with Type II in progress for Mem0);
- **HIPAA BAA**;
- **GDPR**;
- **BYOC/VPC or on-prem/air-gapped deployment**;
- access controls (Zep's ABAC);
- BYOK encryption.

Mem0's marketing shows deals stall on the SOC 2 question alone. For Nigerian buyers, the **NDPA plus the GAID** (in force 19 Sept 2025) govern cross-border transfers, through adequacy or a Commission-approved transfer instrument. That makes region choice and a clear transfer basis part of the minimum kit.

### Cited Findings
- **Mem0:**
  - SOC 2 Type I and HIPAA-ready, with a SOC 2 Type II audit under way. — [Mem0 security](https://mem0.ai/security)
  - Its enterprise page lists SOC 2 Type I, HIPAA/BAA and BYOK as current, and SOC 2 Type II and GDPR as "in progress." — [Mem0 enterprise](https://mem0.ai/enterprise)
  - Deployment options: Helm and Terraform on Kubernetes, air-gapped, and BYOC (AWS first, Azure supported). — [Mem0 enterprise](https://mem0.ai/enterprise)
- **Zep:** SOC 2 Type II certified, offers HIPAA BAAs, and its BYOC deploys inside the customer's VPC. — [Zep security](https://www.getzep.com/security); [Zep enterprise](https://getzep.com/enterprise). It has ABAC, ontology controls and flexible deployment. — [451 reprint](https://www.getzep.com/downloads/451Research_Reprint_ZepSoftware_10APR2026.pdf)
- **Supermemory:** SOC 2 Type II, typically on Scale and above; HIPAA BAA; GDPR; Enterprise adds managed on-prem and dedicated options. BYOC is not mentioned. — [Supermemory security docs](https://supermemory.ai/docs/overview/security.md)
- **The SOC 2 question stalls deals.** Mem0 FAQ title: "Our enterprise deal stalled because the prospect asked if our AI memory layer is SOC 2 certified." — [Mem0 guide](https://guide.mem0.ai/faq/our-enterprise-deal-stalled-because-the-prospect-asked-if-our-ai-memory-layer-is-soc-2-certified-and-fea30c)
- **Nigeria NDPA and GAID:**
  - The GAID was issued 20 Mar 2025 under s.61 of the NDP Act and entered into force 19 Sept 2025 (older, still current law). Article 45 and Schedule 5 cover cross-border transfers: adequacy decisions, Commission-approved Cross-Border Data Transfer Instruments (CBDTI), or other lawful bases under ss.41–43. — [NDPC GAID text (PDF)](https://ndpc.gov.ng/wp-content/uploads/2025/07/NDP-ACT-GAID-2025-MARCH-20TH.pdf); [IAPP](https://iapp.org/news/a/from-principles-to-practice-operationalizing-nigerias-data-protection-act-through-the-gaid); [DLA Piper Privacy Matters](https://privacymatters.dlapiper.com/2025/06/nigeria-ndpc-issues-gaid-key-compliance-insights/); [Digital Policy Alert](https://digitalpolicyalert.org/event/33614-data-protection-commissions-general-application-and-implementation-directive-including-cross-border-data-transfer-regulation-ndpcndp-act-gaid012025-enters-into-force)
  - Commentaries differ in tone. One calls it a restrictive framework premised on data not leaving Nigeria without adequate safeguards. Another says the NDPA imposes no general prohibition on transfers. The search summary did not make clear which source said which. — [Legal500](https://www.legal500.com/developments/thought-leadership/cross-border-data-transfers-an-overview-of-legal-requirements-and-compliance-mechanisms-in-nigeria/); [Chambers: data localisation myth vs reality](https://chambers.com/articles/data-localisation-in-nigeria-separating-myth-from-reality)
  - One analysis warns of stricter vendor due diligence and possible localisation where adequacy or CBDTI approval is missing. — [KPMG Nigeria GAID review (PDF)](https://assets.kpmg.com/content/dam/kpmg/ng/pdf/2025/05/Review%20of%20the%20NDPA%20General%20Application%20and%20Implementation%20Directive%20(GAID)%202025.pdf); [Forvis Mazars](https://www.forvismazars.com/ng/en/insights/local-publications/local-insights/building-digital-trust-giad-2025-in-focus)
  - The National Cloud Computing Policy (2019, older) mainly affects *government* cloud use ("Cloud First" for government institutions). — [Chambers](https://chambers.com/articles/data-localisation-in-nigeria-separating-myth-from-reality)
  - DLA Piper's Nigeria country page is a general reference. — [DLA Piper Data Protection: Nigeria](https://www.dlapiperdataprotection.com/?c=NG&t=law)
- **Sector rules creating AI urgency in Nigerian finance:** in March 2026 the CBN issued updated AML standards requiring banks, fintechs and mobile money operators to deploy automated monitoring with ML-based risk detection, with an 18–24-month compliance window. — [Techpoint Africa](https://techpoint.africa/guide/nigeria-bank-fraud-ai-deepfake-identity/)

### Inferences
- **Minimum viable enterprise kit for the first mid-market API customers (interpretation):**
  1. A public **trust page**: architecture, subprocessors, encryption at rest and in transit, data retention and deletion SLAs, incident contact.
  2. A **DPA template** covering GDPR and NDPA, with a stated GAID transfer basis for any processing outside Nigeria.
  3. **SOC 2 Type I** started through a compliance-automation platform, with Type II as a roadmap item. Mem0 sold enterprise deals while still Type I and "HIPAA-ready."
  4. **Per-tenant isolation** and BYOK on the roadmap.
  5. SSO for the dashboard.
  6. A written **uptime SLA** for paid tiers.
  7. Cognitum's built-in **audit log, approval and privacy-review features as compliance evidence**. A governed-memory vendor can turn its product into part of the customer's own compliance story, which Mem0, Zep and Supermemory sell only as infrastructure controls.
- BYOC/VPC, HIPAA BAA and ISO 27001 are **enterprise-tier** items (Zep and Mem0 offer them), not first-customer blockers for mid-market SaaS or African fintech startups. That is an inference; no source gives a "minimum."
- For Nigerian regulated buyers, offering **in-country or "approved-region" hosting plus a GAID transfer basis** is likely a stronger differentiator than SOC 2 against US vendors. This is inferred from the GAID transfer regime. No source confirms buyers demand it.

### Gaps
- SSO/SCIM and SLA norms (uptime percentages, credits) for memory APIs were not found.
- No source states what a *minimum* compliance set is for first mid-market deals. The kit above is an inference.
- Whether NDPC has issued any adequacy decisions (for example for the EU, UK or US) was not determined.
- ISO 27001 status for Mem0, Zep and Supermemory was not found.

---

## Q6. African B2B opportunities: fintechs, banks, telcos and BPOs building AI agents

### Takeaway
There is public evidence of **AI urgency** in Nigerian finance: the CBN's 2026 AML automation standard, a TechCabal framing of a CBN AI mandate for banks, and fraud and customer-service automation as the top fintech AI uses. Telcos run AI programmes too: MTN bots, and Airtel's AI deal with Xtelify. But there is **no public evidence that Moniepoint, Flutterwave, Paystack, Kuda, Interswitch or Andela buy third-party agent-memory infrastructure**. Large players buy from group affiliates or global vendors (Airtel→Xtelify, MTN→Microsoft) or build in-house. The most reachable near-term buyers are **local AI-agent startups selling into banks**, such as Grace AI Lab, and **AI-native fintechs**, such as Rex Africa's AI agent "Rex Atlas."

### Cited Findings
- **CBN framing:** TechCabal headlined "Why Grace AI Lab launched right as CBN mandates AI for every Nigerian bank" (24 Mar 2026). — [TechCabal](https://techcabal.com/2026/03/24/grace-ai-lab/)
- **CBN AML standards (Mar 2026):** automated monitoring with ML risk detection required of banks, fintechs and MMOs, with an 18–24-month window. — [Techpoint Africa](https://techpoint.africa/guide/nigeria-bank-fraud-ai-deepfake-identity/)
- **Grace AI Lab** (Lagos) builds multiple specialized AI agents for banking tasks: customer enquiries, transaction disputes, card services and loan requests. It is reportedly in talks with tier-one banks (unnamed) and currently works with hospitality clients in Lagos. — [TechCabal](https://techcabal.com/2026/03/24/grace-ai-lab/); [BusinessDay](https://businessday.ng/technology/article/grace-ai-lab-enters-banking-market-with-automation-and-compliance-tools/)
- **Rex Africa** launched an AI-native bank in late Oct 2026 with an AI financial agent, "Rex Atlas," that reads transaction history and offers conversational guidance. WeeTracker is sceptical ("has a lot to prove"). — [AllAfrica](https://allafrica.com/stories/202611120345.html); [WeeTracker, 9 Nov 2026](https://weetracker.com/2026/11/09/rex-africa-ai-native-bank-nigeria-fintech-headwinds/)
- **Fintech AI adoption:** a CBN report, as summarized in search results, found 87.5% of surveyed companies use AI for fraud detection, ~62.5% of fintechs for customer-service automation and 37.5% for credit scoring. The exact citing page was not confirmed; it most likely comes from [Techpoint: how Nigerian fintechs use AI](https://techpoint.africa/news/how-nigerian-fintechs-use-ai/).
- **Moniepoint:**
  - It launched "M" (Oct 2025, older), described as Nigeria's first informal-economy AI chatbot. It provides business insights, not customer support. — [Nairametrics](https://nairametrics.com/2025/10/31/moniepoint-introduces-nigerias-first-informal-economy-ai-chatbot/); [Arise](https://www.arise.tv/moniepoint-launches-nigerias-first-informal-economy-ai-chatbot)
  - A Moniepoint job post for "Lead, Customer Support Quality Assessment & Knowledge Management" covers optimizing conversational AI and chatbots across WhatsApp and digital channels. The specific posting URL was not confirmed; it was found on Moniepoint's Greenhouse board. — [Moniepoint jobs (Greenhouse)](https://job-boards.eu.greenhouse.io/moniepoint)
  - 2026 coverage stresses a hybrid human-plus-technology support model for agency banking. — [Nairametrics, Apr 2026](https://nairametrics.com/2026/04/22/moniepoints-track-record-unique-service-model-redefining-nigerias-agency-banking-senior-vice-president-distribution-network-sales/); [Legit.ng](https://www.legit.ng/business-economy/industry/1706596-inside-moniepoints-playbook-how-trust-tech-human-support-transform-agency-banking/)
- **MTN Nigeria:** 13 bots replaced 200 SIM-registration workers, and its "AI for B2B" line offers GPU and AI infrastructure services to enterprises. — [BusinessDay](https://businessday.ng/technology/article/mtn-nigeria-leads-ai-rollout-as-13-bots-replace-200-sim-registration-workers/)
  - MTN and Microsoft plan a 2026 rollout of AI learning tools. — [Zawya](https://www.zawya.com/en/economy/africa/south-africa-mtn-microsoft-set-for-2026-rollout-of-ai-learning-tools-in-key-markets-fa318ptk)
  - MTN joined a $45M round in ODC, an AI telecoms startup, in Apr 2026. Six operators, including MTN and Airtel, formed a "G6" partnership on African-language AI models. — [Business A.M](https://businessamlive.com/africas-telcos-race-to-build-ai-for-local-languages/)
- **Airtel Africa** signed a multi-million-dollar deal with Xtelify, a Bharti Airtel subsidiary, to deploy AI across 14 markets (Aug 2025, older), aimed at churn and operations. — [Nairametrics](https://nairametrics.com/2025/08/04/airtel-africa-signs-multi-million-dollar-deal-with-xtelify-to-deploy-ai-across-14-markets/); [ITWeb Africa](https://itweb.africa/article/airtel-africa-taps-indian-tech-muscle-in-xtelify-ai-deal/KPNG878NlgYq4mwD)
- **Earlier context:** TechCabal on generative AI in Nigerian banking operations (Jul 2025, older; content not retrieved). — [TechCabal](https://techcabal.com/2025/07/24/generative-ai-in-nigerian-banks/)
- **Risk coverage:** "AI agents raising new risks for banks and fintechs in Nigeria." — [Technext24](https://technext24.com/bn7z)

### Inferences
- **Most reachable African B2B segment (interpretation):** Lagos and Nairobi **AI-agent startups and AI-native fintechs** (Grace AI Lab-type vendors, Rex Africa-type banks, BPO-automation startups). They are building multi-agent customer-service, dispute and loan workflows, must pass bank and CBN scrutiny, and are small enough to adopt a local vendor. Cognitum's governed memory gives them "approved policy and procedure memory" for agents, plus audit trails that support their bank customers' compliance. A Lagos team with NDPA-native hosting and DPAs has a home advantage here.
- **Large incumbents** (MTN, Airtel, tier-one banks, Moniepoint) are better approached later, through partners: their AI vendors, Microsoft or AWS partner channels, or SIs. Public evidence shows they buy from group affiliates and global platforms, or build in-house.
- **Use cases most likely to pay in Nigerian finance:** support and dispute agents on WhatsApp that must cite approved policies; agent-banking field-support knowledge (Moniepoint's hybrid model); and AML/fraud analyst copilots that must remember case decisions with audit. These are inferences from the cited deployments, not from buyer statements.

### Gaps
- No public 2026 AI-agent initiative or vendor-purchase evidence was found for **Flutterwave, Paystack, Kuda, Interswitch or Andela**. The only Interswitch hit was a SimbaPay remittance-chatbot headline. — [Developing Telecoms](https://developingtelecoms.com/component/tags/tag/interswitch.html)
- No BPO (for example Teleperformance Nigeria, Outsource Global) AI-agent evidence was gathered.
- A Visa 2026 study (88% of Nigerian consumers used AI for shopping; 34% trust AI checkout) appeared in search summaries, but its source page was not confirmed, so it is excluded from findings.
- No data on Nigerian enterprise AI budgets or the procurement process for foreign versus local SaaS was found.

---

## Q7. Sequencing lessons: running an end-user product alongside an API

### Takeaway
In 2026 the evidence runs one way: **memory companies dropped end-user and team products to focus on the API**. Supermemory killed its consumer app Nova and its Slack "Company Brain" in Sept 2026, Mem0 archived its consumer Chrome extension, and Letta and Zep repositioned. Outside memory, **ElevenLabs** shows a consumer and creator product feeding a developer API and then an enterprise motion. By mid-2026, enterprise was reportedly about half or more of ~$600M annualized revenue, and it hired an OpenAI enterprise-sales leader as its first CRO. Cognitum is sequencing in the *opposite* order (end-user → team → API). That avoids Supermemory's channel conflict only if the API sells **governance for others' agents**, not a competing team-memory app.

### Cited Findings
- **Supermemory** discontinued Nova (consumer) and Company Brain (Slack team product) on 9 Sept 2026, refunded users, and is "going all in on the memory API" (prior notes). — [Supermemory blog: an update](https://supermemory.ai/blog/an-update-to-supermemory/)
  - A third party said Company Brain had "hundreds of companies using it" a month before shutdown (prior notes; X post, not re-fetched). — [Hiten Shah on X](https://x.com/hnshah/status/2098492271427731783)
- **Mem0** archived the OpenMemory Chrome extension on 23 Mar 2026. — [GitHub mem0-chrome-extension](https://github.com/mem0ai/mem0-chrome-extension)
- **Zep** repositioned to "enterprise context layer" and removed its $25 tier. **Letta** shifted its centre of gravity to Letta Code (prior notes). — [GitHub getzep/zep](https://github.com/getzep/zep); [Ry Walker](https://rywalker.com/research/zep); [GitHub letta-ai/letta](https://github.com/letta-ai/letta)
- **ElevenLabs:**
  - Sacra estimates ~$600M annualized revenue by June 2026, up from $330M at end-2025, with $100M net new in Q1 2026. — [Sacra](https://sacra.com/research/elevenlabs)
  - CryptoBriefing reports enterprise at 55% of sales and a 60% target by end-2026. Sacra describes a near-even split between self-serve and enterprise. — [CryptoBriefing](https://cryptobriefing.com/elevenlabs-enterprise-revenue-surpasses-consumer/); [Sacra](https://sacra.com/chat/h/b957ae8f-0584-47d5-9c3a-69c20f7df5ad/)
  - Value Add VC estimates ~32% enterprise voice agents, ~26% API/developer and ~20% consumer/creator subscriptions (estimates, not disclosures). — [Value Add VC](https://valueaddvc.com/blog/how-does-elevenlabs-make-money-api-enterprise-voice-agents-and-the-business-model-breakdown)
  - It hired Ashley Kramer, formerly VP of enterprise sales at OpenAI, as its first CRO (Sept 2026), as more than half of revenue shifted to enterprise. — [The Next Web](https://thenextweb.com/news/elevenlabs-ashley-kramer-chief-revenue-officer-openai-ai-act-article-50)
- **Hyperscalers as competing "product + API" owners:** AWS both partners with memory startups and sells AgentCore Memory. Its reference architecture offers "Mem0 Platform *or* AgentCore Memory." — [AWS Database Blog](https://aws.amazon.com/blogs/database/build-persistent-memory-for-agentic-ai-applications-with-mem0-open-source-amazon-elasticache-for-valkey-and-amazon-neptune-analytics)

### Inferences
**What worked and what conflicted (interpretation).**
- ElevenLabs worked because the consumer and creator product *was* the API showcase, the same capability (voice) sold at three depths, with no conflict: creators are not competitors to API customers.
- Supermemory's conflict was that its team product (Company Brain) competed with what its API customers build. A small team also cannot run consumer support, team sales and API developer relations at once.
- **The lesson for Cognitum:** keep the API as **the same governed-memory capability** that powers Cognitum's own end-user and team products, and sell it to builders whose products are *not* team-memory apps. Good targets are support and dispute agents, vertical copilots, agent platforms that need approval and audit, and internal-agent teams.

**Sequenced B2B and API playbook for a small Lagos team (interpretation, built on the findings above).**
1. **Now to 90 days: no separate API sales motion.**
   - Publish the existing MCP and OpenAPI as "Cognitum for Agents," with docs, a quickstart and a free developer tier.
   - Add thin adapters: Vercel AI SDK community provider, LangGraph store, OpenAI Agents SDK and Claude Agent SDK examples.
   - Ship the trust page and an NDPA/GDPR DPA.
   - Recruit 3–5 **design partners**: two Lagos AI-agent startups selling to banks or fintechs (Grace AI Lab-type), one AI-native fintech, and one or two SaaS teams already using Cognitum Teams.
   - Charge design partners a modest monthly minimum rather than giving it free, following Pinecone's minimum model.
2. **3–6 months: package and prove.**
   - Publish 2–3 case studies on the metrics buyers already use: integration time, token savings and latency, plus Cognitum's own governance metrics.
   - Start SOC 2 Type I.
   - Introduce Builder, Team-API (with a minimum) and Enterprise tiers.
   - Pursue "customer of" stories with infra vendors Cognitum uses.
3. **6–12 months: channel.**
   - Once there is a paying customer and a security pack, take an AWS Marketplace "AI Agents & Tools" API listing for co-sell eligibility, after confirming that a Nigerian entity can sell or setting up a US, UK or EU entity.
   - Approach MTN, bank and BPO buyers through their AI vendors and cloud partners rather than directly.
   - Add BYOC and region-pinning only when an enterprise deal requires it, as Zep and Mem0 put these on enterprise tiers.
4. **Guardrails.**
   - Do not compete with Mem0 and Supermemory for consumer-app personalization.
   - Do not chase hyperscaler default-provider slots.
   - Do not price per memory operation against AgentCore's ~$0.25–0.75 per 1,000 records. Price the approval, audit and skill-outcome layer and reviewer seats.

### Gaps
- **Perplexity Sonar API, Deepgram and Twilio's early days were not researched** (search budget), so lessons from those companies are absent.
- Neither Supermemory's nor Mem0's own stated reasons for dropping end-user products were read in full. The blog page and the X post were not re-fetched this session.
- ElevenLabs' revenue mix is not company-disclosed, and sources conflict (55% enterprise vs near-even).
- No data was found on how long memory-API companies took to reach first enterprise revenue, or on what sales headcount they used.
