import { useState } from "react";
import { HERO_AFTER, HERO_BEFORE } from "../data";
import ResponsiveImage from "./ResponsiveImage";

/**
 * §6 Proof — before/after slider, kept from v1 (range input, keyboard
 * accessible), but the images are now TWO REAL PHOTOGRAPHS instead of one
 * photo colour-graded down (plan §5.3 §6).
 *
 * Deviation note: Phase 0 produced only one before/after pair (the hero
 * pair), so this section reuses it rather than inventing a second pair.
 * The copy labels it illustrative — two cabins in the same valley style —
 * and the job stats below are footnoted as demo figures.
 */
export default function BeforeAfter() {
  const [pos, setPos] = useState(50);

  return (
    <section id="work" className="scroll-mt-20 border-t border-hairline bg-white/50">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-16 lg:py-40">
        <div data-reveal className="max-w-2xl">
          <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-accent">Proof</p>
          <h2 className="mt-4 font-display text-section font-medium leading-[1.0] tracking-[-0.015em] text-ink">
            Drag the line. That is the <em className="italic text-accent">whole sales pitch.</em>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-soft">
            Weathered timber against freshly stained timber — the difference
            is not the colour in the can, it is the prep underneath it.
            Drag to compare.
          </p>
          <p className="mt-3 text-sm text-muted">
            Illustrative comparison for this demo: two real cabins in the same
            valley style, one weathered, one freshly stained — not the same house.
          </p>
        </div>

        <div data-reveal className="relative mt-12 overflow-hidden">
          {/* After (freshly stained) — base layer. No parallax here: the two
              layers of a comparison must move together, or they misalign. */}
          <ResponsiveImage
            set={HERO_AFTER}
            alt="Log cabin with warm, freshly stained timber in an alpine valley"
            sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) calc(100vw - 64px), (max-width: 1440px) calc(100vw - 128px), 1312px"
            className="aspect-[16/10] w-full object-cover sm:aspect-[21/10]"
          />
          {/* Before (weathered) — clipped overlay */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
          >
            <ResponsiveImage
              set={HERO_BEFORE}
              alt=""
              sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) calc(100vw - 64px), (max-width: 1440px) calc(100vw - 128px), 1312px"
              className="aspect-[16/10] h-full w-full object-cover sm:aspect-[21/10]"
            />
          </div>
          {/* Divider line */}
          <div
            aria-hidden="true"
            className="absolute inset-y-0 w-[3px] bg-white shadow-[0_0_12px_rgba(0,0,0,0.5)]"
            style={{ left: `calc(${pos}% - 1px)` }}
          />
          <span className="absolute left-4 top-4 rounded-full bg-black/55 px-3.5 py-1.5 text-[13px] font-semibold text-white backdrop-blur-sm">
            Before — weathered
          </span>
          <span className="absolute right-4 top-4 rounded-full bg-black/55 px-3.5 py-1.5 text-[13px] font-semibold text-white backdrop-blur-sm">
            After — freshly stained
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
            className="ba-range absolute inset-0 h-full w-full opacity-0"
            aria-label="Before and after comparison slider"
          />
          <div
            aria-hidden="true"
            className="ba-knob pointer-events-none absolute top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[3px] border-white bg-accent text-lg font-bold text-white shadow-lg"
            style={{ left: `${pos}%` }}
          >
            ↔
          </div>
        </div>

        <dl data-reveal className="mt-10 grid gap-6 border-t border-hairline pt-8 sm:grid-cols-3 sm:gap-10">
          <div>
            <dt className="text-[12px] font-medium uppercase tracking-[0.14em] text-muted">Stripped to bare wood</dt>
            <dd className="mt-2 font-display text-[32px] font-medium leading-none text-ink">100%</dd>
            <dd className="mt-1 text-sm text-muted">media-blasted, no stain over failing stain</dd>
          </div>
          <div>
            <dt className="text-[12px] font-medium uppercase tracking-[0.14em] text-muted">Days on site</dt>
            <dd className="mt-2 font-display text-[32px] font-medium leading-none text-ink">14</dd>
            <dd className="mt-1 text-sm text-muted">crew of four, May 2025</dd>
          </div>
          <div>
            <dt className="text-[12px] font-medium uppercase tracking-[0.14em] text-muted">Re-stain due</dt>
            <dd className="mt-2 font-display text-[32px] font-medium leading-none text-ink">2031</dd>
            <dd className="mt-1 text-sm text-muted">we book the next cycle, you do not have to remember</dd>
          </div>
        </dl>
        <p data-reveal className="mt-6 text-[13px] text-muted">
          Demo figures for a fictional company.
        </p>
      </div>
    </section>
  );
}
