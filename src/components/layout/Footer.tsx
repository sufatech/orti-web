"use client";

import Link from "next/link";
import { useI18n } from "@/i18n/I18nContext";
import { siteConfig } from "@/config/site";
import { Logo } from "@/components/ui/Logo";
import { LangSwitch } from "@/components/site/LangSwitch";
import { Stores } from "@/components/site/Stores";
import { anchors, chrome, homePath, situationNames } from "@/content/chrome";
import { situations } from "@/content/guide-slugs";
import { routes } from "@/lib/routes";

type FooterLink = { href: string; label: string };

export function Footer() {
  const { locale } = useI18n();
  const t = chrome[locale];
  const f = t.footer;
  const home = homePath[locale];
  const a = anchors[locale];

  const columns: { id: string; title: string; links: FooterLink[] }[] = [
    {
      id: "foot-product",
      title: f.product,
      links: [
        { href: `${home}#${a.split}`, label: t.nav.split },
        { href: `${home}#${a.untangle}`, label: t.nav.untangle },
        { href: `${home}#${a.start}`, label: t.nav.start },
        { href: `${home}#${a.plans}`, label: t.nav.plans },
        { href: `${home}#${a.faq}`, label: f.questions },
      ],
    },
    {
      id: "foot-guides",
      title: f.guides,
      links: [
        { href: routes.guides[locale], label: f.allGuides },
        ...situations.map((s) => ({ href: routes[`situation-${s}`][locale], label: situationNames[locale][s] })),
        ...f.featured.map((g) => ({ href: routes[`guide-${g.id}`][locale], label: g.label })),
      ],
    },
    {
      id: "foot-support",
      title: f.support,
      links: [
        { href: routes.contact[locale], label: f.contact },
        { href: `mailto:${siteConfig.supportEmail}`, label: siteConfig.supportEmail },
        { href: routes.privacy[locale], label: f.privacy },
        { href: routes.terms[locale], label: f.terms },
        { href: routes["delete-account"][locale], label: f.deleteAccount },
      ],
    },
  ];

  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot__top">
          <div className="foot__brand">
            <Link className="foot__logo" href={home} aria-label={t.homeLabel}>
              <Logo width={92} height={30} />
            </Link>
            <p>{f.tagline}</p>
            <Stores locale={locale} />
          </div>
          {columns.map((col) => (
            <nav className="foot__col" aria-labelledby={col.id} key={col.id}>
              <h2 id={col.id}>{col.title}</h2>
              <ul>
                {col.links.map((l) => (
                  <li key={l.href}>{l.href.startsWith("mailto:") ? <a href={l.href}>{l.label}</a> : <Link href={l.href}>{l.label}</Link>}</li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="foot__bottom">
          <p>
            {f.languages} Türkçe, English, Deutsch, Español, Français, Italiano, Português, <span lang="ru">Русский</span>,{" "}
            <span lang="ar" dir="rtl">
              العربية
            </span>
          </p>
          <LangSwitch label={f.langLabel} />
          <p>© 2026 Orti</p>
        </div>
      </div>
    </footer>
  );
}
