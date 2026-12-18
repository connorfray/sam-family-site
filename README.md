# SAM family site

A static landing page for the SAM family: six open source projects (MIT license) for people who manage software renewals, vendors and licenses.

- **SAM Runway**: a local-first renewals and software asset dashboard (the flagship).
- **SAM Daybook**: a local daily notes app for vendor and renewal work.
- **SAM Ask**: an MCP server with contract and deal math tools and read-only tools over Runway and Daybook.
- **SAM Agent**: a Claude Code agent that drafts renewal, negotiation and budget tie-out work with SAM Ask's math and its own checks tools, for a person to check.
- **SAM Seat Calculator**: a one-page AI seat cost calculator.
- **SAM Lab**: a scorecard of a free local model beside Claude on 20 public contract-extraction tasks.

The page is plain HTML, one CSS file and one small JS file. There is no framework, no build step and no request to any other site. It works opened from disk and from any static host, including under a subpath, because every link to its own files is relative. The Runway demo buttons open the live demo, which the SAM Runway repository rebuilds every morning on GitHub Pages.

Everything shown is invented demo data for one fictional company, Larkfield Group. The one exception is SAM Lab, whose test contracts are public filings from the CUAD dataset.

![The page on a desktop screen, dark mode](docs/screenshot-desktop.png)

A phone-width capture in light mode is in [docs/screenshot-mobile.png](docs/screenshot-mobile.png).

## What is in the folder

| Path | What it is |
|---|---|
| `index.html` | The landing page |
| `assets/site.css` | Styles, light and dark, taken from Runway's Vivid theme |
| `assets/site.js` | The config object (owner name, repo URLs) and about 15 lines that apply it |
| `assets/img/` | Screenshots copied from the project repos, the link-preview card (`og-card.jpg`) and the quokka sprite |
| `_redirects` | Sends the old `/runway-demo/` address to the live Runway demo (Cloudflare only; GitHub Pages ignores it) |
| `seat-calculator/` | The built SAM Seat Calculator |
| `preview.mjs` | A tiny local static server for previewing, no dependencies |
| `wrangler.jsonc`, `.assetsignore` | Cloudflare config for a static-assets deploy |
| `docs/` | Two screenshots of the page |

## Preview

Open `index.html` in a browser. That is enough: the page and the calculator work from disk, and the Runway demo buttons open the live demo online.

To preview over HTTP, as a host would serve it:

```powershell
node preview.mjs
```

Then open http://127.0.0.1:8842/. Pass another port as the first argument if 8842 is taken, for example `node preview.mjs 8850`. The server binds to 127.0.0.1 only and serves this folder only.

## Settings in `assets/site.js`

All of them are in one object at the top of `assets/site.js`:

| Setting | Now | What to do |
|---|---|---|
| `OWNER_NAME` | `"Connor Fray"` | Done. The same name is also in the page itself, so it reads right without JavaScript. |
| `REPOS` | `https://github.com/connorfray/` plus `sam-runway`, `sam-daybook`, `sam-ask`, `sam-seat-calculator` and `sam-lab` | Done. These are the GitHub names; the local folders keep their working names. |
| `REPO_LINKS_LIVE` | `true` | Done. The repositories are public, so the "Source code" buttons and the footer links are on. Set it to `false` to hide them again. |

## Deploy

The page is live at https://sam-family-site.cfray.workers.dev, deployed with the Cloudflare steps below. Both paths serve the folder as it is.

### Cloudflare (Workers static assets)

`wrangler.jsonc` points at this folder and has no Worker script, so only static files are served. `.assetsignore` keeps the README, `docs/`, the preview server and the config files out of the upload.

```powershell
npx wrangler@latest login
npx wrangler@latest deploy
```

The site is published on a `workers.dev` address. A custom domain can be attached afterwards in the Cloudflare dashboard. The `name` in `wrangler.jsonc` (`sam-family-site`) sets that address.

### GitHub Pages

1. Push this repository to GitHub.
2. In the repository, open Settings, then Pages.
3. Under "Build and deployment", choose "Deploy from a branch", pick the default branch and the `/ (root)` folder, and save.

The site is then served at `https://<user>.github.io/<repo>/`. It works under that subpath because every link to its own files is relative. No Jekyll features are used. If Pages ever skips a file, add an empty `.nojekyll` file at the root.

## The Runway demo and the embedded calculator

