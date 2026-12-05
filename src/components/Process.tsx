import { PROCESS } from "../data";
import ResponsiveImage from "./ResponsiveImage";
import Contour from "./Contour";

export default function Process() {
  return (
    <section id="process" className="relative scroll-mt-20 overflow-hidden border-t border-hairline-dark bg-ground-dark text-paper">
      <Contour className="contour-drift pointer-events-none absolute inset-0 h-full w-full text-contour-dark opacity-60" />
      <div className="relative mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-16 lg:py-40">
        <div data-reveal className="max-w-2xl">
          <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-accent-light">The process</p>
          <h2 className="mt-4 font-display text-section font-medium leading-[1.0] tracking-[-0.015em] text-paper">
            A house, told in <em className="italic text-accent-light">four chapters.</em>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-paper/80">
            The same four steps on every job, whether it is a one-bedroom
            condo in Aspen or a 6,000 sq ft log home in Telluride. Skip one
            and the paint tells on you within two winters.
          </p>
        </div>

        <div className="process-list relative mt-16 lg:mt-20">
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-[19px] top-0 w-px bg-hairline-dark lg:left-1/2"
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
                  className="absolute left-0 top-1 flex h-10 w-10 items-center justify-center rounded-full border border-hairline-dark bg-ground-dark font-display text-base font-semibold text-accent-light lg:left-1/2 lg:-translate-x-1/2"
                >
                  {step.n}
                </span>
                <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-muted-dark">{step.when}</p>
                  <h3 className="mt-3 font-display text-[28px] font-medium leading-[1.1] tracking-[-0.01em] text-paper lg:text-[32px]">
                    {step.title}
                  </h3>
                  <p className="mt-4 max-w-lg text-[17px] leading-relaxed text-paper/80">{step.body}</p>
                </div>
                <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                  <ResponsiveImage
                    set={step.img}
                    alt={step.alt}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    parallax
                    className="aspect-[4/3] w-full scale-[1.08] object-cover"
                  />
                </div>
              </li>
            ))}
          </ol>
        </div>
        <p data-reveal className="mt-16 max-w-xl text-lg leading-relaxed text-paper/80 lg:mt-24">
          That is the whole job. No step is optional, and no step is rushed —{" "}
          <a href="#quote" className="font-semibold text-paper underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-accent-light">
            ask us to walk your house
          </a>
          .
        </p>
      </div>
    </section>
  );
}
