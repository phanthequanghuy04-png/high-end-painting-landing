import { AREAS } from "../data";

export default function Areas() {
  return (
    <section id="areas" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-36">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div data-reveal>
            <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-accent">Areas served</p>
            <h2 className="mt-4 font-display text-4xl font-medium leading-tight tracking-tight text-ink sm:text-5xl">
              Eight towns. One crew, one standard.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">
              We drive to the job and back the same day — no subcontractors,
              no crews we have never met. If your town is not listed, call
              us: above 7,000 feet, we have probably painted there.
            </p>
          </div>
          <ul data-reveal className="divide-y divide-line border-y border-line">
            {AREAS.map((a) => (
              <li key={a.town} className="flex items-baseline justify-between gap-4 py-4">
                <span className="font-display text-2xl font-medium text-ink">{a.town}</span>
                <span className="text-right text-[15px] text-muted">{a.note}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
