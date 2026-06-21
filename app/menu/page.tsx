import Reveal from "@/components/Reveal";

type Bean = {
  name: string;
  origin: string;
  process: string;
  notes: string;
  price: string;
  tag?: string;
};

type Section = { title: string; note: string; beans: Bean[] };

const sections: Section[] = [
  {
    title: "Single Origin",
    note: "One farm, one lot, fully traceable",
    beans: [
      { name: "Guji Natural", origin: "Ethiopia", process: "Natural", notes: "Blueberry, jasmine, dark chocolate", price: "₹780 / 250g", tag: "Limited Lot" },
      { name: "Baba Budangiris Washed", origin: "Chikmagalur, India", process: "Washed", notes: "Red apple, brown sugar, clean finish", price: "₹620 / 250g" },
      { name: "Huehuetenango Honey", origin: "Guatemala", process: "Honey", notes: "Caramel, orange peel, soft body", price: "₹740 / 250g" },
      { name: "Coorg Estate Reserve", origin: "Coorg, India", process: "Washed", notes: "Toasted hazelnut, stone fruit", price: "₹650 / 250g", tag: "Staff Pick" },
      { name: "Yirgacheffe Washed", origin: "Ethiopia", process: "Washed", notes: "Bergamot, white tea, lemon", price: "₹800 / 250g" },
    ],
  },
  {
    title: "House Blends",
    note: "Built for consistency across the year",
    beans: [
      { name: "Foundry Espresso", origin: "India + Brazil blend", process: "Mixed", notes: "Cocoa, roasted almond, low acidity", price: "₹560 / 250g", tag: "Bestseller" },
      { name: "Morning Drift", origin: "India + Ethiopia blend", process: "Mixed", notes: "Balanced, bright, easy filter cup", price: "₹540 / 250g" },
      { name: "Cold Brew Blend", origin: "Brazil + Vietnam Robusta", process: "Mixed", notes: "Bold, chocolatey, built for ice", price: "₹520 / 250g" },
    ],
  },
  {
    title: "Decaf",
    note: "Swiss water process, no chemicals",
    beans: [
      { name: "Colombia Decaf", origin: "Colombia", process: "Swiss Water", notes: "Milk chocolate, walnut, mellow", price: "₹680 / 250g" },
    ],
  },
];

export default function MenuPage() {
  return (
    <>
      <section className="grain border-b border-paper/10 bg-[radial-gradient(ellipse_at_top_left,_#1F2526_0%,_#15191A_60%)] px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-4xl text-center">
          <Reveal>
            <p className="label-eyebrow text-amber">On the Shelf</p>
            <h1 className="font-display tight-display mt-4 text-5xl font-bold text-paper sm:text-6xl">
              Beans
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-paper/55 sm:text-base">
              All beans roasted within the last three weeks. Whole bean or
              ground to your brew method, your choice at checkout.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-3xl space-y-20">
          {sections.map((sec, si) => (
            <Reveal key={sec.title} delay={si * 40}>
              <div>
                <div className="flex items-baseline justify-between border-b border-paper/15 pb-4">
                  <h2 className="font-display tight-display text-3xl font-bold text-paper">
                    {sec.title}
                  </h2>
                  <span className="hidden font-mono text-xs text-paper/30 sm:inline">
                    {sec.note}
                  </span>
                </div>
                <span className="mt-1 block font-mono text-xs text-paper/30 sm:hidden">
                  {sec.note}
                </span>

                <ul className="mt-8 space-y-7">
                  {sec.beans.map((bean) => (
                    <li key={bean.name} className="border-b border-paper/5 pb-6 last:border-0 last:pb-0">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <h3 className="font-display text-lg font-semibold text-paper">
                          {bean.name}
                        </h3>
                        <span className="font-mono text-sm text-amber">
                          {bean.price}
                        </span>
                      </div>
                      <div className="mt-1.5 flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs text-sage">
                          {bean.origin} · {bean.process}
                        </span>
                        {bean.tag && (
                          <span className="label-eyebrow shrink-0 border border-amber/40 px-2.5 py-0.5 text-[0.62rem] text-amber-light">
                            {bean.tag}
                          </span>
                        )}
                      </div>
                      <p className="mt-1.5 text-sm text-paper/50">
                        {bean.notes}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
