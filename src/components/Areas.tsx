import { AREAS } from "../data";
import ResponsiveImage from "./ResponsiveImage";

/**
 * §7 Towns — staggered gallery after the landonorris helmet hall of fame:
 * 4 columns desktop (2 mobile), every second card dropped one step for
 * the stagger, dark cards (#23281F) on paper, town name in Fraunces and
 * the distance / drive time in terracotta. One real photo per town —
 * no photo is used for two towns.
 */
export default function Areas() {
  return (
    <section id="areas" className="scroll-mt-20 overflow-hidden border-t border-hairline bg-paper">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-16 lg:py-40">
        <div data-reveal className="max-w-2xl">
          <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-accent">Eight towns</p>
          <h2 className="mt-4 font-display text-section font-medium leading-[1.0] tracking-[-0.015em] text-ink">
            Eight towns. <em className="italic text-accent">One crew, one standard.</em>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-soft">
            We drive to the job and back the same day — no subcontractors,
            no crews we have never met. If your town is not listed, call
            us: above 7,000 feet, we have probably painted there.
          </p>
        </div>

        <ul className="areas-grid mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {AREAS.map((a, i) => (
            <li
              key={a.town}
              data-reveal
              className={`group ${i % 2 === 1 ? "lg:mt-12" : ""}`}
            >
              <article className="cut-corner overflow-hidden border border-ground-dark bg-ground-dark text-paper transition-colors hover:border-accent">
                <div className="overflow-hidden">
                  <ResponsiveImage
                    set={a.img}
                    alt={a.alt}
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    parallax
                    className="aspect-[3/2] w-full scale-[1.08] object-cover transition-transform duration-700 group-hover:scale-[1.11]"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-2xl font-medium leading-tight text-paper">{a.town}</h3>
                  <p className="mt-1.5 text-[14px] font-semibold text-accent-light">{a.note}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
