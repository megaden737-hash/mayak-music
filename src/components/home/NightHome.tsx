import Image from "next/image";
import Link from "next/link";
import { LABEL_STATS, SITE, STUDIOS } from "@/lib/data";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { BookingCalendar } from "@/components/studios/BookingCalendar";
import { Cases } from "@/components/home/Cases";
import { Team } from "@/components/home/Team";
import { Testimonials } from "@/components/home/Testimonials";
import { Location } from "@/components/home/Location";

const ENTRIES = [
  {
    href: "/studios#booking",
    title: "Залы",
    text: "Репетиции и запись в Small, Medium и Large.",
    price: "от 900 ₽/ч",
    image: "/images/studios/small/small-1.jpg",
    alt: "Малый зал Mayak Small",
  },
  {
    href: "/creation",
    title: "Биты и песни",
    text: "Каталог готовых работ и продакшн под ключ.",
    price: "от 6 500 ₽",
    image: "/images/covers/beat-cover-hiphop.jpg",
    alt: "Обложка бита Mayak",
  },
  {
    href: "/learning#trial",
    title: "Школа",
    text: "Пробный урок с преподавателем, онлайн или в студии.",
    price: "пробный 0 ₽",
    image: "/images/artists/vocal-session.jpg",
    alt: "Занятие вокалом в школе Mayak",
  },
  {
    href: "/promotion#packages",
    title: "Лейбл",
    text: "Дистрибуция, плейлисты и релиз-пакет.",
    price: "от 3 900 ₽",
    image: "/images/news/news-celebration.jpg",
    alt: "Релиз артистов Mayak Label",
  },
] as const;

const TRUST = [
  { value: `с ${SITE.since}`, label: "на Красном Октябре" },
  { value: LABEL_STATS.releases, label: "релизов" },
  { value: SITE.stats.artists, label: "артистов" },
  { value: "3 зала", label: "Small, Medium, Large" },
] as const;

export function NightHome() {
  return (
    <>
      <section className="relative isolate min-h-[100svh] overflow-hidden">
        <Image
          src="/images/studios/large/large-3.jpg"
          alt="Большой зал Mayak Large с ударной установкой"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="hero-overlay absolute inset-0" />
        <div className="relative mx-auto flex min-h-[100svh] max-w-[1440px] flex-col justify-end px-5 pt-24 pb-[calc(6.25rem+env(safe-area-inset-bottom))] md:px-10 md:pb-14">
          <p className="rise text-sm text-gold">
            Москва · Красный Октябрь · с {SITE.since}
          </p>
          <h1 className="rise mt-4 max-w-[12ch] font-display text-[clamp(2.35rem,8vw,6.4rem)] leading-[0.88] text-[#f4efe6]">
            Студия и команда артиста
          </h1>
          <p className="rise mt-4 max-w-xl text-base leading-relaxed text-[#f4efe6]/80 md:mt-5 md:text-lg">
            Профессиональная запись на Красном Октябре. Зал, бит, школа и релиз —
            в одной команде.
          </p>
          <div className="rise mt-6 flex flex-wrap gap-3 md:mt-7">
            <Button href="#booking" size="lg">
              Забронировать зал
            </Button>
            <Button href="/studios" variant="outline" size="lg" className="!border-[#f4efe6]/70 !text-[#f4efe6] hover:!border-gold hover:!text-gold">
              Смотреть цены
            </Button>
            <Button href={SITE.telegram} variant="ghost" size="lg" className="!text-[#f4efe6] hover:!text-gold">
              Telegram
            </Button>
          </div>
          <dl className="rise mt-6 grid grid-cols-2 gap-3 border-t border-white/15 pt-4 sm:mt-8 sm:grid-cols-4 sm:gap-4 sm:pt-5">
            {TRUST.map((item) => (
              <div key={item.label}>
                <dt className="font-display text-2xl text-[#f4efe6] md:text-3xl">{item.value}</dt>
                <dd className="mt-1 text-xs text-[#f4efe6]/65 md:text-sm">{item.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-b border-foreground/10">
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-8 md:py-20">
          <div className="mb-8 flex items-end justify-between gap-4">
            <h2 className="font-display text-4xl leading-[0.92] md:text-6xl">Четыре входа</h2>
            <p className="hidden max-w-xs text-sm text-foreground/55 md:block">
              Начни с зала, каталога, пробного урока или релиза.
            </p>
          </div>
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {ENTRIES.map((entry) => (
              <Link
                key={entry.title}
                href={entry.href}
                className="group relative min-h-[280px] overflow-hidden"
              >
                <Image
                  src={entry.image}
                  alt={entry.alt}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-[1.04]"
                  sizes="(max-width:768px) 100vw, (max-width:1280px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090a0c] via-[#090a0c]/45 to-transparent" />
                <div className="relative flex h-full min-h-[280px] flex-col justify-end p-5 text-[#f4efe6]">
                  <div className="text-sm text-gold">{entry.price}</div>
                  <h3 className="mt-2 font-display text-3xl">{entry.title}</h3>
                  <p className="mt-2 text-sm text-[#f4efe6]/75">{entry.text}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-16 md:px-8 md:py-24">
        <div className="mb-8 flex items-end justify-between gap-4">
          <h2 className="font-display text-4xl leading-[0.92] md:text-6xl">Три зала</h2>
          <Link href="/studios" className="text-sm text-gold">
            Все цены →
          </Link>
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          {STUDIOS.map((studio) => (
            <article key={studio.id} className="overflow-hidden border border-foreground/10 bg-navy-elevated">
              <div className="relative h-56">
                <Image
                  src={studio.images[0]}
                  alt={`${studio.name}: ${studio.label.toLowerCase()}, ${studio.size}`}
                  fill
                  className="object-cover"
                  sizes="(max-width:1024px) 100vw, 33vw"
                />
                <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                  <span className="bg-[#090a0c]/80 px-2.5 py-1 text-xs text-[#f4efe6]">{studio.size}</span>
                  <span className="bg-[#090a0c]/80 px-2.5 py-1 text-xs text-[#f4efe6]">{studio.capacity}</span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-display text-3xl">{studio.name}</h3>
                <p className="mt-2 text-sm text-foreground/60">{studio.description}</p>
                <ul className="mt-4 space-y-1 text-sm text-foreground/70">
                  {studio.features.slice(0, 4).map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                  {"note" in studio && studio.note ? <li>{studio.note}</li> : null}
                </ul>
                <div className="mt-5 flex items-end justify-between gap-3 border-t border-foreground/10 pt-4">
                  <div className="text-sm">
                    <div>Репетиция {formatPrice(studio.prices.rehearsal)}/ч</div>
                    <div className="text-foreground/60">Запись {formatPrice(studio.prices.recording)}/ч</div>
                  </div>
                  <Button href={`/studios#${studio.id}`} size="sm">
                    Забронировать
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="booking" className="border-y border-foreground/10 bg-background-muted/40">
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-8 md:py-24">
          <h2 className="font-display text-4xl leading-[0.92] md:text-6xl">Календарь брони</h2>
          <p className="mt-4 max-w-xl text-foreground/65">
            Выбери зал, день и длительность — сумма считается сразу. Свободное время подтверждаем в Telegram.
          </p>
          <div className="mt-8">
            <BookingCalendar />
          </div>
        </div>
      </section>

      <Cases />
      <Testimonials />
      <Team />
      <Location />
    </>
  );
}
