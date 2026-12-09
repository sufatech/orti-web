import type { Metadata } from "next";
import { headers } from "next/headers";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqJsonLd, organizationJsonLd, pageMetadata, softwareApplicationJsonLd, websiteJsonLd } from "@/lib/seo";
import { homeCopy } from "@/content/home";
import { cx } from "@/components/site/cx";
import { Hero } from "@/components/home/Hero";
import { Story } from "@/components/home/Story";
import { UseCases } from "@/components/home/UseCases";
import { Invite } from "@/components/home/Invite";
import { Bento } from "@/components/home/Bento";
import { Plans } from "@/components/home/Plans";
import { Faq } from "@/components/home/Faq";
import { Close } from "@/components/home/Close";

export const metadata: Metadata = pageMetadata("home", "tr");

export default async function Home() {
  // Reading request headers lets Next.js apply the per-request CSP nonce from proxy.ts
  const h = await headers();
  const locale = h.get("x-locale") === "en" ? "en" : "tr";

  return (
    <main className={cx("page")}>
      <JsonLd data={[organizationJsonLd(), websiteJsonLd(), softwareApplicationJsonLd(), faqJsonLd(homeCopy[locale].faq.items)]} />
      <Hero />
      <Story />
      <UseCases />
      <Invite />
      <Bento />
      <Plans />
      <Faq />
      <Close />
    </main>
  );
}
