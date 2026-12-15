# Aurora Fine Arts (`aurorafinearts.com`) — Deep Performance, Efficiency & Responsiveness Audit

- **Audit Mode:** Strictly Read-Only (Zero source, config, or asset edits applied)
- **Target Stack:** Next.js `16.2.6` (App Router, Turbopack, `src/proxy.ts`), React `19.2.4`, Tailwind CSS v4 (`@tailwindcss/postcss`), GSAP `3.15.0` + `@gsap/react` `2.1.2`, Lenis `1.3.23`, Sanity `5.26.0` / `next-sanity` `13.0.3`, Nodemailer `10.5.0`
- **Production Runtime:** Custom HTTP entry `server.js` under Phusion Passenger on shared cPanel / LiteSpeed Enterprise (CloudLinux `NPROC = 100`, tight memory limits)
- **Test Methodology:** Full static AST/line-by-line review of all 43 files in `src/` + root configs, quantitative `.next` chunk & `.nft.json` dependency graph analysis, Pillow binary bitstream inspection of all 28 `public/` & icon assets, live production `node server.js` HTTP header & compression probing, 63-combination Headless Chromium CDP DOM geometry stress test (`7` routes × `9` viewports from `360×800` to `2560×1440`), interactive visual browser inspection, and cold-cache Desktop & Mobile (Slow 4G + 4× CPU throttle) Core Web Vitals profiling.

---

## 0. Hard Business & Hosting Invariants — Compliance Matrix

All findings and proposed fixes in this report strictly preserve the four non-negotiable business and hosting invariants:

| # | Hard Invariant | Current Audit Status | Constraint Applied to All Proposed Fixes |
| :- | :--- | :--- | :--- |
| **1** | **Shared cPanel / LiteSpeed (`server.js` via Phusion Passenger)** with CloudLinux `NPROC` (100 processes) & tight RAM limits | **AT RISK** — Unbounded 10-min SMTP socket defaults, 60s ISR disk/RAM churn, 50 MB ISR cache, missing `SIGTERM` drain, and uncapped Next.js build workers can spike threads/RAM. | No background daemons, no Redis/worker queues, no runtime Sharp/image workers; reduce Node.js per-request work, cap timeouts/memory, and offload static serving to LiteSpeed. |
| **2** | **`images: { unoptimized: true }` is intentional** to prevent `/_next/image` 503 crashes on cPanel | **PRESERVED (SIDE-EFFECT BUGS FOUND)** — Never re-enable Next.js runtime image optimization. However, raw unencoded `&` filenames now `404`, and `1400×1045` desktop WebPs ship directly to `360px` phones. | Keep `images: { unoptimized: true }`. Fix `&` filenames/URLs and pre-generate static responsive WebP sizes (`-480w.webp`, `-960w.webp`) at **build/authoring time** served via static `<picture>` / `srcSet`. |
| **3** | **`/quote` MUST NEVER display or calculate monetary/rupee amounts**; only sales-team confirmation + SMTP email | **100% COMPLIANT (PASS)** — Verified zero `₹`, `INR`, `Rs.`, rates, or pricing math across `QuoteClient.tsx`, `quoteSchema.ts`, `api/quote/route.ts`, and live Mode 01/02 UI walkthroughs. | Maintain strict non-monetary RFQ flow; optimize bundle weight (`-320 KB` leaked Zod chunk), sticky sidebar CSS, and `/api/quote` SMTP timeouts/validation only. |
| **4** | **`Logo.svg` must remain the site favicon** | **COMPLIANT IN `<head>` (SEVERE BLOAT FOUND)** — `layout.tsx` points favicon to `/logo.svg`, which is a `91.38 KB` SVG wrapping a base64 `3282×2022` PNG, duplicated 3× (`logo.svg`, `Aurora Fine Arts Logo.svg`, `src/app/icon.svg`) and fetched twice per visit. | Keep `/logo.svg` as the canonical site favicon; replace its internal base64 `3282×2022` raster with true vector `<path>` geometry (`~2–4 KB`) and reference `/logo.svg` in `Navbar.tsx` so browser cache shares one file. |

---

## 1. Master Scorecard & Route-by-Route Metrics

### 1.1 Route Performance, Bundle & Core Web Vitals Scorecard

*Measurements captured against `node server.js` (`NODE_ENV=production`) with cold cache (`Network.setCacheDisabled(true)`). Desktop profile: `1440×900`, `1×` CPU, `40 ms` RTT / `10 Mbps`. Mobile profile: `375×812`, `4×` CPU throttle, `150 ms` RTT / `1.6 Mbps` Slow 4G.*

| Route | Render Mode | First Load JS Raw (Gzip) | Shared CSS + Preloaded Fonts | Total Transferred Desktop / Mobile (Reqs) | Desktop FCP / LCP / TBT / CLS | Mobile FCP / LCP / TBT / CLS | Responsive Stress Test (`9` Viewports) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`/`** | ISR (`60s`) *(wasted)* | **804.66 KB** (`249.12 KB`, 12 chunks) | `57.3 KB` CSS (`10.3 KB` gz) + `170.8 KB` Fonts (4 woff2) | **1,701.2 KB** (50) / **1,426.5 KB** (41) | `296 ms` / **`296 ms`** / `0 ms` / `0` | `1,024 ms` / **`1,024 ms`** / `24 ms` / `0` | **FAIL** — `1024×768` text/button collision (`20×52 px`), Card 2 image `404`, 5–8 touch targets `<44px`, scrolled header lurch |
| **`/about`** | Static SSG *(100% client)* | **797.00 KB** (`247.53 KB`, 12 chunks) | `57.3 KB` CSS (`10.3 KB` gz) + `170.8 KB` Fonts (4 woff2) | **735.1 KB** (43) / **614.6 KB** (24) | `320 ms` / **`660 ms`** / `0 ms` / `0` | `1,168 ms` / **`1,168 ms`** / `29 ms` / `0` | **WARN** — 2–5 nav touch targets `<44px`, low-contrast `1983` cyan badge, scrolled header lurch |
| **`/services`** | ISR (`60s`) *(wasted)* | **779.18 KB** (`243.08 KB`, 12 chunks) | `57.3 KB` CSS (`10.3 KB` gz) + `170.8 KB` Fonts (4 woff2) | **1,235.5 KB** (51) / **1,177.1 KB** (35) | `324 ms` / **`884 ms`** / `0 ms` / `0` | `988 ms` / **`5,840 ms` (POOR)** / `29 ms` / `0` | **FAIL** — Cards 04 & 06 images `404`, `1024×768` Card 03 title clip & `214×1019` Card 04 ratio, 8–11 touch targets `<44px` |
| **`/machinery`** | ISR (`60s`) *(wasted)* | **780.78 KB** (`243.57 KB`, 12 chunks) | `57.3 KB` CSS (`10.3 KB` gz) + `170.8 KB` Fonts (4 woff2) | **1,443.9 KB** (50) / **851.1 KB** (36) | `312 ms` / **`748 ms`** / `0 ms` / `0` | `1,076 ms` / **`1,076 ms`** / `46 ms` / `0` | **FAIL** — Card 08 (`06 BINDERY`) image `404`, 2–5 touch targets `<44px`, `ScrollToTop` overlap at `768×1024` |
| **`/quote`** | Static SSG | **1,098.26 KB** (`314.11 KB`, 13 chunks) | `57.3 KB` CSS (`10.3 KB` gz) + `170.8 KB` Fonts (4 woff2) | **598.7 KB** (42) / **545.9 KB** (24) | `320 ms` / **`320 ms`** / `5 ms` / `0` | `980 ms` / **`980 ms`** / **`344 ms` (WARN)** / `0` | **WARN** — Sticky manifest broken on desktop (`overflow-x-hidden`), 2–5 touch targets `<44px` + `10×16 px` clear button |
| **`/contact`** | Static SSG *(100% client)* | **787.98 KB** (`245.08 KB`, 12 chunks) | `57.3 KB` CSS (`10.3 KB` gz) + `170.8 KB` Fonts (4 woff2) | **608.6 KB** (44) / **474.5 KB** (23) | `296 ms` / **`296 ms`** / `0 ms` / **`0.0148`** | `988 ms` / **`988 ms`** / `38 ms` / `0` | **WARN** — Orphaned route (`Navbar` links `CONTACT` -> `/quote`), `1024×768` mid-email line break (`@gm / ail.com`), `ScrollToTop` CTA overlap |
| **`/maintenance`** | Static SSG | **760.69 KB** (`236.98 KB`, 12 chunks) | `57.3 KB` CSS (`10.3 KB` gz) + `170.8 KB` Fonts (4 woff2) | ~425 KB *(static shell)* | — | — | **FAIL** — Renders duplicate global `<Footer />` exposing live site links during maintenance; HTTP `200` instead of `503` |
| **`/studio/[[...tool]]`** | Dynamic SSR | **5,872.82 KB** (`~1,955 KB`, 14 chunks) | Shared CSS + Studio CSS-in-JS | >2,100 KB *(Studio SPA)* | — | — | **WARN** — Root `<LenisWrapper>` hijacks Studio pane scrolling & appends public `<Footer />` below Studio |
| **`/api/quote`** | Dynamic Node API | Server-only (`96` traced files; `0` Sanity files) | N/A | JSON response (`~0.3 KB`) | TTFB `<15 ms` (validation) + SMTP RTT | — | N/A — **CRITICAL** missing SMTP timeouts (`10 min` default), rate limits, & max-length caps |

