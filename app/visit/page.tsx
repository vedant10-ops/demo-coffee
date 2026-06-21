"use client";

import { useState } from "react";
import Reveal from "@/components/Reveal";
import { Check } from "lucide-react";

export default function VisitPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      <section className="grain border-b border-paper/10 bg-[radial-gradient(ellipse_at_top_right,_#1F2526_0%,_#15191A_60%)] px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-4xl">
          <Reveal>
            <p className="label-eyebrow text-amber">Visit</p>
            <h1 className="font-display tight-display mt-4 max-w-2xl text-5xl font-bold leading-tight text-paper sm:text-6xl">
              Come stand by the roaster.
            </h1>
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-paper/55 sm:text-base">
              Walk-ins always welcome at the tasting bar. No reservation
              needed — just good timing if you want to watch a batch drop.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="px-6 py-20 lg:px-10">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-16 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="space-y-10">
              <div>
                <p className="label-eyebrow text-amber">Tasting Bar</p>
                <p className="mt-3 text-paper/70">42 Foundry Lane, Bengaluru, Karnataka 560001</p>
                <p className="mt-1 font-mono text-sm text-paper/40">8:00 AM – 7:00 PM, Tue–Sun</p>
              </div>
              <div>
                <p className="label-eyebrow text-amber">Roast Days</p>
                <p className="mt-3 text-paper/70">
                  We roast Tuesday, Thursday, and Saturday mornings. Drop by
                  before 11 AM to watch a batch come off the drum.
                </p>
              </div>
              <div>
                <p className="label-eyebrow text-amber">Contact</p>
                <p className="mt-3 text-paper/70">hello@driftroasters.in</p>
                <p className="mt-1 text-paper/70">+91 80 4011 2298</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="border border-paper/10 bg-ink-light/60 p-8 sm:p-10">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-sage/20 text-sage">
                    <Check size={26} />
                  </div>
                  <h2 className="mt-6 font-display text-2xl font-semibold text-paper">
                    Inquiry received
                  </h2>
                  <p className="mt-3 max-w-xs text-sm text-paper/55">
                    We&apos;ll get back to you within two business days with
                    wholesale pricing and a sample box.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <p className="label-eyebrow text-paper/45">
                    Wholesale &amp; Café Inquiry
                  </p>
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <Field label="Business name">
                      <input
                        required
                        type="text"
                        placeholder="Foundry Lane Café"
                        className="w-full border-b border-paper/20 bg-transparent py-2.5 text-paper placeholder:text-paper/25 focus:border-amber focus:outline-none"
                      />
                    </Field>
                    <Field label="Contact name">
                      <input
                        required
                        type="text"
                        placeholder="Your name"
                        className="w-full border-b border-paper/20 bg-transparent py-2.5 text-paper placeholder:text-paper/25 focus:border-amber focus:outline-none"
                      />
                    </Field>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <Field label="Email">
                      <input
                        required
                        type="email"
                        placeholder="you@business.com"
                        className="w-full border-b border-paper/20 bg-transparent py-2.5 text-paper placeholder:text-paper/25 focus:border-amber focus:outline-none"
                      />
                    </Field>
                    <Field label="Estimated monthly volume">
                      <select
                        required
                        defaultValue=""
                        className="w-full border-b border-paper/20 bg-transparent py-2.5 text-paper/80 focus:border-amber focus:outline-none"
                      >
                        <option value="" disabled className="bg-ink">
                          Select a range
                        </option>
                        {["Under 5kg", "5–20kg", "20–50kg", "50kg+"].map((v) => (
                          <option key={v} value={v} className="bg-ink">
                            {v}
                          </option>
                        ))}
                      </select>
                    </Field>
                  </div>

                  <Field label="Tell us about your business">
                    <textarea
                      rows={3}
                      placeholder="Café, office, retail — what are you brewing for?"
                      className="w-full resize-none border-b border-paper/20 bg-transparent py-2.5 text-paper placeholder:text-paper/25 focus:border-amber focus:outline-none"
                    />
                  </Field>

                  <button
                    type="submit"
                    className="mt-2 w-full rounded-sm bg-amber py-3.5 label-eyebrow text-paper transition-colors hover:bg-amber-light"
                  >
                    Send Inquiry
                  </button>
                  <p className="text-center text-xs text-paper/35">
                    This is a demo form — no inquiry will actually be sent.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="label-eyebrow text-paper/40">{label}</span>
      <div className="mt-2">{children}</div>
    </label>
  );
}
