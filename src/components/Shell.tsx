import { App as CapacitorApp } from "@capacitor/app";
import { Capacitor } from "@capacitor/core";
import { useEffect } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { appConfig } from "../config";
import { langs } from "../types";
import { useI18n } from "../i18n/LanguageContext";
import { Icon } from "./Icon";

function tabOf(path: string) {
  if (path === "/") return "home";
  if (path.startsWith("/cancoes")) return "songs";
  if (path.startsWith("/biblia")) return "bible";
  if (path.startsWith("/agenda")) return "agenda";
  if (path.startsWith("/generosidade")) return "give";
  return "more";
}

export function Shell() {
  const { lang, setLang, t } = useI18n();
  const location = useLocation();
  const navigate = useNavigate();
  const tab = tabOf(location.pathname);
  const roots = new Set(["/", "/cancoes", "/biblia", "/agenda", "/generosidade", "/mais"]);
  const canBack = !roots.has(location.pathname);

  useEffect(() => {
    document.querySelector(".content")?.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;
    let remove = () => {};
    void CapacitorApp.addListener("backButton", ({ canGoBack }) => {
      if (canGoBack) window.history.back();
      else void CapacitorApp.exitApp();
    }).then((handle) => {
      remove = () => {
        void handle.remove();
      };
    });
    return () => remove();
  }, []);

  return (
    <div className="phone">
      <header className="top">
        <div className="top-title">
          {canBack && (
            <button type="button" className="icon-btn" onClick={() => navigate(-1)} aria-label={t.back}>
              <Icon name="back" />
            </button>
          )}
          <NavLink to="/" className="brand" end>
            {appConfig.name}
          </NavLink>
        </div>
        <div className="top-tools">
          <div className="langs" role="group" aria-label={t.language}>
            {langs.map((code) => (
              <button key={code} type="button" aria-pressed={lang === code} onClick={() => setLang(code)}>
                {code.toUpperCase()}
              </button>
            ))}
          </div>
          <NavLink to="/entrar" className="enter">
            {t.login}
          </NavLink>
        </div>
      </header>

      <main className="content">
        <Outlet />
      </main>

      <nav className="tabs" aria-label={t.moreTitle}>
        <NavLink to="/" end className={tab === "home" ? "tab active" : "tab"}>
          <Icon name="home" />
          <span>{t.nav.home}</span>
        </NavLink>
        <NavLink to="/cancoes" className={tab === "songs" ? "tab active" : "tab"}>
          <Icon name="music" />
          <span>{t.nav.songs}</span>
        </NavLink>
        <NavLink to="/biblia" className={tab === "bible" ? "tab active" : "tab"}>
          <Icon name="book" />
          <span>{t.nav.bible}</span>
        </NavLink>
        <NavLink to="/agenda" className={tab === "agenda" ? "tab active" : "tab"}>
          <Icon name="calendar" />
          <span>{t.nav.agenda}</span>
        </NavLink>
        <NavLink to="/generosidade" className={tab === "give" ? "tab active" : "tab"}>
          <Icon name="heart" />
          <span>{t.nav.give}</span>
        </NavLink>
        <NavLink to="/mais" className={tab === "more" ? "tab active" : "tab"}>
          <Icon name="more" />
          <span>{t.nav.more}</span>
        </NavLink>
      </nav>
    </div>
  );
}
