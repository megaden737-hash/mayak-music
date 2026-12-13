"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { Pause, Play, ShoppingBag, Tag, X } from "lucide-react";
import { BEATS, SITE, TRACKS } from "@/lib/data";
import { submitLead } from "@/lib/leads";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const GENRES = [
  { id: "all", label: "Все" },
  { id: "hiphop", label: "Hip-Hop" },
  { id: "trap", label: "Trap" },
  { id: "electronic", label: "Electronic" },
  { id: "pop", label: "Pop" },
  { id: "rnb", label: "R&B" },
] as const;

let previewCtx: AudioContext | null = null;

function stopPreview() {
  previewCtx?.close().catch(() => {});
  previewCtx = null;
}

/** Short rhythmic sketch so «play» does something before real stems exist. */
function playSketch(bpm: number) {
  stopPreview();
  const audio = new AudioContext();
  previewCtx = audio;
  const step = 60 / bpm;
  const count = 8;
  for (let i = 0; i < count; i++) {
    const t = audio.currentTime + 0.05 + i * step;
    const kick = audio.createOscillator();
    const kickGain = audio.createGain();
    kick.type = "sine";
    kick.frequency.setValueAtTime(i % 2 === 0 ? 140 : 90, t);
    kick.frequency.exponentialRampToValueAtTime(48, t + 0.12);
    kickGain.gain.setValueAtTime(i % 2 === 0 ? 0.7 : 0.25, t);
    kickGain.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
    kick.connect(kickGain).connect(audio.destination);
    kick.start(t);
    kick.stop(t + 0.2);

    const hat = audio.createOscillator();
    const hatGain = audio.createGain();
    hat.type = "square";
    hat.frequency.value = 1800;
    hatGain.gain.setValueAtTime(0.04, t);
    hatGain.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
    hat.connect(hatGain).connect(audio.destination);
    hat.start(t);
    hat.stop(t + 0.06);
  }
  window.setTimeout(() => {
    if (previewCtx === audio) stopPreview();
  }, (count * step + 0.3) * 1000);
}

