import type { Metadata } from "next";
import { Gift } from "lucide-react";
import { Masthead } from "@/components/ui/Masthead";
import { CREATION_SERVICES } from "@/lib/data";
import { formatPrice } from "@/lib/utils";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Marketplace } from "@/components/creation/Marketplace";

export const metadata: Metadata = {
  title: "Мастерская",
  description:
    "Биты, песни под ключ, дизайн и съёмки. Маркетплейс готовых треков Mayak Music.",
};

export default function CreationPage() {
  return (
    <>
      <Masthead
        index="02 — Мастерская"
        kicker="Биты, песни, обложки, рилсы"
        title="Купи или закажи"
        text="Аудиофайлов на сайте нет — отрывок пришлём в Telegram. Цена и состав пакета видны до заявки."
        image="/images/studios/creation-hero.jpg"
        imageAlt="Мастерская Mayak"
        actions={
          <>
            <Button href="#marketplace" size="lg">
              Каталог
            </Button>
            <Button href="#services" variant="outline" size="lg">
              Услуги под ключ
            </Button>
          </>
        }
      />

      {/* Lead magnets */}
      <Section className="pt-0">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="flex items-start gap-4 rounded-3xl border border-gold/20 bg-gold/5 p-6">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gold !text-white">
              <Gift size={20} />
            </div>
            <div>
              <h3 className="font-semibold">5 бесплатных битов</h3>
              <p className="mt-1 text-sm text-foreground/55">
                Оставь заявку — пришлём пак в Telegram. Для практики и демо.
              </p>
              <Button href="/apply" size="sm" className="mt-4">
                Запросить пак
              </Button>
            </div>
          </div>
          <div className="rounded-3xl border border-foreground/10 bg-navy-elevated p-6">
            <h3 className="font-semibold">Прайс на продакшн</h3>
            <p className="mt-1 text-sm text-foreground/55">
              Актуальные пакеты на сайте. Нужен PDF или кастом — напиши менеджеру.
            </p>
            <Button href="/apply" variant="outline" size="sm" className="mt-4">
              Запросить прайс
            </Button>
          </div>
        </div>
      </Section>

      <Section id="services" className="pt-0">
        <SectionHeader
          eyebrow="Под ключ"
          title="4 услуги для релиза"
          description="Фиксированные пакеты. Без «от» и размытых смет."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CREATION_SERVICES.map((s) => (
            <div
              key={s.title}
              className="flex flex-col rounded-3xl border border-foreground/10 bg-navy-elevated p-6"
            >
              <h3 className="font-display text-xl font-semibold">{s.title}</h3>
              <div className="mt-2 font-display text-2xl font-semibold text-gold">
                {formatPrice(s.price)}
              </div>
              <ul className="mt-4 flex-1 space-y-2 text-sm text-foreground/55">
                {s.items.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="text-gold">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <Button href="/apply" size="sm" className="mt-6 w-full">
                Заказать
              </Button>
            </div>
          ))}
        </div>
      </Section>

      <Section className="pb-24">
        <Marketplace />
      </Section>
    </>
  );
}
