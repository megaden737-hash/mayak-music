import Image from "next/image";
import { TEAM, PARTNERS, SITE } from "@/lib/data";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

export function Team() {
  return (
    <Section id="team" className="bg-navy-elevated">
      <SectionHeader
        eyebrow="Команда"
        title="Люди Mayak"
        description="Продюсеры, преподаватели, звук, видео и координация."
        action={
          <Button href={SITE.telegram} variant="outline" size="sm">
            Написать менеджеру
          </Button>
        }
      />

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {TEAM.map((m) => (
          <article key={m.photo} className="overflow-hidden border border-foreground/10 bg-background">
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src={m.photo}
                alt={`${m.name} — ${m.role}`}
                fill
                className="object-cover"
                sizes="(max-width:640px) 50vw, (max-width:1024px) 33vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090a0c] via-[#090a0c]/35 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-3 md:p-4">
                <h3 className="font-display text-base text-[#f4efe6] md:text-lg">{m.name}</h3>
                <div className="mt-0.5 text-[11px] leading-snug text-gold md:text-xs">{m.role}</div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        {PARTNERS.map((partner) => (
          <span
            key={partner}
            className="inline-flex min-h-11 items-center border border-foreground/10 px-4 text-sm text-foreground/75"
          >
            {partner}
          </span>
        ))}
      </div>
    </Section>
  );
}
