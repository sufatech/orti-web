"use client";

import { useI18n } from "@/i18n/I18nContext";
import { homeCopy } from "@/content/home";
import { cx } from "@/components/site/cx";
import { Icon } from "@/components/site/Icon";
import { StoreBadges } from "@/components/site/StoreBadges";
import { SplitDemo } from "./SplitDemo";

export function Hero() {
  const { locale } = useI18n();
  const c = homeCopy[locale];
  const t = c.hero;
  return (
    <section className={cx("hero")}>
      <div className={cx("hero-bg")} aria-hidden="true">
        <i />
      </div>
      <div className={cx("wrap", "hero-grid")}>
        <div className={cx("hero-copy")}>
          <span className={cx("eyebrow")}>
            <span className={cx("o")} />
            {t.eyebrow}
          </span>
          <h1>
            {t.title} <em>{t.accent}</em>
          </h1>
          <p className={cx("lead")}>{t.lead}</p>
          <StoreBadges labels={c.store} />
          <p className={cx("hero-note")}>
            <Icon name="check" />
            <span>
              <b>{t.noteStrong}</b> {t.note}
            </span>
          </p>
        </div>
        <SplitDemo key={locale} t={c.demo} locale={locale} />
      </div>
    </section>
  );
}
