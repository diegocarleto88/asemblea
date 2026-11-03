import { useEffect, useState } from "react";
import { StateLine } from "../components/StateLine";
import { useI18n } from "../i18n/LanguageContext";
import { bibleTranslations } from "../services/bible";
import { ensureTodayLanguage, revealToday, wordForToday, type WordRecord } from "../services/wordOfDay";

export function WordPage() {
  const { lang, t } = useI18n();
  const [record, setRecord] = useState<WordRecord | null>(() => wordForToday());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const today = wordForToday();
    setRecord(today);
    if (!today || today.byLang[lang]) return;
    let alive = true;
    setLoading(true);
    setError(false);
    ensureTodayLanguage(lang)
      .then((next) => {
        if (alive) setRecord(next);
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

  async function onReveal() {
    setLoading(true);
    setError(false);
    try {
      setRecord(await revealToday(lang));
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  const text = record?.byLang[lang];
  const pending = Boolean(record && !text);

  return (
    <section className="page">
      <h1 className="page-title">{t.wordTitle}</h1>
      {(loading || (pending && !error)) && <StateLine text={t.loading} />}
      {!loading && error && (
        <StateLine text={t.wordError} action={{ label: t.retry, onClick: () => (record ? setAttempt((value) => value + 1) : void onReveal()) }} />
      )}
      {!loading && !error && text && record && (
        <article className="card">
          <p className="quote">{text.text}</p>
          <p className="ref">
            {text.bookName} {record.chapter}:{record.verse}
          </p>
          <p className="credit">
            {bibleTranslations[lang].name}. {t.wordLocked}
          </p>
        </article>
      )}
      {!loading && !error && !record && (
        <>
          <p className="lead">{t.wordLead}</p>
          <button type="button" className="btn" onClick={() => void onReveal()}>
            {t.wordButton}
          </button>
        </>
      )}
    </section>
  );
}
