# Motion Storyboard — Greene Construction Service

**Total scroll distance:** ~900vh (single site, light scroll — five sections)
**3D stack tier:** A (GSAP/CSS only — no Three.js; a 30-year welder's site doesn't earn shaders)
**Pin scope per chapter:** chapter 1 only (hero identity)

| # | Chapter | Pattern (scroll-patterns.md) | Pin vh | Layers | Reveal style |
|---|---|---|---|---|---|
| 1 | **Hero / Identity** | Pinned Hero (pattern #1) | 180vh | 5 | Letter-stagger on display headline; scrub letter-spacing |
| 2 | **The Six Trades** | Sticky Narrative (pattern #4) | un-pinned, scrubbed parallax | 3 | Word-by-word service appearance as user scrolls |
| 3 | **Tony / 30 Years** | Sticky Narrative (pattern #4) | un-pinned | 4 | Side-by-side portrait + narrative, depth parallax 0.7-1.1x |
| 4 | **Where We Work** | Editorial Longread (pattern #8) | un-pinned | 3 | Service-area map-style block, no real map (place-name list) |
| 5 | **Contact / CTA** | Landing Sequence (pattern #10) | un-pinned | 3 | Final CTA reveal, sticky "Call now" button fades in mid-chapter |

## Mobile degradation plan (≤ 768px)

- Unpin chapter 1; reveals become scroll-coupled opacity/transform only
- Tilt-on-hover disabled (no hover on touch)
- Single column layout, sticky hit-call button replaces desktop nav
- All vh values clamped, no horizontal scroll at 375px

## Reduced-motion fallback

When `prefers-reduced-motion: reduce`:
- All scroll-pinned sections become single static views
- All `transform` reveals land in final state instantly
- Reduced-motion check exposed as a small accessibility-toggle UI (just toggles the variable; lets user toggle even without system pref)
