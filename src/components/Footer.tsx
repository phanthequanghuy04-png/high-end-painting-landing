import { AREAS, PHONE_DISPLAY, PHONE_HREF } from "../data";

/**
 * Footer (§9): a panel, not a plain strip — dark #1C1A16 ground, 1px
 * terracotta border, 12px cut corner, three zones (navigation / contact +
 * hours / the eight towns), then the demo copyright line + a link to the
 * project repo. All links are in-page anchors or the real repo URL —
 * no dead links (the landonorris 404 lesson, plan §2.11).
 */
export default function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto max-w-[1440px] px-5 pb-12 pt-16 sm:px-8 lg:px-16 lg:pt-24">
        <div className="cut-corner border border-accent/70 bg-[#1C1A16] p-8 sm:p-10 lg:p-12">
          <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
            <div>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-white">Alpine Coat</h2>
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
              <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-white/50">Explore</p>
              <ul className="mt-4 space-y-2.5 text-[15px] font-medium text-white/70">
                <li><a className="transition-colors hover:text-white" href="#services">Services</a></li>
                <li><a className="transition-colors hover:text-white" href="#process">Process</a></li>
                <li><a className="transition-colors hover:text-white" href="#work">Before &amp; after</a></li>
                <li><a className="transition-colors hover:text-white" href="#areas">Areas served</a></li>
                <li><a className="transition-colors hover:text-white" href="#quote">Get a quote</a></li>
              </ul>
            </nav>
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-white/50">Visit or call</p>
              <address className="mt-4 space-y-2.5 text-[15px] leading-relaxed not-italic text-white/70">
                <p>400 E Hopkins Ave<br />Aspen, CO 81611</p>
                <p>
                  <a className="font-semibold text-white transition-colors hover:text-white/80" href={PHONE_HREF}>
                    {PHONE_DISPLAY}
                  </a>
                </p>
                <p>Mon–Fri, 7:30–5:00 MT</p>
              </address>
              <p className="mt-5 text-[12px] font-semibold uppercase tracking-[0.12em] text-white/50">Eight towns</p>
              <p className="mt-2 text-[14px] leading-relaxed text-white/70">
                {AREAS.map((a) => a.town).join(" · ")}
              </p>
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-[13px] text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Alpine Coat (demo). All figures, quotes and contact details are fictional.</p>
          <p>
            <a
              className="underline underline-offset-2 transition-colors hover:text-white"
              href="https://github.com/phanthequanghuy04-png/high-end-painting-landing"
              target="_blank"
              rel="noreferrer"
            >
              View the project on GitHub
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
