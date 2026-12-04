import { useState } from "react";
import { IMG, PHOTO, srcSet } from "../data";

/**
 * Before/after comparison. The "before" is the SAME photo, colour-graded
 * down with CSS — an honest illustrative comparison for a demo, labelled
 * as such. It never pretends two different houses are one job.
 */
export default function BeforeAfter() {
  const [pos, setPos] = useState(50);

  return (
    <section id="work" className="scroll-mt-20 border-t border-line bg-white/50">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-40">
        <div data-reveal className="max-w-2xl">
          <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-accent">Proof</p>
          <h2 className="mt-4 font-display text-[40px] font-medium leading-[1.0] tracking-[-0.015em] text-ink lg:text-[56px]">
            Drag the line. That is the whole sales pitch.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-soft">
            A 1998 cedar home in Snowmass Village — stripped to bare wood,
            re-primed, two coats of solid stain, 2025. Drag to compare the
            weathered finish with the finished one.
          </p>
          <p className="mt-3 text-sm text-muted">
            Illustrative comparison for this demo: the same photograph, with
            the “before” side colour-graded to show the weathered finish.
          </p>
        </div>

        <div data-reveal className="relative mt-12 overflow-hidden rounded-[2px]">
          {/* After (full colour) — base layer */}
          <img
            src={IMG.exterior}
            srcSet={srcSet(PHOTO.exterior, [800, 1200, 1600])}
            sizes="100vw"
            alt="Finished exterior: modern home with white stucco and fresh cedar timber cladding"
            loading="lazy"
            width={1200}
            height={800}
            className="aspect-[16/10] w-full object-cover sm:aspect-[21/10]"
          />
          {/* Before (graded) — clipped overlay */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
          >
            <img
              src={IMG.exterior}
              srcSet={srcSet(PHOTO.exterior, [800, 1200, 1600])}
              sizes="100vw"
              alt=""
              loading="lazy"
              width={1200}
              height={800}
              className="ba-before aspect-[16/10] h-full w-full object-cover sm:aspect-[21/10]"
            />
          </div>
          {/* Divider line */}
          <div
            aria-hidden="true"
            className="absolute inset-y-0 w-[3px] bg-white shadow-[0_0_12px_rgba(0,0,0,0.5)]"
            style={{ left: `calc(${pos}% - 1px)` }}
          />
          <span className="absolute left-4 top-4 rounded-full bg-black/55 px-3.5 py-1.5 text-[13px] font-semibold text-white backdrop-blur-sm">
            Before — weathered, 2024
          </span>
          <span className="absolute right-4 top-4 rounded-full bg-black/55 px-3.5 py-1.5 text-[13px] font-semibold text-white backdrop-blur-sm">
            After — finished, 2025
          </span>
          <label className="sr-only" htmlFor="ba-slider">
            Compare before and after — drag to reveal the finished paintwork
          </label>
          <input
            id="ba-slider"
            type="range"
            min={0}
            max={100}
            value={pos}
            onChange={(e) => setPos(Number(e.target.value))}
            className="ba-range peer absolute inset-0 h-full w-full opacity-0"
            aria-label="Before and after comparison slider"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[3px] border-white bg-accent text-lg font-bold text-white shadow-lg peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-4 peer-focus-visible:outline-accent"
            style={{ left: `${pos}%` }}
          >
            ↔
          </div>
        </div>

        <dl data-reveal className="mt-10 grid gap-6 border-t border-line pt-8 sm:grid-cols-3 sm:gap-10">
          <div>
            <dt className="text-[13px] font-medium uppercase tracking-[0.14em] text-muted">Stripped to bare wood</dt>
            <dd className="mt-2 font-display text-[32px] font-medium leading-none text-ink">100%</dd>
            <dd className="mt-1 text-sm text-muted">media-blasted, no stain over failing stain</dd>
          </div>
          <div>
            <dt className="text-[13px] font-medium uppercase tracking-[0.14em] text-muted">Days on site</dt>
            <dd className="mt-2 font-display text-[32px] font-medium leading-none text-ink">14</dd>
            <dd className="mt-1 text-sm text-muted">crew of four, May 2025</dd>
          </div>
          <div>
            <dt className="text-[13px] font-medium uppercase tracking-[0.14em] text-muted">Re-stain due</dt>
            <dd className="mt-2 font-display text-[32px] font-medium leading-none text-ink">2031</dd>
            <dd className="mt-1 text-sm text-muted">we book the next cycle, you do not have to remember</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
