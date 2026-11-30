"use client";

import { useEffect, useState } from "react";
import Logo from "./Logo";
import { site } from "@/lib/site";

const links = [
  { href: "/#about", label: "About" },
  { href: "/#beliefs", label: "Our Faith" },
  { href: "/#services", label: "Services" },
  { href: "/#events", label: "Events" },
  { href: "/#news", label: "News" },
  { href: "/membership", label: "Membership" },
  { href: "/prayer", label: "Prayer" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 bg-navy-deep text-white transition-shadow duration-300 ${
        scrolled ? "shadow-soft" : ""
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-20 max-w-content items-center justify-between px-5 sm:px-8"
      >
        <a href="/" aria-label={`Home — ${site.name}, ${site.family}`}>
          <Logo variant="light" />
        </a>

        <div className="hidden items-center gap-6 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-heading text-[1.05rem] text-white/85 transition-colors hover:text-gold-soft"
            >
              {l.label}
            </a>
          ))}
          <a
            href="/#visit"
            className="rounded-full bg-gold px-5 py-2.5 font-display text-xs uppercase tracking-[0.14em] text-navy-deep shadow-card transition-transform hover:-translate-y-0.5"
          >
            Plan a Visit
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="grid h-11 w-11 place-items-center rounded-lg border border-white/30 bg-white/10 text-white lg:hidden"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            aria-hidden
          >
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          className="border-t border-white/15 px-5 py-4 lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-3 font-heading text-lg text-white/90 hover:bg-white/10"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="mt-2">
              <a
                href="/#visit"
                onClick={() => setOpen(false)}
                className="block rounded-full bg-gold px-5 py-3 text-center font-display text-xs uppercase tracking-[0.14em] text-navy-deep"
              >
                Plan a Visit
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
