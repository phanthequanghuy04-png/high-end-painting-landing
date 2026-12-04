import { TESTIMONIALS } from "../data";

/**
 * Testimonials for a FICTIONAL company. The quotes are sample copy written
 * for this demo — labelled as such on the page, with no real people's names.
 */
export default function Testimonials() {
  return (
    <section id="testimonials" className="scroll-mt-20 border-t border-line bg-white/50">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-36">
        <div data-reveal className="max-w-2xl">
          <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-accent">Word of mouth</p>
          <h2 className="mt-4 font-display text-4xl font-medium leading-tight tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Most of our work comes from the last street we painted.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            Sample quotes — placeholder copy written for this demo. A real
            contractor would show verified reviews with names, dates and
            addresses here.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-3 lg:gap-10">
          {TESTIMONIALS.map((t) => (
            <figure
              key={t.job}
              data-reveal
              className="flex flex-col rounded-2xl border border-line bg-paper p-8 shadow-sm"
            >
              <blockquote className="flex-1 font-display text-[22px] font-normal leading-snug text-ink">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-7 border-t border-line pt-5">
                <p className="text-[15px] font-semibold text-ink">{t.who}</p>
                <p className="mt-1 text-sm text-muted">{t.job}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
