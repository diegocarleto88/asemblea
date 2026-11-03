import { appConfig } from "../config";
import { useI18n } from "../i18n/LanguageContext";
import { openExternal } from "../lib/openExternal";
import { bibleTranslations } from "../services/bible";

export function AboutPage() {
  const { t } = useI18n();
  const editions = Object.values(bibleTranslations);

  return (
    <section className="page">
      <h1 className="page-title">{t.aboutTitle}</h1>
      <p className="lead">{t.aboutLead}</p>
      <h2 className="section">{t.privacyTitle}</h2>
      <p>{t.privacyBody}</p>
      <h2 className="section">{t.creditsTitle}</h2>
      <ul className="plain credits">
        {editions.map((edition) => (
          <li key={edition.id}>
            <button type="button" className="text-link" onClick={() => void openExternal(edition.url)}>
              {edition.name}
            </button>
            <p className="quiet">{edition.credit}</p>
          </li>
        ))}
      </ul>
      <p className="credit">
        {appConfig.name} {appConfig.version}
      </p>
    </section>
  );
}
