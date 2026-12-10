import fs from "node:fs";
import path from "node:path";
import type { Locale } from "@/i18n/translations";
import { guideIds } from "@/content/guide-slugs";
import { parseGuide, readingMinutes, type GuideDoc, type Situation } from "@/lib/guide-parser";

export type Guide = GuideDoc & {
  /** The Turkish slug: the same for both locales, used for pairing and illustrations. */
  id: string;
  slug: string;
  path: string;
  locale: Locale;
  minutes: number;
};

const DIR = path.join(process.cwd(), "src/content/guides");
const BASE: Record<Locale, string> = { tr: "/rehber", en: "/en/guides" };

function load(locale: Locale): Guide[] {
  const dir = path.join(DIR, locale);
  const all = fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
    .map((file): Guide => {
      const slug = file.slice(0, -3);
      const doc = parseGuide(fs.readFileSync(path.join(dir, file), "utf8"), locale);
      return { ...doc, id: doc.meta.trSlug ?? slug, slug, path: `${BASE[locale]}/${slug}`, locale, minutes: readingMinutes(doc) };
    });
  return guideIds.flatMap((id) => all.filter((g) => g.id === id));
}

const cache: Partial<Record<Locale, Guide[]>> = {};

export function allGuides(locale: Locale): Guide[] {
  return (cache[locale] ??= load(locale));
}

export function guideBySlug(locale: Locale, slug: string): Guide | undefined {
  return allGuides(locale).find((g) => g.slug === slug);
}

export function guideById(locale: Locale, id: string): Guide {
  const guide = allGuides(locale).find((g) => g.id === id);
  if (!guide) throw new Error(`No ${locale} guide for ${id}`);
  return guide;
}

export function guidesFor(locale: Locale, situation: Situation): Guide[] {
  return allGuides(locale).filter((g) => g.meta.situation === situation);
}
