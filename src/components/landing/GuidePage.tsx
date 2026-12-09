import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { StoreBadges } from "@/components/site/StoreBadges";
import { Icon } from "@/components/site/Icon";
import { cx } from "@/components/site/cx";
import { landing } from "@/content/landing";
import { homeCopy } from "@/content/home";
import type { Guide } from "@/lib/guides";
import type { Locale } from "@/i18n/translations";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/seo";

export function GuidePage({ guide, locale }: { guide: Guide; locale: Locale }) {
  const useCase = guide.id === "trip" ? landing.trip[locale] : landing.flatmates[locale];
  const homeName = locale === "en" ? "Home" : "Ana sayfa";
  const guidesName = locale === "en" ? "Guides" : "Rehber";
  return (
    <main className={cx("page")}>
      <JsonLd
        data={[
          articleJsonLd({ title: guide.title, description: guide.metaDescription, path: guide.path, datePublished: guide.datePublished, locale }),
          breadcrumbJsonLd([
            { name: homeName, path: locale === "en" ? "/en" : "/" },
            { name: guidesName, path: guide.path },
            { name: guide.title, path: guide.path },
          ]),
        ]}
      />
      <article className={cx("article")}>
        <span className={cx("eyebrow")}>
          <span className={cx("o")} />
          {guidesName}
        </span>
        <h1 className={cx("sub-h1")}>{guide.title}</h1>
        <time dateTime={guide.datePublished}>{guide.datePublished}</time>
        <div className={`prose prose-neutral max-w-none prose-headings:font-semibold prose-headings:text-[var(--ink)] prose-a:text-primary ${cx("article-body")}`}>
          <guide.Body />
        </div>
        <div className={cx("plan", "article-cta")}>
          <div className={cx("plan-head")}>
            <b>{useCase.ctaTitle}</b>
          </div>
          <p className={cx("intro")} style={{ marginTop: 0 }}>{useCase.ctaBody}</p>
          <StoreBadges labels={homeCopy[locale].store} small />
          <nav className={cx("sub-links")} style={{ marginTop: 4 }}>
            <Link href={useCase.path} style={{ background: "var(--bg)" }}>
              {useCase.breadcrumb}
              <Icon name="arrow" />
            </Link>
          </nav>
        </div>
      </article>
    </main>
  );
}
