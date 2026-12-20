"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQ } from "@/lib/data";
import { Section, SectionHeader } from "@/components/ui/Section";
import { cn } from "@/lib/utils";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <Section id="faq">
      <SectionHeader
        eyebrow="FAQ"
        title="Частые вопросы"
        description="Бронь, цены, сроки и формат работы."
      />
      <div className="divide-y divide-foreground/10 border-y border-foreground/10">
        {FAQ.map((item, i) => {
          const isOpen = open === i;
          return (
            <div key={item.q}>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex min-h-14 w-full items-center justify-between gap-4 px-1 py-5 text-left md:px-2"
                aria-expanded={isOpen}
              >
                <span className="font-medium text-foreground/90">{item.q}</span>
                <ChevronDown
                  size={18}
                  className={cn(
                    "shrink-0 text-foreground/40 transition",
                    isOpen && "rotate-180 text-gold",
                  )}
                />
              </button>
              <div
                className={cn(
                  "grid transition-all duration-300",
                  isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                )}
              >
                <div className="overflow-hidden">
                  <p className="px-1 pb-5 text-sm leading-relaxed text-foreground/55 md:px-2">
                    {item.a}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
