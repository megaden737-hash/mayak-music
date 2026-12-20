"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarDays, Disc3, GraduationCap, Send } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCity } from "@/components/city/CityProvider";

const ITEMS = [
  { href: "/studios", moscow: "Залы", world: "Услуги", icon: CalendarDays },
  { href: "/creation", moscow: "Биты", world: "Биты", icon: Disc3 },
  { href: "/learning", moscow: "Школа", world: "Школа", icon: GraduationCap },
  { href: "/promotion", moscow: "Релиз", world: "Релиз", icon: Send },
] as const;

export function MobileDock() {
  const pathname = usePathname();
  const { mode } = useCity();

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 border-t border-foreground/10 bg-background/95 px-2 pt-1.5 pb-[max(0.55rem,env(safe-area-inset-bottom))] backdrop-blur-xl md:hidden"
      aria-label="Быстрые действия"
    >
      <div className="mx-auto grid max-w-lg grid-cols-4 gap-1">
        {ITEMS.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href || pathname.startsWith(item.href + "/");
          const label = mode === "world" ? item.world : item.moscow;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex min-h-14 flex-col items-center justify-center gap-1 text-[11px] font-medium",
                active ? "text-gold" : "text-foreground/70",
              )}
            >
              <Icon size={18} aria-hidden />
              <span>{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
