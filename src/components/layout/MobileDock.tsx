"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarDays, Disc3, GraduationCap, Send } from "lucide-react";
import { cn } from "@/lib/utils";

const ITEMS = [
  { href: "/studios", label: "Студия", icon: CalendarDays, match: "/studios" },
  { href: "/creation", label: "Каталог", icon: Disc3, match: "/creation" },
  { href: "/learning", label: "Школа", icon: GraduationCap, match: "/learning" },
  { href: "/promotion", label: "Релиз", icon: Send, match: "/promotion" },
] as const;

export function MobileDock() {
  const pathname = usePathname();

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 border-t border-foreground/10 bg-background/95 px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur-xl md:hidden"
      aria-label="Быстрые действия"
    >
      <div className="mx-auto grid max-w-lg grid-cols-4 gap-1">
        {ITEMS.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.match || pathname.startsWith(item.match + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex min-h-14 flex-col items-center justify-center gap-1 text-[11px]",
                active ? "text-gold" : "text-foreground/55",
              )}
            >
              <Icon size={18} />
              {item.href === "/studios" ? (
                <>
                  <span className="only-moscow">Студия</span>
                  <span className="only-world">Услуги</span>
                </>
              ) : (
                item.label
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
