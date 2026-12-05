import { SERVICES } from "../data";
import ResponsiveImage from "./ResponsiveImage";

export default function Services() {
  return (
    <section id="services" className="scroll-mt-20 border-t border-hairline bg-white/50">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-16 lg:py-40">
        <div data-reveal className="max-w-2xl">
          <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-accent">Three kinds of work</p>
          <h2 className="mt-4 font-display text-section font-medium leading-[1.0] tracking-[-0.015em] text-ink">
            Three kinds of work. <em className="italic text-accent">Nothing else.</em>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-soft">
            We do not do drywall, roofing or remodels. Three surfaces, done
            properly, with the paint each one actually needs at altitude.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3 lg:gap-8">
          {SERVICES.map((s) => (
            <article
              key={s.id}
              data-reveal
              className="cut-corner group flex flex-col overflow-hidden border border-hairline bg-paper transition-colors hover:border-accent"
            >
              <div className="overflow-hidden">
                <ResponsiveImage
                  set={s.img}
                  alt={s.alt}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  parallax
                  className="aspect-[4/3] w-full scale-[1.12] object-cover transition-transform duration-700 group-hover:scale-[1.15]"
                />
              </div>
              <div className="flex flex-1 flex-col p-8">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-[28px] font-medium leading-[1.1] tracking-[-0.01em] text-ink lg:text-[32px]">{s.title}</h3>
                  <p className="shrink-0 text-sm font-semibold text-ink">{s.price}</p>
                </div>
                <ul className="mt-5 space-y-2.5 text-[15px] leading-relaxed text-ink-soft">
                  {s.points.map((p) => (
                    <li key={p} className="flex gap-2.5">
                      <span aria-hidden="true" className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      {p}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 border-t border-hairline pt-5 text-[15px] leading-relaxed text-muted">
                  {s.detail}
                </p>
                <a
                  href="#quote"
                  className="group/link mt-6 inline-flex items-center gap-2 text-[15px] font-semibold text-ink transition-colors hover:text-accent"
                >
                  Get a {s.title.toLowerCase()} quote
                  <span aria-hidden="true" className="transition-transform duration-300 group-hover/link:translate-x-1">→</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
