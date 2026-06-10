# SEO Audit Framework

A repeatable, evidence-based SEO audit system for e-commerce sites — particularly useful for recovery scenarios (toxic backlink profiles, post-update rankings loss). Produces a scored `/100` report with a 8-category breakdown and a prioritised action plan.

Built and refined through real client engagements. Generalised for reuse.

---

## What's in this repo

| File / Folder | What it is |
|---|---|
| `seo-audit-sop.md` | The core audit SOP — 8 weighted categories, step-by-step instructions, pass/fail thresholds, what to record at each step |
| `how-to-use.md` | Start here — explains the workflow, what tools you need, how scoring works, and common mistakes |
| `pitch-template/` | Static HTML pitch deck to present audit findings to a client |
| `pitch-template/index.html` | Overview page — score ring, stat cards, 6-phase navigation |
| `pitch-template/phase-template.html` | Single-phase template — copy and customise for each analysis phase |
| `pitch-template/assets/styles.css` | Full design system (deep teal + warm sand palette) |
| `pitch-template/assets/nav.js` | Minimal JS: copy buttons, nav active state, animated score rings and bars |

---

## How to use the SOP

1. Read `how-to-use.md` first.
2. Work through `seo-audit-sop.md` top-to-bottom.
3. You need: **Google Search Console** access, **one backlink tool** (Ahrefs or Semrush), **Screaming Frog**, **Lighthouse** (or PageSpeed Insights).
4. Score each of the 8 categories as you go; total to `/100` in Section 9.
5. Output: a Markdown report with a score, breakdown table, Top 5 priorities (impact × effort), and a Next Actions section.

**Scoring weights:**
- Backlinks: 25 · Commercial pages: 20 · Technical: 15 · Schema: 10 · Content: 10 · Internal linking: 10 · Local: 5 · AEO: 5

---

## How to use the pitch template

The HTML pitch deck is zero-dependency — no build step, opens straight from the filesystem.

1. Duplicate `pitch-template/` into your client project folder.
2. Open `index.html` in a browser to preview.
3. Replace all `[PLACEHOLDER]` values in `index.html` with real client data.
4. Duplicate `phase-template.html` six times (rename to `01-initial-impression.html`, `02-product-analysis.html`, etc.) and fill in each phase's findings.
5. Update the nav links in every page to match your file names.
6. Deliver by opening from the filesystem, or serve the folder statically from any host.

**Score ring offset formula:**
```
data-offset = 628.32 × (1 - score / 100)
```
e.g. score 65 → `628.32 × 0.35 = 219.91`

**Component classes available:**
- `.stat-card` — add `.accent` / `.danger` / `.warn` / `.good` for colour
- `.pill` — add `.red` / `.amber` / `.green` / `.blue` / `.neutral`
- `.callout` — add `.danger` / `.warn` / `.good` / `.warm`
- `.compare-grid` — two-column before/after layout
- `.score-ring` + `.score-bars` — animated score visualisation
- `.sprint-card` — sprint timeline cards (`.recover` / `.grow` variants)
- `details.evidence` — expandable accordion
- `.copy-block` — code snippet with auto-injected copy button
- `.checklist` — ✓/✗/~ marker list

---

## Recovery sequencing (do not skip)

> **Disavow spam → fix on-site → only then scale outreach.**

Do not promise growth in Months 1–2 of a recovery engagement. The honest narrative is: stabilise (M1) → recover (M3) → grow (M4+).

---

## License

MIT — use freely, attribution appreciated but not required.

---

*Maintained by [Manpreet Singh](https://trisdel.com) / Acrix Media Global.*
