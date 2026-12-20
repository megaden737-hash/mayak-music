export function digitsOnly(value: string) {
  return value.replace(/\D/g, "");
}

export function isValidName(value: string) {
  return value.trim().length >= 2;
}

export function isValidPhoneOrTelegram(value: string) {
  const trimmed = value.trim();
  if (!trimmed) return false;

  const handle = trimmed.startsWith("@") ? trimmed.slice(1) : trimmed;
  if (/^[a-zA-Z][a-zA-Z0-9_]{4,31}$/.test(handle) && /[a-zA-Z]/.test(handle)) {
    return true;
  }

  const digits = digitsOnly(trimmed);
  if (digits.length === 11 && (digits.startsWith("7") || digits.startsWith("8"))) {
    return true;
  }
  if (digits.length === 10) return true;
  return false;
}

export function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function isValidShareLink(value: string) {
  const trimmed = value.trim();
  if (!trimmed) return false;
  try {
    const url = new URL(trimmed);
    if (url.protocol !== "http:" && url.protocol !== "https:") return false;
    const host = url.hostname.replace(/^www\./, "");
    return (
      host === "disk.yandex.ru" ||
      host === "disk.yandex.com" ||
      host.endsWith(".disk.yandex.ru") ||
      host === "drive.google.com" ||
      host === "docs.google.com" ||
      host === "t.me" ||
      host === "telegram.me" ||
      host === "dropbox.com" ||
      host.endsWith(".dropbox.com")
    );
  } catch {
    return false;
  }
}

export const FIELD_ERRORS = {
  name: "Укажи имя — минимум 2 символа",
  phone: "Укажи телефон в формате +7… или Telegram @ник",
  email: "Укажи корректный email",
  link: "Вставь ссылку на Яндекс Диск, Google Drive или Telegram",
  required: "Заполни это поле",
  agree: "Нужно согласие с политикой и офертой",
  slot: "Выбери свободное время",
} as const;
