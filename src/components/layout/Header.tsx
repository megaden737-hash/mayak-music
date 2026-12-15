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
import { CityButton } from "@/components/city/CityGate";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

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
      <header className="fixed inset-x-0 top-0 z-50 border-b border-foreground/10 bg-background/75 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 md:px-8">
          <div className="flex items-baseline gap-4">
            <Logo size="sm" />
            <CityButton className="text-xs text-foreground/70 underline decoration-foreground/20 underline-offset-4 hover:text-gold" />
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
                  {item.href === "/studios" ? (
                    <>
                      <span className="only-moscow">Студии</span>
                      <span className="only-world">Услуги</span>
                    </>
                  ) : (
                    item.label
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle className="hidden sm:flex" />
            <button
              type="button"
              aria-label={open ? "Закрыть меню" : "Открыть меню"}
              aria-expanded={open}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-foreground/10 text-foreground lg:hidden"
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
        <div className="flex h-full flex-col px-6 pt-24 pb-10">
          <nav className="flex flex-col gap-1" aria-label="Мобильное меню">
            {NAV.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "border-b border-transparent py-3 font-display text-4xl leading-none",
                    active ? "text-gold" : "text-foreground hover:text-gold",
                  )}
                >
                  {item.href === "/studios" ? (
                    <>
                      <span className="only-moscow">Студии</span>
                      <span className="only-world">Услуги</span>
                    </>
                  ) : (
                    item.label
                  )}
                </Link>
              );
            })}
          </nav>
          <div className="mt-auto space-y-3">
            <div className="flex items-center justify-between rounded-2xl border border-foreground/10 px-4 py-3">
              <span className="text-sm text-foreground/60">Тема</span>
              <ThemeToggle />
            </div>
            <Button href="/studios#booking" size="lg" className="w-full">
              Забронировать студию
            </Button>
            <Button href="/apply" variant="outline" size="lg" className="w-full">
              Оставить заявку
            </Button>
            <p className="text-center text-sm text-foreground/40">{SITE.address}</p>
          </div>
        </div>
      </div>
    </>
  );
}
