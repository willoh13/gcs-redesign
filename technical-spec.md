# Technical Spec — Greene Construction Service

**Output mode:** A (single self-contained `index.html`)
**Stack:** GSAP 3.13.0 + ScrollTrigger 3.13.0 via pinned CDN with SRI; vanilla rAF fallback if CDN blocked.
**Rendering:** HTML5 + native scroll; no framework.

## Hard performance budget

| Property | Limit |
|---|---|
| `will-change` simultaneous elements | ≤ 3 (hero only) |
| Animated properties | `transform`, `opacity` only |
| Font files | 3 families, woff2 only, system font fallback in stack |
| JS bundle | GSAP + ScrollTrigger combined ≤ 90 KB gzipped |
| Initial paint target | < 1.5s simulated 4G |
| Lighthouse mobile | ≥ 90 |

## Pinned library versions (no `latest`, exact pins)

```html
<script defer src="https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/gsap.min.js"
  integrity="sha384-HOvlOYPIs/zjoIkWUGXkVmXsjr8GuZLV+Q+rcPwmJOVZVpvTSXQChiN4t9Euv9Vc"
  crossorigin="anonymous"></script>
<script defer src="https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/ScrollTrigger.min.js"
  integrity="sha384-P8VzCVnT9NBUkMrpcIZrJbA7EBjJvh/fJS6PmP+4nLIM284DtsImIv8D0fFjIkeh"
  crossorigin="anonymous"></script>
```

## Color tokens (semantic, DTCG-style)

```css
:root {
  --ink: #0E0E10;       /* deepest near-black, body bg dark */
  --steel: #3A3D42;     /* mid neutral */
  --concrete: #C9C4B6;  /* warm light surface */
  --paper: #EDEAE0;     /* off-white */
  --vest: #E8D11C;      /* anchor: safety-vest yellow */
  --vest-deep: #B89E0E; /* hover/pressed */
  --rust: #8C3415;      /* accent for danger/reveal accents */
}
```

## ScrollTrigger configs (per chapter)

- Hero (ch1): `scrub: 0.4`, `pin: true`, `pinSpacing: true`, start `top top`, end `+180%`
- Services (ch2): `scrub: 0.6`, no pin, opacity reveal at viewport entry
- About (ch3): `scrub: 0.5`, no pin, scrub letter-spacing on name reveal
- Service area (ch4): `scrub: 0.4`, no pin, word-by-word place-name reveal
- Contact (ch5): no ScrollTrigger — sticky CTA via `position: sticky`

## SEO / AEO schema (JSON-LD, baked into `<head>`)

1. `LocalBusiness` (NAP, geo, hours, areaServed = King/Pierce counties)
2. `Person` Tony Greene (jobTitle, knowsAbout, hasCredential → GREENCS741JL)
3. `Service` × 6 (welding, foundations, excavating, retaining walls, demolition, marine)
4. `FAQPage` × 5 (real questions people ask an AEO search)
5. `BreadcrumbList` (Home, optional future pages)

## A11y contract

- All `<img>` have alt (even when decorative → `alt=""`)
- All interactive elements have visible focus ring (`--vest` outline)
- Tap targets ≥ 44×44 px
- `aria-label` on the sticky hit-call button
- Sticky CTA never covers the footer / contact info

## What's NOT in this build (deferred)

- Real photos of Tony's work (would need user-supplied assets)
- Real review/rating markup (would need verified reviews)
- Service-detail subpages (single-page is sufficient for this brief)
- Form submission (uses `tel:` and `mailto:` for v1)
