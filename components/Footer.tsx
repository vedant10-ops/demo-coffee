import Link from "next/link";
import { MapPin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-paper/10 bg-ink-light">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <span className="font-display tight-display text-2xl font-bold uppercase text-paper">
              Drift
            </span>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-paper/55">
              We roast in small batches, log every curve, and buy direct
              from farms we&apos;ve actually visited. Nothing on the shelf
              is older than three weeks.
            </p>
            <div className="mt-6 flex gap-4 text-paper/45">
              <a href="#" aria-label="Instagram" className="transition-colors hover:text-amber-light">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <p className="label-eyebrow text-amber">Visit</p>
            <div className="mt-4 space-y-3 text-sm text-paper/60">
              <p className="flex gap-2">
                <MapPin size={16} className="mt-0.5 shrink-0 text-paper/35" />
                42 Foundry Lane, Bengaluru, Karnataka 560001
              </p>
              <p className="flex gap-2">
                <Mail size={16} className="mt-0.5 shrink-0 text-paper/35" />
                hello@driftroasters.in
              </p>
              <p className="text-paper/35">Open 8 AM – 7 PM, Tue–Sun</p>
            </div>
          </div>

          <div>
            <p className="label-eyebrow text-amber">Explore</p>
            <div className="mt-4 flex flex-col gap-3 text-sm">
              <Link href="/menu" className="text-paper/60 transition-colors hover:text-amber-light">Beans</Link>
              <Link href="/origins" className="text-paper/60 transition-colors hover:text-amber-light">Origins</Link>
              <Link href="/journal" className="text-paper/60 transition-colors hover:text-amber-light">Journal</Link>
              <Link href="/visit" className="text-paper/60 transition-colors hover:text-amber-light">Visit the Roastery</Link>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-paper/10 pt-8 text-xs text-paper/30 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Drift Coffee Roasters. All rights reserved.</p>
          <p>Design demo by Vector Growth Labs</p>
        </div>
      </div>
    </footer>
  );
}
