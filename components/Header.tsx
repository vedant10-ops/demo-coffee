"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/menu", label: "Beans" },
  { href: "/origins", label: "Origins" },
  { href: "/journal", label: "Journal" },
  { href: "/visit", label: "Visit" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-paper/10 bg-ink/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 lg:px-10">
        <Link href="/" className="flex items-baseline gap-2" onClick={() => setOpen(false)}>
          <span className="font-display tight-display text-2xl font-bold uppercase text-paper">
            Drift
          </span>
          <span className="label-eyebrow hidden text-amber sm:inline">
            Roastery
          </span>
        </Link>

        <nav className="hidden items-center gap-9 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="label-eyebrow text-paper/65 transition-colors hover:text-amber-light"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/menu"
          className="hidden rounded-sm bg-amber px-5 py-2.5 label-eyebrow text-paper transition-colors hover:bg-amber-light md:inline-block"
        >
          Shop Beans
        </Link>

        <button
          aria-label="Toggle menu"
          className="text-paper md:hidden"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-paper/10 px-6 pb-6 md:hidden">
          <nav className="flex flex-col gap-5 pt-5">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="label-eyebrow text-paper/80"
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/menu"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-sm bg-amber px-5 py-3 text-center label-eyebrow text-paper"
            >
              Shop Beans
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
