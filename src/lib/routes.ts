import type { GuideLocale, Locale } from "@/i18n/translations";
import { guideIds, guideLocales, guideSlug } from "@/content/guide-slugs";

/**
 * Every public page's path in each language it exists in: Turkish and English everywhere, the guides
 * in every published language. Paths only, no texts and no file access, so the proxy and client
 * components (language switch, nav, footer) can import it.
 */
export type Route = Record<Locale, string> & Partial<Record<GuideLocale, string>>;

const hubPath = (lang: GuideLocale) => (lang === "tr" ? "/rehber" : `/${lang}/guides`);
const inEvery = (path: (lang: GuideLocale) => string) => Object.fromEntries(guideLocales.map((lang) => [lang, path(lang)])) as Route;

export const routes: Record<string, Route> = {
  home: { tr: "/", en: "/en" },
  "situation-tatil": { tr: "/tatil-masrafi-bolme", en: "/en/split-trip-expenses" },
  "situation-ev": { tr: "/ev-arkadasi-fatura", en: "/en/flatmates-bills" },
  "situation-arkadas": { tr: "/arkadas-grubu-hesap", en: "/en/split-with-friends" },
  guides: inEvery(hubPath),
  ...Object.fromEntries(guideIds.map((id) => [`guide-${id}`, inEvery((lang) => `${hubPath(lang)}/${guideSlug(lang, id)}`)])),
  contact: { tr: "/iletisim", en: "/contact" },
  privacy: { tr: "/gizlilik-politikasi", en: "/privacy-policy" },
  terms: { tr: "/kullanim-kosullari", en: "/terms-of-service" },
  "delete-account": { tr: "/hesap-silme", en: "/delete-account" },
};

/** A page's path in a language; a page that has no version in it answers with its English one. */
export function pathFor(id: string, lang: GuideLocale): string {
  const route = routes[id];
  if (!route) throw new Error(`Unknown page ${id}`);
  return route[lang] ?? route.en;
}

function find(pathname: string): [id: string, lang: GuideLocale] | undefined {
  const path = pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;
  for (const [id, route] of Object.entries(routes)) {
    const lang = (Object.keys(route) as GuideLocale[]).find((l) => route[l] === path);
    if (lang) return [id, lang];
  }
  return undefined;
}

/** Language a path is written in, or undefined when the visitor's saved choice applies. */
export function localeForPath(pathname: string): GuideLocale | undefined {
  return find(pathname)?.[1];
}

/** Languages the page at this path exists in (for the language switch); empty when it is not a public page. */
export function languagesOf(pathname: string): GuideLocale[] {
  const found = find(pathname);
  return found ? (Object.keys(routes[found[0]]) as GuideLocale[]) : [];
}

/** Same page in another language, or undefined when the path is not a public page or has no version in it. */
export function alternatePath(pathname: string, target: GuideLocale): string | undefined {
  const found = find(pathname);
  return found && routes[found[0]][target];
}

/** Campaign id for the store buttons: "rehber" on the hub, the guide's Turkish slug on a guide in any language. */
export function campaignForPath(pathname: string): string | undefined {
  const id = find(pathname)?.[0];
  return id === "guides" ? "rehber" : id?.startsWith("guide-") ? id.slice("guide-".length) : undefined;
}
