import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { StateLine } from "../components/StateLine";
import { useI18n } from "../i18n/LanguageContext";
import { bibleTranslations, fetchBooks } from "../services/bible";
import type { BibleBook } from "../types";

export function BiblePage() {
  const { lang, t } = useI18n();
  const [books, setBooks] = useState<BibleBook[] | null>(null);
  const [error, setError] = useState(false);
  const [query, setQuery] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let alive = true;
    setError(false);
    setBooks(null);
    fetchBooks(lang)
      .then((next) => {
        if (alive) setBooks(next);
      })
      .catch(() => {
        if (alive) setError(true);
      });
    return () => {
      alive = false;
    };
  }, [lang, attempt]);

  const needle = query.trim().toLocaleLowerCase();
  const visible = (books ?? []).filter((book) => book.name.toLocaleLowerCase().includes(needle));
  const oldBooks = visible.filter((book) => book.order <= 39);
  const newBooks = visible.filter((book) => book.order > 39);

  return (
    <section className="page">
      <h1 className="page-title">{t.bibleTitle}</h1>
      <p className="lead">{t.bibleLead}</p>
      <p className="credit">{bibleTranslations[lang].name}. {t.bibleOnline}</p>
      {error && <StateLine text={t.loadError} action={{ label: t.retry, onClick: () => setAttempt((value) => value + 1) }} />}
      {!error && !books && <StateLine text={t.loading} />}
      {books && (
        <>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t.searchBooks}
            aria-label={t.searchBooks}
          />
          <BookGroup title={t.oldTestament} books={oldBooks} />
          <BookGroup title={t.newTestament} books={newBooks} />
        </>
      )}
    </section>
  );
}

function BookGroup({ title, books }: { title: string; books: BibleBook[] }) {
  if (books.length === 0) return null;
  return (
    <>
      <h2 className="section">{title}</h2>
      <ul className="plain">
        {books.map((book) => (
          <li key={book.id}>
            <Link to={`/biblia/${book.id}`} className="book-row">
              <span>{book.name}</span>
              <small>{book.chapters}</small>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
