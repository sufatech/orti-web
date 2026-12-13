import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GuidesHub } from "@/components/guides/GuidesHub";
import { guideLocales } from "@/content/guide-slugs";
import type { GuideLocale } from "@/i18n/translations";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

/** The guides hub in the languages that have only the guides; Turkish and English have their own routes. */
const hubLocale = (lang: string) => guideLocales.find((l): l is GuideLocale => l === lang && l !== "tr" && l !== "en");

export const dynamicParams = false;

export function generateStaticParams() {
  return guideLocales.flatMap((lang) => (hubLocale(lang) ? [{ lang }] : []));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = hubLocale((await params).lang);
  return locale ? pageMetadata("guides", locale) : {};
}

export default async function Page({ params }: Props) {
  const locale = hubLocale((await params).lang);
  if (!locale) notFound();
  return <GuidesHub locale={locale} />;
}
