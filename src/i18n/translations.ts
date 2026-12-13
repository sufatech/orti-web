/** The site's own two languages: home, situation pages, legal, contact. */
export type Locale = "tr" | "en";

/**
 * Every language of the site, in menu order: the one list. The guides (hub and guide pages) are
 * written in all of them; a language is published once its guides are in (see content/guide-slugs).
 * `tag` is what <html lang> and hreflang say; the key is the URL segment.
 */
export const languages = {
  tr: { tag: "tr", name: "Türkçe", dir: "ltr", og: "tr_TR" },
  en: { tag: "en", name: "English", dir: "ltr", og: "en_US" },
  de: { tag: "de", name: "Deutsch", dir: "ltr", og: "de_DE" },
  es: { tag: "es", name: "Español", dir: "ltr", og: "es_ES" },
  fr: { tag: "fr", name: "Français", dir: "ltr", og: "fr_FR" },
  it: { tag: "it", name: "Italiano", dir: "ltr", og: "it_IT" },
  pt: { tag: "pt-BR", name: "Português", dir: "ltr", og: "pt_BR" },
  ru: { tag: "ru", name: "Русский", dir: "ltr", og: "ru_RU" },
  ar: { tag: "ar", name: "العربية", dir: "rtl", og: "ar_AR" },
} as const;

export type GuideLocale = keyof typeof languages;

export const isGuideLocale = (value: string | null | undefined): value is GuideLocale => !!value && Object.hasOwn(languages, value);

/** The language of the pages that exist only in Turkish and English: English for everyone but Turkish readers. */
export const siteLocale = (lang: GuideLocale): Locale => (lang === "tr" ? "tr" : "en");
