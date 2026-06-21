import RoastArt from "@/components/RoastArt";
import Reveal from "@/components/Reveal";

export default function OriginsPage() {
  return (
    <>
      <section className="grain border-b border-paper/10 bg-[radial-gradient(ellipse_at_top_right,_#1F2526_0%,_#15191A_60%)] px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-4xl">
          <Reveal>
            <p className="label-eyebrow text-amber">Origins</p>
            <h1 className="font-display tight-display mt-4 max-w-2xl text-5xl font-bold leading-tight text-paper sm:text-6xl">
              We don&apos;t buy coffee. We buy farms.
            </h1>
          </Reveal>
        </div>
      </section>

      <section className="px-6 py-20 lg:px-10">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-16 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden">
              <RoastArt index={1} label="Chikmagalur, India" />
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="space-y-6 text-paper/65">
              <p className="text-lg leading-relaxed text-paper/85">
                Drift started in 2017 when our founder, a mechanical
                engineer by training, got frustrated that every bag of
                "specialty" coffee in the city traced back to the same two
                anonymous importers. So she started flying to the farms
                herself.
              </p>
              <p className="leading-relaxed">
                Today we work with eleven farms across Chikmagalur, Coorg,
                Ethiopia, and Guatemala — all relationships we&apos;ve built
                in person, not over email. We pay above commodity price,
                we publish what we pay, and we go back every harvest
                season to taste the new crop before we commit to it.
              </p>
              <p className="leading-relaxed">
                That&apos;s slower and more expensive than buying through a
                broker. It also means every bag has a real farm, a real
                processing method, and a real story behind it — not a
                marketing label.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-paper/10 bg-ink-light px-6 py-20 lg:px-10">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-10 sm:grid-cols-4">
          {[
            { stat: "11", label: "Partner Farms" },
            { stat: "2017", label: "Founded" },
            { stat: "<12kg", label: "Per Roast Batch" },
            { stat: "3 wks", label: "Max Shelf Life" },
          ].map((s, i) => (
            <Reveal key={s.label} delay={i * 80}>
              <div>
                <p className="font-display tight-display text-4xl font-bold text-amber">
                  {s.stat}
                </p>
                <p className="mt-2 label-eyebrow text-paper/45">
                  {s.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <p className="label-eyebrow text-center text-amber">
              The People
            </p>
            <h2 className="mt-4 text-center font-display tight-display text-3xl font-bold text-paper sm:text-4xl">
              Three people, eleven farms.
            </h2>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-3">
            {[
              { name: "Aisha Rao", role: "Founder & Buyer", note: "Visits every partner farm at least once a year, before any lot is purchased." },
              { name: "Vikram Shet", role: "Head Roaster", note: "Logs a temperature curve by hand for every batch — no preset profiles." },
              { name: "Naveen Pillai", role: "Quality & Cupping", note: "Cups every lot three times before it's approved for the shelf." },
            ].map((p, i) => (
              <Reveal key={p.name} delay={i * 90}>
                <div className="text-center">
                  <p className="font-display text-xl font-semibold text-paper">{p.name}</p>
                  <p className="label-eyebrow mt-1 text-amber">{p.role}</p>
                  <p className="mt-3 text-sm leading-relaxed text-paper/50">
                    {p.note}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
