import type { Metadata } from "next";
import { languages, type GuideLocale } from "@/i18n/translations";
import { siteConfig } from "@/config/site";
import { pageById, type PublicPage } from "@/lib/pages";

export function absoluteUrl(path: string): string {
  return path === "/" ? siteConfig.url : `${siteConfig.url}${path}`;
}

/** Title, description, canonical, hreflang and social tags for a registered page. */
/**
 * hreflang links of a page: one per language it exists in, plus x-default. A page in Turkish and English
 * defaults to Turkish; the guides, which exist in every language, default to English. None for a page that exists once.
 */
export function alternateLanguages(page: PublicPage): Record<string, string> | undefined {
  const entries = Object.entries(page.meta).map(([lang, meta]) => [languages[lang as GuideLocale].tag, absoluteUrl(meta.path)]);
  if (entries.length < 2) return undefined;
  const all = Object.fromEntries(entries) as Record<string, string>;
  return { ...all, "x-default": entries.length > 2 ? all.en : all.tr };
}

export function pageMetadata(id: string, locale: GuideLocale): Metadata {
  const page = pageById(id);
  const own = page.meta[locale] ?? page.meta.tr;
  const alternates = alternateLanguages(page);
  return {
    title: { absolute: own.title },
    description: own.description,
    alternates: { canonical: absoluteUrl(own.path), ...(alternates ? { languages: alternates } : {}) },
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
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    inLanguage: ["tr", "en"],
  };
}

export function softwareApplicationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: siteConfig.name,
    operatingSystem: "iOS, Android",
    applicationCategory: "FinanceApplication",
    url: siteConfig.url,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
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
