import type { Metadata } from "next";
import Link from "next/link";
import { arabic, cyrillic, latin } from "@/components/root/fonts";
import { SiteDocument } from "@/components/root/SiteDocument";
import { notFoundCopy } from "@/content/pages-copy";
import { siteMetadata } from "@/lib/seo";

export { siteViewport as viewport } from "@/lib/seo";

export const metadata: Metadata = { ...siteMetadata, title: "404 · Orti" };

/** Unknown addresses. One page for the whole site, so it speaks the two languages of its root addresses. */
export default function NotFound() {
  return (
    <SiteDocument lang="en" fonts={`${latin.variable} ${cyrillic.variable} ${arabic.variable}`}>
      <main id="main">
        <div className="wrap page">
          {(["en", "tr"] as const).map((locale, i) => {
            const t = notFoundCopy[locale];
            const Title = i ? "h2" : "h1";
            return (
              <header className="page__head" lang={locale} key={locale}>
                <Title>{t.title}</Title>
                <p className="lead">
                  <Link className="text-link" href={t.href}>
                    {t.home}
                  </Link>
                </p>
              </header>
            );
          })}
        </div>
      </main>
    </SiteDocument>
  );
}
