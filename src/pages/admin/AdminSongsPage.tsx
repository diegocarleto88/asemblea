import { type FormEvent, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { newId, textOf, useLibrary } from "../../content/library";
import { useI18n } from "../../i18n/LanguageContext";
import type { Song, SongTheme } from "../../types";
import { blankText, hasText, LocalizedFields } from "./fields";

const themes: SongTheme[] = ["adoracao", "comunhao", "oracao", "envio"];

export function AdminSongsPage() {
  const { lang, t } = useI18n();
  const { songs } = useLibrary();

  return (
    <section className="page">
      <h1 className="page-title">{t.admin.songs}</h1>
      <Link to="/admin/cancoes/nova" className="btn">
        {t.admin.newSong}
      </Link>
      {songs.length === 0 ? (
        <p className="quiet">{t.noSongs}</p>
      ) : (
        <ul className="plain">
          {songs.map((song) => (
            <li key={song.id}>
              <Link to={`/admin/cancoes/${song.id}`} className="song">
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

export function AdminSongForm() {
  const { songId } = useParams();
  const creating = songId === "nova";
  const { t } = useI18n();
  const { songs, saveSong, deleteSong } = useLibrary();
  const navigate = useNavigate();
  const existing = creating ? undefined : songs.find((item) => item.id === songId);
  const nextNumber = songs.reduce((max, song) => Math.max(max, song.number), 0) + 1;

  const [number, setNumber] = useState(String(existing?.number ?? nextNumber));
  const [theme, setTheme] = useState<SongTheme>(existing?.theme ?? "adoracao");
  const [title, setTitle] = useState(existing?.title ?? blankText());
  const [lyrics, setLyrics] = useState(existing?.lyrics ?? blankText());
  const [error, setError] = useState("");

  if (!creating && !existing) {
    return (
      <section className="page">
        <p className="quiet">{t.admin.missing}</p>
        <Link to="/admin/cancoes">{t.admin.songs}</Link>
      </section>
    );
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const parsed = Number(number);
    if (!Number.isInteger(parsed) || parsed < 1) {
      setError(t.admin.invalidNumber);
      return;
    }
    if (!hasText(title)) {
      setError(t.admin.required);
      return;
    }
    const next: Song = {
      id: existing?.id ?? newId("cancao"),
      number: parsed,
      theme,
      title,
      lyrics,
    };
    saveSong(next);
    navigate("/admin/cancoes");
  }

  return (
    <section className="page">
      <h1 className="page-title">{creating ? t.admin.newSong : t.admin.editSong}</h1>
      <form className="stack" onSubmit={onSubmit}>
        <label>
          {t.admin.number}
          <input inputMode="numeric" value={number} onChange={(event) => setNumber(event.target.value)} required />
        </label>
        <label>
          {t.admin.theme}
          <select value={theme} onChange={(event) => setTheme(event.target.value as SongTheme)}>
            {themes.map((item) => (
              <option key={item} value={item}>
                {t.themes[item]}
              </option>
            ))}
          </select>
        </label>
        <LocalizedFields legend={t.admin.titleField} value={title} onChange={setTitle} />
        <LocalizedFields legend={t.admin.lyrics} value={lyrics} onChange={setLyrics} rows={8} />
        {error && <p className="quiet">{error}</p>}
        <div className="btn-row">
          <button type="submit" className="btn">
            {t.admin.save}
          </button>
          {!creating && existing && (
            <button
              type="button"
              className="btn ghost"
              onClick={() => {
                if (!window.confirm(t.admin.confirmRemove)) return;
                deleteSong(existing.id);
                navigate("/admin/cancoes");
              }}
            >
              {t.admin.remove}
            </button>
          )}
        </div>
      </form>
    </section>
  );
}
