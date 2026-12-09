import { useEffect, useMemo, useState, type ReactNode } from "react";
import {
  LanguageContext,
  translations,
  type Language,
} from "./i18n-context";

function initialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem("language");
    if (saved === "pt" || saved === "en") return saved;
  } catch {
    // Storage can be unavailable in private or restricted contexts.
  }
  return window.navigator.language.toLowerCase().startsWith("pt") ? "pt" : "en";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(initialLanguage);

  useEffect(() => {
    try {
      window.localStorage.setItem("language", language);
    } catch {
      // Keep the selected language for this session if storage is unavailable.
    }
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
