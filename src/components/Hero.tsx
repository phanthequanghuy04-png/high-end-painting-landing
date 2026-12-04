import { IMG } from "../data";

function KineticLine({ words }: { words: string[] }) {
  return (
    <span className="block">
      {words.map((w, i) => (
        <span key={i} className="word-mask">
          <span className="hero-word">{w}&nbsp;</span>
        </span>
      ))}
    </span>
  );
}

/**
 * Hero, rebuilt to the 9/10-site formula (phan-tich-10-site §3.2):
 * one full-bleed real photo, one big line (7 words), one short sub-line,
 * ONE button, a scroll hint. No second CTA, no paragraph, no slider.
 */
export default function Hero() {
  return (
    <section id="top" className="hero relative flex min-h-svh flex-col justify-end overflow-hidden pt-[72px]">
      {/* Full-bleed photo — 120% tall so the scrubbed parallax never shows a gap */}
      <div className="absolute inset-x-0 -inset-y-[10%]">
        <img
          className="hero-img h-full w-full object-cover"
          src={IMG.hero}
          alt="Modern mountain home with dark timber cladding, lit from within at dusk"
          fetchPriority="high"
          width={1800}
          height={1200}
        />
      </div>
      {/* Scrim: legibility for the white type, nothing else */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/10"
      />
      <div className="relative mx-auto w-full max-w-7xl px-5 pb-14 sm:px-8 sm:pb-20">
        <p className="hero-fade text-[12px] font-semibold uppercase tracking-[0.22em] text-white/80">
          Aspen · Vail · Telluride — Painting mountain homes since 2014
        </p>
        <h1 className="mt-5 font-display text-[clamp(2.9rem,9vw,7rem)] font-medium leading-[1.02] tracking-[-0.02em] text-white">
          <KineticLine words={["Paint", "that", "holds"]} />
          <KineticLine words={["up", "at", "8,000"]} />
          <KineticLine words={["feet."]} />
        </h1>
        <p className="hero-fade mt-6 max-w-xl text-lg leading-relaxed text-white/90">
          Two coats minimum · Five-year warranty · 40–60 homes a year
        </p>
        <div className="hero-fade mt-8 flex items-center gap-6">
          <a
            href="#quote"
            className="rounded-full bg-accent px-7 py-3.5 text-base font-semibold text-white shadow-lg transition-all hover:bg-accent-deep"
          >
            Get a written quote
          </a>
          <a
            href="#proof"
            className="group flex items-center gap-2 text-[15px] font-semibold text-white/90 transition-colors hover:text-white"
            aria-label="Scroll down to see the numbers"
          >
            Scroll
            <span aria-hidden="true" className="transition-transform group-hover:translate-y-0.5">↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}
