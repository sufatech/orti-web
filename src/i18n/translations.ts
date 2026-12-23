/** The two languages the legal texts are written in. */
export type Locale = "tr" | "en";

/**
 * Every language of the site, in menu order: the one list. Every page is written in all of them,
 * except the legal texts; a language is published once its guides are in (see content/guide-slugs).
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

/** The languages under /<language>/...: all but Turkish (at the root) and English (at /en and a few older root paths). */
export type LocalLanguage = Exclude<GuideLocale, Locale>;
export const localLanguages = (Object.keys(languages) as GuideLocale[]).filter((l): l is LocalLanguage => l !== "tr" && l !== "en");
export const localLanguage = (value: string): LocalLanguage | undefined => localLanguages.find((l) => l === value);

/** The language of what exists only in Turkish and English (legal texts, app screenshots): English for everyone but Turkish readers. */
export const siteLocale = (lang: GuideLocale): Locale => (lang === "tr" ? "tr" : "en");
