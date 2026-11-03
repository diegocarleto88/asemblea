export const langs = ["pt", "es", "ru", "en"] as const;

export type Lang = (typeof langs)[number];

export type Localized = Record<Lang, string>;

export type SongTheme = "adoracao" | "comunhao" | "oracao" | "envio";

export type Song = {
  id: string;
  number: number;
  theme: SongTheme;
  title: Localized;
  lyrics: Localized;
};

export type EventKind = "culto" | "ensaio" | "estudo" | "oracao" | "jovens" | "ceia";

export type AssemblyEvent = {
  id: string;
  start: string;
  end: string;
  kind: EventKind;
  title: Localized;
  place: Localized;
  description: Localized;
};

export type Branch = {
  id: string;
  name: string;
  address: Localized;
  schedule: Localized;
  phoneDisplay: string;
  phoneTel: string;
  latitude: number | null;
  longitude: number | null;
  photo: string;
};

export type Testimony = {
  id: string;
  author: string;
  title: Localized;
  body: Localized;
};

export type BibleBook = {
  id: string;
  name: string;
  order: number;
  chapters: number;
};

export type BibleVerse = {
  number: number;
  text: string;
};
