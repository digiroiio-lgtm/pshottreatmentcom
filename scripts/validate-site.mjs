import { redirects } from "../src/content/redirects.mjs";

const base = process.env.SITE_BASE_URL || "http://127.0.0.1:3000";

const fail = (message) => {
  console.error(`FAIL ${message}`);
  process.exitCode = 1;
};

const fetchText = async (path) => {
  const response = await fetch(`${base}${path}`, { redirect: "manual" });
  if (response.status !== 200) fail(`${path} returned ${response.status}`);
  return response.text();
};

const sitemap = await fetchText("/sitemap.xml");
const paths = [...sitemap.matchAll(/<loc>https:\/\/pshottreatment\.com([^<]*)<\/loc>/g)].map(
  (match) => match[1] || "/",
);

if (!paths.length) fail("sitemap contains no canonical URLs");
if (new Set(paths).size !== paths.length) fail("sitemap contains duplicate URLs");

const decode = (value) =>
  value.replaceAll("&quot;", '"').replaceAll("&amp;", "&").replaceAll("&#x27;", "'").replaceAll("&lt;", "<").replaceAll("&gt;", ">");
const textOf = (html) => decode(html.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();

const linkedPaths = new Set();
const pageHtml = new Map();
for (const path of paths) {
  const html = await fetchText(path);
  pageHtml.set(path, html);
  const h1Count = (html.match(/<h1\b/g) || []).length;
  const canonicals = [...html.matchAll(/<link rel="canonical" href="([^"]+)"/g)].map((m) => m[1]);
  const expectedCanonical = path === "/" ? "https://pshottreatment.com" : `https://pshottreatment.com${path}`;

  if (h1Count !== 1) fail(`${path} has ${h1Count} H1 elements`);

  const mainCount = (html.match(/<main\b/g) || []).length;
  if (mainCount !== 1) fail(`${path} has ${mainCount} <main> elements`);

  const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "");
  if (!title) fail(`${path} has no <title>`);
  else if (title.length > 60) fail(`${path} title is ${title.length} characters (max 60): ${title}`);

  const description = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "");
  if (description.length < 70 || description.length > 175) fail(`${path} meta description is ${description.length} characters (want 70-175)`);

  for (const property of ["og:image", "og:title", "og:description", "og:url"]) {
    if (!html.includes(`property="${property}"`)) fail(`${path} is missing ${property}`);
  }
  if (!html.includes('name="twitter:image"')) fail(`${path} is missing twitter:image`);
  if (!html.includes('name="twitter:card" content="summary_large_image"')) fail(`${path} twitter:card is not summary_large_image`);
  if (canonicals.length !== 1 || canonicals[0] !== expectedCanonical) {
    fail(`${path} canonical mismatch: ${canonicals.join(", ")}`);
  }

  const jsonLdBlocks = [...html.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g)];
  if (!jsonLdBlocks.length) fail(`${path} has no JSON-LD`);
  for (const [, json] of jsonLdBlocks) {
    let data;
    try {
      data = JSON.parse(decode(json));
    } catch (error) {
      fail(`${path} has invalid JSON-LD: ${error.message}`);
      continue;
    }

    const nodes = data["@graph"] ?? [data];
    const types = nodes.flatMap((node) => [node["@type"]].flat());
    for (const banned of ["AggregateRating", "Review", "Rating"]) {
      if (types.includes(banned) || json.includes(`"${banned}"`)) fail(`${path} JSON-LD contains unsupported ${banned} markup`);
    }

    const faq = nodes.find((node) => node["@type"] === "FAQPage");
    const visibleFaq = html.includes("data-faq");
    if (faq && !visibleFaq) fail(`${path} has FAQPage JSON-LD but no visible FAQ`);
    if (!faq && visibleFaq) fail(`${path} shows a FAQ but has no FAQPage JSON-LD`);
    if (faq) {
      const pageText = textOf(html);
      for (const question of faq.mainEntity) {
        if (!pageText.includes(question.name)) fail(`${path} FAQ question not visible: ${question.name}`);
        if (!pageText.includes(question.acceptedAnswer.text)) fail(`${path} FAQ answer not visible: ${question.name}`);
      }
    }
  }

  for (const match of html.matchAll(/href="(\/[^"]*)"/g)) {
    const linked = match[1].split("#")[0].split("?")[0];
    if (linked && !linked.startsWith("/_next")) linkedPaths.add(linked);
  }

  // Claims the project brief forbids. The site must never state or imply them, even in negated form.
  const text = textOf(html).toLowerCase();
  for (const phrase of ["will restore", "guaranteed stronger", "guaranteed erection", "100% success", "permanent improvement", "only 3 slots", "board-certified doctors", "1000+ patients", "verified patient results"]) {
    if (text.includes(phrase)) fail(`${path} contains prohibited claim: ${phrase}`);
  }

  const kind = html.match(/data-page-kind="([^"]+)"/)?.[1];
  const ctaCount = (html.match(/data-cta="/g) || []).length;
  if (kind === "money" || kind === "home") {
    if (ctaCount < 5) fail(`${path} has only ${ctaCount} assessment/WhatsApp CTAs (want 5 or more on money pages)`);
    if (!html.includes("data-doctor")) fail(`${path} has no physician section`);
    if (!/href="https:\/\/wa\.me\/\d+\?text=/.test(html)) fail(`${path} has no pre-filled WhatsApp link`);
  }
  if (!jsonLdBlocks.some(([, j]) => decode(j).includes('"MedicalClinic"') && decode(j).includes('"Physician"'))) {
    fail(`${path} JSON-LD is missing MedicalClinic/Physician`);
  }

  // WhatsApp pre-filled message follows the treatment of the page.
  const expectedTreatment = path.includes("-vs-") ? null : path.match(/p-shot|prp/) ? "P-Shot" : path.match(/shockwave|edswt/) ? "Shockwave" : path.match(/stem-cell/) ? "Stem Cell" : path.match(/exosome/) ? "Exosome" : null;
  if (expectedTreatment) {
    const wa = decode(html).match(/https:\/\/wa\.me\/\d+\?text=([^"&]+)/)?.[1];
    const message = wa ? decodeURIComponent(wa) : "";
    if (!message.includes(`interested in ${expectedTreatment}.`)) fail(`${path} WhatsApp message does not name ${expectedTreatment}: ${message}`);
  }
}

for (const path of linkedPaths) await fetchText(path);

// Internal linking: every content page needs at least 3 inbound links from the main content of other pages
// (header and footer are excluded, because they link to everything and would hide orphans).
const inbound = new Map(paths.map((p) => [p, new Set()]));
for (const [from, html] of pageHtml) {
  const main = html.match(/<main[\s\S]*<\/main>/)?.[0] ?? "";
  for (const m of main.matchAll(/href="(\/[^"#?]*)/g)) {
    const to = m[1].replace(/\/$/, "") || "/";
    if (to !== from && inbound.has(to)) inbound.get(to).add(from);
  }
}
for (const [to, sources] of inbound) {
  if (["/", "/privacy", "/editorial-policy", "/evidence-methodology", "/terms", "/kvkk", "/medical-disclaimer"].includes(to)) continue;
  if (sources.size < 3) fail(`${to} has only ${sources.size} inbound internal links from page content (want 3 or more)`);
}

// Keyword map: the exact phrases from the brief must appear where searchers and answer engines look.
const keywordMap = [
  ["/erectile-dysfunction-treatment-turkey", "erectile dysfunction treatment turkey", "title"],
  ["/erectile-dysfunction-treatment-turkey", "ed specialist in turkey", "text"],
  ["/erectile-dysfunction-treatment-turkey", "male sexual health clinic", "text"],
  ["/erectile-dysfunction-treatment", "erectile dysfunction specialist", "text"],
  ["/dr-niyazi-umut-ozdemir", "erectile dysfunction urologist", "text"],
  ["/about", "male sexual health clinic", "heading"],
  ["/venous-leak", "venous leak treatment", "heading"],
  ["/diabetes-erectile-dysfunction", "diabetic erectile dysfunction", "heading"],
  ["/stem-cell-therapy-erectile-dysfunction", "regenerative erectile dysfunction treatment", "heading"],
  ["/stem-cell-therapy-erectile-dysfunction", "penile stem cell therapy", "text"],
  ["/exosome-therapy-erectile-dysfunction", "exosome ed treatment", "heading"],
  ["/exosome-therapy-turkey", "exosome therapy for ed in turkey", "title"],
  ["/prp-for-erectile-dysfunction", "prp penis injection", "text"],
  ["/p-shot-turkey", "p-shot turkey", "title"],
  ["/p-shot-antalya", "p-shot antalya", "title"],
  ["/shockwave-therapy-ed", "shockwave therapy", "h1"],
  ["/shockwave-therapy-erectile-dysfunction-turkey", "shockwave therapy for ed in turkey", "title"],
  ["/edswt", "li-eswt", "h1"],
  ["/edswt", "ed1000", "text"],
  ["/price", "p-shot price", "h1"],
  ["/price", "p shot uk price", "heading"],
  ["/price", "how much is a p-shot in the uk", "text"],
  ["/p-shot", "priapus shot", "text"],
  ["/testosterone-ed", "ed on trt", "heading"],
  ["/testosterone-ed", "does trt help erectile dysfunction", "text"],
  ["/venous-leak", "venous leak treatment options", "text"],
  ["/ed-tablets-not-working", "viagra or cialis not working", "text"],
  ["/ed-tablets-not-working", "ed tablets", "title"],
  ["/p-shot-vs-penile-injections", "trimix", "title"],
  ["/ed-glossary", "vasculogenic", "text"],
  ["/ed-under-40", "erectile dysfunction under 40", "h1"],
  ["/losing-erection-during-sex", "losing an erection during sex", "h1"],
  ["/ed-and-heart-disease", "erectile dysfunction and heart disease", "h1"],
  ["/ed-and-blood-pressure-medicines", "blood pressure medicines and erectile dysfunction", "h1"],
  ["/antidepressants-and-ed", "antidepressants and erectile dysfunction", "h1"],
  ["/anxiety-and-ed", "anxiety and erectile dysfunction", "h1"],
  ["/lifestyle-and-ed", "lifestyle and erectile dysfunction", "h1"],
  ["/choose-an-ed-clinic-abroad", "how to choose an ed clinic abroad", "h1"],
  ["/exosome-therapy-turkey", "is exosome therapy for erectile dysfunction available in turkey", "text"],
  ["/stem-cell-treatment-ed-turkey", "stem cell treatment for ed in turkey", "text"],
];
for (const [path, phrase, where] of keywordMap) {
  const html = pageHtml.get(path) ?? "";
  const pick = {
    title: () => decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? ""),
    h1: () => textOf(html.match(/<h1[\s\S]*?<\/h1>/)?.[0] ?? ""),
    heading: () => [...html.matchAll(/<h[1-3][^>]*>([\s\S]*?)<\/h[1-3]>/g)].map((m) => textOf(m[1])).join(" | "),
    text: () => textOf(html),
  }[where]();
  if (!pick.toLowerCase().includes(phrase)) fail(`${path} does not contain "${phrase}" in its ${where}`);
}

// Key facts: the pages that carry one must show a sourced, dated fact line.
for (const path of ["/p-shot", "/shockwave-therapy-ed", "/stem-cell-therapy-erectile-dysfunction", "/testosterone-ed", "/ed-tablets-not-working"]) {
  const html = pageHtml.get(path) ?? "";
  if (!html.includes("data-fact") || !textOf(html).includes("Key fact:")) fail(`${path} has no key-fact line`);
}

// Breadcrumb labels must be short enough to survive in search results.
for (const [path, html] of pageHtml) {
  const ld = decode(html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)?.[1] ?? "{}");
  const crumbs = JSON.parse(ld)["@graph"]?.find((n) => n["@type"] === "BreadcrumbList")?.itemListElement ?? [];
  const last = crumbs[crumbs.length - 1]?.name ?? "";
  if (path !== "/" && last.length > 32) fail(`${path} breadcrumb label is ${last.length} characters: ${last}`);
}

const robots = await fetchText("/robots.txt");
if (!robots.includes("Sitemap: https://pshottreatment.com/sitemap.xml")) fail("robots.txt sitemap missing");
for (const bot of ["OAI-SearchBot", "GPTBot", "ClaudeBot", "Claude-SearchBot", "PerplexityBot", "Google-Extended"]) {
  if (!robots.includes(`User-Agent: ${bot}`)) fail(`robots.txt has no explicit rule for ${bot}`);
}

const llms = await fetchText("/llms.txt");
if (!llms.includes("PRP (P-Shot) for erectile dysfunction is experimental")) fail("llms.txt evidence position missing");
for (const path of paths) {
  const url = path === "/" ? "https://pshottreatment.com" : `https://pshottreatment.com${path}`;
  if (path !== "/" && !llms.includes(`(${url})`)) fail(`llms.txt does not list ${path}`);
}

const llmsFull = await fetchText("/llms-full.txt");
if (!llmsFull.includes("Frequently asked questions")) fail("llms-full.txt has no FAQ content");

for (const asset of ["/manifest.webmanifest", "/apple-icon.png", "/icon.png", "/favicon.ico", "/icons/icon-192.png", "/icons/icon-512.png", "/og.png"]) {
  const response = await fetch(`${base}${asset}`);
  if (response.status !== 200) fail(`${asset} returned ${response.status}`);
}
const notFound = await fetch(`${base}/this-page-does-not-exist`);
if (notFound.status !== 404) fail(`unknown URL returned ${notFound.status}, expected 404`);

for (const [from, to] of Object.entries(redirects)) {
  const response = await fetch(`${base}${from}`, { redirect: "manual" });
  if (response.status !== 301) fail(`${from} returned ${response.status}, expected a 301`);
  else if (new URL(response.headers.get("location"), base).pathname !== to) fail(`${from} redirects to ${response.headers.get("location")}, expected ${to}`);
  if (!paths.includes(to)) fail(`${from} redirects to ${to}, which is not in the sitemap`);
  if (paths.includes(from)) fail(`${from} is redirected but still listed in the sitemap`);
}

// Assessment API: rejects invalid input and never reports success for a missing consent.
const post = (body) => fetch(`${base}/api/assessment`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
if ((await post({})).status !== 400) fail("/api/assessment accepted an empty payload");
const honeypot = await post({ website: "bot", age: 40, problem: "cannot-get", duration: "lt3m", country: "UK", name: "Test", whatsapp: "+44 7000 000000", consentHealth: true, consentTransfer: true });
if (honeypot.status !== 200) fail(`/api/assessment honeypot returned ${honeypot.status}`);

// Clinic facts supplied by the owner must be visible and in structured data.
const home = await fetchText("/");
for (const needle of ["Kanyon Plaza", 'href="tel:+905353998999"', 'href="mailto:penilerehab@gmail.com"', "data-google-rating"]) {
  if (!home.includes(needle)) fail(`home page is missing ${needle}`);
}
const homeLd = decode(home.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)?.[1] ?? "");
for (const needle of ['"streetAddress"', '"telephone":"+905353998999"', '"email":"penilerehab@gmail.com"', '"addressLocality":"Muratpaşa"', '"memberOf"', '"reviewedBy"']) {
  if (!homeLd.includes(needle)) fail(`home JSON-LD is missing ${needle}`);
}
const doctorPage = await fetchText("/dr-niyazi-umut-ozdemir");
if (!doctorPage.includes("European Association of Urology")) fail("doctor page does not list memberships");
if (!textOf(doctorPage).includes("Medically reviewed by")) fail("doctor page does not show the review status");

const consentBase = { age: 40, problem: "cannot-get", duration: "lt3m", country: "UK", name: "Test", whatsapp: "+44 7000 000000" };
if ((await post({ ...consentBase, consentHealth: true, consentTransfer: false })).status !== 400) fail("/api/assessment accepted a missing transfer consent");
if ((await post({ ...consentBase, consentHealth: false, consentTransfer: true })).status !== 400) fail("/api/assessment accepted a missing health-data consent");

if (!process.exitCode) {
  // Legal details still missing from src/lib/clinic.ts (LEGAL). Not a failure, but do not publish legal pages with them.
  const unfilled = [...pageHtml].filter(([, html]) => html.includes("[TO FILL:")).map(([p]) => p);
  if (unfilled.length) console.warn(`WARN legal placeholders still shown on: ${unfilled.join(", ")}`);
  console.log(`PASS ${paths.length} sitemap routes, ${linkedPaths.size} internal links, canonical/H1/main/title/meta/OG/JSON-LD/FAQ/CTA/WhatsApp/redirect/API/robots/llms checks`);
}
