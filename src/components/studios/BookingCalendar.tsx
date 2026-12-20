"use client";

import { useMemo, useState } from "react";
import { CalendarDays, Clock, Check } from "lucide-react";
import { SITE, STUDIOS } from "@/lib/data";
import { submitLead } from "@/lib/leads";
import { formatPrice } from "@/lib/utils";
import {
  FIELD_ERRORS,
  isValidName,
  isValidPhoneOrTelegram,
} from "@/lib/validation";
import { Button } from "@/components/ui/Button";
import { FieldError, TextField } from "@/components/forms/fields";
import { cn } from "@/lib/utils";

const HOURS = [
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00",
  "19:00",
  "20:00",
  "21:00",
];

const BUSY: Record<string, string[]> = {
  small: ["12:00", "13:00", "19:00"],
  medium: ["14:00", "15:00", "16:00"],
  large: ["11:00", "20:00"],
};

function addDays(base: Date, days: number) {
  const d = new Date(base);
  d.setDate(d.getDate() + days);
  return d;
}

function fmtDay(d: Date) {
  return d.toLocaleDateString("ru-RU", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

function dateKey(d: Date) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function busyFor(studioId: string, day: Date) {
  const base = BUSY[studioId] ?? [];
  const seed = day.getDate() + studioId.length;
  const extra = HOURS.filter((_, i) => (i * 3 + seed) % 7 === 0);
  return new Set([...base, ...extra]);
}

function isPastHour(day: Date, hour: string) {
  const now = new Date();
  if (dateKey(day) !== dateKey(now)) return false;
  const h = Number(hour.slice(0, 2));
  return h <= now.getHours();
}

function spanFits(start: string, duration: number, busy: Set<string>) {
  const startIdx = HOURS.indexOf(start);
  if (startIdx < 0) return false;
  if (startIdx + duration > HOURS.length) return false;
  for (let i = 0; i < duration; i++) {
    if (busy.has(HOURS[startIdx + i])) return false;
  }
  return true;
}

export function BookingCalendar({
  defaultStudio = "small",
}: {
  defaultStudio?: string;
}) {
  const [studioId, setStudioId] = useState(defaultStudio);
  const [mode, setMode] = useState<"rehearsal" | "recording">("recording");
  const [dayOffset, setDayOffset] = useState(0);
  const [selectedHour, setSelectedHour] = useState<string | null>(null);
  const [duration, setDuration] = useState(2);
  const [done, setDone] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<{ name?: string; phone?: string; slot?: string }>({});
  const [contact, setContact] = useState({ name: "", phone: "" });

  const studio = STUDIOS.find((s) => s.id === studioId) ?? STUDIOS[0];
  const days = useMemo(
    () => Array.from({ length: 7 }, (_, i) => addDays(new Date(), i)),
    [],
  );
  const selectedDay = days[dayOffset];
  const busy = busyFor(studioId, selectedDay);
  const pricePerHour =
    mode === "rehearsal" ? studio.prices.rehearsal : studio.prices.recording;
  const total = pricePerHour * duration;
  const slotOk = selectedHour
    ? spanFits(selectedHour, duration, busy) && !isPastHour(selectedDay, selectedHour)
    : false;

  function validate() {
    const next: typeof fieldErrors = {};
    if (!isValidName(contact.name)) next.name = FIELD_ERRORS.name;
    if (!isValidPhoneOrTelegram(contact.phone)) next.phone = FIELD_ERRORS.phone;
    if (!selectedHour || !slotOk) next.slot = FIELD_ERRORS.slot;
    setFieldErrors(next);
    return Object.keys(next).length === 0;
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    setError(null);
    const result = await submitLead({
      type: "booking",
      name: contact.name,
      phone: contact.phone,
      message: "Бронь студии",
      meta: {
        studio: studio.name,
        mode,
        date: dateKey(selectedDay),
        time: selectedHour,
        hours: duration,
        total,
      },
    });
    setSubmitting(false);
    if (!result.ok) {
      setError(result.error || "Не удалось отправить заявку");
      return;
    }
    setDone(true);
  }

  if (done) {
    return (
      <div className="border border-gold/25 bg-gold/5 p-8 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center bg-gold text-[var(--gold-on)]">
          <Check size={24} />
        </div>
        <h3 className="font-display text-2xl">Заявка принята</h3>
        <p className="mt-2 text-foreground/60">
          {studio.name} · {fmtDay(selectedDay)} · {selectedHour} · {duration} ч
          <br />
          Сумма: {formatPrice(total)}. Подтвердим время в Telegram.
        </p>
        <a
          href={SITE.telegram}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex min-h-11 items-center text-sm font-medium text-gold hover:underline"
        >
          Написать в Telegram
        </a>
      </div>
    );
  }

  return (
    <div className="border border-foreground/10 bg-navy-elevated p-5 md:p-8">
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 text-gold">
          <CalendarDays size={18} />
          <span className="text-xs font-medium tracking-[0.16em] uppercase">
            Выбор времени
          </span>
        </div>
        <span className="text-xs text-foreground/55">
          Сумма считается сразу. Слот подтверждаем в Telegram.
        </span>
      </div>

      <div className="mb-5 grid grid-cols-1 gap-2 sm:grid-cols-3">
        {STUDIOS.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => {
              setStudioId(s.id);
              setSelectedHour(null);
            }}
            className={cn(
              "min-h-14 border px-4 py-3 text-left transition",
              studioId === s.id
                ? "border-gold/50 bg-gold/10"
                : "border-foreground/10 bg-navy-elevated hover:border-foreground/20",
            )}
          >
            <div className="text-sm font-semibold">{s.name}</div>
            <div className="text-xs text-foreground/45">
              {s.size} · {s.capacity}
            </div>
          </button>
        ))}
      </div>

      <div className="mb-5 flex gap-2">
        {(
          [
            ["recording", "Запись"],
            ["rehearsal", "Репетиция"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setMode(id)}
            className={cn(
              "min-h-11 px-4 text-sm font-medium transition",
              mode === id
                ? "bg-foreground text-background"
                : "bg-foreground/5 text-foreground/70 hover:bg-foreground/10",
            )}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="mb-5 flex gap-2 overflow-x-auto pb-1">
        {days.map((d, i) => (
          <button
            key={dateKey(d)}
            type="button"
            onClick={() => {
              setDayOffset(i);
              setSelectedHour(null);
            }}
            className={cn(
              "min-h-14 min-w-[88px] shrink-0 border px-3 py-3 text-center text-sm transition",
              dayOffset === i
                ? "border-gold/50 bg-gold/10 text-foreground"
                : "border-foreground/10 text-foreground/60 hover:border-foreground/20",
            )}
          >
            {fmtDay(d)}
          </button>
        ))}
      </div>

      <div className="mb-5">
        <div className="mb-3 flex items-center gap-2 text-sm text-foreground/50">
          <Clock size={14} />
          Свободное время
        </div>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6">
          {HOURS.map((h) => {
            const fits = spanFits(h, duration, busy) && !isPastHour(selectedDay, h);
            const selected = selectedHour === h;
            return (
              <button
                key={h}
                type="button"
                disabled={!fits}
                onClick={() => setSelectedHour(h)}
                className={cn(
                  "min-h-11 border py-2.5 text-sm font-medium transition",
                  !fits &&
                    "cursor-not-allowed border-foreground/5 bg-navy-elevated text-foreground/20 line-through",
                  fits &&
                    !selected &&
                    "border-foreground/10 text-foreground/80 hover:border-gold/40",
                  selected && fits && "border-gold bg-gold text-[var(--gold-on)]",
                )}
              >
                {h}
              </button>
            );
          })}
        </div>
        <FieldError message={fieldErrors.slot} />
      </div>

      <div className="mb-6 flex flex-wrap items-center gap-3">
        <span className="text-sm text-foreground/50">Длительность:</span>
        {[1, 2, 3, 4, 6].map((h) => (
          <button
            key={h}
            type="button"
            onClick={() => {
              setDuration(h);
              setSelectedHour(null);
            }}
            className={cn(
              "min-h-11 px-3 text-sm transition",
              duration === h
                ? "bg-foreground text-background"
                : "bg-foreground/5 text-foreground/70 hover:bg-foreground/10",
            )}
          >
            {h} ч
          </button>
        ))}
      </div>

      <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border border-foreground/10 bg-foreground/5 px-5 py-4">
        <div>
          <div className="text-sm text-foreground/50">
            {studio.name} · {mode === "recording" ? "запись" : "репетиция"} ·{" "}
            {formatPrice(pricePerHour)}/час
          </div>
          <div className="font-display text-3xl">{formatPrice(total)}</div>
        </div>
        {selectedHour && (
          <div className="text-sm text-foreground/60">
            {fmtDay(selectedDay)} · с {selectedHour}
          </div>
        )}
      </div>

      <form onSubmit={submit} noValidate className="grid gap-3 sm:grid-cols-2">
        <TextField
          label="Имя"
          value={contact.name}
          onChange={(name) => setContact({ ...contact, name })}
          error={fieldErrors.name}
          autoComplete="name"
          placeholder="Как к тебе обращаться"
        />
        <TextField
          label="Телефон или Telegram"
          value={contact.phone}
          onChange={(phone) => setContact({ ...contact, phone })}
          error={fieldErrors.phone}
          autoComplete="tel"
          placeholder="+7… или @ник"
        />
        {error && (
          <p className="text-sm text-red-400 sm:col-span-2">
            {error}{" "}
            <a href={SITE.telegram} className="underline">
              Написать в Telegram
            </a>
          </p>
        )}
        <Button type="submit" size="lg" className="sm:col-span-2" disabled={submitting}>
          {submitting
            ? "Отправляем…"
            : selectedHour
              ? `Забронировать · ${formatPrice(total)}`
              : "Выбери время"}
        </Button>
      </form>
    </div>
  );
}
