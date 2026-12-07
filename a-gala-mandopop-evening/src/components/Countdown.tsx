"use client";

import { useEffect, useState } from "react";

function diff(target: number) {
  const now = Date.now();
  const t = Math.max(0, target - now);
  return {
    days: Math.floor(t / 86400000),
    hours: Math.floor((t / 3600000) % 24),
    minutes: Math.floor((t / 60000) % 60),
    seconds: Math.floor((t / 1000) % 60),
    done: t <= 0,
  };
}

export default function Countdown({ iso }: { iso: string }) {
  const [time, setTime] = useState<ReturnType<typeof diff> | null>(null);

  useEffect(() => {
    const target = new Date(iso).getTime();
    setTime(diff(target));
    const id = setInterval(() => setTime(diff(target)), 1000);
    return () => clearInterval(id);
  }, [iso]);

  if (!time) {
    return <div className="h-[76px]" aria-hidden />;
  }

  if (time.done) {
    return (
      <p className="label-caps animate-pulse">Ticket sales are now open</p>
    );
  }

  const cells = [
    { v: time.days, l: "Days" },
    { v: time.hours, l: "Hours" },
    { v: time.minutes, l: "Mins" },
    { v: time.seconds, l: "Secs" },
  ];

  return (
    <div className="flex items-stretch justify-center gap-3 sm:gap-5">
      {cells.map((c) => (
        <div
          key={c.l}
          className="flex min-w-[68px] flex-col items-center border border-gold/30 bg-black/40 px-3 py-3 sm:min-w-[84px] sm:px-5"
        >
          <span className="font-serif text-3xl font-medium text-gold-light sm:text-4xl">
            {String(c.v).padStart(2, "0")}
          </span>
          <span className="mt-1 text-[0.6rem] uppercase tracking-[0.25em] text-gold/70">
            {c.l}
          </span>
        </div>
      ))}
    </div>
  );
}
