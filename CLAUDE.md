# sofatv.shop: new project

- Status: **new project**, built by the domain pipeline (see ../../CLAUDE.md).
- Brand: **Sofa TV** (main spelling, owner confirmed Dec 18 2026; variants: SofaTV, Sofa IPTV, Sofa TV IPTV, sofatv). qa-check <Brand> = `Sofa TV`.
- Domain: **sofatv.shop**. Canonical URL: **https://www.sofatv.shop** (always www, playbook §13).
- WhatsApp number: **+212753936672** (wa.me link: https://wa.me/212753936672). Never show the number as visible text (QA rule); use it only in WhatsApp links.
- Number given on 2026-12-18 from numbers.md.
- Movie & series posters section: **YES, as a small horizontal auto-scrolling strip**, built from GENERIC movie-night / cinema / screen photos from Pexels or Unsplash (commercial licence, never AI), NEVER real film or series posters and never images\posters\_risky (owner proposal 10, Dec 18 2026).
- Images: the hero and every large image = real Pexels/Unsplash photos only (commercial licence, never AI, never from C:\pr\websits or the images\ files that came from it: see images\SOURCES.md). Small secondary images (device icons, small thumbnails) may come from the pool, always copied, re-encoded to WebP without EXIF, renamed and re-cropped.
- Channel/player screenshots: a horizontal scrolling strip with smaller images (never a big grid), lightbox on click.
- Training file: C:\pr\aagent atoumiotn\IPTV-SITE-PLAYBOOK.md
- Pipeline folder: C:\pr\aagent atoumiotn

## Run of Dec 18 2026: decisions for this site (main session, owner approved)
- SEO STOP POINT: **done** (owner OK on the analysis and plan, Dec 18 2026). Do not stop again. competitor-gap.md, keyword-map.md, internal-links.md are already in this folder: update them as described below, then build.
- Stack: Next.js **16.5.3**, React **19.3.1** (stable latest, checked Dec 18 2026), JavaScript, App Router, `output: 'export'`, `trailingSlash: true`. bases\ is EMPTY: build this site FROM SCRATCH from the playbook. It becomes the clean starter for the next sites, so keep the code clean and generic in structure (brand/texts/colours get replaced by the next builders).
- Port: **3101**.
- Theme: **LIGHT** (warm cream page background, e.g. #FBF7F2, plus one slightly darker cream for alternate sections). Colour family: **terracotta** main (e.g. #B5542C; check AA contrast for text and buttons) + **deep olive** accent (e.g. #3F5A3A). Fonts: **Fraunces** (headings, variable font: no weight array) + **Manrope** (body, variable: no weight array). Append your line to design-used.md at once.
- Hero: **full-width lifestyle background PHOTO** with a soft dark overlay, **text + 2 buttons on the LEFT**, small facts row. Photo: a real Pexels/Unsplash photo of a family or friends watching TV together on a sofa (warm, cosy living room), sharp and wide, processed at 2x (sharp lanczos3, WebP q90+). Grep hero-used.md for the photo ID first and compare by eye with the other photo heroes (different shoot), then reserve it at once with the exact URL.
- Signature technique (Owner's rule 4): **CSS scroll-driven animation on the setup steps** (a progress line or steps revealing as you scroll; content fully visible without it and under prefers-reduced-motion) + **React `<ViewTransition>`** on the 1/2/3-screens switch of the pricing cards. Progressive enhancement only, never on the LCP element.
- Accepted quality proposals (owner, Dec 18 2026):
  1. Real hero photos from Pexels/Unsplash (see Hero), never AI images.
  3. **Responsive images at build time**: one script (e.g. scripts/images.mjs with sharp, run before `next build`) makes 640/960/1280/1920 WebP widths; an image component writes `srcset`/`sizes` with width/height (static export does not optimise images). Hero image: `fetchpriority="high"`, not lazy; the others lazy.
  4. **Own OG image per page** (1200x630), generated at build time with sharp (page title + brand over a crop of the site's own photo or colour), referenced in each page's metadata.
  10. Poster strip from generic Pexels/Unsplash movie-night photos (see the posters line above).
- Prices (owner, Dec 18 2026): 1 screen 3m $35 / 6m $49 / 12m $69; 2 screens $63 / $88.20 / $124.20; 3 screens $105 / $147 / $207. Lowest monthly price **$5.75**. Facts: **40,000+ channels**, 200,000+ VOD, 4K/FHD, EPG, Xtream Codes + M3U, 99.9% uptime, 24/7 WhatsApp, free trial on request, 5-day refund window, USA/Canada/Europe.
- Owner's SEO decisions for this site (Dec 18 2026):
  - URLs: core pages fixed and short (/pricing/, /channels/, /features/, /devices/, /free-trial/, /faq/, /about/, /contact/, /reseller/, /support/, /setup/ + the policy pages). Device guides: **/setup/iptv-<device>/** (approved). Blog: /blog/<slug>/ with the focus keyword in the slug.
  - The HOME page owns the brand. Owner, Dec 18 2026 (later the same day): the brand appears ONCE in every title and H1 (no "Sofa TV and Sofa IPTV"); "Sofa IPTV" only in schema alternateName, one FAQ question, one natural /about/ sentence, alt text and natural sentences (the first home H2 may keep it naturally); never "also searched as / known as / called / written / typed". The home focus keyword stays "family iptv subscription".
  - **/about/ has NO focus keyword** (row with `-` in keyword-map.md): remove "sofa tv iptv" from /about/. seo-review does not flag /about/ and /contact/.
  - **Indexed:** every core page, **/blog/** (hub of the 3 articles, with its own focus keyword), **/contact/**, **/faq/** (its own focus keyword, one that does not take /support/'s "iptv not working"). **Noindex + out of the sitemap: ONLY the policy pages** (terms, privacy, refund, dmca). Update keyword-map.md and internal-links.md to match (/blog/ and /faq/ need rows and >= 3 contextual inbound links each).
  - /channels/: GENERAL categories only (sports, movies, series, kids, news, international), **no channel names and no channel logos**.
  - **No licensing claim.** The words "legal", "licensed", "licence"/"license" and "official" must appear NOWHERE in the built site (text, headings, metas, alt, schema, footer headings, button labels, URLs). Name the policy pages e.g. "Terms of service", "Privacy policy", "Refund policy", "DMCA"; footer column title e.g. "Policies". Before the gate, grep the built HTML (out/ and .next/server/app) case-insensitively for `\b(legal|licensed|licen[cs]e|official)\b`: zero hits.
- **Step 0 BEFORE writing any page (owner's research fix):** the first research could not read the competitors' <head>. Do this:
  a) For each MAIN query (the brand in its spellings; the home keyword "family iptv subscription"; the focus keyword of /pricing/, /channels/, /features/, /devices/, /setup/, /support/, /free-trial/, /reseller/, /faq/, /blog/; the device-guide keyword "iptv firestick setup"; the 3 blog keywords), web-search it and collect the top 5-8 organic URLs (skip obvious spam: hijacked .edu/.gov PDFs, gitea forks, auto-posts).
  b) Write them to C:\Users\HP\AppData\Local\Temp\claude\s\555643907327\scratchpad\sofatv-shop\urls.txt (a line "# <query>" before each group, then one URL per line).
  c) Run: node "C:\Users\HP\AppData\Local\Temp\claude\s\555643907327\scratchpad\run1\head-scan.mjs" "C:\Users\HP\AppData\Local\Temp\claude\s\555643907327\scratchpad\sofatv-shop\urls.txt" --out "C:\Users\HP\AppData\Local\Temp\claude\s\555643907327\scratchpad\sofatv-shop\head-scan.md" (it reads title, meta, robots, canonical, H1, H2s, JSON-LD types, dates and word count). Do NOT copy this script into the project.
  d) Complete competitor-gap.md with what it found (title/meta lengths and patterns, H1/H2 outlines, schema used, dates, word counts) and adjust the plan if the data changes it. Learn title/meta structures from the strongest ones (in your own words, never theirs) and add strong new patterns to seo-patterns.md.

## Built Dec 18 2026 (builder notes; this project is the clean starter for the next sites)
- Stack: Next.js 16.5.3, React 19.3.1, JavaScript, App Router, `output: 'export'`, `trailingSlash: true`, sharp. `npm run build` runs `scripts/images.mjs` first (responsive WebP widths into public/img, one 1200x630 OG image per page into public/og, manifest in src/data/image-manifest.json), then `next build`. `next start` does not serve an export: use `node scripts/serve.mjs <port>` (serves ./out, maps Next 16 `__next.*.txt` prefetch files, real 404 status).
- Structure to reuse: `src/config` (site, pricing), `src/data` (meta = titles/metas per page, pages = generic content pages as blocks, guides = device guides, posts = 3 articles, images = registry + alts), `src/lib` (seo.js metadata + JSON-LD, rich.jsx inline `[label](/path/)` and `[label](wa:key)` markup), `src/components` (Header, Footer, Shell = PageHead/Section/CtaBand/Reel, Blocks = table/cards/steps/faq, PricingCards, Img, Link = next/link without prefetch, WhatsAppFloat), routes `app/page.js`, `app/pricing`, `app/[slug]`, `app/setup/[device]`, `app/blog`, `app/blog/[slug]`, sitemap/robots/not-found. Next builders replace brand, texts, prefix (`sf-`), colours, fonts, images, section order.
- Signature techniques: (1) CSS scroll-driven animation on the setup steps (`animation-timeline: view()` on the progress line and each step, behind `@supports` and `prefers-reduced-motion: no-preference`; steps are fully visible without it); (2) React `<ViewTransition>` keyed on the 1/2/3-screens switch of the pricing cards (falls back to a plain swap).
- Hero photo: Unsplash "father and son watching television with popcorn" (ID 1ZhUQ4RiaKU), reserved in hero-used.md. Poster strip: 8 generic Unsplash movie-night photos (never film posters), IDs in assets/source names reel1..8 = CtV2fhyHj6I, 2DA9WH_7hB0, UH-xs-FizTk, _M6fkUzJoKM, 439WmdedHVA, B7FUVavJyfk, HHsq_3FF2W4, LVhojeDRUPs.
- Performance: no viewport prefetching (Link wrapper), hero q74 WebP with `fetchpriority="high"`; mobile Lighthouse home LCP about 2.3 s (limit 2.5 s), so keep extra weight off the first screen.
- Known gaps: no player-screenshot strip or lightbox (images\tv is empty and /channels/ must show no channel names or logos); prices of 1 and 24 months do not exist.

## Marketing DNA (MARKETING-DNA.md, main session, Dec 18 2026; follow it everywhere: SEO decides WHERE, the DNA decides HOW)
- **Audience:** Families with several screens at home, searching in the evening when the cable bill rises or the remote fight starts again
- **Promise:** One subscription covers the whole household's screens, from $5.75 a month (proof: 1/2/3-screen plans, $69 / $124.20 / $207 a year)
- **Enemy:** The cable bill that charges per box and per room, and juggling several streaming apps
- **Levers:** Unity (the family sofa), simplicity (one plan per household size), anchoring (per month with the 12-month total beside it)
- **Framework:** StoryBrand (the family as hero, Sofa TV as guide); jobs-to-be-done secondary
- **Voice:** Warm family helper: sentences under 18 words, everyday words (living room, kids, evening, screens), no unexplained jargon, never "ultimate / unleash / cutting-edge". "Count the screens that play at the same time, not the TVs in the house." "If the kids' tablet and the living-room TV run together, that is two screens."
- **Offer framing:** Family / multi-screen bundle, annual value per month
- **Signature element:** Household plan chooser: "Which plan fits your household?" (who watches, how many screens at once → one plan), on home and pricing
- **CTA style:** Warm and helpful: "Pick your household's plan", "Try it free on WhatsApp first"; one primary CTA per section
- **Snippet flavour:** Household + price-led ("Family IPTV Subscription … from $5.75/mo", "for 1 to 3 screens")
- **Visual mood:** Cosy warm: cream, terracotta, olive, Fraunces + Manrope, family-on-the-sofa photo

## Dec 21 2026 focus keyword fix
- Title pattern: focus keyword first + household hook + " | Sofa TV" last. All indexable titles, many H1s and metas rewritten; `updated` set to 2026-12-21 (site.js, meta, guides, posts); guide pages now show their own `updated` date.
- /channels/ focus keyword is now "iptv channel list" (see keyword-map.md).
- Guides carry a `kw` field used in their H2 and CTA; posts carry `ctaText` with their keyword. Link-text maps in pages.js use "IPTV setup ..." variants.
- Rule: a number in a title, H1 or meta must be stated in the page body. BEFORE-AFTER.md lists old and new titles and H1s. Not committed or pushed.
