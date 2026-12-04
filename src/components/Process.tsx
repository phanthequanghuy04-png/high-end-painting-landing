import { PROCESS } from "../data";

export default function Process() {
  return (
    <section id="process" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-36">
        <div data-reveal className="max-w-2xl">
          <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-accent">The process</p>
          <h2 className="mt-4 font-display text-4xl font-medium leading-tight tracking-tight text-ink sm:text-5xl lg:text-6xl">
            A house, told in four chapters.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-soft">
            The same four steps on every job, whether it is a one-bedroom
            condo in Aspen or a 6,000 sq ft log home in Telluride. Skip one
            and the paint tells on you within two winters.
          </p>
        </div>

        <div className="process-list relative mt-16 lg:mt-20">
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-[19px] top-0 w-px bg-line lg:left-1/2"
          />
          <div
            aria-hidden="true"
            className="process-progress absolute bottom-0 left-[19px] top-0 w-[3px] -translate-x-[1px] bg-accent lg:left-1/2"
          />
          <ol className="space-y-16 lg:space-y-24">
            {PROCESS.map((step, i) => (
              <li key={step.n} data-reveal className="relative grid gap-8 pl-14 lg:grid-cols-2 lg:gap-16 lg:pl-0">
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-1 flex h-10 w-10 items-center justify-center rounded-full border border-line bg-paper font-display text-base font-semibold text-accent lg:left-1/2 lg:-translate-x-1/2"
                >
                  {step.n}
                </span>
                <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                  <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-muted">{step.when}</p>
                  <h3 className="mt-3 font-display text-3xl font-medium leading-tight text-ink sm:text-4xl">
                    {step.title}
                  </h3>
                  <p className="mt-4 max-w-lg text-[17px] leading-relaxed text-ink-soft">{step.body}</p>
                </div>
                <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                  <img
                    src={step.img}
                    alt={step.alt}
                    loading="lazy"
                    width={1200}
                    height={800}
                    className="aspect-[4/3] w-full rounded-2xl object-cover shadow-sm"
                  />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
