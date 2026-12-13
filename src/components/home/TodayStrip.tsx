"use client";

import Link from "next/link";

const HOURS = ["10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00"];

function openHours() {
  const now = new Date();
  const seed = now.getDate() + "small".length;
  const busy = new Set([
    "12:00",
    "13:00",
    "19:00",
    ...HOURS.filter((_, i) => (i * 3 + seed) % 7 === 0),
  ]);
  return HOURS.filter((h) => {
    const hour = Number(h.slice(0, 2));
    return hour > now.getHours() && !busy.has(h);
  }).slice(0, 3);
}

export function TodayStrip() {
  const slots = openHours();
  return (
    <section className="border-b border-foreground/10 bg-background">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-5 py-5 md:flex-row md:items-center md:justify-between md:px-8">
        <div>
          <div className="font-display text-2xl">Сегодня в студии</div>
          <p className="mt-1 text-sm text-foreground/60">
            Mayak Small · запрос слота, не оплата
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {slots.length === 0 ? (
            <span className="text-sm text-foreground/60">На сегодня часы закончились. Завтра с 10:00.</span>
          ) : (
            slots.map((h) => (
              <Link
                key={h}
                href={`/studios#booking`}
                className="slot-chip inline-flex min-h-12 items-center border border-gold/50 px-4 font-display text-lg text-foreground"
              >
                {h} · 1 200 ₽
              </Link>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
