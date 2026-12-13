"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { languages, type GuideLocale } from "@/i18n/translations";
import { useI18n } from "@/i18n/I18nContext";
import { alternatePath, languagesOf } from "@/lib/routes";

/**
 * Language switch: goes to the same page in another language. Most pages exist in Turkish and English
 * and get the two-button switch; the guides exist in every language and get a menu.
 */
export function LangSwitch({ label }: { label: string }) {
  const { lang, setLocale } = useI18n();
  const pathname = usePathname();
  const available = languagesOf(pathname);
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    const onClick = (e: MouseEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [open]);

  const link = (loc: GuideLocale, text: string) => (
    <Link
      key={loc}
      href={alternatePath(pathname, loc) ?? pathname}
      lang={languages[loc].tag}
      hrefLang={languages[loc].tag}
      aria-label={text === languages[loc].name ? undefined : languages[loc].name}
      aria-current={loc === lang ? "true" : undefined}
      onClick={() => {
        if (loc === "tr" || loc === "en") setLocale(loc);
        setOpen(false);
      }}
    >
      {text}
    </Link>
  );

  if (available.length <= 2) {
    return (
      <div className="lang" role="group" aria-label={label}>
        {(["tr", "en"] as const).map((loc) => link(loc, loc.toUpperCase()))}
      </div>
    );
  }

  return (
    <div className="lang lang--menu" ref={root}>
      <button ref={button} type="button" aria-expanded={open} aria-controls="lang-menu" aria-label={`${label}: ${languages[lang].name}`} onClick={() => setOpen(!open)}>
        <span lang={languages[lang].tag}>{languages[lang].name}</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 9.5l6 6 6-6" />
        </svg>
      </button>
      <ul id="lang-menu" hidden={!open}>
        {available.map((loc) => (
          <li key={loc}>{link(loc, languages[loc].name)}</li>
        ))}
      </ul>
    </div>
  );
}
