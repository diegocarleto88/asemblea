import { langs, type Localized } from "../../types";

export function LocalizedFields({
  legend,
  value,
  onChange,
  rows,
}: {
  legend: string;
  value: Localized;
  onChange: (next: Localized) => void;
  rows?: number;
}) {
  return (
    <fieldset className="lang-fields">
      <legend>{legend}</legend>
      {langs.map((code) => (
        <label key={code}>
          {code.toUpperCase()}
          {rows ? (
            <textarea rows={rows} value={value[code]} onChange={(event) => onChange({ ...value, [code]: event.target.value })} />
          ) : (
            <input value={value[code]} onChange={(event) => onChange({ ...value, [code]: event.target.value })} />
          )}
        </label>
      ))}
    </fieldset>
  );
}

export function blankText(): Localized {
  return { pt: "", es: "", ru: "", en: "" };
}

export function hasText(value: Localized) {
  return langs.some((code) => value[code].trim() !== "");
}
