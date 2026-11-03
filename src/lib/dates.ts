import { appConfig } from "../config";
import type { Lang } from "../types";

const locales: Record<Lang, string> = { pt: "pt-BR", es: "es", ru: "ru", en: "en" };

export function localDateKey(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: appConfig.timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const pick = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  return `${pick("year")}-${pick("month")}-${pick("day")}`;
}

export function formatTime(iso: string, lang: Lang) {
  return new Intl.DateTimeFormat(locales[lang], {
    timeZone: appConfig.timeZone,
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(iso));
}

export function formatDay(iso: string, lang: Lang) {
  const date = new Date(iso);
  const day = new Intl.DateTimeFormat(locales[lang], {
    timeZone: appConfig.timeZone,
    day: "2-digit",
  }).format(date);
  const month = new Intl.DateTimeFormat(locales[lang], {
    timeZone: appConfig.timeZone,
    month: "short",
  })
    .format(date)
    .replace(".", "");
  return { day, month };
}

export function zonedParts(iso: string) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: appConfig.timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date(iso));
  const pick = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  const hour = pick("hour") === "24" ? "00" : pick("hour");
  return { date: `${pick("year")}-${pick("month")}-${pick("day")}`, time: `${hour}:${pick("minute")}` };
}

/** Horário local de São Paulo, sem horário de verão. */
export function zonedIso(date: string, time: string) {
  return `${date}T${time}:00-03:00`;
}

export function isUpcoming(endIso: string, now = Date.now()) {
  return new Date(endIso).getTime() >= now;
}
