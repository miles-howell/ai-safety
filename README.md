# AI Safety for Everyone

A finite set of questions about how to live in the age of AI.
Live at **safety.plannedpixel.com** (a Planned Pixel project).

Built with [Astro](https://astro.build). The output is plain static HTML/CSS, with a little JavaScript only for the interactive visuals and the theme toggle

## Run it locally

```bash
npm install
npm run dev      # http://localhost:4321, and shows draft pages too
npm run build    # builds the live site into dist/ (drafts left out)
```

## Where things live

| What | Where |
| --- | --- |
| Site name, newsletter, analytics, nav | `src/config.ts` |
| Question pages (MDX) | `src/content/questions/*.mdx` |
| Required fields | `src/content.config.ts`. The build fails if a page or entry is missing one. |
| Interactive visuals | `src/components/visuals/` |
| Colors, fonts, light and dark themes | `src/styles/global.css` |
| Planning docs and outlines | `planning/` |

## Writing rules

- Every factual claim gets a source. If you don't have one yet, use `<Todo>what's missing</Todo>`. It shows as a visible "Needs source" note. Never fill a gap with an unsourced claim.
- Set `kind: essay` for first-person essays and `kind: breakdown` (the default) for neutral breakdowns.
- In breakdowns, keep facts (`kind="known"`) and values (`kind="disagree"`) in separate sections. In "Where people disagree", state each position the way its own supporters would.
- When you change a published page, update `lastReviewed` and add a line to `changes`.

## Deploying (one-time setup)

1. In the repo's **Settings → Pages**, set **Source** to **GitHub Actions**.
2. Set the custom domain to `safety.plannedpixel.com`. The `public/CNAME` file keeps it set.
3. The DNS record should be a `CNAME` from `safety` to `miles-howell.github.io`.
4. Pushing to `main` runs `.github/workflows/deploy.yml` and publishes the site.

## Before launch

- Fill in `buttondown`, `goatcounter`, `contactEmail` and `personalBlog` in `src/config.ts`.
- Work through the `<Todo>` notes on the launch pages.
