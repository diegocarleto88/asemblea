import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { textOf, useLibrary } from "../content/library";
import { useI18n } from "../i18n/LanguageContext";

const SIZES = [1.05, 1.22, 1.42, 1.64];

export function SongPage() {
  const { songId } = useParams();
  const { lang, t } = useI18n();
  const { songs } = useLibrary();
  const song = songs.find((item) => item.id === songId);
  const [size, setSize] = useState(1);

  if (!song) {
    return (
      <section className="page">
        <p className="quiet">{t.missingSong}</p>
        <Link to="/cancoes">{t.songsTitle}</Link>
      </section>
    );
  }

  return (
    <section className="page">
      <p className="kicker">
        {String(song.number).padStart(2, "0")} · {t.themes[song.theme]}
      </p>
      <div className="title-row">
        <h1 className="page-title">{textOf(song.title, lang)}</h1>
        <div className="size-controls">
          <button type="button" onClick={() => setSize((value) => Math.max(0, value - 1))} disabled={size === 0} aria-label={t.smaller}>
            A−
          </button>
          <button
            type="button"
            onClick={() => setSize((value) => Math.min(SIZES.length - 1, value + 1))}
            disabled={size === SIZES.length - 1}
            aria-label={t.larger}
          >
            A+
          </button>
        </div>
      </div>
      <pre className="lyrics" style={{ fontSize: `${SIZES[size]}rem` }}>
        {textOf(song.lyrics, lang)}
      </pre>
    </section>
  );
}
