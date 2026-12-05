/**
 * §3 Stats — the numbers, kept from v1 (demo figures, footnoted).
 * Numerals are Fraunces at the §5.2 stat scale (72–128px); they count up
 * in 1.2s when scrolled into view (Phase 3 keeps the v1 counter).
 */
const STATS = [
  { n: 480, label: "Homes painted", note: "since 2014, in 8 mountain towns" },
  { n: 11, label: "Years in the valley", note: "one crew, no subcontractors" },
  { n: 2, label: "Coats, minimum", note: "one coat is a colour change, not a finish" },
  { n: 5, label: "Year warranty", note: "in writing, with a free year-5 check" },
];

export default function Proof() {
  return (
    <section id="proof" className="scroll-mt-20 border-b border-hairline bg-paper">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-16 lg:py-[120px]">
        <dl data-reveal className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label}>
              <div aria-hidden="true" className="h-[3px] w-12 bg-accent" />
              <dt className="mt-5 text-[12px] font-semibold uppercase tracking-[0.12em] text-muted">{s.label}</dt>
              <dd
                data-count={s.n}
                className="mt-2 font-display text-stat font-medium leading-none tracking-[-0.02em] text-ink"
              >
                {s.n}
              </dd>
              <dd className="mt-2 text-[15px] leading-snug text-muted">{s.note}</dd>
            </div>
          ))}
        </dl>
        <p data-reveal className="mt-10 text-[13px] text-muted">
          Demo figures for a fictional company — written to show how a real
          contractor would prove its work with numbers, not adjectives.
        </p>
      </div>
    </section>
  );
}
