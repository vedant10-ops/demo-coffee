import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Reveal from "@/components/Reveal";
import RoastArt from "@/components/RoastArt";
import { posts } from "@/lib/posts";

export default function JournalPostPage() {
  const post = posts[0];
  const more = posts.slice(1, 3);

  return (
    <>
      <section className="px-6 pt-12 lg:px-10">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <Link
              href="/journal"
              className="label-eyebrow inline-flex items-center gap-2 text-paper/45 transition-colors hover:text-amber-light"
            >
              <ArrowLeft size={14} />
              The Journal
            </Link>
          </Reveal>
        </div>
      </section>

      <article className="px-6 py-12 lg:px-10">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <p className="label-eyebrow text-amber">
              {post.category} · {post.readTime}
            </p>
            <h1 className="font-display tight-display mt-4 text-4xl font-bold leading-tight text-paper sm:text-5xl">
              {post.title}
            </h1>
            <p className="mt-5 font-mono text-xs text-paper/35">
              {post.date} · By Vikram Shet, Head Roaster
            </p>
          </Reveal>

          <Reveal delay={100}>
            <div className="relative mt-10 aspect-[16/9] overflow-hidden">
              <RoastArt index={0} />
            </div>
          </Reveal>

          <Reveal delay={160}>
            <div className="mt-12 space-y-6 text-base leading-relaxed text-paper/70 sm:text-lg">
              <p>
                Every roast we run gets logged the same way: temperature
                against time, charted from the moment the green beans hit
                the drum to the moment they drop. It looks technical, and
                it is, but you don&apos;t need an engineering degree to
                read the parts that matter.
              </p>
              <p>
                The first thing to look at is the shape right after charge.
                Beans go in cold and the temperature dips before it starts
                climbing again — that dip is called the turning point, and
                how quickly the curve recovers from it tells you a lot
                about how the rest of the roast will behave. A slow
                recovery usually means a longer, gentler roast ahead.
              </p>
              <p>
                The moment that actually matters most to flavor is marked
                on our charts as First Crack — the point where the beans
                physically crack open as built-up steam escapes. Everything
                before that point develops sugars and acids. Everything
                after it starts trading brightness for body. Where we drop
                the beans relative to First Crack is the single biggest
                decision in the whole roast.
              </p>
              <p>
                We chart development time as a percentage — the time spent
                between First Crack and drop, divided by total roast time.
                A lighter percentage, like the 13% on our Guji lot, keeps
                more of the origin's natural fruit character. A longer
                development time trades some of that brightness for
                sweetness and body.
              </p>
              <p>
                None of this is set by a machine preset. Our roaster reads
                the curve in real time and makes the drop call by hand,
                lot by lot, because a Guji natural and a Coorg washed bean
                simply don&apos;t want the same curve. That&apos;s the
                whole reason we log every batch instead of running one
                fixed profile.
              </p>
            </div>
          </Reveal>
        </div>
      </article>

      <section className="border-t border-paper/10 px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <p className="label-eyebrow text-amber">Keep Reading</p>
          </Reveal>
          <div className="mt-8 grid grid-cols-1 gap-10 sm:grid-cols-2">
            {more.map((p, i) => (
              <Reveal key={p.slug} delay={i * 80}>
                <Link href={`/journal/${p.slug}`} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
                      <RoastArt index={i + 2} />
                    </div>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-paper transition-colors group-hover:text-amber-light">
                    {p.title}
                  </h3>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
