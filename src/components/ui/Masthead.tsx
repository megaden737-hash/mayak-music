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
    <section className="relative isolate min-h-[78svh] overflow-hidden border-b border-foreground/10">
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="hero-overlay absolute inset-0" />
      <div className="relative mx-auto flex min-h-[78svh] max-w-[1440px] flex-col justify-end px-5 pt-28 pb-12 md:px-10 lg:px-14 lg:pb-16">
        <div className="text-sm text-gold">{index}</div>
        <div className="mt-3 text-sm text-[#f4efe6]/70">{kicker}</div>
        <h1 className="mt-4 max-w-[14ch] font-display text-[clamp(2.6rem,7vw,5.6rem)] leading-[0.9] text-[#f4efe6]">
          {title}
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#f4efe6]/78">{text}</p>
        {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
      </div>
    </section>
  );
}
