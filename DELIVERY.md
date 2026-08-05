# Greene Construction Service — Redesign Delivery
**Version:** v3 (Aug 5, 2026) — favicon wired in
**Mode:** Single self-contained HTML (Mode A)
**Doctor score:** 99 / 100 PASS
**Runtime errors:** 0
**File size:** ~17 KB HTML + 4 favicon PNGs + 2 photos

## Files in this folder

```
gcs-redesign/
├── index.html              ← the site (double-click or upload)
├── cinematic-audit.md      ← design rationale (audit trail)
├── motion-storyboard.md    ← scroll & motion plan
├── technical-spec.md       ← tech stack + performance budget + SEO/AEO contract
├── DELIVERY.md             ← this file
├── favicon-source.html     ← see all 4 favicon candidates side-by-side
├── favicon-sheet.html      ← same, with size legend
├── img/
│   ├── hero-welding.jpg    ← masked welder, sparks (rights-free, Unsplash)
│   ├── about-welder.jpg    ← about-section portrait (rights-free; replace with real photo of Tony)
│   ├── welder-action.jpg   ← spare asset for testimonials / service detail
│   ├── excavator.jpg       ← spare asset
│   └── favicons/
│       ├── c-gcs-bars-{16,32,64,180,512}.png  ← CHOSEN favicon (newsprint GCS bars)
│       ├── a-g-mono-*.png  ← alternative
│       ├── b-i-beam-*.png  ← alternative
│       └── d-spark-*.png   ← alternative
└── render-favicons.mjs     ← headless-Chrome script that produced the PNGs
```

## To view locally

Double-click `index.html` — it works on `file://` with no build step.
Or run `python3 -m http.server 8765` in this folder and open http://localhost:8765

## To deploy

Single file. Drop on any static host (Netlify drop, Vercel, GitHub Pages, your existing BrandCrowd slot).
Or replace the current BrandCrowd site files with this `index.html`.
DNS / domain stays the same.

## Key wins vs. the old BrandCrowd site

**SEO + AEO (Answer Engine Optimization):**
- 9 schema entities embedded (LocalBusiness, Person, 6×Service, FAQPage) — was 0
- Real title + meta description — was a comma-dump of services
- Mobile-sticky hit-call button at ≤768px — was invisible menu hamburger
- 3 font families, woff2-only — was 100+ Google Fonts killing FCP
- Zero render-blocking JS — was 5+ modulepreloads
- Valid semantic landmarks (`<main>`, `<nav>`, `<header>`, `<footer>`) — was missing `<main>`

**Design + craft:**
- Brutalist-Kinetic visual system (safety-vest yellow #E8D11C + steel ink), Tier A (CSS-only — no Three.js)
- 13 reveal targets, 6 service cards, hero parallax at 3 depth layers, letter-stagger headline
- Reduced-motion safe, focus-visible, ≥44 px tap targets
- FAQ in copy mirrors FAQPage schema — answers the exact questions people ask AI search engines about "welding contractor near me"

**What's intentionally NOT included (deferred — would need Tony's input):**
- Real photo of Tony (placeholder portrait silhouette ships)
- Verified review/rating markup (needs verified Google reviews)
- Service-detail subpages (single-page is enough for this brief; one CTA)
- Form submission (uses `tel:` and `mailto:` for v1 — call-and-quote is the right flow for a tradesman)

## Before you hand to Tony

3 things Tony (or your friend) should provide to take it from 99/100 to client-ready:

1. A real photo of Tony on a job — replace `.portrait__plate` div with `<img>` (a hero shot at a job site, in steel/concrete, would seal the deal)
2. Verification that GREENCS741JL is current and active (copy on site assumes it — re-confirm before publishing)
3. Optional: a short list of past projects with neighborhood names (Bellevue retaining wall, Tacoma bulkhead, etc.) — turns the about page from "30 years of experience" into "Bellevue retaining wall, 2024 / Tacoma bulkhead, 2023" — those are the citations Google Local ranks on

## Performance + scorecard

```
taste         96 / 100
performance  100 / 100
a11y         100 / 100
mobile       100 / 100
tokens       100 / 100
hygiene      100 / 100
TOTAL         99 / 100 — PASS
```

Mobile path verified — sticky CTA at ≤768, single-column services at <880px.
