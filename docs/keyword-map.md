# Keyword map

One primary page per search intent, with supporting pages. The exact phrases below are checked by `scripts/validate-site.mjs` (title, H1, a heading or the visible text, as noted). Phrases are worked in naturally; do not repeat them to hit a count.

| Cluster and query | Primary page | Supporting pages | Where checked |
| --- | --- | --- | --- |
| erectile dysfunction treatment, ED treatment, ED clinic, ED specialist, erectile dysfunction urologist | /erectile-dysfunction-treatment | /erectile-dysfunction, /ed-treatment-options, /dr-niyazi-umut-ozdemir | "erectile dysfunction specialist" in text; "erectile dysfunction urologist" on the doctor page |
| erectile dysfunction treatment Turkey, ED clinic Turkey, ED specialist Turkey, male sexual health clinic Turkey | /erectile-dysfunction-treatment-turkey | /international-patients, /about | title "erectile dysfunction treatment turkey"; "ed specialist in turkey" and "male sexual health clinic" in text |
| erectile dysfunction treatment Antalya | /erectile-dysfunction-treatment-antalya | /about, /dr-niyazi-umut-ozdemir | |
| P Shot, P-Shot Turkey, P-Shot Antalya, PRP erectile dysfunction, penile PRP, PRP penis injection | /p-shot | /p-shot-turkey, /p-shot-antalya, /prp-for-erectile-dysfunction, /side-effects, /price | titles "p-shot turkey", "p-shot antalya"; "prp penis injection" in text |
| shockwave therapy erectile dysfunction, ED shockwave therapy, Li-ESWT, EdSWT, ED1000, shockwave ED Turkey | /shockwave-therapy-ed | /edswt, /shockwave-therapy-erectile-dysfunction-turkey, /p-shot-vs-shockwave | H1 "shockwave therapy"; /edswt H1 "li-eswt" and text "ed1000"; Turkey page title |
| stem cell erectile dysfunction, stem cell ED treatment, penile stem cell therapy, regenerative erectile dysfunction treatment | /stem-cell-therapy-erectile-dysfunction | /stem-cell-treatment-ed-turkey, /p-shot-vs-stem-cell, /shockwave-vs-stem-cell | heading "regenerative erectile dysfunction treatment"; text "penile stem cell therapy" |
| exosome erectile dysfunction, exosome ED treatment, exosome therapy Turkey | /exosome-therapy-erectile-dysfunction | /exosome-therapy-turkey | heading "exosome ed treatment"; Turkey page title |
| venous leak treatment | /venous-leak | /vasculogenic-erectile-dysfunction, /penile-doppler-ultrasound | heading "venous leak treatment" |
| vasculogenic erectile dysfunction | /vasculogenic-erectile-dysfunction | /venous-leak, /shockwave-therapy-ed | |
| erectile dysfunction after prostate surgery | /erectile-dysfunction-after-prostate-surgery | /penile-rehabilitation, /penile-implant | |
| diabetic erectile dysfunction | /diabetes-erectile-dysfunction | /vasculogenic-erectile-dysfunction | heading "diabetic erectile dysfunction" |
| ED over 50 / over 60 | /erectile-dysfunction-over-50, /erectile-dysfunction-over-60 | /erectile-dysfunction, /testosterone-ed | |
| treatment comparisons | /ed-treatment-options | /p-shot-vs-shockwave, /p-shot-vs-stem-cell, /shockwave-vs-stem-cell, /p-shot-vs-viagra | |

## Additions from Search Console (2026-10-11)

Real queries seen in Search Console (12 Jul to 10 Oct 2026), now mapped:

| Query (impressions, avg position) | Primary page | Where checked |
| --- | --- | --- |
| p shot uk price (73, 9.3), p-shot cost uk (15, 8.7), p shot price uk, p-shot price (18), pshot price (18) | /price | H1 "p-shot price", heading "p shot uk price", text "how much is a p-shot in the uk" |
| priapus shot (83), priapus-shot (80), plasma shot | /p-shot | text "priapus shot" (FAQ and answer block) |
| trt and erectile dysfunction (47), does trt help with ed, ed on trt, erectile dysfunction while on trt | /testosterone-ed | heading "ed on trt", text "does trt help erectile dysfunction" |
| venous leak erectile dysfunction treatment options | /venous-leak | text "venous leak treatment options" |
| exosome therapy turkey (pos 40) | /exosome-therapy-turkey | title |
| priapus-shot behandeling (47, Dutch) | none yet | Dutch pages are a pending decision |

