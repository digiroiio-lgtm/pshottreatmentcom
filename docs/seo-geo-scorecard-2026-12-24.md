# Internal SEO + GEO scorecard, 24 December 2026

Method: full crawl of the live site (all 74 sitemap URLs), then the same crawl against the local build after the fixes below. Scores are auditor judgement based on these measurements, not a tool score. Off-site authority and CTR are outside internal SEO and shown for context only.

## Measurements

| Check | Before (live) | After (this change) |
| --- | --- | --- |
| Title 30–60 / description 70–160 / single H1 | 74/74 | 74/74 |
| FAQPage schema | 71/74 | 73/74 (only /privacy without) |
| Questions in schema on the two Q&A guides | 0 / 0 | 26 / 25 |
| In-text contextual links (rendered) | 0 | 26 (live after PR #26; an earlier count of 104 was a counting error) → 76 after the follow-up |
| Question-format H2, 11 priority pages (average) | ~2 | 3.5 |
| Generic H2s ("Key takeaways", "Related guides") per page | 1.6 | 0 (now "…: {topic}" / "… on {topic}") |
| /evidence-methodology inbound content links | 2 | 3 |
| Click depth from home (with navigation) | ≤2 | ≤2 |
| llms.txt / llms-full.txt coverage | 74/74 | 74/74, inline links made absolute |
| Empty alt text | 133/292, all decorative (SVG icons, card images) | unchanged (correct) |
| hreflang | 20 pages, 6 languages | unchanged |

## Scores

| Area | 22 Nov | 24 Dec (before) | After this change |
| --- | --- | --- | --- |
| Technical SEO | 92 | 96 | 96 |
| On-page (title, H1, H2) | 64 | 80 | 86 |
| Internal linking | – | 78 | 85 → 89 with 76 in-text links |
| Content and intent coverage | 74 | 88 | 88 |
| Multilingual | – | 80 | 80 |
| **Internal SEO overall** | ~70 | ~84 | **~88 → ~89** |
| GEO structure (answer-first, schema, llms) | 80 | 90 | 92 |
| GEO question-answer format | – | 72 | 86 |
| GEO entity and citations (off-site) | 40 | 42 | 42 |
| **GEO overall** | ~60 | ~72 | **~76** |
| Off-site authority / CTR (context) | 20 / 10 | 20 / 15 | 20 / 15 |

## What changed

- `src/lib/inline.ts`, `src/components/InlineText.tsx`: `[anchor](/path)` inside content strings renders as an internal link (paragraphs, bullets, notes, intros, steps, callouts, cards without their own link). Schema and metadata use the plain text; llms-full.txt gets absolute links.
- `src/components/JsonLd.tsx`: article pages without a FAQ list build FAQPage from their question headings and first paragraphs.
- `scripts/validate-site.mjs`: FAQPage is accepted when every question is a visible heading.
- Priority pages: generic H2s rewritten as questions; 2–3 contextual links each (venous leak, Doppler, P-Shot, diabetes, shockwave, erectile dysfunction, price, ED cures, evidence tracker, editorial policy).

## Still limiting the score (needs the owner)

- Entity: sameAs has one directory profile. Add Google Business Profile link, YouTube channel, official UZ Clinic site; legal identity in PR #20.
- Authority: backlinks plan in `docs/backlinks/README.md`.
- AI visibility is not measured (NightWatch slot needed, prompts listed in `docs/seo-geo-scorecard-2026-11-22.md`).

## Follow-up (same day): more in-text links

50 more contextual links on 27 pages (max 3 new per page, no self-links, no repeated target on a page), placed only in paragraphs, bullets, steps, callouts and cards without their own link. Targets: penile Doppler, venous leak, shockwave therapy, pelvic floor therapy, penile implant, Peyronie's disease, prostate surgery, low testosterone, heart disease, diabetes, penile rehabilitation, stem cells, exosomes, PDE5 tablets, P-Shot. Rendered in-text links: 26 → 76.
