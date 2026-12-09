"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/i18n/translations";
import { useI18n } from "@/i18n/I18nContext";
import { alternatePath } from "@/lib/pages";
import { cx } from "./cx";

const LABELS: Record<Locale, { short: string; name: string }> = {
  tr: { short: "TR", name: "Türkçe" },
  en: { short: "EN", name: "English" },
};

/** TR / EN switch: goes to the same page in the other language when it has one. */
export function LangSwitch({ label }: { label: string }) {
  const { locale, setLocale } = useI18n();
  const pathname = usePathname();

  return (
    <div className={cx("lang")} role="group" aria-label={label}>
      {(Object.keys(LABELS) as Locale[]).map((loc) => {
        const href = alternatePath(pathname, loc) ?? pathname;
        return (
          <Link
            key={loc}
            href={href}
            lang={loc}
            hrefLang={loc}
            title={LABELS[loc].name}
            aria-current={loc === locale ? "true" : undefined}
            onClick={() => setLocale(loc)}
          >
            {LABELS[loc].short}
          </Link>
        );
      })}
    </div>
  );
}