New pages from the growth plan (2026-10-11):

| Intent | Page |
| --- | --- |
| tadalafil/sildenafil not working, Viagra or Cialis not working, ED treatment when pills fail | /ed-tablets-not-working |
| P-Shot vs trimix, alprostadil injection vs PRP | /p-shot-vs-penile-injections |
| EAU/AUA guideline positions on PRP, shockwave, stem cells | /ed-evidence-tracker |
| ED terms (vasculogenic, venous leak, priapism, EdSWT) | /ed-glossary |
| Short answers to common ED questions (FAQ hub) | /ed-questions |
| ED at 30, ED in young men | /ed-under-40 |
| losing erection during sex, erection fades, can't keep an erection | /losing-erection-during-sex |
| ED and heart disease, ED warning sign | /ed-and-heart-disease |
| blood pressure tablets ED | /ed-and-blood-pressure-medicines |
| SSRI erectile dysfunction | /antidepressants-and-ed |
| performance anxiety ED | /anxiety-and-ed |
| sleep apnoea, alcohol, smoking and ED | /lifestyle-and-ed |
| ED treatment abroad, choosing a clinic | /choose-an-ed-clinic-abroad |

Volumes are tiny (the site is new), so these are positions to defend and expand, not proof of demand. Re-pull Search Console monthly and move queries at positions 8-30 to the top of the rewrite queue.

Requested URLs folded into a stronger page (301): /li-eswt to /edswt, /penile-exosome-therapy to the exosome page, /penile-stem-cell-therapy to the stem-cell page. Their terms ("Li-ESWT", "penile exosome", "penile stem cell therapy") are covered on the target pages.

Internal linking rule: every sitemap page (except home, privacy, editorial policy and evidence methodology) must have at least 3 inbound links from the main content of other pages. The header and footer do not count. The validator enforces it.

## Geographic scope (2026-11-22)

Türkiye and Turkey are the same country and share one set of pages (the term is used naturally, never as a duplicate page). Antalya is the main clinic. Istanbul is served through an affiliated clinic (owner-confirmed), covered by one page, /erectile-dysfunction-treatment-istanbul, for all Istanbul queries (ED, P-Shot, Doppler, shockwave). See docs/geo-seo-plan-2026-11.md for the full URL map and the pages that need approval.
| penile Doppler Antalya, penile Doppler Turkey, Doppler ultrasound ED Antalya | /penile-doppler-antalya | /penile-doppler-ultrasound, /erectile-dysfunction-treatment-antalya, /international-patients | title "penile doppler ultrasound in antalya" |
| erectile dysfunction treatment Istanbul, P-Shot Istanbul, ED clinic Istanbul | /erectile-dysfunction-treatment-istanbul | /erectile-dysfunction-treatment-turkey, /international-patients | title "ed treatment in istanbul" |

## Brand, doctor and language pages (2026-11-22)

| Query (GSC, 90 days) | Page | Change |
| --- | --- | --- |
| uz clinic antalya (67, pos 30), uz clinic (65, pos 33) | / | Title starts with "UZ Clinic Antalya"; Organization.alternateName |
| niyazi umut özdemir (15, pos 36) | /dr-niyazi-umut-ozdemir | H1/title "Op. Dr. Niyazi Umut Özdemir, Urologist in Antalya"; Physician.alternateName |
| priapus-shot behandeling (49, Dutch) | /nl/priapus-shot | Dutch adaptation of /p-shot, hreflang en-GB ↔ nl |
| doppler ultralyd penis, doppler scanning rejsningsproblemer (Danish, ~20) | /da/penil-doppler-ultralyd | Danish adaptation of /penile-doppler-ultrasound, hreflang en-GB ↔ da |

## Danish cluster and Peyronie's (2026-12-24)

GSC 23 Nov–22 Dec 2026: the Danish Doppler page had 326 impressions at position 17 and 0 clicks.

