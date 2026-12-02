# Current State `/now/` (launch)

This is the state of affairs and the events/decisions tracker combined into one page (decision #7). It launches with a snapshot; ongoing tracking grows as time and friends allow.

## Top: "Where things stand" snapshot
- A short summary per level, 3–5 sentences each, with a "Last updated" date.
- **Springfield / Southwest Missouri:** the Flock camera review, any school district AI policies, and local hospital AI use.
- **Missouri:** AI-related bills and laws, such as deepfakes and data privacy. TODO: research the current session.
- **Federal:** for example:
  - the White House Accord on Super Intelligence (Sept 29, 2026): voluntary, no penalties, no public audit requirement, no government enforcement role
  - Sanders' AI Data Center Moratorium Act (Mar 2026) and Ban Artificial Superintelligence Act (Sept 2026)
  - his Dec 2, 2026 national-emergency speech
  - state-preemption fights
- **Elsewhere, worth knowing:** for example, Excelsior Springs removing Flock cameras, and the Meta $17.1B state AG settlement (as a precedent for state action on tech harms to kids).

Wording note: describe bills and accords neutrally (what they do, who supports them, who opposes them, and why). Miles's opinions on them go on his blog.

## Middle: Upcoming. Dates you can act on
A chronological list of things like council meetings with AI items, school board meetings, comment deadlines and bill hearings. Each one has:
- date
- level badge
- what's happening
- how to participate (a link to the Take Part section)
- source

Also "Add to calendar" (an .ics file per entry) and an empty state: "Nothing on the calendar right now. Know of something? Tell us."

## Bottom: The tracker
Filterable by level and by topic. Topics match the question pages: kids, government, healthcare, jobs, data, deepfakes, and so on.

### Entry fields (one data file per entry, checked when the site builds)
```yaml
title: "Springfield council sends Flock camera review to committee"
date: 2026-09-22
level: local | state | federal | other
place: "Springfield, MO"
topics: [government, surveillance]
status: proposed | in-committee | passed | failed | in-effect | withdrawn | ongoing
summary: "One or two neutral sentences."
howToWeighIn: "Optional: what a reader can do and by when."
relatedQuestion: government
sources: [{title, url, date}]
addedBy: "miles"            # or a friend's handle, for credit
lastChecked: 2026-12-02
```

### Seed entries from the worksheet fact check
- Springfield Flock review to committee, with residents cited (2026-09-22)
- Excelsior Springs votes to remove Flock cameras (2026-10-19)
- White House Accord on Super Intelligence signed (2026-09-29)
- AI Data Center Moratorium Act introduced (2026-03)
- Ban Artificial Superintelligence Act introduced (2026-09)
- Sanders calls AI a national emergency on the Senate floor (2026-12-02)
- Meta $17.1B multistate settlement over harms to kids (2026-08-26)

## Contributor workflow (for friends, later)
- Phase 1: Miles adds entries.
- Phase 2: friends use a Pages CMS form, which opens a pull request; Miles reviews and merges.
- Have a short "How to add an entry" guide in the repo covering neutral wording, linking a primary source, and what counts as AI-related.

## Simple checks to keep it honest
- If an entry's `lastChecked` is older than 90 days, show "may be out of date."
- If the snapshot's "Last updated" is older than 60 days, show a banner.
