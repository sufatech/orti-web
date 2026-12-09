"use client";

import { useI18n } from "@/i18n/I18nContext";
import { homeCopy } from "@/content/home";
import { cx } from "@/components/site/cx";

export function Faq() {
  const { locale } = useI18n();
  const t = homeCopy[locale].faq;
  return (
    <section className={cx("section")} id="faq">
      <div className={cx("wrap", "faq-grid")}>
        <div className={cx("section-head", "rv")} style={{ margin: 0 }}>
          <span className={cx("eyebrow")}>
            <span className={cx("o")} />
            {t.eyebrow}
          </span>
          <h2 className={cx("h2")}>{t.title}</h2>
        </div>
        <div className={cx("faq", "rv")}>
          {t.items.map((item, i) => (
            <details key={item.q} open={i === 0}>
              <summary>
                {item.q}
                <i aria-hidden="true" />
              </summary>
              <p className={cx("ans")}>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
