import Image from "next/image";
import Link from "next/link";
import { LABEL_STATS, SITE, STUDIOS } from "@/lib/data";
import { formatPrice } from "@/lib/utils";
import { TodayStrip } from "@/components/home/TodayStrip";

const DOORS = [
  {
    href: "/studios#booking",
    index: "01",
    kicker: "Сегодня",
    title: "Записать",
    text: "Вокал, репетиция или подкаст. Запрос слота, не оплата на сайте.",
    price: "от 900 ₽/час",
    cta: "Запросить слот",
    image: "/images/studios/large/large-1.jpg",
  },
  {
    href: "/creation",
    index: "02",
    kicker: "Каталог",
    title: "Купить бит",
    text: "Готовый бит или заказ трека, обложки и рилса.",
    price: "от 6 500 ₽",
    cta: "Слушать и заказать",
    image: "/images/studios/creation-hero.jpg",
  },
  {
    href: "/learning#trial",
    index: "03",
    kicker: "45 минут",
    title: "Научиться",
    text: "Пробный урок с преподавателем. Без обязательства купить курс.",
    price: "бесплатно",
    cta: "На пробный",
    image: "/images/team/olga.jpg",
  },
  {
    href: "/promotion#packages",
    index: "04",
    kicker: "1–3 дня",
    title: "Выпустить",
    text: "Дистрибуция на 150+ площадок. Сначала цена.",
    price: "3 900 ₽",
    cta: "Отправить релиз",
    image: "/images/studios/hero.jpg",
  },
] as const;

