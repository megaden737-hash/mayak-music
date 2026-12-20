"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { Tag, X } from "lucide-react";
import { BEATS, SITE, TRACKS } from "@/lib/data";
import { submitLead } from "@/lib/leads";
import { formatPrice } from "@/lib/utils";
import {
  FIELD_ERRORS,
  isValidName,
  isValidPhoneOrTelegram,
} from "@/lib/validation";
import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/forms/fields";
import { cn } from "@/lib/utils";

const GENRES = [
  { id: "all", label: "Все" },
  { id: "hiphop", label: "Hip-Hop" },
  { id: "trap", label: "Trap" },
  { id: "electronic", label: "Electronic" },
  { id: "pop", label: "Pop" },
  { id: "rnb", label: "R&B" },
] as const;

export function Marketplace() {
  const [genre, setGenre] = useState<string>("all");
  const [toast, setToast] = useState<string | null>(null);
  const [sent, setSent] = useState<string | null>(null);
  const [order, setOrder] = useState<{
    label: string;
    price?: number;
    name: string;
    phone: string;
  } | null>(null);
  const [fieldErrors, setFieldErrors] = useState<{ name?: string; phone?: string }>({});
  const [sending, setSending] = useState(false);

  const beats = useMemo(
    () => (genre === "all" ? BEATS : BEATS.filter((b) => b.genre === genre)),
    [genre],
  );

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 4200);
    return () => window.clearTimeout(id);
  }, [toast]);

  async function sendOrder(e: React.FormEvent) {
    e.preventDefault();
    if (!order) return;
    const nextErrors: typeof fieldErrors = {};
    if (!isValidName(order.name)) nextErrors.name = FIELD_ERRORS.name;
    if (!isValidPhoneOrTelegram(order.phone)) nextErrors.phone = FIELD_ERRORS.phone;
    setFieldErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setSending(true);
    const result = await submitLead({
      type: "marketplace",
      name: order.name,
      phone: order.phone,
      message: order.label,
      meta: { item: order.label, price: order.price ?? "" },
    });
    setSending(false);
    if (result.ok) {
      setSent(order.label);
      setOrder(null);
    } else {
      setToast(result.error || `Не отправилось. Напиши ${SITE.telegramHandle}`);
    }
  }

  return (
    <div>
      <div id="marketplace" className="mb-16">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="text-xs font-medium tracking-[0.16em] text-gold uppercase">
              Каталог
            </div>
            <h2 className="mt-1 font-display text-3xl md:text-4xl">Готовые биты</h2>
            <p className="mt-2 max-w-xl text-sm text-foreground/55">
              На карточке — жанр, BPM, тональность и цена. Сниппет пришлём в Telegram.
            </p>
          </div>
          <Button href="/apply" variant="outline" size="sm">
            Заказать кастомный бит
          </Button>
        </div>

        <div className="mb-6 flex flex-wrap gap-2">
          {GENRES.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setGenre(g.id)}
              className={cn(
                "min-h-11 border px-4 text-sm transition",
                genre === g.id
                  ? "border-gold/50 bg-gold/15 text-gold"
                  : "border-foreground/10 text-foreground/60 hover:border-foreground/25",
              )}
            >
              {g.label}
            </button>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {beats.map((b) => (
            <article key={b.id} className="overflow-hidden border border-foreground/10 bg-navy-elevated">
              <div className="relative aspect-square">
                <Image
                  src={b.image}
                  alt={`Обложка бита «${b.title}»`}
                  fill
                  className="object-cover"
                  sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 25vw"
                />
                {b.exclusive && (
                  <span className="absolute top-3 right-3 bg-[#090a0c]/80 px-2 py-1 text-[10px] font-semibold text-gold">
                    Exclusive
                  </span>
                )}
              </div>
              <div className="p-4">
                <h3 className="font-semibold tracking-tight">{b.title}</h3>
                <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-foreground/45">
                  <span>{GENRES.find((g) => g.id === b.genre)?.label ?? b.genre}</span>
                  <span>·</span>
                  <span>{b.bpm} BPM</span>
                  <span>·</span>
                  <span>{b.key}</span>
                </div>
                <a
                  href={`${SITE.telegram}?text=${encodeURIComponent(`Пришлите сниппет бита «${b.title}», ${b.bpm} BPM`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex min-h-11 items-center text-sm text-gold"
                >
                  Запросить сниппет в Telegram
                </a>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <div className="font-display text-lg">{formatPrice(b.price)}</div>
                  <button
                    type="button"
                    onClick={() => {
                      setFieldErrors({});
                      setOrder({
                        label: `Бит «${b.title}»`,
                        price: b.price,
                        name: "",
                        phone: "",
                      });
                    }}
                    className="inline-flex min-h-11 items-center bg-gold px-3 text-xs font-semibold text-[var(--gold-on)]"
                  >
                    Заказать
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div id="tracks">
        <div className="mb-6">
          <h2 className="font-display text-3xl md:text-4xl">Готовые песни</h2>
          <p className="mt-2 text-sm text-foreground/55">
            Лицензия и покупка прав для релиза или синка.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TRACKS.map((t) => (
            <article key={t.id} className="overflow-hidden border border-foreground/10 bg-navy-elevated">
              <div className="relative h-40">
                <Image
                  src={t.image}
                  alt={`${t.artist} — ${t.title}`}
                  fill
                  className="object-cover"
                  sizes="(max-width:640px) 100vw, 25vw"
                />
              </div>
              <div className="p-4">
                <div className="text-xs text-foreground/40">{t.artist}</div>
                <h3 className="font-semibold">{t.title}</h3>
                <div className="mt-1 text-xs text-foreground/40">
                  {t.genre} · {t.duration}
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <span className="font-semibold">{formatPrice(t.price)}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setFieldErrors({});
                      setOrder({
                        label: `Трек «${t.title}»`,
                        price: t.price,
                        name: "",
                        phone: "",
                      });
                    }}
                    className="inline-flex min-h-11 items-center gap-1 border border-foreground/15 px-3 text-xs font-medium transition hover:border-gold/50 hover:text-gold"
                  >
                    <Tag size={12} />
                    Запросить
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {sent && (
        <div className="mt-6 border border-gold/40 bg-gold/10 px-4 py-3 text-sm">
          Заявка «{sent}» принята. Ответим в Telegram{" "}
          <a href={SITE.telegram} className="text-gold" target="_blank" rel="noopener noreferrer">
            {SITE.telegramHandle}
          </a>
          .
        </div>
      )}

      {order && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-4 sm:items-center">
          <form
            onSubmit={sendOrder}
            noValidate
            className="w-full max-w-md border border-foreground/10 bg-background p-5 shadow-2xl"
          >
            <div className="mb-4 flex items-start justify-between gap-3">
              <div>
                <div className="text-xs font-medium tracking-[0.16em] text-gold uppercase">Заявка</div>
                <h3 className="mt-1 font-display text-2xl">{order.label}</h3>
                {order.price ? (
                  <p className="mt-1 text-sm text-foreground/55">
                    {formatPrice(order.price)} · ответим в Telegram
                  </p>
                ) : null}
              </div>
              <button
                type="button"
                aria-label="Закрыть"
                onClick={() => setOrder(null)}
                className="flex h-11 w-11 items-center justify-center border border-foreground/10"
              >
                <X size={16} />
              </button>
            </div>
            <div className="grid gap-3">
              <TextField
                label="Имя"
                value={order.name}
                onChange={(name) => setOrder({ ...order, name })}
                error={fieldErrors.name}
              />
              <TextField
                label="Телефон или Telegram"
                value={order.phone}
                onChange={(phone) => setOrder({ ...order, phone })}
                error={fieldErrors.phone}
                placeholder="+7… или @ник"
              />
              <Button type="submit" size="lg" disabled={sending}>
                {sending ? "Отправляем…" : "Отправить заявку"}
              </Button>
            </div>
          </form>
        </div>
      )}

      {toast && (
        <div className="fixed right-4 bottom-24 z-50 max-w-sm border border-gold/30 bg-navy-elevated px-4 py-3 text-sm shadow-2xl md:bottom-4">
          {toast}
        </div>
      )}
    </div>
  );
}
