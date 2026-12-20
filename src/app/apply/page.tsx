import type { Metadata } from "next";
import { LeadQuiz } from "@/components/forms/LeadQuiz";
import { SITE } from "@/lib/data";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Оставить заявку",
  description:
    "Заявка Mayak Music: студия, трек, школа или релиз. Ответ в Telegram в день обращения.",
  path: "/apply",
});

type Props = {
  searchParams?: Promise<{ type?: string }> | { type?: string };
};

export default async function ApplyPage({ searchParams }: Props) {
  const params = await Promise.resolve(searchParams ?? {});
  const isCareer = params.type === "career";

  return (
    <div className="pt-28 pb-20 md:pt-32">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-2 md:px-6 lg:gap-16">
        <div>
          <div className="text-xs font-medium tracking-[0.18em] text-gold uppercase">
            {isCareer ? "Карьера · Mayak" : "Заявка"}
          </div>
          <h1 className="mt-3 font-display text-4xl md:text-5xl">
            {isCareer ? "Заявка на собеседование" : "Что тебе нужно?"}
          </h1>
          <p className="mt-4 max-w-md text-lg text-foreground/55">
            {isCareer
              ? "Расскажи о себе — свяжемся и пригласим на разговор."
              : "Три шага: цель, формат и контакт. Ответим в Telegram в день заявки."}
          </p>

          <div className="mt-10 space-y-4">
            {(isCareer
              ? [
                  "Ответ в Telegram в день заявки",
                  "Собеседование онлайн или на Красном Октябре",
                  "Ищем продюсеров, звук, видео, SMM и координацию",
                ]
              : [
                  "Ответ в мессенджере в день заявки",
                  "Понятная смета до начала работы",
                  "Можно начать со студии, курса или релиза",
                ]
            ).map((t) => (
              <div key={t} className="flex items-start gap-3 text-sm text-foreground/60">
                <span className="mt-0.5 text-gold">✓</span>
                {t}
              </div>
            ))}
          </div>

          <div className="mt-10 border border-foreground/10 bg-navy-elevated p-5 text-sm text-foreground/55">
            <div className="font-medium text-foreground/80">Или напиши сразу</div>
            <p className="mt-2 leading-7">
              {SITE.phones.map((p) => (
                <a key={p.href} href={p.href} className="mr-3 inline-flex min-h-11 items-center hover:text-gold">
                  {p.label}
                </a>
              ))}
              <br />
              <a href={`mailto:${SITE.email}`} className="inline-flex min-h-11 items-center hover:text-gold">
                {SITE.email}
              </a>
              <br />
              Telegram: {SITE.telegramHandle}
              <br />
              VK: mayak.music
            </p>
          </div>
        </div>

        <LeadQuiz />
      </div>
    </div>
  );
}
