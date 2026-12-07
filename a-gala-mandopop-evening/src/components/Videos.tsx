const videos = [
  {
    id: "UiluuA0yJzk",
    title: "A Gala Mandopop Evening",
  },
  {
    id: "az1b9e1IcTk",
    title: "A Gala Mandopop Evening",
  },
  {
    id: "2lBlK1YYzyk",
    title: "A Gala Mandopop Evening",
  },
];

export default function Videos() {
  return (
    <section id="videos" className="mx-auto max-w-5xl px-6 py-24 sm:px-8 sm:py-32">
      <div className="text-center">
        <p className="label-caps">Videos</p>
        <h2 className="mt-4 font-serif text-4xl font-light text-gold-light sm:text-5xl">
          Video
        </h2>
        <div className="gold-hairline mx-auto mt-6 w-32" />
      </div>

      <div className="mt-14 grid gap-8 grid-cols-1 w-[calc(100vw-2rem)] sm:w-full max-w-4xl mx-auto">
        {videos.map((v) => (
          <figure key={v.id} className="group">
            <div className="relative aspect-video overflow-hidden border border-gold/25 bg-black transition-colors duration-300 group-hover:border-gold/60">
              <iframe
                src={`https://www.youtube.com/embed/${v.id}?rel=0`}
                title={v.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen referrerPolicy="strict-origin-when-cross-origin"
                loading="lazy"
                className="absolute inset-0 h-full w-full"
              />
            </div>
            <figcaption className="mt-3 text-center text-[0.6rem] uppercase tracking-[0.3em] text-gold/60">
              {v.title}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
