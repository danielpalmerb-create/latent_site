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
- `netlify/functions/ai.mjs`: secure server function for live AI (optional, see below)
- `netlify.toml`: tells Netlify where the site and function are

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

## What works off Claude
Everything works without an API key. The agent and tutor use built-in versions that run on the visitor's device, the LLM pane in the comparison shows sample answers for its presets, and Listen uses the device's own best voice. Live AI (below) is an optional extra. Never put an API key in the website files themselves, because anyone can read them. It goes only in Netlify's environment variables.

## Updating facts
Prices and plans in `explore.js` (`PRICES`, `PLANS`, `CHECKED`) were checked December 19, 2026, and change often.

---

## Turning on live AI (the LLM side of the demos, the agent and the tutor)

The **specialist** already works everywhere: it runs in each visitor's browser, for free.
The **LLM side** needs a real AI. The file `netlify/functions/ai.mjs` is a small server function that
talks to Claude for your visitors and keeps your API key secret.

Drag-and-drop (Netlify Drop) does not run server functions, so live AI needs a GitHub-connected site:

1. **Get an API key.** Sign up at platform.claude.com, add a payment method, and create an API key.
   Set a **monthly spending limit** there (for example $5) so costs can never surprise you.
2. **Put the files on GitHub.** Create a free account at github.com → New repository (public) →
   "uploading an existing file" → drag in everything from this folder, including the `netlify` folder
   and `netlify.toml` → Commit.
3. **Connect it to Netlify.** In Netlify: Add new project → Import an existing project → GitHub →
   pick your repository → Deploy. (Leave the build command empty.)
4. **Add your key.** In Netlify: Project configuration → Environment variables → Add a variable:
   key `ANTHROPIC_API_KEY`, value = your API key. Then Deploys → Trigger deploy.
5. Open your site. The demo badges should say "Live: Claude".

Built-in protections in `ai.mjs`:
- Uses the cheapest model (Claude Haiku 5.5) by default; Sonnet 5.5 only for the "more capable" demo.
- Answers capped at 600 tokens; requests capped in size.
- About 30 requests per visitor per hour (change with an env variable `LATENT_PER_HOUR`).
- Only this site can call it, and only the three demo tools are allowed.
- A fixed instruction keeps it educational and age-appropriate.

Rough cost: about $0.30 per 1,000 tutor questions on Haiku 5.5 (prices checked Dec 19, 2026).

## Updating the site later

- **GitHub-connected site:** open your repository on github.com → Add file → Upload files → drag in the
  changed files (they replace the old ones) → Commit. Netlify redeploys automatically in about a minute.
- **Drag-and-drop site:** Netlify → your project → Deploys → drag the whole updated folder onto the
  drop area at the bottom.
