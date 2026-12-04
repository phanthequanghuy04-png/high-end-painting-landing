import { useState } from "react";
import type { FormEvent } from "react";
import { AREAS, PHONE_DISPLAY, PHONE_HREF } from "../data";

/**
 * Quote form: 4 fields, under 1 minute. Demo only — no backend;
 * on submit it shows a confirmation state (a real site would POST this
 * to the contractor's CRM/email). Click-to-call sits beside it.
 */
export default function QuoteForm() {
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="quote" className="scroll-mt-20 border-t border-line bg-ink text-paper">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 py-24 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:gap-20 lg:py-36">
        <div data-reveal>
          <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[#e8a88f]">
            Get a quote
          </p>
          <h2 className="mt-4 font-display text-4xl font-medium leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            A written quote in 24 hours. Four fields, under a minute.
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/80">
            Tell us what needs painting and where. We reply with line items —
            every wall, every gallon — not a single round number. No visit
            needed for the first quote.
          </p>
          <div className="mt-10 border-t border-white/15 pt-8">
            <p className="text-[13px] font-medium uppercase tracking-[0.14em] text-white/60">
              Prefer to talk first?
            </p>
            <a
              href={PHONE_HREF}
              className="mt-3 inline-block font-display text-3xl font-medium text-white transition-colors hover:text-[#e8a88f] sm:text-4xl"
            >
              {PHONE_DISPLAY}
            </a>
            <p className="mt-2 text-[15px] text-white/70">
              Monday–Friday, 7:30–5:00 Mountain Time. A person answers — the
              same crew lead who would run your job.
            </p>
          </div>
        </div>

        <div data-reveal>
          {sent ? (
            <div
              role="status"
              className="rounded-2xl border border-white/15 bg-white/5 p-8 sm:p-10"
            >
              <p className="font-display text-3xl font-medium text-white">
                Thank you{name ? `, ${name}` : ""}.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-white/80">
                Your request is in. In a real deployment this would reach the
                contractor now; in this demo it stops here. Expect a written
                quote within one business day — line items, not a round number.
              </p>
              <p className="mt-4 text-[15px] text-white/60">
                In a hurry? Call {PHONE_DISPLAY}.
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="mt-8 rounded-full border border-white/30 px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
              >
                Send another request
              </button>
            </div>
          ) : (
            <form
              onSubmit={onSubmit}
              className="rounded-2xl border border-white/15 bg-white/5 p-8 sm:p-10"
              aria-label="Request a written painting quote"
            >
              <div className="space-y-5">
                <div>
                  <label htmlFor="q-name" className="mb-2 block text-[15px] font-semibold text-white">
                    Your name
                  </label>
                  <input
                    id="q-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jordan Miller"
                    className="w-full rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/40 focus:border-white focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="q-contact" className="mb-2 block text-[15px] font-semibold text-white">
                    Phone or email
                  </label>
                  <input
                    id="q-contact"
                    name="contact"
                    type="text"
                    required
                    autoComplete="tel"
                    placeholder="(970) 555-0100 or you@example.com"
                    className="w-full rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/40 focus:border-white focus:outline-none"
                  />
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="q-service" className="mb-2 block text-[15px] font-semibold text-white">
                      What needs painting
                    </label>
                    <select
                      id="q-service"
                      name="service"
                      required
                      defaultValue="Interior"
                      className="w-full rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-white focus:border-white focus:outline-none [&>option]:text-ink"
                    >
                      <option>Interior</option>
                      <option>Exterior</option>
                      <option>Log &amp; timber</option>
                      <option>Not sure yet</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="q-town" className="mb-2 block text-[15px] font-semibold text-white">
                      Town
                    </label>
                    <select
                      id="q-town"
                      name="town"
                      required
                      defaultValue="Aspen"
                      className="w-full rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-white focus:border-white focus:outline-none [&>option]:text-ink"
                    >
                      {AREAS.map((a) => (
                        <option key={a.town}>{a.town}</option>
                      ))}
                      <option>Somewhere else</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label htmlFor="q-notes" className="mb-2 block text-[15px] font-semibold text-white">
                    Anything we should know? <span className="font-normal text-white/60">(optional)</span>
                  </label>
                  <textarea
                    id="q-notes"
                    name="notes"
                    rows={3}
                    placeholder="e.g. 3,100 sq ft cedar exterior, last painted 2019"
                    className="w-full resize-none rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/40 focus:border-white focus:outline-none"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="mt-7 w-full rounded-full bg-accent px-7 py-3.5 text-base font-semibold text-white shadow-md transition-all hover:bg-accent-deep"
              >
                Request my written quote
              </button>
              <p className="mt-4 text-center text-[13px] leading-relaxed text-white/60">
                No spam, no obligation. Your details are only used to write
                your quote. Demo form — nothing is sent anywhere.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
