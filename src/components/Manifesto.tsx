import Contour from "./Contour";

const MARQUEE =
  "TWO COATS MINIMUM — FIVE-YEAR WARRANTY — NO SUBCONTRACTORS — PREP IS 60% OF THE JOB — ";

/**
 * §2 Manifesto — dark ground (#23281F) with the contour motif.
 * Headline: "One crew. Two coats. Five winters." — the accent words are
 * Fraunces italic terracotta (the mixed-typeface rule, plan §5.2).
 * Each line carries a .sweep-cover block for the Phase 3 block-sweep
 * reveal; the block is scaleX(0) by default so no-JS still shows the words.
 * The marquee drifts with Lenis velocity in Phase 3; until then it is a
 * static line (duplicated once for the future loop).
 */
export default function Manifesto() {
  return (
    <section id="promise" className="relative scroll-mt-20 overflow-hidden bg-ground-dark text-paper">
      <Contour className="contour-drift pointer-events-none absolute inset-0 h-full w-full text-contour-dark opacity-60" />
      <div className="relative mx-auto max-w-[1440px] px-5 py-24 sm:px-8 lg:px-16 lg:py-40">
        <p data-reveal className="text-[12px] font-semibold uppercase tracking-[0.12em] text-accent-light">
          The promise
        </p>
        <h2 className="mt-6 font-display text-section font-medium leading-[1.0] tracking-[-0.01em]">
          <span className="block">
            <span className="relative inline-block">
              <span className="sweep-text">One crew.</span>
              <span aria-hidden="true" className="sweep-cover absolute inset-0 bg-accent" />
            </span>
          </span>
          <span className="block">
            <span className="relative inline-block">
              <span className="sweep-text italic text-accent-light">Two coats.</span>
              <span aria-hidden="true" className="sweep-cover absolute inset-0 bg-accent" />
            </span>
          </span>
          <span className="block">
            <span className="relative inline-block">
              <span className="sweep-text">Five winters.</span>
              <span aria-hidden="true" className="sweep-cover absolute inset-0 bg-accent" />
            </span>
          </span>
        </h2>
        <p data-reveal className="mt-8 max-w-xl text-lg leading-relaxed text-paper/80">
          Paint for altitude, not for sea level. At 8,000 feet the sun is
          harder, the winters are longer, and a thin coat fails in two years.
          We build a finish the mountain cannot peel off.
        </p>
        <p data-reveal className="mt-10">
          <a href="#quote" className="group inline-flex items-center gap-2 text-[15px] font-semibold text-paper transition-colors hover:text-accent-light">
            Get the promise in writing
            <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </a>
        </p>
      </div>

      {/* Marquee: base speed + Lenis velocity in Phase 3; static for now */}
      <div className="marquee relative border-t border-hairline-dark py-5" aria-hidden="true">
        <div className="marquee-track font-display text-[clamp(1.5rem,3vw,2.5rem)] font-medium leading-none text-paper/25">
          <span className="pr-4">{MARQUEE}</span>
          <span className="pr-4">{MARQUEE}</span>
        </div>
      </div>
    </section>
  );
}
