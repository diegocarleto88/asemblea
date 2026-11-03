import { Link, useNavigate } from "react-router-dom";
import { useAdmin } from "../../admin/auth";
import { useI18n } from "../../i18n/LanguageContext";

const items = [
  { to: "/admin/eventos", title: "events", hint: "eventsHint" },
  { to: "/admin/cancoes", title: "songs", hint: "songsHint" },
  { to: "/admin/contato", title: "contact", hint: "contactHint" },
] as const;

export function AdminHomePage() {
  const { t } = useI18n();
  const { logout } = useAdmin();
  const navigate = useNavigate();

  return (
    <section className="page">
      <h1 className="page-title">{t.admin.title}</h1>
      <p className="lead">{t.admin.lead}</p>
      <ul className="plain menu">
        {items.map((item) => (
          <li key={item.to}>
            <Link to={item.to}>
              <strong>{t.admin[item.title]}</strong>
              <small>{t.admin[item.hint]}</small>
            </Link>
          </li>
        ))}
      </ul>
      <button
        type="button"
        className="btn ghost"
        onClick={() => {
          logout();
          navigate("/admin/entrar", { replace: true });
        }}
      >
        {t.logout}
      </button>
    </section>
  );
}
