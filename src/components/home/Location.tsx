import Image from "next/image";
import { MapPin, Navigation } from "lucide-react";
import { SITE } from "@/lib/data";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

export function Location() {
  return (
    <Section id="location">
      <SectionHeader
        eyebrow="Локация"
        title="Как нас найти"
        description="Красный Октябрь, Болотная набережная. От Полянки около 10 минут, от Кропоткинской — около 13."
      />
      <div className="mb-4 grid gap-3 md:grid-cols-2">
        <div className="relative h-52 overflow-hidden md:h-64">
          <Image
            src="/images/studios/red-oct/krasny_oktyabr_1.jpeg"
            alt="Красный Октябрь, вид на кластер"
            fill
            className="object-cover"
            sizes="(max-width:768px) 100vw, 50vw"
          />
        </div>
        <div className="relative h-52 overflow-hidden md:h-64">
          <Image
            src="/images/studios/red-oct/krasny_oktyabr_2.jpg"
            alt="Красный Октябрь, корпуса у набережной"
            fill
            className="object-cover"
            sizes="(max-width:768px) 100vw, 50vw"
          />
        </div>
      </div>
      <div className="grid gap-4 lg:grid-cols-5">
        <div className="border border-foreground/10 bg-navy-elevated p-6 lg:col-span-2">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-gold/15 text-gold">
              <MapPin size={18} />
            </div>
            <div>
              <div className="font-semibold">{SITE.address}</div>
              <ul className="mt-3 space-y-1.5 text-sm text-foreground/55">
                {SITE.metro.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-6 space-y-1 text-sm text-foreground/70">
            {SITE.phones.map((p) => (
              <p key={p.href}>
                <a href={p.href} className="inline-flex min-h-11 items-center hover:text-gold">
                  {p.label}
                </a>
              </p>
            ))}
            <p>
              <a href={`mailto:${SITE.email}`} className="inline-flex min-h-11 items-center hover:text-gold">
                {SITE.email}
              </a>
            </p>
            <p>
              <a href={SITE.telegram} className="inline-flex min-h-11 items-center hover:text-gold">
                Telegram {SITE.telegramHandle}
              </a>
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            <Button href={SITE.mapUrl} variant="primary" size="sm">
              <Navigation size={14} />
              Открыть карту
            </Button>
            <Button href="/studios#booking" variant="outline" size="sm">
              Забронировать
            </Button>
          </div>
        </div>

        <div className="overflow-hidden border border-foreground/10 lg:col-span-3">
          <iframe
            title="Mayak Music на карте — Красный Октябрь"
            src={SITE.mapEmbed}
            className="h-[280px] w-full bg-navy-elevated md:h-full md:min-h-[320px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </Section>
  );
}
