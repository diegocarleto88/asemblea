import { appConfig } from "../config";
import { textOf } from "../content/library";
import { testimonies } from "../data/testimonies";
import { useI18n } from "../i18n/LanguageContext";
import { openExternal, whatsappLink } from "../lib/openExternal";

export function TestimoniesPage() {
  const { lang, t } = useI18n();
  const link = whatsappLink(appConfig.whatsapp, t.testimonyDraft);

  return (
    <section className="page">
      <h1 className="page-title">{t.testimoniesTitle}</h1>
      <p className="lead">{t.testimoniesLead}</p>
      {testimonies.map((testimony) => (
        <article key={testimony.id} className="card testimony">
          <h2>{textOf(testimony.title, lang)}</h2>
          <p>{textOf(testimony.body, lang)}</p>
          <span className="ref">{testimony.author}</span>
        </article>
      ))}
      {link && (
        <button type="button" className="btn ghost" onClick={() => void openExternal(link)}>
          {t.shareTestimony}
        </button>
      )}
    </section>
  );
}
