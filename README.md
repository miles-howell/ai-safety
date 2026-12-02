# AI Safety for Everyone

The hard questions about AI, broken down in plain English, so anyone can take part in deciding what comes next.
Live at **safety.plannedpixel.com** (a Planned Pixel project).

Built with [Astro](https://astro.build). The output is plain static HTML/CSS, with a little JavaScript only for the interactive visuals and the theme toggle.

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
| Tracker entries (one YAML file each) | `src/content/tracker/*.yaml` |
| Required fields for both | `src/content.config.ts`. The build fails if a page or entry is missing one. |
| Interactive visuals | `src/components/visuals/` |
| Colors, fonts, light and dark themes | `src/styles/global.css` |
| Planning docs and outlines | `planning/` |

## Writing rules

- Every factual claim gets a source. If you don't have one yet, use `<Todo>what's missing</Todo>`. It shows as a visible "Needs source" note. Never fill a gap with an unsourced claim.
- Keep facts (`kind="known"`) and values (`kind="disagree"`) in separate sections.
- In "Where people disagree", state each position the way its own supporters would.
- When you change a published page, update `lastReviewed` and add a line to `changes`.

## Adding a tracker entry

Copy any file in `src/content/tracker/`, rename it `YYYY-MM-DD-short-name.yaml`, and fill it in. Use `status: upcoming` for meetings, hearings and deadlines; those show under "Upcoming dates" on the Current State page.

## Deploying (one-time setup)

1. In the repo's **Settings → Pages**, set **Source** to **GitHub Actions**.
2. Set the custom domain to `safety.plannedpixel.com`. The `public/CNAME` file keeps it set.
3. The DNS record should be a `CNAME` from `safety` to `miles-howell.github.io`.
4. Pushing to `main` runs `.github/workflows/deploy.yml` and publishes the site.

## Before launch

- Fill in `buttondown`, `goatcounter`, `contactEmail` and `personalBlog` in `src/config.ts`.
- Work through the `<Todo>` notes on the launch pages.
