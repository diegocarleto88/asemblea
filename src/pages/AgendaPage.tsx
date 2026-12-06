import { Link } from "react-router-dom";
import { textOf, useLibrary } from "../content/library";
import { useI18n } from "../i18n/LanguageContext";
import { formatDay, formatTime, isUpcoming } from "../lib/dates";
import type { AssemblyEvent } from "../types";

function EventRow({ event }: { event: AssemblyEvent }) {
  const { lang, t } = useI18n();
  const when = formatDay(event.start, lang);
  return (
    <article className="event">
      <div className="datebox">
        <strong>{when.day}</strong>
        <span>{when.month}</span>
      </div>
      <div>
        <span className="kind">{t.kinds[event.kind]}</span>
        <h3>{textOf(event.title, lang)}</h3>
        <p>
          {formatTime(event.start, lang)}–{formatTime(event.end, lang)} · {textOf(event.place, lang)}
        </p>
        <p>{textOf(event.description, lang)}</p>
      </div>
    </article>
  );
}

export function AgendaPage() {
  const { t } = useI18n();
  const { events } = useLibrary();
  const upcoming = events
    .filter((event) => isUpcoming(event.end))
    .sort((a, b) => +new Date(a.start) - +new Date(b.start));
  const past = events
    .filter((event) => !isUpcoming(event.end))
    .sort((a, b) => +new Date(b.start) - +new Date(a.start));

  return (
    <section className="page">
      <h1 className="page-title">{t.agendaTitle}</h1>
      <p className="lead">{t.agendaLead}</p>
      <h2 className="section">{t.upcoming}</h2>
      {upcoming.length === 0 ? <p className="quiet">{t.noUpcoming}</p> : upcoming.map((event) => <EventRow key={event.id} event={event} />)}
      <h2 className="section">{t.past}</h2>
      <Link to="/galeria" className="past-photos">
        {t.pastPhotos}
      </Link>
      {past.map((event) => (
        <EventRow key={event.id} event={event} />
      ))}
    </section>
  );
}
