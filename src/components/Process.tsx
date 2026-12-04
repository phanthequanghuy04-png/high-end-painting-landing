import { PROCESS, srcSet } from "../data";

export default function Process() {
  return (
    <section id="process" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-40">
        <div data-reveal className="max-w-2xl">
          <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-accent">The process</p>
          <h2 className="mt-4 font-display text-[40px] font-medium leading-[1.0] tracking-[-0.015em] text-ink lg:text-[56px]">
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
                  <h3 className="mt-3 font-display text-[28px] font-medium leading-[1.1] tracking-[-0.01em] text-ink lg:text-[32px]">
                    {step.title}
                  </h3>
                  <p className="mt-4 max-w-lg text-[17px] leading-relaxed text-ink-soft">{step.body}</p>
                </div>
                <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                  <img
                    src={step.img}
                    srcSet={srcSet(step.photo, [600, 900, 1200])}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    alt={step.alt}
                    loading="lazy"
                    width={1200}
                    height={800}
                    className="aspect-[4/3] w-full rounded-[2px] object-cover "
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
