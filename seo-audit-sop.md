# E-Commerce SEO Audit SOP — Recovery Framework

**A repeatable, step-by-step audit procedure for any e-commerce site in a recovery or growth scenario.**

> This is the *method*, not the findings. Run it end-to-end the first time, then quarterly (or after any Google update). Every step names the **tool**, the **input data**, the **pass/fail threshold**, and **what to record**. Output is always a Markdown report scored `/100` with a category breakdown + Top 5 priorities (impact × effort).

---

## 0. Setup — before you touch the site

| # | Action | Tool / source | Record |
|---|---|---|---|
| 0.1 | Confirm the data window. Set your audit "now" date; use a rolling 12-month GSC window. For a fresh run, re-pull GSC and note the new window. | GSC / `gsc` MCP | Window dates at top of report |
| 0.2 | Pick **one** backlink tool — Ahrefs **or** Semrush, not both. Export: referring domains, anchors, broken backlinks. | Ahrefs or Semrush | Tool of record |
| 0.3 | Pull a fresh site crawl. | Screaming Frog | Crawl date |
| 0.4 | Confirm platform (Shopify / WooCommerce / etc.) and approximate SKU / page count. | WebFetch | Platform sanity check |

**Scoring frame (carry into the report):**

| Category | Weight |
|---|---|
| Backlink health & disavow hygiene | 25 |
| Collection / category / commercial page optimisation | 20 |
| Technical & crawl (cost-of-retrieval) | 15 |
| Schema & entity / knowledge-graph signals | 10 |
| Content quality & factual consistency | 10 |
| Internal linking & topical network | 10 |
| Local SEO | 5 |
| AEO / third-party visibility | 5 |
| **Total** | **100** |

---

## 1. Backlink health & disavow hygiene *(weight 25)*

This is the centre of gravity in a recovery scenario. Sequencing is non-negotiable: **disavow spam first**.

1.1 **Referring-domain spam ratio.** Open your RD export. Compute the spam % (Ahrefs flags this automatically). **Fail if >40%.**

1.2 **Dofollow spam count.** Identify spam dofollow domains. Draft a Google Disavow file in the correct syntax (`domain:example.com # reason`). Confirm none have been cleaned naturally; flag any new ones since last audit.

1.3 **Anchor-text over-optimisation.** Open the anchors export. Find the single most-used commercial anchor. Compute **% of total backlinks on that anchor. Fail if any one commercial anchor >15%.**
   - Score anchor *neighbourhood* (text immediately before/after the link) + topical relevance + clickability — not just surface anchor variation.

1.4 **Link quality test (sample 20 live links).** For each: is the linking page topically relevant? Does it carry real click traffic? What's the anchor neighbourhood? A link with no traffic carries no value. **Record a relevance/clickability verdict per link.**

1.5 **Broken backlinks.** Check the broken-backlinks export — reclaim any pointing at dead high-value URLs (301 to live equivalents).

**What to record:** disavow status, spam %, top-anchor concentration %, 20-link quality table, category score `/25`.

---

## 2. Collection / category / commercial page optimisation *(weight 20)*

Typically the biggest near-term opportunity: high-impression pages stuck at position 30–80.

2.1 **Pull the commercial page set from GSC.** Filter to `/collections/`, `/category/`, or equivalent URL pattern. Rank by impressions × position gap — the pages with high impressions at poor positions are the priority. Pull the top 10–20.

2.2 **Metadata audit.** Fetch each priority page. Check title + meta description against the target query. **Fail if title is generic/templated or missing the head term + geo/category modifier.**

2.3 **On-page copy.** Does each collection/category have unique above/below-grid copy, or is it a bare product grid? **Fail if no unique indexable copy.**

2.4 **H1 / heading structure.** One H1, matches query intent, no contradiction with title.

2.5 **"Does this query deserve a page?" test** before recommending any new collection or landing page — apply all three:
   1. Search volume exists (verify in GSC or backlink tool, not assumed).
   2. Intent is distinct enough to merit a separate index entry.
   3. Unique attributes the query carries that no existing page covers.

**What to record:** per-page table (URL, impressions, position, clicks, title verdict, copy verdict), category score `/20`.

---

## 3. Technical & crawl — cost-of-retrieval *(weight 15)*

Make content structurally cheap for Google to parse. Use crawl exports + live checks.

3.1 **Indexation sanity.** Use GSC Index Inspect on a sample of priority URLs. Flag noindex/canonical conflicts.

3.2 **Crawl depth & orphans.** From the crawl internal-links export: any priority commercial page >3 clicks from the homepage? Orphaned product pages?

3.3 **Titles & metas at scale.** From the crawl's title and meta exports — count missing/duplicate/truncated. **Fail if >10% of indexable URLs duplicate or missing.**

3.4 **Core Web Vitals.** Run Lighthouse on homepage + a category page + a product page (mobile). Record LCP/CLS/INP.

3.5 **Sitemaps.** Audit the sitemap index — confirm the primary sitemap is clean and submitted in GSC.

3.6 **Images.** From the images crawl export — missing alt attributes and oversized files on priority page templates.

