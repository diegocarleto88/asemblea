import { Link } from "react-router-dom";
import { useI18n } from "../i18n/LanguageContext";

const items = [
  { to: "/palavra", title: "word", hint: "wordHint" },
  { to: "/generosidade", title: "generosity", hint: "generosityHint" },
  { to: "/testemunhos", title: "testimonies", hint: "testimoniesHint" },
  { to: "/galeria", title: "gallery", hint: "galleryHint" },
  { to: "/contato", title: "contact", hint: "contactHint" },
  { to: "/sobre", title: "about", hint: "aboutHint" },
] as const;

export function MorePage() {
  const { t } = useI18n();

  return (
    <section className="page">
      <ul className="plain menu">
        {items.map((item) => (
          <li key={item.to}>
            <Link to={item.to}>
              <strong>{t.moreItems[item.title]}</strong>
              <small>{t.moreItems[item.hint]}</small>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
