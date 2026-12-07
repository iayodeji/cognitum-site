# Cognitum signup site

One self-contained page that changes for whoever opens it: students, builders, everyday people and teams.

Live: https://iayodeji.github.io/cognitum-site/

Send people straight to their version with a link ending in `#students`, `#builders`, `#everyday` or `#teams`.

## Editing

- The page lives in `src/index.html` (HTML, CSS and JS in one file).
- The mascot is `assets/brain.png`. The build embeds it in the page, so the page is still one file.
- `assets/og.png` is the preview image WhatsApp, Slack and X show when the link is shared.

## Build and check

```sh
npm run build   # writes dist/index.html
npm install && npx playwright install chromium
npm test        # walks every scene for every audience at 13 screen sizes
```

The check fails on script errors, anything wider than the screen, or a scene with no room to read, and it also resizes the window mid-visit. Scenes that need a short scroll on very small screens are listed but don't fail.

## Deploying

Every push to `main` runs `.github/workflows/pages.yml`: build, check, then publish to GitHub Pages. Pull requests get the build and the check, but aren't published.

One-time setup: in the repo's Settings → Pages, set "Source" to "GitHub Actions".
