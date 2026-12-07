import Image from "next/image";

export default function TicketInfo() {
  return (
    <section id="tickets" className="mx-auto max-w-3xl px-5 pb-24 sm:px-8">
      {/* ── Banner informasi tiket (Informasi .png) ── */}
      <div className="gold-poster-frame w-full">
        <Image
          src="/images/informasi.png"
          alt="Informasi tiket A Gala Mandopop Evening — denah tempat duduk dan harga tiket"
          width={1536}
          height={1920}
          priority
          className="block h-auto w-full"
          sizes="(max-width: 768px) 92vw, 768px"
        />
      </div>
    </section>
  );
}
