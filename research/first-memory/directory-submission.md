# Getting Cognitum verified in Claude and ChatGPT

Today, everyone who adds Cognitum to Claude or ChatGPT does it by hand as a custom connector. The signup site's phone walkthrough has about six steps, plus a warning screen in ChatGPT, and it was built from setting people up one at a time. A listing in each app's own directory replaces that with a search and one tap.

This is a checklist and a draft listing. Nothing has been submitted. Both portals need an owner of a LAM Lab account to sign in and submit.

Requirements below were read on 8 December 2026 from the official pages listed under Sources. Check them again in each portal before submitting; both change often.

## Anthropic: Claude Connectors Directory

- **Where:** the developer portal at https://claude.ai/directory/manage, then Submit new, then MCP connector.
- **Who:** anyone on a paid Claude plan can submit.
- **Server:** a public `https://` URL; OAuth 2.0, since Cognitum acts on a person's own memory.
- **Every tool** needs a `title` and a `readOnlyHint` or `destructiveHint` annotation. Tool names stay at 64 characters or fewer. No single catch-all tool that both reads and writes. Tool descriptions must not contain prompt-injection patterns. Valid calls must return a success response.
- **Listing:** name (up to 100 characters), one-liner (up to 200), description (up to 2,000), 1 to 5 categories, documentation URL, privacy policy URL, support contact, icon, and a URL slug that can never change. Also use cases, company name, website and contact, data handling, and seven compliance acknowledgments.
- **Test and launch:** confirm every tool was run, through a custom connector or MCP Inspector.
- **Test access:** no credentials in the listing. A reviewer emails for test access if sign-in is needed.
- **Review:** an automatic scan, then a Community listing by default; some get human review. Timing depends on the queue. Escalations: mcp-review@anthropic.com.
- **Screenshots:** only for MCP Apps with an interactive interface, so not needed here.

## OpenAI: ChatGPT directory

The help article now redirects to the page "Upload and submit your plugin", so OpenAI files this under plugins.

- **Where:** https://platform.openai.com/plugins, Upload new or existing plugin (a ZIP upload).
- **Who:** organization owners, or members given Apps Management Write. Publishing needs individual or business verification in the organization settings.
- **Server:** a stable, public HTTPS URL; one MCP server per plugin. Auth is OAuth with HTTPS authorization and token URLs and a client mode (provided, dcr or cimd). No API keys, fixed bearer tokens or custom headers in public submissions.
- **Domain verification:** serve the token as plain text at `/.well-known/openai-apps-challenge` on the server's host.
- **Tools** are scanned, including their annotations.
- **Listing:** privacy policy, support, terms of service and website URLs; a square app icon; a demo recording URL; five positive and three negative test cases; release notes.
- **Test access:** reviewer credentials go in the dashboard's Review details, not the ZIP.
- **Review:** timing not stated. A rejection comes by email and can be appealed by replying.

## Draft listing

Wording is taken from the signup site. Check it before you paste it.

- **Name:** Cognitum. The app still says Cognition in places; settle one name first, because the Claude slug is permanent.
- **One-liner:** Shared memory for your AI. Tell ChatGPT or Claude something once, approve it, and both remember it.
- **Description:** Cognitum gives the AI tools you already use one memory you control. Tell Claude or ChatGPT something once and approve it, and every connected AI can use it. Nothing is saved until you approve it. You can open any memory to see where it came from, and delete it any time. It also works with coding agents such as Claude Code, Codex, Cursor and Gemini CLI, so a lesson you teach one agent reaches the others.
- **Categories:** productivity and memory or knowledge, whichever the portals offer.
- **Server URL:** https://www.lamlab.ai/mcp/connector (the link the signup site has people paste today).
- **Pages that exist today (check each is current):** privacy https://www.lamlab.ai/privacy, terms https://www.lamlab.ai/terms, docs https://www.lamlab.ai/docs, support https://www.lamlab.ai/support/chat, website https://www.lamlab.ai.
- **Test cases to write (OpenAI asks for 5 positive, 3 negative):**
  - Positive: save a fact after approval; answer "What do you remember about me?"; recall a saved fact in a new chat; show where a memory came from; delete a memory.
  - Negative: nothing is saved when the person declines; a deleted memory is not recalled; a request with no matching memory says so plainly instead of guessing.

## Action items

Each is marked code or not code.

1. **Pick one name for the listing** (not code). Cognitum or Cognition; the Claude slug can't change later.
2. **Check every connector tool's annotations** (code). A `title`, plus `readOnlyHint` or `destructiveHint`; names of 64 characters or fewer; no tool that both reads and writes.
3. **Serve OpenAI's domain token** (code) at `/.well-known/openai-apps-challenge` on the connector host.
4. **Check OAuth against OpenAI's options** (code): HTTPS authorization and token URLs, a supported client mode, no fixed headers.
5. **Verify the OpenAI organization** (not code): individual or business verification, submitted by an owner.
6. **Record a demo video and write the 8 test cases** (not code), using the drafts above.
7. **Run every tool once through a custom connector** (not code) and tick Test and launch in the Claude portal.
8. **Submit to both directories** (not code) from an owner account with a paid Claude plan, and answer the reviewers' emails for test access.

## Sources

- https://claude.com/docs/connectors/building/submission
- https://claude.com/docs/connectors/building/review-criteria
- https://help.openai.com/en/articles/20001040-submitting-apps-to-the-chatgpt-app-directory (redirects to https://developers.openai.com/apps-sdk/deploy/submission)
