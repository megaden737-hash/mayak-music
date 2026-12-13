"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarDays, Disc3, Send } from "lucide-react";
import { cn } from "@/lib/utils";

const ITEMS = [
  { href: "/studios#booking", label: "Бронь", icon: CalendarDays, match: "/studios" },
  { href: "/creation", label: "Каталог", icon: Disc3, match: "/creation" },
  { href: "/apply", label: "Заявка", icon: Send, match: "/apply" },
] as const;

export function MobileDock() {
  const pathname = usePathname();

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 border-t border-foreground/10 bg-background/95 px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur-xl md:hidden"
      aria-label="Быстрые действия"
    >
      <div className="mx-auto grid max-w-md grid-cols-3 gap-1">
        {ITEMS.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.match || pathname.startsWith(item.match + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-2xl text-[11px] font-semibold",
                active ? "bg-gold/10 text-gold" : "text-foreground/70",
              )}
            >
              <Icon size={18} />
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
