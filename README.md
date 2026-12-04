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

## Performance (measured)

| Metric | Value |
|---|---|
| Initial JS (gzip) | 78.1 KB |
| Motion JS, lazy (GSAP + ScrollTrigger + Lenis, gzip) | 51.4 KB |
| Total JS (gzip) | 129.4 KB (target ≤ 130 KB) |
| Lighthouse | _pending — see below_ |
| axe | _pending — see below_ |

> Lighthouse/axe were measured in the case study file
> (`case-study-demo-high-end-2026-12-05.md` in the job-search goal
> folder) once a headless Chrome was available in the build
> environment; scores are reported there, not guessed here.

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
