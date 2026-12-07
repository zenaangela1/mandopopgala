import Image from "next/image";
import { artists, event } from "@/lib/content";

export default function Lineup() {
  return (
    <section id="lineup" className="border-t border-gold/10 bg-[#0d0906] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="text-center">
          <p className="label-caps">Line-Up</p>
          <h2 className="mt-4 font-serif text-4xl font-light text-gold-light sm:text-5xl">
            Para Penampil
          </h2>
          <div className="gold-hairline mx-auto mt-6 w-32" />
          <p className="mx-auto mt-6 max-w-xl text-sm leading-loose text-white/60">
            Tiga penyanyi Mandarin dari tiga generasi berbagi satu panggung,
            menghadirkan lagu-lagu yang akrab di telinga keluarga Indonesia.
          </p>
        </div>

        <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {artists.map((a, i) => (
            <article key={a.name} className="group">
              <div className="relative aspect-[3/4] overflow-hidden border border-gold/20">
                <Image
                  src={a.image}
                  alt={`${a.name} (${a.hanzi})`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0705] via-transparent to-transparent" />
                <span className="absolute top-4 right-5 font-serif text-5xl font-light text-gold/30">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="absolute bottom-5 left-5">
                  <h3 className="font-serif text-2xl font-medium text-gold-light">
                    {a.name}
                  </h3>
                  <p className="mt-1 text-sm text-gold/80">{a.hanzi}</p>
                </div>
              </div>

              <p className="mt-4 text-[0.6rem] uppercase tracking-[0.3em] text-gold/60">
                {a.origin}
              </p>
              {a.bio.map((p, j) => (
                <p key={j} className="mt-3 text-[0.8rem] leading-loose text-white/60">
                  {p}
                </p>
              ))}
            </article>
          ))}
        </div>

        <p className="mt-14 text-center text-[0.65rem] uppercase tracking-[0.3em] text-white/40">
          {event.imlekNote}
        </p>
      </div>
    </section>
  );
}
