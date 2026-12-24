import type { Metadata, Viewport } from "next";
import { languages, type GuideLocale } from "@/i18n/translations";
import { siteConfig } from "@/config/site";
import { pageById, type PublicPage } from "@/lib/pages";

export const siteViewport: Viewport = { themeColor: "#FFFAF2" };

/** What every page starts from; the registered pages replace the texts with their own (pageMetadata). */
export const siteMetadata: Metadata = {
  title: "Orti",
  description: "Orti ile ev arkadaşlarınızla, tatil grubunuzla veya ailenizle ortak harcamalarınızı kolayca takip edin ve adil bir şekilde bölüşün.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || siteConfig.url),
  // Smart banner only when the numeric App Store id is configured.
  ...(siteConfig.appleAppId ? { other: { "apple-itunes-app": `app-id=${siteConfig.appleAppId}` } } : {}),
};

export function absoluteUrl(path: string): string {
  return path === "/" ? siteConfig.url : `${siteConfig.url}${path}`;
}

/** hreflang links of a page: one per language it exists in, plus x-default, which is English: the version for everyone else. */
export function alternateLanguages(page: PublicPage): Record<string, string> {
  const entries = Object.entries(page.meta).map(([lang, meta]) => [languages[lang as GuideLocale].tag, absoluteUrl(meta.path)]);
  const all = Object.fromEntries(entries) as Record<string, string>;
  return { ...all, "x-default": all.en };
}

/** Title, description, canonical, hreflang and social tags for a registered page. */
export function pageMetadata(id: string, locale: GuideLocale): Metadata {
  const page = pageById(id);
  const own = page.meta[locale] ?? page.meta.tr;
  const alternates = alternateLanguages(page);
  return {
    title: { absolute: own.title },
    description: own.description,
    alternates: { canonical: absoluteUrl(own.path), languages: alternates },
    openGraph: {
      title: own.title,
      description: own.description,
      url: absoluteUrl(own.path),
      siteName: siteConfig.name,
      locale: languages[locale].og,
      type: "website",
      images: [absoluteUrl("/opengraph-image.png")],
    },
    twitter: { card: "summary_large_image", title: own.title, description: own.description, images: [absoluteUrl("/opengraph-image.png")] },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/app_icon.png`,
    email: siteConfig.supportEmail,
    sameAs: Object.values(siteConfig.links),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    inLanguage: Object.values(languages).map((l) => l.tag),
  };
}

export function softwareApplicationJsonLd(locale: GuideLocale) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: siteConfig.name,
    operatingSystem: "iOS, Android",
    applicationCategory: "FinanceApplication",
    description: pageById("home").meta[locale]!.description,
    inLanguage: Object.values(languages).map((l) => l.tag),
    url: absoluteUrl(pageById("home").meta[locale]!.path),
    installUrl: Object.values(siteConfig.links),
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };
}

/** A calculator page: a free web application that runs in the browser. */
export function webApplicationJsonLd(a: { name: string; description: string; path: string; locale: GuideLocale }) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: a.name,
    description: a.description,
    url: absoluteUrl(a.path),
    inLanguage: languages[a.locale].tag,
    applicationCategory: "FinanceApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    publisher: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
  };
}

export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: absoluteUrl(it.path) })),
  };
}

export function articleJsonLd(a: { title: string; description: string; path: string; datePublished: string; locale: GuideLocale }) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.description,
    inLanguage: languages[a.locale].tag,
    datePublished: a.datePublished,
    dateModified: a.datePublished,
    mainEntityOfPage: absoluteUrl(a.path),
    author: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
    publisher: { "@type": "Organization", name: siteConfig.name, logo: { "@type": "ImageObject", url: `${siteConfig.url}/app_icon.png` } },
  };
}
