const MONTHS: Record<string, number> = {
  янв: 0,
  фев: 1,
  мар: 2,
  апр: 3,
  май: 4,
  июн: 5,
  июл: 6,
  авг: 7,
  сен: 8,
  окт: 9,
  ноя: 10,
  дек: 11,
};

export function parseRuEventDate(value: string): Date | null {
  const match = value.trim().toLowerCase().match(/^(\d{1,2})\s+([а-яё]{3})\s+(\d{4})$/);
  if (!match) return null;
  const day = Number(match[1]);
  const month = MONTHS[match[2]];
  const year = Number(match[3]);
  if (month === undefined) return null;
  return new Date(year, month, day, 23, 59, 59);
}

export function isUpcomingEvent(dateLabel: string, now = new Date()) {
  const date = parseRuEventDate(dateLabel);
  if (!date) return false;
  return date.getTime() >= now.getTime();
}
