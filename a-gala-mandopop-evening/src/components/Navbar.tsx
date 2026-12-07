"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#news", label: "News" },
  { href: "/purchase.html", label: "Tickets" },
  { href: "#videos", label: "Videos" },
  { href: "#terms", label: "Terms" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar({ name }: { name: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-gold/20 bg-[#0a0705]/90 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <a href="#home" className="font-serif text-lg tracking-wide text-gold-light sm:text-xl">
          {name}
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[0.7rem] uppercase tracking-[0.25em] text-gold/80 transition-colors hover:text-gold-light"
            >
              {l.label}
            </a>
          ))}
          <a
            href="/purchase.html"
            className="border border-gold px-5 py-2 text-[0.7rem] uppercase tracking-[0.25em] text-gold-light transition-all hover:bg-gold hover:text-[#0a0705]"
          >
            Get Tickets
          </a>
        </nav>

        {/* Mobile toggle */}
        <button
          aria-label="Menu"
          onClick={() => setOpen(!open)}
          className="flex flex-col gap-1.5 p-2 md:hidden"
        >
          <span
            className={`h-px w-6 bg-gold transition-transform ${open ? "translate-y-[7px] rotate-45" : ""}`}
          />
          <span className={`h-px w-6 bg-gold transition-opacity ${open ? "opacity-0" : ""}`} />
          <span
            className={`h-px w-6 bg-gold transition-transform ${open ? "-translate-y-[7px] -rotate-45" : ""}`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav className="border-t border-gold/20 bg-[#0a0705]/95 px-6 py-6 backdrop-blur-md md:hidden">
          <div className="flex flex-col gap-5">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-[0.75rem] uppercase tracking-[0.3em] text-gold/80"
              >
                {l.label}
              </a>
            ))}
            <a
              href="/purchase.html"
              onClick={() => setOpen(false)}
              className="mt-2 inline-block w-fit border border-gold px-5 py-2 text-[0.7rem] uppercase tracking-[0.25em] text-gold-light"
            >
              Get Tickets
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
