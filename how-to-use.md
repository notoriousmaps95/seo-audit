# How to Use the SEO Audit SOP

**Companion guide for `seo-audit-sop.md`.** Read this first, then work through the SOP top to bottom.

---

## What this is

A repeatable, step-by-step procedure for auditing an e-commerce site — built for recovery scenarios, but equally valid for growth audits. It is a **method, not a finished audit** — you run it to *produce* a scored `/100` report.

The SOP is built around a **recovery-first philosophy**: fix what's broken before chasing growth. The fixed sequence is **disavow toxic backlinks → fix on-site → only then scale outreach**. Don't reorder it.

---

## What you need before you start

| You need | Why | If you don't have it |
|---|---|---|
| **Google Search Console access** to the site | Every traffic/position number comes from here | The audit is mostly blind without it — get view access first |
| **One backlink tool** (Ahrefs *or* Semrush, ~$150–200/mo) | Backlink health is 25% of the score | A free Ahrefs Webmaster Tools account covers the basics |
| **Screaming Frog** (free up to 500 URLs) | Crawl data: titles, metas, depth, images | Free tier is enough for a small site; paid for 5,000+ URLs |
| **A browser + Lighthouse** (built into Chrome DevTools) | Core Web Vitals, live page checks | Use PageSpeed Insights online instead |

---

## How to run it — the workflow

1. **Do §0 (Setup) first.** Lock the data window (what date range = "now"), pick your backlink tool, run a fresh crawl. Write the dates at the top of your report.
2. **Work sections 1 → 8 in order.** Each step tells you the **tool**, the **input**, a **pass/fail threshold**, and **what to record**. Don't skip the thresholds — they're what make the score objective instead of a gut feel.
3. **Fill the category-score table as you go** (it's in §0). Each section is worth a fixed number of points; tally them.
4. **Do §9 (Synthesis) last.** Sum to a headline `/100`, build the category breakdown, and write the **Top 5 priorities (impact × effort)** table.
5. **Use the Quick-run checklist** (bottom of the SOP) for every audit after the first — it's the condensed version once you know the full method.

---

## How the scoring works

Eight categories, weighted by how much they move the needle in a recovery:

- Backlinks **25** · Commercial pages **20** · Technical **15** · Schema **10** · Content **10** · Internal linking **10** · Local **5** · AEO **5** = **100**

Score each category against its thresholds, total them, and you have a defensible headline number plus a breakdown that tells the client *where* the points were lost.

---

## Three rules that are easy to get wrong

1. **AEO / "show up in ChatGPT" is a PR problem, not an FAQ-schema problem.** A page can't appear in an AI answer unless it's already top ~50 in normal organic results. FAQ schema is scored as a technical signal (§4), not as the AEO lever (§8).
2. **"Does this query deserve a page?" — apply all three tests before creating any new page** (§2.5): real search volume + distinct intent + unique attributes. Stops the site bloating with thin pages.
3. **Cite evidence on every finding.** No claim without a number next to it (a URL, a GSC impression count, a backlink metric). "The titles are weak" is an opinion; "32% of category titles are templated duplicates, per the crawl" is an audit.

---

## What you hand over at the end

A single Markdown report containing:
- Headline score `/100` + the 8-category breakdown table
- Top 5 priorities ranked by impact × effort
- Every finding backed by an inline data point
- A **Next Actions** section written as direction for whoever executes the fixes

---

## Using the pitch template

The `pitch-template/` folder contains a static HTML deck you can use to present audit findings to a client. It uses a clean design system (deep teal + warm sand palette) with:
- Animated score ring
- Category score bars
- Stat cards (accent / danger / warn / good)
- Phase navigation
- Data tables, callouts, accordions, sprint timeline cards

To use it:
1. Open `pitch-template/index.html` in a browser — it works directly from the filesystem.
2. Replace all `[PLACEHOLDER]` values with your client's data.
3. Duplicate and customise `pitch-template/phase-template.html` for each analysis phase.
4. All pages share `pitch-template/assets/styles.css` and `nav.js` — don't move them.

---

## One-line summary to send with the SOP

> "Here's the audit method — start at section 0, work down in order, score each category against its thresholds, total to /100, then write the Top 5 fixes. Each section tells you which tool to use and what 'good' looks like. You'll need GSC access and one backlink tool to do it properly."
