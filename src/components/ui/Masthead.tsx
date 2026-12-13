import Image from "next/image";
import type { ReactNode } from "react";

export function Masthead({
  index,
  kicker,
  title,
  text,
  image,
  imageAlt,
  actions,
}: {
  index: string;
  kicker: string;
  title: string;
  text: string;
  image: string;
  imageAlt: string;
  actions?: ReactNode;
}) {
  return (
    <section className="grid border-b border-foreground/10 lg:grid-cols-[1fr_360px]">
      <div className="px-5 pt-28 pb-12 md:px-8 md:pt-32 md:pb-16">
        <div className="font-mono text-[11px] tracking-[0.16em] text-accent uppercase">{index}</div>
        <div className="mt-3 font-mono text-[11px] tracking-[0.14em] text-foreground/45 uppercase">{kicker}</div>
        <h1 className="mt-6 max-w-[14ch] font-display text-[clamp(2.8rem,5.5vw,5rem)] font-light">
          {title}
        </h1>
        <p className="mt-5 max-w-lg text-lg text-foreground/70">{text}</p>
        {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
      </div>
      <div className="relative min-h-64">
        <Image src={image} alt={imageAlt} fill priority className="object-cover grayscale" sizes="360px" />
      </div>
    </section>
  );
}
