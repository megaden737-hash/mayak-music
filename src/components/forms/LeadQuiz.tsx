"use client";

import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Sparkles } from "lucide-react";
import { QUIZ_STEPS, SITE } from "@/lib/data";
import { submitLead } from "@/lib/leads";
import {
  FIELD_ERRORS,
  isValidName,
  isValidPhoneOrTelegram,
} from "@/lib/validation";
import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/forms/fields";
import { cn } from "@/lib/utils";

type Answers = Record<string, string>;

export function LeadQuiz({ compact = false }: { compact?: boolean }) {
  const [stepId, setStepId] = useState("goal");
  const [answers, setAnswers] = useState<Answers>({});
  const [history, setHistory] = useState<string[]>([]);
  const [form, setForm] = useState({ name: "", phone: "", contact: "" });
  const [fieldErrors, setFieldErrors] = useState<{ name?: string; phone?: string }>({});
  const [done, setDone] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const step = useMemo(
    () => QUIZ_STEPS.find((s) => s.id === stepId),
    [stepId],
  );

  const isContact = stepId === "contact";

  function pick(optionId: string, next: string) {
    setAnswers((prev) => ({ ...prev, [stepId]: optionId }));
    setHistory((prev) => [...prev, stepId]);
    setStepId(next);
  }

  function back() {
    const prev = history[history.length - 1];
    if (!prev) return;
    setHistory((h) => h.slice(0, -1));
    setStepId(prev);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const nextErrors: typeof fieldErrors = {};
    if (!isValidName(form.name)) nextErrors.name = FIELD_ERRORS.name;
    if (!isValidPhoneOrTelegram(form.phone)) nextErrors.phone = FIELD_ERRORS.phone;
    setFieldErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setSubmitting(true);
    setError(null);
    const result = await submitLead({
      type: "quiz",
      name: form.name,
      phone: form.phone,
      contact: form.contact,
      message: "Квиз / заявка с сайта",
      meta: {
        ...answers,
        source: typeof window !== "undefined" ? window.location.pathname : "",
      },
    });
    setSubmitting(false);
    if (!result.ok) {
      setError(result.error || "Ошибка отправки");
      return;
    }
    setDone(true);
  }

  if (done) {
    return (
      <div
        className={cn(
          "border border-gold/20 bg-gold/5 p-8 text-center md:p-10",
          compact && "p-6",
        )}
      >
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center bg-gold text-[var(--gold-on)]">
          <Check size={28} strokeWidth={2.5} />
        </div>
        <h3 className="font-display text-2xl">Заявка принята</h3>
        <p className="mx-auto mt-2 max-w-sm text-foreground/60">
          Спасибо, {form.name.split(" ")[0] || "друг"}! Ответим в Telegram. Можно написать сразу.
        </p>
        <a
          href={SITE.telegram}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex min-h-11 items-center text-sm font-medium text-gold hover:underline"
        >
          Написать в Telegram
        </a>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "border border-foreground/10 bg-navy-elevated p-6 md:p-8",
        compact && "p-5",
      )}
    >
      <div className="mb-6 flex items-center gap-2 text-gold">
        <Sparkles size={16} />
        <span className="text-xs font-medium tracking-[0.16em] uppercase">
          Заявка · 2 минуты
        </span>
      </div>

      {!isContact && step && (
        <>
          <h3 className="font-display text-2xl leading-tight md:text-3xl">
            {step.question}
          </h3>
          <div className="mt-6 grid gap-3">
            {step.options.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => pick(opt.id, opt.next)}
                className="group flex min-h-14 items-center justify-between border border-foreground/10 bg-background px-5 py-4 text-left transition duration-200 hover:border-gold/50 hover:bg-gold/10"
              >
                <span className="font-medium text-foreground/90 group-hover:text-foreground">
                  {opt.label}
                </span>
                <ArrowRight
                  size={18}
                  className="text-foreground/30 transition group-hover:text-gold"
                />
              </button>
            ))}
          </div>
        </>
      )}

      {isContact && (
        <form onSubmit={submit} noValidate className="space-y-4">
          <h3 className="font-display text-2xl leading-tight md:text-3xl">
            Куда прислать ответ?
          </h3>
          <p className="text-sm text-foreground/50">{SITE.responseSla}.</p>
          <TextField
            label="Имя"
            value={form.name}
            onChange={(name) => setForm({ ...form, name })}
            error={fieldErrors.name}
            autoComplete="name"
          />
          <TextField
            label="Телефон"
            value={form.phone}
            onChange={(phone) => setForm({ ...form, phone })}
            error={fieldErrors.phone}
            autoComplete="tel"
            placeholder="+7…"
          />
          <TextField
            label="Telegram или email"
            value={form.contact}
            onChange={(contact) => setForm({ ...form, contact })}
            placeholder="@ник или почта"
          />
          {error && (
            <p className="text-sm text-red-400">
              {error}{" "}
              <a href={SITE.telegram} className="underline">
                Написать в Telegram
              </a>
            </p>
          )}
          <Button type="submit" size="lg" className="w-full" disabled={submitting}>
            {submitting ? "Отправляем…" : "Отправить заявку"}
          </Button>
          <p className="text-center text-xs text-foreground/35">
            Нажимая кнопку, ты соглашаешься с{" "}
            <a href="/privacy" className="underline hover:text-foreground/60">
              политикой
            </a>
          </p>
        </form>
      )}

      {history.length > 0 && (
        <button
          type="button"
          onClick={back}
          className="mt-5 inline-flex min-h-11 items-center gap-1.5 text-sm text-foreground/45 transition hover:text-foreground"
        >
          <ArrowLeft size={14} />
          Назад
        </button>
      )}
    </div>
  );
}
