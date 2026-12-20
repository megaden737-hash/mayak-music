"use client";

import { useState } from "react";
import {
  LEARNING_EVENTS,
  LEARNING_LIVE,
  LEARNING_ONDEMAND,
  LEARNING_SINGLE,
  SITE,
} from "@/lib/data";
import { isUpcomingEvent } from "@/lib/events";
import { submitLead } from "@/lib/leads";
import { formatPrice, ruCount } from "@/lib/utils";
import {
  FIELD_ERRORS,
  isValidName,
  isValidPhoneOrTelegram,
} from "@/lib/validation";
import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/forms/fields";
import { cn } from "@/lib/utils";

const DIRS = [
  { id: "vocal", title: "Вокал", line: "Голос, дыхание, подача" },
  { id: "sound", title: "Звукорежиссура", line: "Запись и сведение" },
  { id: "beats", title: "Битмейкинг", line: "Бит с нуля" },
  { id: "solfege", title: "Сольфеджио", line: "Слух и теория" },
  { id: "guitar", title: "Гитара", line: "Инструмент, без спешки" },
  { id: "drums", title: "Барабаны", line: "Ритм и координация" },
  { id: "mgmt", title: "Менеджмент", line: "Релизы и команда" },
  { id: "dj", title: "Диджеинг", line: "Сет и программа" },
] as const;

