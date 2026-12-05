import { useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Manifesto from "./components/Manifesto";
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
 * Rebuild v2 (plan §5.3): ten sections in story order — hero (drag to
 * paint) → manifesto (dark) → stats → services → process (dark) →
 * before/after proof → eight towns → testimonials → quote + footer panel.
 * Motion (GSAP + Lenis) is lazy-loaded after mount and skipped entirely
 * for reduced motion.
 *
 * Note on useGSAP: the GSAP/Lenis research recommends @gsap/react, but
 * that package statically imports GSAP core, which would pull ~27 KB
 * gzip into the initial bundle and defeat lazy-loading. This app uses a
 * plain effect + gsap.context instead, with the same cleanup done
 * explicitly (ctx.revert, ticker remove by stored reference,
 * lenis.destroy) — see src/lib/motion.ts.
 */
export default function App() {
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
    <div className="min-h-svh bg-paper text-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-5 focus:py-2.5 focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Manifesto />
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
