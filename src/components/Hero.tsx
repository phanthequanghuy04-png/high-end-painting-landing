import { useCallback, useEffect, useRef, useState } from "react";
import { HERO_AFTER, HERO_BEFORE } from "../data";
import ResponsiveImage from "./ResponsiveImage";
import Contour from "./Contour";

function KineticLine({ words }: { words: { t: string; accent?: boolean }[] }) {
  return (
    <span className="block">
      {words.map((w, i) => (
        <span key={i} className="word-mask">
          <span className={`hero-word ${w.accent ? "italic text-accent-light" : ""}`}>
            {w.t}&nbsp;
          </span>
        </span>
      ))}
    </span>
  );
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

/**
 * Hero (§1): "drag to paint". Two real photos stacked — BEFORE (weathered
 * cabin) clipped to the left of the divider, AFTER (freshly stained) full
 * underneath — with a roller handle between them.
 *
 * Drag (plan §5.4): pointer events on the handle only. While dragging,
 * the clip-path inset is updated via rAF — direct DOM writes, no React
 * re-render per frame — and synced back to state on release. The handle
 * has touch-action:none so a finger on it drags instead of scrolling;
 * the rest of the hero scrolls normally (the landonorris TAP TO LOCK
 * problem, solved the cheap way). Mouse users can also press anywhere
 * on the photo to jump + drag; touch on the photo just scrolls.
 *
 * Keyboard: the handle is a slider (arrows ±4, PageUp/Down ±10, Home/End)
 * and the Before / Split / After buttons work everywhere.
 *
 * Reduced motion: no drag, no animation — static 50/50 with the buttons
 * as the only way to switch sides (plan §5.4, mandatory).
 *
 * The pair is ILLUSTRATIVE (two different cabins, same valley style —
 * see public/images/IMAGES.md) and the copy says so.
 *
 * No gradient anywhere (plan §2.4): legibility comes from a solid
 * translucent band behind the copy, hard-edged like the reference site.
 */
export default function Hero() {
  const reduced = useReducedMotion();
  const [pos, setPos] = useState(50);
  const posRef = useRef(50);
  const mediaRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);
  const knobRef = useRef<HTMLDivElement>(null);
  const pendingXRef = useRef<number | null>(null);
  const rafRef = useRef(0);
  const [dragging, setDragging] = useState(false);

  /** Write the position straight to the DOM (rAF path, no re-render). */
  const applyPos = useCallback((p: number) => {
    const clamped = Math.min(100, Math.max(0, p));
    posRef.current = clamped;
    if (overlayRef.current) {
      overlayRef.current.style.clipPath = `inset(0 ${100 - clamped}% 0 0)`;
    }
    if (dividerRef.current) dividerRef.current.style.left = `${clamped}%`;
    // Knob stays fully on-screen at the extremes (divider keeps exact pos).
    if (knobRef.current) {
      knobRef.current.style.left = `clamp(24px, ${clamped}%, calc(100% - 24px))`;
    }
  }, []);

  /** Discrete change (buttons / keyboard): update DOM now + React state. */
  const setPosBoth = useCallback(
    (p: number) => {
      applyPos(p);
      setPos(posRef.current);
    },
    [applyPos],
  );

  const posFromClientX = useCallback((clientX: number) => {
    const rect = mediaRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return posRef.current;
    return ((clientX - rect.left) / rect.width) * 100;
  }, []);

  const scheduleApply = useCallback(() => {
    if (rafRef.current) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = 0;
      if (pendingXRef.current !== null) {
        applyPos(posFromClientX(pendingXRef.current));
      }
    });
  }, [applyPos, posFromClientX]);

  // Window-level move/up so a fast drag outside the handle still tracks.
  // Listeners exist only while dragging; release syncs React state once.
  useEffect(() => {
    if (!dragging) return;
    const onMove = (e: PointerEvent) => {
      pendingXRef.current = e.clientX;
      scheduleApply();
    };
    const onUp = () => {
      pendingXRef.current = null;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
      setDragging(false);
      setPos(posRef.current); // sync React state once, at release
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, [dragging, scheduleApply]);

  const startDrag = (e: React.PointerEvent, jumpTo?: number) => {
    if (reduced) return;
    e.preventDefault();
    if (jumpTo !== undefined) applyPos(jumpTo);
    setDragging(true);
  };

  const onKnobKeyDown = (e: React.KeyboardEvent) => {
    const step =
      e.key === "PageUp" || e.key === "PageDown" ? 10 : 4;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPosBoth(posRef.current - step);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setPosBoth(posRef.current + step);
    } else if (e.key === "PageUp") {
      e.preventDefault();
      setPosBoth(posRef.current + step);
    } else if (e.key === "PageDown") {
      e.preventDefault();
      setPosBoth(posRef.current - step);
    } else if (e.key === "Home") {
      e.preventDefault();
      setPosBoth(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setPosBoth(100);
    }
  };

  return (
    <section id="top" className="hero relative flex min-h-svh flex-col justify-end overflow-hidden pt-[72px]">
      {/* Comparison media — AFTER is the base layer, BEFORE is clipped over it */}
      <div
        ref={mediaRef}
        className="hero-media absolute inset-x-0 -inset-y-[5%]"
        onPointerDown={(e) => {
          // Mouse only: press anywhere on the photo to jump + drag.
          // Touch/pen on the photo must keep scrolling the page.
          if (e.pointerType === "mouse" && !reduced) startDrag(e, posFromClientX(e.clientX));
        }}
      >
        <div className="absolute inset-0">
          <ResponsiveImage
            set={HERO_AFTER}
            alt="Log cabin with warm, freshly stained timber in an alpine valley"
            sizes="100vw"
            loading="eager"
            fetchPriority="high"
            className="hero-img h-full w-full object-cover"
          />
        </div>
        <div
          ref={overlayRef}
          aria-hidden="true"
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        >
          <ResponsiveImage
            set={HERO_BEFORE}
            alt=""
            sizes="100vw"
            loading="eager"
            className="h-full w-full object-cover"
          />
        </div>

        {/* Contour motif, faint over the photo */}
        <Contour className="contour-drift pointer-events-none absolute inset-0 h-full w-full text-contour-light opacity-40" />

        {/* Darken overlay: 0 → 0.35 as the hero shrinks into a card (Phase 3) */}
        <div aria-hidden="true" className="hero-darken pointer-events-none absolute inset-0 bg-black opacity-0" />

        {/* Divider + roller handle. The divider stays inside the media
            (it is pointer-events-none and belongs behind the copy band);
            the KNOB is a direct child of the section, after the copy band,
            so the headline layer can never cover it — the knob must be
            draggable at every viewport height (post-verification fix). */}
        <div
          ref={dividerRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-[3px] -translate-x-1/2 bg-white shadow-[0_0_12px_rgba(0,0,0,0.5)]"
          style={{ left: `${pos}%` }}
        />

      </div>

      {/* Before/After labels — section-level so they sit below the fixed header.
          pointer-events-none: a drag starting on a pill must reach the media. */}
      <span className="pointer-events-none absolute left-4 top-[88px] rounded-full bg-black/55 px-3.5 py-1.5 text-[13px] font-semibold text-white backdrop-blur-sm">
        Before — weathered
      </span>
      <span className="pointer-events-none absolute right-4 top-[88px] rounded-full bg-black/55 px-3.5 py-1.5 text-[13px] font-semibold text-white backdrop-blur-sm">
        After — freshly stained
      </span>

      {/* Copy band: solid translucent black, hard edge — no gradient.
          pointer-events-none (round-2 fix): the band must never swallow the
          drag — pointerdown anywhere on the hero has to reach the media
          layer underneath, so a drag starting ON the headline still moves
          the slider. Only genuinely interactive children opt back in
          (buttons, links) via pointer-events-auto. */}
      <div className="pointer-events-none relative bg-black/55 backdrop-blur-sm">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8 px-5 py-10 sm:px-8 lg:flex-row lg:items-end lg:justify-between lg:px-16 lg:py-14">
          <div className="max-w-3xl">
            <p className="hero-fade text-[12px] font-semibold uppercase tracking-[0.12em] text-white/80">
              Aspen · Vail · Telluride — Painting mountain homes since 2014
            </p>
            <h1 className="mt-4 select-none font-display text-display font-medium leading-[0.95] tracking-[-0.02em] text-white">
              <KineticLine words={[{ t: "Paint" }, { t: "that" }]} />
              <KineticLine words={[{ t: "holds", accent: true }, { t: "up", accent: true }, { t: "at" }, { t: "8,000" }]} />
              <KineticLine words={[{ t: "feet." }]} />
            </h1>
            <p className="hero-fade mt-6 max-w-xl text-lg leading-relaxed text-white/90">
              Two coats minimum · Five-year warranty · 40–60 homes a year
            </p>
            <p className="hero-fade mt-3 text-[13px] leading-relaxed text-white/60">
              Illustrative before / after — two cabins in the same valley style, not the same house.
            </p>
            <div className="hero-fade pointer-events-auto mt-6 flex flex-wrap items-center gap-2" role="group" aria-label="Compare before and after">
              <button
                type="button"
                onClick={() => setPosBoth(0)}
                className="rounded-full border border-white/40 px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:border-white hover:bg-white/10"
              >
                Before
              </button>
              <button
                type="button"
                onClick={() => setPosBoth(50)}
                className="rounded-full border border-white/40 px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:border-white hover:bg-white/10"
              >
                Split
              </button>
              <button
                type="button"
                onClick={() => setPosBoth(100)}
                className="rounded-full border border-white/40 px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:border-white hover:bg-white/10"
              >
                After
              </button>
              <span className="ml-2 hidden text-[13px] text-white/60 sm:inline">
                {reduced ? "Use the buttons to compare." : "Drag the roller, or use the buttons."}
              </span>
            </div>
          </div>

          {/* Next availability card (plan §2.8: the "Next Race" card) */}
          <aside className="hero-fade cut-corner w-full max-w-xs shrink-0 border border-hairline bg-paper p-5 text-ink lg:mb-1">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-accent">Next availability</p>
            <h2 className="mt-2 font-display text-xl font-medium leading-snug">
              Booking May–October · 3 June slots left
            </h2>
            <p className="mt-2 text-[13px] leading-relaxed text-muted">
              Demo — fictional availability. A real crew list would show the next open week here.
            </p>
            <a href="#quote" className="pointer-events-auto mt-4 inline-flex items-center gap-2 text-[14px] font-semibold text-ink transition-colors hover:text-accent">
              Hold a June slot <span aria-hidden="true">→</span>
            </a>
          </aside>
        </div>

        <div className="relative mx-auto w-full max-w-[1440px] px-5 pb-5 sm:px-8 lg:px-16">
          <a
            href="#promise"
            className="scroll-cue pointer-events-auto group inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.12em] text-white/80 transition-colors hover:text-white"
            aria-label="Scroll down to the promise"
          >
            Scroll
            <span aria-hidden="true" className="transition-transform group-hover:translate-y-0.5">↓</span>
          </a>
        </div>
      </div>

      {/* Roller handle — section-level, after the copy band, so it paints
          above the headline layer and stays draggable at any height.
          Same vertical centre as the media (its -5% inset is symmetric). */}
      <div
        ref={knobRef}
        role="slider"
        tabIndex={reduced ? -1 : 0}
        aria-label="Before and after comparison"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pos)}
        aria-valuetext={`${Math.round(pos)} percent before, ${Math.round(100 - pos)} percent after`}
        aria-disabled={reduced || undefined}
        onPointerDown={(e) => {
          e.stopPropagation();
          startDrag(e);
        }}
        onKeyDown={onKnobKeyDown}
        className="hero-knob absolute top-1/2 z-10 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize touch-none items-center justify-center rounded-full border-[3px] border-white bg-accent text-white shadow-lg"
        style={{ left: `clamp(24px, ${pos}%, calc(100% - 24px))` }}
      >
        <span aria-hidden="true" className="text-lg font-bold leading-none">↔</span>
      </div>
    </section>
  );
}