export function NightHome() {
  const [lead, ...rest] = DOORS;

  return (
    <>
      <section className="grid min-h-[100svh] border-b border-foreground/10 lg:grid-cols-12">
        <div className="relative flex flex-col justify-end bg-background px-5 pt-28 pb-10 md:px-10 lg:col-span-6 lg:px-12 lg:pb-16">
          <p className="rise text-sm text-gold">Москва · Красный Октябрь · с {SITE.since}</p>
          <h1 className="rise mt-5 max-w-[12ch] font-display text-[clamp(3.4rem,7vw,6.6rem)] leading-[0.86] font-semibold text-foreground" style={{ animationDelay: "70ms" }}>
            Студия и команда артиста
          </h1>
          <p className="rise mt-6 max-w-md text-lg leading-relaxed text-foreground/70" style={{ animationDelay: "140ms" }}>
            Профессиональная запись на Красном Октябре. Четыре входа: зал, бит, школа, релиз.
          </p>
        </div>
        <div className="relative min-h-[52vh] lg:col-span-6 lg:min-h-0">
          <Image
            src="/images/studios/large/large-3.jpg"
            alt="Зал Mayak на Красном Октябре"
            fill
            priority
            className="hero-drift object-cover"
            sizes="(max-width:1024px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#090a0c]/50 to-transparent lg:bg-gradient-to-l" />
          <div className="absolute right-5 bottom-5 left-5 text-sm text-[#f6f1e8] md:right-8 md:bottom-8">
            Large · 65 м² · рояль
          </div>
        </div>
      </section>

      <section className="grid border-b border-foreground/10 lg:grid-cols-12">
        <Link href={lead.href} className="door group relative min-h-[520px] lg:col-span-7">
          <Image src={lead.image} alt="" fill className="object-cover transition duration-700 group-hover:scale-[1.04]" sizes="60vw" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#090a0c] via-[#090a0c]/35 to-transparent" />
          <div className="relative flex h-full min-h-[520px] flex-col justify-between p-6 text-[#f6f1e8] md:p-10">
            <div className="font-display text-sm text-[#e2a04a]">{lead.index}</div>
            <div>
              <div className="text-sm text-[#e2a04a]">{lead.kicker}</div>
              <h2 className="mt-2 font-display text-6xl leading-[0.88] md:text-8xl">{lead.title}</h2>
              <p className="mt-4 max-w-sm text-sm text-[#f6f1e8]/80">{lead.text}</p>
              <div className="mt-6 flex items-end justify-between gap-4">
                <span className="font-display text-2xl">{lead.price}</span>
                <span className="door-cta text-sm text-[#e2a04a]">{lead.cta} <span aria-hidden>→</span></span>
              </div>
            </div>
          </div>
        </Link>
        <div className="grid lg:col-span-5">
          {rest.map((door) => (
            <Link key={door.title} href={door.href} className="door group relative min-h-[210px] border-t border-white/10 lg:border-t-0 lg:border-b lg:last:border-b-0">
              <Image src={door.image} alt="" fill className="object-cover transition duration-700 group-hover:scale-[1.05]" sizes="40vw" />
              <div className="absolute inset-0 bg-[#090a0c]/55 transition duration-300 group-hover:bg-[#090a0c]/40" />
              <div className="relative flex h-full min-h-[210px] flex-col justify-between p-5 text-[#f6f1e8]">
                <div className="flex justify-between text-sm text-[#e2a04a]">
                  <span>{door.index}</span>
                  <span>{door.kicker}</span>
                </div>
                <div className="flex items-end justify-between gap-3">
                  <h2 className="font-display text-4xl leading-none">{door.title}</h2>
                  <span className="text-sm">{door.price}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <TodayStrip />

      <section className="mx-auto grid max-w-[1440px] border-b border-foreground/10 md:grid-cols-3">
        <a href={LABEL_STATS.yandexUrl} target="_blank" rel="noopener noreferrer" className="border-b border-foreground/10 px-5 py-10 md:border-r md:border-b-0 md:px-8">
          <div className="text-sm text-gold">01</div>
          <div className="mt-6 font-display text-6xl text-foreground">{LABEL_STATS.releases}</div>
          <p className="mt-3 max-w-xs text-foreground/70">релизов на Яндекс Музыке. Открыть каталог лейбла.</p>
        </a>
        <div className="border-b border-foreground/10 px-5 py-10 md:border-r md:border-b-0 md:px-8">
          <div className="text-sm text-gold">02</div>
          <div className="mt-6 font-display text-6xl">с {SITE.since}</div>
          <p className="mt-3 max-w-xs text-foreground/70">Болотная наб., 3, стр. 1. Полянка 10 мин, Кропоткинская 13 мин.</p>
        </div>
        <div className="px-5 py-10 md:px-8">
          <div className="text-sm text-gold">03</div>
          <div className="mt-6 font-display text-6xl">900 ₽</div>
          <p className="mt-3 max-w-xs text-foreground/70">час репетиции. Запись Small — 1 200 ₽. Релиз — 3 900 ₽.</p>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-16 md:px-8 md:py-24">
        <div className="mb-8 flex items-end justify-between gap-4">
          <h2 className="font-display text-5xl leading-[0.9] md:text-7xl">Три зала</h2>
          <Link href="/studios" className="text-sm text-gold">Все цены →</Link>
        </div>
        <div className="grid gap-3 lg:grid-cols-12">
          <Link href={`/studios#${STUDIOS[0].id}`} className="group relative min-h-[420px] lg:col-span-7">
            <Image src={STUDIOS[0].images[0]} alt={STUDIOS[0].name} fill className="object-cover transition duration-700 group-hover:scale-[1.03]" sizes="60vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#090a0c] via-transparent to-transparent" />
            <div className="absolute right-5 bottom-5 left-5 text-[#f6f1e8]">
              <div className="font-display text-4xl">{STUDIOS[0].name}</div>
              <div className="mt-1 text-sm">{STUDIOS[0].size} · запись {formatPrice(STUDIOS[0].prices.recording)}/час</div>
            </div>
          </Link>
          <div className="grid gap-3 lg:col-span-5">
            {STUDIOS.slice(1).map((studio) => (
              <Link key={studio.id} href={`/studios#${studio.id}`} className="group relative min-h-[204px]">
                <Image src={studio.images[0]} alt={studio.name} fill className="object-cover transition duration-700 group-hover:scale-[1.04]" sizes="40vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090a0c]/80 to-transparent" />
                <div className="absolute right-5 bottom-5 left-5 text-[#f6f1e8]">
                  <div className="font-display text-3xl">{studio.name}</div>
                  <div className="mt-1 text-sm">запись {formatPrice(studio.prices.recording)}/час</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="grid border-t border-foreground/10 lg:grid-cols-2">
        <div className="px-5 py-16 md:px-12 md:py-24">
          <h2 className="font-display text-5xl leading-[0.9] md:text-7xl">Как добраться</h2>
          <p className="mt-6 text-lg text-foreground/75">{SITE.address}</p>
          <ul className="mt-4 space-y-1 text-foreground/70">
            {SITE.metro.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
          <div className="mt-8 space-y-1">
            {SITE.phones.map((p) => (
              <a key={p.href} href={p.href} className="block font-display text-2xl text-foreground hover:text-gold">
                {p.label}
              </a>
            ))}
            <a href={`mailto:${SITE.email}`} className="mt-3 block text-sea">{SITE.email}</a>
            <a href={SITE.telegram} className="mt-2 inline-block text-gold">Telegram {SITE.telegramHandle}</a>
          </div>
        </div>
        <a href={SITE.mapUrl} target="_blank" rel="noopener noreferrer" className="relative min-h-80">
          <Image src="/images/studios/red-oct/krasny_oktyabr_1.jpeg" alt="Красный Октябрь" fill className="object-cover" sizes="50vw" />
        </a>
      </section>
    </>
  );
}