**Runway demo.** Nothing to update here. The SAM Runway repository (`sam-runway`, local folder `renewal-runway`) rebuilds its live demo every morning at https://connorfray.github.io/sam-runway/ with its own workflow (`.github/workflows/demo.yml`). This page links to it, and `_redirects` sends the address this site used before, `/runway-demo/`, there.

**Seat calculator.** The copy here differs from the calculator repo's own `dist` in three small ways, so that it works from a subfolder and from disk:

1. It was built in a temporary copy of the repo with `base: "./"` added to `vite.config.ts`, so asset paths are relative.
2. In `seat-calculator/index.html` the script tag is `<script defer src=...>`, not `<script type="module" crossorigin src=...>`, and the stylesheet link has no `crossorigin` attribute. Browsers refuse module scripts from `file://`, and the bundle has no imports or exports, so a deferred classic script behaves the same.
3. A "Back to the SAM family page" link was added to its footer, and the `_headers` file was left out (it sets `X-Frame-Options` for a root deploy and has no effect in a subfolder).

To rebuild: copy the SAM Seat Calculator repo (`sam-seat-calculator`, local folder `seat-cost-model`) somewhere temporary, add `base: "./"` to its Vite config, run `npm ci` and `npm run build`, copy `dist\index.html` and `dist\assets` here, and reapply points 2 and 3.

## Decisions made while building

The owner was away, so these were decided without asking.

- **"Open source" wording.** At first the page said "five linked projects", because no license had been chosen. All the projects are MIT licensed, so the page says "open source" and names the license.
- **Source links are off until the repositories are public.** See `REPO_LINKS_LIVE` above. A link to a repository that is private or missing reads badly.
- **"11 views plus Settings".** The Runway README's table lists eleven working views and Settings.
- **SAM Ask is described with its limits.** The six tools that read from Runway and Daybook are off by default and, per its README, have been run against the demo data of both apps and never against anyone's real data. The page says so.
- **The two SAM Ask examples** use figures recorded in that README's worked examples (contracts LF-003 and LF-001, "today" fixed at 2027-01-15). The wording of the questions is illustrative, and the page says that too.
- **SAM Lab.** The headline is the local model (stock `gpt-oss:20b`) at 18 of 20 correct with 0 unsupported claims when a quote is required, with Claude Opus 5.5 giving the same answer on all 20 tasks. Answering alone, the local model scored 18 and Claude 17. The Claude half cost $0.96. The page carries the README's own cautions: one run of each kind on 20 short contracts, a one-task difference means nothing, the two shared misses are arguable labels, and an earlier modified build of the same model scored 13 of 20.
- **"No cloud" is scoped to the apps.** SAM Ask is used by an AI assistant, and SAM Lab's Claude half calls a cloud API, so the principle is worded about Runway and Daybook.
- **SAM Agent** is described from its own README and its latest published scenario run (7 of 7 passing). The page says results vary from run to run, and that the agent runs in Claude Code, so the documents it reads go to the model. The two examples are the planted-instruction scenario and the budget tie-out scenario, with the requests shortened. The tie-out figures ($318,135 of actuals, $138,000 open on purchase orders no budget line explains) come from that run's memo, on the invented Larkfield exports.
- **SAM Ask lists sixteen tools**: the ten contract and judgement tools and the six deal math tools added with SAM Agent. The six app tools are described separately, as before.
- **No hosted Daybook demo.** Daybook is a Windows app with a local server. The page shows screenshots and says it is built to run locally.
- **Design.** Colors, the brand gradient, glass controls, soft cards and accent bands come from Runway's Vivid theme (`web/themes/vivid/vivid.css` and `palette.md`), with the same contrast-checked ink tokens. Dark mode follows the system setting. The system font stack is used, as in Runway, so no font files are loaded.
- **The diagram** is two inline SVGs, one wide and one narrow, swapped at 720 px, so the labels stay readable on a phone.
- **The quokka** appears once, in "How this was built". It is the front-facing sprite from Runway's `web/quokka.js`, saved as a PNG. It blinks, and stays still for people who ask for reduced motion.
- **No names.** The page names no real company, person or employer, only the product integrations the READMEs name (Excel, ServiceNow, Microsoft Entra, Claude, Ollama) and the CUAD dataset.

## How this was built

The site was specified and directed by Connor Fray. The code was written by Claude Code, Anthropic's coding agent.

## License

MIT, copyright Connor Fray. See [LICENSE](LICENSE).
