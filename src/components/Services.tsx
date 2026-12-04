import { SERVICES } from "../data";

export default function Services() {
  return (
    <section id="services" className="scroll-mt-20 border-t border-line bg-white/50">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-36">
        <div data-reveal className="max-w-2xl">
          <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-accent">Services</p>
          <h2 className="mt-4 font-display text-4xl font-medium leading-tight tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Three kinds of work. Nothing else.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-soft">
            We do not do drywall, roofing or remodels. Three surfaces, done
            properly, with the paint each one actually needs at altitude.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3 lg:gap-10">
          {SERVICES.map((s) => (
            <article
              key={s.id}
              data-reveal
              className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-paper shadow-sm transition-shadow hover:shadow-lg"
            >
              <div className="overflow-hidden">
                <img
                  src={s.img}
                  alt={s.alt}
                  loading="lazy"
                  width={1200}
                  height={800}
                  data-parallax
                  className="aspect-[4/3] w-full scale-[1.12] object-cover transition-transform duration-700 group-hover:scale-[1.18]"
                />
              </div>
              <div className="flex flex-1 flex-col p-7">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-3xl font-medium text-ink">{s.title}</h3>
                  <p className="shrink-0 text-sm font-semibold text-accent">{s.price}</p>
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
