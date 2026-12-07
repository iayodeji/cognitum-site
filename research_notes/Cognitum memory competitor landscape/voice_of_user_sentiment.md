# Voice of the User: What People Want and Fear About AI Memory (2025–2026, as of Dec 2026)

**How this was gathered (read first).** The session's network blocked direct page fetches for reddit.com, old.reddit.com, news.ycombinator.com, hn.algolia.com, simonwillison.net and producthunt.com (DNS/proxy refusals), and Reddit is also excluded from the web-search index ("domains are not accessible to our user agent"). The shared web-search budget then ran out partway through. So **no source page was opened in full**. All quoted text below comes from what the search engine returned:
- **[T] = indexed title text.** For X posts the search result title holds the post's own text ("Name on X: "..."") and for HN comment pages the title is the comment's first ~80 characters. This is the most reliable verbatim text here, but it is often cut off (marked "…").
- **[E] = search excerpt.** Phrases the search tool quoted from a page. Probably verbatim, but unverified and sometimes not tied to one URL for certain.
- **X post dates** are exact. They were decoded from the status ID (Twitter snowflake timestamp), not read from the page.
- **HN dates** are exact only where the event date is known. Otherwise they are marked "~ (inferred from HN item-ID order)".
- **Engagement numbers (upvotes, likes, views) were not visible anywhere** and are not given. None were made up.
- **Reddit, YouTube comments and Product Hunt review text could not be mined directly** (see Gaps). Reddit sentiment shows up only second-hand, through news articles that quote Reddit posts.
Before any quote goes into marketing copy, open the URL and check it.

---

## 1. Pains: "AI forgets", re-explaining, new chats, long-chat decay, context limits, switching tools, coding agents forgetting conventions

### Takeaway
The main pain is losing continuity. People have to repeat themselves: memory that silently fills up or wipes, chats that "lock" or get worse as they grow, and agents that "forget everything between sessions". For developers, the sharpest version is Claude Code / coding agents losing CLAUDE.md conventions after compaction. The OpenAI forum's "memory full" thread runs past 73 pages.

