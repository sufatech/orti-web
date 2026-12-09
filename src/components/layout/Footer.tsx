"use client";

import Link from "next/link";
import { useI18n } from "@/i18n/I18nContext";
import { siteConfig } from "@/config/site";
import { Logo } from "@/components/ui/Logo";
import { LangSwitch } from "@/components/site/LangSwitch";
import { StoreBadges } from "@/components/site/StoreBadges";
import { cx } from "@/components/site/cx";
import { homeCopy } from "@/content/home";
import { landing, landingIds } from "@/content/landing";
import { guideIds, guidesMeta } from "@/content/guides-meta";
import { pageById } from "@/lib/pages";

export function Footer() {
  const { locale } = useI18n();
  const c = homeCopy[locale];
  const t = c.footer;
  const home = locale === "en" ? "/en" : "/";
  const path = (id: string) => pageById(id).meta[locale]?.path ?? pageById(id).meta.tr.path;

  const columns = [
    {
      title: t.product,
      links: [
        { href: `${home}#how-it-works`, label: c.nav.how },
        { href: `${home}#invite`, label: t.inviteLink },
        { href: `${home}#plans`, label: c.nav.plans },
        { href: `${home}#faq`, label: c.nav.faq },
      ],
    },
    {
      title: t.groups,
      links: [
        ...landingIds.map((id) => ({ href: landing[id][locale].path, label: landing[id][locale].breadcrumb })),
        ...guideIds.map((id) => ({ href: guidesMeta[id][locale].path, label: guidesMeta[id][locale].title })),
      ],
    },
    {
      title: t.support,
      links: [
        { href: path("contact"), label: t.contact },
        { href: `mailto:${siteConfig.supportEmail}`, label: siteConfig.supportEmail },
        { href: path("privacy"), label: t.privacy },
        { href: path("terms"), label: t.terms },
        { href: path("delete-account"), label: t.deleteAccount },
      ],
    },
  ];

  return (
    <footer className={cx("site-foot")}>
      <div className={cx("wrap")}>
        <div className={cx("foot-top")}>
          <div className={cx("foot-brand")}>
            <Link href={home} aria-label={c.nav.home} style={{ display: "inline-block", color: "var(--purple)" }}>
              <Logo className={cx("wordmark")} aria-hidden="true" role={undefined} aria-label={undefined} />
            </Link>
            <p>{t.tagline}</p>
            <StoreBadges labels={c.store} small />
          </div>
          <nav className={cx("foot-cols")} aria-label={t.footLinks}>
            {columns.map((col) => (
              <div key={col.title}>
                <h3>{col.title}</h3>
                <ul>
                  {col.links.map((l) => (
                    <li key={l.href}>
                      {l.href.startsWith("mailto:") ? <a href={l.href}>{l.label}</a> : <Link href={l.href}>{l.label}</Link>}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className={cx("foot-bottom")}>
          <span>
            © {new Date().getFullYear()} {siteConfig.name} · {t.copyright}
          </span>
          <div className={cx("lang-row")}>
            <span>{t.appLanguages}</span>
            <LangSwitch label={t.langLabel} />
          </div>
        </div>
      </div>
    </footer>
  );
}
