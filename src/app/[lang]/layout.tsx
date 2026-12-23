import { notFound } from "next/navigation";
import { arabic, cyrillic, latin } from "@/components/root/fonts";
import { SiteDocument } from "@/components/root/SiteDocument";
import { localLanguage, localLanguages } from "@/i18n/translations";

export { siteMetadata as metadata, siteViewport as viewport } from "@/lib/seo";

/** Every language but Turkish and English, which have their own URLs and layouts. */
export const dynamicParams = false;

export function generateStaticParams() {
  return localLanguages.map((lang) => ({ lang }));
}

export default async function LanguageLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const lang = localLanguage((await params).lang);
  if (!lang) notFound();
  return (
    <SiteDocument lang={lang} fonts={`${latin.variable} ${cyrillic.variable} ${arabic.variable}`}>
      {children}
    </SiteDocument>
  );
}
