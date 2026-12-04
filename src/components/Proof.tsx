/**
 * Screen 2 — the numbers (phan-tich-10-site §3.3: "3 màn hình đầu" formula).
 * Specific figures in the first 3 screens, not adjectives.
 * The company is fictional, so the figures are demo figures — footnoted.
 */
export default function Proof() {
  return (
    <section id="proof" className="scroll-mt-20 border-b border-line bg-paper">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <dl data-reveal className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          <div>
            <dt className="text-[13px] font-medium uppercase tracking-[0.14em] text-muted">Homes painted</dt>
            <dd className="mt-2 font-display text-5xl font-medium text-ink sm:text-6xl">480</dd>
            <dd className="mt-2 text-[15px] leading-snug text-muted">since 2014, in 8 mountain towns</dd>
          </div>
          <div>
            <dt className="text-[13px] font-medium uppercase tracking-[0.14em] text-muted">Years in the valley</dt>
            <dd className="mt-2 font-display text-5xl font-medium text-ink sm:text-6xl">11</dd>
            <dd className="mt-2 text-[15px] leading-snug text-muted">one crew, no subcontractors</dd>
          </div>
          <div>
            <dt className="text-[13px] font-medium uppercase tracking-[0.14em] text-muted">Coats, minimum</dt>
            <dd className="mt-2 font-display text-5xl font-medium text-ink sm:text-6xl">2</dd>
            <dd className="mt-2 text-[15px] leading-snug text-muted">one coat is a colour change, not a finish</dd>
          </div>
          <div>
            <dt className="text-[13px] font-medium uppercase tracking-[0.14em] text-muted">Warranty</dt>
            <dd className="mt-2 font-display text-5xl font-medium text-ink sm:text-6xl">5 years</dd>
            <dd className="mt-2 text-[15px] leading-snug text-muted">in writing, with a free year-5 check</dd>
          </div>
        </dl>
        <p data-reveal className="mt-10 text-[13px] text-muted">
          Demo figures for a fictional company — written to show how a real
          contractor would prove its work with numbers, not adjectives.
        </p>
      </div>
    </section>
  );
}
