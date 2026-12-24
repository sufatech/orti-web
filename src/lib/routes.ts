import type { GuideLocale, LocalLanguage, Locale } from "@/i18n/translations";
import { guideIds, guideLocales, guideSlug } from "@/content/guide-slugs";

/**
 * Every public page's path in each language it exists in: every page in every language, the legal texts in
 * Turkish and English. Paths only, no texts and no file access, so client components (language switch, nav,
 * footer) can import it.
 */
export type Route = Record<Locale, string> & Partial<Record<GuideLocale, string>>;

const hubPath = (lang: GuideLocale) => (lang === "tr" ? "/rehber" : `/${lang}/guides`);
const inEvery = (path: (lang: GuideLocale) => string) => Object.fromEntries(guideLocales.map((lang) => [lang, path(lang)])) as Route;
/** Turkish and English paths as given; the others are /<language>/<slug>. */
const localized = (tr: string, en: string, slugs: Record<LocalLanguage, string>): Route =>
  inEvery((lang) => (lang === "tr" ? tr : lang === "en" ? en : `/${lang}/${slugs[lang]}`));

export const routes: Record<string, Route> = {
  home: inEvery((lang) => (lang === "tr" ? "/" : `/${lang}`)),
  "situation-tatil": localized("/tatil-masrafi-bolme", "/en/split-trip-expenses", {
    de: "urlaubskosten-teilen",
    es: "dividir-gastos-de-viaje",
    fr: "partager-frais-de-voyage",
    it: "dividere-spese-di-viaggio",
    pt: "dividir-despesas-de-viagem",
    ru: "split-trip-expenses",
    ar: "split-trip-expenses",
  }),
  "situation-ev": localized("/ev-arkadasi-fatura", "/en/flatmates-bills", {
    de: "wg-kosten-teilen",
    es: "gastos-piso-compartido",
    fr: "depenses-colocation",
    it: "spese-coinquilini",
    pt: "dividir-contas-da-casa",
    ru: "flatmates-bills",
    ar: "flatmates-bills",
  }),
  "situation-arkadas": localized("/arkadas-grubu-hesap", "/en/split-with-friends", {
    de: "rechnung-mit-freunden-teilen",
    es: "dividir-la-cuenta-entre-amigos",
    fr: "partager-addition-entre-amis",
    it: "dividere-conto-tra-amici",
    pt: "dividir-conta-entre-amigos",
    ru: "split-with-friends",
    ar: "split-with-friends",
  }),
  "tool-split": localized("/ortak-harcama-hesaplama", "/en/split-expenses-calculator", {
    de: "kosten-aufteilen-rechner",
    es: "calculadora-dividir-gastos",
    fr: "calcul-partage-frais",
    it: "dividere-spese-online",
    pt: "calculadora-dividir-gastos",
    ru: "split-expenses-calculator",
    ar: "split-expenses-calculator",
  }),
  "tool-rent": localized("/kira-bolusme-hesaplama", "/en/rent-split-calculator", {
    de: "miete-aufteilen-rechner",
    es: "calculadora-dividir-alquiler",
    fr: "calcul-partage-loyer",
    it: "dividere-affitto-calcolo",
    pt: "dividir-contas-proporcionalmente",
    ru: "rent-split-calculator",
    ar: "rent-split-calculator",
  }),
  "tool-fuel": localized("/yakit-masrafi-hesaplama", "/en/gas-split-calculator", {
    de: "spritkosten-teilen-rechner",
    es: "calculadora-dividir-gasolina",
    fr: "calcul-partage-essence",
    it: "calcolo-benzina-viaggio",
    pt: "dividir-gasolina-viagem",
    ru: "gas-split-calculator",
    ar: "gas-split-calculator",
  }),
  guides: inEvery(hubPath),
  ...Object.fromEntries(guideIds.map((id) => [`guide-${id}`, inEvery((lang) => `${hubPath(lang)}/${guideSlug(lang, id)}`)])),
  contact: localized("/iletisim", "/contact", { de: "kontakt", es: "contacto", fr: "contact", it: "contatti", pt: "contato", ru: "contact", ar: "contact" }),
  privacy: { tr: "/gizlilik-politikasi", en: "/privacy-policy" },
  terms: { tr: "/kullanim-kosullari", en: "/terms-of-service" },
  "delete-account": localized("/hesap-silme", "/delete-account", {
    de: "konto-loeschen",
    es: "eliminar-cuenta",
    fr: "supprimer-compte",
    it: "elimina-account",
    pt: "excluir-conta",
    ru: "delete-account",
    ar: "delete-account",
  }),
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

/** The registry id of the page at a path, or undefined. */
export function pageIdForPath(pathname: string): string | undefined {
  return find(pathname)?.[0];
}

/** Campaign id for the store buttons: "rehber" on the hub, the guide's Turkish slug on a guide in any language. */
export function campaignForPath(pathname: string): string | undefined {
  const id = pageIdForPath(pathname);
  return id === "guides" ? "rehber" : id?.startsWith("guide-") ? id.slice("guide-".length) : undefined;
}
