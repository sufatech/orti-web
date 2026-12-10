import type { Locale } from "@/i18n/translations";

/** Section ids on the home page. They are part of the URL, so each language has its own. */
export const anchors = {
  tr: { split: "bol", untangle: "sade", start: "basla", close: "kapat", plans: "ucretsiz", faq: "sorular", download: "indir" },
  en: { split: "split", untangle: "fewest", start: "start", close: "settle", plans: "plans", faq: "questions", download: "download" },
} as const satisfies Record<Locale, Record<string, string>>;

export const homePath: Record<Locale, string> = { tr: "/", en: "/en" };

/** Navigation, footer and the pieces every page shares. */
export const chrome = {
  tr: {
    skip: "İçeriğe geç",
    homeLabel: "Orti ana sayfa",
    menuLabel: "Ana menü",
    menuOpen: "Menüyü aç",
    menuClose: "Menüyü kapat",
    nav: { split: "Nasıl böler", untangle: "Borç sadeleştirme", start: "Başlarken", plans: "Ücretsiz ve Pro", guides: "Rehber" },
    download: "İndir",
    store: { appStore: "Hemen indir", googlePlay: "Hemen indir" },
    footer: {
      tagline: "Orti para taşımaz; yalnızca kimin kime ne kadar ödeyeceğini gösterir.",
      product: "Ürün",
      questions: "Sorular",
      guides: "Rehber",
      allGuides: "Tüm rehberler",
      /** Two guides by id, with a shorter label than their title. */
      featured: [
        { id: "herkes-ayni-seyi-yapmadiysa", label: "Herkes aynı şeyi yapmadıysa tatil masrafı nasıl bölünür?" },
        { id: "odalar-esit-degilse-kira", label: "Odalar farklıysa kira nasıl bölünür?" },
      ],
      support: "Destek ve yasal",
      contact: "İletişim",
      privacy: "Gizlilik Politikası",
      terms: "Kullanım Koşulları",
      deleteAccount: "Hesap silme",
      languages: "Uygulama 9 dilde:",
      langLabel: "Site dili",
    },
    cta: { title: "Bir sonraki hesap gelmeden indir.", text: "Hesap açmadan başlarsın. Kurduğun ilk 3 grup ücretsiz." },
  },
  en: {
    skip: "Skip to content",
    homeLabel: "Orti home",
    menuLabel: "Main menu",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    nav: { split: "How it splits", untangle: "Simplify debts", start: "Getting started", plans: "Free and Pro", guides: "Guides" },
    download: "Download",
    store: { appStore: "Download on the", googlePlay: "Get it on" },
    footer: {
      tagline: "Orti doesn't move money; it only shows who should pay whom, and how much.",
      product: "Product",
      questions: "Questions",
      guides: "Guides",
      allGuides: "All guides",
      featured: [
        { id: "herkes-ayni-seyi-yapmadiysa", label: "How do you split trip costs when not everyone joins in?" },
        { id: "odalar-esit-degilse-kira", label: "How do you split rent when the rooms aren't equal?" },
      ],
      support: "Support and legal",
      contact: "Contact",
      privacy: "Privacy Policy",
      terms: "Terms of Service",
      deleteAccount: "Delete account",
      languages: "The app comes in 9 languages:",
      langLabel: "Site language",
    },
    cta: { title: "Get it before the next bill arrives.", text: "Start without an account. The first 3 groups you create are free." },
  },
} as const satisfies Record<Locale, unknown>;

/** Names used across the guides, the hub and the situation pages. */
export const situationNames = {
  tr: { tatil: "Tatil", ev: "Ev arkadaşları", arkadas: "Arkadaş grupları" },
  en: { tatil: "Trips", ev: "Flatmates", arkadas: "Friend groups" },
} as const;

export const situationTone = { tatil: "blue", ev: "mint", arkadas: "peach" } as const;
