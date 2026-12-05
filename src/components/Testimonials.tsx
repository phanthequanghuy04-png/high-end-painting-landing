import { TESTIMONIALS } from "../data";

/**
 * §8 Testimonials — kept from v1 (sample quotes, labelled fictional, no
 * real people's names). Layout changed per plan §5.3 §8: one column, each
 * quote 8rem apart so the page breathes, ending with the crew signature.
 * The signature is an inline SVG brush stroke; Phase 4 animates its
 * stroke-dashoffset on scroll into view (static when reduced motion).
 */
export default function Testimonials() {
  return (
    <section id="testimonials" className="scroll-mt-20 border-t border-hairline bg-white/50">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-16 lg:py-40">
        <div data-reveal className="max-w-2xl">
          <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-accent">Word of mouth</p>
          <h2 className="mt-4 font-display text-section font-medium leading-[1.0] tracking-[-0.015em] text-ink">
            Most of our work comes from the <em className="italic text-accent">last street</em> we painted.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            Sample quotes — placeholder copy written for this demo. A real
            contractor would show verified reviews with names, dates and
            addresses here.
          </p>
        </div>

        <div className="mt-20 space-y-24 lg:mt-32 lg:space-y-32">
          {TESTIMONIALS.map((t) => (
            <figure key={t.job} data-reveal className="max-w-3xl">
              <blockquote className="font-display text-[clamp(1.6rem,3vw,2.25rem)] font-medium italic leading-[1.35] tracking-[-0.01em] text-ink">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-6 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <p className="text-[15px] font-semibold text-ink">{t.who}</p>
                <p className="text-sm text-muted">{t.job}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        <div data-reveal className="mt-24 lg:mt-32">
          <p className="font-display text-2xl font-medium italic text-ink">— The Alpine crew</p>
          <svg
            aria-hidden="true"
            viewBox="0 0 220 24"
            fill="none"
            className="mt-2 h-6 w-[220px] text-accent"
          >
            <path
              className="signature-path"
              d="M4 16 C 40 6, 70 20, 110 12 S 180 6, 216 14"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
          <p className="mt-8">
            <a href="#quote" className="group inline-flex items-center gap-2 text-[15px] font-semibold text-ink transition-colors hover:text-accent">
              Join the next street we paint
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
