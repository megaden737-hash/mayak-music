import Image from "next/image";
import Link from "next/link";
import { CREATION_SERVICES, LABEL_STATS, PROMO_PACKAGES, SITE } from "@/lib/data";
import { formatPrice } from "@/lib/utils";
import { CityName } from "@/components/city/CityGate";
import { Button } from "@/components/ui/Button";

const DOORS = [
  {
    href: "/creation#services",
    index: "01",
    kicker: "Удалённо",
    title: "Сделать трек",
    text: "Песня, аранжировка, вокал и сведение. Файлы и правки — онлайн.",
    price: "от 45 000 ₽",
    cta: "Смотреть пакет",
    image: "/images/studios/creation-hero.jpg",
  },
  {
    href: "/creation",
    index: "02",
    kicker: "Каталог",
    title: "Купить бит",
    price: "от 6 500 ₽",
    image: "/images/covers/beat-cover-electronic.jpg",
  },
  {
    href: "/learning#trial",
    index: "03",
    kicker: "Онлайн",
    title: "Научиться",
    price: "пробный бесплатно",
    image: "/images/team/olga.jpg",
  },
  {
    href: "/promotion#packages",
    index: "04",
    kicker: "1–3 дня",
    title: "Выпустить",
    price: "релиз 3 900 ₽",
    image: "/images/studios/hero.jpg",
  },
] as const;

export function AgencyHome() {
  const [lead, ...rest] = DOORS;

  return (
    <>
      <section className="grid min-h-[100svh] border-b border-foreground/10 lg:grid-cols-12">
        <div className="relative flex flex-col justify-end bg-background px-5 pt-28 pb-10 md:px-10 lg:col-span-7 lg:px-12 lg:pb-16">
          <p className="text-sm text-gold">
            <CityName /> · удалённо · по всему миру
          </p>
          <h1 className="mt-5 max-w-[12ch] font-display text-[clamp(3.2rem,6.4vw,6rem)] leading-[0.86]">
            Агентство для артиста
          </h1>
          <p className="mt-6 max-w-md text-lg text-foreground/70">
            Залы есть только в Москве. Из твоего города делаем трек, бит, школу и релиз — без привязки к студии.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/apply" size="lg">
              Оставить заявку
            </Button>
            <Button href="/creation" variant="outline" size="lg">
              Каталог
            </Button>
          </div>
        </div>
        <div className="relative min-h-[42vh] lg:col-span-5">
          <Image
            src="/images/studios/creation-hero.jpg"
            alt=""
            fill
            priority
            className="object-cover"
            sizes="50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#090a0c] via-transparent to-transparent" />
        </div>
      </section>

      <section className="grid border-b border-foreground/10 lg:grid-cols-12">
        <Link href={lead.href} className="door group relative min-h-[480px] lg:col-span-7">
          <Image src={lead.image} alt="" fill className="object-cover transition duration-700 group-hover:scale-[1.04]" sizes="60vw" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#090a0c] via-[#090a0c]/40 to-transparent" />
          <div className="relative flex h-full min-h-[480px] flex-col justify-end p-6 text-[#f6f1e8] md:p-10">
            <div className="text-sm text-[#e2a04a]">{lead.kicker}</div>
            <h2 className="mt-2 font-display text-6xl leading-[0.88] md:text-7xl">{lead.title}</h2>
            <p className="mt-4 max-w-sm text-sm text-[#f6f1e8]/80">{lead.text}</p>
            <div className="mt-6 flex items-end justify-between">
              <span className="font-display text-2xl">{lead.price}</span>
              <span className="text-sm text-[#e2a04a]">{lead.cta} →</span>
            </div>
          </div>
        </Link>
        <div className="grid lg:col-span-5">
          {rest.map((door) => (
            <Link key={door.title} href={door.href} className="door group relative min-h-[200px] border-t border-white/10">
              <Image src={door.image} alt="" fill className="object-cover transition duration-700 group-hover:scale-[1.05]" sizes="40vw" />
              <div className="absolute inset-0 bg-[#090a0c]/60" />
              <div className="relative flex h-full min-h-[200px] items-end justify-between p-5 text-[#f6f1e8]">
                <div>
                  <div className="text-sm text-[#e2a04a]">{door.index}</div>
                  <h2 className="mt-1 font-display text-4xl">{door.title}</h2>
                </div>
                <span className="text-sm">{door.price}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-16 md:px-8 md:py-24">
        <h2 className="font-display text-5xl leading-[0.9] md:text-7xl">Что можно заказать</h2>
        <div className="mt-8 divide-y divide-foreground/10 border-y border-foreground/10">
          {CREATION_SERVICES.map((service, i) => (
            <Link key={service.title} href="/creation#services" className="grid items-baseline gap-2 py-6 md:grid-cols-[72px_1fr_auto]">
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
          {LABEL_STATS.releases} релизов на Яндекс Музыке. Студии на Красном Октябре — если будешь в Москве, город можно сменить в шапке.
        </p>
        <a href={LABEL_STATS.yandexUrl} className="mt-4 inline-block text-gold" target="_blank" rel="noopener noreferrer">
          Каталог лейбла →
        </a>
      </section>

      <section className="border-t border-foreground/10 px-5 py-16 md:px-12">
        <h2 className="font-display text-5xl">На связи</h2>
        <div className="mt-6 space-y-2">
          {SITE.phones.map((p) => (
            <a key={p.href} href={p.href} className="block font-display text-3xl hover:text-gold">
              {p.label}
            </a>
          ))}
          <a href={SITE.telegram} className="mt-3 inline-block text-gold">
            Telegram {SITE.telegramHandle}
          </a>
        </div>
      </section>
    </>
  );
}
