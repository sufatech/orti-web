import type { Locale } from "@/i18n/translations";
import { enSlug, guideIds } from "@/content/guide-slugs";

/**
 * Every public page's path in both languages. Paths only, no texts and no file access,
 * so the proxy and client components (language switch, nav, footer) can import it.
 */
export const routes: Record<string, Record<Locale, string>> = {
  home: { tr: "/", en: "/en" },
  "situation-tatil": { tr: "/tatil-masrafi-bolme", en: "/en/split-trip-expenses" },
  "situation-ev": { tr: "/ev-arkadasi-fatura", en: "/en/flatmates-bills" },
  "situation-arkadas": { tr: "/arkadas-grubu-hesap", en: "/en/split-with-friends" },
  guides: { tr: "/rehber", en: "/en/guides" },
  ...Object.fromEntries(guideIds.map((id) => [`guide-${id}`, { tr: `/rehber/${id}`, en: `/en/guides/${enSlug[id]}` }])),
  contact: { tr: "/iletisim", en: "/contact" },
  privacy: { tr: "/gizlilik-politikasi", en: "/privacy-policy" },
  terms: { tr: "/kullanim-kosullari", en: "/terms-of-service" },
  "delete-account": { tr: "/hesap-silme", en: "/delete-account" },
};

export function pathFor(id: string, locale: Locale): string {
  const route = routes[id];
  if (!route) throw new Error(`Unknown page ${id}`);
  return route[locale];
}

/** Locale a path is written in, or undefined when the visitor's saved choice applies. */
export function localeForPath(pathname: string): Locale | undefined {
  for (const route of Object.values(routes)) {
    if (route.tr === pathname) return "tr";
    if (route.en === pathname) return "en";
  }
  return undefined;
}

/** Same page in the other language (for the language switch), or undefined when the path is not a public page. */
export function alternatePath(pathname: string, target: Locale): string | undefined {
  const clean = pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;
  return Object.values(routes).find((r) => r.tr === clean || r.en === clean)?.[target];
}
