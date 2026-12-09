import { useEffect, useMemo, useState, type ReactNode } from "react";
import {
  LanguageContext,
  translations,
  type Language,
} from "./i18n-context";

function initialLanguage(): Language {
  const saved = window.localStorage.getItem("language");
  if (saved === "pt" || saved === "en") return saved;
  return window.navigator.language.toLowerCase().startsWith("pt") ? "pt" : "en";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(initialLanguage);

  useEffect(() => {
    window.localStorage.setItem("language", language);
    document.documentElement.lang = language === "pt" ? "pt-BR" : "en";
  }, [language]);

  const value = useMemo(
    () => ({ language, setLanguage, t: translations[language] }),
    [language],
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}
