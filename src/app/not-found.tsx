import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: { absolute: "Страница не найдена · Mayak Music" },
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-5 pt-28 text-center">
      <p className="text-sm text-gold">404</p>
      <h1 className="mt-3 font-display text-4xl md:text-6xl">Страница не найдена</h1>
      <p className="mt-4 max-w-md text-foreground/60">
        Такой страницы нет. Вернись на главную или напиши менеджеру в Telegram.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button href="/" size="lg">
          На главную
        </Button>
        <Button href="/studios#booking" variant="outline" size="lg">
          Забронировать зал
        </Button>
      </div>
    </div>
  );
}
