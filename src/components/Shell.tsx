import { App as CapacitorApp } from "@capacitor/app";
import { Capacitor } from "@capacitor/core";
import { useEffect, useRef, useState } from "react";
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
  const contentRef = useRef<HTMLElement>(null);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;
    content.scrollTo(0, 0);
    const onScroll = () => setShowTop(content.scrollTop > 280);
    onScroll();
    content.addEventListener("scroll", onScroll, { passive: true });
    return () => content.removeEventListener("scroll", onScroll);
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

      <main className="content" ref={contentRef}>
        <Outlet />
      </main>
      {showTop && (
        <button
          type="button"
          className="to-top"
          onClick={() => contentRef.current?.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 14.5 12 8.5l6 6" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>{t.toTop}</span>
        </button>
      )}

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
