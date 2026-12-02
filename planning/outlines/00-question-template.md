# Question page template

Every page in `/questions/` uses this structure, so readers learn it once. Sections marked *(visual)* are where that question's custom visual usually goes. The visual can go anywhere it fits best.

## Frontmatter (each field is checked when the site builds)

```yaml
title: "Should kids use AI, and how?"
short: "One sentence a neighbor would understand."
status: draft | published
lastReviewed: 2026-12-02
nextReview: 2027-03-01          # shows a "may be out of date" note after this date
related: [government, healthcare]
sources: [...]                  # every source cited on the page
```

## Page structure

0. **Label + title.** `01 / The questions` in pixel font, then the question as an H1 in plain words.
1. **The short version.** 2–3 sentences, no jargon. Someone who reads only this still learns something.
2. **Why it matters around here.** Bring it home with something local and specific: a Springfield, Missouri or school-district example.
3. **What we know** *(Facts, blue).* Bulleted, and every bullet has a source.
4. **What we don't know yet** *(Uncertain).* Open questions that more research or time *could* settle.
5. **Where people disagree** *(Values, magenta).* The main positions, each stated the way its own supporters would say it (a "steelman"). We don't pick a winner. Includes a callout on why facts alone can't settle this part.
6. **The visual** *(varies by question).* Interactive, but it must work without JS and have a text equivalent.
7. **Who decides?** A simple chain or diagram of who holds which decision: parents, schools, city, state, federal, companies.
8. **What you can do** *(green).* 2–4 concrete actions, each linking to the right part of *Take Part* or a *Current State* entry. Always include one that takes 5 minutes.
9. **Voices.** 1–3 short quotes from interviews (teacher, nurse, resident, official), with name and role, or "anonymous" if they ask.
10. **Talk about it.** 2–3 conversation starters to use at dinner or work. This supports the "talk with people around you" action from the worksheet (6.7).
11. **Sources.** Numbered list with links.
12. **Changes to this page.** Dated list of updates and corrections.
13. **Footer CTA.** Newsletter signup, plus "Next question →".

## Rules

- 800–1,500 words of text at most. If it's longer, split it or turn part of it into the visual.
- Each position in "Where people disagree" gets roughly equal space.
- Nothing in sections 1–8 says what *Miles* thinks. Personal views go on the separate blog.
