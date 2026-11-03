import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { StateLine } from "../components/StateLine";
import { useI18n } from "../i18n/LanguageContext";
import { fetchBooks } from "../services/bible";
import type { BibleBook } from "../types";

export function BibleBookPage() {
  const { bookId = "" } = useParams();
  const { lang, t } = useI18n();
  const [book, setBook] = useState<BibleBook | null | undefined>(undefined);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let alive = true;
    setError(false);
    setBook(undefined);
    fetchBooks(lang)
      .then((books) => {
        if (!alive) return;
        setBook(books.find((item) => item.id === bookId) ?? null);
      })
      .catch(() => {
        if (alive) setError(true);
      });
    return () => {
      alive = false;
    };
  }, [bookId, lang, attempt]);

  if (error) return <StateLine text={t.loadError} action={{ label: t.retry, onClick: () => setAttempt((value) => value + 1) }} />;
  if (book === undefined) return <StateLine text={t.loading} />;
  if (!book) {
    return (
      <section className="page">
        <p className="quiet">{t.noBook}</p>
        <Link to="/biblia">{t.bibleTitle}</Link>
      </section>
    );
  }

  return (
    <section className="page">
      <h1 className="page-title">{book.name}</h1>
      <p className="lead">{t.chapters}</p>
      <div className="chapter-grid">
        {Array.from({ length: book.chapters }, (_, index) => index + 1).map((chapter) => (
          <Link key={chapter} to={`/biblia/${book.id}/${chapter}`}>
            {chapter}
          </Link>
        ))}
      </div>
    </section>
  );
}
