import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { messages, type Messages } from "./translations";
import { langs, type Lang } from "../types";

const KEY = "asemblea.lang";

type LanguageValue = {
  lang: Lang;
  t: Messages;
  setLang: (lang: Lang) => void;
};

const LanguageContext = createContext<LanguageValue | null>(null);

function readLang(): Lang {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved && (langs as readonly string[]).includes(saved)) return saved as Lang;
  } catch {
    /* o aparelho pode bloquear o armazenamento */
  }
  const code = navigator.language.toLowerCase();
  if (code.startsWith("es")) return "es";
  if (code.startsWith("ru")) return "ru";
  if (code.startsWith("en")) return "en";
  return "pt";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(readLang);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, lang);
    } catch {
      /* segue só na memória */
    }
    document.documentElement.lang = { pt: "pt-BR", es: "es", ru: "ru", en: "en" }[lang];
  }, [lang]);

  const value = useMemo<LanguageValue>(() => ({ lang, t: messages[lang], setLang }), [lang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useI18n() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error("useI18n fora do LanguageProvider");
  return value;
}
