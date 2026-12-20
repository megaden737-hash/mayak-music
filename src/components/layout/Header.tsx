"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV, SITE } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { CitySwitcher } from "@/components/city/CitySwitcher";
import { useCity } from "@/components/city/CityProvider";

export function Header() {
  const pathname = usePathname();
  const { mode } = useCity();
  const [open, setOpen] = useState(false);
  const studiosLabel = mode === "world" ? "Услуги" : "Студии";

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-foreground/10 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-2 px-4 md:gap-3 md:px-8">
          <div className="flex min-w-0 items-center gap-2 md:gap-3">
            <Logo size="sm" />
            <CitySwitcher />
          </div>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Основное меню">
            {NAV.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(item.href + "/");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "text-sm transition-colors",
                    active ? "text-gold" : "text-foreground/70 hover:text-foreground",
                  )}
                >
                  {item.href === "/studios" ? studiosLabel : item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden md:block">
              <Button href={mode === "world" ? "/apply" : "/studios#booking"} size="sm">
                {mode === "world" ? "Обсудить проект" : "Забронировать зал"}
              </Button>
            </div>
            <div className="hidden sm:block">
              <ThemeToggle />
            </div>
            <button
              type="button"
              aria-label={open ? "Закрыть меню" : "Открыть меню"}
              aria-expanded={open}
              className="flex h-11 w-11 shrink-0 items-center justify-center border border-foreground/10 text-foreground lg:hidden"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      <div
        className={cn(
          "fixed inset-0 z-40 bg-background/96 backdrop-blur-xl transition duration-300 lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        <div className="flex h-full flex-col overflow-y-auto px-5 pt-24 pb-28">
          <nav className="flex flex-col gap-1" aria-label="Мобильное меню">
            {NAV.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "min-h-12 border-b border-transparent py-3 font-display text-4xl leading-none",
                    active ? "text-gold" : "text-foreground hover:text-gold",
                  )}
                >
                  {item.href === "/studios" ? studiosLabel : item.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-auto space-y-3 pt-8">
            <div className="flex items-center justify-between border border-foreground/10 px-4 py-3">
              <span className="text-sm text-foreground/60">Тема</span>
              <ThemeToggle />
            </div>
            <Button
              href={mode === "world" ? "/apply" : "/studios#booking"}
              size="lg"
              className="w-full"
            >
              {mode === "world" ? "Обсудить проект" : "Забронировать зал"}
            </Button>
            <Button href={SITE.telegram} variant="outline" size="lg" className="w-full">
              Telegram {SITE.telegramHandle}
            </Button>
            <p className="text-center text-sm text-foreground/40">{SITE.address}</p>
          </div>
        </div>
      </div>
    </>
  );
}
