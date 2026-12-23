import { JsonLd } from "@/components/seo/JsonLd";
import { answerText, homeCopy } from "@/content/home";
import type { GuideLocale } from "@/i18n/translations";
import { faqJsonLd, organizationJsonLd, softwareApplicationJsonLd, websiteJsonLd } from "@/lib/seo";
import { HomePage } from "./HomePage";

/** The home page of one language with its structured data: "/", "/en" and "/<language>". */
export function HomeRoute({ locale }: { locale: GuideLocale }) {
  const faq = homeCopy[locale].faq.items.map((item) => ({ q: item.q, a: answerText(item.a) }));
  return (
    <>
      <JsonLd data={[organizationJsonLd(), websiteJsonLd(), softwareApplicationJsonLd(locale), faqJsonLd(faq)]} />
      <HomePage locale={locale} />
    </>
  );
}
