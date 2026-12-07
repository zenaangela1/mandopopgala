import { ticketingTerms, eventTerms } from "@/lib/content";
import React from "react";

function TermItem({ n, term }: { n: number; term: { en: string; id: string } }) {
  return (
    <div className="mb-6">
      <p className="font-sans text-[14px] sm:text-[15px] leading-relaxed text-white">
        {n}. {term.en}
      </p>
      <p className="font-sans text-[14px] sm:text-[15px] leading-relaxed text-gold-light mt-1 pl-4 sm:pl-5">
        {term.id}
      </p>
    </div>
  );
}

export default function Terms() {
  return (
    <section id="terms" className="relative bg-[#15100c] py-16 px-5 sm:px-10">
      <div className="max-w-[800px] mx-auto">
        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-center text-gold-light uppercase tracking-wide mb-12">
          SYARAT & KETENTUAN
        </h2>
        
        <div className="mb-12">
          <h3 className="font-serif text-xl sm:text-2xl font-medium text-gold-light uppercase border-b border-gold/30 pb-2 mb-6">
            TICKETING
          </h3>
          <div>
            {ticketingTerms.map((t, i) => (
              <TermItem key={i} n={i + 1} term={t} />
            ))}
          </div>
        </div>

        <div className="mb-12">
          <h3 className="font-serif text-xl sm:text-2xl font-medium text-gold-light uppercase border-b border-gold/30 pb-2 mb-6">
            EVENT INFORMATION
          </h3>
          <div>
            {eventTerms.map((t, i) => (
              <TermItem key={i} n={i + 1} term={t} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
