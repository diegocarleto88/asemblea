import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { appConfig } from "../config";
import { events as seedEvents } from "../data/events";
import { songs as seedSongs } from "../data/songs";
import type { AssemblyEvent, Branch, EventKind, Localized, Song, SongTheme } from "../types";

const SONGS_KEY = "asemblea.content.songs.v1";
const EVENTS_KEY = "asemblea.content.events.v1";
const BRANCHES_KEY = "asemblea.content.branches.v1";

const themes = new Set<SongTheme>(["adoracao", "comunhao", "oracao", "envio"]);
const kinds = new Set<EventKind>(["culto", "ensaio", "estudo", "oracao", "jovens", "ceia"]);

function emptyLocalized(): Localized {
  return { pt: "", es: "", ru: "", en: "" };
}

function asLocalized(value: unknown): Localized | null {
  if (!value || typeof value !== "object") return null;
  const item = value as Partial<Localized>;
  if (typeof item.pt !== "string" || typeof item.es !== "string" || typeof item.ru !== "string") return null;
  return { pt: item.pt, es: item.es, ru: item.ru, en: typeof item.en === "string" ? item.en : "" };
}

function isSong(value: unknown): value is Song {
  if (!value || typeof value !== "object") return false;
  const item = value as Song;
  return (
    typeof item.id === "string" &&
    typeof item.number === "number" &&
    themes.has(item.theme) &&
    asLocalized(item.title) !== null &&
    asLocalized(item.lyrics) !== null
  );
}

function normalizeSong(value: unknown): Song | null {
  if (!isSong(value)) return null;
  const title = asLocalized(value.title);
  const lyrics = asLocalized(value.lyrics);
  if (!title || !lyrics) return null;
  return { ...value, title, lyrics };
}

function isEvent(value: unknown): value is AssemblyEvent {
  if (!value || typeof value !== "object") return false;
  const item = value as AssemblyEvent;
  return (
    typeof item.id === "string" &&
    typeof item.start === "string" &&
    typeof item.end === "string" &&
    kinds.has(item.kind) &&
    asLocalized(item.title) !== null &&
    asLocalized(item.place) !== null &&
    asLocalized(item.description) !== null
  );
}

function normalizeEvent(value: unknown): AssemblyEvent | null {
  if (!isEvent(value)) return null;
  const title = asLocalized(value.title);
  const place = asLocalized(value.place);
  const description = asLocalized(value.description);
  if (!title || !place || !description) return null;
  return { ...value, title, place, description };
}

function isBranch(value: unknown): value is Branch {
  if (!value || typeof value !== "object") return false;
  const item = value as Branch;
  return (
    typeof item.id === "string" &&
    typeof item.name === "string" &&
    asLocalized(item.address) !== null &&
    asLocalized(item.schedule) !== null &&
    typeof item.phoneDisplay === "string" &&
    typeof item.phoneTel === "string"
  );
}

function coord(value: unknown) {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

function normalizeBranch(value: unknown): Branch | null {
  if (!isBranch(value)) return null;
  const address = asLocalized(value.address);
  const schedule = asLocalized(value.schedule);
  if (!address || !schedule) return null;
  return {
    ...value,
    address,
    schedule,
    latitude: coord(value.latitude),
    longitude: coord(value.longitude),
    photo: typeof value.photo === "string" ? value.photo : "",
  };
}

function readArray<T>(key: string, normalize: (value: unknown) => T | null): T[] | null {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return null;
    return parsed.flatMap((item) => {
      const next = normalize(item);
      return next ? [next] : [];
    });
  } catch {
    return null;
  }
}

function writeArray(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* o aparelho pode recusar o armazenamento */
  }
}

function seedBranches(): Branch[] {
  return appConfig.branches.map((branch) => ({
    id: branch.id,
    name: branch.name,
    address: "address" in branch ? { ...branch.address } : emptyLocalized(),
    schedule: "schedule" in branch ? { ...branch.schedule } : emptyLocalized(),
    phoneDisplay: "phoneDisplay" in branch ? branch.phoneDisplay : "",
    phoneTel: "phoneTel" in branch ? branch.phoneTel : "",
    latitude: "latitude" in branch ? branch.latitude : null,
    longitude: "longitude" in branch ? branch.longitude : null,
    photo: "photo" in branch ? branch.photo : "",
  }));
}

