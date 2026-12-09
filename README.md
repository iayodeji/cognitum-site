# Cognitum signup site

One self-contained page that changes for whoever opens it: students, builders, everyday people and teams.

Live: https://iayodeji.github.io/cognitum-site/

Send people straight to their version with a link ending in `#students`, `#builders`, `#everyday` or `#teams`.

## Editing

- The page lives in `src/index.html` (HTML, CSS and JS in one file).
- The mascot is `assets/brain.png`. The build embeds it in the page, so the page is still one file.
- `assets/og.png` is the preview image WhatsApp, Slack and X show when the link is shared.

## Cognitum website and workspace (`/cognition/`)

A redesign of lamlab.ai/cognition, built to the Cognitum style (plum, lilac kept, tape orange forgotten, bone new):

- `src/cognition/index.html`: the website. Hero memory garden, the "correct it once" relay, the embedded workspace, trust, pricing and questions.
- `src/cognition/workspace.html`: the sample workspace. Ask, Memory (garden plus card collection), Skills and Activity. Changes stay in the tab.
- `src/cognition/workspace-2.html`: iteration 2 of the workspace, a more serious take on the same design: title bar, captioned panels, a status line, monospace ids, and a Cards or List switch for the collection.
- `src/cognition/workspace.js`: the workspace behaviour, shared by both iterations.
- `src/cognition/setup.html`: setup. One-click sign-in with Claude or ChatGPT, then one prompt that saves your first memory. Below it, manual setup for desktop (paste the connector link) and the terminal installer for coding agents. Sign-in and the save are simulated in this preview.
- `src/cognition/shared.js` and `shared.css`: sample records, the collectible card, pixel icons and the memory garden (Canvas 2D, no libraries).

Open a view directly with `workspace.html?view=memory` (or `skills`, `activity`, `conversation`), add `&repo=design` for the second sample repository, and `&embed=1` to drop the side rail.

## Build and check

```sh
npm run build   # writes dist/index.html and dist/cognition/
npm install && npx playwright install chromium
npm test        # walks every scene for every audience at 13 screen sizes, then every /cognition view at 6
```

The check fails on script errors, anything wider than the screen, or a scene with no room to read, and it also resizes the window mid-visit. Scenes that need a short scroll on very small screens are listed but don't fail.

## Deploying

Every push to `main` runs `.github/workflows/pages.yml`: build, check, then publish to GitHub Pages. Pull requests get the build and the check, but aren't published.

One-time setup: in the repo's Settings → Pages, set "Source" to "GitHub Actions".
