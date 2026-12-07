# Native Platform Memory in the Major AI Assistants (as of 7 December 2026)

> **Method and source caveats (read first).**
> - Research date: 2026-12-07. Most facts come from search-engine extracts of the cited pages, not from reading the pages in full. Reading pages directly was blocked for most hosts in this session: help.openai.com, blog.google, letsdatascience.com, Reddit and Hacker News all failed. Only **support.claude.com** pages were read in full, so Anthropic facts are the most reliable here.
> - **Reddit was completely inaccessible.** The search engine refuses reddit.com and the network proxy blocks it. As a result there are **no verbatim Reddit quotes** in these notes. User voice comes instead from Hacker News (via search-result titles and extracts), X posts, OpenAI's Developer Community forum, Microsoft Q&A, and tech press that reported Reddit complaints secondhand.
> - The search budget ran out before I could cover Claude Code, Codex and Cursor memory from official docs, Meta AI memory, or ChatGPT's project-only memory. See the Gaps sections.
> - "Verbatim" quotes below are as they appeared in search extracts or result titles. Truncated titles are marked with "...".

## 1. ChatGPT memory: what it offers today, limits, free vs paid, and 2025–2026 changes

### Takeaway
ChatGPT has the most mature and most automatic memory. It has two layers: saved memories and reference chat history. Since mid-2026 it adds a "Dreaming" layer that consolidates memory in the background, auto-updates entries and shows a memory summary. That memory is now on the Free tier too, and Plus and Pro got twice the capacity in June 2026. OpenAI publishes no numeric capacity cap, and ChatGPT has **no memory import**. Its memory export is weak: you copy and paste, and per third-party guides the data export does not include saved memories.