**What to record:** indexation flags, depth issues, title/meta error %, CWV numbers, category score `/15`.

---

## 4. Schema & entity / knowledge-graph signals *(weight 10)*

4.1 **Organization schema** on homepage — present, complete (logo, sameAs, address, name). **Fail if missing.**

4.2 **Product schema** on PDPs — price, availability, brand, aggregate rating.

4.3 **Breadcrumb + FAQ schema** on priority category pages.

4.4 **Entity disambiguation.** Is the brand consistently named/marked up so Google resolves it as the correct entity? Check NAP consistency across the site, GMB/GBP, and citations.

> Note: FAQ schema is **not** the AEO lever (see §8). Score it here purely as a structured-data signal.

**What to record:** schema-present matrix by template type, category score `/10`.

---

## 5. Content quality & factual consistency *(weight 10)*

5.1 **Factual accuracy vs consensus** — especially regulatory, safety, or compliance content specific to your niche. Outdated facts raise cost-of-retrieval and erode trust signals.

5.2 **Internal contradiction check.** Within a page: does every section support the page's own positioning? A product framed as "beginner-friendly" must not be described as advanced elsewhere on the same page.

5.3 **Content brief compliance** (for new or edited pages): ensure writers have **bold terms** (terms Google bolds in SERPs for the target query), **phrase sequences** (exact wording Google highlights), **variations/synonyms to cover**, and **factual constraints to avoid**. Run an AI-content check on drafts before publish.

5.4 **Thin / cannibalising content.** GSC: two URLs competing for the same query → consolidate.

**What to record:** factual-error log, contradiction flags, brief-compliance pass/fail, category score `/10`.

---

## 6. Internal linking & topical network *(weight 10)*

6.1 **Relevance flow into commercial pages.** Map whether informational blog posts link down into the relevant collections/categories. Outer informational content exists to push relevance into conversion pages, not to harvest informational traffic for its own sake.

6.2 **Internal anchor text.** Descriptive, varied, entity-aligned — not naked URLs or repeated exact-match anchors.

6.3 **Hub coverage.** Identify key content hubs relevant to your niche opportunity. Map the cluster structure.

6.4 **Cornerstone reachability.** Conversion pages (categories + products) are the centre of gravity — confirm the internal linking network funnels link equity toward them.

**What to record:** link-map sketch, orphaned hubs, category score `/10`.

---

## 7. Local SEO *(weight 5)*

7.1 Google Business Profile claimed, categories correct, NAP matches site and citations.

7.2 Localised landing content for the target city/neighbourhood.

7.3 Local pack visibility for "[primary product category] [city]" class queries — check GSC + manual SERP.

**What to record:** GBP status, local query positions, category score `/5`.

---

## 8. AEO / third-party visibility *(weight 5)*

Get the framing right: AEO is **not** an FAQ-schema problem.

8.1 **Organic prerequisite.** For any target LLM query, confirm the site is **top ~50 organic** for the underlying query — otherwise it won't be in the AI consideration set.

8.2 **Content-type fit.** LLM answers surface how-to guides, A-vs-B comparisons, "best X" listicles, and experiential content. Audit whether the site covers priority topics in those formats.

8.3 **Third-party mentions / PR.** The primary AEO lever. Inventory existing brand mentions on traffic-real, topically relevant sites.

8.4 Spot-check ChatGPT/Perplexity on 5 head queries — is the brand cited?

**What to record:** organic-eligibility per query, format gaps, mention inventory, category score `/5`.

---

## 9. Synthesis — assemble the report

1. Sum category scores → headline `/100`. Compare to the previous baseline; **explain any movement, don't average discrepancies away.**
2. Build the category breakdown table.
3. Build the **Top 5 priorities (impact × effort)** table — order by the biggest gap relative to weight:
   - Example ordering for a recovery scenario: (1) disavow + backlink cleanup, (2) metadata + schema on top commercial pages, (3) on-page copy for bare category pages, (4) homepage entity/Organization schema, (5) content hub for primary niche topic.
4. Cite evidence inline on every claim (URL, GSC number, backlink metric) — no generic advice without a source row.
5. End with a **Next Actions** section framed as direction for the team executing the fixes.

---

## Sequencing reminder (do not violate)

> **Disavow spam → fix on-site (commercial pages, schema, internal links, factual accuracy) → only then scale outreach / link building.**
> Reject any framing that promises growth in Months 1–2 of a recovery. Stabilise (M1) → recover (M3) → grow (M4+).

---

## Quick-run checklist (subsequent quarterly audits)

- [ ] Re-pull GSC, note new window
- [ ] Recompute spam % + top-anchor concentration
- [ ] Re-rank commercial pages by impression × position gap
- [ ] Title/meta error % from fresh crawl
- [ ] CWV on 3 template types (home, category, product)
- [ ] Schema matrix delta vs last run
- [ ] Factual-accuracy pass on any compliance/regulatory content
- [ ] Internal-link flow into conversion pages
- [ ] Local pack positions
- [ ] AEO organic-eligibility + mention inventory
- [ ] Score `/100`, Top 5, Next Actions
