import Image from "next/image";
import { event } from "@/lib/content";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-[#15100c]">
      {/* Starry sparkle layers */}
      <div className="pointer-events-none absolute inset-0 stars-layer-1" aria-hidden />
      <div className="pointer-events-none absolute inset-0 stars-layer-2" aria-hidden />

      {/* Warm radial gold glow behind the poster */}
      <div
        style={{
          background:
            "radial-gradient(ellipse 50% 45% at 50% 32%, rgba(212,175,106,0.16), transparent 70%)",
        }}
        aria-hidden
      />

      {/* Fade into the next section */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#0a0705]" aria-hidden />

      {/* SEO heading (poster carries the visual title) */}
      <h1 className="sr-only">
        {event.name} — {event.date}, {event.venue}, {event.city}
      </h1>

      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center px-0 pt-0 pb-10 sm:px-6">
        {/* ── Event poster (centerpiece) ── */}
        <div className="gold-poster-frame w-full max-w-full sm:max-w-[680px] lg:max-w-[820px]">
          <Image
            src="/images/banner.png"
            alt={`Poster ${event.name} — Hai Lai A Mu, Desy Huang, Nicholas Teo`}
            width={1536}
            height={1920}
            priority
            className="block h-auto w-full"
            sizes="(max-width: 640px) 92vw, (max-width: 1024px) 520px, 680px"
          />
        </div>

        {/* ── Ticket sale announcement ── */}
        <div className="mt-9 text-center">
          <p className="font-serif text-lg sm:text-xl font-medium uppercase tracking-[0.06em] text-gold-light">TICKET STARTING ON SALE</p>
          <p className="mt-1.5 font-serif text-lg sm:text-xl font-medium uppercase tracking-[0.06em] text-gold-light">
            8 Dec 2026 <span className="text-gold-light">AT</span> 11.59 AM WIB
          </p>
        </div>


        {/* ── GET TICKETS button ── */}
        <a
          id="tickets"
          href="/purchase.html"
          className="group mt-7 flex w-full max-w-[340px] items-center justify-center border border-gold/80 bg-[#1b1510] px-6 py-3 font-serif text-xl sm:text-2xl font-semibold uppercase tracking-[0.14em] text-gold-light shadow-[0_0_25px_rgba(212,175,106,0.15)] transition-all duration-300 hover:border-gold hover:bg-gold/15 hover:shadow-[0_0_45px_rgba(212,175,106,0.35)]"
        >
          Get Tickets
        </a>
      </div>
    </section>
  );
}
