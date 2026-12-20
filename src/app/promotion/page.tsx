import type { Metadata } from "next";
import { Masthead } from "@/components/ui/Masthead";
import { ExternalLink } from "lucide-react";
import { LABEL_STATS, PROMO_PACKAGES, SITE } from "@/lib/data";
import { formatPrice } from "@/lib/utils";
import { pageMeta } from "@/lib/site";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { LeadQuiz } from "@/components/forms/LeadQuiz";
import { DistributionForm } from "@/components/promotion/DistributionForm";
import { cn } from "@/lib/utils";

export const metadata: Metadata = pageMeta({
  title: "Лейбл",
  description:
    "Mayak Label: 200+ релизов, дистрибуция от 3 900 ₽, плейлисты и промо.",
  path: "/promotion",
});

export default function PromotionPage() {
  return (
    <>
      <Masthead
        index="04 — Лейбл"
        kicker="200+ релизов на Яндекс Музыке"
        title="Выпустить трек"
        text="Выбери пакет, заполни форму и пришли ссылки на трек и обложку. После проверки выложим релиз на площадки."
        image="/images/studios/hero.jpg"
        imageAlt="Студия Mayak Music"
        actions={
          <>
            <Button href="#packages" size="lg">
              Смотреть пакеты
            </Button>
            <Button href="#upload" variant="outline" size="lg" className="border-[#f4efe6]/45 !text-[#f4efe6]">
              Отправить релиз
            </Button>
          </>
        }
      />

      <Section id="label-proof" className="pt-10 pb-4">
        <div className="flex flex-col gap-4 border border-foreground/10 bg-navy-elevated p-6 sm:flex-row sm:items-center sm:justify-between md:p-8">
          <div>
            <div className="text-xs font-medium tracking-[0.16em] text-gold uppercase">
              Mayak Label
            </div>
            <p className="mt-2 font-display text-xl md:text-2xl">
              Наш лейбл выпустил {LABEL_STATS.releases} релизов
            </p>
            <p className="mt-1 max-w-lg text-sm text-foreground/55">
              Каталог на площадках — живые релизы артистов Mayak.
            </p>
          </div>
          <a
            href={LABEL_STATS.yandexUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 border border-foreground/15 bg-background px-5 py-3 text-sm font-semibold text-foreground transition hover:border-gold/40 hover:bg-gold-soft"
          >
            {LABEL_STATS.yandexLabel}
            <ExternalLink size={16} />
          </a>
        </div>
      </Section>

      <Section id="packages" className="pt-0">
        <SectionHeader
          eyebrow="Пакеты"
          title="Тарифы лейбла"
          description="Можно начать с дистрибуции и добавить промо."
        />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {PROMO_PACKAGES.map((p) => (
            <article
              key={p.id}
              className={cn(
                "relative flex flex-col border p-6",
                p.popular ? "border-gold/40 bg-gold/5" : "border-foreground/10 bg-navy-elevated",
              )}
            >
              {p.popular && (
                <span className="absolute -top-3 left-6 bg-gold px-3 py-1 text-[11px] font-bold tracking-wide text-[var(--gold-on)] uppercase">
                  Хит
                </span>
              )}
              <h3 className="font-display text-xl">{p.title}</h3>
              <div className="mt-2 font-display text-3xl">{formatPrice(p.price)}</div>
              <p className="mt-3 text-sm text-foreground/55">{p.description}</p>
              <ul className="mt-5 flex-1 space-y-2 text-sm text-foreground/60">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <span className="text-gold">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <Button
                href={p.id === "distro" ? "#upload" : "/apply"}
                variant={p.popular ? "primary" : "outline"}
                size="sm"
                className="mt-6 w-full"
              >
                {p.id === "distro" ? "Отправить трек" : "Выбрать"}
              </Button>
            </article>
          ))}
        </div>
      </Section>

      <Section id="upload">
          <div className="mb-8 max-w-2xl">
            <div className="text-xs font-medium tracking-[0.18em] text-gold uppercase">Релиз</div>
            <h2 className="mt-2 font-display text-3xl md:text-4xl">Форма релиза</h2>
            <p className="mt-3 text-foreground/55">
              Укажи метаданные и ссылки на трек и обложку. Менеджер проверит материалы
              и подтвердит отгрузку в Telegram {SITE.telegramHandle}.
            </p>
          </div>
          <div className="mx-auto max-w-3xl">
            <DistributionForm />
          </div>
      </Section>

      <Section>
        <SectionHeader eyebrow="Этапы" title="Как мы ведём релиз" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["01", "Заявка", "Форма на сайте и ссылки на материалы."],
            ["02", "Проверка", "Метаданные, обложка, качество звука."],
            ["03", "Запуск", "Дистрибуция и при необходимости промо."],
            ["04", "Отчёт", "Стримы, плейлисты, рекомендации."],
          ].map(([n, t, d]) => (
            <div key={n} className="border border-foreground/10 bg-navy-elevated p-5">
              <div className="font-mono text-sm text-gold">{n}</div>
              <div className="mt-3 font-semibold">{t}</div>
              <p className="mt-1 text-sm text-foreground/50">{d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="release" className="pb-24">
        <div className="grid items-start gap-8 md:grid-cols-2">
          <div>
            <div className="text-xs font-medium tracking-[0.18em] text-gold uppercase">
              Нужен совет
            </div>
            <h2 className="mt-3 font-display text-3xl md:text-4xl">
              Не уверен в пакете — пройди короткий квиз
            </h2>
            <p className="mt-4 text-foreground/55">
              Или сразу заполни форму релиза. Дистрибуция — {formatPrice(PROMO_PACKAGES[0].price)}.
            </p>
            <div className="mt-8 space-y-3 text-sm text-foreground/50">
              <div className="border border-foreground/10 bg-navy-elevated px-4 py-3">
                Spotify · Apple · VK · Яндекс · TikTok · 150+
              </div>
              <div className="border border-foreground/10 bg-navy-elevated px-4 py-3">
                Telegram менеджера: {SITE.telegramHandle}
              </div>
            </div>
          </div>
          <LeadQuiz />
        </div>
      </Section>
    </>
  );
}
