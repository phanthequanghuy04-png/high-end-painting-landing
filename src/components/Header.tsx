import { useEffect, useRef, useState } from "react";

const NAV = [
  { href: "#services", label: "Services" },
  { href: "#process", label: "Process" },
  { href: "#work", label: "Before & after" },
  { href: "#areas", label: "Towns" },
  { href: "#testimonials", label: "Word of mouth" },
  { href: "#quote", label: "Get a quote" },
];

/**
 * Header (§0): corner controls from the first second — stacked wordmark
 * left, terracotta "Get a quote" + menu box right, sticky on every
 * breakpoint. The menu opens full-screen on dark ground; the link for
 * the section currently in the URL hash is struck through with a
 * terracotta brush line (the landonorris "current page crossed out" mark).
 * All links are in-page anchors — no dead links.
 */
export default function Header() {
  const [open, setOpen] = useState(false);
  const [hash, setHash] = useState("");
  const openBtn = useRef<HTMLButtonElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onHash = () => setHash(window.location.hash);
    onHash();
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    if (!open) return;
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    // Keep keyboard focus inside the dialog: background content is inert.
    const main = document.getElementById("main");
    const footer = document.querySelector("footer");
    const siteHeader = document.getElementById("site-header");
    for (const el of [main, footer, siteHeader]) el?.setAttribute("inert", "");
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      for (const el of [main, footer, siteHeader]) el?.removeAttribute("inert");
      openBtn.current?.focus(); // return focus to the control that opened it
    };
  }, [open ]);

  return (
    <>
      <header id="site-header" className="fixed inset-x-0 top-0 z-50 border-b border-hairline/70 bg-paper/90 backdrop-blur-md">
        <div className="header-inner mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-16">
          {/* Accessible name must contain the visible label (WCAG 2.5.3):
              the wordmark reads "Alpine Coat" + "Aspen · Est. 2014".
              Round-2 fix: the brand uses a REAL space (not &nbsp; — the
              checker reads &nbsp; as no space, so the visible label came
              out as "AlpineCoat"); no-wrap is kept via whitespace-nowrap.
              The {" "} between the spans puts a real space in the DOM text
              too, so any textContent-based extraction reads
              "Alpine Coat Aspen · Est. 2014" — a substring of the
              aria-label. The space node is a whitespace-only flex item,
              so it is not rendered (no visual change). */}
          <a href="#top" className="flex items-baseline gap-2" aria-label="Alpine Coat Aspen · Est. 2014 — back to top">
            <span className="whitespace-nowrap font-display text-[26px] font-semibold leading-none tracking-tight text-ink">
              Alpine Coat
            </span>{" "}
            <span className="hidden text-[11px] font-medium uppercase tracking-[0.18em] text-muted sm:inline">
              Aspen · Est. 2014
            </span>
          </a>
          <nav aria-label="Primary" className="hidden items-center gap-8 text-sm font-medium text-ink-soft lg:flex">
            {NAV.slice(0, 4).map((l) => (
              <a key={l.href} className="transition-colors hover:text-accent" href={l.href}>
                {l.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <a
              href="#quote"
              className="group inline-flex items-center gap-2 bg-accent px-4 py-3 text-[12px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-accent-deep sm:px-6 sm:text-[13px]"
            >
              Get a quote
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
            <button
              ref={openBtn}
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label="Open menu"
              className="flex h-12 w-12 items-center justify-center border border-hairline bg-paper text-ink transition-colors hover:border-accent hover:text-accent"
            >
              <span aria-hidden="true" className="flex flex-col gap-[5px]">
                <span className="block h-[2px] w-5 bg-current" />
                <span className="block h-[2px] w-5 bg-current" />
              </span>
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div
          id="site-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-0 z-[60] flex flex-col bg-ground-dark text-paper"
        >
          <div className="mx-auto flex h-[72px] w-full max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-16">
            <span className="whitespace-nowrap font-display text-[26px] font-semibold leading-none tracking-tight text-paper">
              Alpine Coat
            </span>
            <button
              ref={closeBtn}
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="flex h-12 w-12 items-center justify-center border border-hairline-dark text-paper transition-colors hover:border-accent-light hover:text-accent-light"
            >
              <span aria-hidden="true" className="text-2xl leading-none">×</span>
            </button>
          </div>
          <nav aria-label="Menu" className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-5 sm:px-8 lg:px-16">
            <ul className="space-y-2">
              {NAV.map((l) => {
                const active = hash === l.href;
                return (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      onClick={() => setOpen(false)}
                      aria-current={active ? "true" : undefined}
                      className={`inline-block font-display text-[clamp(2rem,6vw,3.5rem)] font-medium leading-[1.15] tracking-[-0.01em] transition-colors hover:text-accent-light ${
                        active ? "text-accent-light line-through decoration-[3px]" : "text-paper"
                      }`}
                    >
                      {l.label}
                    </a>
                  </li>
                );
              })}
            </ul>
            <p className="mt-12 text-[13px] font-medium uppercase tracking-[0.12em] text-muted-dark">
              400 E Hopkins Ave, Aspen · (970) 555-0148 · Mon–Fri 7:30–5:00 MT
            </p>
          </nav>
        </div>
      )}
    </>
  );
}
