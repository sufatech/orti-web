import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SituationPage } from "@/components/guides/SituationPage";
import { ToolPage } from "@/components/tools/ToolPage";
import { ContactPage, DeleteAccountPage } from "@/components/site/SmallPages";
import { localLanguage, localLanguages, type LocalLanguage } from "@/i18n/translations";
import { pageIdForPath, routes } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ lang: string; slug: string }> };

/** The pages at /<language>/<slug>, by registry id (lib/routes). */
const PAGES: Record<string, (lang: LocalLanguage) => React.ReactNode> = {
  "situation-tatil": (lang) => <SituationPage situation="tatil" locale={lang} />,
  "situation-ev": (lang) => <SituationPage situation="ev" locale={lang} />,
  "situation-arkadas": (lang) => <SituationPage situation="arkadas" locale={lang} />,
  "tool-split": (lang) => <ToolPage tool="split" locale={lang} />,
  "tool-rent": (lang) => <ToolPage tool="rent" locale={lang} />,
  "tool-fuel": (lang) => <ToolPage tool="fuel" locale={lang} />,
  contact: (lang) => <ContactPage locale={lang} />,
  "delete-account": (lang) => <DeleteAccountPage locale={lang} />,
};

export const dynamicParams = false;

export function generateStaticParams() {
  return localLanguages.flatMap((lang) => Object.keys(PAGES).map((id) => ({ lang, slug: routes[id][lang]!.split("/")[2] })));
}

async function load(params: Props["params"]) {
  const { lang, slug } = await params;
  const locale = localLanguage(lang);
  const id = pageIdForPath(`/${lang}/${slug}`);
  return locale && id && Object.hasOwn(PAGES, id) ? { locale, id } : undefined;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = await load(params);
  return page ? pageMetadata(page.id, page.locale) : {};
}

export default async function Page({ params }: Props) {
  const page = await load(params);
  if (!page) notFound();
  return PAGES[page.id](page.locale);
}
