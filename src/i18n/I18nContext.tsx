"use client";

import { createContext, useContext } from "react";
import type { GuideLocale } from "./translations";

const I18nContext = createContext<{ lang: GuideLocale } | null>(null);

/** The language of the page, for the client components. The root layout knows it from the route. */
export function I18nProvider({ children, lang }: { children: React.ReactNode; lang: GuideLocale }) {
  return <I18nContext.Provider value={{ lang }}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error("useI18n must be used within an I18nProvider");
  }
  return context;
}
