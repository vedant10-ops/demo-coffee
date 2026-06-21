import Link from "next/link";
import Reveal from "@/components/Reveal";
import RoastArt from "@/components/RoastArt";
import { posts } from "@/lib/posts";

export default function JournalPage() {
  const [featured, ...rest] = posts;

  return (
    <>
      <section className="grain border-b border-paper/10 bg-[radial-gradient(ellipse_at_top_left,_#1F2526_0%,_#15191A_60%)] px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-4xl">
          <Reveal>
            <p className="label-eyebrow text-amber">The Journal</p>
            <h1 className="font-display tight-display mt-4 max-w-2xl text-5xl font-bold leading-tight text-paper sm:text-6xl">
              Notes from the roastery floor.
            </h1>
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-paper/55 sm:text-base">
              Roasting technique, origin education, and dispatches from farm
              visits — written by the people doing the work.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <Link href={`/journal/${featured.slug}`} className="group grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
              <div className="relative aspect-[4/3] overflow-hidden">
                <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
                  <RoastArt index={0} />
                </div>
              </div>
              <div className="flex flex-col justify-center">
                <p className="label-eyebrow text-amber">
                  {featured.category} · {featured.readTime}
                </p>
                <h2 className="mt-4 font-display tight-display text-3xl font-bold leading-snug text-paper transition-colors group-hover:text-amber-light sm:text-4xl">
                  {featured.title}
                </h2>
                <p className="mt-4 text-paper/55">{featured.excerpt}</p>
                <p className="mt-5 font-mono text-xs text-paper/30">
                  {featured.date}
                </p>
              </div>
            </Link>
          </Reveal>

          <div className="mt-24 grid grid-cols-1 gap-12 border-t border-paper/10 pt-16 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((post, i) => (
              <Reveal key={post.slug} delay={i * 90}>
                <Link href={`/journal/${post.slug}`} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
                      <RoastArt index={i + 1} />
                    </div>
                  </div>
                  <p className="label-eyebrow mt-5 text-amber">
                    {post.category}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-paper transition-colors group-hover:text-amber-light">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-sm text-paper/50">{post.excerpt}</p>
                  <p className="mt-4 font-mono text-xs text-paper/30">
                    {post.date} · {post.readTime}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
