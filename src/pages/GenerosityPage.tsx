import { useState } from "react";
import { appConfig } from "../config";
import { useI18n } from "../i18n/LanguageContext";
import { openExternal } from "../lib/openExternal";

export function GenerosityPage() {
  const { t } = useI18n();
  const [note, setNote] = useState<"offer" | "tither" | null>(null);

  async function go(which: "offer" | "tither") {
    const url = which === "offer" ? appConfig.offeringUrl : appConfig.titherUrl;
    if (!url) {
      setNote(which);
      return;
    }
    setNote(null);
    await openExternal(url);
  }

  return (
    <section className="page">
      <h1 className="page-title">{t.generosityTitle}</h1>
      <p className="lead">{t.generosityLead}</p>
      <div className="stack">
        <button type="button" className="btn" onClick={() => void go("offer")}>
          {t.offer}
        </button>
        {note === "offer" && <p className="quiet">{t.linkMissing}</p>}
        <button type="button" className="btn olive" onClick={() => void go("tither")}>
          {t.tither}
        </button>
        {note === "tither" && <p className="quiet">{t.linkMissing}</p>}
      </div>
    </section>
  );
}
