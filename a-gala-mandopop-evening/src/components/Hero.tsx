import Image from "next/image";
import { event } from "@/lib/content";
import Countdown from "./Countdown";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-[#15100c]">
      {/* Starry sparkle layers */}
      <div className="pointer-events-none absolute inset-0 stars-layer-1" aria-hidden />
      <div className="pointer-events-none absolute inset-0 stars-layer-2" aria-hidden />

      {/* Warm radial gold glow behind the poster */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 h-[90vh] w-[130vw] -translate-x-1/2"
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

      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center px-5 pt-24 pb-14 sm:px-8">
        {/* ── Event poster (centerpiece) ── */}
        <div className="gold-poster-frame w-full max-w-[430px] sm:max-w-[520px] lg:max-w-[680px]">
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
          <p className="label-caps">Ticket Starting On Sale</p>
          <p className="mt-3 font-serif text-2xl font-light uppercase tracking-[0.12em] text-gold-light sm:text-3xl">
            8 Dec 2026 <span className="text-gold/60">AT</span> 11.59 AM WIB
          </p>
        </div>

        {/* ── Countdown ── */}
        <div className="mt-7">
          <Countdown iso={event.ticketSaleISO} />
        </div>

        {/* ── GET TICKETS button ── */}
        <a
          id="tickets"
          href="/purchase.html"
          className="group mt-10 flex w-full max-w-[520px] items-center justify-center gap-3 border border-gold/70 bg-[#1b1510] px-8 py-5 font-serif text-base uppercase tracking-[0.45em] text-gold-light shadow-[0_0_25px_rgba(212,175,106,0.15)] transition-all duration-300 hover:border-gold hover:bg-gold/15 hover:shadow-[0_0_45px_rgba(212,175,106,0.35)]"
        >
          Get Tickets
          <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        </a>
      </div>
    </section>
  );
}
