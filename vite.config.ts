import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/high-end-painting-landing/',
  plugins: [react(), tailwindcss()],
  build: {
    // Default minifier is Vite 8's built-in Oxc (esbuild is no longer
    // bundled — minify:'esbuild' fails the build). Terser was tried
    // (passes: 2) and measured WORSE than Oxc on this bundle (+~490 B
    // gzip), so no minify override is kept.
    //
    // JS budget note (post-verification fix, 2026-12-05): the total is
    // ~131.9 KB gzip-9 against a ≤130,000 B budget — still ~1.9 KB over,
    // and there is no safe cut left. Measured: React floor alone is
    // 67,284 B gzip (probe bundle), GSAP 27,176 + ScrollTrigger 17,414
    // + Lenis 6,212 = 50,802 B; the app code is only ~14 KB gzip, with
    // ~1.7 KB raw of repeated strings at most. Reaching the budget
    // would mean dropping a library (Lenis) or a feature — explicitly
    // not worth it for ~2 KB. The budget needs raising to ~135 KB, or
    // accepting the ~1.5% overage.
    modulePreload: {
      // No modulepreload polyfill: every modern browser supports
      // modulepreload natively; the polyfill only cost bytes for the
      // lazy GSAP/ScrollTrigger/Lenis chunks, which load after mount
      // anyway. Saves ~350 B gzip.
      polyfill: false,
    },
  },
})
