import { IMG, PHONE_DISPLAY, PHONE_HREF } from "../data";

/**
 * Footer on ink, continuing the dark quote section (W8 spec C4.4 §9) —
 * no abrupt colour change at the end of the page.
 */
export default function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto max-w-7xl px-5 pb-12 pt-24 sm:px-8">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display text-3xl font-semibold tracking-tight text-white">Alpine Coat</p>
            <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-white/65">
              A fictional premium painting company, built as a portfolio demo.
              Paint that holds up at 8,000 feet — two coats, five-year
              warranty, Aspen, Colorado.
            </p>
            <p className="mt-4 text-[13px] leading-relaxed text-white/50">
              Photography: Unsplash (free licence). Demo built with React,
              Tailwind, GSAP + ScrollTrigger and Lenis.
            </p>
          </div>
          <nav aria-label="Footer">
            <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-white/50">Explore</p>
            <ul className="mt-4 space-y-2.5 text-[15px] font-medium text-white/70">
              <li><a className="transition-colors hover:text-white" href="#services">Services</a></li>
              <li><a className="transition-colors hover:text-white" href="#process">Process</a></li>
              <li><a className="transition-colors hover:text-white" href="#work">Before &amp; after</a></li>
              <li><a className="transition-colors hover:text-white" href="#areas">Areas served</a></li>
              <li><a className="transition-colors hover:text-white" href="#quote">Get a quote</a></li>
            </ul>
          </nav>
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-white/50">Visit or call</p>
            <address className="mt-4 space-y-2.5 text-[15px] leading-relaxed not-italic text-white/70">
              <p>400 E Hopkins Ave<br />Aspen, CO 81611</p>
              <p>
                <a className="font-semibold text-white transition-colors hover:text-white/80" href={PHONE_HREF}>
                  {PHONE_DISPLAY}
                </a>
              </p>
              <p>Mon–Fri, 7:30–5:00 MT</p>
            </address>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-[13px] text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Alpine Coat (demo). All figures, quotes and contact details are fictional.</p>
          <p>
            Hero photo:{" "}
            <a
              className="underline underline-offset-2 transition-colors hover:text-white"
              href={IMG.hero}
              target="_blank"
              rel="noreferrer"
            >
              Unsplash
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
