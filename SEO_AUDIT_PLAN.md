# Phase 1 SEO & GEO Audit Plan — Aurora Fine Arts

- **Target:** `https://www.aurorafinearts.com` (Aurora Fine Arts, Bamunimaidam, Guwahati, Assam)
- **Codebase Root:** `X:\Aurora Fine Arts` | **Audit Framework:** `X:\SEO\claude-seo-main` (v3.0.0; `X:\claude-seo` was not present)
- **Scope Inspected:** `src/app/layout.tsx`, `src/app/(public)/layout.tsx`, `src/app/(public)/page.tsx`, `src/components/HomeClient.tsx`, `src/app/robots.ts`, `src/app/sitemap.ts`, `src/app/(public)/services/page.tsx`, plus live HTTP header/redirect checks and web/entity grounding checks.
- **Render Status:** **live render unchecked** (`/browser` skipped per guardrail; rendered DOM, mobile parity, and CWV field/lab metrics deferred to Phase 2).
- **Date:** 2026-12-21 | **Recheck Target:** 30 days post-Phase 2 deployment.

---

## 1. Critical (Immediate — Indexing, Canonical & Entity Integrity)

1. **Canonical, Sitemap & Robots Host Mismatch (`non-www` vs live `www`) + `307` Redirect**
   - **File path:** `src/app/layout.tsx` (L12, L23), `src/app/sitemap.ts` (L3), `src/app/robots.ts` (L10), plus Vercel Domain Settings.
   - **Current gap:** Live `https://www.aurorafinearts.com/` returns `200 OK`, while apex `https://aurorafinearts.com/` returns `HTTP/1.1 307 Temporary Redirect` to `www`. Yet `metadataBase`, `openGraph.url`, `sitemap.ts` (`BASE_URL`), and `robots.ts` (`sitemap`) all hardcode `https://aurorafinearts.com`. Every page canonical and all 6 sitemap `<loc>` URLs point to a 307-redirecting host.
   - **Concrete fix:** Standardize `https://www.aurorafinearts.com` across `layout.tsx`, `sitemap.ts`, and `robots.ts` via a shared `SITE_URL` constant; switch Vercel's apex-to-`www` redirect from `307` to a permanent `308`/`301`. (Allow up to 2 weeks for Google to re-evaluate canonical clusters.)
   - **Expected SEO/GEO impact:** Eliminates canonical/sitemap conflict, consolidates link equity on `www`, and prevents crawl signal splitting.