export function SchoolEntry() {
  const [dir, setDir] = useState<(typeof DIRS)[number]["id"]>("vocal");
  const [place, setPlace] = useState<"studio" | "online">("studio");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [fieldErrors, setFieldErrors] = useState<{ name?: string; phone?: string }>({});
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const current = DIRS.find((d) => d.id === dir) ?? DIRS[0];
  const upcoming = LEARNING_EVENTS.filter((event) => isUpcomingEvent(event.date));

  function choose(id: (typeof DIRS)[number]["id"]) {
    setDir(id);
    document.getElementById("trial")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (sending) return;
    const nextErrors: typeof fieldErrors = {};
    if (!isValidName(name)) nextErrors.name = FIELD_ERRORS.name;
    if (!isValidPhoneOrTelegram(phone)) nextErrors.phone = FIELD_ERRORS.phone;
    setFieldErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setSending(true);
    setError(null);
    const result = await submitLead({
      type: "contact",
      name,
      phone,
      message: `Пробный урок · ${current.title} · ${place === "studio" ? "в студии" : "онлайн"}`,
      meta: {
        direction: current.title,
        place: place === "studio" ? "студия" : "онлайн",
        offer: "пробный урок 45 мин",
      },
    });
    setSending(false);
    if (!result.ok) {
      setError(result.error || "Не отправилось. Напиши в Telegram.");
      return;
    }
    setSent(true);
  }

  return (
    <>
      <section className="border-b border-foreground/10">
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-24">
          <div className="text-sm text-gold">Направления</div>
          <h2 className="mt-3 max-w-[14ch] font-display text-4xl leading-[0.92] md:text-6xl">
            Чему можно научиться
          </h2>
          <p className="mt-4 max-w-md text-foreground/65">
            Выбери направление и запишись на пробный урок.
          </p>
          <div className="mt-10 grid sm:grid-cols-2">
            {DIRS.map((item, i) => {
              const active = dir === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => choose(item.id)}
                  className={cn(
                    "group flex min-h-20 items-end justify-between gap-4 border-t border-foreground/10 px-1 py-6 text-left transition md:px-4",
                    i % 2 === 1 && "sm:border-l sm:border-foreground/10",
                    active && "bg-gold/10",
                  )}
                >
                  <span>
                    <span className="block font-mono text-xs text-gold">0{i + 1}</span>
                    <span className="mt-2 block font-display text-3xl leading-none md:text-4xl">
                      {item.title}
                    </span>
                  </span>
                  <span className="pb-1 text-sm text-foreground/50 group-hover:text-foreground">
                    {item.line}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-b border-foreground/10">
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-20">
          <h2 className="font-display text-4xl md:text-5xl">Живые курсы</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {LEARNING_LIVE.map((course) => (
              <article key={course.title} className="border border-foreground/10 bg-navy-elevated p-6">
                <div className="text-sm text-gold">
                  {course.format} · {course.duration}
                </div>
                <h3 className="mt-2 font-display text-3xl">{course.title}</h3>
                <p className="mt-3 text-sm text-foreground/60">{course.description}</p>
                <ul className="mt-4 space-y-1 text-sm text-foreground/70">
                  {course.includes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="mt-5 font-display text-2xl">{formatPrice(course.price)}</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-foreground/10">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-16 md:grid-cols-2 md:px-10 md:py-20">
          <div>
            <h2 className="font-display text-4xl md:text-5xl">Записанные курсы</h2>
            <div className="mt-8 space-y-4">
              {LEARNING_ONDEMAND.map((course) => (
                <article key={course.title} className="border border-foreground/10 p-5">
                  <h3 className="font-display text-2xl">{course.title}</h3>
                  <p className="mt-2 text-sm text-foreground/60">{course.description}</p>
                  <p className="mt-3 text-sm text-foreground/50">
                    {course.duration} · {ruCount(course.lessons, "урок", "урока", "уроков")}
                  </p>
                  <div className="mt-3 font-semibold">{formatPrice(course.price)}</div>
                </article>
              ))}
            </div>
          </div>
          <div>
            <h2 className="font-display text-4xl md:text-5xl">Разовые уроки</h2>
            <div className="mt-8 space-y-4">
              {LEARNING_SINGLE.map((lesson) => (
                <article key={lesson.title} className="border border-foreground/10 p-5">
                  <h3 className="font-display text-2xl">{lesson.title}</h3>
                  <p className="mt-2 text-sm text-foreground/60">{lesson.description}</p>
                  <p className="mt-3 text-sm text-foreground/50">
                    {lesson.duration} · {lesson.format}
                  </p>
                  <div className="mt-3 font-semibold">{formatPrice(lesson.price)}</div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {upcoming.length > 0 && (
        <section className="border-b border-foreground/10">
          <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10">
            <h2 className="font-display text-4xl md:text-5xl">Ближайшие события</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {upcoming.map((event) => (
                <article key={event.title} className="border border-foreground/10 p-5">
                  <div className="text-sm text-gold">
                    {event.date} · {event.format}
                  </div>
                  <h3 className="mt-2 font-display text-2xl">{event.title}</h3>
                  <p className="mt-2 text-sm text-foreground/60">{event.description}</p>
                  <div className="mt-3 font-semibold">{event.priceLabel}</div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section id="trial" className="scroll-mt-24">
        <div className="mx-auto grid max-w-[1440px] lg:grid-cols-2">
          <div className="px-5 py-16 md:px-10 md:py-24">
            <div className="text-sm text-gold">45 минут · бесплатно</div>
            <h2 className="mt-3 font-display text-4xl leading-[0.92] md:text-6xl">
              Пробное занятие
            </h2>
            <p className="mt-5 max-w-md text-lg text-foreground/70">
              Познакомишься с преподавателем и поймёшь формат. Онлайн или в студии
              на Красном Октябре.
            </p>
            <ul className="mt-8 space-y-3 text-foreground/75">
              <li>Любое направление из списка</li>
              <li>Онлайн или в студии</li>
              <li>Ответим в Telegram в день заявки</li>
            </ul>
          </div>

          <div className="border-t border-foreground/10 px-5 py-16 md:px-10 lg:border-t-0 lg:border-l">
            {sent ? (
              <div>
                <h3 className="font-display text-4xl leading-[0.95]">Заявка принята</h3>
                <p className="mt-4 text-foreground/70">
                  Пробный по направлению «{current.title}». Ответим в Telegram.
                </p>
                <a
                  href={SITE.telegram}
                  className="mt-6 inline-flex min-h-11 items-center text-gold"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {SITE.telegramHandle} →
                </a>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="flex flex-col gap-5">
                <div>
                  <div className="text-sm text-foreground/50">Направление</div>
                  <div className="mt-2 font-display text-3xl">{current.title}</div>
                </div>
                <div className="flex gap-2">
                  {(
                    [
                      ["studio", "В студии"],
                      ["online", "Онлайн"],
                    ] as const
                  ).map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setPlace(id)}
                      className={cn(
                        "min-h-11 border px-4 text-sm",
                        place === id
                          ? "border-gold bg-gold text-[var(--gold-on)]"
                          : "border-foreground/20 text-foreground/70",
                      )}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <TextField
                  label="Имя"
                  value={name}
                  onChange={setName}
                  error={fieldErrors.name}
                />
                <TextField
                  label="Телефон или Telegram"
                  value={phone}
                  onChange={setPhone}
                  error={fieldErrors.phone}
                  placeholder="+7… или @ник"
                />
                {error && <p className="text-sm text-red-400">{error}</p>}
                <Button type="submit" size="lg" disabled={sending}>
                  {sending ? "Отправляем…" : "Записаться на пробный"}
                </Button>
                <p className="text-sm text-foreground/45">
                  Подтвердим время в Telegram {SITE.telegramHandle}.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
