# AI Safety for Everyone: Site Plan

Draft, Dec 2, 2026. Nothing here is built yet. Page-by-page outlines are in `outlines/`.

## Direction change (Dec 3, 2026)

This supersedes the civic-participation framing below wherever the two conflict.

- **Core question:** "How does one live in the age of AI?" The project is a *finite blog*: a fixed list of questions (target 12, 8 at minimum), written one at a time, then finished. Ideas that don't make the list go in a parking-lot file.
- **Angle:** the intersection of philosophy, machine learning, AI safety and welfare, and sociology, written by someone who builds these systems and has been unsettled by them.
- **Personal views are now on the site.** This reverses decision #2. There are two page types (`kind` in the questions schema): **essays** (first person, Miles's view) and **breakdowns** (the existing neutral template). Kids, government and healthcare stay as breakdowns.
- **Democratic involvement** remains a belief and appears on About, but is no longer the site's focus. Local communities stay a focus.
- **Removed:** Take Part, Current State and the events tracker (all still in git history). Useful Springfield contact details were folded into the government and kids pages.
- **Site structure:** a short Home, a Questions index with summaries, and a long About. Privacy and 404 stay.
- **Open:** the site name ("AI Safety for Everyone" is now a placeholder), the essay template, and the reading-level target for essays.

## Decisions so far (Dec 2, superseded where noted above)

| # | Topic | Decision |
| --- | --- | --- |
| 1 | Home | `safety.plannedpixel.com`. Planned Pixel is a personal name rather than a business, so a subdomain doesn't create a conflict. |
| 2 | Miles's personal views | Kept on a separate personal blog for now. The site stays educational and neutral. |
| 3 | Donations | None at launch, because there's no entity to receive them. The About page says "funded personally by Miles; no outside money." |
| 4 | Visuals | Decided per question. Each question page gets at least one visual so no page is a wall of text. |
| 5 | Content | Miles writes and reviews everything. Guests are quoted from interviews; a teacher might write a section in specific cases. |
| 6 | Reading level | Target about 8th grade. English only for now. |
| 7 | Tracker | "Current state of affairs" and the events/decisions tracker are one section. It launches with the state of affairs; ongoing tracking depends on free time and friends helping. |
| 8 | Launch scope | Home, 2 question pages, Take Part, Current State, About, newsletter. |
| 9 | Newsletter / analytics | Buttondown (free tier). Privacy-friendly analytics with no cookies: GoatCounter (free for non-commercial use) or Cloudflare Web Analytics (free). |
| 10 | Build tool | **Astro**, with Pages CMS added for the tracker once friends contribute. See comparison below. |
| 11 | Hosting | GitHub Pages, same as plannedpixel. Cloudflare Pages remains a fallback. |
| 12 | Style | Daylight Pixel look, reworked for a general audience, with a dark mode. |
| 13 | Site name | "AI Safety for Everyone", with "a Planned Pixel project" in the footer (for now). |
| 14 | Bio | From Republic, MO; works in IT in Springfield. Name neither the employer nor the industry. |
| — | Partners | Not contacting AISAP or the AI User Safety Initiative. Both focus on *using* AI safely, but many people we're trying to reach don't use AI or dislike it. |

### Positioning that came out of these answers

Many of the people this site is for **don't use AI, or dislike it**, and still want a say. That shapes the whole site:

- Never assume the reader uses AI. There's no "how to prompt safely" content; that's what other groups already cover.
- Working headline idea: **"You don't have to use AI to have a say in it."**
- Lead with harms already happening locally (Flock cameras, kids, healthcare), then build up to the bigger questions.

## Build tool options (decision #10)

The hard requirements:

- Many pages share one template: question pages, tracker entries, updates.
- Each question needs its own interactive visual placed in the middle of the text.
- The output must be plain static files for GitHub Pages.
- It must have a dark mode.
- Ideally, friends can add tracker entries without touching code.

| Option | How it works | Pros | Cons |
| --- | --- | --- | --- |
| **Hand-built HTML** (like plannedpixel) | Write every page as HTML, with one shared CSS file | Nothing to install or learn. Nothing breaks when dependencies update. Full control. | The header, footer and question template are copy-pasted into every page, so one nav change means editing every file. The tracker is hand-edited HTML. Friends can't easily help. Gets painful past about 15 pages. |
| **Eleventy (11ty)** | Content in Markdown, layouts in templates; outputs plain HTML | Simple, stable and fast. Ships **zero JavaScript** unless you add it. Tracker entries can be one data file each. Your plannedpixel CSS carries over as-is. Small, slow-moving dependency tree. | Visuals in the middle of a Markdown page go in through shortcodes or web components, which works but is clunkier. No built-in check that each page has the required fields (sources, review date), so you'd add your own. Needs a GitHub Actions build step. |
| **Astro** | Markdown or MDX pages, plus components; outputs static HTML | **MDX lets you drop a visual straight into the text** (`<WhereIsTheLine />` mid-article), which suits "visuals vary by question." Content collections **validate the fields** on every question and tracker entry, so a friend who forgets a source gets a build error instead of a broken page. Still ships zero JS by default; each interactive visual loads only its own script. Built-in image optimization. | More concepts to learn (components, collections, its config). Larger dependency tree that changes more often, with occasional upgrade chores. Needs a GitHub Actions build step. |
| **Jekyll** | GitHub Pages' built-in generator | GitHub builds it for you, with no Actions setup. Markdown content. | Aging Ruby tooling. GitHub's built-in build only allows a short list of plugins. Embedding interactive visuals is awkward. Slow local setup. |
| **Hugo** | One-binary generator | Very fast, with no Node or Ruby dependencies. | Go templates are hard to read and write. Interactive JS visuals are a second-class concern. |
| **Hosted CMS** (WordPress, Ghost, Squarespace) | Edit in a web dashboard | Non-technical friends can post easily. | Monthly cost. Leaves GitHub Pages. Custom interactive visuals are hard to add. Most come with tracking you'd then have to remove. A poor fit for "open source, no ads." |

