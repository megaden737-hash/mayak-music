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
    <section className="grid min-h-[78svh] border-b border-foreground/10 lg:grid-cols-2">
      <div className="flex flex-col justify-end px-5 pt-28 pb-10 md:px-10 lg:px-14 lg:pb-16">
        <div className="text-sm text-gold">{index}</div>
        <div className="mt-3 text-sm text-foreground/55">{kicker}</div>
        <h1 className="mt-4 max-w-[12ch] font-display text-[clamp(3.2rem,6vw,5.8rem)] leading-[0.88]">
          {title}
        </h1>
        <p className="mt-5 max-w-md text-lg leading-relaxed text-foreground/70">{text}</p>
        {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
      </div>
      <div className="relative min-h-[42vh] lg:min-h-0">
        <Image src={image} alt={imageAlt} fill priority className="object-cover" sizes="50vw" />
      </div>
    </section>
  );
}