### Cited Findings
**Timeline**
- **13 Feb 2024 (older):** OpenAI launched memory ("Memory and new controls for ChatGPT"). Its official X post said: "You’re in control of ChatGPT’s memory. You can view and delete memories or turn the feature off altogether." A companion post said: "Use temporary chat for conversations in which you don’t want to use memory or appear in history." — [OpenAI blog](https://openai.com/index/memory-and-new-controls-for-chatgpt/); [OpenAI on X, 2024-02-13](https://x.com/OpenAI/status/1757470004419997759); [OpenAI on X](https://twitter.com/OpenAI/status/1757470007381082382)
- **10 Apr 2025 (older):** OpenAI added "reference past chats". Its X post said: "As always, you’re in control of ChatGPT’s memory. You can opt out of referencing past chats, or memory altogether, at any time in settings. If you’re already opted out of memory, you’ll be opted out of referencing past chats by default." — [OpenAI on X, 2025-04-10](https://x.com/OpenAI/status/1910378772789854698)
- **11 Jul 2025 (older):** Axios headline: "ChatGPT keeps having more memories of you". I saw only the headline. — [Axios](https://www.axios.com/2025/07/11/chatgpt-memory-update)
- **4 Jun 2026:** OpenAI shipped a memory upgrade ("Dreaming"). The release notes, per the search extract, say it "upgraded memory so ChatGPT can better keep your context up to date... reducing stale or contradictory saved memories... You can review the memories that ChatGPT may use to personalize responses through sources or in your memory summary." They also say Plus and Pro get "twice as much memory capacity" and that the rollout began that day for Plus and Pro in the US. — [ChatGPT release notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes)
- **4 Jun 2026:** OpenAI's post "Dreaming: Better memory for a more helpful ChatGPT" says OpenAI cut compute costs enough to start rolling Dreaming memory out to **Free** users and to raise Plus and Pro capacity. — [OpenAI](https://openai.com/index/chatgpt-memory-dreaming/)
- **Press on the same launch:** a "roughly 5x" compute cut, and "free accounts for the first time." The rollout to Free users and new countries was set for "over the coming weeks." — [Android Headlines, Jun 2026](https://www.androidheadlines.com/2026/06/openai-chatgpt-dreaming-memory-upgrade-free-users.html)
- **Date conflict:** one secondary summary says the release notes list the main Plus and Pro rollout as 5 May 2026, with an update on 4 June. Other coverage gives 4 June as the launch date. — [ChatGPT release notes (per search extract)](https://help.openai.com/en/articles/6825453-chatgpt-release-notes?os=a); [Startup Fortune](https://startupfortune.com/openai-makes-chatgpt-memory-more-active-and-harder-to-ignore/)
- **Unverified claim:** a blog reports "Dreaming V3" scores 82.8% on factual recall versus 41.5% for the 2024 system. I found no OpenAI source for these numbers. — [tech-insider.org](https://tech-insider.org/chatgpt-dreaming-v3-memory-update-2026/)
- **25 Jun 2026:** ChatGPT Business got improved memory with a memory summary. The note says the update "does not affect Codex memory." In Enterprise and Edu there is an early-access period, after which it is **on by default** for eligible workspaces unless an admin opts out. — [ChatGPT Business release notes](https://help.openai.com/en/articles/11391654-chatgpt-business-release-notes); [Enterprise & Edu release notes](https://help.openai.com/en/articles/10128477-chatgpt-enterprise-and-edu-release-notes)
- **Background rewriting:** in June 2026 XDA reported that "ChatGPT now quietly rewrites its memories of you." It noted that OpenAI's help docs say the memory summary won't show everything ChatGPT remembers. A commenter called memory rewriting creepy at scale. — [XDA Developers](https://www.xda-developers.com/chatgpt-quietly-rewrites-its-memories-of-you-not-sure-i-like-it/)
- **Prioritisation:** coverage describes "automatic memory prioritization" that keeps things "top of mind" based on how recently and how often you mention them. — [Yahoo Tech](https://tech.yahoo.com/ai/chatgpt/articles/chatgpt-upgrade-makes-ai-chatbots-092633999.html)

**How it works and its controls (Memory FAQ, via search extract; page not fetched directly)**
- Saved memories are details you explicitly asked ChatGPT to remember. "Reference chat history" is a separate setting. Turning off saved memories also turns off chat history. — [OpenAI Memory FAQ](https://help.openai.com/en/articles/8590148-memory-faq)
- Deleting a chat does **not** delete the saved memories that came from it. If you turn off chat history, what was remembered from past chats is deleted from OpenAI systems within 30 days. Temporary Chats neither use nor create memories. — [OpenAI Memory FAQ](https://help.openai.com/en/articles/8590148-memory-faq)
- Newer FAQ versions describe a "memory summary" and an "improved memory" system. Users can go back to the legacy saved-memories system from Settings > Memory. Improved memory is **off by default** in ChatGPT for Healthcare and in Enterprise with Regulated Workspace. — [OpenAI Memory FAQ](https://help.openai.com/en/articles/8590148-memory-faq)
- Separate help article: "How does memory use past conversations". — [OpenAI Help](https://help.openai.com/en/articles/10303002-how-does-memory-use-pastconversations)

**Capacity and tiers**
- OpenAI's Go announcement says Plus has higher limits than Go "for messages, file uploads, memory, and context," and that Pro offers "maximum memory and context." It gives no numbers. — [OpenAI: Introducing ChatGPT Go](https://openai.com/index/introducing-chatgpt-go/)
- No numeric memory cap appeared in OpenAI sources. The per-tier storage figures in the 14 May 2026 release note (Free 500 MB, Go 4 GB, Plus and Business 20 GB, Pro 100 GB) are **file library storage, not memory**. — [ChatGPT release notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes)
- Users have long hit the "memory full" state. A Substack aimed at ADHD users describes the "System Memory Full" message and the workaround of merging memories into fewer entries. — [ADHD with AI (Substack)](https://adhdwithai.substack.com/p/what-to-do-when-chatgpts-memory-fills)
- **Disappearing memories (date not pinned in my extract):** TechRadar reported Reddit users saying saved memories had vanished, including a blank memory panel after saving a recipe. Nothing appeared on OpenAI's status page. Tom's Guide suggested Projects' separate memory spaces may make some memories look missing. — [TechRadar](https://www.techradar.com/ai-platforms-assistants/chatgpt/chatgpt-memories-are-disappearing-for-some-users-heres-what-you-can-do-to-protect-yours); [Tom's Guide](https://www.tomsguide.com/ai/chatgpt/chatgpt-memories-are-disappearing-for-some-users-heres-how-to-protect-yours)

**Import and export**
- Several third-party guides say ChatGPT has **no memory import**, as of 2026. They also say ChatGPT's standard data export does not seem to include saved memories, so users ask ChatGPT to list what it remembers and copy that. — [Medium (Leviim)](https://medium.com/@adi_leviim/can-you-take-your-ai-memory-with-you-52e882e94321); [memoryx.cc](https://memoryx.cc/blog/export-chatgpt-memories/)
- A January 2026 RFC on the MCP GitHub states that "OpenAI's memory can't be exported." — [MCP Discussion #2216](https://github.com/modelcontextprotocol/modelcontextprotocol/discussions/2216)

### Inferences
- ChatGPT memory has moved from user-curated to model-curated. Since June 2026 it consolidates and rewrites memories itself, ranks them by recency and frequency, and shows only a summary that may be partial. This removes the "memory full" chore, but it also removes visibility and control. That makes "human-approved" a sharper contrast for Cognitum than it was in 2024–25.
- Memory is now free on ChatGPT, so "having memory" can't be what anyone pays for. The paid angle has to be control, portability, project separation, and use across tools.
- The note that Business memory "does not affect Codex memory" suggests OpenAI's own products keep separate memories. Even a ChatGPT-only user does not get one unified memory across chat and the coding agent.

### Gaps
- Could not read help.openai.com directly (blocked), so I could not confirm the current exact wording on project-only memory, Free vs Plus memory differences after Dreaming, the countries excluded (EU, UK, Korea?), or whether "memory full" can still occur after Dreaming.
- No official numeric memory capacity (tokens or entries) was found for any tier.
- A third-party guide in the search results claimed OpenAI retires custom GPTs on 11 Dec 2026. I could not verify this or pin it to a specific source.

## 2. Claude, Gemini, Copilot, Perplexity, Meta AI and Grok memory: features, launch dates and changes

### Takeaway
By December 2026, every major consumer assistant has persistent memory, and most offer it free. Claude (Free since 2 Mar 2026) has the most controls: topic-based memory you can edit, per-project memory with an isolation toggle, a list of data it never saves, and memory import. Gemini (past chats since Aug 2025) added memory and chat-history import in March 2026. Copilot (2025) supports view, edit and "forget". Perplexity (Nov 2025) stores memory separately from its models. Grok (Apr 2025) has memory you can toggle. Meta AI could not be researched.

### Cited Findings
**Anthropic Claude (read directly from support.claude.com)**
- **Timeline:** memory reached paid Pro and Max plans in October 2025, after Team and Enterprise. — [AlternativeTo, Oct 2025](https://alternativeto.net/news/2025/10/claude-brings-its-memory-feature-to-pro-and-max-plans/)
- **2 Mar 2026:** memory opened to **Free** users, and a memory import tool launched. MacRumors: "Claude has supported memory for paid plans since October 2025, but there was no option for free users." — [MacRumors, 2026-03-02](https://www.macrumors.com/2026/03/02/anthropic-memory-import-tool/); [WinBuzzer, 2026-03-03](https://winbuzzer.com/2026/03/03/anthropic-drops-memory-paywall-free-claude-users-xcxwbn/); [Android Headlines](https://www.androidheadlines.com/2026/03/claude-memory-free-import-tool-ai-switching.html)
- Parameter reports the import was verified to work with ChatGPT, Gemini and Copilot. — [Parameter](https://parameter.io/claude-makes-switching-from-chatgpt-effortless-with-new-features/)
- **Current plans (help center, read directly):** "Memory is on by default for Free, Pro, Max, and Ultra plans." "On Team and Enterprise plans, owners control whether memory is available." Organizations created on or after 31 Oct 2026 start with memory on. Older organizations start with it off, as do HIPAA, government and Claude for Teachers organizations. — [Claude Help: chat search and memory](https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context)
- **Chat search** is paid-only: "Searching past chats is available to users on paid plans (Pro, Max, Ultra, Team, and Enterprise plans)". — [Claude Help](https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context)
- **Structure:** memory is saved as individual **topics** while you chat, not as summaries after the chat. On Pro, Max and Ultra, a background review links notes, merges duplicates and moves outdated lines under a "History" heading. It does not add new facts. The legacy system was a summary regenerated every 24 hours. — [Claude Help](https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context)
- **Projects:** each project has its own memory. Inside a project, Claude uses that project's memory plus account memory, but not other projects' memory. "To keep a project's memory fully separate, turn off "Use account memory" under Memory on the project's page." — [Claude Help](https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context)
- **Controls:** you can view, edit or delete topics under Settings > Your Claude > Manage. You can tell Claude in chat what to remember or forget. "Pause memory" keeps existing memory but stops using it. "Reset memory" deletes everything. You can turn memory off for a single chat, but only before the first message. — [Claude Help](https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context)
- **Never saved:** "Some information is never saved to memory, even if you ask." "This includes government ID numbers, criminal history, financial account numbers, and immigration status." Sensitive topics (health, politics, religion) are not stored unless the user opts in. Deleting a conversation does not remove the memories generated from it. — [Claude Help](https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context)
- **Within-vendor silo:** Claude Cowork in the cloud shares memory with chat, but local Cowork sessions don't use it. — [Claude Help](https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context)
- **Older, Sep–Oct 2025:** HN threads at the time contrasted Claude's memory, then based on searching raw chat history, with ChatGPT's pre-loaded profile. — [HN: "Claude's memory architecture is the opposite of ChatGPT's"](https://news.ycombinator.com/item?id=45214908); [HN: "Claude Memory"](https://news.ycombinator.com/item?id=45684134)
- **Claude Code:** a third-party guide says Claude Code memory has two parts: CLAUDE.md, the instructions you write, and "auto memory", which is machine-local operational memory, "not a universal cloud memory that follows you everywhere." I did not verify this against official docs. — [laozhang.ai blog](https://blog.laozhang.ai/en/posts/claude-code-memory)
- **Unverified:** Wikipedia says Anthropic introduced "Dreaming" in May 2026. It is described as a research preview that consolidates an agent's persistent memory between sessions for the Managed Agents API. — [Wikipedia: Claude](https://en.wikipedia.org/wiki/Claude_(language_model))

**Google Gemini**
- **13 Aug 2025 (older):** "Personal context" launched, letting Gemini learn from past chats. It started with Gemini 2.5 Pro in select countries for free and paid users. The past-chats toggle is **on by default**. Temporary Chats launched alongside it. — [Google blog](https://blog.google/products/gemini/temporary-chats-privacy-controls/); [9to5Google, 2025-08-13](https://9to5google.com/2025/08/13/gemini-personal-context/); [Android Central](https://www.androidcentral.com/apps-software/ai/gemini-app-personal-context-uses-old-chats-future-personalized-answers-update)
- **Help article:** "Save info and reference past chats in Gemini Apps." — [Gemini Help](https://support.google.com/gemini/answer/16413516)
- **~31 Mar 2026:** Gemini added "Import memory to Gemini". You run a Google-supplied prompt in ChatGPT or Claude, paste the reply into Gemini and click Add memory. It also added "Import chats", which takes a ZIP of full chat history exported from ChatGPT (Data controls) or Claude (Privacy, web or desktop only). — [gHacks, 2026-03-31](https://www.ghacks.net/2026/03/31/google-adds-chatgpt-and-claude-import-tools-to-gemini-for-memory-and-chat-history/); [Gemini Help: Import from other AI platforms](https://support.google.com/gemini/answer/16868299); [PCWorld](https://www.pcworld.com/article/3100804/google-gemini-can-now-import-your-chatgpt-or-claude-chat-history.html); [Google blog: "Make the switch"](https://blog.google/innovation-and-ai/products/gemini-app/switch-to-gemini-app/)
- **Import limits:** prompts and responses only. Project files, attachments and AI-generated images are not imported. Memory import works for free and paid users, but only on personal Google accounts. One source says the EEA, Switzerland and the UK are excluded. Another reports a 5 GB ZIP limit and 5 uploads per day, which I could not verify. — [AlternativeTo](https://alternativeto.net/news/2026/3/google-gemini-now-lets-users-import-memory-context-and-chat-history-from-other-ai-apps); [explainx.ai](https://explainx.ai/blog/import-chatgpt-claude-chat-history-memory-into-gemini-zip-5gb-privacy-training-guide-2026)

**Microsoft Copilot**
- **16 May 2025 (older):** consumer post "AI that doesn't just remember, it gets you". — [Microsoft](https://www.microsoft.com/en-us/microsoft-copilot/for-individuals/do-more-with-ai/general-ai/ai-that-doesnt-just-remember-it-gets-you)
- **Microsoft 365 Copilot** got "Copilot Memory", which remembers preferences, working style and recurring topics. — [Microsoft Tech Community: Introducing Copilot Memory](https://techcommunity.microsoft.com/t5/microsoft-365-copilot-blog/introducing-copilot-memory-a-more-productive-and-personalized-ai/ba-p/4432059); [Thurrott: "Microsoft 365 Copilot Finally Gets Memory"](https://www.thurrott.com/?p=323338)
- **Controls:** you can view, edit or delete memories in Settings, or ask Copilot to forget (example: "Forget that I like science fiction movies"). "Delete all Memory" does not delete conversation history. Turning off personalization makes Copilot forget. Temporary chat keeps sensitive information out of memory. — [Microsoft Support: Manage Copilot Memory](https://support.microsoft.com/topic/b3231eae-9e60-4b3c-ac58-81fddbe56279); [Microsoft Support: M365 Copilot](https://support.microsoft.com/en-US/Microsoft-365-Copilot/manage-copilot-memory-in-microsoft-365-copilot)

**Perplexity**
- **26 Nov 2025:** "AI assistants with memory" launched. Perplexity says it retrieves context from a memory store rather than training on your history, and that it "remembers context across every model we offer." Memory can be turned off, incognito disables it, and data is encrypted. — [Perplexity blog](https://www.perplexity.ai/hub/blog/introducing-ai-assistants-with-memory)
- **18 Jun 2026:** "Perplexity Brain" launched for its Computer agent as a research preview for Max and Enterprise Max. It stores records of the agent's work, and each memory entry links back to the session, file or source it came from. — [MarkTechPost, 2026-06-18](https://www.marktechpost.com/2026/06/18/perplexity-launches-brain/)

**xAI Grok**
- **16 Apr 2025 (older):** memory beta on Grok.com and the iOS and Android apps, not available in the EU or UK. Users can view and delete specific memories, or switch it off in Settings > Data Controls ("Personalize with Memories"). — [TechCrunch, 2025-04-16](https://techcrunch.com/2025/04/16/xai-adds-a-memory-feature-to-grok); [MacRumors, 2025-04-17](https://macrumors.com/2025/04/17/grok-ai-chatbot-gains-memory-feature); [eWeek: "divides users: 'Transparency Matters'"](https://www.eweek.com/news/grok-can-remember-conversations-now/)
- A third-party sync vendor says Grok has no official memory import, though an "Import memory" option has appeared in previews. This source is a competitor and I did not verify it. — [MemoryPlugin blog](https://blog.memoryplugin.com/sync-memory-across-chatgpt-claude-gemini-perplexity-grok/)

### Inferences
- Memory is now **table stakes and mostly free** on ChatGPT, Claude, Gemini, Copilot and Grok. The differences have moved to control: Claude has editable topics, project isolation and a never-save list, while ChatGPT is automatic and opaque.
- Claude's per-project memory with a "Use account memory" toggle is the closest native answer to "per-project separation". It only works inside Claude, and Claude's own local Cowork and Claude Code don't share it.
- Silos exist **within** vendors too: Codex vs ChatGPT, Cowork local vs cloud, and Claude Code machine-local memory. Cognitum's handoff between chat and coding agents targets a gap that each vendor is not closing even for its own products.

### Gaps
- **Meta AI memory:** two searches returned nothing usable. Launch dates and current controls are unknown in these notes.
- Copilot's 2026 changes, and the exact launch date of Microsoft 365 Copilot Memory (the blog post's URL suggests mid-2025), could not be confirmed.
- Gemini: search summaries mention a later rename of "past chats" to "memory" and a "Personal Intelligence" feature that draws on Gmail, Photos and Search history. I couldn't pin a dated primary source, so I left these out of the findings.
- Claude Code, Codex and Cursor memory could not be checked against official docs because the search budget ran out.

## 3. Portability and lock-in: can users move memory between assistants?

### Takeaway
Portability is now **one-way, one-time and lossy**. Claude (Mar 2026) and Gemini (Mar 2026) each built an inbound "switch to us" importer. Users run a prompt in the old assistant and paste the reply, or for Gemini upload a chat ZIP. ChatGPT, the main source of memories, has no import and no clean memory export. There is no sync, no shared format and no official open standard. The only efforts are community and vendor RFCs (MCP discussions, MacPaw's .mem format, Engram, Konshus), and none has been adopted.

### Cited Findings
- **Claude import (read directly):** Settings > Your Claude > "Start import". Claude shows a prompt to run in your current AI service, and you paste the result back and click "Add to memory". It is available on Free, Pro, Max, Ultra, Team and Enterprise, on "the web and Claude Desktop". "Memory imports are experimental and still in active development." Claude "may not always successfully incorporate imported memories." Claude "may not retain imported personal details unrelated to work." Export means viewing memory under Manage or asking Claude to "Write out your memories of me verbatim" and copying it into a local file. No file format is specified. The page shows the date 2 Nov 2026. — [Claude Help: Importing and exporting your memory](https://support.claude.com/en/articles/12123587-importing-and-exporting-your-memory-from-claude)
- Claude's main memory article says: "You can now transfer your memory between Claude and other AI services." It also says saved memory is included in data exports. — [Claude Help](https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context)
- **Conflicting report:** Creati.ai says Claude accepts OpenAI's conversations.json. Maximem says Claude accepts only pasted memory text, not conversations. The official help article describes only the prompt-and-paste flow. — [Creati.ai](https://creati.ai/ai-news/2026-03-04/anthropic-claude-free-memory-feature-chatgpt-data-import-tool-2026/); [Maximem](https://www.maximem.ai/blog/move-chatgpt-memory-to-claude); [Claude Help](https://support.claude.com/en/articles/12123587-importing-and-exporting-your-memory-from-claude)
- Imports are a one-time copy. Anything you tell ChatGPT afterwards doesn't reach Claude unless you import again, and project files, project instructions and custom GPTs stay behind. — [Maximem](https://www.maximem.ai/blog/move-chatgpt-memory-to-claude); [chattomarkdown](https://chattomarkdown.com/blog/switch-from-chatgpt-to-claude/)
- **Gemini** imports both memory (via prompt) and full chat history (via ZIP from ChatGPT or Claude). Attachments, project files and images are not carried over. — [Gemini Help](https://support.google.com/gemini/answer/16868299); [gHacks](https://www.ghacks.net/2026/03/31/google-adds-chatgpt-and-claude-import-tools-to-gemini-for-memory-and-chat-history/)
- **ChatGPT** has no memory import, and its data export reportedly lacks saved memories. — [Medium (Leviim)](https://medium.com/@adi_leviim/can-you-take-your-ai-memory-with-you-52e882e94321); [memoryx.cc](https://memoryx.cc/blog/export-chatgpt-memories/)
- **Standards (none adopted):**
  - The MCP "Memory Portability Tools" RFC (Jan 2026) says OpenAI's memory can't be exported, Claude has no persistent memory API, and Mem0 and Zep use incompatible formats. — [MCP Discussion #2216](https://github.com/modelcontextprotocol/modelcontextprotocol/discussions/2216); [MCP Issue #2043](https://github.com/modelcontextprotocol/modelcontextprotocol/issues/2043)
  - MacPaw's "Portable Memory" is an open, vendor-neutral `.mem` format (spec v1.1), positioned as complementary to MCP. — [GitHub: MacPaw/portable-memory](https://github.com/MacPaw/portable-memory); [spec](https://github.com/MacPaw/portable-memory/blob/main/Spec/portable-memory-spec.md)
  - The Engram spec (Mar 2026, Apache-2.0) is a YAML format, and no project has adopted it natively. — [PLUR blog](https://plur.ai/blog/open-standard-ai-agent-memory/)
  - Konshus published a JSON schema in July 2026. Its own FAQ says it is not yet an adopted standard. — [Konshus](https://konshus.ai/ai-memory-portability-standard)
- **Third-party demand:** many guides and tools exist to move or sync memory, including MemoryPlugin, Membase, MemoryLake, Maximem and Incredible. — [MemoryPlugin](https://blog.memoryplugin.com/sync-memory-across-chatgpt-claude-gemini-perplexity-grok/); [Membase](https://membase.com/blog/share-memory-between-chatgpt-and-claude); [MemoryLake](https://www.memorylake.ai/en/blogs/migrate-chatgpt-memory-to-claude); [Incredible](https://www.incredible.one/blog/transfer-chatgpt-memory)

### Inferences
- The native importers exist to win switchers (inbound only), not to make memory portable. Nobody offers continuous two-way sync. Imports are lossy (Claude drops non-work personal details) and marked experimental. "Tell it once, and every assistant keeps it current" is still unclaimed by any platform.
- Claude's filter for "work-related" imports and Gemini's personal-account-only rule mean students and everyday users may lose personal context when they switch. Cognitum's student and everyday-user audiences could own that.
- Cognitum should watch the MCP portability RFCs. If an MCP memory export and import standard lands, it lowers integration cost, but it also commoditises "memory pipes". Cognitum's defensible value would then be curation and approval, skills, and handoffs rather than storage.

### Gaps
- I found no official OpenAI or Anthropic statement committing to an open or exportable memory format. The search covered this, but the follow-up search for Anthropic's switching statements ran out of budget.
- I could not verify whether ChatGPT's data export (Settings > Data controls) includes the new Dreaming memory summary as of Dec 2026.
- I found nothing on EU GDPR or DMA portability requests applied to AI memory.

## 4. User complaints (Hacker News, X, forums, press-reported Reddit): memory full, wrong or creepy memories, leakage, no visibility, worse answers, privacy

### Takeaway
User complaints cluster into five themes:
1. **Context bleed / no segmentation:** memory from one topic contaminates another, and many users simply turn memory off.
2. **Wrong memories that stick:** bad facts get saved and are then treated as truth.
3. **Opacity:** the "dossier" feeling, summaries that don't show everything, and silent rewriting.
4. **Creepiness and profiling:** unprompted use of names, and fears of ad profiling.
5. **Capacity and reliability:** memory full, vanishing memories, and "forget" that doesn't work.

The complaints span 2024–2026 and have not gone away after the Dreaming upgrade.

### Cited Findings
**Context bleed and segmentation**
- HN (~Oct 2025, per search summary): "I turned off chatGPT memory entirely because it doesn't know how to segment itse..." [title truncated]. Others in the thread said cross-topic recall made answers worse. — [HN item 45662102](https://news.ycombinator.com/item?id=45662102)
- HN (~Sep 2025): "ChatGPT memory seems weird to me. It knows the company I work at and pretty much..." [truncated] — [HN item 45218761](https://news.ycombinator.com/item?id=45218761)
- HN (2026, by item ID): "ChatGPT enable memories by default I think, so it keeps some things about you ac..." [truncated] — [HN item 48919937](https://news.ycombinator.com/item?id=48919937)
- An X user, per the search extract, complained of "too much context bleeding in the new chatgpt memory function." I could not pin the URL, so treat it as unverified.
- Nick Dobos on X (13 Apr 2025): "FYI you can quickly disable ChatGPT memory with the temporary chat button (Or disable it entirely in settings.)" — [X, 2025-04-13](https://x.com/NickADobos/status/1911294986064408868)

**Wrong memories treated as fact**
- OpenAI Developer Community thread (early Dec 2026), titled "ChatGPT introduces incorrect information into memory and repeatedly uses it as fact! Ongoing issue for months". The poster: "This is not an isolated incident, but a continuation of the same fundamental reliability and memory problems I have been reporting for months." — [OpenAI Community](https://community.openai.com/t/chatgpt-introduces-incorrect-information-into-memory-and-repeatedly-uses-it-as-fact-ongoing-issue-for-months/1423982)
- Thread from Aug 2026, titled "ChatGPT recalls saved memory but fails to apply it, and invents plausible context instead of verifying history". A reply, per the search extract: memory recall and context retrieval "are simply nonexistent right now." — [OpenAI Community](https://community.openai.com/t/chatgpt-recalls-saved-memory-but-fails-to-apply-it-and-invents-plausible-context-instead-of-verifying-history/1393739)
- June 2026 report (ZDNet-based): once incorrect information enters ChatGPT's memory, "it becomes surprisingly difficult to dislodge." — [TechBuzz: "ChatGPT's Memory Feature Silently Poisons Answers With Bad Data"](https://www.techbuzz.ai/articles/chatgpt-s-memory-feature-silently-poisons-answers-with-bad-data)
- HN commenter: automated memories are stored as embeddings and searched at runtime, and "can hallucinate". This was summarised by the search tool. — [HN item 45215567](https://news.ycombinator.com/item?id=45215567)

**Opacity, dossiers and rewriting**
- HN (~May 2025): "I don't like ChatGPT's new memory dossier". — [HN item 44052246](https://news.ycombinator.com/item?id=44052246)
- XDA (Jun 2026): "ChatGPT now quietly rewrites its memories of you, and that's both good and unsettling". The help docs say the summary won't show everything remembered. — [XDA](https://www.xda-developers.com/chatgpt-quietly-rewrites-its-memories-of-you-not-sure-i-like-it/)
- X, @TawohAwa (29 Jun 2026): "ChatgGPT is building a file on you. You've never seen most of it. Every conversation adds to it. It studies your patterns to profile your personality, habits, and situation. Even things you never said. Here are 6 prompts to see the full file and erase what you didn't agree to:" — [X, 2026-06-29](https://x.com/TawohAwa/status/2071536885613109574)
- The "System Memory Full" message and users consolidating memories by hand. — [ADHD with AI](https://adhdwithai.substack.com/p/what-to-do-when-chatgpts-memory-fills)

**Creepiness, profiling and privacy**
- April 2025 (older): ChatGPT used users' first names unprompted. Simon Willison called it "creepy and unnecessary", and some users said it continued even after they disabled memory. — [TechCrunch, 2025-04-18](https://techcrunch.com/2025/04/18/chatgpt-is-referring-to-users-by-their-names-unprompted-and-some-find-it-creepy)
- HN commenter, per the search extract: "Their memory implementation is aimed at creating a user profile," linked to fears of future ads. — [HN item 45662102](https://news.ycombinator.com/item?id=45662102)
- X, @rubenhassid (27 Oct 2026): "You've told ChatGPT things you'd never tell Google. By default, your chats are going straight to train the next model. Do these 13 steps to erase your data from OpenAI's servers..." — [X, 2026-10-27](https://x.com/rubenhassid/status/2115050898183352643)
- Grok's launch: eWeek headline "Grok’s Memory Feature Takes Aim at ChatGPT But Divides Users: ‘Transparency Matters’". — [eWeek](https://www.eweek.com/news/grok-can-remember-conversations-now/)

**Reliability of controls**
- Copilot reviewer: "I did have a bit of trouble with the prompt “forget it“. I had to specifically say “forget about this and don’t mention it again“." — [MakeTechEasier](https://maketecheasier.com/microsoft-copilot-memory-personalization-feature)
- A Microsoft forum user, per the search extract: "Copilot keeps telling me the feature is off even though its on". I could not tell which of these two threads it came from. — [MS Tech Community](https://techcommunity.microsoft.com/discussions/microsoft365copilot/copilot-memory-works/4496741/replies/4497850); [Microsoft Q&A](https://learn.microsoft.com/en-us/answers/questions/5605993/copilot-memory-issue)
- ChatGPT memories vanishing, as reported on Reddit and relayed by press. — [TechRadar](https://www.techradar.com/ai-platforms-assistants/chatgpt/chatgpt-memories-are-disappearing-for-some-users-heres-what-you-can-do-to-protect-yours)

**Positive sentiment (for balance)**
- HN, per search extracts: "having it remember items from past chats makes it feel much more personable." On Claude's memory: "I've been using it for the past month and I really like it compared to ChatGPT memory." — [HN: Claude Memory](https://news.ycombinator.com/item?id=45684134); [HN item 45662102](https://news.ycombinator.com/item?id=45662102)
- 2024 launch thread: "Honestly, this makes me more likely to roll my own assistant with the API (or a competitor) than to continue using ChatGPT." — [HN item 39360724](https://news.ycombinator.com/item?id=39360724)

### Inferences
- "Bad memory is worse than no memory." Silently stored wrong facts are the most damaging complaint, and they remain open in Dec 2026, after Dreaming. A human approval step before saving, plus a correction flow, speaks directly to the forum complaints.
- Turning memory off is a common response to context bleed. Users who did that are a good target, because they lose all continuity and could get scoped memory back.
- Fear of a dossier or profile is aimed at the platforms themselves, since the same company owns the model, the memory and (potentially) ads. A neutral, user-owned memory that is visible and auditable can position against that. This is my inference, not something users said.

### Gaps
- **No Reddit quotes:** reddit.com was blocked for both search and fetch. The report writer should source r/ChatGPT, r/ClaudeAI, r/OpenAI, r/GeminiAI and r/singularity quotes separately if needed.
- HN item dates are approximate, inferred from item IDs and search summaries, except where noted. Several HN quotes are search-tool extracts, and I could not confirm them against the full thread or match them to a specific commenter.
- I found no specific complaints about Gemini or Perplexity memory.
- The link between memory and sycophancy was not researched (out of search budget).

## 5. What users explicitly wish native memory did

### Takeaway
Explicit wishes match the complaints. Users want:
- memory scoped by topic or project ("segmentation");
- full visibility of everything stored and erasure of what they "didn't agree to";
- chats that neither feed nor read memory but stay in history;
- archives and backups;
- memory that follows them across assistants.

I found little explicit evidence of demand for team or shared memory.

### Cited Findings
- **Segmentation:** users turn memory off because it "doesn't know how to segment itse[lf]". — [HN item 45662102](https://news.ycombinator.com/item?id=45662102)
- **Consent and visibility:** "see the full file and erase what you didn't agree to". — [X @TawohAwa, 2026-06-29](https://x.com/TawohAwa/status/2071536885613109574)
- **Seeing everything stored:** XDA notes the summary doesn't show everything remembered. — [XDA](https://www.xda-developers.com/chatgpt-quietly-rewrites-its-memories-of-you-not-sure-i-like-it/)
- **Chats in history without memory:** per the search extract, an X user wanted chats that don't affect memory and aren't affected by it, while still being saved to history. Temporary chat is the nearest native option, but it also drops history. Unpinned URL, so unverified. Related official guidance on temporary chat: — [OpenAI on X](https://twitter.com/OpenAI/status/1757470007381082382)
- **Archives and backups:** a Microsoft Q&A thread is titled "copilot needs memory archives" (title only seen). — [Microsoft Q&A](https://learn.microsoft.com/en-us/answers/questions/5858656/copilot-needs-memory-archives)
- **Correcting wrong memories:** forum users ask OpenAI to stop storing and reusing incorrect facts. — [OpenAI Community](https://community.openai.com/t/chatgpt-introduces-incorrect-information-into-memory-and-repeatedly-uses-it-as-fact-ongoing-issue-for-months/1423982)
- **Cross-assistant portability:** the MCP RFC asks for standard memory export and import tools. — [MCP Discussion #2216](https://github.com/modelcontextprotocol/modelcontextprotocol/discussions/2216)
- **Consumer demand for cross-assistant memory:** a crowded set of guides titled "How to sync memory across ChatGPT, Claude, Gemini, Perplexity, Grok". — [MemoryPlugin](https://blog.memoryplugin.com/sync-memory-across-chatgpt-claude-gemini-perplexity-grok/); [Membase](https://membase.com/blog/share-memory-between-chatgpt-and-claude)
- **Native responses to these wishes:**
  - Project isolation: Claude's "Use account memory" toggle. — [Claude Help](https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context)
  - Per-chat opt-out: Claude memory-off per chat, and Temporary Chat in ChatGPT, Gemini and Copilot. — [Claude Help](https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context); [Google blog](https://blog.google/products/gemini/temporary-chats-privacy-controls/); [Microsoft Support](https://support.microsoft.com/topic/b3231eae-9e60-4b3c-ac58-81fddbe56279)
  - Sources linked to memories: Perplexity Brain links each entry to its source session. — [MarkTechPost](https://www.marktechpost.com/2026/06/18/perplexity-launches-brain/)

### Inferences
- **Approval before saving** is not offered natively by any of the platforms researched. ChatGPT and Claude both write memory automatically during chat, and both now consolidate in the background. Cognitum's human-approved model is a real differentiator, and it lines up with the "erase what you didn't agree to" sentiment.
- **Team-shared memory** is absent from native consumer memory. Claude Team and Enterprise give owners control of availability, not a shared knowledge layer. The demand signal for it is weak in these sources, so B2B messaging should lead with cross-tool handoff and admin visibility rather than an assumed pull from users.

### Gaps
- Reddit wishlists ("I wish ChatGPT memory...") could not be accessed.
- No source directly asked for "approval before save". That point is inferred from the complaints about consent and wrong memories.

## 6. Signals that platforms are moving toward portable or open memory (threat vs. help for a third-party layer)

### Takeaway
The signals are mixed. Platforms are opening **inbound** paths (importers, mostly to win switchers) and are investing heavily in proprietary, opaque memory: Dreaming at OpenAI, background review at Anthropic, Brain at Perplexity. No major vendor has committed to an open, two-way memory format. MCP is where portability is being proposed, but only through community RFCs. The near-term picture favours a third-party layer. The main medium-term threat is that free native memory gets "good enough" while switching tools spread.

### Cited Findings
- **Inbound importers:** Claude's import launched 2 Mar 2026 and is described in the press as a tool "to lure ChatGPT users". Gemini's import of memory and chat ZIPs launched in Mar 2026 under the banner "Make the switch". — [MacRumors](https://www.macrumors.com/2026/03/02/anthropic-memory-import-tool/); [Google blog](https://blog.google/innovation-and-ai/products/gemini-app/switch-to-gemini-app/)
- **Proprietary memory investment:**
  - OpenAI Dreaming (Jun 2026). — [OpenAI](https://openai.com/index/chatgpt-memory-dreaming/)
  - Claude background review and History heading. — [Claude Help](https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context)
  - Perplexity Brain (Jun 2026). — [MarkTechPost](https://www.marktechpost.com/2026/06/18/perplexity-launches-brain/)
- **Third-party commentary:** Mem0, a memory-layer company, posted an explainer on X on 30 Jun 2026: "ChatGPT Started Dreaming: How Its Memory Actually Works". — [X @mem0ai](https://x.com/mem0ai/article/2071990201531118063)
- **MCP portability RFCs (not adopted):** — [MCP Discussion #2216](https://github.com/modelcontextprotocol/modelcontextprotocol/discussions/2216); [SEP-1975 / Issue #2043](https://github.com/modelcontextprotocol/modelcontextprotocol/issues/2043)
- **Vendor-neutral formats with no major-platform adoption:** — [MacPaw portable-memory](https://github.com/MacPaw/portable-memory); [PLUR/Engram](https://plur.ai/blog/open-standard-ai-agent-memory/); [Konshus](https://konshus.ai/ai-memory-portability-standard)
- **Fragmented memory inside vendors:**
  - Business memory "does not affect Codex memory". — [ChatGPT Business release notes](https://help.openai.com/en/articles/11391654-chatgpt-business-release-notes)
  - Local Cowork sessions don't use Claude memory. — [Claude Help](https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context)

### Inferences
- **Helps a third-party layer:**
  - No vendor offers sync or outbound export in a usable format, and imports are experimental and lossy.
  - Memory is siloed even within a single vendor.
  - Users distrust opaque, platform-owned profiles.
  - MCP connectors give a neutral layer a way to plug into Claude and ChatGPT. That point comes from the Cognitum brief; I did not research MCP connector availability here.
- **Threatens a third-party layer:**
  - Memory is free everywhere, which lowers willingness to pay for "memory" as such.
  - Built-in one-click importers solve the one-time switching pain.
  - If an MCP memory export and import standard is adopted, platforms could offer native sync and erode "cross-AI memory" as a moat. I found no evidence that this is imminent as of Dec 2026.
- **Positioning:** do not compete on storing memories. Own:
  1. human approval and audit, as an answer to wrong or creepy memories;
  2. continuous cross-tool sync, chat to coding agent included, instead of one-time import;
  3. per-project scoping that works across vendors;
  4. skills and session handoffs, which native memory doesn't cover.

### Gaps
- I found no public statements from OpenAI or Anthropic leaders, such as X posts or interviews, on making memory portable or interoperable. The searches for these ran out of budget.
- Not researched: whether ChatGPT or Claude expose memory to MCP servers or the API, for example Anthropic's API "memory tool" or OpenAI connectors reading memory.
