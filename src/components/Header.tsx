export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/70 bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="flex items-baseline gap-2" aria-label="Alpine Coat — back to top">
          <span className="font-display text-[26px] font-semibold tracking-tight text-ink">
            Alpine&nbsp;Coat
          </span>
          <span className="hidden text-[11px] font-semibold uppercase tracking-[0.18em] text-muted sm:inline">
            Aspen · Est. 2014
          </span>
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-8 text-[15px] font-medium text-ink-soft md:flex">
          <a className="transition-colors hover:text-accent" href="#services">Services</a>
          <a className="transition-colors hover:text-accent" href="#process">Process</a>
          <a className="transition-colors hover:text-accent" href="#work">Before &amp; after</a>
          <a className="transition-colors hover:text-accent" href="#areas">Areas</a>
        </nav>
        <div className="flex items-center gap-3">
          <a
            href="#quote"
            className="rounded-[2px] bg-accent px-6 py-3 text-[13px] font-semibold uppercase tracking-[0.12em] text-white transition-all hover:-translate-y-0.5 hover:bg-accent-deep"
          >
            Get a quote
          </a>
        </div>
      </div>
    </header>
  );
}
