import Image from "next/image";
import Link from "next/link";
import { LABEL_STATS, SITE, STUDIOS } from "@/lib/data";
import { formatPrice } from "@/lib/utils";
import { TodayStrip } from "@/components/home/TodayStrip";

const DOORS = [
  {
    href: "/studios#booking",
    kicker: "Сегодня",
    title: "Записать",
    text: "Вокал, репетиция или подкаст. Слот подтверждаем в Telegram, это не оплата на сайте.",
    price: "от 900 ₽/час",
    cta: "Запросить слот",
    image: "/images/studios/large/large-1.jpg",
  },
  {
    href: "/creation",
    kicker: "Каталог",
    title: "Купить бит",
    text: "Готовый бит или заказ трека, обложки и рилса. Отрывок пришлём в Telegram.",
    price: "биты от 6 500 ₽",
    cta: "Слушать и заказать",
    image: "/images/studios/creation-hero.jpg",
  },
  {
    href: "/learning#trial",
    kicker: "45 минут",
    title: "Научиться",
    text: "Пробный урок с преподавателем, онлайн или в студии. Без обязательства купить курс.",
    price: "пробный бесплатно",
    cta: "Записаться на пробный",
    image: "/images/team/olga.jpg",
  },
  {
    href: "/promotion#packages",
    kicker: "1–3 дня",
    title: "Выпустить",
    text: "Дистрибуция на 150+ площадок. Сначала цена, потом форма релиза.",
    price: "релиз 3 900 ₽",
    cta: "Отправить релиз",
    image: "/images/studios/hero.jpg",
  },
] as const;

export function NightHome() {
  return (
    <>
      <section className="relative min-h-[88svh] overflow-hidden">
        <Image
          src="/images/studios/large/large-3.jpg"
          alt="Зал Mayak на Красном Октябре"
          fill
          priority
          className="hero-drift object-cover"
          sizes="100vw"
        />
        <div className="hero-overlay absolute inset-0" />
        <div className="lamp-pulse pointer-events-none absolute top-24 right-[12%] h-40 w-40 rounded-full bg-[#e2a04a]/30 blur-3xl" />
        <div className="relative z-10 mx-auto flex min-h-[88svh] max-w-7xl flex-col justify-end px-5 pt-28 pb-10 md:px-6 md:pb-14">
          <p className="rise text-sm text-[#f3ecdf]/80">Москва · Красный Октябрь · с {SITE.since}</p>
          <h1 className="rise mt-3 max-w-4xl font-display text-[clamp(2.6rem,7vw,5.4rem)] leading-[0.95] font-semibold tracking-[-0.04em] text-[#f6f1e8]" style={{ animationDelay: "80ms" }}>
            Профессиональная студия и команда артиста на Красном Октябре
          </h1>
          <p className="mt-5 max-w-xl text-lg text-[#f6f1e8]/75">
            Записать, купить бит, научиться или выпустить трек. Одна команда, четыре понятных входа.
          </p>
        </div>
      </section>

      <section className="bg-background">
        <div className="grid md:grid-cols-2 xl:grid-cols-4">
          {DOORS.map((door) => (
            <Link
              key={door.title}
              href={door.href}
              className="door group relative min-h-[420px] overflow-hidden"
            >
              <Image
                src={door.image}
                alt=""
                fill
                className="object-cover transition duration-700 ease-out group-hover:scale-[1.06]"
                sizes="(max-width:768px) 100vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090a0c] via-[#090a0c]/55 to-[#090a0c]/10" />
              <div className="relative flex h-full min-h-[420px] flex-col justify-end p-6 text-[#f6f1e8] md:p-7">
                <div className="text-sm text-[#e2a04a]">{door.kicker}</div>
                <h2 className="mt-1 font-display text-4xl font-semibold tracking-tight">{door.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#f6f1e8]/75">{door.text}</p>
                <div className="mt-4 flex items-end justify-between gap-3">
                  <span className="text-sm font-semibold">{door.price}</span>
                  <span className="door-cta text-sm text-[#e2a04a]">
                    {door.cta}
                    <span aria-hidden>→</span>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <TodayStrip />

      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-16 md:grid-cols-3 md:px-6">
        <a
          href={LABEL_STATS.yandexUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block border-t border-foreground/15 pt-5"
        >
          <div className="font-display text-4xl text-gold">{LABEL_STATS.releases}</div>
          <p className="mt-2 text-foreground/70">релизов Mayak Label на Яндекс Музыке. Открыть каталог.</p>
        </a>
        <div className="border-t border-foreground/15 pt-5">
          <div className="font-display text-4xl">с {SITE.since}</div>
          <p className="mt-2 text-foreground/70">Болотная наб., 3, стр. 1. Полянка 10 мин, Кропоткинская 13 мин.</p>
        </div>
        <div className="border-t border-foreground/15 pt-5">
          <div className="font-display text-4xl">от 900 ₽</div>
          <p className="mt-2 text-foreground/70">час репетиции. Запись Small — 1 200 ₽. Релиз — 3 900 ₽.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-8 md:px-6">
        <h2 className="font-display text-4xl font-semibold tracking-tight">Три зала</h2>
        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {STUDIOS.map((studio) => (
            <Link key={studio.id} href={`/studios#${studio.id}`} className="group block">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={studio.images[0]}
                  alt={studio.name}
                  fill
                  className="object-cover transition duration-700 ease-out group-hover:scale-[1.05]"
                  sizes="33vw"
                />
              </div>
              <div className="mt-3 flex items-baseline justify-between gap-3">
                <h3 className="font-display text-2xl">{studio.name}</h3>
                <span className="text-sm text-gold">{formatPrice(studio.prices.recording)}/час</span>
              </div>
              <p className="mt-1 text-sm text-foreground/65">
                {studio.size} · репетиция {formatPrice(studio.prices.rehearsal)}/час
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-16 md:grid-cols-2 md:px-6">
        <div>
          <h2 className="font-display text-4xl font-semibold tracking-tight">Как добраться</h2>
          <p className="mt-4 text-lg text-foreground/70">{SITE.address}</p>
          <ul className="mt-4 space-y-1 text-foreground/70">
            {SITE.metro.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
          <div className="mt-6 space-y-1">
            {SITE.phones.map((p) => (
              <a key={p.href} href={p.href} className="block text-lg text-sea">
                {p.label}
              </a>
            ))}
            <a href={`mailto:${SITE.email}`} className="block text-sea">
              {SITE.email}
            </a>
            <a href={SITE.telegram} className="mt-2 inline-block text-gold">
              Telegram {SITE.telegramHandle}
            </a>
          </div>
        </div>
        <a href={SITE.mapUrl} target="_blank" rel="noopener noreferrer" className="relative min-h-72 overflow-hidden">
          <Image
            src="/images/studios/red-oct/krasny_oktyabr_1.jpeg"
            alt="Красный Октябрь"
            fill
            className="object-cover"
            sizes="50vw"
          />
        </a>
      </section>
    </>
  );
}
