import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GuidePage } from "@/components/guides/GuidePage";
import { guideIds, guideLocales, guideSlug } from "@/content/guide-slugs";
import { guideBySlug } from "@/lib/guides";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ lang: string; slug: string }> };

/** A guide in the languages that have only the guides; Turkish and English have their own routes. */
const locales = guideLocales.filter((l) => l !== "tr" && l !== "en");

async function load(params: Props["params"]) {
  const { lang, slug } = await params;
  const locale = locales.find((l) => l === lang);
  return locale && guideBySlug(locale, slug);
}

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => guideIds.map((id) => ({ lang, slug: guideSlug(lang, id) })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const guide = await load(params);
  return guide ? pageMetadata(`guide-${guide.id}`, guide.locale) : {};
}

export default async function Page({ params }: Props) {
  const guide = await load(params);
  if (!guide) notFound();
  return <GuidePage guide={guide} />;
}