2. **Missing Structured Data (`LocalBusiness` / `Organization` / `Service` / `WebSite` JSON-LD)**
   - **File path:** `src/app/layout.tsx`, `src/app/(public)/page.tsx`, `src/app/(public)/services/page.tsx`.
   - **Current gap:** Zero `<script type="application/ld+json">` markup across inspected layouts and pages. Crawlers and AI engines have no machine-readable entity graph for NAP, geo-coordinates, machinery/service catalog, or Northeast India service area.
   - **Concrete fix:** Inject server-rendered `@graph` JSON-LD in `src/app/layout.tsx` (`LocalBusiness` + `Organization` with `@id`, `PostalAddress`, 5+ decimal `geo` coordinates, `telephone`, `openingHoursSpecification`, `areaServed` [Guwahati, Assam, Meghalaya, Arunachal Pradesh, Nagaland, Manipur, Mizoram, Tripura, Sikkim], `sameAs`, plus `WebSite`) and `Service`/`OfferCatalog` + `BreadcrumbList` in `src/app/(public)/services/page.tsx`. Do **not** add `HowTo` (deprecated Sept 2023), do **not** add `FAQPage` for Google SERP rich results (retired May 7, 2026), and do **not** expect Google SERP stars from self-hosted/widget `AggregateRating` on `LocalBusiness`/`Organization` (ineligible under Google's self-serving review rule).
   - **Expected SEO/GEO impact:** Enables clean entity disambiguation for Local Pack, Knowledge Graph, Google AI Overviews, and AI Mode.

3. **Conflicting Founding Year (`1996` vs `1983`) Across Core Metadata**
   - **File path:** `src/app/layout.tsx` (L18) vs `src/app/(public)/page.tsx` (L9, L16).
   - **Current gap:** Root `layout.tsx` description states `"since 1996"`, while homepage metadata states `"since 1983"`.
   - **Concrete fix:** Verify actual founding year (`TO CONFIRM`) and unify it across `layout.tsx`, `(public)/page.tsx`, `/about`, GBP, and `foundingDate` JSON-LD.
   - **Expected SEO/GEO impact:** Removes contradictory entity facts that weaken E-E-A-T and cause AI grounding errors.

4. **Live `/maintenance` Route Serves `200 OK` Without `noindex` or `robots.ts` Disallow**
   - **File path:** `src/app/robots.ts` (L8), `src/app/maintenance/page.tsx`.
   - **Current gap:** `https://www.aurorafinearts.com/maintenance` returns live `HTTP/1.1 200 OK` with no `X-Robots-Tag: noindex`, and `robots.ts` only disallows `["/studio", "/api/"]`.
   - **Concrete fix:** Add `"/maintenance"` to `disallow` in `src/app/robots.ts` and add `robots: { index: false, follow: false }` metadata to `src/app/maintenance/page.tsx`.
   - **Expected SEO/GEO impact:** Prevents index bloat and avoids a maintenance page appearing in branded search results.

---

## 2. High (Fix Within 1 Week — Local On-Page, Service Architecture & GEO Citability)

1. **Brand-Only Homepage H1 & Missing City/Region in Titles**
   - **File path:** `src/app/(public)/page.tsx` (L6, L23), `src/components/HomeClient.tsx` (L156), `src/app/(public)/services/page.tsx` (L7, L289).
   - **Current gap:** Homepage `<h1>` is `"AURORA FINE ARTS."` (no service or location keyword); homepage `<title>` omits `"Guwahati"`/`"Assam"`; `/services` `<title>` and `<h1>` are generic `"Manufacturing Services"`.
   - **Concrete fix:** Keep brand name as eyebrow/logo; change homepage `<h1>` to commercial + local intent (e.g., `"Commercial Offset & Book Printing Press in Guwahati"`), homepage `<title>` to `"Aurora Fine Arts | Offset & Book Printing Press, Guwahati"`, and `/services` `<title>` / `<h1>` to `"Commercial Offset, Book & Bulk Printing Services in Guwahati"`.
   - **Expected SEO/GEO impact:** Captures primary local on-page relevance (city + service in Title & H1) for Guwahati/Assam B2B searchers.

2. **No Dedicated Individual Service Pages (All Services Collapsed into `/services`)**
   - **File path:** `src/app/(public)/services/page.tsx`, `src/components/HomeClient.tsx` (L69, L79, L89, L434), `src/app/sitemap.ts`.
   - **Current gap:** Only 6 total routes exist site-wide; all 6 core services + 4 extended capabilities sit on one `/services` page with 1-sentence descriptions. Dedicated service pages are the #1 local organic factor and #2 AI visibility factor (Whitespark 2026).
   - **Concrete fix:** Create dedicated static pages under `src/app/(public)/services/` (e.g., `offset-printing-guwahati`, `book-printing-binding`, `calendar-brochure-printing`, `packaging-pos-printing`, `government-tender-printing`) with >60% unique technical copy, substrate/sheet-size specs, NE India delivery proof, contextual links from `HomeClient.tsx`, and sitemap entries.
   - **Expected SEO/GEO impact:** Expands keyword surface area for high-intent commercial printing queries across Assam & Northeast India.

3. **Lack of GEO-Citable Answer Blocks, Spec Tables & Structured Q&A in Top 30% of Pages**
   - **File path:** `src/components/HomeClient.tsx` (L145–L248), `src/app/(public)/services/page.tsx` (L287–L362).
   - **Current gap:** Pages rely on short visual slogans/cards with thin body text, no self-contained 40–60 word direct definitions or 130–170 word fact blocks in the top 30%, no HTML spec tables (Komori GL-437 640×940 mm, twin Enthrone 429 530×750 mm, GSM range, MOQ, turnaround, industries served), and no visible buyer Q&A. Live query `"best commercial offset printing press Guwahati Assam"` omits Aurora Fine Arts completely.
   - **Concrete fix:** Add a concise fact-dense summary block above the fold / upper 30% on `/` and `/services`, an HTML `<table>` of press formats, paper GSM, binding options, MOQs, and NE India dispatch timelines, plus a visible B2B buyer Q&A section (structured HTML headings/paragraphs; no `FAQPage` SERP claim).
   - **Expected SEO/GEO impact:** Improves passage extractability for Google AI Overviews, AI Mode, ChatGPT Search, and Perplexity.

4. **Missing Open Graph Images & Twitter Card Metadata**
   - **File path:** `src/app/layout.tsx` (L19–L24), `src/app/(public)/page.tsx` (L13–L19), `src/app/(public)/services/page.tsx` (L13–L19).
   - **Current gap:** `openGraph` omits `images` and `twitter` card metadata is absent across root and route metadata.
   - **Concrete fix:** Add a `1200×630` press-floor OG image (e.g., `public/og-aurora-press.jpg`) and configure `openGraph.images` + `twitter: { card: "summary_large_image" }` in `layout.tsx` and key routes.
   - **Expected SEO/GEO impact:** Improves CTR on WhatsApp/LinkedIn B2B shares and AI desktop Link Previews.

5. **Parameterized Internal Quote Links (`/quote?service=...`, `/quote?machine=...`)**
   - **File path:** `src/components/HomeClient.tsx` (L332, L428, L569), `src/app/(public)/services/page.tsx` (L58, L76, L94, L113, L131, L149).
   - **Current gap:** 11+ prominent internal `<Link>` URLs append `?service=` or `?machine=` query parameters to `/quote`, risking duplicate parameter URL discovery/index bloat if `/quote` lacks a strict self-referencing canonical.
   - **Concrete fix:** Verify `alternates: { canonical: "/quote" }` in `src/app/(public)/quote/page.tsx` (`TO CONFIRM`) and monitor GSC for parameterized `/quote?*` indexing (or switch to client-side selection/hash params if duplicates appear).
   - **Expected SEO/GEO impact:** Prevents parameter index bloat and preserves crawl efficiency.

---

## 3. Medium (Fix Within 1 Month — CWV/INP, Technical Hygiene & AI Crawlers)

1. **CWV / INP & Non-JS Render Risks (`LenisWrapper`, `HeroVideo`, `ScrollReveal`)**
   - **File path:** `src/app/(public)/layout.tsx` (L15), `src/components/HomeClient.tsx` (L137, L224–L585), `src/app/(public)/services/page.tsx` (L327, L339).
   - **Current gap:** Site-wide `LenisWrapper` smooth-scroll JS can degrade **INP** (target ≤200ms); `HeroVideo` occupies the primary LCP viewport; `ScrollReveal` wraps below-the-fold sections (risking `opacity: 0` delay/CLS). *(Live render unchecked.)*
   - **Concrete fix:** Ensure `HeroVideo` uses an optimized static poster (`fetchPriority="high"`) with deferred video load; ensure `ScrollReveal` keeps SSR HTML visible without blocking initial paint; benchmark LCP (≤2.5s), **INP** (≤200ms), and CLS (≤0.1) in PSI/CrUX and disable Lenis on touch/mobile devices.
   - **Expected SEO/GEO impact:** Safeguards Core Web Vitals (ranking signal) and ensures full content visibility for non-JS AI crawlers.

2. **Missing HTTP Security Headers on Live Vercel Deployment**
   - **File path:** `next.config.*` (or `vercel.json`) — uninspected.
   - **Current gap:** Live `https://www.aurorafinearts.com/` sends only `Strict-Transport-Security: max-age=63072000`; missing `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, and `Content-Security-Policy`.
   - **Concrete fix:** Configure `headers()` in `next.config.*` with `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, and a baseline CSP.
   - **Expected SEO/GEO impact:** Hardens trust and baseline technical hygiene (not a direct ranking factor, but standard production security).

3. **Generic ALL-CAPS Image Alt Text & Unverified Footer NAP**
   - **File path:** `src/components/HomeClient.tsx` (L394), `src/app/(public)/services/page.tsx` (L41–L150, L217), `src/app/(public)/layout.tsx` (L22 `Footer`).
   - **Current gap:** Capability cards in `HomeClient.tsx` use ALL-CAPS titles (`"OFFSET PRINTING"`, `"FINE BINDING"`) as `alt`; 5 of 6 service cards in `services/page.tsx` omit `alt` and fall back to ALL-CAPS titles. Footer NAP/`tel:` link/hours visibility was not read under guardrail (`TO CONFIRM`).
   - **Concrete fix:** Write descriptive, natural-language `alt` attributes referencing real press/product work in Guwahati; confirm visible Footer NAP + clickable `tel:` link + business hours matching GBP verbatim.
   - **Expected SEO/GEO impact:** Improves Image Search discovery, accessibility, and local NAP trust signals.

4. **AI Crawler Policy (`robots.ts`), Sitemap Hygiene (`sitemap.ts`), IndexNow & Optional `llms.txt`**
   - **File path:** `src/app/robots.ts`, `src/app/sitemap.ts`, `public/llms.txt` (currently `404`).
   - **Current gap:** `robots.ts` uses wildcard `*` without separating AI search-citability crawlers (`OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`, `Googlebot`, `Applebot`) from training-only crawlers (`GPTBot`, `ClaudeBot`, `Google-Extended`, `CCBot`, `Bytespider`, `Applebot-Extended`); `sitemap.ts` hardcodes uniform `2026-12-15` `lastModified` and relies on ignored `priority`/`changeFrequency`; no IndexNow setup for Bing/ChatGPT/Copilot.
   - **Concrete fix:** Explicitly allow AI search crawlers (`OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`) in `robots.ts` and set training-bot policy separately by business licensing choice; use real per-route `lastModified` dates in `sitemap.ts`; enable IndexNow for Bing; optionally add `public/llms.txt` for non-Google AI tools (Google Search explicitly ignores `llms.txt` per May–July 2026 docs — do not expect Google ranking impact).
   - **Expected SEO/GEO impact:** Protects AI answer-engine citability and speeds up Bing/ChatGPT/Copilot indexing.

5. **Locality Spelling Consistency (`Bamunimaidam` vs `Bamunimaidan`)**
   - **File path:** `src/app/(public)/page.tsx` (L9), `src/app/(public)/services/page.tsx` (L9, L294, L351) + external directories.
   - **Current gap:** Website uses `"Bamunimaidam"`, while indexed directories (`idbf.in`, `justdial.com`) use `"Bamunimaidan"`.
   - **Concrete fix:** Match the exact official GBP address spelling (`TO CONFIRM`) across site copy, footer NAP, JSON-LD, and Tier-1 Indian directories.
   - **Expected SEO/GEO impact:** Prevents NAP/entity fragmentation in local and AI search graphs.

---

## 4. Off-Site / GBP (vs. York Print / Assam AI Overview & Local Pack Gaps)

- **Competitive Gap Snapshot (Live Grounding):**
  - Query `"best commercial offset printing press Guwahati Assam"` surfaces **Bhabani Offset, City Offset, S S Graphics, Fairgraphics, and Dutta's Printing Press** (citing `threebestrated.in`, `monotech.in`, `fairgraphics.com`, `ssgpress.co.in`, `justdial.com`) — **Aurora Fine Arts is absent**.
  - **York Print Pvt. Ltd.** dominates B2B commercial/packaging visibility via broad directory coverage (`yorkprint.in`, `indiamart.com`, `tradeindia.com`, `justdial.com`, `getbusiness.co.in`), explicit industry verticals (FMCG, pharma, F&B, apparel), and technical packaging specs (mono-cartons, corrugated flute A/B/C/E/G, multi-color UV, defect detection).
  - **Aurora Fine Arts** only surfaced via `aurorafinearts.com`, `justdial.com`, and `idbf.in`.
- **Google Business Profile (GBP — 32% Local Pack weight):**
  - Verify primary category = `Commercial Printer` (#1 local pack factor) + up to 4 secondary categories (`Print Shop`, `Bookbinder`, `Packaging Company`, `Digital Printing Service` as accurate).
  - Point GBP website URL to canonical `https://www.aurorafinearts.com/`, ensure exact NAP + open business hours (Local Pack factor #5), upload authentic press-floor photos/videos (Komori GL-437, twin Enthrone 429, Smyth-sewn bindery), and publish bi-weekly GBP Updates. Place common Q&As in GBP description & website (Google phased out GBP Q&A API Nov 2025).
- **Review Velocity & Responses (~20% Local Pack weight):**
  - Establish a steady B2B review cadence (no multi-week gaps; target 4.5+ stars and strong volume vs. Guwahati peers) and reply to 100% of reviews naturally referencing service + Guwahati/Assam. Never gate reviews.
- **B2B Citations, Bing Places & Apple Maps (3 of Top 5 AI Visibility Factors):**
  - Claim/optimize **Bing Places** (powers ChatGPT Search & Copilot — which do not read GBP directly) and **Apple Maps**.
  - Build/unify **IndiaMART**, **TradeIndia**, **Justdial**, **Sulekha**, **ExportersIndia**, and trade associations (**AIFMP**, **FINER / Assam Chamber**) with identical NAP, press specs, and `https://www.aurorafinearts.com/`.
- **"Best Of" Lists, Trade Press & Video Mentions (#1 AI Visibility Factor; Brand Mentions ~3x > Backlinks):**
  - Target **ThreeBestRated Guwahati** (currently driving AI answers for local competitors), **PrintWeek India**, **Indian Printer & Publisher (IPP)**, and a **Komori India** press-installation case study for the Komori Lithrone GL-437 (mirroring how `monotech.in` coverage put City Offset into AI search results).
  - Launch a **YouTube** channel (3–5 short press-floor & bindery videos — strongest AI citation correlation) and active **LinkedIn Company Page** with consistent `sameAs` links back to `https://www.aurorafinearts.com/`.

---

## 5. `TO CONFIRM` & Phase 2 Verification Checklist

- Confirm true founding year (`1983` vs `1996`).
- Confirm official GBP spelling (`Bamunimaidam` vs `Bamunimaidan`), full street address, verified phone (`+91 94351 10464` observed on `idbf.in`), email, operating hours, 5-decimal GPS coordinates, GBP primary/secondary categories, and live review count.
- Inspect unread files in Phase 2 before coding: `src/components/Footer.tsx`, `src/components/GoogleReviewsSection.tsx`, `src/app/(public)/quote/page.tsx`, `src/app/maintenance/page.tsx`, `next.config.*`.
- Run live render + PageSpeed Insights (mobile) + Google Rich Results Test + 30-day AI visibility recheck after Phase 2 fixes deploy.
