/**
 * Motion, loaded lazily and only when the user has not asked for reduced motion.
 *
 * Follows the GSAP/Lenis research (gsap-lenis-nghien-cuu-2026-12-05.md):
 * - GSAP + ScrollTrigger + Lenis are dynamic-imported after mount so they never
 *   block first paint or the hero LCP (§8: lazy-load motion).
 * - Content is visible by default; GSAP only sets "from" states at runtime, so
 *   no-JS / reduced-motion users still see everything (§10: FOUC).
 * - Only transform + opacity are animated (GPU-friendly, 60fps) (§2.2).
 * - Lenis is driven by the GSAP ticker (single rAF loop) and feeds
 *   ScrollTrigger.update — the canonical integration (§6.3).
 * - scrub is numeric (0.8–1), never `true` (§10 mistake #3).
 * - ScrollTrigger.refresh() after window load + fonts.ready, so trigger
 *   positions are measured after images/fonts settle (§10 mistake #7).
 * - No `scroll-behavior: smooth` in CSS — Lenis owns scrolling (§10 #8).
 * - Kinetic type is hand-split word masks, not SplitText: same masked
 *   rise effect for ~6 KB less gzip, no re-split needed on resize.
 */

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export async function initMotion(): Promise<(() => void) | void> {
  if (prefersReducedMotion()) return;

  const [{ default: gsap }, { ScrollTrigger }, { default: Lenis }] =
    await Promise.all([
      import("gsap"),
      import("gsap/ScrollTrigger"),
      import("lenis"),
    ]);
  // Lenis ships required CSS (html.lenis classes); load it with the lib.
  await import("lenis/dist/lenis.css");

  gsap.registerPlugin(ScrollTrigger);

  // --- Smooth scroll (Lenis, driven by the GSAP ticker) ---
  const lenis = new Lenis({ lerp: 0.1, duration: 1.15 });
  lenis.on("scroll", ScrollTrigger.update);
  const tick = (time: number) => lenis.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  // Anchor links: let Lenis glide to them instead of jumping.
  const onAnchorClick = (event: MouseEvent) => {
    const target = (event.target as HTMLElement).closest<HTMLAnchorElement>(
      'a[href^="#"]',
    );
    if (!target) return;
    const id = target.getAttribute("href");
    if (!id || id === "#") return;
    const el = document.querySelector(id);
    if (!el) return;
    event.preventDefault();
    lenis.scrollTo(el as HTMLElement, { offset: -72 });
  };
  document.addEventListener("click", onAnchorClick);

  const ctx = gsap.context(() => {
    // --- Hero kinetic typography: words rise out of their mask, staggered ---
    const words = gsap.utils.toArray<HTMLElement>(".hero-word");
    if (words.length) {
      gsap.fromTo(
        words,
        { yPercent: 112 },
        {
          yPercent: 0,
          duration: 1.05,
          ease: "power4.out",
          stagger: 0.07,
          delay: 0.15,
        },
      );
    }

    const heroFade = gsap.utils.toArray<HTMLElement>(".hero-fade");
    if (heroFade.length) {
      gsap.fromTo(
        heroFade,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.1, delay: 0.7 },
      );
    }

    // --- Hero image: gentle parallax (scrubbed, numeric — never `true`) ---
    const heroImg = document.querySelector<HTMLElement>(".hero-img");
    if (heroImg) {
      gsap.fromTo(
        heroImg,
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: "none",
          scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 },
        },
      );
    }

    // --- Hero title drifts up and fades slightly as the image parallaxes ---
    const heroTitle = document.querySelector<HTMLElement>(".hero h1");
    if (heroTitle) {
      gsap.to(heroTitle, {
        yPercent: -30,
        opacity: 0.3,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 },
      });
    }

    // --- Stats counter: numbers count up once when scrolled into view ---
    // Final values live in the HTML, so no-JS / reduced-motion still shows them.
    gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
      const target = Number(el.dataset.count || "0");
      const obj = { val: 0 };
      gsap.to(obj, {
        val: target,
        duration: 2,
        ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 85%", once: true },
        onUpdate: () => {
          el.textContent = String(Math.round(obj.val));
        },
      });
    });

    // --- Scroll reveals: fade + rise 32px, once, when 85% in view ---

    // --- Scroll reveals: one batched ScrollTrigger for the whole page
    // (cheaper than a trigger per element under CPU throttling), fade + rise.
    // Initial state is set by GSAP at runtime — no-JS still shows content.
    gsap.set("[data-reveal]", { opacity: 0, y: 32 });
    ScrollTrigger.batch("[data-reveal]", {
      start: "top 88%",
      once: true,
      onEnter: (els) =>
        gsap.to(els, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.1,
          overwrite: true,
        }),
    });

    // --- Process chapter progress line, scrubbed with scroll ---
    const progress = document.querySelector<HTMLElement>(".process-progress");
    if (progress) {
      gsap.fromTo(
        progress,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          transformOrigin: "top",
          scrollTrigger: {
            trigger: ".process-list",
            start: "top 70%",
            end: "bottom 60%",
            scrub: 1,
          },
        },
      );
    }

    // --- Parallax on large section images (small delta, 0.2–0.5x feel) ---
    gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
      gsap.fromTo(
        el,
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 1 },
        },
      );
    });
  });

  // NOTE: no manual ScrollTrigger.refresh() here — ScrollTrigger already
  // refreshes on window load, and fonts are preloaded + images carry
  // width/height, so trigger positions are stable (extra refreshes only
  // cost main-thread time under CPU throttling).

  return () => {
    document.removeEventListener("click", onAnchorClick);
    ctx.revert();
    gsap.ticker.remove(tick);
    lenis.destroy();
  };
}
