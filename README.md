# Alpine Coat — High-End Painting Landing (Demo)

A fictional premium painting company in Aspen, Colorado — built as a
portfolio demo of **high-end web design**: restraint, typography-led
layout, real photography, specific copy, and measured performance.

**Live demo:** https://phanthequanghuy04-png.github.io/high-end-painting-landing/

## What it is

One landing page, eight chapters: full-bleed hero → numbers → services →
process (told as four chapters) → before/after slider → areas served →
testimonials → quote form. The company, figures, quotes and phone number
are fictional; the place names are real Colorado towns.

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

## Performance (measured — Lighthouse 13.7.0, live site, 05/12/2026)

| Metric | Mobile | Desktop |
|---|---|---|
| Performance (final run) | **91** | **86** |
| Performance (range over 4 runs) | 46–91 | 61–86 |
| Accessibility | **100** | **100** |
| Best practices | **100** | **100** |
| SEO | **100** | **100** |
| LCP (final run) | 2.3 s | 1.4 s |
| CLS (final run) | **0** | **0** |
| TBT (final run) | 130 ms | 60 ms |
| axe-core violations | **0** (critical / serious / moderate / minor) | — |

Honest note: Performance varies a lot run-to-run in this build
environment (4× CPU throttling + 1.6 Mbps network throttling + an
egress proxy adding ~800 ms server latency + shared-CPU contention
from parallel work). The page itself is light — 685 KiB total transfer
on mobile, 78 KiB initial JS (gzip) — and the stable scores
(Accessibility / Best practices / SEO at 100, CLS at 0, axe at 0) are
the parts the code controls. On a normal connection the same page
measures higher; see the case study for the full breakdown.

| Bundle | Value |
|---|---|
| Initial JS (gzip) | 78.4 KB |
| Motion JS, lazy (GSAP + ScrollTrigger + Lenis, gzip) | 51.4 KB |
| Total JS (gzip) | 129.8 KB (target ≤ 130 KB) |

## Develop

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # tsc + vite build → dist/
npm run deploy   # publish dist/ to GitHub Pages (gh-pages branch)
```

## Photos

Unsplash (free licence), each image visually checked before use:

- Hero / exterior: `photo-1600585154340-be6161a56a0c`, `photo-1600047509807-ba8f99d2cdde`
- Interior: `photo-1618221195710-dd6b41faaea6`, `photo-1600210492486-724fe5c67fb0`
- Log home: `photo-1571055107559-3e67626fa8be`
- Paint roller: `photo-1562259949-e8e7689d7828`
- Living room: `photo-1616486338812-3dadae4b4ace`

## Case study

Problem → solution → measured results: see
`case-study-demo-high-end-2026-12-05.md` (job-search goal files).
