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
 *
 * Rebuild v2 additions (plan §5.4):
 * - ONE easing for the whole site: cubic-bezier(0.22, 1, 0.36, 1), 0.75s
 *   for every reveal — implemented as a tiny bezier function (CustomEase
 *   would cost ~2 KB gzip; the function costs ~300 bytes).
 * - Block-sweep headlines, marquee tied to Lenis velocity, hero shrink to
 *   card + darken on scroll, contour drift, header shrink, process
 *   progress line, counters, batch reveals (once-only).
 */

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/** cubic-bezier(0.22, 1, 0.36, 1) — the site's one easing (plan §5.4). */
function cubicBezier(x1: number, y1: number, x2: number, y2: number) {
  const cx = 3 * x1;
  const bx = 3 * (x2 - x1) - cx;
  const ax = 1 - cx - bx;
  const cy = 3 * y1;
  const by = 3 * (y2 - y1) - cy;
  const ay = 1 - cy - by;
  const sampleX = (t: number) => ((ax * t + bx) * t + cx) * t;
  const sampleY = (t: number) => ((ay * t + by) * t + cy) * t;
  const slopeX = (t: number) => (3 * ax * t + 2 * bx) * t + cx;
  return (t: number) => {
    let x = t;
    for (let i = 0; i < 4; i++) {
      const err = sampleX(x) - t;
      if (Math.abs(err) < 1e-4) break;
      const d = slopeX(x);
      if (Math.abs(d) < 1e-4) break;
      x -= err / d;
    }
    return sampleY(x);
  };
}

