"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useI18n } from "@/i18n/I18nContext";
import { siteConfig } from "@/config/site";
import { Logo } from "@/components/ui/Logo";
import { LangSwitch } from "@/components/site/LangSwitch";
import { Stores } from "@/components/site/Stores";
import { anchors, chrome, situationNames } from "@/content/chrome";
import { toolCopy, tools } from "@/content/tools";
import { situations } from "@/content/guide-slugs";
import { campaignForPath, pathFor } from "@/lib/routes";

type FooterLink = { href: string; label: string };

export function Footer() {
  const { lang } = useI18n();
  const t = chrome[lang];
  const campaign = campaignForPath(usePathname());
  const f = t.footer;
  const home = pathFor("home", lang);
  const a = anchors[lang];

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
        ...tools.map((tool) => ({ href: pathFor(`tool-${tool}`, lang), label: toolCopy[lang][tool].name })),
      ],
    },
    {
      id: "foot-guides",
      title: f.guides,
      links: [
        { href: pathFor("guides", lang), label: f.allGuides },
        ...situations.map((s) => ({ href: pathFor(`situation-${s}`, lang), label: situationNames[lang][s] })),
        ...f.featured.map((g) => ({ href: pathFor(`guide-${g.id}`, lang), label: g.label })),
      ],
    },
    {
      id: "foot-support",
      title: f.support,
      links: [
        { href: pathFor("contact", lang), label: f.contact },
        { href: `mailto:${siteConfig.supportEmail}`, label: siteConfig.supportEmail },
        { href: pathFor("privacy", lang), label: f.privacy },
        { href: pathFor("terms", lang), label: f.terms },
        { href: pathFor("delete-account", lang), label: f.deleteAccount },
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
            <Stores locale={lang} campaign={campaign} />
          </div>
          {columns.map((col) => (
            <nav className="foot__col" aria-labelledby={col.id} key={col.id}>
              <h2 id={col.id}>{col.title}</h2>
              <ul>
                {col.links.map((l) => (
                  <li key={l.href}>{l.href.startsWith("mailto:") ? <a href={l.href}>{l.label}</a> : <Link href={l.href} prefetch={false}>{l.label}</Link>}</li>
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
