"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { SITE } from "@/lib/data";
import { submitLead } from "@/lib/leads";
import {
  FIELD_ERRORS,
  isValidEmail,
  isValidName,
  isValidPhoneOrTelegram,
  isValidShareLink,
} from "@/lib/validation";
import { Button } from "@/components/ui/Button";
import { FieldError, TextField } from "@/components/forms/fields";

type FormState = {
  trackTitle: string;
  artist: string;
  genre: string;
  releaseDate: string;
  explicit: "no" | "yes";
  language: string;
  copyright: string;
  email: string;
  phone: string;
  trackLink: string;
  coverLink: string;
  agree: boolean;
};

const initial: FormState = {
  trackTitle: "",
  artist: "",
  genre: "",
  releaseDate: "",
  explicit: "no",
  language: "ru",
  copyright: "",
  email: "",
  phone: "",
  trackLink: "",
  coverLink: "",
  agree: false,
};

function todayIso() {
  const d = new Date();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

function parseRuDateInput(value: string) {
  const match = value.trim().match(/^(\d{1,2})\.(\d{1,2})\.(\d{4})$/);
  if (!match) return null;
  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);
  const date = new Date(year, month - 1, day);
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

export function DistributionForm() {
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  function validate() {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.trackTitle.trim()) next.trackTitle = FIELD_ERRORS.required;
    if (!isValidName(form.artist)) next.artist = FIELD_ERRORS.name;
    if (!isValidEmail(form.email)) next.email = FIELD_ERRORS.email;
    if (!isValidPhoneOrTelegram(form.phone)) next.phone = FIELD_ERRORS.phone;
    if (!isValidShareLink(form.trackLink)) next.trackLink = FIELD_ERRORS.link;
    if (!isValidShareLink(form.coverLink)) next.coverLink = FIELD_ERRORS.link;
    if (form.releaseDate) {
      const iso = parseRuDateInput(form.releaseDate);
      if (!iso) next.releaseDate = "Укажи дату в формате ДД.ММ.ГГГГ";
      else if (iso < todayIso()) next.releaseDate = "Дата релиза не может быть в прошлом";
    }
    if (!form.agree) next.agree = FIELD_ERRORS.agree;
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!validate()) return;

    setSubmitting(true);
    const result = await submitLead({
      type: "distribution",
      name: form.artist,
      phone: form.phone,
      contact: form.email,
      message: `Релиз: ${form.trackTitle}`,
      meta: {
        trackTitle: form.trackTitle,
        artist: form.artist,
        genre: form.genre,
        releaseDate: parseRuDateInput(form.releaseDate) ?? form.releaseDate,
        explicit: form.explicit,
        language: form.language,
        copyright: form.copyright,
        trackLink: form.trackLink,
        coverLink: form.coverLink,
      },
    });
    setSubmitting(false);

    if (!result.ok) {
      setError(result.error || "Не удалось отправить");
      return;
    }
    setDone(true);
  }

  if (done) {
    return (
      <div className="border border-gold/25 bg-gold/5 p-8 text-center md:p-10">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center bg-gold text-[var(--gold-on)]">
          <Check size={28} strokeWidth={2.5} />
        </div>
        <h3 className="font-display text-2xl">Заявка на релиз принята</h3>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-foreground/60">
          Мы получили данные по «{form.trackTitle}» · {form.artist}. Проверим ссылки
          и подтвердим отгрузку в Telegram.
        </p>
        <Button href={SITE.telegram} size="lg" className="mt-6">
          Написать {SITE.telegramHandle}
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="border border-foreground/10 bg-navy-elevated p-5 md:p-8"
    >
      <div className="mb-6">
        <div className="text-xs font-medium tracking-[0.16em] text-gold uppercase">
          Дистрибуция
        </div>
        <h3 className="mt-2 font-display text-2xl md:text-3xl">Отправить релиз</h3>
        <p className="mt-2 text-sm text-foreground/55">
          Заполни метаданные и пришли ссылки на трек и обложку. После проверки
          выложим на Spotify, Apple, VK, Яндекс, TikTok и другие площадки.
          Дистрибуция — 3 900 ₽.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          label="Название трека"
          value={form.trackTitle}
          onChange={(trackTitle) => setForm({ ...form, trackTitle })}
          error={errors.trackTitle}
        />
        <TextField
          label="Артист"
          value={form.artist}
          onChange={(artist) => setForm({ ...form, artist })}
          error={errors.artist}
        />
        <TextField
          label="Жанр"
          value={form.genre}
          onChange={(genre) => setForm({ ...form, genre })}
          placeholder="Hip-Hop, Pop…"
        />
        <label className="block">
          <span className="mb-1.5 block text-xs text-foreground/50">Желаемая дата релиза</span>
          <input
            type="text"
            inputMode="numeric"
            placeholder="ДД.ММ.ГГГГ"
            value={form.releaseDate}
            onChange={(e) => setForm({ ...form, releaseDate: e.target.value })}
            className="field"
          />
          <p className="mt-1.5 text-xs text-foreground/45">Например, 15.01.2027</p>
          <FieldError message={errors.releaseDate} />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs text-foreground/50">Explicit</span>
          <select
            value={form.explicit}
            onChange={(e) =>
              setForm({
                ...form,
                explicit: e.target.value as "yes" | "no",
              })
            }
            className="field"
          >
            <option value="no">Нет</option>
            <option value="yes">Да</option>
          </select>
        </label>
        <TextField
          label="Язык"
          value={form.language}
          onChange={(language) => setForm({ ...form, language })}
          placeholder="ru / en"
        />
        <TextField
          label="Правообладатель"
          value={form.copyright}
          onChange={(copyright) => setForm({ ...form, copyright })}
          className="sm:col-span-2"
        />
        <TextField
          label="Email"
          type="email"
          value={form.email}
          onChange={(email) => setForm({ ...form, email })}
          error={errors.email}
          autoComplete="email"
        />
        <TextField
          label="Телефон или Telegram"
          value={form.phone}
          onChange={(phone) => setForm({ ...form, phone })}
          error={errors.phone}
          placeholder="+7… или @ник"
        />
        <TextField
          label="Ссылка на трек"
          value={form.trackLink}
          onChange={(trackLink) => setForm({ ...form, trackLink })}
          error={errors.trackLink}
          placeholder="Яндекс Диск, Google Drive или Telegram"
          className="sm:col-span-2"
        />
        <TextField
          label="Ссылка на обложку"
          value={form.coverLink}
          onChange={(coverLink) => setForm({ ...form, coverLink })}
          error={errors.coverLink}
          placeholder="Яндекс Диск, Google Drive или Telegram"
          className="sm:col-span-2"
        />
      </div>

      <label className="mt-6 flex cursor-pointer items-start gap-3 text-sm text-foreground/55">
        <input
          type="checkbox"
          checked={form.agree}
          onChange={(e) => setForm({ ...form, agree: e.target.checked })}
          className="mt-1 h-4 w-4"
        />
        <span>
          Согласен с{" "}
          <a href="/privacy" className="text-gold underline-offset-2 hover:underline">
            политикой
          </a>{" "}
          и{" "}
          <a href="/offer" className="text-gold underline-offset-2 hover:underline">
            офертой
          </a>
          .
        </span>
      </label>
      <FieldError message={errors.agree} />

      {error && <p className="mt-4 text-sm text-red-400">{error}</p>}

      <Button type="submit" size="lg" className="mt-6 w-full" disabled={submitting}>
        {submitting ? "Отправляем…" : "Отправить заявку на релиз"}
      </Button>
    </form>
  );
}
