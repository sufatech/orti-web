"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/ui/Logo";
import { LangSwitch } from "@/components/site/LangSwitch";
import { cx } from "@/components/site/cx";
import { useI18n } from "@/i18n/I18nContext";
import { homeCopy } from "@/content/home";

export function Navbar() {
  const { locale } = useI18n();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const t = homeCopy[locale].nav;
  const home = locale === "en" ? "/en" : "/";
  const onHome = pathname === "/" || pathname === "/en";
  const anchor = (id: string) => (onHome ? `#${id}` : `${home}#${id}`);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { id: "how-it-works", label: t.how },
    { id: "groups", label: t.groups },
    { id: "invite", label: t.invite },
    { id: "plans", label: t.plans },
    { id: "faq", label: t.faq },
  ];

  return (
    <header className={cx("nav", scrolled && "scrolled")}>
      <div className={cx("wrap")}>
        <Link href={home} aria-label={t.home} style={{ color: "var(--purple)" }}>
          <Logo className={cx("wordmark")} draw aria-hidden="true" role={undefined} aria-label={undefined} />
        </Link>
        <nav className={cx("nav-links")} aria-label={t.menu}>
          {links.map((l) => (
            <Link key={l.id} href={anchor(l.id)}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className={cx("nav-end")}>
          <LangSwitch label={homeCopy[locale].footer.langLabel} />
          <Link className={cx("btn", "btn-primary")} href={anchor("download")}>
            {t.download}
          </Link>
        </div>
      </div>
    </header>
  );
}
