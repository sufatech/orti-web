import type { MetadataRoute } from "next";
import type { Locale } from "@/i18n/translations";
import { guideIds } from "@/content/guide-slugs";
import { guideById } from "@/lib/guides";
import { routes } from "@/lib/routes";

export { alternatePath, localeForPath } from "@/lib/routes";

export type LocalizedMeta = { path: string; title: string; description: string };

export type PublicPage = {
  id: string;
  /** Both locales, or only `tr` for a page that exists once. */
  meta: { tr: LocalizedMeta } & Partial<Record<"en", LocalizedMeta>>;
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
    "guides",
    0.7,
    "monthly",
    { title: "Rehber · Orti", description: "Tatilde, evde, arkadaş grubunda ortak harcama: 15 soru ve kısa cevapları." },
    { title: "Guides · Orti", description: "Shared costs on a trip, at home and among friends: 15 questions and their short answers." },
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

/** A guide's page title is its question; the few that run past 60 characters get a shorter one here. */
const shortTitles: Record<Locale, Record<string, string>> = {
  tr: {
    "arabayla-yolculuk-masraflari": "Arabayla tatilde benzin ve otoyol masrafı nasıl bölünür?",
    "herkes-ayni-seyi-yapmadiysa": "Herkes aynı şeyi yapmadıysa tatil masrafı nasıl bölünür?",
    "yurt-disinda-farkli-para-birimi": "Yurt dışı tatilinde euro ve lira masrafı nasıl hesaplanır?",
    "ev-arkadasi-fatura-duzeni": "Evde elektrik, su ve internet faturası nasıl bölünür?",
    "ortak-market-duzeni": "Ev arkadaşlarıyla ortak market alışverişi nasıl izlenir?",
    "eve-biri-tasininca-ayrilinca": "Ev arkadaşı taşınırken, ayrılırken hesap nasıl kapatılır?",
  },
  en: {
    "ortak-tatil-butcesi": "A shared trip kitty, or record who paid for what?",
    "herkes-ayni-seyi-yapmadiysa": "How do you split trip costs when not everyone joins in?",
    "ev-arkadasi-fatura-duzeni": "How do flatmates split electricity, water and internet?",
    "depozito-ve-ortak-esya": "How do flatmates split the deposit and shared furniture?",
    "borcu-nazikce-istemek": "How do you ask a friend to pay their share of an expense?",
    "restoranda-esit-mi-yedigini-mi": "Split a restaurant bill evenly, or pay for what you ordered?",
    "kucuk-borclar-birikince": "When and how should you settle small debts with friends?",
  },
};

const guideMeta = (id: string, locale: Locale): LocalizedMeta => {
  const guide = guideById(locale, id);
  return { path: guide.path, title: shortTitles[locale][id] ?? guide.meta.title, description: guide.meta.summary };
};

const guidePages: PublicPage[] = guideIds.map((id) => ({
  id: `guide-${id}`,
  meta: { tr: guideMeta(id, "tr"), en: guideMeta(id, "en") },
  priority: 0.6,
  changeFrequency: "monthly",
}));

export const publicPages: PublicPage[] = [...staticPages.slice(0, 5), ...guidePages, ...staticPages.slice(5)];

export function pageById(id: string): PublicPage {
  const found = publicPages.find((p) => p.id === id);
  if (!found) throw new Error(`Unknown page ${id}`);
  return found;
}
