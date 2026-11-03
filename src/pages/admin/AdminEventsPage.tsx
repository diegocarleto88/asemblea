import { type FormEvent, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { newId, textOf, useLibrary } from "../../content/library";
import { useI18n } from "../../i18n/LanguageContext";
import { formatDay, zonedIso, zonedParts } from "../../lib/dates";
import type { AssemblyEvent, EventKind } from "../../types";
import { blankText, hasText, LocalizedFields } from "./fields";

const kinds: EventKind[] = ["culto", "ensaio", "estudo", "oracao", "jovens", "ceia"];

export function AdminEventsPage() {
  const { lang, t } = useI18n();
  const { events } = useLibrary();

  return (
    <section className="page">
      <h1 className="page-title">{t.admin.events}</h1>
      <Link to="/admin/eventos/novo" className="btn">
        {t.admin.newEvent}
      </Link>
      <ul className="plain">
        {events.map((event) => {
          const when = formatDay(event.start, lang);
          return (
            <li key={event.id}>
              <Link to={`/admin/eventos/${event.id}`} className="song">
                <span className="num">
                  {when.day} {when.month}
                </span>
                <span>
                  <strong>{textOf(event.title, lang)}</strong>
                  <small>{t.kinds[event.kind]}</small>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function AdminEventForm() {
  const { eventId } = useParams();
  const creating = eventId === "novo";
  const { t } = useI18n();
  const { events, saveEvent, deleteEvent } = useLibrary();
  const navigate = useNavigate();
  const existing = creating ? undefined : events.find((item) => item.id === eventId);
  const initial = existing ? zonedParts(existing.start) : zonedParts(new Date().toISOString());
  const initialEnd = existing ? zonedParts(existing.end) : { time: "21:00" };

  const [kind, setKind] = useState<EventKind>(existing?.kind ?? "culto");
  const [date, setDate] = useState(initial.date);
  const [start, setStart] = useState(existing ? initial.time : "19:00");
  const [end, setEnd] = useState(initialEnd.time);
  const [title, setTitle] = useState(existing?.title ?? blankText());
  const [place, setPlace] = useState(existing?.place ?? blankText());
  const [description, setDescription] = useState(existing?.description ?? blankText());
  const [error, setError] = useState("");

  if (!creating && !existing) {
    return (
      <section className="page">
        <p className="quiet">{t.admin.missing}</p>
        <Link to="/admin/eventos">{t.admin.events}</Link>
      </section>
    );
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!hasText(title)) {
      setError(t.admin.required);
      return;
    }
    const startIso = zonedIso(date, start);
    const endIso = zonedIso(date, end);
    if (new Date(endIso).getTime() <= new Date(startIso).getTime()) {
      setError(t.admin.timeOrder);
      return;
    }
    const next: AssemblyEvent = {
      id: existing?.id ?? newId("evento"),
      kind,
      start: startIso,
      end: endIso,
      title,
      place,
      description,
    };
    saveEvent(next);
    navigate("/admin/eventos");
  }

  return (
    <section className="page">
      <h1 className="page-title">{creating ? t.admin.newEvent : t.admin.editEvent}</h1>
      <form className="stack" onSubmit={onSubmit}>
        <label>
          {t.admin.kind}
          <select value={kind} onChange={(event) => setKind(event.target.value as EventKind)}>
            {kinds.map((item) => (
              <option key={item} value={item}>
                {t.kinds[item]}
              </option>
            ))}
          </select>
        </label>
        <label>
          {t.admin.date}
          <input type="date" value={date} onChange={(event) => setDate(event.target.value)} required />
        </label>
        <label>
          {t.admin.start}
          <input type="time" value={start} onChange={(event) => setStart(event.target.value)} required />
        </label>
        <label>
          {t.admin.end}
          <input type="time" value={end} onChange={(event) => setEnd(event.target.value)} required />
        </label>
        <LocalizedFields legend={t.admin.titleField} value={title} onChange={setTitle} />
        <LocalizedFields legend={t.admin.place} value={place} onChange={setPlace} />
        <LocalizedFields legend={t.admin.description} value={description} onChange={setDescription} rows={4} />
        {error && <p className="quiet">{error}</p>}
        <div className="btn-row">
          <button type="submit" className="btn">
            {t.admin.save}
          </button>
          {!creating && existing && (
            <button
              type="button"
              className="btn ghost"
              onClick={() => {
                if (!window.confirm(t.admin.confirmRemove)) return;
                deleteEvent(existing.id);
                navigate("/admin/eventos");
              }}
            >
              {t.admin.remove}
            </button>
          )}
        </div>
      </form>
    </section>
  );
}
