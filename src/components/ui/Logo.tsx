import Link from "next/link";
import { cn } from "@/lib/utils";

type LogoProps = {
  href?: string | null;
  size?: "sm" | "md" | "lg";
  showWordmark?: boolean;
  className?: string;
};

export function Logo({
  href = "/",
  size = "sm",
  showWordmark = true,
  className,
}: LogoProps) {
  const inner = showWordmark ? (
    <span
      className={cn(
        "font-display leading-none font-semibold tracking-[0.16em] text-foreground",
        size === "sm" && "text-[15px]",
        size === "md" && "text-lg",
        size === "lg" && "text-2xl",
      )}
    >
      MAYAK
    </span>
  ) : (
    <span className="font-display text-lg font-semibold">M</span>
  );

  const classes = cn("inline-flex items-center", className);

  if (href) {
    return (
      <Link href={href} className={classes} aria-label="Mayak Music — на главную">
        {inner}
      </Link>
    );
  }

  return <div className={classes}>{inner}</div>;
}
