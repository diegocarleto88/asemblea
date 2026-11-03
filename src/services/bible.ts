import type { BibleBook, BibleVerse, Lang } from "../types";

const API = "https://bible.helloao.org/api";

/**
 * Bible Gateway não oferece licença para embutir o texto no app.
 * Estas edições podem ser distribuídas: a Bíblia Livre pede atribuição;
 * a Reina-Valera 1909, a World English Bible e o Sinodal russo são domínio público.
 */
export const bibleTranslations: Record<
  Lang,
  { id: string; name: string; credit: string; url: string }
> = {
  pt: {
    id: "por_blj",
    name: "Bíblia Livre",
    credit: "Bíblia Livre (eBible.org). Atribuição exigida; uso comercial permitido.",
    url: "https://ebible.org/Scriptures/details.php?id=porbr2018",
  },
  es: {
    id: "spa_r09",
    name: "Reina-Valera 1909",
    credit: "Santa Biblia, Reina-Valera 1909. Dominio público.",
    url: "https://bible.helloao.org/",
  },
  ru: {
    id: "rus_syn",
    name: "Синодальный перевод",
    credit: "Синодальный перевод. Общественное достояние.",
    url: "https://bible.helloao.org/",
  },
  en: {
    id: "eng_web",
    name: "World English Bible",
    credit: "World English Bible. Public domain.",
    url: "https://worldenglish.bible/",
  },
};

const booksCache = new Map<Lang, BibleBook[]>();
const chapterCache = new Map<string, BibleVerse[]>();

type RawBook = {
  id: string;
  name: string;
  commonName?: string;
  order: number;
  numberOfChapters: number;
};

type RawNode = {
  type?: string;
  number?: number;
  content?: unknown;
};

function verseText(content: unknown): string {
  if (typeof content === "string") return content;
  if (Array.isArray(content)) return content.map(verseText).join("");
  if (content && typeof content === "object" && "text" in content) {
    return verseText((content as { text: unknown }).text);
  }
  return "";
}

export async function fetchBooks(lang: Lang): Promise<BibleBook[]> {
  const cached = booksCache.get(lang);
  if (cached) return cached;

  const translation = bibleTranslations[lang].id;
  const response = await fetch(`${API}/${translation}/books.json`);
  if (!response.ok) throw new Error("books");

  const data = (await response.json()) as { books?: RawBook[] };
  const books = (data.books ?? [])
    .map((book) => ({
      id: book.id,
      name: book.commonName || book.name,
      order: book.order,
      chapters: book.numberOfChapters,
    }))
    .sort((a, b) => a.order - b.order);

  booksCache.set(lang, books);
  return books;
}

export async function fetchChapter(lang: Lang, bookId: string, chapter: number): Promise<BibleVerse[]> {
  const key = `${lang}:${bookId}:${chapter}`;
  const cached = chapterCache.get(key);
  if (cached) return cached;

  const translation = bibleTranslations[lang].id;
  const response = await fetch(`${API}/${translation}/${bookId}/${chapter}.json`);
  if (!response.ok) throw new Error("chapter");

  const data = (await response.json()) as { chapter?: { content?: RawNode[] } };
  const verses = (data.chapter?.content ?? [])
    .filter((node) => node.type === "verse" && typeof node.number === "number")
    .map((node) => ({
      number: node.number as number,
      text: verseText(node.content).replace(/\s+/g, " ").trim(),
    }))
    .filter((verse) => verse.text.length > 0);

  chapterCache.set(key, verses);
  return verses;
}
