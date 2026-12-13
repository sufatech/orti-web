import type { MetadataRoute } from "next";
import type { GuideLocale } from "@/i18n/translations";
import { guideIds, guideLocales } from "@/content/guide-slugs";
import { guideMetaTitles, hubMeta } from "@/content/guides-meta";
import { guideById } from "@/lib/guides";
import { routes } from "@/lib/routes";

export { alternatePath, localeForPath } from "@/lib/routes";

export type LocalizedMeta = { path: string; title: string; description: string };

export type PublicPage = {
  id: string;
  /** Turkish and English, plus every other published language for the guides; only `tr` for a page that exists once. */
  meta: { tr: LocalizedMeta } & Partial<Record<GuideLocale, LocalizedMeta>>;
  priority: number;
  changeFrequency: NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;
};

type Text = { title: string; description: string };

const page = (id: string, priority: number, changeFrequency: PublicPage["changeFrequency"], tr: Text, en: Text): PublicPage => ({
  id,
  meta: { tr: { path: routes[id].tr, ...tr }, en: { path: routes[id].en, ...en } },
  priority,
  changeFrequency,
});

const staticPages: PublicPage[] = [
  page(
    "home",
    1,
    "weekly",
    { title: "Orti: Kim kime borçlu, tek cümlede", description: "Arkadaşlarla birlikte harcadığında Orti böler ve kimin kime ne kadar ödeyeceğini tek cümleyle söyler." },
    { title: "Orti: Who owes whom, in one sentence", description: "When you spend together with friends, Orti splits it and tells you who pays whom, and how much, in one sentence." },
  ),
  page(
    "situation-tatil",
    0.8,
    "monthly",
    { title: "Tatil masrafı bölme · Orti", description: "Tatilde ortak harcamayı bölmek: grubu kur, harcamayı gir, dönüşte en az ödemeyle kapat." },
    { title: "Split trip expenses · Orti", description: "Splitting shared costs on a trip: set up the group, add expenses, and settle up with the fewest payments when you're back." },
  ),
  page(
    "situation-ev",
    0.8,
    "monthly",
    { title: "Ev arkadaşlarıyla masraf bölme · Orti", description: "Ev arkadaşlarıyla kira, fatura ve market: ödeyen girer, Orti böler, ay sonunda hesap hazır." },
    { title: "Split bills with flatmates · Orti", description: "Rent, bills and groceries with flatmates: whoever pays adds it, Orti splits it, and the sums are ready at the end of the month." },
  ),
  page(
    "situation-arkadas",
    0.8,
    "monthly",
    { title: "Arkadaşlarla hesap bölme · Orti", description: "Arkadaş grubunda yemek, hediye, kahve: ödeyen girer, Orti böler, küçük hesaplar birikmeden kapanır." },
    { title: "Split the bill with friends · Orti", description: "Dinners, gifts and coffees with friends: whoever pays adds it, Orti splits it, and small debts are settled before they pile up." },
  ),
  page(
    "contact",
    0.3,
    "yearly",
    { title: "İletişim · Orti", description: "Orti ekibine e-postayla ulaş: support@orti.app" },
    { title: "Contact · Orti", description: "Reach the Orti team by email: support@orti.app" },
  ),
  page(
    "privacy",
    0.3,
    "yearly",
    { title: "Gizlilik Politikası · Orti", description: "Orti gizlilik politikası ve kişisel verilerin işlenmesine ilişkin aydınlatma metni." },
    { title: "Privacy Policy · Orti", description: "Orti's privacy policy and notice on the processing of personal data." },
  ),
  page(
    "terms",
    0.3,
    "yearly",
    { title: "Kullanım Koşulları · Orti", description: "Orti uygulamasını ve web sitesini kullanırken geçerli olan koşullar." },
    { title: "Terms of Service · Orti", description: "The terms that apply when you use the Orti app and website." },
  ),
  page(
    "delete-account",
    0.2,
    "yearly",
    { title: "Hesap silme · Orti", description: "Orti hesabını ve kişisel verilerini uygulamadan ya da e-postayla nasıl sileceğin." },
    { title: "Delete account · Orti", description: "How to delete your Orti account and personal data, in the app or by email." },
  ),
];

const inEvery = (meta: (locale: GuideLocale) => LocalizedMeta) => Object.fromEntries(guideLocales.map((locale) => [locale, meta(locale)])) as PublicPage["meta"];

const hubPage: PublicPage = {
  id: "guides",
  meta: inEvery((locale) => ({ path: routes.guides[locale]!, ...hubMeta[locale] })),
  priority: 0.7,
  changeFrequency: "monthly",
};

/** A guide's page title is its question; the ones that run past 60 characters have a shorter one in content/guides-meta. */
const guideMeta = (id: string, locale: GuideLocale): LocalizedMeta => {
  const guide = guideById(locale, id);
  return { path: guide.path, title: guideMetaTitles[locale][id] ?? guide.meta.title, description: guide.meta.summary };
};

const guidePages: PublicPage[] = guideIds.map((id) => ({
  id: `guide-${id}`,
  meta: inEvery((locale) => guideMeta(id, locale)),
  priority: 0.6,
  changeFrequency: "monthly",
}));

export const publicPages: PublicPage[] = [...staticPages.slice(0, 4), hubPage, ...guidePages, ...staticPages.slice(4)];

export function pageById(id: string): PublicPage {
  const found = publicPages.find((p) => p.id === id);
  if (!found) throw new Error(`Unknown page ${id}`);
  return found;
}