const EASE = cubicBezier(0.22, 1, 0.36, 1);
const REVEAL_DURATION = 0.75;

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

  // Header shrinks once the page is scrolled (plan §0).
  const header = document.querySelector("#site-header");
  const onLenisScroll = () => {
    header?.classList.toggle("is-scrolled", lenis.scroll > 40);
  };
  lenis.on("scroll", onLenisScroll);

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

  // --- Marquee: base 40px/s + Lenis velocity × 2.5 (plan §5.4) ---
  // One shared ticker callback; it only writes while the marquee is on screen.
  const marqueeTrack = document.querySelector<HTMLElement>(".marquee-track");
  let marqueeX = 0;
  let marqueeActive = false;
  let marqueeHalf = 0;
  const measureMarquee = () => {
    marqueeHalf = marqueeTrack ? marqueeTrack.scrollWidth / 2 : 0;
  };
  measureMarquee();
  window.addEventListener("resize", measureMarquee);
  const marqueeTick = (_time: number, deltaTime: number) => {
    if (!marqueeActive || !marqueeTrack || marqueeHalf === 0) return;
    const speed = Math.max(-300, Math.min(300, 40 + lenis.velocity * 2.5));
    marqueeX -= (speed * deltaTime) / 1000;
    if (marqueeX <= -marqueeHalf) marqueeX += marqueeHalf;
    if (marqueeX > 0) marqueeX -= marqueeHalf;
    marqueeTrack.style.transform = `translate3d(${marqueeX}px, 0, 0)`;
  };
  gsap.ticker.add(marqueeTick);

  const ctx = gsap.context(() => {
    // --- Hero kinetic typography: words rise out of their mask, staggered ---
    const words = gsap.utils.toArray<HTMLElement>(".hero-word");
    if (words.length) {
      gsap.fromTo(
        words,
        { yPercent: 112 },
        {
          yPercent: 0,
          duration: 0.9,
          ease: EASE,
          stagger: 0.06,
          delay: 0.15,
        },
      );
    }

    const heroFade = gsap.utils.toArray<HTMLElement>(".hero-fade");
    if (heroFade.length) {
      gsap.fromTo(
        heroFade,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.9, ease: EASE, stagger: 0.1, delay: 0.7 },
      );
    }

    // --- Hero shrink-to-card + darken on scroll (plan §5.4, MESSAGE FROM
    // LANDO translation): the photo scales 1 → 0.94 and drifts, the overlay
    // darkens 0 → 0.35, the headline drifts up and fades slightly.
    // .hero-media is 10% taller than the hero so the parallax never gaps.
    const heroMedia = document.querySelector<HTMLElement>(".hero-media");
    if (heroMedia) {
      gsap.fromTo(
        heroMedia,
        { scale: 1, yPercent: -4 },
        {
          scale: 0.94,
          yPercent: 8,
          ease: "none",
          scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 },
        },
      );
    }
    const heroDarken = document.querySelector<HTMLElement>(".hero-darken");
    if (heroDarken) {
      gsap.fromTo(
        heroDarken,
        { opacity: 0 },
        {
          opacity: 0.35,
          ease: "none",
          scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 },
        },
      );
    }
    const heroTitle = document.querySelector<HTMLElement>(".hero h1");
    if (heroTitle) {
      gsap.to(heroTitle, {
        yPercent: -30,
        opacity: 0.3,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 },
      });
    }

    // --- Block-sweep headlines (plan §5.4): the terracotta block sweeps
    // across each line, the words appear behind it, the block sweeps off.
    // .sweep-cover starts at scaleX(0) in CSS, so no-JS still shows words.
    gsap.utils.toArray<HTMLElement>(".sweep-text").forEach((text) => {
      const cover = text.parentElement?.querySelector<HTMLElement>(".sweep-cover");
      if (!cover) return;
      gsap.set(text, { opacity: 0 });
      const tl = gsap.timeline({
        scrollTrigger: { trigger: text, start: "top 85%", once: true },
      });
      tl.fromTo(
        cover,
        { scaleX: 0, transformOrigin: "left center" },
        { scaleX: 1, duration: 0.45, ease: EASE },
      )
        .to(text, { opacity: 1, duration: 0.3, ease: "none" }, "-=0.15")
        .to(
          cover,
          { scaleX: 0, transformOrigin: "right center", duration: 0.45, ease: EASE },
          "-=0.1",
        );
    });

    // --- Marquee runs only while on screen (saves frames elsewhere) ---
    const marquee = document.querySelector(".marquee");
    if (marquee) {
      ScrollTrigger.create({
        trigger: marquee,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => {
          marqueeActive = self.isActive;
        },
      });
    }

    // --- Stats counter: numbers count up once when scrolled into view ---
    // Final values live in the HTML, so no-JS / reduced-motion still shows them.
    gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
      const target = Number(el.dataset.count || "0");
      const obj = { val: 0 };
      gsap.to(obj, {
        val: target,
        duration: 1.2,
        ease: EASE,
        scrollTrigger: { trigger: el, start: "top 85%", once: true },
        onUpdate: () => {
          el.textContent = String(Math.round(obj.val));
        },
      });
    });

    // --- Scroll reveals: one batched ScrollTrigger for the whole page
    // (cheaper than a trigger per element under CPU throttling), fade + rise.
    // Initial state is set by GSAP at runtime — no-JS still shows content.
    gsap.set("[data-reveal]", { opacity: 0, y: 28 });
    ScrollTrigger.batch("[data-reveal]", {
      start: "top 88%",
      once: true,
      onEnter: (els) =>
        gsap.to(els, {
          opacity: 1,
          y: 0,
          duration: REVEAL_DURATION,
          ease: EASE,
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

    // --- Signature stroke (plan §5.4): the brush line draws itself once
    // when scrolled into view. Dash values are set at runtime, so no-JS
    // shows the full stroke.
    const sig = document.querySelector<SVGGeometryElement>(".signature-path");
    if (sig && typeof sig.getTotalLength === "function") {
      const len = sig.getTotalLength();
      gsap.fromTo(
        sig,
        { strokeDasharray: len, strokeDashoffset: len },
        {
          strokeDashoffset: 0,
          duration: 1.2,
          ease: EASE,
          scrollTrigger: { trigger: sig, start: "top 85%", once: true },
        },
      );
    }

    // --- Towns gallery: the photo strip drifts sideways with scroll ---
    const areasGrid = document.querySelector<HTMLElement>(".areas-grid");
    if (areasGrid) {
      gsap.fromTo(
        areasGrid,
        { xPercent: -2 },
        {
          xPercent: 2,
          ease: "none",
          scrollTrigger: { trigger: "#areas", start: "top bottom", end: "bottom top", scrub: 1 },
        },
      );
    }

    // --- Contour drift: the signature lines float ±20px with scroll ---
    gsap.utils.toArray<HTMLElement>(".contour-drift").forEach((el) => {
      gsap.fromTo(
        el,
        { y: -20 },
        {
          y: 20,
          ease: "none",
          scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: 1 },
        },
      );
    });

    // --- Parallax on large section images, ±4% (plan §5.4) ---
    gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
      gsap.fromTo(
        el,
        { yPercent: -4 },
        {
          yPercent: 4,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 1 },
        },
      );
    });
  });

  // Trigger positions are measured after images/fonts settle (plan §5.4).
  const refresh = () => ScrollTrigger.refresh();
  window.addEventListener("load", refresh);
  if (document.fonts) {
    document.fonts.ready.then(refresh).catch(() => undefined);
  }

  return () => {
    document.removeEventListener("click", onAnchorClick);
    window.removeEventListener("load", refresh);
    window.removeEventListener("resize", measureMarquee);
    gsap.ticker.remove(marqueeTick);
    ctx.revert();
    gsap.ticker.remove(tick);
    lenis.destroy();
  };
}
