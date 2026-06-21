import Link from "next/link";
import { ArrowRight, Thermometer, MapPinned, Timer } from "lucide-react";
import RoastCurve from "@/components/RoastCurve";
import RoastArt from "@/components/RoastArt";
import Reveal from "@/components/Reveal";

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="grain relative overflow-hidden border-b border-paper/10 bg-[radial-gradient(ellipse_at_top_right,_#1F2526_0%,_#15191A_60%)]">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-6 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:py-28 lg:px-10">
          <div>
            <Reveal>
              <p className="label-eyebrow text-amber">
                Small-Batch Roastery · Bengaluru
              </p>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="font-display tight-display mt-5 text-5xl font-bold leading-[1.02] text-paper sm:text-6xl lg:text-7xl">
                We log every
                <br />
                <span className="text-amber">roast curve.</span>
                <br />
                You taste the difference.
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-7 max-w-lg text-base leading-relaxed text-paper/60 sm:text-lg">
                Drift buys direct from farms we&apos;ve visited, roasts in
                batches under 12kg, and never sells a bag older than three
                weeks. Nothing about that is automated.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <div className="mt-9 flex flex-wrap items-center gap-5">
                <Link
                  href="/menu"
                  className="group inline-flex items-center gap-2 rounded-sm bg-amber px-7 py-3.5 label-eyebrow text-paper transition-colors hover:bg-amber-light"
                >
                  Shop This Week&apos;s Roast
                  <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/origins"
                  className="label-eyebrow text-paper/65 underline decoration-paper/25 underline-offset-4 transition-colors hover:text-amber-light hover:decoration-amber-light"
                >
                  Meet the Farms
                </Link>
              </div>
            </Reveal>
          </div>

          <Reveal delay={200}>
            <RoastCurve />
          </Reveal>
        </div>
      </section>

      {/* PILLARS */}
      <section className="border-b border-paper/10 bg-ink">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-px overflow-hidden sm:grid-cols-3">
          {[
            {
              icon: MapPinned,
              title: "Direct-Trade Sourcing",
              copy: "We pay farms above commodity price and visit the ones we buy from every year. No anonymous brokers in the chain.",
            },
            {
              icon: Thermometer,
              title: "Hand-Logged Roasting",
              copy: "Every batch gets its own temperature curve, charted by the roaster, not a preset. Each lot is roasted to its own bean, not a house style.",
            },
            {
              icon: Timer,
              title: "Three-Week Shelf Life",
              copy: "We roast to order in small runs. If a bag has sat longer than three weeks, it doesn't go out the door.",
            },
          ].map((p, i) => (
            <Reveal key={p.title} delay={i * 100}>
              <div className="h-full border-t border-paper/10 px-8 py-12 sm:border-t-0 sm:border-l sm:first:border-l-0">
                <p.icon size={26} className="text-amber" strokeWidth={1.5} />
                <h3 className="mt-5 font-display text-xl font-semibold text-paper">
                  {p.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-paper/50">
                  {p.copy}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FARM TO CUP CHAIN */}
      <section className="border-b border-paper/10 bg-ink-light px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="label-eyebrow text-amber">The Chain</p>
            <h2 className="mt-4 max-w-xl font-display tight-display text-3xl font-bold text-paper sm:text-4xl">
              Four hands touch every bag before it reaches yours.
            </h2>
          </Reveal>

          <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden border border-paper/10 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { stage: "Origin", role: "The Farmer", copy: "Cherries picked at peak ripeness on small farms in Chikmagalur, Coorg, and direct imports from Ethiopia and Guatemala." },
              { stage: "Process", role: "The Mill", copy: "Washed, natural, or honey-processed at origin — we publish the process and lot number on every bag." },
              { stage: "Roast", role: "The Roaster", copy: "Roasted in Bengaluru within days of arrival, curve logged by hand, cupped before approval." },
              { stage: "Cup", role: "You", copy: "Ground to order or shipped whole-bean, with the roast date printed, not estimated." },
            ].map((s, i) => (
              <Reveal key={s.stage} delay={i * 90}>
                <div className="h-full border-t border-paper/10 bg-ink-light p-7 sm:border-t-0 sm:[&:nth-child(2)]:border-l">
                  <p className="font-mono text-xs text-sage">{s.stage}</p>
                  <h3 className="mt-2 font-display text-lg font-semibold text-paper">
                    {s.role}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-paper/50">
                    {s.copy}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED BEANS */}
      <section className="border-b border-paper/10 bg-ink px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="flex items-end justify-between gap-6">
              <div>
                <p className="label-eyebrow text-amber">This Week&apos;s Lots</p>
                <h2 className="mt-4 font-display tight-display text-3xl font-bold text-paper sm:text-4xl">
                  Three roasts, on the shelf now.
                </h2>
              </div>
              <Link
                href="/menu"
                className="hidden label-eyebrow text-paper/55 underline decoration-paper/25 underline-offset-4 hover:text-amber-light sm:inline-flex"
              >
                All Beans
              </Link>
            </div>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { name: "Guji Natural", origin: "Ethiopia", notes: "Blueberry, jasmine, dark chocolate" },
              { name: "Baba Budangiris Washed", origin: "Chikmagalur, India", notes: "Red apple, brown sugar, clean finish" },
              { name: "Huehuetenango Honey", origin: "Guatemala", notes: "Caramel, orange peel, soft body" },
            ].map((bean, i) => (
              <Reveal key={bean.name} delay={i * 90}>
                <div className="group">
                  <div className="relative aspect-[4/5] overflow-hidden bg-ink-light">
                    <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
                      <RoastArt index={i} />
                    </div>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold text-paper">
                    {bean.name}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-sage">{bean.origin}</p>
                  <p className="mt-1.5 text-sm text-paper/50">{bean.notes}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* QUOTE */}
      <section className="border-b border-paper/10 bg-ink-light px-6 py-24 lg:px-10">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-display text-2xl italic leading-relaxed text-paper/90 sm:text-3xl">
              &ldquo;I&apos;ve never had a bag from Drift that tasted like
              the last one. That&apos;s the whole point — they&apos;re
              roasting the bean in front of them, not a recipe.&rdquo;
            </p>
            <p className="mt-6 label-eyebrow text-amber">
              Kabir Nanda, Wholesale Partner
            </p>
          </div>
        </Reveal>
      </section>

      {/* CTA */}
      <section className="px-6 py-24 lg:px-10">
        <Reveal>
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 border border-amber/25 bg-[radial-gradient(ellipse_at_bottom_left,_#1F2526_0%,_#15191A_70%)] p-10 sm:flex-row sm:items-center sm:p-14">
            <div>
              <h2 className="font-display tight-display text-3xl font-bold text-paper sm:text-4xl">
                This week&apos;s roast sells out fast.
              </h2>
              <p className="mt-3 max-w-md text-sm text-paper/55">
                We roast small batches on a fixed schedule — once a lot is
                gone, it&apos;s gone until the next harvest.
              </p>
            </div>
            <Link
              href="/menu"
              className="shrink-0 rounded-sm bg-amber px-8 py-4 label-eyebrow text-paper transition-colors hover:bg-amber-light"
            >
              Shop Beans
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
