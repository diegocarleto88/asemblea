import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { textOf, useLibrary } from "../content/library";
import { useI18n } from "../i18n/LanguageContext";
import { formatDay, formatTime, isUpcoming } from "../lib/dates";
import { useSession } from "../session";
import { ensureTodayLanguage, revealToday, wordForToday, type WordRecord } from "../services/wordOfDay";

export function HomePage() {
  const { lang, t } = useI18n();
  const { name } = useSession();
  const { events } = useLibrary();
  const next = events
    .filter((event) => isUpcoming(event.end))
    .sort((a, b) => +new Date(a.start) - +new Date(b.start))[0];
  const [word, setWord] = useState<WordRecord | null>(() => wordForToday());
  const [loading, setLoading] = useState(() => !wordForToday()?.byLang[lang]);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [seenLang, setSeenLang] = useState(lang);
  if (seenLang !== lang) {
    setSeenLang(lang);
    setLoading(!wordForToday()?.byLang[lang]);
    setError(false);
  }

  useEffect(() => {
    let alive = true;
    const today = wordForToday();
    if (today?.byLang[lang]) {
      setWord(today);
      setLoading(false);
      setError(false);
      return;
    }
    setLoading(true);
    setError(false);
    const load = today ? ensureTodayLanguage(lang) : revealToday(lang);
    load
      .then((nextWord) => {
        if (alive && nextWord) setWord(nextWord);
      })
      .catch(() => {
        if (alive) setError(true);
      })
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, [lang, attempt]);

  const verse = word?.byLang[lang];
  const when = next ? formatDay(next.start, lang) : null;

  return (
    <section className="page">
      <h1 className="page-title">{name ? t.greetingNamed.replace("{name}", name) : t.greeting}</h1>

      <div className="card">
        <Link to="/palavra" className="link-card">
          <span className="kicker">{t.wordTitle}</span>
          {verse ? (
            <>
              <p className="quote clamp">{verse.text}</p>
              <span className="ref">
                {verse.bookName} {word?.chapter}:{word?.verse}
              </span>
            </>
          ) : (
            <p className="quiet">{error && !loading ? t.wordError : t.loading}</p>
          )}
        </Link>
        {error && (
          <button type="button" className="btn ghost" onClick={() => setAttempt((value) => value + 1)}>
            {t.retry}
          </button>
        )}
      </div>

      <div className="block-title">
        <h2>{t.nextEvent}</h2>
        <Link to="/agenda">{t.seeAgenda}</Link>
      </div>
      {next && when ? (
        <Link to="/agenda" className="event link-card">
          <div className="datebox">
            <strong>{when.day}</strong>
            <span>{when.month}</span>
          </div>
          <div>
            <span className="kind">{t.kinds[next.kind]}</span>
            <h3>{textOf(next.title, lang)}</h3>
            <p>
              {formatTime(next.start, lang)}–{formatTime(next.end, lang)} · {textOf(next.place, lang)}
            </p>
          </div>
        </Link>
      ) : (
        <p className="quiet">{t.noEvents}</p>
      )}

      <Link to="/cancoes" className="btn">
        {t.openHymnal}
      </Link>
    </section>
  );
}
