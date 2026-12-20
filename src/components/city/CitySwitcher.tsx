"use client";

import { cn } from "@/lib/utils";
import { useCity } from "@/components/city/CityProvider";

export function CitySwitcher({ className = "" }: { className?: string }) {
  const { mode, setCity } = useCity();

  return (
    <div
      className={cn(
        "inline-flex max-w-full items-center rounded-full border border-foreground/12 bg-foreground/5 p-0.5",
        className,
      )}
      role="group"
      aria-label="Режим города"
    >
      <button
        type="button"
        onClick={() => setCity("moscow", "Москва")}
        className={cn(
          "min-h-9 shrink-0 rounded-full px-2.5 text-[11px] font-medium transition sm:px-3 sm:text-xs",
          mode === "moscow"
            ? "bg-gold text-[var(--gold-on)]"
            : "text-foreground/70 hover:text-foreground",
        )}
        aria-pressed={mode === "moscow"}
      >
        Москва
      </button>
      <button
        type="button"
        onClick={() => setCity("world", "Другой город")}
        className={cn(
          "min-h-9 shrink-0 rounded-full px-2.5 text-[11px] font-medium transition sm:px-3 sm:text-xs",
          mode === "world"
            ? "bg-gold text-[var(--gold-on)]"
            : "text-foreground/70 hover:text-foreground",
        )}
        aria-pressed={mode === "world"}
      >
        Другой город
      </button>
    </div>
  );
}
