# Alpine Coat — High-End Painting Landing (Demo)

A fictional premium painting company in Aspen, Colorado — built as a
portfolio demo of **high-end web design**: restraint, typography-led
layout, real photography, specific copy, and measured performance.

**Live demo:** https://phanthequanghuy04-png.github.io/high-end-painting-landing/

## What it is

One landing page, nine sections: interactive before/after hero (drag to
compare) → promise → numbers → services → process (four steps) →
before/after work → areas served → testimonials → quote form. The company,
figures, quotes and phone number are fictional; the place names are real
Colorado towns. The two hero photos are two different cabins in the same
valley style — the page labels them illustrative, not the same house.

Design decisions follow the reference analysis of 10 award-winning
high-end sites (hero ≤ 15 words, 0–1 button, one full-bleed real photo,
specific numbers in the first three screens, CTA in the header and at
the page end only, one accent colour reserved for CTAs).

## Stack

- Vite + React 19 + TypeScript + Tailwind CSS v4
- GSAP 3 + ScrollTrigger (fully free since 30/04/2025) — kinetic type,
  scroll reveals, gentle parallax
- Lenis — smooth scrolling, driven by the GSAP ticker (single rAF loop)
- Motion is lazy-loaded after mount and disabled entirely under
  `prefers-reduced-motion`; only `transform`/`opacity` are animated
- JSON-LD `PaintingContractor` schema, semantic HTML, keyboard-accessible
  before/after slider

## Performance (measured — PageSpeed Insights, Lighthouse 13.6.0, live site, 05/12/2026, re-verify #2 at 10:50, median of 3 runs each — mobile runs 99/99/98)

| Metric | Mobile | Desktop |
|---|---|---|
| Performance | **99** | **100** |
| Accessibility | **100** | **100** |
| Best practices | **100** | **100** |
| SEO | **100** | **100** |
| CLS | **0** | **0** |

Honest note: JavaScript gzip is ~132 KB (132,012 B) — just over my
≤ 130 KB budget by ~2 KB. No safe cut was found (React alone is ~67 KB
gzip, GSAP + ScrollTrigger + Lenis ~51 KB, app code ~14 KB), so the
~1.5% overage is accepted rather than dropping a feature. Lighthouse
Accessibility is 100/100; a broader WCAG 2.2 scan (AccessibilityChecker.org,
138 criteria) scored 90/100 COMPLIANT with 0 critical on 05/12/2026
(re-verify #2) — the earlier 2.5.3 logo-label issue is fixed — so no "axe 0"
claim is made here.

## Develop

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # tsc + vite build → dist/
npm run deploy   # publish dist/ to GitHub Pages (gh-pages branch)
```

## Photos

Unsplash (free licence), each image visually checked before use, self-hosted
as AVIF/WebP (34 files, 2.28 MB):

- Hero / exterior: `photo-1600585154340-be6161a56a0c`, `photo-1600047509807-ba8f99d2cdde`
- Interior: `photo-1618221195710-dd6b41faaea6`, `photo-1600210492486-724fe5c67fb0`
- Log home: `photo-1571055107559-3e67626fa8be`
- Paint roller: `photo-1562259949-e8e7689d7828`
- Living room: `photo-1616486338812-3dadae4b4ace`

## Case study

Problem → solution → measured results: see
`case-study-demo-high-end-2026-12-05.md` (job-search goal files).
