"use client";

import { useState } from "react";
import { SITE } from "@/lib/data";
import { submitLead } from "@/lib/leads";
import { Button } from "@/components/ui/Button";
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
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const current = DIRS.find((d) => d.id === dir) ?? DIRS[0];

  function choose(id: (typeof DIRS)[number]["id"]) {
    setDir(id);
    document.getElementById("trial")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (sending) return;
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
          <h2 className="mt-3 max-w-[14ch] font-display text-5xl leading-[0.9] md:text-7xl">
            Чему можно научиться
          </h2>
          <p className="mt-4 max-w-md text-foreground/65">
            Выбери одно. Цены курсов здесь нет — сначала пробный, потом решите вместе.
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
                    "group flex items-end justify-between gap-4 border-t border-foreground/10 px-1 py-6 text-left transition md:px-4",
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

      <section id="trial" className="scroll-mt-20">
        <div className="mx-auto grid max-w-[1440px] lg:grid-cols-2">
          <div className="px-5 py-16 md:px-10 md:py-24">
            <div className="text-sm text-gold">45 минут · бесплатно</div>
            <h2 className="mt-3 font-display text-5xl leading-[0.9] md:text-6xl">
              Пробное занятие
            </h2>
            <p className="mt-5 max-w-md text-lg text-foreground/70">
              Познакомишься с преподавателем и поймёшь, твоё это или нет. Никакого абонемента и оплаты на сайте.
            </p>
            <ul className="mt-8 space-y-3 text-foreground/75">
              <li>Любое направление из списка</li>
              <li>Онлайн или в студии на Красном Октябре</li>
              <li>Ответим в Telegram в день заявки</li>
            </ul>
          </div>

          <div className="border-t border-foreground/10 px-5 py-16 md:px-10 lg:border-t-0 lg:border-l">
            {sent ? (
              <div>
                <h3 className="font-display text-4xl leading-[0.95]">Заявка ушла</h3>
                <p className="mt-4 text-foreground/70">
                  Пробный по направлению «{current.title}». Если ответа нет, напиши сам.
                </p>
                <a href={SITE.telegram} className="mt-6 inline-block text-gold" target="_blank" rel="noopener noreferrer">
                  {SITE.telegramHandle} →
                </a>
              </div>
            ) : (
              <form onSubmit={submit} className="flex flex-col gap-5">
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
                        "h-11 border px-4 text-sm",
                        place === id
                          ? "border-gold bg-gold text-[var(--gold-on)]"
                          : "border-foreground/20 text-foreground/70",
                      )}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <input
                  required
                  placeholder="Имя"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="h-14 border border-foreground/15 bg-transparent px-4 text-base outline-none focus:border-gold"
                />
                <input
                  required
                  placeholder="Телефон или Telegram"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="h-14 border border-foreground/15 bg-transparent px-4 text-base outline-none focus:border-gold"
                />
                {error && <p className="text-sm text-red-400">{error}</p>}
                <Button type="submit" size="lg" disabled={sending}>
                  {sending ? "Отправляем…" : "Записаться на пробный"}
                </Button>
                <p className="text-sm text-foreground/45">
                  Это заявка, не оплата. Можно сразу написать {SITE.telegramHandle}.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
