# Latent: AI education website

A static website: plain HTML, CSS and JavaScript with no build step. Any static host can serve it.

## Files
- `index.html`: the page shell (header, menus, tutor, player)
- `styles.css`: all styling and animations
- `content.js`: the four level pages, timeline, glossary, minerals, facts, formula explainers, sources
- `explore.js`: Uses, Costs, Choosing an AI and Debates content, plus prices
- `deep.js`: the "Build one yourself" chapters, code samples, extra glossary, quiz questions and formulas
- `labs.js`: the interactive labs (network trainer, digit reader, robot, code reader and others)
- `play.js`: more labs and games that need no API (animal guesser, text sorter, mini language model, flashcards and others)
- `app.js`: router, pages and every interactive demo
- `fx.js`: visual effects (aurora, spotlights, reveals, decode headlines)
- `netlify.toml`: tells Netlify where the site is

## Put it online for free (easiest: Netlify Drop)
1. Unzip this folder.
2. Go to https://app.netlify.com/drop and drag the unzipped folder onto the page.
3. You get a live address ending in `netlify.app`. Sign up for a free account to claim it, so it doesn't expire, and rename it under Site settings.
4. To update later, drag the new folder onto your site's Deploys page.

## Alternative: GitHub Pages (free)
1. Create a free GitHub account and a new public repository.
2. Upload all these files to it (Add file → Upload files).
3. Settings → Pages → deploy from the `main` branch, root folder.
4. Your site appears at `https://<username>.github.io/<repository>/` after a minute or two.

## Pages and addresses
Pages use addresses like `yoursite.com/#primary`, which work on every host with no setup.

## No API, no cost
Every feature runs in the visitor's browser. There is no API key, no server function and nothing to pay for beyond hosting.

## Updating facts
Prices and plans in `explore.js` (`PRICES`, `PLANS`, `CHECKED`) were checked December 19, 2026, and change often.

## Updating the site later

- **GitHub-connected site:** open your repository on github.com → Add file → Upload files → drag in the
  changed files (they replace the old ones) → Commit. Netlify redeploys automatically in about a minute.
- **Drag-and-drop site:** Netlify → your project → Deploys → drag the whole updated folder onto the
  drop area at the bottom.
