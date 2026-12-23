import fs from "node:fs";
import path from "node:path";
import type { GuideLocale } from "@/i18n/translations";
import { guideIds } from "@/content/guide-slugs";
import { isolateAmounts } from "@/lib/money";
import { pathFor } from "@/lib/routes";
import { parseGuide, readingMinutes, type GuideDoc, type Situation } from "@/lib/guide-parser";

export type Guide = GuideDoc & {
  /** The Turkish slug: the same in every language, used for pairing and illustrations. */
  id: string;
  slug: string;
  path: string;
  locale: GuideLocale;
  minutes: number;
};

const DIR = path.join(process.cwd(), "src/content/guides");

function load(locale: GuideLocale): Guide[] {
  const dir = path.join(DIR, locale);
  const all = fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
    .map((file): Guide => {
      const slug = file.slice(0, -3);
      const parsed = parseGuide(fs.readFileSync(path.join(dir, file), "utf8"), locale);
      const doc = locale === "ar" ? isolateAmounts(parsed) : parsed;
      return { ...doc, id: doc.meta.trSlug ?? slug, slug, path: `${pathFor("guides", locale)}/${slug}`, locale, minutes: readingMinutes(doc) };
    });
  return guideIds.flatMap((id) => all.filter((g) => g.id === id));
}

const cache: Partial<Record<GuideLocale, Guide[]>> = {};

export function allGuides(locale: GuideLocale): Guide[] {
  return (cache[locale] ??= load(locale));
}

export function guideBySlug(locale: GuideLocale, slug: string): Guide | undefined {
  return allGuides(locale).find((g) => g.slug === slug);
}

export function guideById(locale: GuideLocale, id: string): Guide {
  const guide = allGuides(locale).find((g) => g.id === id);
  if (!guide) throw new Error(`No ${locale} guide for ${id}`);
  return guide;
}

export function guidesFor(locale: GuideLocale, situation: Situation): Guide[] {
  return allGuides(locale).filter((g) => g.meta.situation === situation);
}
