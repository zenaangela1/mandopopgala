import { contacts, event } from "@/lib/content";

function SocialIcon({ kind }: { kind: "instagram" | "facebook" | "tiktok" }) {
  const paths: Record<string, React.ReactNode> = {
    instagram: (
      <>
        <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.6" cy="6.4" r="1.1" fill="currentColor" stroke="none" />
      </>
    ),
    facebook: <path d="M15.5 3h-2.8A3.7 3.7 0 009 6.7V9H6.5v3.5H9V21h3.8v-8.5h2.6l.5-3.5h-3.1V7a1 1 0 011-1h2.2V3z" />,
    tiktok: (
      <path d="M16.5 3c.3 2.2 1.7 3.7 4 4v3.2c-1.5 0-2.9-.5-4-1.3v6.3a5.9 5.9 0 11-5.9-5.9c.3 0 .7 0 1 .1v3.3a2.7 2.7 0 102 2.6V3h2.9z" />
    ),
  };
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
      {paths[kind]}
    </svg>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-24 sm:px-8 sm:py-32">
      <div className="text-center">
        <p className="label-caps">Contact</p>
        <h2 className="mt-4 font-serif text-4xl font-light text-gold-light sm:text-5xl">
          Hubungi Kami
        </h2>
        <div className="gold-hairline mx-auto mt-6 w-32" />
      </div>

      <div className="mt-14 grid gap-px border border-gold/15 bg-gold/15 sm:grid-cols-2 lg:grid-cols-4">
        {contacts.map((c) => (
          <div key={c.title} className="bg-[#0a0705] px-6 py-8">
            <h3 className="font-serif text-lg font-medium text-gold-light">{c.title}</h3>
            <div className="gold-hairline mt-3 w-10" />
            <ul className="mt-4 space-y-2">
              {c.lines.map((l) => (
                <li key={l} className="text-[0.78rem] leading-relaxed text-white/60">
                  {l}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Social */}
      <div className="mt-14 flex flex-col items-center gap-5">
        <p className="text-[0.65rem] uppercase tracking-[0.3em] text-white/40">
          Follow us · {event.social.handle}
        </p>
        <div className="flex gap-4">
          {(
            [
              ["instagram", event.social.instagram],
              ["facebook", event.social.facebook],
              ["tiktok", event.social.tiktok],
            ] as const
          ).map(([kind, href]) => (
            <a
              key={kind}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={kind}
              className="flex h-11 w-11 items-center justify-center border border-gold/30 text-gold transition-all hover:border-gold hover:bg-gold hover:text-[#0a0705]"
            >
              <SocialIcon kind={kind} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
