import Link from "next/link";
import { CREATION_SERVICES, PROMO_PACKAGES, SITE } from "@/lib/data";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { CityName } from "@/components/city/CityProvider";

export function AgencyOffer() {
  return (
    <section className="px-5 pt-28 pb-20 md:px-10 md:pt-32">
      <div className="mx-auto max-w-[1440px]">
        <p className="text-sm text-gold">
          <CityName /> · залов здесь нет
        </p>
        <h1 className="mt-4 max-w-[14ch] font-display text-[clamp(2.6rem,6vw,5.6rem)] leading-[0.9]">
          Услуги по всему миру
        </h1>
        <p className="mt-5 max-w-xl text-lg text-foreground/70">
          Студии Mayak стоят в Москве, на Красном Октябре. Из другого города можно
          заказать трек, бит, обложку, обучение онлайн и релиз.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/apply" size="lg">
            Обсудить проект
          </Button>
          <Button href="/learning#trial" variant="outline" size="lg">
            Пробный урок онлайн
          </Button>
        </div>

        <div className="mt-14 divide-y divide-foreground/10 border-y border-foreground/10">
          {CREATION_SERVICES.map((service) => (
            <div key={service.title} className="grid gap-3 py-6 md:grid-cols-[1fr_auto] md:items-end">
              <div>
                <h2 className="font-display text-3xl">{service.title}</h2>
                <p className="mt-2 text-sm text-foreground/55">{service.items.join(" · ")}</p>
              </div>
              <div className="font-display text-2xl">{formatPrice(service.price)}</div>
            </div>
          ))}
          <div className="grid gap-3 py-6 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <h2 className="font-display text-3xl">Дистрибуция</h2>
              <p className="mt-2 text-sm text-foreground/55">{PROMO_PACKAGES[0].description}</p>
            </div>
            <div className="font-display text-2xl">{formatPrice(PROMO_PACKAGES[0].price)}</div>
          </div>
        </div>

        <p className="mt-8 text-sm text-foreground/50">
          Если ты в Москве или приедешь — переключи город в шапке, откроются залы. {SITE.address}.
        </p>
        <Link href="/creation" className="mt-4 inline-flex min-h-11 items-center text-gold">
          В каталог →
        </Link>
      </div>
    </section>
  );
}
