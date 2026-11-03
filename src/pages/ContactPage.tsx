import { useState } from "react";
import { textOf, useLibrary } from "../content/library";
import { useI18n } from "../i18n/LanguageContext";
import { appConfig } from "../config";
import { instagramLink, mapsDirections, mapsEmbed, openExternal, uberDropoff, whatsappLink } from "../lib/openExternal";
import type { Branch } from "../types";

function published(branch: Branch) {
  const filled = (value: Branch["address"]) => value.pt.trim() || value.es.trim() || value.en.trim() || value.ru.trim();
  const located = branch.latitude !== null && branch.longitude !== null;
  return Boolean(branch.phoneDisplay.trim() || filled(branch.address) || filled(branch.schedule) || located);
}

export function ContactPage() {
  const { lang, t } = useI18n();
  const { branches } = useLibrary();
  const [branchId, setBranchId] = useState(branches[0]?.id ?? "centro");
  const branch = branches.find((item) => item.id === branchId) ?? branches[0];
  const address = branch ? textOf(branch.address, lang) : "";
  const schedule = branch ? textOf(branch.schedule, lang) : "";
  const pin =
    branch && branch.latitude !== null && branch.longitude !== null
      ? `${branch.latitude},${branch.longitude}`
      : address.replace(/\s*—\s*/g, ", ");
  const instagram = instagramLink(appConfig.instagram);

  if (!branch) return null;

  return (
    <section className="page">
      <h1 className="page-title">{t.contactTitle}</h1>
      <p className="lead">{t.contactLead}</p>
      <div className="chips" role="tablist" aria-label={t.contactTitle}>
        {branches.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={item.id === branch.id}
            aria-pressed={item.id === branch.id}
            onClick={() => setBranchId(item.id)}
          >
            {item.name}
          </button>
        ))}
      </div>
      {branch.photo && <img className="branch-photo" src={branch.photo} alt={branch.name} />}
      {published(branch) ? (
        <dl className="facts">
          {address && (
            <div>
              <dt>{t.address}</dt>
              <dd>{address}</dd>
            </div>
          )}
          {schedule && (
            <div>
              <dt>{t.schedule}</dt>
              <dd>
                <ul className="schedule">
                  {schedule
                    .split("\n")
                    .map((line) => line.trim())
                    .filter(Boolean)
                    .map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                </ul>
              </dd>
            </div>
          )}
          {pin && (
            <div>
              <dt>{t.map}</dt>
              <dd>
                <iframe className="map-frame" title={t.map} src={mapsEmbed(pin)} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
                <div className="map-actions">
                  <button type="button" className="btn" onClick={() => void openExternal(mapsDirections(pin))}>
                    {t.openMaps}
                  </button>
                  <button
                    type="button"
                    className="btn uber"
                    onClick={() => void openExternal(uberDropoff(branch.name, address || pin, branch.latitude, branch.longitude))}
                  >
                    {t.callUber}
                  </button>
                </div>
              </dd>
            </div>
          )}
          {branch.phoneDisplay && (
            <div>
              <dt>{t.phone}</dt>
              <dd>
                <a href={`tel:${branch.phoneTel || branch.phoneDisplay}`}>{branch.phoneDisplay}</a>
                {branch.phoneTel && (
                  <button type="button" className="btn whatsapp" onClick={() => void openExternal(whatsappLink(branch.phoneTel))}>
                    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        fill="currentColor"
                        d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.34 4.94L2 22l5.39-1.41a10.1 10.1 0 0 0 4.65 1.12h.01c5.46 0 9.89-4.4 9.89-9.83C21.94 6.4 17.5 2 12.04 2zm5.76 13.89c-.24.68-1.4 1.3-1.94 1.38-.5.07-1.12.1-1.81-.11-.42-.13-.95-.3-1.64-.59-2.88-1.24-4.76-4.14-4.9-4.33-.14-.2-1.16-1.54-1.16-2.94s.73-2.08 1-2.37c.26-.28.57-.35.76-.35h.55c.17 0 .41-.07.64.49.24.58.82 2 .89 2.15.07.14.12.32.02.51-.1.2-.14.32-.28.49-.14.17-.29.38-.42.51-.14.14-.28.29-.12.56.16.27.71 1.17 1.53 1.9 1.05.94 1.94 1.23 2.21 1.37.27.14.43.12.59-.07.16-.2.68-.79.86-1.06.18-.27.36-.23.6-.14.24.09 1.54.73 1.8.86.26.13.44.2.5.31.07.11.07.65-.17 1.33z"
                      />
                    </svg>
                    {t.whatsapp}
                  </button>
                )}
              </dd>
            </div>
          )}
        </dl>
      ) : (
        <p className="quiet">{t.branchEmpty}</p>
      )}
      {instagram && (
        <dl className="facts">
          <div>
            <dt>{t.instagram}</dt>
            <dd>
              <a
                className="instagram-link"
                href={instagram}
                onClick={(event) => {
                  event.preventDefault();
                  void openExternal(instagram);
                }}
              >
                <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="1.75" />
                  <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.75" />
                  <circle cx="17.4" cy="6.6" r="1" fill="currentColor" />
                </svg>
                @{appConfig.instagram}
              </a>
            </dd>
          </div>
        </dl>
      )}
    </section>
  );
}
