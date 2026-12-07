import { event } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="border-t border-gold/10 bg-[#070503]">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 py-10 text-center">
        <p className="font-serif text-lg text-gold/70">{event.name}</p>
        <p className="text-[0.6rem] uppercase tracking-[0.3em] text-white/30">
          Presented by {event.organizer}
        </p>
        <p className="text-[0.65rem] text-white/30">
          © 2026 {event.organizer}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
