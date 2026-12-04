import { SERVICES, srcSet } from "../data";

export default function Services() {
  return (
    <section id="services" className="scroll-mt-20 border-t border-line bg-white/50">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-40">
        <div data-reveal className="max-w-2xl">
          <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-accent">Services</p>
          <h2 className="mt-4 font-display text-[40px] font-medium leading-[1.0] tracking-[-0.015em] text-ink lg:text-[56px]">
            Three kinds of work. Nothing else.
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
              className="group flex flex-col overflow-hidden rounded-[2px] border border-line bg-paper "
            >
              <div className="overflow-hidden">
                <img
                  src={s.img}
                  srcSet={srcSet(s.photo, [600, 900, 1200])}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  alt={s.alt}
                  loading="lazy"
                  width={1200}
                  height={800}
                  data-parallax
                  className="aspect-[4/3] w-full scale-[1.12] object-cover "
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
                <p className="mt-5 border-t border-line pt-5 text-[15px] leading-relaxed text-muted">
                  {s.detail}
                </p>
                <a
                  href="#quote"
                  className="mt-6 inline-flex items-center gap-2 text-[15px] font-semibold text-ink transition-colors hover:text-accent"
                  aria-label={`Get a quote for ${s.title.toLowerCase()} painting`}
                >
                  Get a {s.title.toLowerCase()} quote
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
