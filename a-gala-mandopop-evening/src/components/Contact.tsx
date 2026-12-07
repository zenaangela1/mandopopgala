import { contacts, event } from "@/lib/content";

function SocialIcon({ kind }: { kind: "instagram" | "facebook" | "tiktok" }) {
  const paths = {
    instagram: (
      <>
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.6" cy="6.4" r="1.1" fill="currentColor" stroke="none" />
      </>
    ),
    facebook: <path d="M15.5 3h-2.8A3.7 3.7 0 009 6.7V9H6.5v3.5H9V21h3.8v-8.5h2.6l.5-3.5h-3.1V7a1 1 0 011-1h2.2V3z" fill="currentColor" stroke="none" />,
    tiktok: (
      <path d="M16.5 3c.3 2.2 1.7 3.7 4 4v3.2c-1.5 0-2.9-.5-4-1.3v6.3a5.9 5.9 0 11-5.9-5.9c.3 0 .7 0 1 .1v3.3a2.7 2.7 0 102 2.6V3h2.9z" fill="currentColor" stroke="none" />
    ),
  };

  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      {paths[kind]}
    </svg>
  );
}

export default function Contact() {
  const socialLinks: { kind: "instagram" | "facebook" | "tiktok"; href: string }[] = [
    { kind: "instagram", href: event.socials?.instagram || "https://instagram.com/colorasialive" },
    { kind: "facebook", href: event.socials?.facebook || "https://facebook.com/colorasialive" },
    { kind: "tiktok", href: event.socials?.tiktok || "https://tiktok.com/@colorasialive" },
  ];

  return (
    <section id="contact" className="bg-[#15100c] px-6 pt-6 pb-16 text-center">
      <div className="mx-auto max-w-md space-y-12">
        {contacts.map((group) => (
          <div key={group.title} className="space-y-4">
            <h3 className="font-serif text-lg sm:text-xl uppercase tracking-[0.08em] text-gold-light">
              {group.title}
            </h3>
            <div className="space-y-2.5">
              {group.lines.map((line, idx) => (
                <p key={idx} className="font-sans text-[14px] sm:text-[15px] text-white/80 tracking-wide">
                  {line}
                </p>
              ))}
            </div>
          </div>
        ))}

        <div className="pt-4 space-y-5">
          <div className="flex items-center justify-center gap-6">
            {socialLinks.map(({ kind, href }) => (
              <a
                key={kind}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={kind}
                className="text-gold-light transition-opacity hover:opacity-75"
              >
                <SocialIcon kind={kind} />
              </a>
            ))}
          </div>
          <p className="font-sans text-xs tracking-wider text-white/60">
            © COLORASIALIVE 2026. All rights reserved.
          </p>
        </div>
      </div>
    </section>
  );
}
