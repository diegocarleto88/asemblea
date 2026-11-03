import { type FormEvent, useState } from "react";
import { phoneTel, useLibrary } from "../../content/library";
import { useI18n } from "../../i18n/LanguageContext";
import type { Branch } from "../../types";
import { LocalizedFields } from "./fields";

function parseCoord(raw: string) {
  const value = raw.trim().replace(",", ".");
  if (!value) return null;
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}

export function AdminContactPage() {
  const { t } = useI18n();
  const { branches, saveBranches } = useLibrary();
  const [draft, setDraft] = useState<Branch[]>(branches);
  const [branchId, setBranchId] = useState(draft[0]?.id ?? "centro");
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const [coords, setCoords] = useState<Record<string, { lat: string; lng: string }>>(() =>
    Object.fromEntries(branches.map((item) => [item.id, { lat: item.latitude?.toString() ?? "", lng: item.longitude?.toString() ?? "" }])),
  );
  const branch = draft.find((item) => item.id === branchId) ?? draft[0];

  function update(patch: Partial<Branch>) {
    setSaved(false);
    setDraft((current) => current.map((item) => (item.id === branch.id ? { ...item, ...patch } : item)));
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const next = draft.map((item) => {
      const raw = coords[item.id] ?? { lat: "", lng: "" };
      return {
        ...item,
        name: item.name.trim(),
        phoneDisplay: item.phoneDisplay.trim(),
        phoneTel: phoneTel(item.phoneDisplay),
        latitude: parseCoord(raw.lat),
        longitude: parseCoord(raw.lng),
      };
    });
    if (next.some((item) => (item.latitude === null) !== (item.longitude === null))) {
      setError(t.admin.coordPair);
      setSaved(false);
      return;
    }
    saveBranches(next);
    setError("");
    setSaved(true);
  }

  if (!branch) return null;

  return (
    <section className="page">
      <h1 className="page-title">{t.admin.contact}</h1>
      <p className="lead">{t.admin.contactHint}</p>
      <div className="chips" role="tablist" aria-label={t.admin.contact}>
        {draft.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={item.id === branch.id}
            aria-pressed={item.id === branch.id}
            onClick={() => setBranchId(item.id)}
          >
            {item.name || item.id}
          </button>
        ))}
      </div>
      <form className="stack" onSubmit={onSubmit}>
        <label>
          {t.admin.branchName}
          <input value={branch.name} onChange={(event) => update({ name: event.target.value })} required />
        </label>
        <LocalizedFields legend={t.address} value={branch.address} onChange={(address) => update({ address })} />
        <LocalizedFields legend={t.schedule} value={branch.schedule} onChange={(schedule) => update({ schedule })} rows={3} />
        <label>
          {t.phone}
          <input value={branch.phoneDisplay} onChange={(event) => update({ phoneDisplay: event.target.value })} inputMode="tel" />
        </label>
        <label>
          {t.admin.latitude}
          <input
            inputMode="decimal"
            value={coords[branch.id]?.lat ?? ""}
            onChange={(event) => {
              setSaved(false);
              setError("");
              setCoords((current) => ({ ...current, [branch.id]: { lat: event.target.value, lng: current[branch.id]?.lng ?? "" } }));
            }}
          />
        </label>
        <label>
          {t.admin.longitude}
          <input
            inputMode="decimal"
            value={coords[branch.id]?.lng ?? ""}
            onChange={(event) => {
              setSaved(false);
              setError("");
              setCoords((current) => ({ ...current, [branch.id]: { lat: current[branch.id]?.lat ?? "", lng: event.target.value } }));
            }}
          />
        </label>
        {error && <p className="quiet">{error}</p>}
        {saved && <p className="quiet">{t.admin.saved}</p>}
        <button type="submit" className="btn">
          {t.admin.save}
        </button>
      </form>
    </section>
  );
}
