import { type FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import { appConfig } from "../config";
import { useI18n } from "../i18n/LanguageContext";
import { openExternal } from "../lib/openExternal";
import { useSession } from "../session";

export function LoginPage() {
  const { t } = useI18n();
  const { name, saveName, clearName } = useSession();
  const [draft, setDraft] = useState(name);
  const [saved, setSaved] = useState(false);

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    saveName(draft);
    setSaved(true);
  }

  return (
    <section className="page">
      <h1 className="page-title">{t.loginTitle}</h1>
      <p className="lead">{t.loginLead}</p>
      {appConfig.loginUrl && (
        <button type="button" className="btn" onClick={() => void openExternal(appConfig.loginUrl)}>
          {t.loginExternal}
        </button>
      )}
      <form className="stack card" onSubmit={onSubmit}>
        <p className="quiet">{t.loginLocal}</p>
        <label>
          {t.nameLabel}
          <input
            value={draft}
            onChange={(event) => {
              setDraft(event.target.value);
              setSaved(false);
            }}
            placeholder={t.yourName}
            autoComplete="nickname"
            maxLength={40}
          />
        </label>
        <button type="submit" className="btn olive">
          {t.saveName}
        </button>
        {saved && <p className="quiet">{t.saved}</p>}
        {name && (
          <button
            type="button"
            className="btn ghost"
            onClick={() => {
              clearName();
              setDraft("");
              setSaved(false);
            }}
          >
            {t.logout}
          </button>
        )}
      </form>
      <Link to="/admin/entrar" className="text-link admin-entry">
        {t.admin.entry}
      </Link>
    </section>
  );
}