### Cited Findings
**Consumer chat (ChatGPT/Claude)**
- [T] Forum thread title: "ChatGPT Memory keeps losing saved information, forcing me to repeat myself" (OpenAI Community; date not visible in result) — [OpenAI Community](https://community.openai.com/t/chatgpt-memory-keeps-losing-saved-information-forcing-me-to-repeat-myself/1409914)
- [T] "This Chat memory full has gone past annoying" (OpenAI Community; date not visible) — [OpenAI Community](https://community.openai.com/t/this-chat-memory-full-has-gone-past-annoying/1403551)
- [T] "Why is ChatGPT showing "Chat memory full" and/or "Context Memory Full" after just a few messages?". The search result links to **page 73** of the thread, so it is very long. [E] excerpts: chats that used to run for hundreds of messages now hit "the chat just gets locked completely", and the limit hits "sometimes after only around 10–20 messages"; one poster says "according to Support, this behavior regarding the context window after only a few responses is actually intentional" — [OpenAI Community p.73](https://community.openai.com/t/why-is-chatgpt-showing-chat-memory-full-and-or-context-memory-full-after-just-a-few-messages/1403842?page=73)
- [T] "ChatGPT Plus Plan Memory Issue: No Warning When Memory is Full, Leading to Lost Entries". [E]: "when the memory is full, the system does not provide any warning, yet ChatGPT still displays a message indicating that new information has been successfully remembered" (topic ID suggests ~Feb 2025) — [OpenAI Community](https://community.openai.com/t/chatgpt-plus-plan-memory-issue-no-warning-when-memory-is-full-leading-to-lost-entries/1111613)
- [T] "ChatGPT Suddenly Forgot Everything—Anyone Else Experiencing This?" [E]: "it still remembers everything within a single thread, but if I start fresh, it's like talking to a brand-new AI" (~Feb 2025; the excerpt may come from a related page in the same result set) — [OpenAI Community](https://community.openai.com/t/chatgpt-suddenly-forgot-everything-anyone-else-experiencing-this/1111406)
- [E] Same-chat forgetting: "it even forgets stuff we talked about a week earlier, in the same Chat" (OpenAI Community, thread surfaced in the same search; exact thread uncertain) — [OpenAI Community search set](https://community.openai.com/t/chatgpt-suddenly-forgot-everything-anyone-else-experiencing-this/1111406?page=2)
- [T] "ChatGPT recalls saved memory but fails to apply it, and invents plausible context instead of verifying history" — [OpenAI Community](https://community.openai.com/t/chatgpt-recalls-saved-memory-but-fails-to-apply-it-and-invents-plausible-context-instead-of-verifying-history/1393739)
- [T] "Memories overwritten without warning" — [OpenAI Community](https://community.openai.com/t/memories-overwritten-without-warning/1118540)
- Memory wipes reported as news, Nov 5, 2025: "some chatgpt users report memories wiped clean". [E] user report: "the entire 'saved memory' panel was blank, with no history at all. Everything is just gone." (the search surfaced it alongside this article; the exact source page is not confirmed) — [PiunikaWeb, 2025-11-05](https://piunikaweb.com/2025/11/05/some-chatgpt-users-report-memories-wiped-clean/); also [TechRadar: "ChatGPT memories are disappearing for some users"](https://www.techradar.com/ai-platforms-assistants/chatgpt/chatgpt-memories-are-disappearing-for-some-users-heres-what-you-can-do-to-protect-yours)
- [T] NetworkChuck (X, **2025-08-29**): "Why LLMs get dumber during long chats The longer you talk, the more they forget and hallucinate. Here are 10 reasons why this happens and how to fix it 👇 1️⃣ LLMs have short-term memory limits…" — [X](https://x.com/NetworkChuck/status/1961444247451632110)
- [T] HN comment on the Claude Memory launch thread (~Oct 2025): "Main problem for me is that the quality tails off on chats and you need to start..." — [HN](https://news.ycombinator.com/item?id=45685510)
- [T] Andrej Karpathy (X, **2025-06-03**): "…LLMs are a bit like a coworker with Anterograde amnesia - they don't consolidate or bui…" — [X](https://x.com/karpathy/status/1930003172246073412)
- [T] Karpathy (X, **2025-03-20**): "When working with LLMs I am used to starting "New Conversation" for each request. But there is also the polar opposite approach of keeping one giant conversation going forever…" — [X](https://x.com/karpathy/status/1902737525900525657)

**Agents and coding tools**
- [T] X article title (**2026-10-22**): "My AI agent remembers everything. Until I start a new session." — [X](https://x.com/alwayspriyesh/article/2113267241034908138)
- [T] Sergii Makarevych (X, **2026-10-27**): "Your agent forgets everything between sessions: which of thirty memory products fixes that" — [X](https://x.com/sermakarevich/status/2115087554877776113)
- [T] HN comment (~Aug–Sep 2026, inferred from item-ID order): "Compacting context compacts context. So Claude forgets *a lot* during compaction..." — [HN](https://news.ycombinator.com/item?id=49389739)
- [T] HN story: "Claude Code's compaction discards data that's still on disk" (~Feb 2026, inferred) — [HN](https://news.ycombinator.com/item?id=47096210)
- [T] HN Show HN titles naming the pain directly: "Show HN: Stop Claude Code from forgetting everything" (~late Dec 2025, inferred) — [HN](https://news.ycombinator.com/item?id=46426624); "Show HN: Fixing Claude Code's amnesia with persistent memory" (~Mar–Apr 2026, inferred) — [HN](https://news.ycombinator.com/item?id=47593178); "Show HN: Unify memory across agents and improve context rot, written in Rust" — [HN](https://news.ycombinator.com/item?id=47644841)
- [E] Excerpts from HN CLAUDE.md/compaction threads surfaced together (exact comment URLs not confirmed): "CLAUDE.md is just prompt text. Compaction rewrites prompt text."; Claude "would adhere to the instructions somewhat reliably at the beginning and end of the conversation, but was likely to ignore during the middle where the real work is being done"; one user "had to write a hook to catch any that still slipped through"; another types "read CLAUDE.md" when it loses context — [HN: Ask HN, AI code assistance unenforceable without hooks?](https://news.ycombinator.com/item?id=45871445); [HN: Writing a good Claude.md](https://news.ycombinator.com/item?id=46098838); [HN: How I use every Claude Code feature](https://news.ycombinator.com/item?id=45786738)
- Some HN commenters disagree, saying CLAUDE.md is reloaded after every compaction. On balance, "reloaded but followed less reliably" is the reading the search summary preferred — [HN thread set](https://news.ycombinator.com/item?id=48629831)
- Product Hunt launch names that put the pain in their tagline: "Agentmemory: Persistent memory for Claude Code, Codex & coding agents"; "Claude-Mem Cloud / CMEM.ai: An AI that takes notes on other AI's work in real-time" — [PH Agentmemory](https://www.producthunt.com/products/agent-memory-dev); [PH CMEM](https://www.producthunt.com/products/claude-mem)

**Switching tools**
- [E] Vendor commentary surfaced in X search (attribution uncertain; probably the Unibase article): "what ChatGPT remembers stays inside ChatGPT. Claude can't see it." — [X/Unibase article, 2026-06-12](https://x.com/Unibase_AI/article/2065326053409923298)

### Inferences
- Users name four distinct pains, so copy should name them separately rather than lump them into "AI forgets": (a) cross-session amnesia ("new chat = stranger"), (b) silent memory failure (full, overwritten, wiped, with no warning), (c) long-chat decay ("dumber during long chats", "quality tails off", "context rot"), (d) agent/compaction loss of rules and conventions.
- "Forcing me to repeat myself" and "start fresh… brand-new AI" fit "Tell it once" almost word for word.
- The "no warning when memory is full / says remembered but didn't" complaint argues for visible save confirmations and a memory ledger. That is an interpretation, but the complaint is specific.
- Coding users already work around the problem by hand (hooks, short CLAUDE.md files, re-reading rules). A memory layer that re-applies conventions after compaction answers an articulated need.

### Gaps
- Reddit (r/ChatGPT, r/ClaudeAI, r/ChatGPTPro, r/LocalLLaMA) could not be searched or fetched. The most common consumer phrasing probably lives there and is missing from this bank.
- Forum post dates and reply counts were not visible.
- YouTube comment themes were not reached before the search budget ran out.

---

## 2. Fears and objections: privacy, creepiness, ads/training, poisoning, "it thinks it knows me", hallucinated memories, lock-in, trusting a startup

### Takeaway
The loudest fears are (1) **unwanted inference / dossier creep**: memory surfaces irrelevant or sensitive past details and leaks across contexts; (2) **lack of control**: memories are saved without asking, a peer-reviewed study puts this at 96%, and some fear a hidden memory they cannot see or delete; (3) **"distracting" over-personalization**, which Karpathy, March 2026, says happens in every LLM; (4) **ads and retention**: memory feeding ad targeting, and court-ordered log retention. Objections aimed at *third-party* memory tools are mainly "where is my data stored / is it self-hostable", "will the platform make you redundant", and prompt-injection persistence.

### Cited Findings
**Creep, dossier and context leakage**
- HN thread "I don't like ChatGPT's new memory dossier" (May 2025, on Simon Willison's post of May 21, 2025). [E] commenters worry that work context spills into personal projects and that a sensitive past conversation could surface in an unrelated status report; one says "per-project memory is a huge miss right now" — [HN](https://news.ycombinator.com/item?id=44052246)
- Willison's own example, reported by Axios (2025-07-11): he asked ChatGPT to put his dog in a pelican costume and it added a "Half Moon Bay" sign. Asked why, it said [E] "Because you've mentioned being in Half Moon Bay before." — [Axios](https://www.axios.com/2025/07/11/chatgpt-memory-update)
- [T] HN comment (~Sep 2025, on the Claude vs ChatGPT memory thread): "ChatGPT memory seems weird to me. It knows the company I work at and pretty much..." — [HN](https://news.ycombinator.com/item?id=45218761)
- [T] HN comment (~Oct 2025): "I turned off chatGPT memory entirely because it doesn't know how to segment itse..." — [HN](https://news.ycombinator.com/item?id=45662102)
- [T] HN story "I turned off ChatGPT's memory" (~Feb 2026, inferred) — [HN](https://news.ycombinator.com/item?id=47132001)
- [T] HN comment (~Mar 2026, inferred): "Could someone explain the appeal of account-wide memory to me? Anthropic's marke..." — [HN](https://news.ycombinator.com/item?id=47204724)
- [E] An HN user on Claude: it's "not 100% clear whether memory can be left off for regular chats but turned on for individual projects"; another reports Claude repeatedly mentioning their workplace in project chats — [HN Claude Memory thread](https://news.ycombinator.com/item?id=45684134)
- [T] Justine Moore, a16z (X, **2025-04-11**, the day after ChatGPT's memory upgrade): "Just asked ChatGPT to make an action figure based on what it knows about me. It kept adding purple elephants, which I didn't understand. I asked for clarification - turns out ChatGPT remembered something I said six months ago and never referenced again 🤯" — [X](https://x.com/venturetwins/status/1910495666469822789)

**"It thinks it knows me" / over-personalization**
- [T] Andrej Karpathy (X, **2026-03-25**): "One common issue with personalization in all LLMs is how distracting memory seems to be for the models. A single question from 2 months ago about some topic can keep coming up as some kind of a deep interest of mine with undue mentions in perpetuity. Some kind of trying too h…" — [X](https://x.com/karpathy/status/2036836816654147718). Follow-up, same day: "(I cycle through all LLMs over time and all of them seem to do this so it's not any particular implementation but something deeper…" — [X](https://x.com/karpathy/status/2036841069636370467)
- [T] Amplified by God of Prompt (X, **2026-03-25**): "🚨 Karpathy just described every AI memory feature ever built. One question from 2 months ago = Claude mentioning it in every response forever. The fix takes 3 minutes: Settings → Capabilities → Memory → "View and edit your memory" Delete the stale stuff…" — [X](https://x.com/godofprompt/status/2036878358122725455)
- [E] HN users say memory stores junk (e.g., a one-off bath-bomb project), that wrong entries are hard to correct, and that the model can keep running with wrong information even after being corrected — [HN dossier thread](https://news.ycombinator.com/item?id=44052246)
- [E] Earlier Karpathy reaction (2024-11-09, before the 2025–26 window): ChatGPT memory was a "mix of fun/interesting, maybe slightly unnerving" — [X](https://x.com/karpathy/status/1855065030477464058)

**Saved without consent / hidden memory / can't truly delete**
- Peer-reviewed study "The Algorithmic Self-Portrait: Deconstructing Memory in ChatGPT" (MPI-SWS, Ruhr University Bochum, TU Delft; ACM Web Conference WWW '26; arXiv 2602.01450): 2,050 memory entries from 80 real users donated via GDPR access requests. [E] "only 4% (84) of the memories in our analyzed dataset are initiated by participants, while the remaining 96% are unilaterally triggered by ChatGPT". 28% contain GDPR-defined personal data, ~52% contain psychological insights, and 84% are grounded in user context — [arXiv](https://arxiv.org/html/2602.01450v1); [ICLR 2026 listing](https://iclr.cc/virtual/2026/10016277)
- The study went viral in alarmist form. [T] (X, **2026-10-20**): "Researchers found ChatGPT is secretly writing a psychological profile of every user. They published a paper that exposes what ChatGPT is really doing to you. And the results are terrifying. 96% of the things it remembers about you were stored without you ever asking…" — [X](https://x.com/thesupermannx/status/2112504664960754145)
- [T] HN comment (~May 2025): "One important note is that chatgpt has a memory you cannot see, besides chat his..." — [HN](https://news.ycombinator.com/item?id=44059140). [E] In the same thread a user says that after clearing memory and deleting chats ChatGPT still referenced old details; another replies this only means OpenAI keeps logs — [HN](https://news.ycombinator.com/item?id=44052246)
- UNILAD Tech (2026-01-19), relaying an r/ChatGPT post: a user found ChatGPT kept certain details after being asked to delete everything; [E] "it's seemingly not possible to completely delete your data" — [UNILAD Tech](https://www.uniladtech.com/news/ai/chatgpt-users-horrified-disturbing-detail-private-chats-454008-20260119)
- [T] Forum title "ChatGPT 4o constantly adding things to memory?" (2024 topic; shows the unprompted-saving complaint predates 2025) — [OpenAI Community](https://community.openai.com/t/chatgpt-4o-constantly-adding-things-to-memory/950294)

**Retention, legal discovery and ads**
- HN thread "OpenAI slams court order to save all ChatGPT logs, including deleted chats" (June 2025). [T] reply: "there's no indication at all on the app that this is happening"; [E] commenters argue people have "a reasonable expectation that deleted chats stay deleted" — [HN](https://news.ycombinator.com/item?id=44185913); [HN reply](https://news.ycombinator.com/item?id=44186377)
- Ads plus memory: privacy outlets say that with Memory on, ChatGPT ads use saved memories and past chats. [E] "with Memory active, it also mines your saved memories and earlier chats to tailor the pitch" (from the search result set; the exact source is among these): [AdGuard: "ChatGPT's bigger ads are the least creepy part"](https://adguard.com/en/blog/chatgpt-visual-ads-targeting-blocking.html); [SmarterArticles: "ChatGPT Ads Are Not Contextual: Why Persistent Memory Changes Everything"](https://smarterarticles.co.uk/chatgpt-ads-are-not-contextual-why-persistent-memory-changes-everything); [WebProNews: ads "Sparking Privacy Fears"](https://www.webpronews.com/openai-tests-ads-in-chatgpt-android-beta-sparking-privacy-fears/). OpenAI's stated position, as relayed: conversation content is not shared with advertisers, data is not sold, and users can opt out of ad personalization (secondary sources only)
- [T] Tibor Blaho (X, **2026-06-05**): "OpenAI upgraded ChatGPT's memory to stay more up to date, opened Lockdown Mode to all logged-in users, and began rolling out ads in ChatGPT for Free and Go users in the UK - Memory now updates automatically (built on the background system OpenAI calls dreaming…" — [X](https://x.com/btibor91/status/2062818531562156188)
- [T] OpenAI's own launch of "Locked Chats" (X, **2026-10-20**): "Keep sensitive conversations out of view with Locked Chats in ChatGPT…", which signals demand for compartmentalising sensitive context — [X](https://x.com/ChatGPT/status/2112597766333673624)
- [T] Hedgie (X, **2026-08-14**): "Sam Altman has been describing a version of ChatGPT that remembers your whole life… A viral clip framed this as AI surveilling your entire life within six months…" — [X](https://x.com/HedgieMarkets/status/2088054746049343933)

**Memory poisoning and prompt injection**
- HN "Hacker plants false memories in ChatGPT to steal user data in perpetuity" (Sept 2024 Ars Technica story; the foundational incident before the window) — [HN](https://news.ycombinator.com/item?id=41641522)
- [E] HN (Show HN: Recall, Redis-backed Claude memory, ~Oct 2025): a commenter argues any persistent-memory feature is a prompt-injection route — [HN](https://news.ycombinator.com/item?id=45516584)
- [E] HN "Prompt Injection as Role Confusion" (~mid-2026, inferred): a malicious tool output can be summarised into a memory note and read back later as the agent's own note, losing its origin — [HN](https://news.ycombinator.com/item?id=48631888)
- [E] HN "Agent memory needs its OpenTelemetry moment" (~late 2026, inferred): Claude Code tends to save one-off decisions into memory, incorrect notes persist across sessions, and commenters suggest tracking provenance ("notes from whoever sent them") — [HN](https://news.ycombinator.com/item?id=50411467)
- [T] HN story "Memorizing session transcripts isn't useful" — [HN](https://news.ycombinator.com/item?id=48776232)

**Objections specific to third-party memory tools**
- Platform risk / redundancy: [E] on Show HN: Recall, a commenter notes Claude Code 2.0 added native memory, "which may have made the submitted tool redundant unless it offers some kind of advantage" — [HN](https://news.ycombinator.com/item?id=45516584)
- Where data lives: Mem0's browser extension (Show HN, Nov 2024) runs on hosted Mem0, with self-hosting only "planned"; on the Mem0 Show HN, users asked whether it runs fully locally — [HN Mem0 extension](https://news.ycombinator.com/item?id=42042401); [HN Show HN: Mem0](https://news.ycombinator.com/item?id=41447317)
- [E] On "Show HN: Built a portable memory layer that works across AI tools" (~Nov 2025, inferred), a commenter asked whether it stores all their chatbot conversations, the author answered with a TEE plan, and the thread named trust as the key issue for monetisation — [HN](https://news.ycombinator.com/item?id=45887216)
- Product Hunt's newsletter "No cloud, no cry" contrasted a local-only memory tool with Mem0, whose conversations sync to its servers — [PH newsletter](https://www.producthunt.com/newsletters/archive/50916-no-cloud-no-cry)
- Supermemory on Product Hunt: 4.0 rating from **four** reviews; one reviewer said memories couldn't be edited, another that it stopped importing their Medium posts (relayed by search summary, not opened) — [PH Supermemory](https://www.producthunt.com/products/supermemory)
- [T] Skeptic view, HN Claude Memory thread (~Oct 2025): "I don't use any of these type of LLM tools which basically amount to just a prom..." (memory as glorified prompt-stuffing) — [HN](https://news.ycombinator.com/item?id=45684719)
- [E] Cognee's PH page has a commenter saying Mem0's setup was complicated — [PH cognee](https://www.producthunt.com/products/cognee)

**Lock-in and ownership**
- [T] Lighthouse (X, **2026-11-24**): "Everyone building AI landed on memory. Nobody's asking who owns it." — [X](https://x.com/LighthouseWeb3/status/2125240761272959094)
- [T] Ramya Chinnadurai (X, **2026-04-12**): "…Your agent's memory isn't a feature. It's your moat. 1. Closed harness = they own your memory 2. Switch models → lose all context, preferences, history 3. Proprietary compaction (OpenAI Codex) = enc…" — [X](https://x.com/code_rams/status/2043241607273521251)
- [T] Jon Hernandez (X, **2025-12-19**): "Sam Altman says the real AI breakthrough will not be better reasoning, but total memory. An AI will be able to remember every conversation, email, and document across a person's lifetime…" — [X](https://x.com/JonhernandezIA/status/2001967472077918255). [E] A related X post attributes to Altman that "deep memory creates massive switching costs" (original remark not verified) — [X/Hedgie](https://x.com/HedgieMarkets/status/2088054746049343933)
- [T] Counter-view, Glenn Luk (X, **2026-03-01**, the week Claude memory import launched): "AI model switching costs are low" — [X](https://x.com/GlennLuk/status/2028018079465156868)

### Inferences
- Approval before saving is backed by hard evidence, not just sentiment: 96% of ChatGPT memories are model-initiated (WWW '26), and that number went viral in October 2026. "Nothing saved until you say so" answers this directly. Cite the study, not the viral post.
- "Segmentation" is the most repeated *functional* privacy complaint on HN ("doesn't know how to segment", per-project memory, workplace leaking into projects). Separate personas/projects is the feature that answers it.
- Karpathy's "distracting memory / undue mentions in perpetuity" is the elite-developer version of "it thinks it knows me". It argues for explicit, user-curated memory over automatic inference.
- Against third-party tools, the likely objections are: (1) "you're a startup holding my most personal data" (hosted vs. local/self-host, TEEs, encryption); (2) "the platforms will build this natively"; (3) "persistent memory = persistent prompt injection". A human-approval gate partly answers (3) as well. That is an inference, worth testing in messaging.
- Ads launching in ChatGPT (2026) next to memory gives a neutral layer a "your memory isn't ad fuel" angle. Evidence of user fear here comes mostly from privacy blogs, not first-person posts.

### Gaps
- No first-hand Reddit text (blocked). The r/privacy and r/ChatGPT "creepy" reactions appear only second-hand (UNILAD).
- The CHI 2026 user study "Relational Gains, Privacy Strains: Exploring Users' Perceptions and Experiences with ChatGPT's Memory Feature" was found ([ACM DL](https://dl.acm.org/doi/full/10.1145/3772318.3791635)), but its findings could not be retrieved before the search budget ran out. It is a high-value follow-up.
- No direct evidence on "memory used for training" fears or on hallucinated memories, beyond the forum title "invents plausible context".
- Sycophancy and "AI psychosis" links to memory were not searched (budget exhausted).

---

## 3. Desires: portability, control/visibility/editing, approval before saving, personas/projects, team memory, local-first, open source, export

### Takeaway
Portability went mainstream in March 2026, when Anthropic shipped "import memory from ChatGPT". A wave of "never start from scratch again" how-to posts followed, but the export was described as "middling". People who think hardest about it (Karpathy, omarsar0, HN) want memory that is **explicit, file-like, inspectable and editable**, scoped per project, and ideally local or open. Evidence of demand for team memory is thin.

### Cited Findings
**Portability / "bring my memory"**
- [T] GenAI.Works (X, **2026-03-01**): "🔥Claude just dropped the ultimate switch: Import your memory from ChatGPT (or anywhere) in ~2 minutes and never start from scratch again!…" — [X](https://x.com/GenAI_Now/status/2028001577471258663)
- [T] Lex (X, **2026-03-01**): "Switching from ChatGPT to Claude? Now you can import your memories and context in one click…" — [X](https://x.com/xw33bttv/status/2027925892216094723)
- [T] Corey Ganim (X, **2026-03-03**): "Here's exactly how to import your ChatGPT memory into Claude: 1. Go to ChatGPT → Settings → Personalization → Memory 2. Click "Manage" → "Export memories"…" — [X](https://x.com/coreyganim/status/2028782790716633476); near-identical repost by RoundtableSpace/Mario Nawfal (X, **2026-03-03**) — [X](https://x.com/RoundtableSpace/status/2028904490213020041)
- [T] Ruben Hassid (X, **2026-03-14**): "You can import your entire ChatGPT history to Claude. Here's the exact process…" — [X](https://x.com/rubenhassid/status/2032698741594132661); Spanish-language version (X, 2026-05) — [X](https://x.com/angeldot_/status/2051414909133676886)
- [T] Yahiko (X, **2026-03-08**), switching for non-memory reasons: "If you're tired of Adult mode being delayed again and OpenAI leadership's constant lying Pattern, no worries here's a walkthrough of transferring memories from the ChatGPT app to Claude…" — [X](https://x.com/Yahiko1239170/status/2030618484363923487)
- [T] Earlier manual method, AllAboutAI (X, **2025-09-12**): "You can now move memories between AI assistants 👇 … tell Claude: "This is my memory from another AI assistant. Add this information into your memory about me…" — [X](https://x.com/AllAboutAicom/status/1966450775196139975)
- [E] Users described what ChatGPT exports for transfer as "pretty middling" (X search set, March 2026; exact post not pinned); a guide notes the export does not capture custom instructions — [X search set, e.g.](https://x.com/akhilpachori/status/2028104752358105319)
- Product Hunt tools pitch the same desire in their taglines: "OpenMemory Chrome Extension: Sync memory across AI's so they pick up where you left off." (Mem0, free); "Atlaso: One memory for every AI you use"; "Memmy Agent: Let every AI remember the same you."; "ThreadPort: Move AI chats between ChatGPT, Claude & Gemini in one click"; "MemSync: Unified Memory for all of your apps"; "Maximem Vity…: One memory across OpenClaw, ChatGPT, Claude & Gemini" — [PH OpenMemory](https://www.producthunt.com/products/openmemory-chrome-extension); [PH Atlaso](https://www.producthunt.com/products/atlaso); [PH Memmy](https://www.producthunt.com/products/memmy); [PH ThreadPort](https://www.producthunt.com/products/threadport); [PH MemSync](https://www.producthunt.com/products/memsync); [PH Maximem](https://www.producthunt.com/products/memoryplugin-for-openclaw)

**Control, visibility, editing, explicit memory**
- [T] Karpathy (X, **2026-04-04**): "Farzapedia, personal wikipedia of Farza… I really like this approach to personalization in a number of ways, compared to "status quo" of an AI that allegedly gets better the more you use it or something: 1. Explicit. The memory arti…"; [E] he praises the memory artifact being "explicit and navigable" — [X](https://x.com/karpathy/status/2040572272944324650)
- [T] elvis / omarsar0 (X, **2026-03-25**): "This is why, in my experience, the simplest forms of memory work best with current LLMs. For my personalized agents, what has worked is a simple file storage system (Obsidian vaults) with metadata…" — [X](https://x.com/omarsar0/status/2036848785653895623)
- [T] Forum: "ChatGPT Memory Has Become Less Reliable — Please Restore Direct Memory Saving" (users asking for *explicit* save control back) — [OpenAI Community](https://community.openai.com/t/chatgpt-memory-has-become-less-reliable-please-restore-direct-memory-saving/1417580)
- Product Hunt Supermemory reviewer complaint: memories couldn't be edited — [PH](https://www.producthunt.com/products/supermemory)
- The [WWW '26 paper](https://arxiv.org/html/2602.01450v1) proposes "Attribution Shield", a tool that warns about sensitive memory inferences before they happen, which researchers also see as a need

**Separation: projects, personas, incognito**
- [E] HN: "per-project memory is a huge miss right now" (May 2025) — [HN](https://news.ycombinator.com/item?id=44052246). Willison later said the feature he most wanted from ChatGPT memory, project-only memory, had landed (relayed via search summary) — [Willison llm-memory tag](https://simonwillison.net/tags/llm-memory/)
- [E] HN on Claude: users quote Anthropic saying each project gets "its own memory space"; [T] "FWIW, both OpenAI and Anthropic have a toggle to do a "Temporary/Incognito Chat"..."; [E] complaint that there is no way to convert a productive incognito chat into a saved one, and that "Incognito isn't shareable nor can I maintain a history." — [HN](https://news.ycombinator.com/item?id=47204837); [HN Claude Memory](https://news.ycombinator.com/item?id=45684134)
- [T] Sam Altman's own reassurance on launch day (X, **2025-04-10**): "you can of course opt out of this, or memory all together. and you can use temporary chat if you want to have a conversation that won't use or affect memory." — [X](https://x.com/sama/status/1910380646259974411)

**Local-first / open source / self-hosted**
- PH: "Memoriq: Your private AI memory for ChatGPT, Claude, Gemini and Grok", listed as open source, self-hostable and end-to-end encrypted — [PH](https://www.producthunt.com/products/memoriq); "SuperLocalMemory" has its own alternatives page — [PH](https://www.producthunt.com/products/superlocalmemory-v2/alternatives); the "No cloud, no cry" newsletter — [PH](https://www.producthunt.com/newsletters/archive/50916-no-cloud-no-cry)
- HN Show HNs that lead with local: "A local runtime for stateless LLMs with persistent memory" — [HN](https://news.ycombinator.com/item?id=46245433); Core (offline Docker or hosted, users choose which memories sync) — [HN](https://news.ycombinator.com/item?id=44435500); Rust memory layer exposing an MCP service — [HN](https://news.ycombinator.com/item?id=47644841)
- [E] Developers argue for portable memory as markdown files several tools can read: "open harness = you own the data flywheel" (X search set, April 2026) — [X/Ramya](https://x.com/code_rams/status/2043241607273521251)

**Team / shared memory**
- Claude memory launched first for Team and Enterprise (Sept 2025) before Pro/Max (Oct 23, 2025) — [MacRumors](https://www.macrumors.com/2025/10/23/anthropic-automatic-memory-claude/); [Axios](https://www.axios.com/2025/10/23/anthropic-claude-memory-subscribers)
- [T] supermemory (X, **2026-11-03**): "how we built insanely good memory for grok bot (by making it a teammate instead)" (vendor) — [X](https://x.com/supermemory/status/2117435400897904660)

### Inferences
- "Never start from scratch again" (March 2026) is the mainstream phrasing of portability, and it lines up with "Tell it once". The March 2026 how-to wave also shows the *manual* friction (export, paste, confirm, missing custom instructions). A layer that is always in sync would remove that step.
- Power users converge on "memory as an explicit, navigable artifact" (Karpathy, omarsar0, Obsidian). Showing memory as a readable, editable list or wiki, rather than a black box, matches what influential voices endorse.
- Local and self-hosted options keep showing up among developer tools on HN and PH. For a hosted startup, offering export, encryption and a local option is probably table stakes for developer trust.
- Team memory is a supply-side push (vendor posts, enterprise rollouts) more than a user cry in the evidence found. Treat it as unvalidated.

### Gaps
- No direct user quotes asking for *shared team memory* were found.
- No user quotes about "approval before saving" in so many words, apart from "Please Restore Direct Memory Saving". The 96% study is the strongest indirect support.
- Export-format demands (JSON, markdown) are evidenced only by developer commentary.

---

## 4. Who is loudest and where (influential posts, threads, people)

### Takeaway
Within reach, the conversation is driven by a few high-reach X accounts: Sam Altman (launch), Andrej Karpathy (critique and ideal design), Simon Willison (via HN, the "dossier" critique), Justine Moore and several AI-tips accounts (Corey Ganim, Ruben Hassid, God of Prompt, Mario Nawfal). Other hubs are recurring HN launch threads and the OpenAI Developer Community "memory full" mega-thread. Reddit is certainly a major venue but could not be reached.

### Cited Findings
- **Sam Altman** (X, **2025-04-10**), the launch post that set off the 2025 conversation: "we have greatly improved memory in chatgpt--it can now reference all your past conversations! this is a surprisingly great feature imo, and it points at something we are excited about: ai systems that get to know you over your life, and become extremely useful and personalized." — [X](https://x.com/sama/status/1910380643772665873). Also [T] "Sam Altman: We Want ChatGPT to Remember Your Entire Life "The ideal state is a very tiny reasoning model with a trillion tokens of context that you put your whole life into…"" (Overlap, X, **2025-05-14**) — [X](https://x.com/Overlap_Tech/status/1922696722956120408)
- **Andrej Karpathy**: 2025-03-20 (new conversation vs one giant conversation), 2025-06-03 ("Anterograde amnesia"), 2026-03-25 ("distracting memory"), 2026-04-04 ("Farzapedia… Explicit") — links in sections 1–3. Amplifiers: God of Prompt, omarsar0, same day.
- **Simon Willison**: "I really don't like ChatGPT's new memory dossier" (2025-05-21), discussed on HN as "I don't like ChatGPT's new memory dossier" — [HN](https://news.ycombinator.com/item?id=44052246); picked up by Bruce Schneier ("What LLMs Know About Their Users", June 2025) — [Schneier](https://www.schneier.com/blog/archives/2025/06/what-llms-know-about-their-users.html) and Axios — [Axios](https://www.axios.com/2025/07/11/chatgpt-memory-update)
- **Shlok Khemani**, "Claude Memory: A Different Philosophy" (Sept 11, 2025), HN front page as "Claude's memory architecture is the opposite of ChatGPT's" — [HN](https://news.ycombinator.com/item?id=45214908)
- **HN threads in scope**: Claude Memory launch (~Oct 23, 2025) — [HN](https://news.ycombinator.com/item?id=45684134); court-ordered log retention (June 2025) — [HN](https://news.ycombinator.com/item?id=44185913); "I turned off ChatGPT's memory" — [HN](https://news.ycombinator.com/item?id=47132001); a steady stream of Show HN memory layers (Mem0, Recall, Core, Total Recall, Comemo, "Stop Claude Code from forgetting everything", "Fixing Claude Code's amnesia") — [HN Total Recall](https://news.ycombinator.com/item?id=46907183); [HN Comemo](https://news.ycombinator.com/item?id=50518538); [HN Mem0 for Claude Code](https://news.ycombinator.com/item?id=46364699)
- **OpenAI Developer Community**: "Chat memory full / Context Memory Full" thread, 73+ pages — [OpenAI Community](https://community.openai.com/t/why-is-chatgpt-showing-chat-memory-full-and-or-context-memory-full-after-just-a-few-messages/1403842?page=73)
- **Feature trackers and analysts on X**: Tibor Blaho (2026-06-05, dreaming/ads); Aakash Gupta (**2026-06-10**): "ChatGPT just started dreaming. OpenAI's new memory architecture doubled factual recall, 41.5% to 82.8% on its own evals, while cutting compute 5x…" — [X](https://x.com/aakashgupta/status/2064551389163122697); Ara (**2026-01-07**) explaining Claude's memory as agentic ("System prompt… User memories… Conversation history… Current message") — [X](https://x.com/arafatkatze/status/2008961855268528563)
- **Product Hunt**: a dedicated "LLM Memory – Top Picks for 2026" category, with at least ten cross-AI memory launches surfaced (OpenMemory, Memoriq, CMEM, MemSync, Maximem/MemoryPlugin, Second Brain for AI, Atlaso, Memmy, ThreadPort, Agentmemory) — [PH category](https://www.producthunt.com/categories/llm-memory)
- **Reddit**, second-hand only: UNILAD relayed r/ChatGPT reactions at the April 2025 launch ("creepy" vs. one Redditor calling it [E] "the killer feature for me") — [UNILAD Tech, 2025-04-11](https://www.uniladtech.com/news/ai/chatgpt-memory-new-feature-launch-774124-20250411)

### Inferences
- Karpathy plus Willison are the "trusted critic" voices. Their framing (explicit, navigable, project-scoped memory; dislike of dossiers) is a credible anchor for positioning a human-approved layer.
- The AI-tips crowd on X (Ganim, Hassid, Nawfal, God of Prompt) spreads *how-to* content about memory. That makes them a plausible distribution channel for a "move your memory" pitch.
- The memory-tool space on HN and PH is crowded ("thirty memory products", 10+ PH launches). Differentiation has to come from trust and control, not "we have memory".

### Gaps
- **No engagement numbers (likes, upvotes, comments, views) were visible** for any X post or HN thread. Report writers should not claim relative popularity beyond "launch/front-page/viral per secondary reports".
- Subreddit-level mapping (which subreddits are loudest) could not be done; Reddit is blocked.
- No YouTube data (titles, view counts, comment themes) was collected.

---

## 5. Willingness to pay and price signals

### Takeaway
Direct "I'd pay for this" statements were **not found** in reachable sources. The visible price anchors are low: most cross-AI memory extensions on Product Hunt are free, and paid tiers are around $12/month. Monetisation commentary on HN says trust, not features, is the gating issue.

### Cited Findings
- CMEM.ai / Claude-Mem Cloud: open-source engine free; Cloud Sync has a 30-day trial, then **$12/month or $99/year** — [PH](https://www.producthunt.com/products/claude-mem)
- Atlaso: saving and using memory free; "learning from chats" costs **$0.25 per 1,000 messages** — [PH](https://www.producthunt.com/products/atlaso)
- ThreadPort: free for **10 chat transfers per month** — [PH](https://www.producthunt.com/products/threadport)
- MemSync: free, with a reviewer noting the free tier is limited — [PH](https://www.producthunt.com/products/memsync)
- OpenMemory (Mem0), Memoriq, Maximem Vity (MemoryPlugin): listed as free — [PH OpenMemory](https://www.producthunt.com/products/openmemory-chrome-extension); [PH Memoriq](https://www.producthunt.com/products/memoriq); [PH Maximem](https://www.producthunt.com/products/memoryplugin-for-openclaw)
- "Second Brain for AI: Persistent memory for Claude, ChatGPT & Cursor. **Free.**", with "Free" in the tagline itself — [PH](https://www.producthunt.com/products/second-brain-cloudflare)
- Mem0 keeps production features (low-latency inference, scalable datastores) in its paid platform, with an Apache-2.0 open core — [HN Show HN: Mem0](https://news.ycombinator.com/item?id=41447317)
- [E] HN portable-memory thread: trust named as the key issue for monetisation — [HN](https://news.ycombinator.com/item?id=45887216)
- Paying users of the native tools complain loudly: "ChatGPT **Plus Plan** Memory Issue: No Warning When Memory is Full, Leading to Lost Entries" — [OpenAI Community](https://community.openai.com/t/chatgpt-plus-plan-memory-issue-no-warning-when-memory-is-full-leading-to-lost-entries/1111613); [E] some users find it hard to accept ads while paying — [vpn.group](https://vpn.group/news/chatgpt-ads-privacy-us-only-for-now-but-questions-remain/)

### Inferences
- Consumer price expectations for "memory across AIs" are anchored near free, because so many extensions are free and native memory is bundled into ChatGPT and Claude. Paid value probably has to come from coding and agent workflows (CMEM-style $12/mo), teams, or trust features (local, encryption, approval) rather than from memory alone.
- Paying ChatGPT Plus users who lose memories are a natural switching segment ("I pay and it still forgets").

### Gaps
- No verbatim "I would pay $X for memory" quotes were found. Reddit and PH comments, where these usually appear, could not be opened.
- Supermemory and Mem0 pricing-complaint threads were not retrieved.

---

## 6. Viral moments and timeline (2025–2026)

### Takeaway
The pattern repeats: a platform expands memory, then critics push back (dossier, creepiness, distraction), then reliability failures hit (wipes, "memory full"), then portability rises (Claude import, March 2026), then privacy and ads concerns follow (2026). Each wave produced quotable language.

### Cited Findings
- **2025-04-10** ChatGPT memory references all past chats (Altman post + opt-out post) — [X](https://x.com/sama/status/1910380643772665873); next-day viral "purple elephants" anecdote (Justine Moore, 2025-04-11) — [X](https://x.com/venturetwins/status/1910495666469822789); Reddit "creepy" vs "killer feature" reactions — [UNILAD](https://www.uniladtech.com/news/ai/chatgpt-memory-new-feature-launch-774124-20250411)
- **2025-05-21** Willison: "I really don't like ChatGPT's new memory dossier" + HN thread; [E] Johann Rehberger found the behaviour works through a system-prompt approach (leaked/extracted memory prompt context) — [HN](https://news.ycombinator.com/item?id=44052246)
- **2025-06** Court order to preserve all ChatGPT logs, including deleted chats (HN) — [HN](https://news.ycombinator.com/item?id=44185913)
- **2025-09-11 → 2025-10-23** Claude memory rolls out (Team/Enterprise, then Pro/Max; opt-in, project-scoped); Shlok Khemani's "different philosophy" post on the HN front page — [HN](https://news.ycombinator.com/item?id=45214908); [MacRumors](https://www.macrumors.com/2025/10/23/anthropic-automatic-memory-claude/); [Simon Willison on Claude memory, 2025-09-12](https://simonwillison.net/2025/Sep/12/claude-memory/)
- **2025-11-05** ChatGPT users report memories wiped — [PiunikaWeb](https://piunikaweb.com/2025/11/05/some-chatgpt-users-report-memories-wiped-clean/)
- **2025-12-19** Altman "total memory" clip circulates — [X](https://x.com/JonhernandezIA/status/2001967472077918255)
- **2026-01** ChatGPT ads begin; privacy coverage links ads to memory; UNILAD "ChatGPT users horrified" (2026-01-19) — [UNILAD](https://www.uniladtech.com/news/ai/chatgpt-users-horrified-disturbing-detail-private-chats-454008-20260119)
- **2026-03-01 → 03-14** Claude "Import memory from other AI": a wave of how-to posts (GenAI.Works, Lex, Ganim, Nawfal, Hassid) — links in section 3
- **2026-03-25** Karpathy: "how distracting memory seems to be for the models" + amplification — [X](https://x.com/karpathy/status/2036836816654147718)
- **~2026-03/04** Claude Code source leak discussed on HN ("fake tools, frustration regexes, undercover mode"), including compaction internals — [HN](https://news.ycombinator.com/item?id=47586778)
- **2026-06-05 / 06-10** OpenAI "dreaming" memory update (auto-updating memory, claimed 41.5%→82.8% recall), alongside the ads rollout — [X/Tibor Blaho](https://x.com/btibor91/status/2062818531562156188); [X/Aakash Gupta](https://x.com/aakashgupta/status/2064551389163122697)
- **2026-08-14** "Remembers your whole life" Altman clip goes viral; pushback that it was overstated — [X](https://x.com/HedgieMarkets/status/2088054746049343933)
- **2026-10-20** ChatGPT "Locked Chats" launch, and the same day a viral post on the "96% stored without asking" study — [X/ChatGPT](https://x.com/ChatGPT/status/2112597766333673624); [X](https://x.com/thesupermannx/status/2112504664960754145)
- **2026-11-24** "Everyone building AI landed on memory. Nobody's asking who owns it." — [X](https://x.com/LighthouseWeb3/status/2125240761272959094)

### Inferences
- Late 2026 discourse has moved from "does it remember?" to "who owns and controls what it remembers?". That is the frame where a human-approved, portable layer fits best.
- The March 2026 import wave shows people will act on portability when it takes about two minutes. The bar for "carry over" UX is set there.

### Gaps
- Engagement and virality metrics are not verifiable here.
- Leaked system prompts about memory (e.g., ChatGPT's "bio" tool or Claude's conversation_search/recent_chats) are only touched on via the Willison/Rehberger reference and Ara's explainer. Primary leak sources were not opened.

---

## 7. Language and phrase bank (for copy and SEO)

### Takeaway
Users and influencers describe the problem with words of amnesia ("forgets everything", "amnesia", "brand-new AI", "start from scratch"), repetition ("forcing me to repeat myself") and surveillance ("dossier", "creepy", "psychological profile", "who owns it"). Product Hunt competitors already own "one memory for every AI" and "pick up where you left off".

### Cited Findings
**User/influencer pain language (verbatim fragments)**
- "forcing me to repeat myself" — [OpenAI Community](https://community.openai.com/t/chatgpt-memory-keeps-losing-saved-information-forcing-me-to-repeat-myself/1409914)
- "if I start fresh, it's like talking to a brand-new AI" [E] — [OpenAI Community](https://community.openai.com/t/chatgpt-suddenly-forgot-everything-anyone-else-experiencing-this/1111406)
- "Chat memory full has gone past annoying" — [OpenAI Community](https://community.openai.com/t/this-chat-memory-full-has-gone-past-annoying/1403551)
- "Everything is just gone." [E] — [PiunikaWeb](https://piunikaweb.com/2025/11/05/some-chatgpt-users-report-memories-wiped-clean/)
- "Your agent forgets everything between sessions" — [X](https://x.com/sermakarevich/status/2115087554877776113)
- "remembers everything. Until I start a new session." — [X](https://x.com/alwayspriyesh/article/2113267241034908138)
- "Stop Claude Code from forgetting everything" / "Claude Code's amnesia" — [HN](https://news.ycombinator.com/item?id=46426624); [HN](https://news.ycombinator.com/item?id=47593178)
- "Claude forgets *a lot* during compaction" — [HN](https://news.ycombinator.com/item?id=49389739)
- "LLMs get dumber during long chats" — [X](https://x.com/NetworkChuck/status/1961444247451632110)
- "context rot" — [HN](https://news.ycombinator.com/item?id=47644841)
- "a coworker with Anterograde amnesia" — [X](https://x.com/karpathy/status/1930003172246073412)
- "never start from scratch again" — [X](https://x.com/GenAI_Now/status/2028001577471258663)

**Fear and control language**
- "memory dossier" — [HN](https://news.ycombinator.com/item?id=44052246)
- "a memory you cannot see" — [HN](https://news.ycombinator.com/item?id=44059140)
- "doesn't know how to segment" — [HN](https://news.ycombinator.com/item?id=45662102)
- "It knows the company I work at" — [HN](https://news.ycombinator.com/item?id=45218761)
- "undue mentions in perpetuity" / "how distracting memory seems to be" — [X](https://x.com/karpathy/status/2036836816654147718)
- "stored without you ever asking" / "psychological profile" — [X](https://x.com/thesupermannx/status/2112504664960754145)
- "they own your memory" / "Switch models → lose all context, preferences, history" — [X](https://x.com/code_rams/status/2043241607273521251)
- "Nobody's asking who owns it." — [X](https://x.com/LighthouseWeb3/status/2125240761272959094)
- "Delete the stale stuff" — [X](https://x.com/godofprompt/status/2036878358122725455)
- "Please Restore Direct Memory Saving" — [OpenAI Community](https://community.openai.com/t/chatgpt-memory-has-become-less-reliable-please-restore-direct-memory-saving/1417580)
- "Explicit" (memory artifact) — [X](https://x.com/karpathy/status/2040572272944324650)

**Competitor tagline language already in use (avoid copying; differentiate)**
- "Sync memory across AI's so they pick up where you left off" (OpenMemory/Mem0) — [PH](https://www.producthunt.com/products/openmemory-chrome-extension)
- "One memory for every AI you use" (Atlaso) — [PH](https://www.producthunt.com/products/atlaso)
- "Let every AI remember the same you" (Memmy) — [PH](https://www.producthunt.com/products/memmy)
- "Your private AI memory for ChatGPT, Claude, Gemini and Grok" (Memoriq) — [PH](https://www.producthunt.com/products/memoriq)
- "ai second brain for all your saved stuff" (Supermemory) — [PH](https://www.producthunt.com/products/supermemory)
- "Persistent memory for Claude Code, Codex & coding agents" (Agentmemory) — [PH](https://www.producthunt.com/products/agent-memory-dev)
- "Unified Memory for all of your apps" (MemSync) — [PH](https://www.producthunt.com/products/memsync)

### Inferences
- Likely SEO and ad keyword clusters, based on observed phrasing rather than search-volume data: "ChatGPT memory full", "ChatGPT forgot everything", "ChatGPT memory wiped", "import ChatGPT memory to Claude", "Claude Code forgets / compaction", "AI memory across ChatGPT and Claude", "turn off ChatGPT memory", "AI remembers too much / creepy".
- "Tell it once" matches the repetition pain well. Pairing it with a control line ("…and nothing is saved until you say so") answers both of the top fears (96% unprompted saves, the dossier) in one breath.
- Competitors crowd "one memory for every AI". Owning "human-approved" or "you approve every memory" looks less contested in PH taglines.

### Gaps
- No keyword search-volume data was gathered.
- Reddit and YouTube vernacular (e.g., "goldfish memory", "lobotomized") could not be checked and is not included.
