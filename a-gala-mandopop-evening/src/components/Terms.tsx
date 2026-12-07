"use client";

import { useState } from "react";
import { ticketingTerms, eventTerms, type Term } from "@/lib/content";

function TermItem({ n, term }: { n: number; term: Term }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-gold/15">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between gap-4 bg-[#0d0906] px-5 py-4 text-left transition-colors hover:bg-[#141009]"
      >
        <span className="flex items-center gap-4">
          <span className="font-serif text-lg text-gold/60">{String(n).padStart(2, "0")}</span>
          <span className="text-[0.8rem] leading-relaxed text-gold-light/90">{term.en}</span>
        </span>
        <span
          className={`shrink-0 text-gold transition-transform duration-300 ${open ? "rotate-45" : ""}`}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 5v14M5 12h14" strokeLinecap="round" />
          </svg>
        </span>
      </button>
      {open && (
        <div className="border-t border-gold/10 px-5 py-4 pl-[3.75rem]">
          <p className="text-[0.78rem] leading-loose text-white/60">{term.id}</p>
        </div>
      )}
    </div>
  );
}

export default function Terms() {
  return (
    <section id="terms" className="border-t border-gold/10 bg-[#0d0906] py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-6 sm:px-8">
        <div className="text-center">
          <p className="label-caps">Terms &amp; Conditions</p>
          <h2 className="mt-4 font-serif text-4xl font-light text-gold-light sm:text-5xl">
            Syarat &amp; Ketentuan
          </h2>
          <div className="gold-hairline mx-auto mt-6 w-32" />
          <p className="mt-5 text-[0.65rem] uppercase tracking-[0.25em] text-white/40">
            Klik setiap butir untuk versi Bahasa Indonesia
          </p>
        </div>

        {/* Ticketing */}
        <div className="mt-16">
          <h3 className="font-serif text-2xl font-light text-gold-light">Ticketing</h3>
          <div className="mt-6 space-y-2">
            {ticketingTerms.map((t, i) => (
              <TermItem key={i} n={i + 1} term={t} />
            ))}
          </div>
        </div>

        {/* Event information */}
        <div className="mt-16">
          <h3 className="font-serif text-2xl font-light text-gold-light">Event Information</h3>
          <div className="mt-6 space-y-2">
            {eventTerms.map((t, i) => (
              <TermItem key={i} n={i + 1} term={t} />
            ))}
          </div>
        </div>

        <p className="mt-12 text-center text-[0.7rem] leading-loose text-white/40">
          FAQ dan Syarat &amp; Ketentuan akan diperbarui sesuai situasi dan kondisi
          tanpa pemberitahuan sebelumnya. Ikuti media sosial kami untuk informasi terbaru.
        </p>
      </div>
    </section>
  );
}
