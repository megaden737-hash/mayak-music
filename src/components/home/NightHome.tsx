import Image from "next/image";
import Link from "next/link";
import { LABEL_STATS, SITE, STUDIOS } from "@/lib/data";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { TodayStrip } from "@/components/home/TodayStrip";

const WORK = [
  { href: "/studios#booking", label: "Запись" },
  { href: "/studios", label: "Репетиции" },
  { href: "/creation", label: "Биты" },
  { href: "/creation#services", label: "Продакшн" },
  { href: "/learning#trial", label: "Школа" },
  { href: "/promotion#packages", label: "Дистрибуция" },
  { href: "/creation", label: "Обложки" },
  { href: "/promotion", label: "Релиз" },
] as const;

const BLOCKS = [
  {
    id: "studio",
    index: "01",
    tag: "Зал",
    title: "Записать или репетировать сегодня",
    text: "Три зала на Красном Октябре. Кнопка отправляет запрос слота — это не оплата на сайте.",
    price: "от 900 ₽/час",
    href: "/studios#booking",
    cta: "Запросить слот",
    image: "/images/studios/large/large-1.jpg",
  },
  {
    id: "catalog",
    index: "02",
    tag: "Каталог",
    title: "Купить бит или заказать трек",
    text: "Готовых mp3 на сайте нет. Отрывок пришлём в Telegram, цена видна до заявки.",
    price: "биты от 6 500 ₽",
    href: "/creation",
    cta: "Открыть каталог",
    image: "/images/studios/creation-hero.jpg",
  },
  {
    id: "school",
    index: "03",
    tag: "Школа",
    title: "Пробный урок с преподавателем",
    text: "45 минут онлайн или в студии. Без обязательства купить курс.",
    price: "бесплатно",
    href: "/learning#trial",
    cta: "Записаться на пробный",
    image: "/images/team/haaris.jpg",
  },
  {
    id: "label",
    index: "04",
    tag: "Лейбл",
    title: "Выпустить трек",
    text: "Сначала пакет и цена, потом форма. Файл можно приложить или прислать ссылкой.",
    price: "релиз 3 900 ₽",
    href: "/promotion#packages",
    cta: "Смотреть пакеты",
    image: "/images/studios/hero.jpg",
  },
] as const;