> **Note on `KB` Units:** Throughout this report, `1 KB = 1,024 bytes` (`KiB`) matching Next.js build diagnostics and DevTools transfer reporting. Note also that Desktop `Total Transferred` includes background `<Link>` RSC + JS chunk prefetches triggered automatically by visible `Navbar`/`Footer` links (including prefetching `/quote`'s `72.48 KB` gzipped Zod chunk on `/about`, `/contact`, `/services`, and `/machinery`).

---

### 1.2 Multi-Viewport Responsive Stress-Test Matrix (`9` Viewports × `7` Routes = `63` Tests)

- **Horizontal Document Overflow (`documentElement.scrollWidth > window.innerWidth`):** **`0 px` across all 63 route-viewport combinations** (both closed and with mobile drawer open at `360×800`).
- **Layout, Asset, Collision & Touch-Target Breakdown per Viewport:**

| Viewport | `/` | `/about` | `/services` | `/machinery` | `/quote` (Modes 01 & 02) | `/contact` | `/maintenance` |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`360×800`** *(Small Mobile)* | **FAIL:** Card 2 img `404`; 5 targets `<44px` (`MENU` `63×28`); unlocked menu scroll; `ScrollToTop` overlap (`46×8`) | **WARN:** 2 nav targets `<44px`; low-contrast `1983` cyan badge; hover-only copy on touch | **FAIL:** Cards 04 & 06 imgs `404`; 8 targets `<44px` (6× `INQUIRE` `86×36`); `ScrollToTop` overlap (`48×36`) | **FAIL:** Card 08 img `404`; 2 nav targets `<44px` | **WARN:** 2 nav targets `<44px` (`+ 10×16` `REF` clear btn when active); all 37 form controls fit cleanly (`0` overflow) | **WARN:** 2 nav targets `<44px`; email fits single line cleanly | **FAIL:** Duplicate global `<Footer />` rendered |
| **`375×812`** *(iPhone Mini/X)* | **FAIL:** Card 2 img `404`; 5 targets `<44px`; `ScrollToTop` overlap (`46×46`) | **WARN:** 2 nav targets `<44px`; `1983` cyan contrast | **FAIL:** Cards 04 & 06 imgs `404`; 8 targets `<44px`; `ScrollToTop` overlap (`48×31`) | **FAIL:** Card 08 img `404`; 2 nav targets `<44px` | **WARN:** 2 nav targets `<44px`; clean form stacking | **WARN:** 2 nav targets `<44px` | **FAIL:** Duplicate `<Footer />` |
| **`430×932`** *(Large Mobile)* | **FAIL:** Card 2 img `404`; 5 targets `<44px` | **WARN:** 2 nav targets `<44px` | **FAIL:** Cards 04 & 06 imgs `404`; 8 targets `<44px`; `ScrollToTop` overlaps Card 02 (`12×25`) | **FAIL:** Card 08 img `404`; 2 nav targets `<44px` | **WARN:** 2 nav targets `<44px`; clean form stacking | **WARN:** 2 nav targets `<44px`; `ScrollToTop` overlaps email/phone cards (`48×15`) | **FAIL:** Duplicate `<Footer />` |
| **`768×1024`** *(Tablet Portrait)* | **FAIL:** Card 2 img `404`; 8 targets `<44px` (desktop nav `28px` tall on touch); header scroll lurch | **WARN:** 5 touch nav targets `<44px` (`28–36px` tall) | **FAIL:** Cards 04 & 06 imgs `404` + empty 2-col right half; 11 targets `<44px`; `BACK TO HOME` wraps 3 lines | **FAIL:** Card 08 img `404`; 5 nav targets `<44px`; `ScrollToTop` overlaps card copy (`30×48`) | **WARN:** 5 nav targets `<44px`; single-col form stacks cleanly | **WARN:** 5 nav targets `<44px`; `ScrollToTop` overlaps email card (`48×28`) | **FAIL:** Duplicate `<Footer />` |
| **`1024×768`** *(Tablet Landscape)* | **FAIL:** **`Industrial Capacity` `<p>` crushed (`99px` wide) & overlaps `EXPLORE MACHINERY` (`20×52px`)**; Card 2 `404`; 8 targets `<44px` | **WARN:** 5 touch nav targets `<44px` | **FAIL:** Cards 04 & 06 `404`; **Card 03 title clipped at `214px` col**; **Card 04 `214×1019px` (`1:4.75` skyscraper)**; 11 targets `<44px` | **FAIL:** Card 08 img `404`; 5 nav targets `<44px` | **WARN:** 5 nav targets `<44px`; sticky manifest broken (`overflow-x-hidden`) | **WARN:** Email breaks mid-word (`@gm / ail.com`); phone wraps 2 lines; `ScrollToTop` overlap (`48×48`) | **FAIL:** Duplicate `<Footer />` |
| **`1280×720`** *(Laptop HD)* | **FAIL:** Card 2 img `404`; header scroll lurch | **PASS** *(minor header scroll lurch)* | **FAIL:** Cards 04 & 06 imgs `404`; Card 04 tall vertical crop | **FAIL:** Card 08 img `404` | **WARN:** Sticky `<aside>` scrolls off-screen (`overflow-x-hidden`) + `lg:top-24` (`96px`) < `100px` header | **WARN:** `ScrollToTop` overlaps `VISIT US` card (`48×48`); `0.0148` CLS | **FAIL:** Duplicate `<Footer />` |
| **`1440×900`** *(Desktop)* | **FAIL:** Card 2 img `404`; minor hero `.` touching CTP ring | **PASS** *(minor header scroll lurch)* | **FAIL:** Cards 04 & 06 imgs `404`; Card 04 `318×944px` (`1:3` ratio cropping `75%` of `4:3` photo) | **FAIL:** Card 08 img `404` | **WARN:** Sticky `<aside>` broken (`rectTop = -217px` at `scrollY=700`); `ScrollToTop` overlap (`22×18`) | **WARN:** `ScrollToTop` overlaps `RETURN TO HOME` (`48×23`); `0.0148` CLS | **FAIL:** Duplicate `<Footer />` |
| **`1920×1080`** *(Full HD)* | **FAIL:** Card 2 img `404`; `1800px` max-w centers cleanly | **PASS** | **FAIL:** Cards 04 & 06 imgs `404`; Card 04 tall aspect ratio | **FAIL:** Card 08 img `404` | **WARN:** Sticky `<aside>` broken (`overflow-x-hidden`) | **PASS** *(minor `0.0148` CLS)* | **FAIL:** Duplicate `<Footer />` |
| **`2560×1440`** *(Ultrawide QHD)* | **FAIL:** Card 2 img `404`; `1800px` container centers (`372px` gutters); header scroll lurch (`x=676` mid-transition) | **PASS** | **FAIL:** Cards 04 & 06 imgs `404`; Card 04 `432×832px` (`1:1.93` ratio) | **FAIL:** Card 08 img `404`; `1800px` container centers cleanly | **WARN:** Sticky `<aside>` broken; header scroll lurch (`x=1079` mid-transition) | **PASS** | **FAIL:** Duplicate `<Footer />` |

---

## 2. Workstream Deep-Dive Summaries Tables

### 2.1 Workstream 2 — Bundle Weight & Sanity Isolation Verification

1. **Sanity / `@sanity/ui` / `refractor` / `styled-components` Client Isolation: `100% ISOLATED (PASS)`**
   - Every JavaScript chunk referenced by `/`, `/about`, `/services`, `/machinery`, `/quote`, `/contact`, and `/maintenance` was scanned for `sanity`, `@sanity/ui`, `sanity/structure`, `refractor`, `Prism`, `styled-components`, and `data-styled`.
   - **Result:** **`0 bytes`** of Sanity Studio, `@sanity/ui`, `refractor`, or `styled-components` code appear in any public customer client bundle. All 11 Sanity/Studio chunks (`15fzeo7ov1h7d.js` = `4,296.37 KB`, `04n.dwg8po4py.js` = `525.13 KB`, `0sr_n4f_2d6--.js` = `391.30 KB`, plus 8 chunks = **`5,295.91 KB` raw / `1,671.74 KB` gzip**) have `in_any_public_route: false` and load exclusively on `/studio/[[...tool]]`.
   - **Server `.nft.json` Trace Note:** `@sanity/client` (`stegaEncodeSourceMap`) is traced into server bundles for `/` (`page.js.nft.json`) and `/machinery` (`machinery/page.js.nft.json`) only, with zero `@sanity/ui`, `refractor`, or `styled-components` on public server traces.
2. **Why Public First Load JS Is Still Heavy (`779–805 KB` Raw / `243–249 KB` Gzip Baseline; `1,098 KB` Raw / `314 KB` Gzip on `/quote`):**

| Chunk File | Raw KB | Gzip KB | Loaded On | Attribution / Contents |
| :--- | ---: | ---: | :--- | :--- |
| `0rwwge57xnfls.js` | `198.63 KB` | `62.58 KB` | All routes (shared) | React 19 (`react-dom` client hydration runtime) |
| `09rh3ww0zx3_1.js` | `143.58 KB` | `38.59 KB` | All routes (shared) | Next.js 16 App Router client runtime & navigation |
| `03~yq9q893hmn.js` | `109.96 KB` | `38.55 KB` | All public routes | Next.js client router / image / link prefetch runtime |
| `052_rgenbp_yq.js` | `68.52 KB` | `26.45 KB` | All routes (shared) | **GSAP 3.15 core** (forced globally by `RootLayout` -> `LenisWrapper`, `Footer`, `ScrollToTop`) |
| `0i.l9589uvx0j.js` | `53.48 KB` | `12.62 KB` | All routes (shared) | Next.js RSC flight payload parser & client boundary helpers |
| `128aahewwf1we.js` | `43.45 KB` | `9.06 KB` | All routes (shared) | Next.js shared framework utilities |
| `0c.j2g_b5rzch.js` | `42.34 KB` | `17.02 KB` | All routes (shared) | **GSAP `ScrollTrigger`** (forced globally by `LenisWrapper` + `Footer`, even on `/quote` & `/services`!) |
| `05rmwv.gyiwxv.js` | `34.49 KB` | `10.80 KB` | All routes (shared) | **`lenis` (`1.3.23`) + `@gsap/react` (`useGSAP`) + `LenisWrapper` + `ScrollToTop`** |
| `0wjx1qarcnur7.js` | `26.99 KB` | `8.29 KB` | All routes (shared) | **`Footer.tsx`** (`199` lines of static JSX hydrated globally for 1 fade tween) |
| `0-w966uza5eby.js` | `23.58 KB` | `7.09 KB` | All routes (shared) | Shared polyfills / Next.js client bootstrap |
| `turbopack-08pjk3sk19e4g.js` | `10.37 KB` | `4.07 KB` | All routes (shared) | Turbopack chunk loader |
| **Shared Baseline Subtotal** | **`755.39 KB`** | **`235.12 KB`** | **Every route** | **`145.35 KB` raw (`54.27 KB` gz) is GSAP + ScrollTrigger + Lenis + `@gsap/react`** |
| `0f.r5w9_s2vbz.js` | **`319.98 KB`** | **`71.30 KB`** | **`/quote`** *(+ prefetched via `<Link href="/quote">` on all pages!)* | **LEAKED `zod` v4 (`4.4.3`) + `QuoteClient.tsx`** — `zod` is 100% unused by `QuoteClient`! |
| Route leaf chunk (`0_xc...`, `0zij...`, etc.) | `22.90–49.29 KB` | `7.67–13.98 KB` | Per route | `Navbar.tsx` (re-bundled into every page leaf!) + page client components (`HomeClient`, `about/page`, `contact/page`, etc.) |

---

### 2.2 Workstream 3 — Complete `public/` & `icon.svg` Asset Inventory (`28` Files, `3.07 MB` Total)

*All 20 `.webp` files share identical intrinsic dimensions of **`1400 × 1045 px` (`1.46 MP`, `4:3` lossy `VP8` RGB)** and return `Cache-Control: public, max-age=0` from `server.js`.*

| Asset Path | Size (KB) | Intrinsic Dimensions | Rendered Size (`360w` / `1440w`) | Oversize (`360w` / `1440w`) | Live HTTP Status | `400w` / `800w` q78 Est. | Issues Flagged |
| :--- | ---: | :--- | :--- | :--- | :---: | ---: | :--- |
| `public/Aurora Fine Arts Logo.svg` | `91.38 KB` (`54.5 KB` gz) | `viewBox 85×51` (**embeds `3282×2022` PNG!**) | `28×28` / `40×40` | `117×` / `82×` *(embedded PNG)* | `200` | `~3 KB` *(true vector)* | **0 `<path>`s (base64 PNG!)**; duplicate of `logo.svg` & `icon.svg`; spaces in URL; hits `proxy.ts` |
| `public/logo.svg` | `91.38 KB` (`54.5 KB` gz) | `viewBox 85×51` (**embeds `3282×2022` PNG!**) | Favicon (`16×16`–`32×32`) | `102×`–`205×` | `200` | `~3 KB` *(true vector)* | Identical SHA-256 `2ace650aa10e`; downloaded **separately** from Navbar logo (`+55.5 KB` waste) |
| `src/app/icon.svg` | `91.38 KB` (**`91.4 KB` uncomp!**) | `viewBox 85×51` (**embeds `3282×2022` PNG!**) | Unreferenced in `<head>` | — | `200` (`enc=NONE`) | Remove (`0 KB`) | Shadowed by `layout.tsx` `icons`, yet compiled as un-gzipped `/icon.svg` route (`max-age=0`) |
| `public/Aurora Home Services/01 OFFSET PRINTING.webp` | **`297.61 KB`** | `1400×1045` | `340×376` / `434×456` | `4.12×` / `3.23×` | `200` | `29.1 KB` / `89.6 KB` | **Heaviest image (`0.208 B/px`)**; spaces in URL; hits `proxy.ts` |
| `public/Aurora Home Services/02 COMMERCIAL & BULK PRINT.webp` | `139.02 KB` | `1400×1045` | `340×376` / `434×456` | — *(broken)* | **`404`!** | `17.9 KB` / `48.7 KB` | **BROKEN IN PROD (`&` in filename returns `404 text/html`)**; hits `proxy.ts` |
| `public/Aurora Home Services/03 FINE BINDING.webp` | `130.73 KB` | `1400×1045` | `340×376` / `434×456` | `4.12×` / `3.23×` | `200` | `17.0 KB` / `43.1 KB` | Oversized on mobile/desktop; spaces in URL; hits `proxy.ts` |
| `public/Aurora Services/01  PREMIUM CALENDARS.webp` | **`208.77 KB`** | `1400×1045` | `340×280` / `318×465` | `4.12×` / `4.40×` | `200` | `22.2 KB` / `66.4 KB` | **Causes `5,840 ms` `/services` Mobile LCP**; eager below fold on `/` (`360w`); missing `fetchPriority="high"`; double space |
| `public/Aurora Services/02  GREETING CARDS.webp` | `187.85 KB` | `1400×1045` | `340×280` / `318×465` | `4.12×` / `4.40×` | `200` | `22.2 KB` / `64.5 KB` | Eager below fold on `/` & `/services` (`360w`), stealing LCP bandwidth; double space |
| `public/Aurora Services/03  FINE BOOKS.webp` | `147.79 KB` | `1400×1045` | `340×280` / `318×465` | `4.12×` / `4.40×` | `200` | `14.0 KB` / `41.9 KB` | Eager below fold on `/` & `/services` (`360w`); double space |
| `public/Aurora Services/04 POSTERS & POS DISPLAYS.webp` | `186.85 KB` | `1400×1045` | `340×376` / `318×944` | — *(broken)* | **`404`!** | `22.0 KB` / `63.7 KB` | **BROKEN (`&` -> `404`)**; eager on `/services`; `4:3` landscape forced into `318×944` (`1:3` vertical skyscraper) |
| `public/Aurora Services/05 BUSINESS STATIONERY.webp` | `66.90 KB` | `1400×1045` | `340×336` / `318×451` | `4.12×` / `4.40×` | `200` | `9.8 KB` / `23.5 KB` | `4.4×` oversized even on `1440w` desktop; spaces in URL; hits `proxy.ts` |
| `public/Aurora Services/06 INSTITUTIONAL & PERIODICALS.webp` | `186.77 KB` | `1400×1045` | `340×347` / `665×451` | — *(broken)* | **`404`!** | `19.0 KB` / `58.0 KB` | **BROKEN (`&` -> `404`)**; spaces in URL; hits `proxy.ts` |
| `public/Aurora Machinery/01  PRE-PRESS Thermostar CTP.webp` | `62.53 KB` | `1400×1045` | `304×227` / `376×281` | `4.61×` / `3.72×` | `200` | `7.0 KB` / `19.8 KB` | `4.6×` oversized on mobile, `3.7×` on desktop; double space; hits `proxy.ts` |
| `public/Aurora Machinery/02  PRE-PRESS Technova Violet CTP.webp` | `79.47 KB` | `1400×1045` | `304×227` / `376×281` | `4.61×` / `3.72×` | `200` | `8.5 KB` / `25.0 KB` | Oversized; double space; hits `proxy.ts` |
| `public/Aurora Machinery/03  OFFSET PRESS Komori Enthrone - 429.webp` | `132.76 KB` | `1400×1045` | `304×227` / `376×281` | `4.61×` / `3.72×` | `200` | `13.0 KB` / `40.5 KB` | Eager (`loading=None`) on `/machinery` despite being below fold at `360×800`; double space |
| `public/Aurora Machinery/04  OFFSET PRESS 4Hi Web Offset.webp` | `141.17 KB` | `1400×1045` | `304×227` / `376×281` | `4.61×` / `3.72×` | `200` | `15.6 KB` / `44.8 KB` | Oversized (`141 KB` vs `15.6 KB` at `400w`); double space |
| `public/Aurora Machinery/05  OFFSET PRESS Sakurai SCol D-Demy.webp` | `145.05 KB` | `1400×1045` | `304×227` / `376×281` | `4.61×` / `3.72×` | `200` | `12.5 KB` / `40.4 KB` | Oversized (`145 KB` vs `12.5 KB` at `400w`); double space |
| `public/Aurora Machinery/06  BINDERY 6 & 1 Clamp Perfect binder.webp` | `131.21 KB` | `1400×1045` | `304×227` / `376×281` | — *(broken)* | **`404`!** | `13.3 KB` / `39.6 KB` | **BROKEN (`&` -> `404`)**; double space; hits `proxy.ts` |
| `public/Aurora Machinery/07  BINDERY 3 Knife Trimmer.webp` | `113.13 KB` | `1400×1045` | `304×227` / `376×281` | `4.61×` / `3.72×` | `200` | `11.9 KB` / `34.3 KB` | Oversized; double space; hits `proxy.ts` |
| `public/Aurora Machinery/08  BINDERY Auto Paper Folding.webp` | `127.24 KB` | `1400×1045` | `304×227` / `376×281` | `4.61×` / `3.72×` | `200` | `11.8 KB` / `37.8 KB` | Oversized; double space; hits `proxy.ts` |
| `public/Aurora Machinery/09  BINDERY Hard case binder.webp` | `141.54 KB` | `1400×1045` | `304×227` / `376×281` | `4.61×` / `3.72×` | `200` | `14.4 KB` / `43.8 KB` | Oversized; double space; hits `proxy.ts` |
| `public/Aurora Machinery/10 OFFSET PRESS KOMORI Lithrone GL 437.webp` | `135.23 KB` | `1400×1045` | `304×227` (`360w`) / `544×760` (`/about` `1440w`) | `4.61×` / `2.57×` | `200` | `13.2 KB` / `40.3 KB` | LCP image on `/about` & `/machinery` desktop, **missing `fetchPriority="high"`** |
| `public/Aurora Machinery/11  DIGITAL PRESS Konica Minolta Digital Press.webp` | `101.16 KB` | `1400×1045` | `304×227` / `376×281` | `4.61×` / `3.72×` | `200` | `8.6 KB` / `28.9 KB` | Oversized; double space; hits `proxy.ts` |
| `public/{file,globe,next,vercel,window}.svg` *(5 files)* | `3.23 KB` total | `16×16`–`1155×1000` | Unreferenced | — | `200` | Remove (`0 KB`) | Dead `create-next-app` boilerplate SVGs; all 5 match `src/proxy.ts` |

---

## 3. Prioritized Findings (`CRITICAL` -> `HIGH` -> `MEDIUM` -> `LOW`)

### CRITICAL SEVERITY (P0)

#### `CRIT-01` — Four `public/` WebP Images Return HTTP `404 Not Found` Across Production Pages Due to Unencoded `&` Under `images.unoptimized: true`
- **Workstreams:** WS3 (Assets & Network), WS5 (Responsive & Visual UI)
- **Locations:**
  - `src/app/page.tsx:L31` & `src/components/HomeClient.tsx:L44` -> `/Aurora Home Services/02 COMMERCIAL & BULK PRINT.webp` (`139.02 KB`)
  - `src/app/services/page.tsx:L106` -> `/Aurora Services/04 POSTERS & POS DISPLAYS.webp` (`186.85 KB`)
  - `src/app/services/page.tsx:L138` -> `/Aurora Services/06 INSTITUTIONAL & PERIODICALS.webp` (`186.77 KB`)
  - `src/app/machinery/page.tsx:L179` -> `/Aurora Machinery/06  BINDERY 6 & 1 Clamp Perfect binder.webp` (`131.21 KB`)
- **Concrete Evidence:**
  - Direct live probe against `http://localhost:3000`:
    - `GET /Aurora%20Home%20Services/02%20COMMERCIAL%20&%20BULK%20PRINT.webp` -> **`404 Not Found` (`text/html; charset=utf-8`, rendering the full 17 KB Next.js 404 HTML page)**
    - `GET /Aurora%20Home%20Services/02%20COMMERCIAL%20%26%20BULK%20PRINT.webp` -> **`200 OK` (`image/webp`, `142,354 bytes`)**
  - Confirmed `naturalWidth: 0, naturalHeight: 0` across all 9 viewports (`360×800` through `2560×1440`) on `/` (Core Capabilities Card 2), `/services` (Cards 04 & 06), and `/machinery` (Card 08).
- **Root Cause:** Previously, `/_next/image?url=...` passed paths through `encodeURIComponent()`, encoding `&` as `%26`. With `images: { unoptimized: true }` enabled in `next.config.ts:L5` for cPanel stability, `<Image>` outputs the raw string into `<img src="...">`. Browsers request literal `&` in the URL path, which Next.js's custom server / static path resolver fails to match against filesystem filenames containing `&` (and routes each failed request through `src/proxy.ts` into `/_not-found` SSR/SSG rendering!).
- **Proposed Fix Strategy & Risk:**
  - **Fix:** Rename asset filenames to clean lowercase kebab-case without spaces, double spaces, or `&` (e.g., `02-commercial-bulk-print.webp`, `04-posters-pos-displays.webp`, `06-institutional-periodicals.webp`, `06-bindery-perfect-binder.webp`) — or immediately encode `&` as `%26` in the 5 `src/` string literals as a zero-file-rename hotfix.
  - **Risk:** **Low** (preserves `images: { unoptimized: true }`; zero runtime changes).

---

#### `CRIT-02` — `/services` Mobile LCP Fails Core Web Vitals at `5,840 ms` (> 4.0s Poor Threshold)
- **Workstreams:** WS3 (Assets & Network), WS6 (Core Web Vitals)
- **Locations:** `src/app/services/page.tsx:L247-L256`; `public/Aurora Services/01  PREMIUM CALENDARS.webp` (`208.77 KB`), `02  GREETING CARDS.webp` (`187.85 KB`), `03  FINE BOOKS.webp` (`147.79 KB`), `04 POSTERS & POS DISPLAYS.webp` (`404`).
- **Concrete Evidence:**
  - Cold Mobile Slow-4G CWV benchmark on `/services`: **`FCP = 988 ms`**, **`LCP = 5,840 ms` (FAIL — 2.3× over the 2,500 ms Good threshold)**, **`1,177.13 KB`** transferred across `35` requests (`670.18 KB` Images + `304.14 KB` JS + `172.02 KB` preloaded WOFF2 fonts).
  - LCP element `01  PREMIUM CALENDARS.webp` is `1400×1045 px` (`208.77 KB`) rendered into a **`340×336 px`** card at `360×800` (`4.12×` wider / `12.8×` more pixels than displayed; `400w` q78 WebP measures **`22.17 KB`**, an **89.4% reduction**).
  - None of the images on `/services` (or `/about` or `/machinery`) has `fetchPriority="high"` in the rendered HTML (`prio=auto` across every `<img>`), while Cards 02, 03, and 04 (`index < 4`) omit `loading="lazy"` even though Cards 02–04 sit **below the fold** at `360×800`!
- **Root Cause:** Under `images: { unoptimized: true }`, Next.js `<Image>` ignores `sizes` and `quality`, shipping full `1400×1045` desktop files. Simultaneously loading 3 eager `150–209 KB` desktop images + 1 broken 404 HTML response + `172 KB` preloaded fonts saturates the 1.6 Mbps mobile pipe.
- **Proposed Fix Strategy & Risk:**
  - **Fix:** (1) Only mark `index === 0` eager with explicit `fetchPriority="high"` on mobile (lazy-load `index >= 1` or `index >= 2`); (2) pre-generate static `-480w.webp` (`~14–22 KB`) and `-960w.webp` (`~42–66 KB`) files at build/authoring time and render a lightweight `<ResponsivePicture>` helper (`<img srcSet="...-480w.webp 480w, ...-960w.webp 960w, ... 1400w" sizes="...">`) — 100% compatible with `images: { unoptimized: true }` on cPanel; (3) drop unused `Inter` + `latin-ext` font preloads (`-152.6 KB`). Projected `/services` Mobile LCP drops from **`5,840 ms` -> `~1,450–1,750 ms`**.
  - **Risk:** **Low**.

---

#### `CRIT-03` — `/api/quote` Per-Request Nodemailer Instantiation With 10-Minute Socket Timeouts, Zero Rate Limiting, & Zero Input Max-Length Caps Threatens CloudLinux `NPROC` (100) & RAM
- **Workstreams:** WS6 (Runtime & cPanel Resource Footprint), WS1 (Architecture)
- **Locations:** `src/app/api/quote/route.ts:L312-L315, L393-L396, L446-L470, L488-L491`; `src/lib/schemas/quoteSchema.ts:L131-L178`.
- **Concrete Evidence:**
  - `route.ts:L446-L454` allocates a new `nodemailer.createTransport({...})` on every `POST` with **zero timeout options** — inheriting Nodemailer's defaults: `connectionTimeout: 120,000 ms` (2 min), `greetingTimeout: 30,000 ms` (30 s), and **`socketTimeout: 600,000 ms` (10 minutes)**.
  - `validateQuoteSubmission()` (`quoteSchema.ts:L148-L173`) enforces *minimum* lengths (`fullName >= 2`, `phone >= 10` digits, `address >= 5`) and **`0` maximum lengths** on `directBrief`, `contact.*`, `specifications.*` strings, or array lengths (`printMedium`, `postPressFinishing`, etc.), nor does `route.ts:L314` check `Content-Length` before `await request.json()`.
  - `route.ts:L394` trusts client-supplied `body.rfqId` matching unanchored `/^AFA-/i` and interpolates `rfqId`, `fullName`, and `companyName` into `subject` (`L456-L458`) without stripping `\r`/`\n`.
  - `route.ts:L488-L491` leaks raw `error.message` (SMTP host/user diagnostics) to external clients on HTTP `500`.
- **Root Cause:** No defensive resource bounds around outbound network I/O and user payload sizes. On shared cPanel/Passenger (`NPROC = 100`), 8–12 stalled SMTP sockets or oversized multi-MB JSON payloads will exhaust libuv's 4 DNS threads, spike V8 heap during synchronous `escapeHtml()` + HTML email string concatenation, and force Passenger to spawn additional Node processes (~7–11 Linux LWPs each) into `EAGAIN` `503` crashes.
- **Proposed Fix Strategy & Risk:**
  - **Fix:** (1) Set explicit `connectionTimeout: 8000`, `greetingTimeout: 8000`, `socketTimeout: 15000` on a module-scoped reusable `transporter`; (2) reject `Content-Length > 32_768` (32 KB) before `request.json()` and cap field lengths (`directBrief <= 4000`, `fullName/company/email <= 160`, `address <= 500`, arrays `<= 15` items); (3) strip `[\r\n]+` from `subject` fields and generate `rfqId` server-side (or enforce `/^AFA-\d{8}-[A-Z0-9]{4}$/`); (4) add an in-memory sliding-window IP rate limiter (e.g., max 5 RFQs / 10 min / IP with bounded `Map` max 1,000 entries); (5) return generic 500 client messages while logging details server-side.
  - **Risk:** **Low** (strictly hardens reliability while keeping `/quote`'s exact non-monetary confirmation UX and SMTP flow).

---

#### `CRIT-04` — Accidental `320.0 KB` (`71.3 KB` Gzip) Zod v4 Client Bundle Leak Into `/quote` (+ Background Prefetch Across Every Public Page) Drives Mobile TBT to `344 ms`
- **Workstreams:** WS2 (Bundle Weight), WS1 (Architecture), WS6 (Core Web Vitals)
- **Locations:** `src/components/QuoteClient.tsx:L6-L20` -> `src/lib/schemas/quoteSchema.ts:L1, L193-L203` (compiled chunk `.next/static/chunks/0f.r5w9_s2vbz.js`).
- **Concrete Evidence:**
  - `/quote` First Load JS is **`1,098.26 KB` uncompressed / `314.11 KB` gzipped** (`319.98 KB` raw / `71.30 KB` gzip in chunk `0f.r5w9_s2vbz.js` alone) — **+318 KB heavier than every other public route**.
  - On 4× CPU-throttled Mobile, `/quote` records **`TBT = 344 ms`** across 3 main-thread Long Tasks (`245 ms`, `171 ms`, `78 ms`), compared to `24–46 ms` TBT on all other routes.
  - **Cross-Site Prefetch Multiplier:** Because `Navbar.tsx:L235` renders `<Link href="/quote">` (`CONTACT`) above the fold on every page, Next.js automatically prefetches `0f.r5w9_s2vbz.js` (**`72.48 KB` transferred over the network**) in the background on `/`, `/about`, `/services`, `/machinery`, and `/contact`!
- **Root Cause:** `QuoteClient.tsx` and `/api/quote/route.ts` use the zero-dependency TypeScript validator `validateQuoteSubmission()` (`quoteSchema.ts:L131-L178`) and option arrays (`quoteSchema.ts:L53-L103`). They **do not use Zod at all**. However, `quoteSchema.ts:L1` imports `{ z } from "zod"` and executes `export const quoteSchema = z.object(...)` at module top level (`L193-L203`) solely for the **dead** `src/app/actions/submitQuote.ts` Server Action. Because `z.object()` is not marked pure, Turbopack cannot tree-shake `zod@4.4.3` out of `QuoteClient.tsx`.
- **Proposed Fix Strategy & Risk:**
  - **Fix:** Remove the dead `quoteSchema = z.object(...)` export and `import { z } from "zod"` from `src/lib/schemas/quoteSchema.ts` (and retire dead `submitQuote.ts` / `zod` from `package.json`). Immediately eliminates `~250+ KB` raw (`~55+ KB` gzip) from `/quote` AND removes `~55 KB` of background `<Link>` prefetch traffic from every customer landing page!
  - **Risk:** **Very Low** (`quoteSchema` has zero active callers in production).

---

#### `CRIT-05` — Persistent `<Footer />` Stale `ScrollTrigger` Leaves Footer Permanently Invisible (`opacity: 0`) After Tall-to-Short Client Navigation
- **Workstreams:** WS4 (Animation & Cleanup), WS1 (Architecture)
- **Locations:** `src/app/layout.tsx:L39-L43`, `src/components/Footer.tsx:L42-L61`, `src/components/LenisWrapper.tsx:L37-L42`.
- **Concrete Evidence:**
  - `<Footer />` is mounted once in `RootLayout` (`layout.tsx:L41`) outside `{children}` and never unmounts during `<Link>` SPA navigation.
  - `Footer.tsx:L45-L58` executes `gsap.set(zones, { y: 50, opacity: 0 })` once on initial mount with `ScrollTrigger` `start: "top 92%"`, `toggleActions: "play none none none"`.
  - Neither `LenisWrapper.tsx:L37-L42` nor `Footer.tsx` calls `lenis.resize()` or `ScrollTrigger.refresh()` when `pathname` changes. Navigating via `Navbar` from `/` (`~3,200 px` tall) or `/machinery` (`~4,500 px` tall) to `/contact` (`~950 px` tall) before scrolling to the bottom leaves `Footer`'s trigger threshold stranded at `>3,000 px` — keeping all 3 `.footer-zone` columns permanently hidden (`opacity: 0; translateY(50px)`).
- **Root Cause:** `RootLayout` persistence combined with unrefreshed GSAP `ScrollTrigger` start/end coordinates after DOM height changes, plus a `useLayoutEffect` (child `useGSAP`) vs `useEffect` (parent `LenisWrapper` scroll-to-0) ordering race.
- **Proposed Fix Strategy & Risk:**
  - **Fix:** Convert `<Footer />` into a **zero-JS Server Component** (removing `'use client'`, `gsap`, and `ScrollTrigger` from `Footer.tsx` entirely, or using CSS `@starting-style` / lightweight `IntersectionObserver` if a reveal is desired), AND add `requestAnimationFrame(() => { lenis.resize(); ScrollTrigger.refresh(); })` after `pathname` changes in `LenisWrapper.tsx`.
  - **Risk:** **Very Low** (also removes `Footer.tsx`'s `26.99 KB` client hydration chunk!).

---

#### `CRIT-06` — Homepage `Industrial Capacity` Bento Header Text-Button Collision at `1024×768` (`20×52 px` Overlap & `99 px` Crushed Copy Column)
- **Workstreams:** WS5 (Responsive Design & Layout Stress Test)
- **Location:** `src/components/HomeClient.tsx:L295-L309`.
- **Concrete Evidence:**
  - Measured at `1024×768` (`lg:` breakpoint) via both CDP bounding-box intersection and live visual inspection:
    - Outer flex row (`lg:flex-row lg:items-center justify-between gap-4 lg:gap-8`, `md:p-10`) has `~900 px` inner width.
    - `<h2 className="... shrink-0 text-3xl md:text-5xl lg:text-6xl ...">Industrial Capacity</h2>` jumps to `60 px` single-line text (`~610 px` wide) while `<Link className="... shrink-0 ...">EXPLORE MACHINERY</Link>` takes `~215 px` + gaps/border padding (`~80 px`).
    - The middle `<p>` (`"1 No. Komori Lithrone GL-437..."`) is crushed into a **`99 px` wide × `404 px` tall** 18-line vertical column and **physically overlaps the `EXPLORE MACHINERY` button by `20 × 52 px`**.
- **Root Cause:** Premature switch to `lg:flex-row` + `lg:text-6xl` + `shrink-0` on both flanking siblings at `1024 px` instead of `xl:` (`1280 px`) or `2xl:`.
- **Proposed Fix Strategy & Risk:**
  - **Fix:** Change the outer row breakpoint on `HomeClient.tsx:L295` and `<Link>` alignment on `L304` from `lg:flex-row lg:items-center` to `xl:flex-row xl:items-center` (keeping `flex-col` stacked at `1024 px`), and scale `<h2>` as `text-3xl sm:text-4xl xl:text-5xl 2xl:text-6xl`.
  - **Risk:** **Very Low** (CSS utility classes only).

---

### HIGH SEVERITY (P1)

#### `HIGH-01` — `Logo.svg` Wraps a Base64-Encoded `3282×2022` (6.64 MP) PNG (`91.38 KB`), Duplicated Across 3 Files & Fetched Twice Per Visit
- **Workstreams:** WS3 (Assets, SVG & Network Efficiency)
- **Locations:** `public/Aurora Fine Arts Logo.svg` (`93,573 B`), `public/logo.svg` (`93,573 B`), `src/app/icon.svg` (`93,573 B`); `src/components/Navbar.tsx:L191`; `src/app/layout.tsx:L23-L26`.
- **Concrete Evidence:**
  - All 3 files have identical SHA-256 `2ace650aa10e`, **`0` vector `<path>` elements**, and `<image width="3282" height="2022" xlink:href="data:image/png;base64,...">` (`93,032` base64 chars -> `68.14 KB` PNG -> **`26.54 MB` uncompressed RGBA bitmap in browser memory**) scaled by `matrix(0.000304692 ...)` into an `85×51` viewBox (`28×28 px` on mobile / `40×40 px` on desktop Navbar)!
  - On Desktop `/`, Chromium downloads **both** `/Aurora%20Fine%20Arts%20Logo.svg` (`55.47 KB` gzip) for `Navbar` AND `/logo.svg` (`55.47 KB` gzip) for `<link rel="icon">` = **`110.94 KB` transferred** for a tiny brand mark. Meanwhile, `src/app/icon.svg` compiles an unused `/icon.svg` route handler serving **`93,573 bytes` uncompressed (`enc=NONE`, `max-age=0, must-revalidate`)**.
- **Root Cause:** Raster PNG exported from Figma (`pattern0_5308_65`) as an `.svg` wrapper and saved under three different filenames/routes.
- **Proposed Fix Strategy & Risk:**
  - **Fix (Preserving Invariant #4 — `Logo.svg` remains favicon):** Trace/export the Aurora mark as true vector `<path>` geometry inside `public/logo.svg` (`~2–4 KB` raw, `<1.5 KB` gzip, crisp at any DPI, zero 26.5 MB bitmap decode), point `Navbar.tsx:L191` to `src="/logo.svg"` (`width={40} height={24}` instead of `fill`) so Navbar and favicon share **one single cached HTTP resource**, and delete redundant `public/Aurora Fine Arts Logo.svg` and shadowed `src/app/icon.svg`.
  - **Risk:** **Low** (verify vector fidelity visually before replacing).

---

#### `HIGH-02` — `152.6 KB` (`87.2%`) of Preloaded Google Font Bytes Are Unused (`--font-inter` Never Rendered + `latin-ext` Preloaded Globally)
- **Workstreams:** WS2 (Fonts & Bundle), WS3 (Network Efficiency), WS6 (Core Web Vitals)
- **Locations:** `src/app/layout.tsx:L8-L16`, `src/app/globals.css:L4`.
- **Concrete Evidence:**
  - Every route emits 4 `<link rel="preload" as="font" type="font/woff2" crossorigin>` tags totaling **`174.95 KB` (`172.02 KB` transferred)** before LCP images can finish downloading:
    - `1bffadaabf893a1e-s.p.16ipb6fqu393i.woff2`: **`83.27 KB`** (`Inter` subset)
    - `83afe278b6a6bb3c-s.p.0q-301v4kxxnr.woff2`: **`47.30 KB`** (`Inter` subset)
    - `0c89a48fa5027cee-s.p.0rd3rjvnnhw7n.woff2`: **`21.80 KB`** (`Space_Grotesk` `latin`)
    - `28868e710e86be81-s.p.0rx81dn62y51_.woff2`: **`18.48 KB`** (`Space_Grotesk` `latin-ext`)
  - Full-repo search for `font-inter` confirms `--font-inter` is **only** listed as a fallback behind `var(--font-space-grotesk)` in `src/app/globals.css:L4` (`--font-sans: var(--font-space-grotesk), var(--font-inter), ui-sans-serif...`). Because `Space_Grotesk` covers all site copy, **`130.57 KB` of `Inter` is downloaded at highest preload priority on every visit and renders zero glyphs**.
- **Root Cause:** Instantiating `Inter` unnecessarily in `layout.tsx:L13-L16` and passing `subsets: ["latin", "latin-ext"]` with default `preload: true` on both variable fonts.
- **Proposed Fix Strategy & Risk:**
  - **Fix:** Remove `Inter` from `src/app/layout.tsx` and `globals.css:L4`, and configure `Space_Grotesk({ variable: "--font-space-grotesk", subsets: ["latin"], display: "swap" })`. Cuts preloaded font weight on every route from **`170.85 KB` -> `21.80 KB` (`-87.2%` / `-149 KB` per first visit)**.
  - **Risk:** **Very Low** (zero visual change, since `Space_Grotesk` is already rendering 100% of `--font-sans` text).

---

#### `HIGH-03` — `2.70 MB` of Fixed `1400×1045` Desktop WebPs Ship Unresized to Mobile (`3.7×–4.6×` Linear Oversize) + `545 KB` Eager Below-Fold Images on `/` Mobile
- **Workstreams:** WS3 (Assets & Media), WS6 (Core Web Vitals)
- **Locations:** `public/Aurora Home Services/*.webp`, `public/Aurora Services/*.webp`, `public/Aurora Machinery/*.webp`; `src/components/HomeClient.tsx:L155-L165`; `src/app/machinery/page.tsx:L431-L441, L575-L585`.
- **Concrete Evidence:**
  - On `/` at `360×800`, 3 Printing Services images (`01  PREMIUM CALENDARS.webp` `208.8 KB`, `02  GREETING CARDS.webp` `187.9 KB`, `03  FINE BOOKS.webp` `147.8 KB` = **`544.5 KB`**) sit **below the fold** (`aboveFold: false`) yet lack `loading="lazy"`, downloading `897.68 KB` of images on initial Mobile load!
  - Even on `1440×900` Desktop, `/machinery` renders 10 of 11 cards at **`376×281 px`** while shipping `1400×1045 px` files (`3.72×` linear / `13.8×` pixel oversize); at `360×800`, cards render at `304×227 px` (`4.61×` linear / **`21.2×` pixel oversize**).
  - In-memory Pillow `LANCZOS` re-encode benchmark (`quality=78`, `method=6`) across all 20 WebPs proves:
    - Current `1400w` total: **`2,761.6 KB`**
    - At `800w` (2× Retina mobile / crisp desktop card): **`894.4 KB` (`-67.6%`)**
    - At `400w` (mobile card width): **`302.3 KB` (`-89.1%`)**
- **Root Cause:** `images: { unoptimized: true }` disables automatic `srcset` generation, and all source WebPs were exported at a uniform `1400×1045` resolution (with `01 OFFSET PRINTING.webp` encoded at `0.208 B/px` = `297.6 KB`, more than double sibling images).
- **Proposed Fix Strategy & Risk:**
  - **Fix (Preserving Invariant #2 — keeping `images: { unoptimized: true }`):** Add a one-time offline/prebuild Node/Python script generating static `-480w.webp` and `-960w.webp` siblings into `public/` (plus re-compressing `01 OFFSET PRINTING.webp` `1400w` from `297.6 KB` -> `~145 KB`), render static `srcSet` + `sizes` on `<img>`, add `loading="lazy"` to `HomeClient.tsx:L155`Printing Services cards (`Hero` text + SVG conveyor is already above the fold!), and add `fetchPriority="high"` ONLY to the single primary above-the-fold image on `/about`, `/services` (Card 01), and `/machinery` (Card 01).
  - **Risk:** **Low**.

---

#### `HIGH-04` — Wasted 60-Second ISR Disk/RAM Churn on cPanel + Sequential Sanity Waterfalls Whose Results Are 100% Overwritten by Spread-Order Bugs
- **Workstreams:** WS1 (Architecture), WS6 (cPanel Resource Footprint)
- **Locations:** `src/app/page.tsx:L6, L146-L200`; `src/app/machinery/page.tsx:L11, L314-L328`; `src/app/services/page.tsx:L7, L185`; `src/sanity/env.ts:L4`.
- **Concrete Evidence:**
  - **Empirically caught in `git status` after running `node server.js`:** Next.js ISR (`revalidate = 60`) regenerated and mutated 12 tracked `.next/server/app/{index,machinery,services}.{html,meta,rsc}` files on disk! On cPanel, this causes perpetual every-60-second disk writes, `50 MB` ISR RAM cache churn (`cacheMaxMemorySize: 52428800`), and `git pull` merge conflicts on tracked `.next` deployments.
  - **`src/app/services/page.tsx:L7, L185`:** Declares `export const revalidate = 60` and `async function ServicesPage()` despite performing **zero data fetches**!
  - **`src/app/page.tsx:L147-L150` & `L184-L200`:** Runs **4 sequential `await client.fetch(...)` waterfall HTTPS calls** to `api.sanity.io` (`useCdn: false` in `src/sanity/env.ts:L4`, zero request timeout), and then `{ ...remote, ...fallback }` spreads `fallback` (`MOCK_MACHINERY` / `MOCK_PRODUCTS`, which define all keys) **after** `remote` — **unconditionally overwriting and discarding 100% of Sanity's machinery and featuredProducts payloads**!
  - **`src/app/machinery/page.tsx:L316-L323`:** Fetches `MACHINERY_GROQ_QUERY` every 60s and `{ ...data[idx], ...verifiedItem }` **unconditionally overwrites 100% of Sanity's response** because every `verifiedItem` in `MACHINERY_INVENTORY` already defines all fields including `imageUrl`!
- **Root Cause:** Reversed object spread order (`{ ...remote, ...fallback }` instead of `{ ...fallback, ...remote }` with nullish filtering) combined with copy-pasted `revalidate = 60`.
- **Proposed Fix Strategy & Risk:**
  - **Fix:** (1) Remove `export const revalidate = 60` (and `async`) from `src/app/services/page.tsx` so `/services` is 100% immutable static SSG; (2) Either make `/` and `/machinery` pure static SSG (if content is managed in code) OR fix the spread order (`{ ...fallback, ...Object.fromEntries(Object.entries(remote).filter(([,v]) => v != null)) }`), convert `page.tsx:L147-L150` to `Promise.all(...)` with `AbortSignal.timeout(4000)`, set `useCdn: true` in `src/sanity/env.ts:L4`, and increase `revalidate` to `3600` (1 hour) or on-demand webhook revalidation.
  - **Risk:** **Low** (verify intended precedence between Sanity CMS documents vs hardcoded `MOCK_*` copy before flipping spread order).

---

#### `HIGH-05` — `src/proxy.ts` Matcher Executes Node.js Proxy on 26 of 27 `public/` Assets + `Cache-Control: public, max-age=0` Forces Revalidation on Every Asset Load
- **Workstreams:** WS6 (Proxy & cPanel Footprint), WS3 (Network Caching)
- **Locations:** `src/proxy.ts:L6-L18, L31`; `next.config.ts:L3-L19`.
- **Concrete Evidence:**
  - `src/proxy.ts:L31` negative lookahead `'/((?!api|_next/static|_next/image|favicon.ico|icon.svg|logo.svg|sitemap.xml|robots.txt|studio).*)'` excludes only `logo.svg` among `public/` files. **All 20 `.webp` images and `/Aurora Fine Arts Logo.svg` match and invoke `proxy()` in Node.js** on every request reaching `server.js`!
  - When `MAINTENANCE_MODE=true`, `src/proxy.ts:L18` rewrites `/Aurora Fine Arts Logo.svg` and `.webp` requests to `/maintenance` (`text/html`, status `200` instead of `503`), breaking asset responses and returning HTTP `200` to search engines during maintenance.
  - Live header audit against `server.js` confirmed every `public/` asset returns **`Cache-Control: public, max-age=0`**:
    - `GET /Aurora%20Home%20Services/01%20OFFSET%20PRINTING.webp` -> `cache-control: public, max-age=0`
    - `GET /logo.svg` -> `cache-control: public, max-age=0`
    - `GET /icon.svg` -> `cache-control: public, max-age=0, must-revalidate` (`enc=NONE`, uncompressed `93.6 KB`)
- **Root Cause:** Missing file-extension exclusion in `src/proxy.ts` matcher and Next.js's default `max-age=0` header on unhashed `public/` files without custom `headers()` in `next.config.ts` or LiteSpeed static `.htaccess` rules.
- **Proposed Fix Strategy & Risk:**
  - **Fix:** (1) Update `src/proxy.ts:L31` matcher to exclude static extensions: `'/((?!api|_next/static|_next/image|studio|.*\\.(?:svg|png|jpg|jpeg|gif|webp|avif|ico|woff2?|css|js|map|txt|xml)$).*)'`; (2) When `MAINTENANCE_MODE === 'true'`, return status `503` with `Retry-After: 3600` (or `NextResponse.rewrite(..., { status: 503 })`); (3) Add `async headers()` in `next.config.ts` setting `Cache-Control: public, max-age=604800, stale-while-revalidate=86400` on `/:all*(webp|svg|png|jpg|woff2)` so repeat B2B visitors load `0 KB` from origin instead of hitting Passenger/Node with 15–20 `304` revalidation requests per page!
  - **Risk:** **Very Low**.

---

#### `HIGH-06` — `Navbar.tsx` `transition-all duration-300` Causes 18-Frame Layout Reflow & Visible Rightward Lurch on Scroll + Scrolled Mobile Drawer Overlap (`6–16 px`) & Missing Scroll Lock
- **Workstreams:** WS4 (60fps Animation), WS5 (Responsive & Navigation UX)
- **Locations:** `src/components/Navbar.tsx:L114-L135, L171-L174, L182, L280-L283`.
- **Concrete Evidence:**
  - Crossing `window.scrollY > 50` swaps `<header>` (`L171-L174`) from `relative w-full` (`left: auto`, `translate: none`) to `fixed top-4 left-1/2 -translate-x-1/2 w-[95%] max-w-[1800px]` while **`transition-all duration-300`** is active on both states.
  - Because `left` jumps to `50%` (`712.5 px` at `1440w`; `1280 px` at `2560w`) while Tailwind v4's `translate` property interpolates from `0%` -> `-50%` and `width` interpolates `100%` -> `95%` over `300 ms`, the header **visibly lurches rightward (`x ≈ 667 px` at `1440w`, `x ≈ 1079 px` at `2560w`) mid-transition** and triggers ~18 consecutive frames of layout reflow + `box-shadow` repaint!
  - When scrolled on mobile (`<768px`), `<header>` (`z-[110]`) sits at `top-4` (`16 px`) with height `58 px` (`<640px`, bottom = `74 px`) or `68 px` (`640–767px`, bottom = `84 px`), while the mobile drawer (`L281`, `z-[109]`) hardcodes `fixed top-[68px]`, clipping **`6–16 px`** off the top of `"INDEX // NAVIGATION"`.
  - Opening the mobile drawer leaves `document.body` (`overflow: visible`) and `window.__lenis` unlocked (`<h1>` scrolled `367 px` underneath the open menu in live testing).
  - At `320 px` narrow screens, `Navbar.tsx:L182` sets `min-w-0 shrink-0` on the brand `<Link>` — `shrink-0` defeats `truncate`, overflowing `311 px > 304 px`.
- **Root Cause:** Using `transition-all` across a `position: relative` <-> `position: fixed; left: 50%; -translate-x-1/2` coordinate-system switch, plus hardcoded `top-[68px]` instead of anchoring the mobile drawer inside the fixed `<header>` wrapper.
- **Proposed Fix Strategy & Risk:**
  - **Fix:** (1) Replace `transition-all duration-300` on `<header>` (`L172-L173`) with `transition-[box-shadow,background-color] duration-200` and center via `fixed top-4 inset-x-0 mx-auto w-[95%] max-w-[1800px]` (eliminating `left-1/2 -translate-x-1/2` coordinate lurch completely!); (2) Nest the mobile drawer inside the same fixed outer wrapper (`mt-2` directly below `<header>`) instead of hardcoded `top-[68px]`; (3) Call `window.__lenis?.stop()` / `document.body.style.overflow = "hidden"` while `isOpen` is `true` (restoring on cleanup/close); (4) Remove `shrink-0` from the brand `<Link>` (`L182`) so `min-w-0` + `truncate` work at `320 px`.
  - **Risk:** **Low**.

---

#### `HIGH-07` — Continuous Scroll-Scrubbed `height` Layout Reflow on `/about` Timeline (`about/page.tsx:L143-L170`) & Leaked/Stacked Tweens + `getBoundingClientRect()` Feedback Loop in `MagneticButton.tsx`
- **Workstreams:** WS4 (60fps Main-Thread Performance)
- **Locations:** `src/app/about/page.tsx:L143-L244, L436`; `src/components/MagneticButton.tsx:L20-L43`.
- **Concrete Evidence:**
  - `about/page.tsx:L143, L164` initializes `gsap.set(lineFill, { height: "0%" })` and scrubs `height: "100%"` (`scrub: 0.35`) every scroll frame, forcing continuous DOM layout reflow + paint, alongside 10 scrubbed `backgroundColor`/`color` tweens on `.timeline-node-square` & `.timeline-year-badge` (`L174-L204`). Yet `lineFill` at `L436` **already has `origin-top`**!
  - `MagneticButton.tsx:L20-L43` uses raw `gsap.to(button, { x, y, duration: 1 })` inside React `onMouseMove` **without `useGSAP()`, without `overwrite: "auto"` (or `gsap.quickTo`), and without unmount cleanup**, stacking 60+ concurrent 1-second tweens during a single hover and leaking orphaned tweens onto `gsap.globalTimeline` when clicking the button navigates routes.
  - Both `MagneticButton.tsx:L23` and `about/page.tsx:L216` call `getBoundingClientRect()` synchronously on every `mousemove` on the **actively transformed element itself**, causing synchronous layout reads and a geometric feedback loop where `rect.left`/`rect.top` shift as `x`/`y` animate.
- **Root Cause:** Animating geometry (`height`) instead of `scaleY`, omitting `gsap.quickTo` / `useGSAP`, and measuring transformed target bounds instead of static wrapper bounds cached on `mouseenter`.
- **Proposed Fix Strategy & Risk:**
  - **Fix:** (1) On `about/page.tsx:L436`, set `h-full scale-y-0 origin-top` and scrub `scaleY: 1` (`transform`, 100% GPU-composited); (2) Refactor `MagneticButton.tsx` to wrap with `useGSAP()`, cache untransformed bounds on `onPointerEnter`, drive `x`/`y` via `gsap.quickTo(..., { duration: 0.4, ease: "power3.out" })`, and skip on `(hover: none)` touch devices.
  - **Risk:** **Very Low**.

---

#### `HIGH-08` — `overflow-x-hidden` on `/quote` Page Wrapper Breaks `position: sticky` on `SPECIFICATION MANIFEST` Sidebar (`rectTop = -217 px` on Scroll)
- **Workstreams:** WS5 (Responsive & Form UX)
- **Locations:** `src/components/QuoteClient.tsx:L331, L1329`.
- **Concrete Evidence:**
  - Live CDP verification at `1440×900` in Mode 02 (`scrollY = 700 px`):
    - `<aside data-testid="support-column">` has computed `position: "sticky"`, `top: "96px"`, yet `getBoundingClientRect().top` is **`-217 px` (scrolled completely off-screen)**!
    - Ancestor `.overflow-x-hidden` (`QuoteClient.tsx:L331`) computes **`overflowX: "hidden"`, `overflowY: "auto"`**, creating an implicit scroll container that traps sticky positioning.
    - Additionally, `lg:top-24` (`96 px`) on `L1329` is `4 px` shallower than the scrolled fixed desktop `Navbar` (`16 px` top offset + `76 px` header + `8 px` hard shadow = `100 px`).
- **Root Cause:** Per CSS Overflow Module Level 3, setting `overflow-x: hidden` with `overflow-y: visible` coerces `overflow-y` to `auto`, breaking `position: sticky` for all descendants (unlike `overflow-x: clip`, which `about/page.tsx:L249` already uses!).
- **Proposed Fix Strategy & Risk:**
  - **Fix:** Change `overflow-x-hidden` to `overflow-x-clip` on `QuoteClient.tsx:L331` (and across other page wrappers) and bump `lg:top-24` to `lg:top-28` (`112 px`) on `QuoteClient.tsx:L1329`.
  - **Risk:** **Very Low** (2 class token edits).

---

#### `HIGH-09` — Lenis Hijacks Wheel Scrolling Inside `/quote` `<textarea>` Fields & `/studio`, While `RootLayout` Leaks `<Footer />` Into `/studio` and Renders Duplicate Footers on `/maintenance`
- **Workstreams:** WS1 (Architecture), WS4 (Scroll & Main-Thread), WS5 (UX)
- **Locations:** `src/app/layout.tsx:L39-L43`; `src/components/LenisWrapper.tsx:L16`; `src/components/QuoteClient.tsx:L729, L1099, L1266`; `src/components/MaintenanceClient.tsx:L68-L87`.
- **Concrete Evidence:**
  - `new Lenis()` (`LenisWrapper.tsx:L16`) defaults to `allowNestedScroll: false` with zero `data-lenis-prevent` attributes anywhere in `src/`, hijacking trackpad/mouse-wheel scrolling inside `/quote`'s 3 multi-line `<textarea>` inputs (`#direct-brief-textarea`, `#detailed-mode-brief-textarea`, `#contact-address-input`) and inside Sanity Studio's scrollable panes on `/studio`.
  - Because `<LenisWrapper>`, `<Footer />`, and `<ScrollToTop />` live unconditionally in `src/app/layout.tsx:L39-L43`:
    - `/studio` mounts Lenis + GSAP + ScrollTrigger and renders the public `<Footer />` below Sanity Studio.
    - `/maintenance` renders **two footers** back-to-back (`MaintenanceClient.tsx:L68-L87` + global `Footer.tsx`), exposing live links to `/`, `/about`, `/services`, `/machinery`, and `/quote` during maintenance mode!
- **Root Cause:** Placing public-chrome wrappers in root `src/app/layout.tsx` instead of a Next.js App Router `(public)/layout.tsx` route group, and omitting `allowNestedScroll: true` / `data-lenis-prevent`.
- **Proposed Fix Strategy & Risk:**
  - **Fix:** Move public pages (`/`, `/about`, `/services`, `/machinery`, `/quote`, `/contact`) + `<Navbar />`, `<Footer />`, `<ScrollToTop />`, and `<LenisWrapper>` into `src/app/(public)/layout.tsx` (leaving `/studio` and `/maintenance` clean and isolated!), and configure `new Lenis({ allowNestedScroll: true, stopInertiaOnNavigate: true })` (plus `data-lenis-prevent` on `<textarea>` elements).
  - **Risk:** **Low** (App Router route groups `(public)` do not change URL paths).

---

#### `HIGH-10` — Broken SEO Metadata on `/about` & `/contact` (`"use client"` Page Roots), Orphaned `/contact` Route (`Navbar` Misroutes `"CONTACT"` -> `/quote`), & `45.83 MB` of Source Maps Tracked in `.next` Git Deployment
- **Workstreams:** WS1 (Architecture & SEO), WS2 (Bundle & Deployment Footprint)
- **Locations:** `src/app/about/page.tsx:L1`; `src/app/contact/page.tsx:L1`; `src/components/Navbar.tsx:L62, L235`; `src/components/Footer.tsx:L20-L28`; `.next/**/*.map`.
- **Concrete Evidence:**
  - `about/page.tsx:L1` and `contact/page.tsx:L1` declare `"use client"` at the top of `page.tsx`, preventing Next.js `export const metadata` — both routes ship the homepage `<title>` (`"Aurora Fine Arts | Print.Work"`) and generic meta description.
  - `Navbar.tsx:L62` (mobile drawer `"CONTACT"`) and `Navbar.tsx:L235` (desktop `"CONTACT"` button) both link to `href="/quote"` (creating duplicate `/quote` links in the mobile menu alongside `"GET A QUOTE"`), while `Footer.tsx:L20-L28` also omits `/contact` — **leaving `/contact` (`src/app/contact/page.tsx`, 341 lines) 100% unreachable from site navigation**!
  - Prebuilt `.next/` committed to git for cPanel deployment measures **`65.32 MB`**, of which **`45.83 MB` (`70.2%`, `125` `.map` files)** are source maps deployed to cPanel disk.
- **Root Cause:** Putting `"use client"` directly on route `page.tsx` files instead of extracting thin client animation wrappers, hardcoded `href="/quote"` on `"CONTACT"` buttons, and committing `.next` build artifacts with `.map` files intact.
- **Proposed Fix Strategy & Risk:**
  - **Fix:** (1) Split `about/page.tsx` and `contact/page.tsx` into RSC `page.tsx` files with proper `export const metadata` + small client animation islands; (2) Point `Navbar.tsx:L62, L235` `"CONTACT"` to `/contact` (and add a dedicated `"GET A QUOTE"` desktop CTA or add `/contact` to `Footer.tsx`); (3) Set `productionBrowserSourceMaps: false` and strip `.next/**/*.map` in a postbuild script before committing `.next` for cPanel (`-45.83 MB` repo/disk bloat!).
  - **Risk:** **Low** (confirm with stakeholder whether `"CONTACT"` in `Navbar` was intentionally redirected to `/quote` or should point to `/contact`).

---

### MEDIUM SEVERITY (P2)

#### `MED-01` — Global `~780–805 KB` Client JS Baseline & Large Static JSX Trees Hydrated Unnecessarily (`HomeClient`, `HeroManufacturingConveyor`, `WhyChooseUs`, `Footer`, `about`, `contact`)
- **Workstreams:** WS1 (RSC Boundaries), WS2 (Bundle Weight)
- **Locations:** `src/components/HomeClient.tsx:L1-L388` (`20.4 KB`), `src/components/HeroManufacturingConveyor.tsx:L1-L381` (`12.9 KB`), `src/components/WhyChooseUs.tsx:L1-L224` (`7.5 KB`), `src/components/Footer.tsx:L1-L199` (`7.4 KB`), `src/components/ScrollToTop.tsx:L1-L92` (`2.5 KB`), `src/app/about/page.tsx:L1-L594` (`25.8 KB`), `src/app/contact/page.tsx:L1-L341` (`13.8 KB`).
- **Concrete Evidence:**
  - `HomeClient.tsx` hydrates **~350 lines of static B2B copy, cards, and serialized props** solely for **one 5-line GSAP marquee tween** (`L25-L30`, replaceable by a 4-line CSS `@keyframes` rule!).
  - `HeroManufacturingConveyor.tsx` hydrates **~335 lines of static SVG markup** (including a 42-circle JS `.map()` grid) solely for a 9-line `useState<0|1|2>` + `setInterval(4000)` class switcher.
  - `Footer.tsx` (`199` lines) and `ScrollToTop.tsx` (`92` lines) force `gsap` (`68.52 KB`) + `ScrollTrigger` (`42.34 KB`) + `@gsap/react` into **every route in the app** (including `/quote` and `/services`, which otherwise use zero `ScrollTrigger` animations!).
- **Root Cause:** Coarse `"use client"` placement at page/section level rather than leaf client islands, and using GSAP for simple CSS transitions/marquees.
- **Proposed Fix Strategy & Risk:**
  - **Fix:** Replace `HomeClient`'s `.seo-ticker-track` tween, `Footer`'s entrance fade, `ScrollToTop`'s opacity toggle, and `contact/page.tsx`'s SVG loops with pure CSS transitions/`@keyframes`; convert `HomeClient`, `Footer`, `WhyChooseUs` (keeping only `<AnimatedStatCounter>` as `'use client'`), `about/page`, and `contact/page` to Server Components; load `ScrollTrigger` dynamically only on routes that scrub (`/about`, `/machinery`).
  - **Risk:** **Low–Medium** (visual parity testing per page).

---

#### `MED-02` — Undersized Interactive Touch Targets (`< 44×44 px`) Across Mobile (`360–430w`) & Tablet (`768–1024w`) Viewports
- **Workstreams:** WS5 (Responsive Design & Touch Usability)
- **Locations & Measured Dimensions (CDP Verified):**
  1. `src/components/Navbar.tsx:L264` — Mobile `MENU ≡` / `CLOSE ×` toggle button: **`63 × 28 px`** (`16 px` below 44 px minimum height).
  2. `src/components/Navbar.tsx:L182` — Mobile brand home link: **`170 × 28.5 px`** (`40 px` tall at `768w`).
  3. `src/components/Navbar.tsx:L218, L238` — Tablet (`768×1024` & `1024×768` touch devices) nav links `ABOUT` (`48.8×28 px`), `SERVICES` (`68.1×28 px`), `MACHINERY` (`83.8×28 px`), and `CONTACT` CTA (`86.4×36 px`).
  4. `src/app/services/page.tsx:L296` — 6× `INQUIRE` card CTA buttons: **`86.4 × 36 px`**.
  5. `src/components/HomeClient.tsx:L279` — 3× `VIEW SPECS` capability buttons: **`108 × 36 px`**.
  6. `src/components/QuoteClient.tsx:L353-L360` — Active `REF:` filter clear `×` button: **`~10 × 16 px`** (zero padding/min-height).
- **Root Cause:** Tight vertical padding (`py-1`, `py-2`, or unpadded inline button) without `min-h-[44px] min-w-[44px]`.
- **Proposed Fix Strategy & Risk:**
  - **Fix:** Add `min-h-11` (`44 px`) + `inline-flex items-center` (or increase `py-2.5` / `py-3`) on mobile `MENU` button, `INQUIRE` / `VIEW SPECS` CTAs, tablet `md:` nav links, and the `/quote` `REF:` clear button (`min-w-11 min-h-11`).
  - **Risk:** **Very Low**.

---

#### `MED-03` — Responsive Layout, Aspect-Ratio Cropping, CLS (`0.0148`), & Floating `ScrollToTop` Collisions on `/services`, `/contact`, and `/`
- **Workstreams:** WS5 (Responsive Design & Layout Stress Test)
- **Locations & Concrete Measurements:**
  1. **`/services` Card 04 (`04 POSTERS & POS DISPLAYS`) Extreme Portrait Distortion (`src/app/services/page.tsx:L104-L116, L236-L246`):** Spans `lg:row-span-2` inside a 4-column grid, rendering at **`214 × 1019 px` (`1:4.76` aspect ratio)** at `1024×768`, **`318 × 944 px` (`1:2.97`)** at `1440×900`, and **`432 × 832 px` (`1:1.93`)** at `2560×1440` — cropping **75%+** of a `4:3` landscape image and leaving huge dead space below its overlay card.
  2. **`/services` Card 03 Title Clipping at `1024×768` (`src/app/services/page.tsx:L278`):** `"FINE BOOKS & MONOGRAPHS"` clips against the right border inside the narrow `214 px` 4-column card at `1024 px` (`lg:grid-cols-4` activates too early at `1024 px` instead of `xl:grid-cols-4` at `1280 px`).
  3. **`/contact` Mid-Email Line Break at `1024×768` & `0.0148` Desktop CLS (`src/app/contact/page.tsx:L17-L56, L270-L311`):** At `1024×768`, the 5/7 split squeezes `aurorafinearts14@gmail.com` into breaking mid-domain (`"@gm / ail.com"`), and client `gsap.fromTo` hydration causes two layout shifts (`0.0107` at `530 ms` + `0.0041` at `985 ms` = **`0.0148` CLS**) on `.contact-bento-item`.
  4. **Floating `ScrollToTop` Button Collisions (`src/components/ScrollToTop.tsx:L73`):** `fixed bottom-8 right-8` (`48×48 px`) overlaps right-aligned card CTAs (`INQUIRE` by `48×36 px`, `RETURN TO HOME` by `48×23 px`, `/contact` cards by `48×48 px`, and footer `"Assam 781021"` copy) across mobile, tablet, and `1440×900` viewports. (Also note: `ScrollToTop` renders `opacity: 0` via GSAP without `visibility: hidden` when hidden, and at `bottom-8 right-8` sits directly over active bottom-right interactive elements when visible.)
- **Proposed Fix Strategy & Risk:**
  - **Fix:** (1) On `/services`, use `md:grid-cols-2 xl:grid-cols-4` so `1024×768` gets spacious 2-column cards (`~460 px` wide) and cap Card 04's height or use a 2-column horizontal span instead of a narrow `1:3`–`1:4.75` skyscraper; (2) On `/contact`, switch the 12-col split from `lg:` (`1024 px`) to `xl:` (`1280 px`) or reduce email font size at `lg:` so `aurorafinearts14@gmail.com` never breaks mid-word, and eliminate `CLS` by using CSS `@keyframes` transform-only entrance instead of post-hydration layout shifts; (3) Move `ScrollToTop` to `bottom-4 right-4 sm:bottom-6 sm:right-6`, add `invisible pointer-events-none` when `isVisible === false`, and add `pb-20` bottom safe clearance on the footer copyright bar.
  - **Risk:** **Low**.

---

#### `MED-04` — Zero JavaScript / GSAP / Lenis `prefers-reduced-motion` Support, Offscreen Infinite Animations, & Competing `ScrollToTop` Smooth Scroll
- **Workstreams:** WS4 (Animation Smoothness, Accessibility & Battery)
- **Locations:** `src/components/LenisWrapper.tsx:L16`; `src/components/FlowingPaperBackground.tsx:L116-L147`; `src/components/HeroManufacturingConveyor.tsx:L34-L41, L65-L359`; `src/components/HomeClient.tsx:L25-L30`; `src/app/contact/page.tsx:L59-L85`; `src/components/MaintenanceClient.tsx:L14-L30`; `src/components/ScrollToTop.tsx:L59-L62`.
- **Concrete Evidence:**
  - **`0` occurrences** of `prefers-reduced-motion` or `gsap.matchMedia()` exist in any `.ts`/`.tsx` file (`globals.css:L127-L137` covers only 7 CSS keyframes). Users with OS `prefers-reduced-motion: reduce` still experience Lenis wheel hijacking, 8 large flying parallax sheets on `/machinery`, nonstop `.seo-ticker-track` marquee (WCAG 2.2.2), and 4s auto-cycling hero stages.
  - `HeroManufacturingConveyor.tsx` keeps **all 8 infinite CSS SVG animations ticking concurrently across all 3 stage SVGs** (including the 2 `opacity-0` hidden stages!) and never pauses when scrolled offscreen; `.seo-ticker-track` (`HomeClient.tsx:L25`) and `/contact` SVG loops (`contact/page.tsx:L59-L85`) also tick at 60fps offscreen; `MaintenanceClient.tsx:L14-L30` runs non-composited `clipPath` + infinite 60fps `color` text repaints on a `12vw` `<h2>`.
  - `ScrollToTop.tsx:L59-L62` omits `else`: it calls `win.__lenis.scrollTo(0)` **AND** unconditionally calls `window.scrollTo({ top: 0, behavior: "smooth" })` on the next line, causing Lenis's rAF loop and native browser smooth scroll to fight frame-by-frame!
- **Proposed Fix Strategy & Risk:**
  - **Fix:** (1) Add `else` in `ScrollToTop.tsx:L61`; (2) Gate `Lenis` instantiation and all GSAP `useGSAP` blocks on `window.matchMedia("(prefers-reduced-motion: reduce)").matches` / `gsap.matchMedia()`; (3) Apply `[animation-play-state:paused]` to inactive stages (`stage !== idx`) in `HeroManufacturingConveyor.tsx` and pause offscreen infinite tickers via `IntersectionObserver`.
  - **Risk:** **Very Low**.

---

#### `MED-05` — Permanent GPU Compositor Layer Promotion (`19+` Large Layers on `/machinery`) & `backdrop-blur-[2px]` Over Scaling Press Image
- **Workstreams:** WS4 (Compositor & VRAM Efficiency)
- **Locations:** `src/app/globals.css:L86-L90` (`.smooth-gpu-zoom`); `src/components/FlowingPaperBackground.tsx:L135, L166`; `src/app/about/page.tsx:L348, L521`; `HomeClient.tsx:L168, L250, L348` / `services/page.tsx:L263` / `machinery/page.tsx:L446, L588`.
- **Concrete Evidence:**
  - `.smooth-gpu-zoom` forces `translate3d(0,0,0) scale3d(1,1,1)` + `backface-visibility: hidden` permanently at rest on every image card across the site (`11` cards on `/machinery` + `8` `will-change-transform` full-page SVGs in `FlowingPaperBackground.tsx` = **19+ permanently promoted large GPU layers** holding full `1400×1045` uncompressed bitmaps in mobile VRAM).
  - `about/page.tsx:L348` overlays `backdrop-blur-[2px]` directly atop `.smooth-gpu-zoom`, forcing per-frame backdrop readback + blur passes on hover, while `group-hover:mix-blend-multiply` overlays reconfigure blend passes mid-zoom.
- **Proposed Fix Strategy & Risk:**
  - **Fix:** Remove resting `translate3d`/`backface-visibility` from `.smooth-gpu-zoom` (use standard `transition-transform duration-500 group-hover:scale-105`), drop permanent `will-change-transform` from `.capability-card` (`about/page.tsx:L521`), and replace `bg-white/80 backdrop-blur-[2px]` on `about/page.tsx:L348` with opaque/semi-opaque `bg-white/95`.
  - **Risk:** **Very Low**.

---

#### `MED-06` — `server.js` Missing HTTP Timeouts, Graceful `SIGTERM`/`SIGINT` Drain, & Next.js Build Worker Caps for CloudLinux `NPROC = 100`
- **Workstreams:** WS6 (cPanel / Phusion Passenger Resource Footprint)
- **Locations:** `server.js:L31-L68`; `next.config.ts:L3-L19`.
- **Concrete Evidence:**
  - `server.js:L31-L42` leaves Node's default `requestTimeout: 300,000 ms` (5 min) and `keepAliveTimeout: 5,000 ms` (which can race LiteSpeed's upstream proxy keep-alive and cause sporadic `502`s), and registers **no `SIGTERM`/`SIGINT` listener** to close idle sockets cleanly during Passenger restarts (risking overlapping old + new Node processes, each consuming ~7–11 Linux threads against CloudLinux's `100` `NPROC` limit).
  - `.next/required-server-files.json` reveals `poweredByHeader: true` (`X-Powered-By: Next.js`), `cacheMaxMemorySize: 52428800` (50 MB ISR RAM cache), and uncapped `experimental.cpus: 15` / `staticGenerationMaxConcurrency: 8` (which instantly crashes with `EAGAIN` if `next build` is ever run on a 32–64 core shared cPanel host).
- **Proposed Fix Strategy & Risk:**
  - **Fix:** (1) In `server.js`, set `server.keepAliveTimeout = 65000`, `server.headersTimeout = 66000`, `server.requestTimeout = 30000`, and add `SIGTERM`/`SIGINT` graceful `server.close()` with a 5-second hard-exit fallback; (2) In `next.config.ts`, set `poweredByHeader: false`, `productionBrowserSourceMaps: false`, and `experimental: { cpus: 2, workerThreads: false }` so builds are safe even inside CloudLinux `NPROC = 100` cages.
  - **Risk:** **Low**.

---

#### `MED-07` — Invalid Nested Interactive HTML (`<a href="..."><button>...</button></a>`) & WCAG Color Contrast Failures (`Footer` Yellow Hover & `/about` Cyan Badge)
- **Workstreams:** WS1 (Code Quality), WS5 (Accessibility & UI)
- **Locations:** `src/components/ui/Button.tsx:L71-L90`; `src/components/MagneticButton.tsx:L45-L66`; callers in `HomeClient.tsx:L123, L304`, `services/page.tsx:L204`, `machinery/page.tsx:L359, L364, L709`, `MaintenanceClient.tsx:L53, L76, L81`; `src/components/Footer.tsx:L25`; `src/app/about/page.tsx:L454`.
- **Concrete Evidence:**
  - Passing `href` to `Button` or `MagneticButton` (or wrapping `<Button>`/`<MagneticButton>` inside `<Link>`) emits `<a href="..."><button>...</button></a>` — forbidden by the HTML5 specification, creating duplicate keyboard `Tab` stops and screen-reader/mobile tap glitches.
  - `Footer.tsx:L25` styles `"Services"` with `hover:bg-[#FFD700] hover:text-white` (**`1.35:1` contrast ratio** vs `4.5:1` WCAG AA minimum — unreadable white text on yellow!).
  - `about/page.tsx` Node 01 `"1983"` badge renders low-contrast text over cyan `#00B7EB` prior to scroll activation.
- **Proposed Fix Strategy & Risk:**
  - **Fix:** Render `<Link className={buttonClasses}>` directly (without an inner `<button>`) whenever `href` is provided; change `Footer.tsx:L25` hover text to `hover:text-black`; ensure high-contrast black text (`#000`) on `#00B7EB` and `#FFD700` badges.
  - **Risk:** **Very Low**.

---

### LOW SEVERITY (P3)

#### `LOW-01` — Dead Server Action (`submitQuote.ts` With Raw HTML XSS), 7 Orphan Files, Root `setup_sanity.js` Overwrite Hazard, & Unused `@sanity/image-url`
- **Workstreams:** WS1 (Dead Code & Dependency Hygiene), WS6 (Security Hygiene)
- **Locations:**
  - `src/app/actions/submitQuote.ts:L1-L212` (`0` callers; contains unescaped `${validatedPayload.customerName}` / `artworkUrl` HTML injection at `L149-L165`, artificial `600 ms` `setTimeout` at `L79`, and Resend/Sanity write scaffolding)
  - Orphan files (`0` active component imports): `src/components/Header.tsx`, `src/components/MachineryClient.tsx`, `src/components/MachineryCard.tsx` (move `MachineryItem` interface to `src/types/machinery.ts`), `src/components/ProductsClient.tsx`, `src/sanity/lib/image.ts`, `src/sanity/schemaTypes/machineryType.ts`, `src/sanity/schemaTypes/quoteRequest.ts`, and `allProductsQuery` in `src/sanity/lib/queries.ts:L36-L42`
  - Root `setup_sanity.js:L1-L186` (legacy generator script that overwrites `src/sanity/schema.ts` and `studio/[[...tool]]/page.tsx` if accidentally run)
  - Unused `package.json` dependencies: `@sanity/image-url` (`100%` unused) and `zod` (unused once dead `submitQuote.ts` / `quoteSchema` are removed)
- **Proposed Fix Strategy & Risk:** Delete dead files/exports and uninstall `@sanity/image-url` + `zod` to shrink `node_modules` footprint on cPanel. **Risk: Very Low.**

---

#### `LOW-02` — Missing `robots.ts`, `sitemap.ts`, OpenGraph / Canonical Metadata, `/maintenance` `noindex`, Unused `public/*.svg` Boilerplate, & Inert `next.config.ts` Keys
- **Workstreams:** WS1 (SEO & Config), WS3 (Assets)
- **Locations:** `src/app/layout.tsx:L18-L27`; `src/app/maintenance/page.tsx:L3-L6`; `public/{file,globe,next,vercel,window}.svg` (`3.23 KB`); `next.config.ts:L6-L17`.
- **Concrete Evidence:** `src/proxy.ts:L31` explicitly excludes `sitemap.xml` and `robots.txt`, yet neither `public/robots.txt` / `src/app/robots.ts` nor `src/app/sitemap.ts` exists (both return `404`), `/studio` and `/maintenance` are not disallowed/noindexed, no route defines `openGraph` or `alternates.canonical`, 5 `create-next-app` SVGs sit unused in `public/`, and `formats`/`qualities`/`remotePatterns` in `next.config.ts:L6-L17` are inert no-ops under `images: { unoptimized: true }`.
- **Proposed Fix Strategy & Risk:** Add `src/app/robots.ts` (disallowing `/studio` and `/api/`) + `src/app/sitemap.ts`, add `robots: { index: false }` on `/maintenance`, add `openGraph` + canonical metadata per route, delete the 5 unused boilerplate SVGs, and clean inert keys in `next.config.ts`. **Risk: Very Low.**

---

## 4. Phased Optimization Roadmap (Safe, Independent Implementation Batches)

No changes have been applied during this read-only audit. Below is the recommended implementation sequence, grouped into **4 independent, low-risk batches** that can be reviewed, tested, and approved one batch at a time:

### Phase 1: Critical Production Fixes & Instant High-Impact Wins *(Highest ROI, Lowest Risk)*
1. **Fix all 4 broken `404` WebP images (`CRIT-01`):** Rename `&` and double-space filenames in `public/` to clean kebab-case (or URL-encode `%26` immediately) and update references in `src/app/page.tsx`, `HomeClient.tsx`, `services/page.tsx`, and `machinery/page.tsx`.
2. **Eliminate the `320 KB` Zod client leak (`CRIT-04`):** Remove `import { z } from "zod"` and `quoteSchema` from `src/lib/schemas/quoteSchema.ts` (and retire dead `src/app/actions/submitQuote.ts`), cutting `/quote` First Load JS by `~30%` (`-318 KB` raw / `-71 KB` gzip), dropping `/quote` Mobile TBT (`344 ms` -> `<100 ms`), and stopping `72.5 KB` background Zod prefetches across all landing pages.
3. **Drop unused `152.6 KB` Google Font preloads (`HIGH-02`):** Remove unused `Inter` + `latin-ext` from `src/app/layout.tsx` and `globals.css:L4`, cutting preloaded font weight from `170.9 KB` -> `21.8 KB` (`-87.2%`) on every route.
4. **Vectorize `/logo.svg` & unify Navbar logo URL (`HIGH-01`):** Replace the `3282×2022` base64 PNG inside `public/logo.svg` with clean vector `<path>` geometry (`~3 KB`, preserving `Logo.svg` as favicon), point `Navbar.tsx` to `/logo.svg`, and remove redundant `public/Aurora Fine Arts Logo.svg` + `src/app/icon.svg` (`-110 KB` duplicate transfer & `-26.5 MB` decoded bitmap RAM).
5. **Harden `/api/quote`, `src/proxy.ts`, & `server.js` for cPanel (`CRIT-03`, `HIGH-05`, `MED-06`):** Add explicit `8s–15s` Nodemailer timeouts, `32 KB` body / field max-length caps, in-memory IP rate limiting, static-extension exclusion in `src/proxy.ts` matcher, `Cache-Control: public, max-age=604800` headers for static media, `SIGTERM` graceful drain in `server.js`, and strip `45.83 MB` of `.next/**/*.map` source maps (`HIGH-10`).

### Phase 2: Responsive Layout, Navigation & Sticky UI Fixes
1. **Fix `/quote` sticky manifest & `1024×768` collisions (`HIGH-08`, `CRIT-06`, `MED-03`):** Change `overflow-x-hidden` -> `overflow-x-clip` and `lg:top-24` -> `lg:top-28` in `QuoteClient.tsx`; move `HomeClient.tsx` Industrial Capacity header row, `/services` 4-column bento grid, and `/contact` 5/7 split from `lg:` (`1024 px`) to `xl:` (`1280 px`); rebalance `/services` Card 04's `1:3`–`1:4.75` skyscraper aspect ratio.
2. **Fix `Navbar` scroll lurch, mobile drawer overlap, scroll lock, & `/contact` link (`HIGH-06`, `HIGH-10`):** Replace `left-1/2 -translate-x-1/2` + `transition-all` with `inset-x-0 mx-auto` + `transition-[box-shadow,background-color]`; anchor mobile drawer cleanly below `<header>`; lock scroll when drawer is open; remove `shrink-0` on brand link for `320 px` screens; route `"CONTACT"` to `/contact` and isolate `(public)/layout.tsx` so `/studio` and `/maintenance` no longer inherit public `<Footer />` / `<LenisWrapper>` (`HIGH-09`).
3. **Fix all `< 44×44 px` touch targets, nested `<a href><button>` tags, `ScrollToTop` overlap, & contrast (`MED-02`, `MED-03`, `MED-07`):** Enforce `min-h-11` (`44 px`) on mobile `MENU`, `INQUIRE`, `VIEW SPECS`, tablet nav links, and `/quote` `REF:` clear button; render `<Link>` directly without inner `<button>` in `Button.tsx` / `MagneticButton.tsx`; fix `Footer.tsx` yellow hover text contrast (`hover:text-black`).

### Phase 3: Static Responsive Media Variants & Elimination of Wasted cPanel ISR Churn
1. **Build-time static responsive WebP pipeline (`CRIT-02`, `HIGH-03` — keeping `images: { unoptimized: true }`):** Generate static `-480w.webp` and `-960w.webp` variants offline/at build time, render static `srcSet` + `sizes`, lazy-load below-the-fold cards on `/` and `/services`, and add `fetchPriority="high"` exclusively to the primary LCP image on `/services`, `/about`, and `/machinery` (projected `/services` Mobile LCP: **`5,840 ms` -> `<1,800 ms`**; `/` Mobile image transfer: **`898 KB` -> `~165 KB`**).
2. **Stop pointless 60-second ISR disk/RAM churn & Sanity spread-order bug (`HIGH-04`):** Remove `revalidate = 60` from `/services`; either convert `/` and `/machinery` to pure static SSG or fix `{ ...fallback, ...remote }` spread precedence with `Promise.all()`, `useCdn: true`, `4s` fetch timeout, and `revalidate = 3600`.

### Phase 4: 60fps Animation Polish, RSC De-Hydration & Codebase Cleanup
1. **60fps compositor & `prefers-reduced-motion` compliance (`CRIT-05`, `HIGH-07`, `MED-04`, `MED-05`):** Convert `<Footer />` to zero-JS RSC (fixing the invisible footer bug permanently); swap `/about` timeline scrub from `height` to `scaleY`; refactor `MagneticButton` to `useGSAP` + `gsap.quickTo` + cached hover bounds; add `else` in `ScrollToTop.tsx`; pause inactive/offscreen SVG loops; add `gsap.matchMedia()` + Lenis `prefers-reduced-motion` guards; drop resting `.smooth-gpu-zoom` 3D layer promotion.
2. **RSC boundary slimming, SEO metadata & dead-code removal (`MED-01`, `HIGH-10`, `LOW-01`, `LOW-02`):** Split `about/page.tsx` and `contact/page.tsx` into RSC `page.tsx` (restoring custom `metadata`) + thin client islands; convert `HomeClient` & `WhyChooseUs` static sections to RSC; add `robots.ts`, `sitemap.ts`, and OpenGraph tags; remove the 7 orphan files, `setup_sanity.js`, 5 unused `public/*.svg` files, and `@sanity/image-url` / `zod`.
