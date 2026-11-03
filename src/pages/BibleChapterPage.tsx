import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { StateLine } from "../components/StateLine";
import { useI18n } from "../i18n/LanguageContext";
import { bibleTranslations, fetchBooks, fetchChapter } from "../services/bible";
import type { BibleBook, BibleVerse } from "../types";

export function BibleChapterPage() {
  const { bookId = "", chapter: chapterParam = "" } = useParams();
  const chapter = Number(chapterParam);
  const { lang, t } = useI18n();
  const [book, setBook] = useState<BibleBook | null | undefined>(undefined);
  const [verses, setVerses] = useState<BibleVerse[] | null>(null);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let alive = true;
    setError(false);
    setVerses(null);
    setBook(undefined);
    if (!Number.isInteger(chapter) || chapter < 1) {
      setError(true);
      return;
    }
    Promise.all([fetchBooks(lang), fetchChapter(lang, bookId, chapter)])
      .then(([books, nextVerses]) => {
        if (!alive) return;
        const found = books.find((item) => item.id === bookId) ?? null;
        if (!found || chapter > found.chapters || nextVerses.length === 0) {
          setBook(found);
          setVerses([]);
          return;
        }
        setBook(found);
        setVerses(nextVerses);
      })
      .catch(() => {
        if (alive) setError(true);
      });
    return () => {
      alive = false;
    };
  }, [bookId, chapter, lang, attempt]);

  if (error) return <StateLine text={t.loadError} action={{ label: t.retry, onClick: () => setAttempt((value) => value + 1) }} />;
  if (book === undefined || verses === null) return <StateLine text={t.loading} />;
  if (!book || verses.length === 0) {
    return (
      <section className="page">
        <p className="quiet">{t.noChapter}</p>
        <Link to="/biblia">{t.bibleTitle}</Link>
      </section>
    );
  }

  const translation = bibleTranslations[lang];

  return (
    <section className="page">
      <p className="kicker">{translation.name}</p>
      <h1 className="page-title">
        {book.name} {chapter}
      </h1>
      <ol className="verses">
        {verses.map((verse) => (
          <li key={verse.number}>
            <span>{verse.number}</span>
            <p>{verse.text}</p>
          </li>
        ))}
      </ol>
      <div className="pager">
        {chapter > 1 ? (
          <Link to={`/biblia/${book.id}/${chapter - 1}`}>{t.previous}</Link>
        ) : (
          <span />
        )}
        {chapter < book.chapters ? <Link to={`/biblia/${book.id}/${chapter + 1}`}>{t.next}</Link> : <span />}
      </div>
      <p className="credit">{translation.credit}</p>
    </section>
  );
}
