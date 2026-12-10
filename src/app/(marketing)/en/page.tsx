import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { HomePage } from "@/components/home/HomePage";
import { answerText, homeCopy } from "@/content/home";
import { faqJsonLd, organizationJsonLd, pageMetadata, softwareApplicationJsonLd, websiteJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("home", "en");

export default function Home() {
  const faq = homeCopy.en.faq.items.map((item) => ({ q: item.q, a: answerText(item.a) }));
  return (
    <>
      <JsonLd data={[organizationJsonLd(), websiteJsonLd(), softwareApplicationJsonLd(), faqJsonLd(faq)]} />
      <HomePage locale="en" />
    </>
  );
}