**Add-on for any generator option: a Git-based editor such as Decap CMS or Pages CMS.** It gives friends a simple web form (for example, "Add tracker entry"). Saving the form makes a commit to the repo, so there's no server, no cost, and everything stays open source and reviewable. Pages CMS is the simpler one to set up.

**Decided: Astro, with Pages CMS for the tracker once friends start helping.**

- The two things that make this site different are visuals that vary per question and content that has to stay sourced and current. Those are what Astro's MDX and validated collections handle well.
- If you'd rather keep a small, slow-changing toolchain closer to how plannedpixel is built, Eleventy is a close second. It can do everything here with somewhat more manual wiring.
- I'd avoid staying hand-built. The tracker and the shared question template will outgrow it within the first few months.

## Site map

```
/                       Home
/questions/             The Questions (index)
/questions/kids/        Kids and AI                      ← launch
/questions/government/  How should government use AI?   ← launch (Flock)
/questions/healthcare/  AI in healthcare                 ← second wave
/questions/<more>/      Rows from the worksheet table, added over time
/take-part/             Take Part (was starting question #3, "what can I do?")
/now/                   Current State: where things stand + decisions/events tracker
/now/<entry>/           (optional) detail page per tracker item
/things-people-say/     Common objections, answered neutrally   ← second wave
/about/                 Mission, bio, what we won't do, funding, corrections, changelog
/updates/               Newsletter archive (or link out to Buttondown's archive)
/privacy/
```

Main navigation (5 items, so it stays readable on a phone): **Questions · Take Part · Current State · About**, plus a **Subscribe** button.

Starting question #3 ("What can someone with no technical background do?") is the *Take Part* page itself. A separate question page would duplicate it.

## Design direction: Daylight Pixel for a general audience

**Keep:**
- Inter for body text
- Silkscreen pixel-font labels (`01 / The questions`)
- hard ink drop shadows on cards and buttons
- the paper-and-ink palette
- one 88x31 button in the footer linking back to plannedpixel

**Change for a general audience:**
- Body text at 18px rather than 16, with shorter line lengths (about 65 characters).
- Silkscreen **only** for short labels, never headings or body text. It's hard to read for older visitors.
- No in-jokes or dev references ("days since last build failure," "hotlink it like it's 1999").
- Bigger tap targets. Plain words on buttons: "Read the breakdown," not "Explore."
- A fixed set of icons for the breakdown parts (Known / Uncertain / Disagree / Facts vs Values / Who decides), so readers learn the pattern once.
- Use the accent colors to *mean* something, consistently on every page:
  - Facts = blue (`--svc-1`)
  - Values = magenta (`--svc-2`)
  - What you can do = green (`--svc-3`)

**Dark mode ("Night Pixel"):**
- Background: deep ink `#0b0d33` → near-black navy.
- Text: paper `#f6f6fb`.
- Hard shadows become light outlines, since dark shadows vanish on a dark background.
- Accent colors are lifted for contrast.
- Follows the system setting by default, with a manual toggle in the header that is remembered per visitor.

**Accessibility:**
- WCAG AA contrast in both themes.
- Every visual has a text equivalent (a table or a summary) for screen readers and for printing.
- Respects reduced-motion settings.
- Works without JavaScript; visuals fall back to a static image plus a table.

## Content rules (apply to every page)

- Every factual claim has a source link. Every question page shows "Last reviewed: <date>."
- Facts and values are visibly separated (see the question template).
- No ads, no sales, no candidate endorsements, nothing outside AI safety (worksheet 1.7).
- Corrections are made in place, with a dated note at the bottom of the page and a row in the public changelog.

## Status

The first build is done (Dec 2, 2026): Home, Questions index, Government and Kids question pages, Take Part, Current State with 7 seed tracker entries, About, Privacy and 404. Healthcare exists as a draft (`status: draft`), visible only in `npm run dev`.

### Before launch
- Accounts: Buttondown username, GoatCounter code, a project contact email, the personal blog URL (all in `src/config.ts`).
- Research the `<Todo>` items on the launch pages: Springfield's ALPR policy and public comment rules, local school district AI policies, Missouri bills and laws, documented cases for the kids page.
- Interviews for the "Voices" sections.
- GitHub Pages settings and DNS (see README).