function mergeBranches(stored: Branch[] | null): Branch[] {
  const seed = seedBranches();
  if (!stored) return seed;
  return seed.map((item) => {
    const saved = stored.find((branch) => branch.id === item.id);
    if (!saved) return item;
    const previousSchedule = "Domingos: 10:00 e 17:00 (Culto em russo)";
    return {
      ...item,
      ...saved,
      address: saved.address.pt.includes("249") || !saved.address.pt.trim() ? item.address : saved.address,
      schedule:
        saved.schedule.pt === previousSchedule ||
        saved.schedule.es.includes("refrigerio") ||
        !saved.schedule.pt.trim()
          ? item.schedule
          : saved.schedule,
      photo: saved.photo || item.photo,
      latitude: saved.latitude ?? item.latitude,
      longitude: saved.longitude ?? item.longitude,
    };
  });
}

function sortSongs(items: Song[]) {
  return [...items].sort((a, b) => a.number - b.number || a.title.pt.localeCompare(b.title.pt));
}

function sortEvents(items: AssemblyEvent[]) {
  return [...items].sort((a, b) => +new Date(a.start) - +new Date(b.start));
}

function mergeEvents(stored: AssemblyEvent[] | null): AssemblyEvent[] {
  if (!stored) return seedEvents;
  const seedById = new Map(seedEvents.map((event) => [event.id, event]));
  const removed = new Set(["ensaio", "estudo", "ceia"]);
  return stored.flatMap((event) => {
    if (removed.has(event.id)) return [];
    if (event.id === "culto-outubro" && event.start.startsWith("2026-10-25")) return [seedById.get(event.id) ?? event];
    if (event.id === "culto-08" && event.title.pt === "Culto de domingo") return [seedById.get(event.id) ?? event];
    if (event.id === "jovens" && event.start.startsWith("2026-12-05")) return [seedById.get(event.id) ?? event];
    return [event];
  });
}

type LibraryValue = {
  songs: Song[];
  events: AssemblyEvent[];
  branches: Branch[];
  saveSong: (song: Song) => void;
  deleteSong: (id: string) => void;
  saveEvent: (event: AssemblyEvent) => void;
  deleteEvent: (id: string) => void;
  saveBranches: (next: Branch[]) => void;
};

const LibraryContext = createContext<LibraryValue | null>(null);

export function LibraryProvider({ children }: { children: ReactNode }) {
  const [songs, setSongs] = useState<Song[]>(() => sortSongs(readArray(SONGS_KEY, normalizeSong) ?? seedSongs));
  const [events, setEvents] = useState<AssemblyEvent[]>(() => sortEvents(mergeEvents(readArray(EVENTS_KEY, normalizeEvent))));
  const [branches, setBranches] = useState<Branch[]>(() => mergeBranches(readArray(BRANCHES_KEY, normalizeBranch)));

  const value = useMemo<LibraryValue>(
    () => ({
      songs,
      events,
      branches,
      saveSong: (song) => {
        setSongs((current) => {
          const next = sortSongs(current.some((item) => item.id === song.id) ? current.map((item) => (item.id === song.id ? song : item)) : [...current, song]);
          writeArray(SONGS_KEY, next);
          return next;
        });
      },
      deleteSong: (id) => {
        setSongs((current) => {
          const next = current.filter((item) => item.id !== id);
          writeArray(SONGS_KEY, next);
          return next;
        });
      },
      saveEvent: (event) => {
        setEvents((current) => {
          const next = sortEvents(
            current.some((item) => item.id === event.id) ? current.map((item) => (item.id === event.id ? event : item)) : [...current, event],
          );
          writeArray(EVENTS_KEY, next);
          return next;
        });
      },
      deleteEvent: (id) => {
        setEvents((current) => {
          const next = current.filter((item) => item.id !== id);
          writeArray(EVENTS_KEY, next);
          return next;
        });
      },
      saveBranches: (next) => {
        const merged = mergeBranches(next);
        writeArray(BRANCHES_KEY, merged);
        setBranches(merged);
      },
    }),
    [songs, events, branches],
  );

  return <LibraryContext.Provider value={value}>{children}</LibraryContext.Provider>;
}

export function useLibrary() {
  const value = useContext(LibraryContext);
  if (!value) throw new Error("useLibrary fora do LibraryProvider");
  return value;
}

export function newId(prefix: string) {
  return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
}

export function phoneTel(display: string) {
  const cleaned = display.trim().replace(/[^\d+]/g, "");
  if (!cleaned) return "";
  return cleaned.startsWith("+") ? cleaned : `+${cleaned}`;
}

export function textOf(value: Localized, lang: keyof Localized) {
  return value[lang].trim() || value.pt.trim() || value.es.trim() || value.en.trim() || value.ru.trim();
}
