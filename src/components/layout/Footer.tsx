import Link from "next/link";
import { NAV, SITE } from "@/lib/data";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";

const socials = [
  { label: "Telegram", href: SITE.telegram },
  { label: "Instagram", href: SITE.instagram },
  { label: "VK", href: SITE.vk },
  { label: "YouTube", href: SITE.youtube },
];

export function Footer() {
  return (
    <footer className="border-t border-foreground/10 bg-navy pb-[calc(5.5rem+env(safe-area-inset-bottom))] md:pb-0">
      <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-8 md:py-20">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo size="md" />
            <p className="mt-2 text-sm text-foreground/45">{SITE.tagline}</p>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-foreground/55">
              Студии, создание, обучение и продвижение. Москва, Красный Октябрь ·
              с {SITE.since}.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <Button href="/studios#booking" size="md">
                Забронировать зал
              </Button>
              <Button href={SITE.telegram} variant="outline" size="md">
                Telegram
              </Button>
            </div>
          </div>

          <div className="md:col-span-2">
            <div className="mb-4 text-xs font-medium tracking-[0.18em] text-foreground/40 uppercase">
              Навигация
            </div>
            <ul className="space-y-1">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-11 min-w-11 items-center text-sm text-foreground/70 transition hover:text-gold"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/apply"
                  className="inline-flex min-h-11 min-w-11 items-center text-sm text-foreground/70 transition hover:text-gold"
                >
                  Оставить заявку
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <div className="mb-4 text-xs font-medium tracking-[0.18em] text-foreground/40 uppercase">
              Контакты
            </div>
            <ul className="space-y-1 text-sm text-foreground/70">
              <li className="py-2">{SITE.address}</li>
              {SITE.metro.map((m) => (
                <li key={m} className="py-1 text-foreground/45">
                  {m}
                </li>
              ))}
              {SITE.phones.map((p) => (
                <li key={p.href}>
                  <a href={p.href} className="inline-flex min-h-11 items-center transition hover:text-gold">
                    {p.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="inline-flex min-h-11 items-center transition hover:text-gold"
                >
                  {SITE.email}
                </a>
              </li>
              <li>
                <a href={SITE.telegram} className="inline-flex min-h-11 items-center transition hover:text-gold">
                  Telegram {SITE.telegramHandle}
                </a>
              </li>
              <li>
                <a href={SITE.vk} className="inline-flex min-h-11 items-center transition hover:text-gold">
                  VK mayak.music
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <div className="mb-4 text-xs font-medium tracking-[0.18em] text-foreground/40 uppercase">
              Соцсети
            </div>
            <ul className="space-y-1">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 min-w-11 items-center text-sm text-foreground/70 transition hover:text-gold"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-foreground/10 pt-6 text-xs text-foreground/35 sm:flex-row sm:items-center sm:justify-between">
          <div>© {new Date().getFullYear()} Mayak Music. Все права защищены.</div>
          <div className="flex flex-wrap gap-4">
            <Link href="/privacy" className="inline-flex min-h-11 min-w-11 items-center hover:text-foreground/60">
              Политика конфиденциальности
            </Link>
            <Link href="/offer" className="inline-flex min-h-11 min-w-11 items-center hover:text-foreground/60">
              Оферта
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
