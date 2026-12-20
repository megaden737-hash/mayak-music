import type { Metadata } from "next";
import { SITE } from "@/lib/data";
import { pageMeta } from "@/lib/site";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  ...pageMeta({
    title: "Публичная оферта",
    description: "Условия оказания услуг Mayak Music: студия, продакшн, обучение и релиз.",
    path: "/offer",
  }),
  robots: { index: false, follow: true },
};

export default function OfferPage() {
  return (
    <Section className="pt-28 md:pt-32">
      <h1 className="font-display text-3xl md:text-5xl">Публичная оферта</h1>
      <div className="mt-8 max-w-3xl space-y-5 text-sm leading-relaxed text-foreground/70">
        <p>
          Настоящий документ является предложением {SITE.name} заключить договор
          на оказание услуг: аренда студии, звукозапись, продакшн, обучение и
          продвижение релизов — на условиях, опубликованных на сайте
          mayakmusic.moscow.
        </p>
        <h2 className="text-lg font-semibold text-foreground">Акцепт</h2>
        <p>
          Акцепт оферты — отправка заявки, бронирование слота или оплата счёта.
          Объём услуг, сроки и стоимость фиксируются в подтверждении: сообщении,
          договоре или счёте.
        </p>
        <h2 className="text-lg font-semibold text-foreground">Студия</h2>
        <p>
          Почасовые тарифы залов Small, Medium и Large указаны на странице студий.
          Заявка на сайте бронирует рассмотрение слота. Время подтверждается
          менеджером в Telegram.
        </p>
        <h2 className="text-lg font-semibold text-foreground">Другие услуги</h2>
        <p>
          Биты, песни, обучение и пакеты лейбла оказываются по ценам, указанным
          на соответствующих страницах, либо по согласованной смете для
          индивидуальных задач.
        </p>
        <h2 className="text-lg font-semibold text-foreground">Оплата и отказ</h2>
        <p>
          Оплата производится по счёту или иным согласованным способом. Перенос
          студийной сессии и отказ от услуги согласуются с менеджером заранее.
        </p>
        <h2 className="text-lg font-semibold text-foreground">Контакты</h2>
        <p>
          {SITE.email}, {SITE.phone}, {SITE.address}. Telegram {SITE.telegramHandle}.
        </p>
      </div>
    </Section>
  );
}
