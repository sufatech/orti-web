import type { MetadataRoute } from "next";
import type { GuideLocale } from "@/i18n/translations";
import { guideIds, guideLocales } from "@/content/guide-slugs";
import { guideMetaTitles, hubMeta } from "@/content/guides-meta";
import { legalMeta, pageMeta } from "@/content/page-meta";
import { toolCopy, tools, type Tool } from "@/content/tools";
import { guideById } from "@/lib/guides";
import { routes } from "@/lib/routes";

export { alternatePath, localeForPath } from "@/lib/routes";

export type LocalizedMeta = { path: string; title: string; description: string };

export type PublicPage = {
  id: string;
  /** Every published language; the legal texts only Turkish and English. */
  meta: { tr: LocalizedMeta } & Partial<Record<GuideLocale, LocalizedMeta>>;
  priority: number;
  changeFrequency: NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;
  /** Day the content last changed, where it is known. */
  lastModified?: string;
};

const inEvery = (meta: (locale: GuideLocale) => LocalizedMeta) => Object.fromEntries(guideLocales.map((locale) => [locale, meta(locale)])) as PublicPage["meta"];

const page = (id: keyof typeof pageMeta, priority: number, changeFrequency: PublicPage["changeFrequency"]): PublicPage => ({
  id,
  meta: inEvery((locale) => ({ path: routes[id][locale]!, ...pageMeta[id][locale] })),
  priority,
  changeFrequency,
});

const legalPage = (id: keyof typeof legalMeta): PublicPage => ({
  id,
  meta: { tr: { path: routes[id].tr, ...legalMeta[id].tr }, en: { path: routes[id].en, ...legalMeta[id].en } },
  priority: 0.3,
  changeFrequency: "yearly",
});

const hubPage: PublicPage = {
  id: "guides",
  meta: inEvery((locale) => ({ path: routes.guides[locale]!, ...hubMeta[locale] })),
  priority: 0.7,
  changeFrequency: "monthly",
};

const toolPage = (tool: Tool): PublicPage => ({
  id: `tool-${tool}`,
  meta: inEvery((locale) => ({ path: routes[`tool-${tool}`][locale]!, ...toolCopy[locale][tool].meta })),
  priority: 0.8,
  changeFrequency: "monthly",
  lastModified: "2026-12-25",
});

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

export const publicPages: PublicPage[] = [
  page("home", 1, "weekly"),
  page("situation-tatil", 0.8, "monthly"),
  page("situation-ev", 0.8, "monthly"),
  page("situation-arkadas", 0.8, "monthly"),
  ...tools.map(toolPage),
  hubPage,
  ...guidePages,
  page("contact", 0.3, "yearly"),
  legalPage("privacy"),
  legalPage("terms"),
  page("delete-account", 0.2, "yearly"),
];

export function pageById(id: string): PublicPage {
  const found = publicPages.find((p) => p.id === id);
  if (!found) throw new Error(`Unknown page ${id}`);
  return found;
}
