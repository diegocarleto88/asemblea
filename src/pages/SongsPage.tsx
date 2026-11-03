import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { textOf, useLibrary } from "../content/library";
import { useI18n } from "../i18n/LanguageContext";
import type { SongTheme } from "../types";

const themes: Array<"all" | SongTheme> = ["all", "adoracao", "comunhao", "oracao", "envio"];

export function SongsPage() {
  const { lang, t } = useI18n();
  const { songs } = useLibrary();
  const [query, setQuery] = useState("");
  const [theme, setTheme] = useState<(typeof themes)[number]>("all");

  const visible = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase();
    return songs.filter((song) => {
      if (theme !== "all" && song.theme !== theme) return false;
      if (!needle) return true;
      const haystack = `${song.number} ${textOf(song.title, lang)} ${textOf(song.lyrics, lang)}`.toLocaleLowerCase();
      return haystack.includes(needle);
    });
  }, [lang, query, songs, theme]);

  return (
    <section className="page">
      <h1 className="page-title">{t.songsTitle}</h1>
      <p className="lead">{t.songsLead}</p>
      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder={t.searchSongs}
        aria-label={t.searchSongs}
        inputMode="search"
      />
      <div className="chips" role="group" aria-label={t.themes.all}>
        {themes.map((item) => (
          <button key={item} type="button" aria-pressed={theme === item} onClick={() => setTheme(item)}>
            {t.themes[item]}
          </button>
        ))}
      </div>
      {visible.length === 0 ? (
        <p className="quiet">{t.noSongs}</p>
      ) : (
        <ul className="plain">
          {visible.map((song) => (
            <li key={song.id}>
              <Link to={`/cancoes/${song.id}`} className="song">
                <span className="num">{String(song.number).padStart(2, "0")}</span>
                <span>
                  <strong>{textOf(song.title, lang)}</strong>
                  <small>{t.themes[song.theme]}</small>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
