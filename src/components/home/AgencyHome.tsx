import Image from "next/image";
import Link from "next/link";
import { CREATION_SERVICES, LABEL_STATS, PROMO_PACKAGES, SITE } from "@/lib/data";
import { formatPrice } from "@/lib/utils";
import { CityName } from "@/components/city/CityProvider";
import { Button } from "@/components/ui/Button";
import { Cases } from "@/components/home/Cases";
import { Testimonials } from "@/components/home/Testimonials";

const ENTRIES = [
  {
    href: "/creation#services",
    title: "Трек под ключ",
    price: "от 45 000 ₽",
    image: "/images/studios/creation-hero.jpg",
    alt: "Продакшн Mayak",
  },
  {
    href: "/creation",
    title: "Биты и песни",
    price: "от 6 500 ₽",
    image: "/images/covers/beat-cover-electronic.jpg",
    alt: "Обложка электронного бита",
  },
  {
    href: "/learning#trial",
    title: "Школа онлайн",
    price: "пробный 0 ₽",
    image: "/images/team/olga.jpg",
    alt: "Ольга, преподаватель Mayak",
  },
  {
    href: "/promotion#packages",
    title: "Лейбл",
    price: "от 3 900 ₽",
    image: "/images/studios/hero.jpg",
    alt: "Студия Mayak",
  },
] as const;

export function AgencyHome() {
  return (
    <>
      <section className="relative isolate min-h-[100svh] overflow-hidden">
        <Image
          src="/images/studios/creation-hero.jpg"
          alt="Рабочее пространство мастерской Mayak"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="hero-overlay absolute inset-0" />
        <div className="relative mx-auto flex min-h-[100svh] max-w-[1440px] flex-col justify-end px-5 pt-24 pb-[calc(6.25rem+env(safe-area-inset-bottom))] md:px-10 md:pb-14">
          <p className="text-sm text-gold">
            <CityName /> · удалённо · по всему миру
          </p>
          <h1 className="mt-4 max-w-[12ch] font-display text-[clamp(2.7rem,8vw,6rem)] leading-[0.88] text-[#f4efe6]">
            Агентство для артиста
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#f4efe6]/80 md:text-lg">
            Залы стоят в Москве. Из другого города делаем трек, бит, школу и релиз.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button href="/apply" size="lg">
              Обсудить проект
            </Button>
            <Button href="/creation" variant="outline" size="lg" className="!border-[#f4efe6]/70 !text-[#f4efe6] hover:!border-gold hover:!text-gold">
              Смотреть каталог
            </Button>
            <Button href={SITE.telegram} variant="ghost" size="lg" className="!text-[#f4efe6] hover:!text-gold">
              Telegram
            </Button>
          </div>
          <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-white/15 pt-5 sm:grid-cols-4">
            <div>
              <dt className="font-display text-2xl text-[#f4efe6] md:text-3xl">с {SITE.since}</dt>
              <dd className="mt-1 text-xs text-[#f4efe6]/65">команда Mayak</dd>
            </div>
            <div>
              <dt className="font-display text-2xl text-[#f4efe6] md:text-3xl">{LABEL_STATS.releases}</dt>
              <dd className="mt-1 text-xs text-[#f4efe6]/65">релизов</dd>
            </div>
            <div>
              <dt className="font-display text-2xl text-[#f4efe6] md:text-3xl">{SITE.stats.artists}</dt>
              <dd className="mt-1 text-xs text-[#f4efe6]/65">артистов</dd>
            </div>
            <div>
              <dt className="font-display text-2xl text-[#f4efe6] md:text-3xl">онлайн</dt>
              <dd className="mt-1 text-xs text-[#f4efe6]/65">школа, бит, релиз</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="border-b border-foreground/10">
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-8 md:py-20">
          <h2 className="font-display text-4xl leading-[0.92] md:text-6xl">Что можно заказать</h2>
          <div className="mt-8 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {ENTRIES.map((entry) => (
              <Link key={entry.title} href={entry.href} className="group relative min-h-[240px] overflow-hidden">
                <Image
                  src={entry.image}
                  alt={entry.alt}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-[1.04]"
                  sizes="(max-width:768px) 100vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090a0c] via-[#090a0c]/45 to-transparent" />
                <div className="relative flex h-full min-h-[240px] flex-col justify-end p-5 text-[#f4efe6]">
                  <div className="text-sm text-gold">{entry.price}</div>
                  <h3 className="mt-2 font-display text-3xl">{entry.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-16 md:px-8 md:py-24">
        <h2 className="font-display text-4xl leading-[0.92] md:text-6xl">Пакеты</h2>
        <div className="mt-8 divide-y divide-foreground/10 border-y border-foreground/10">
          {CREATION_SERVICES.map((service, i) => (
            <Link
              key={service.title}
              href="/creation#services"
              className="grid items-baseline gap-2 py-6 md:grid-cols-[72px_1fr_auto]"
            >
              <span className="text-sm text-gold">0{i + 1}</span>
              <span className="font-display text-3xl">{service.title}</span>
              <span>{formatPrice(service.price)}</span>
            </Link>
          ))}
          <Link href="/promotion#packages" className="grid items-baseline gap-2 py-6 md:grid-cols-[72px_1fr_auto]">
            <span className="text-sm text-gold">05</span>
            <span className="font-display text-3xl">Дистрибуция</span>
            <span>{formatPrice(PROMO_PACKAGES[0].price)}</span>
          </Link>
        </div>
        <p className="mt-8 max-w-xl text-foreground/60">
          {LABEL_STATS.releases} релизов на Яндекс Музыке. Если будешь в Москве, переключи город в шапке — откроются залы.
        </p>
        <a
          href={LABEL_STATS.yandexUrl}
          className="mt-4 inline-flex min-h-11 items-center text-gold"
          target="_blank"
          rel="noopener noreferrer"
        >
          Каталог лейбла →
        </a>
      </section>

      <Cases />
      <Testimonials />

      <section className="border-t border-foreground/10 px-5 py-16 md:px-12">
        <h2 className="font-display text-4xl md:text-5xl">На связи</h2>
        <div className="mt-6 space-y-2">
          {SITE.phones.map((p) => (
            <a key={p.href} href={p.href} className="block min-h-11 font-display text-3xl hover:text-gold">
              {p.label}
            </a>
          ))}
          <a href={SITE.telegram} className="mt-3 inline-flex min-h-11 items-center text-gold">
            Telegram {SITE.telegramHandle}
          </a>
        </div>
      </section>
    </>
  );
}
