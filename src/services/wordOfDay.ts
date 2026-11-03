import { versePool } from "../data/versePool";
import { localDateKey } from "../lib/dates";
import type { Lang } from "../types";
import { fetchBooks, fetchChapter } from "./bible";

const KEY = "asemblea.word.v1";

export type WordRecord = {
  date: string;
  bookId: string;
  chapter: number;
  verse: number;
  byLang: Partial<Record<Lang, { bookName: string; text: string }>>;
};

function isWordRecord(value: unknown): value is WordRecord {
  if (!value || typeof value !== "object") return false;
  const record = value as WordRecord;
  return (
    typeof record.date === "string" &&
    typeof record.bookId === "string" &&
    typeof record.chapter === "number" &&
    typeof record.verse === "number" &&
    typeof record.byLang === "object" &&
    record.byLang !== null
  );
}

export function readWord(): WordRecord | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    return isWordRecord(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function writeWord(record: WordRecord) {
  const current = readWord();
  const merged =
    current && current.date === record.date && current.bookId === record.bookId && current.chapter === record.chapter && current.verse === record.verse
      ? { ...record, byLang: { ...current.byLang, ...record.byLang } }
      : record;
  localStorage.setItem(KEY, JSON.stringify(merged));
}

export function wordForToday() {
  const record = readWord();
  if (!record || record.date !== localDateKey()) return null;
  return record;
}

async function withLanguage(record: WordRecord, lang: Lang): Promise<WordRecord> {
  if (record.byLang[lang]) return record;

  const books = await fetchBooks(lang);
  const book = books.find((item) => item.id === record.bookId);
  const verses = await fetchChapter(lang, record.bookId, record.chapter);
  const verse = verses.find((item) => item.number === record.verse);
  if (!book || !verse) throw new Error("verse");

  const next: WordRecord = {
    ...record,
    byLang: {
      ...record.byLang,
      [lang]: { bookName: book.name, text: verse.text },
    },
  };
  writeWord(next);
  return next;
}

/** Busca o texto do versículo já escolhido hoje, sem sortear outro. */
export async function ensureTodayLanguage(lang: Lang) {
  const today = wordForToday();
  if (!today) return null;
  return withLanguage(today, lang);
}

/** Sorteia só se ainda não houver palavra para a data local de hoje. A escolha fica gravada antes do texto, para o dia não mudar se a rede falhar. */
export async function revealToday(lang: Lang) {
  const today = wordForToday();
  if (today) return withLanguage(today, lang);

  const pick = versePool[Math.floor(Math.random() * versePool.length)];
  const created: WordRecord = {
    date: localDateKey(),
    bookId: pick.bookId,
    chapter: pick.chapter,
    verse: pick.verse,
    byLang: {},
  };
  writeWord(created);
  return withLanguage(created, lang);
}
