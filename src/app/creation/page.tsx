import type { Metadata } from "next";
import { Masthead } from "@/components/ui/Masthead";
import { CREATION_SERVICES } from "@/lib/data";
import { formatPrice } from "@/lib/utils";
import { pageMeta } from "@/lib/site";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Marketplace } from "@/components/creation/Marketplace";

export const metadata: Metadata = pageMeta({
  title: "Мастерская",
  description:
    "Биты от 6 500 ₽, песни под ключ, обложки и съёмки. Каталог Mayak Music.",
  path: "/creation",
});

export default function CreationPage() {
  return (
    <>
      <Masthead
        index="02 — Мастерская"
        kicker="Биты, песни, обложки, рилсы"
        title="Купи или закажи"
        text="Готовые биты и песни с ценой на карточке. Сниппет пришлём в Telegram — так удобнее послушать до покупки."
        image="/images/studios/creation-hero.jpg"
        imageAlt="Мастерская Mayak"
        actions={
          <>
            <Button href="#marketplace" size="lg">
              Каталог
            </Button>
            <Button href="#services" variant="outline" size="lg" className="border-[#f4efe6]/45 !text-[#f4efe6]">
              Услуги под ключ
            </Button>
          </>
        }
      />

      <Section className="pt-10">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="border border-gold/20 bg-gold/5 p-6">
            <h3 className="font-semibold">5 бесплатных битов</h3>
            <p className="mt-1 text-sm text-foreground/55">
              Оставь заявку — пришлём пак в Telegram для практики и демо.
            </p>
            <Button href="/apply" size="sm" className="mt-4">
              Запросить пак
            </Button>
          </div>
          <div className="border border-foreground/10 bg-navy-elevated p-6">
            <h3 className="font-semibold">Прайс на продакшн</h3>
            <p className="mt-1 text-sm text-foreground/55">
              Актуальные пакеты собраны ниже. Если нужен кастом — напиши менеджеру.
            </p>
            <Button href="/apply" variant="outline" size="sm" className="mt-4">
              Обсудить задачу
            </Button>
          </div>
        </div>
      </Section>

      <Section id="services" className="pt-0">
        <SectionHeader
          eyebrow="Под ключ"
          title="4 услуги для релиза"
          description="Фиксированные пакеты с составом работ."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CREATION_SERVICES.map((s) => (
            <div key={s.title} className="flex flex-col border border-foreground/10 bg-navy-elevated p-6">
              <h3 className="font-display text-xl">{s.title}</h3>
              <div className="mt-2 font-display text-2xl text-gold">{formatPrice(s.price)}</div>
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
