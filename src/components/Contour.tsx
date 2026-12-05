/**
 * Topographic contour lines — Alpine Coat's signature motif (plan §5.2).
 * 3–4 open curves, drawn as one light inline SVG; the parent sets the
 * stroke colour (contour-light on paper, contour-dark on dark ground)
 * and the opacity. Phase 3 drifts it ±20px with scroll (scrub, numeric).
 * Pure decoration: aria-hidden, no text, no interaction.
 */
export default function Contour({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 560"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      className={className}
    >
      <g stroke="currentColor" strokeWidth="1.25">
        <path d="M-40 90 C 240 30, 480 150, 760 100 S 1240 40, 1500 110" />
        <path d="M-40 190 C 260 130, 520 250, 800 200 S 1260 140, 1500 210" />
        <path d="M-40 300 C 280 240, 560 360, 840 300 S 1280 250, 1500 320" />
        <path d="M-40 410 C 300 350, 600 470, 880 410 S 1300 360, 1500 430" />
      </g>
    </svg>
  );
}
