import type { Metadata } from "next";
import { SITE } from "@/lib/data";
import { pageMeta } from "@/lib/site";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  ...pageMeta({
    title: "Политика конфиденциальности",
    description: "Как Mayak Music обрабатывает персональные данные заявок и обращений.",
    path: "/privacy",
  }),
  robots: { index: false, follow: true },
};

export default function PrivacyPage() {
  return (
    <Section className="pt-28 md:pt-32">
      <h1 className="font-display text-3xl md:text-5xl">Политика конфиденциальности</h1>
      <div className="mt-8 max-w-3xl space-y-5 text-sm leading-relaxed text-foreground/70">
        <p>
          Настоящая политика описывает, как {SITE.name} обрабатывает персональные
          данные, которые ты передаёшь через сайт mayakmusic.moscow, формы заявок,
          телефон и мессенджеры.
        </p>
        <h2 className="text-lg font-semibold text-foreground">Какие данные собираем</h2>
        <p>
          Имя, телефон, email или Telegram, содержание заявки, сведения о релизе
          или брони, а также технические данные посещения: IP-адрес, cookie и
          метрики, если подключена аналитика.
        </p>
        <h2 className="text-lg font-semibold text-foreground">Зачем обрабатываем</h2>
        <p>
          Чтобы ответить на заявку, подтвердить бронь студии, согласовать запись,
          обучение, продакшн или релиз, выставить счёт и улучшить работу сайта.
          Данные не продаём третьим лицам.
        </p>
        <h2 className="text-lg font-semibold text-foreground">Кому можем передать</h2>
        <p>
          Данные могут быть переданы сервисам связи и аналитики, которые помогают
          обработать заявку, а также по требованию закона. Доступ сотрудников
          ограничен задачами по заявке.
        </p>
        <h2 className="text-lg font-semibold text-foreground">Срок хранения и права</h2>
        <p>
          Данные хранятся столько, сколько нужно для исполнения запроса и
          требований закона. Ты можешь запросить уточнение, ограничение обработки
          или удаление данных.
        </p>
        <h2 className="text-lg font-semibold text-foreground">Контакты</h2>
        <p>
          {SITE.name}, {SITE.address}. Телефон: {SITE.phone}. Email:{" "}
          <a href={`mailto:${SITE.email}`} className="text-gold">
            {SITE.email}
          </a>
          . Telegram: {SITE.telegramHandle}.
        </p>
      </div>
    </Section>
  );
}
