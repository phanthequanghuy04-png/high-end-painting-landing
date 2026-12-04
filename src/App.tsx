import { useEffect, useRef } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Proof from "./components/Proof";
import Services from "./components/Services";
import Process from "./components/Process";
import BeforeAfter from "./components/BeforeAfter";
import Areas from "./components/Areas";
import Testimonials from "./components/Testimonials";
import QuoteForm from "./components/QuoteForm";
import Footer from "./components/Footer";
import { initMotion } from "./lib/motion";

/**
 * Alpine Coat — fictional premium painting company, Aspen CO.
 * One page, eight chapters: hero → numbers → services → process →
 * before/after → areas → voices → quote. Motion (GSAP + Lenis) is
 * lazy-loaded after mount and skipped entirely for reduced motion.
 *
 * Note on useGSAP: the GSAP/Lenis research recommends @gsap/react, but
 * that package statically imports GSAP core, which would pull ~27 KB
 * gzip into the initial bundle and defeat lazy-loading. This app uses a
 * plain effect + gsap.context instead, with the same cleanup done
 * explicitly (ctx.revert, ticker remove by stored reference,
 * lenis.destroy) — see src/lib/motion.ts.
 */
export default function App() {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cleanup: (() => void) | void;
    let alive = true;
    initMotion().then((c) => {
      if (alive) cleanup = c;
    });
    return () => {
      alive = false;
      if (typeof cleanup === "function") cleanup();
    };
  }, []);

  return (
    <div ref={container} className="min-h-svh bg-paper text-ink">
      <a
        href="#services"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-5 focus:py-2.5 focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>
      <Header />
      <main>
        <Hero />
        <Proof />
        <Services />
        <Process />
        <BeforeAfter />
        <Areas />
        <Testimonials />
        <QuoteForm />
      </main>
      <Footer />
    </div>
  );
}
