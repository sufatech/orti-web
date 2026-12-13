"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/ui/Logo";
import { useI18n } from "@/i18n/I18nContext";
import { anchors, chrome, homePath } from "@/content/chrome";
import { pathFor, routes } from "@/lib/routes";

export function Navbar() {
  const { lang, locale } = useI18n();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [stuck, setStuck] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const t = chrome[lang];
  const home = homePath[locale];
  const anchor = (id: keyof (typeof anchors)["tr"]) => `${home}#${anchors[locale][id]}`;
  const inGuides = Object.entries(routes).some(([id, r]) => /^(guide|situation)/.test(id) && r[lang] === pathname);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    const onClick = (e: MouseEvent) => {
      if (!header.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [open]);

  return (
    <>
      <a className="skip" href="#main">
        {t.skip}
      </a>
      <header ref={header} className={`nav${stuck ? " is-stuck" : ""}${open ? " is-open" : ""}`} id="nav">
        <div className="wrap nav__bar">
          <Link className="nav__logo" href={home} aria-label={t.homeLabel}>
            <Logo width={92} height={30} />
          </Link>
          <nav className="nav__links" id="menu" aria-label={t.menuLabel} onClick={(e) => (e.target as Element).closest("a") && setOpen(false)}>
            <Link href={anchor("split")}>{t.nav.split}</Link>
            <Link href={anchor("untangle")}>{t.nav.untangle}</Link>
            <Link href={anchor("start")}>{t.nav.start}</Link>
            <Link href={anchor("plans")}>{t.nav.plans}</Link>
            <Link href={pathFor("guides", lang)} aria-current={inGuides ? "true" : undefined}>
              {t.nav.guides}
            </Link>
          </nav>
          <Link className="btn" href={anchor("download")}>
            {t.download}
          </Link>
          <button ref={toggle} className="nav__toggle" type="button" aria-expanded={open} aria-controls="menu" aria-label={open ? t.menuClose : t.menuOpen} onClick={() => setOpen(!open)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <line x1="5" y1="8" x2="19" y2="8" />
              <line x1="5" y1="16" x2="19" y2="16" />
            </svg>
          </button>
        </div>
      </header>
    </>
  );
}
