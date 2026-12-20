import Image from "next/image";
import { CASES, LABEL_STATS } from "@/lib/data";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

const VERIFIED_CASES = CASES.filter((item) => item.verified);

export function Cases() {
  return (
    <Section>
      <SectionHeader
        eyebrow="Кейсы"
        title="Релизы и съёмки"
        description="Живые работы артистов Mayak: плейлисты, клипы и саундтрек."
        action={
          <Button href={LABEL_STATS.yandexUrl} variant="outline" size="sm">
            {LABEL_STATS.yandexLabel}
          </Button>
        }
      />

      <div className="grid gap-4 md:grid-cols-3">
        {VERIFIED_CASES.map((c) => (
          <article key={c.id} className="overflow-hidden border border-foreground/10 bg-navy-elevated">
            <div className="relative h-48 overflow-hidden md:h-56">
              <Image
                src={c.image}
                alt={`${c.artist} — ${c.title}`}
                fill
                className="object-cover"
                sizes="(max-width:768px) 100vw, 33vw"
              />
            </div>
            <div className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-sm text-foreground/45">{c.artist}</div>
                  <h3 className="font-display text-2xl">{c.title}</h3>
                </div>
                <div className="shrink-0 bg-gold/10 px-3 py-1.5 text-xs font-semibold text-gold">
                  {c.metric}
                </div>
              </div>
              <p className="mt-2 text-sm font-medium text-foreground/85">{c.result}</p>
              <p className="mt-1 text-sm leading-relaxed text-foreground/55">{c.detail}</p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
