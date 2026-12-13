"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { usePathname } from "next/navigation";
import { localeForPath } from "@/lib/routes";
import { languages, siteLocale, type GuideLocale, type Locale } from "./translations";

interface I18nContextType {
  /** Language of the page: one of the nine on a guide, Turkish or English elsewhere. */
  lang: GuideLocale;
  /** Language of the links to the rest of the site, which exists in Turkish and English. */
  locale: Locale;
  setLocale: (locale: Locale) => void;
}

const I18nContext = createContext<I18nContextType | null>(null);

function getInitialLocale(): Locale {
  if (typeof window === "undefined") {
    return "tr";
  }

  try {
    const savedLocale = localStorage.getItem("orti_locale") as Locale | null;
    if (savedLocale === "tr" || savedLocale === "en") {
      return savedLocale;
    }
    return "tr";
  } catch {
    return "tr";
  }
}

/** The URL decides the language where it can (`forcedLocale` on the server, the path on the client); elsewhere the saved choice applies. */
export function I18nProvider({ children, forcedLocale }: { children: ReactNode; forcedLocale?: GuideLocale }) {
  const [saved, setLocaleState] = useState<Locale>(forcedLocale ? siteLocale(forcedLocale) : getInitialLocale);
  const pathname = usePathname();
  const lang: GuideLocale = localeForPath(pathname) ?? (pathname === "/en" || pathname.startsWith("/en/") ? "en" : saved);

  useEffect(() => {
    document.documentElement.lang = languages[lang].tag;
    document.documentElement.dir = languages[lang].dir;
  }, [lang]);

  const setLocale = (newLocale: Locale) => {
    setLocaleState(newLocale);
    try {
      localStorage.setItem("orti_locale", newLocale);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  };

  return (
    <I18nContext.Provider value={{ lang, locale: siteLocale(lang), setLocale }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error("useI18n must be used within an I18nProvider");
  }
  return context;
}