export function Marketplace() {
  const [genre, setGenre] = useState<string>("all");
  const [toast, setToast] = useState<string | null>(null);
  const [playingId, setPlayingId] = useState<number | null>(null);
  const [order, setOrder] = useState<{
    label: string;
    price?: number;
    name: string;
    phone: string;
  } | null>(null);
  const [sending, setSending] = useState(false);

  const beats = useMemo(
    () =>
      genre === "all" ? BEATS : BEATS.filter((b) => b.genre === genre),
    [genre],
  );

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 4200);
    return () => window.clearTimeout(id);
  }, [toast]);

  function togglePreview(id: number, bpm: number, title: string) {
    if (playingId === id) {
      stopPreview();
      setPlayingId(null);
      return;
    }
    playSketch(bpm);
    setPlayingId(id);
    setToast(`Ритм-превью «${title}» · ${bpm} BPM. Полный бит пришлём после заявки.`);
    window.setTimeout(() => setPlayingId((cur) => (cur === id ? null : cur)), (8 * (60 / bpm) + 0.4) * 1000);
  }

  async function sendOrder(e: React.FormEvent) {
    e.preventDefault();
    if (!order) return;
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
      setToast(`${order.label} — заявка принята. Ответим в Telegram.`);
      setOrder(null);
    } else {
      setToast(result.error || `Не отправилось. Напиши ${SITE.telegramHandle}`);
    }
  }

  return (
    <div>
      {/* Beats */}
      <div id="marketplace" className="mb-16">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="text-xs font-medium tracking-[0.16em] text-gold uppercase">
              Маркетплейс
            </div>
            <h2 className="mt-1 font-display text-3xl font-semibold tracking-tight md:text-4xl">
              Готовые биты
            </h2>
            <p className="mt-2 text-sm text-foreground/50">
              Превью · цена · лицензия. Мгновенный заказ.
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
                "rounded-full border px-4 py-1.5 text-sm transition",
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
            <article
              key={b.id}
              className="group overflow-hidden rounded-3xl border border-foreground/10 bg-navy-elevated transition hover:border-foreground/20"
            >
              <div className="relative aspect-square">
                <Image
                  src={b.image}
                  alt={b.title}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(max-width:768px) 50vw, 25vw"
                />
                <button
                  type="button"
                  className="absolute inset-0 flex items-center justify-center bg-black/25 opacity-100 transition sm:opacity-0 sm:group-hover:opacity-100"
                  aria-label={playingId === b.id ? "Стоп" : "Превью ритма"}
                  onClick={() => togglePreview(b.id, b.bpm, b.title)}
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gold !text-white shadow-lg">
                    {playingId === b.id ? (
                      <Pause size={22} className="fill-current" />
                    ) : (
                      <Play size={22} className="ml-0.5 fill-current" />
                    )}
                  </span>
                </button>
                {b.exclusive && (
                  <span className="absolute top-3 left-3 rounded-full bg-black/60 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-gold uppercase backdrop-blur">
                    Exclusive
                  </span>
                )}
              </div>
              <div className="p-4">
                <h3 className="font-semibold tracking-tight">{b.title}</h3>
                <div className="mt-1 flex items-center gap-2 text-xs text-foreground/40">
                  <span className="capitalize">{b.genre}</span>
                  <span>·</span>
                  <span>{b.bpm} BPM</span>
                  <span>·</span>
                  <span>{b.key}</span>
                </div>
                <div className="mt-4 flex items-center justify-between gap-2">
                  <div className="font-display text-lg font-semibold">
                    {formatPrice(b.price)}
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setOrder({
                        label: `Бит «${b.title}»`,
                        price: b.price,
                        name: "",
                        phone: "",
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-xl bg-gold px-3 py-2 text-xs font-semibold !text-white transition hover:bg-gold-hot !text-white"
                  >
                    <ShoppingBag size={14} />
                    Заказать
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Tracks */}
      <div id="tracks">
        <div className="mb-6">
          <h2 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
            Готовые песни
          </h2>
          <p className="mt-2 text-sm text-foreground/50">
            Лицензирование и покупка прав. Для релиза или синка.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TRACKS.map((t) => (
            <article
              key={t.id}
              className="overflow-hidden rounded-3xl border border-foreground/10 bg-navy-elevated"
            >
              <div className="relative h-40">
                <Image
                  src={t.image}
                  alt={t.title}
                  fill
                  className="object-cover"
                  sizes="25vw"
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
                    onClick={() =>
                      setOrder({
                        label: `Трек «${t.title}»`,
                        price: t.price,
                        name: "",
                        phone: "",
                      })
                    }
                    className="inline-flex items-center gap-1 rounded-xl border border-foreground/15 px-3 py-1.5 text-xs font-medium transition hover:border-gold/50 hover:text-gold"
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

      {order && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-4 sm:items-center">
          <form
            onSubmit={sendOrder}
            className="w-full max-w-md rounded-3xl border border-foreground/10 bg-background p-5 shadow-2xl"
          >
            <div className="mb-4 flex items-start justify-between gap-3">
              <div>
                <div className="text-xs font-medium tracking-[0.16em] text-gold uppercase">
                  Заявка
                </div>
                <h3 className="mt-1 font-display text-2xl font-semibold">
                  {order.label}
                </h3>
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
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-foreground/10"
              >
                <X size={16} />
              </button>
            </div>
            <div className="grid gap-3">
              <input
                required
                placeholder="Имя"
                value={order.name}
                onChange={(e) => setOrder({ ...order, name: e.target.value })}
                className="rounded-2xl border border-foreground/10 bg-navy px-4 py-3.5 text-sm outline-none focus:border-gold/50"
              />
              <input
                required
                placeholder="Телефон или Telegram"
                value={order.phone}
                onChange={(e) => setOrder({ ...order, phone: e.target.value })}
                className="rounded-2xl border border-foreground/10 bg-navy px-4 py-3.5 text-sm outline-none focus:border-gold/50"
              />
              <Button type="submit" size="lg" disabled={sending}>
                {sending ? "Отправляем…" : "Отправить заявку"}
              </Button>
            </div>
          </form>
        </div>
      )}

      {toast && (
        <div className="fixed right-4 bottom-4 z-50 max-w-sm rounded-2xl border border-gold/30 bg-navy-elevated px-4 py-3 text-sm shadow-2xl">
          {toast}
        </div>
      )}
    </div>
  );
}