| Query (impressions, position) | Page | Change |
| --- | --- | --- |
| doppler ultralyd penis (96, 21), doppler scanning rejsningsproblemer (79, 7.6), ultralydsscanning penis (52, 27), ultralyd rejsningsproblemer (35, 26), blodflow penis undersøgelse (26, 16), undersøgelse af blodtilførsel til penis (13, 29) | /da/penil-doppler-ultralyd | Title/H1 "Ultralydsscanning af penis (Doppler) ved rejsningsproblemer"; new "blodtilførsel og blodflow" section |
| plaque penis ultralyd (13, 27) | /da/peyronies-sygdom (new) | Danish Peyronie's guide, hreflang ↔ /peyronies-disease |
| rejsning efter prostataoperation (3, 10) | /da/rejsning-efter-prostataoperation (new) | hreflang ↔ /erectile-dysfunction-after-prostate-surgery |
| Peyronie's disease, curved penis (clinic treats it) | /peyronies-disease (new) | English guide; in nav "ED Conditions" |
| penile doppler ultrasound procedure (15, 84) | /penile-doppler-ultrasound | H2 "How is a penile Doppler ultrasound done? Procedure step by step" |

## Diabetes, pelvic floor and regenerative sources (2026-12-24)

| Target queries | Page | Change |
| --- | --- | --- |
| type 1 diabetes erectile dysfunction, diabetic ED treatment, ED poor blood sugar control | /diabetes-erectile-dysfunction | Title/H1 for type 1, type 2 and poor sugar control; type 1 section; 6-step clinic approach (ESWT, pelvic floor, regenerative as experimental) |
| pelvic floor exercises for erectile dysfunction, pelvic floor therapy men | /pelvic-floor-therapy-erectile-dysfunction (new) | Emerging label; combination with ESWT; in nav under Treatments |
| umbilical cord exosomes ED, are exosomes from embryos | /exosome-therapy-erectile-dysfunction, /exosome-therapy-turkey | Source section (lab-produced from donated umbilical cord MSCs, cell-free), FAQs |
| adipose stem cell ED, fat-derived stem cells erectile dysfunction | /stem-cell-therapy-erectile-dysfunction, /stem-cell-treatment-ed-turkey | Adipose-derived source section, PRP/exosome/stem cell source comparison |
| ed cures for men (Google "People also ask", Dec 2026): fix ED fast, best ED treatment, is ED 100% curable, vitamins/B12, natural Viagra, semi-hard, ED with age/75, partner questions | /ed-cures-for-men (new) | 26 question-led H2s (Dec 2026 update: + "People also search for": main cause, medicine permanently, without side effects, beyond pills, latest treatment, natural drink) with direct answers; skipped off-topic PAA items (e.g. "72 hour rule", "can girls tell") |

## German and Swedish pages (2026-12-24)

GSC Aug–Dec 2026: Germany 48 impressions, all English queries (price, "uz clinic", venous leak, p-shot); Sweden 2 impressions incl. "ultraljud penis blodflöde". Pages opened on user request as a test market.

| Page | English source | Target |
| --- | --- | --- |
| /de/priapus-shot | /p-shot | Priapus-Shot Kosten, P-Shot Türkei/Antalya |
| /de/venoeses-leck | /venous-leak | venöses Leck, venöse Insuffizienz |
| /sv/doppler-ultraljud-penis | /penile-doppler-ultrasound | ultraljud penis blodflöde |
| /sv/p-shot | /p-shot | P-Shot / Priapus Shot pris, Turkiet |

## GSC review 2026-12-24: venous leak and Arabic

| Query / signal | Page | Change |
| --- | --- | --- |
| venous leak specialist (7, pos 60); venous leak treatment (10, pos 75) | /venous-leak | Title "…Tests and Treatment by a Urologist"; 6-step specialist approach with central prices; 3 FAQs; more internal links |
| فحص دوبلر للقضيب (1 click), فحص تدفق الدم للقضيب, فحص سبب ضعف الانتصاب بالدوبلر | /ar/penile-doppler (new, RTL) | Arabic Doppler guide, USD + EUR prices, hreflang ar ↔ /penile-doppler-ultrasound |