export function NightHome() {
  return (
    <>
      <section className="border-b border-foreground/10 px-5 pt-28 pb-14 md:px-8 md:pt-32">
        <div className="mx-auto max-w-[1440px]">
          <p className="font-mono text-[11px] tracking-[0.16em] text-foreground/45 uppercase">
            Студия и команда артиста
          </p>
          <p className="mt-3 font-mono text-[11px] tracking-[0.14em] text-foreground/55 uppercase">
            Москва · Красный Октябрь · с {SITE.since}
          </p>
          <h1 className="mt-8 max-w-[16ch] font-display text-[clamp(2.6rem,5.4vw,4.6rem)] font-light text-foreground">
            Профессиональная студия на Красном Октябре
          </h1>
          <p className="mt-6 max-w-xl text-lg text-foreground/70">
            Записать, купить бит, научиться или выпустить трек. Одна команда, четыре входа.
          </p>

          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
            {WORK.map((item) => (
              <Link key={item.label} href={item.href} className="text-[15px] text-foreground/80 hover:text-foreground">
                {item.label}
              </Link>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Button href="/studios#booking" size="lg">
              Запросить слот
            </Button>
            <Button href="/apply" variant="outline" size="lg">
              Оставить заявку
            </Button>
          </div>

          <a href={SITE.phoneHref} className="mt-10 inline-block font-display text-4xl font-light hover:text-white md:text-5xl">
            {SITE.phone}
          </a>
        </div>
      </section>

      <TodayStrip />

      <div className="mx-auto grid max-w-[1440px] lg:grid-cols-[220px_1fr]">
        <aside className="hidden px-8 py-10 lg:block">
          <div className="sticky top-24 space-y-4">
            {BLOCKS.map((block) => (
              <a key={block.id} href={`#${block.id}`} className="flex gap-3 text-sm text-foreground/55 hover:text-foreground">
                <span className="font-mono text-[11px] text-accent">{block.index}</span>
                {block.tag}
              </a>
            ))}
          </div>
        </aside>

        <div>
          {BLOCKS.map((block) => (
            <section id={block.id} key={block.id} className="grid border-b border-foreground/10 lg:grid-cols-[1fr_280px]">
              <div className="px-5 py-12 md:px-8 md:py-16">
                <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.16em] uppercase">
                  <span className="text-accent">{block.index}</span>
                  <span className="text-foreground/45">{block.tag}</span>
                </div>
                <h2 className="mt-5 max-w-[16ch] font-display text-4xl font-light md:text-6xl">
                  {block.title}
                </h2>
                <p className="mt-5 max-w-lg text-foreground/70">{block.text}</p>
                <div className="mt-8 flex flex-wrap items-center gap-6">
                  <span className="font-display text-3xl font-light">{block.price}</span>
                  <Link href={block.href} className="text-sm text-foreground underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground">
                    {block.cta} →
                  </Link>
                </div>
              </div>
              <div className="relative min-h-56">
                <Image src={block.image} alt="" fill className="object-cover grayscale" sizes="280px" />
              </div>
            </section>
          ))}
        </div>
      </div>

      <section className="border-b border-foreground/10">
        <div className="mx-auto grid max-w-[1440px] md:grid-cols-3">
          <a href={LABEL_STATS.yandexUrl} target="_blank" rel="noopener noreferrer" className="border-b border-foreground/10 px-5 py-10 md:border-r md:border-b-0 md:px-8">
            <div className="font-mono text-[11px] tracking-[0.14em] text-foreground/45 uppercase">Лейбл</div>
            <div className="mt-4 font-display text-6xl font-light">{LABEL_STATS.releases}</div>
            <p className="mt-3 text-foreground/70">релизов на Яндекс Музыке</p>
          </a>
          <div className="border-b border-foreground/10 px-5 py-10 md:border-r md:border-b-0 md:px-8">
            <div className="font-mono text-[11px] tracking-[0.14em] text-foreground/45 uppercase">На месте</div>
            <div className="mt-4 font-display text-6xl font-light">с {SITE.since}</div>
            <p className="mt-3 text-foreground/70">Красный Октябрь, Болотная наб.</p>
          </div>
          <div className="px-5 py-10 md:px-8">
            <div className="font-mono text-[11px] tracking-[0.14em] text-foreground/45 uppercase">Репетиция</div>
            <div className="mt-4 font-display text-6xl font-light">900 ₽</div>
            <p className="mt-3 text-foreground/70">час. Запись Small — 1 200 ₽</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-16 md:px-8">
        <h2 className="font-display text-5xl font-light md:text-6xl">Три зала</h2>
        <div className="mt-8 divide-y divide-foreground/10 border-y border-foreground/10">
          {STUDIOS.map((studio, i) => (
            <Link key={studio.id} href={`/studios#${studio.id}`} className="grid items-center gap-3 py-6 md:grid-cols-[80px_1fr_auto] md:gap-8">
              <span className="font-mono text-[11px] text-accent">0{i + 1}</span>
              <span>
                <span className="block font-display text-3xl font-light md:text-4xl">{studio.name}</span>
                <span className="mt-1 block text-sm text-foreground/55">{studio.size} · {studio.capacity}</span>
              </span>
              <span className="text-sm text-foreground/80">
                репетиция {formatPrice(studio.prices.rehearsal)} · запись {formatPrice(studio.prices.recording)}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section id="contacts" className="border-t border-foreground/10">
        <div className="mx-auto grid max-w-[1440px] lg:grid-cols-2">
          <div className="px-5 py-16 md:px-8 md:py-20">
            <h2 className="font-display text-5xl font-light">Контакты</h2>
            <p className="mt-6 text-lg text-foreground/75">{SITE.address}</p>
            <ul className="mt-3 space-y-1 text-foreground/60">
              {SITE.metro.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
            <div className="mt-8 space-y-2">
              {SITE.phones.map((p) => (
                <a key={p.href} href={p.href} className="block font-display text-3xl font-light hover:text-white">
                  {p.label}
                </a>
              ))}
              <a href={`mailto:${SITE.email}`} className="mt-4 block text-foreground/80">{SITE.email}</a>
              <a href={SITE.telegram} className="mt-2 inline-block underline decoration-foreground/30 underline-offset-4">
                Telegram {SITE.telegramHandle}
              </a>
            </div>
          </div>
          <a href={SITE.mapUrl} target="_blank" rel="noopener noreferrer" className="relative min-h-80">
            <Image src="/images/studios/red-oct/krasny_oktyabr_1.jpeg" alt="Красный Октябрь" fill className="object-cover grayscale" sizes="50vw" />
          </a>
        </div>
      </section>
    </>
  );
}
