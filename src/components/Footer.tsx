import { IMG, PHONE_DISPLAY, PHONE_HREF } from "../data";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-paper">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display text-3xl font-semibold tracking-tight text-ink">Alpine Coat</p>
            <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-muted">
              A fictional premium painting company, built as a portfolio demo.
              Paint that holds up at 8,000 feet — two coats, five-year
              warranty, Aspen, Colorado.
            </p>
            <p className="mt-4 text-[13px] leading-relaxed text-muted">
              Photography: Unsplash (free licence). Demo built with React,
              Tailwind, GSAP + ScrollTrigger and Lenis.
            </p>
          </div>
          <nav aria-label="Footer">
            <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-muted">Explore</p>
            <ul className="mt-4 space-y-2.5 text-[15px] font-medium text-ink-soft">
              <li><a className="transition-colors hover:text-accent" href="#services">Services</a></li>
              <li><a className="transition-colors hover:text-accent" href="#process">Process</a></li>
              <li><a className="transition-colors hover:text-accent" href="#work">Before &amp; after</a></li>
              <li><a className="transition-colors hover:text-accent" href="#areas">Areas served</a></li>
              <li><a className="transition-colors hover:text-accent" href="#quote">Get a quote</a></li>
            </ul>
          </nav>
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-muted">Visit or call</p>
            <address className="mt-4 space-y-2.5 text-[15px] leading-relaxed not-italic text-ink-soft">
              <p>400 E Hopkins Ave<br />Aspen, CO 81611</p>
              <p>
                <a className="font-semibold text-ink transition-colors hover:text-accent" href={PHONE_HREF}>
                  {PHONE_DISPLAY}
                </a>
              </p>
              <p>Mon–Fri, 7:30–5:00 MT</p>
            </address>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-[13px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Alpine Coat (demo). All figures, quotes and contact details are fictional.</p>
          <p>
            Hero photo:{" "}
            <a
              className="underline underline-offset-2 transition-colors hover:text-accent"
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
