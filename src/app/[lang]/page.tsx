import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HomeRoute } from "@/components/home/HomeRoute";
import { localLanguage } from "@/i18n/translations";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = localLanguage((await params).lang);
  return lang ? pageMetadata("home", lang) : {};
}

export default async function Page({ params }: Props) {
  const lang = localLanguage((await params).lang);
  if (!lang) notFound();
  return <HomeRoute locale={lang} />;
}
