"use client";

import { useI18n } from "@/i18n/I18nContext";
import { homeCopy } from "@/content/home";
import { cx } from "@/components/site/cx";
import { Icon } from "@/components/site/Icon";

export function Plans() {
  const { locale } = useI18n();
  const t = homeCopy[locale].plans;
  const lastFree = t.free.items.length - 1;
  return (
    <section className={cx("section")} id="plans">
      <div className={cx("wrap")}>
        <div className={cx("section-head", "rv")}>
          <span className={cx("eyebrow")}>
            <span className={cx("o")} />
            {t.eyebrow}
          </span>
          <h2 className={cx("h2")}>{t.title}</h2>
        </div>
        <div className={cx("plans")}>
          <article className={cx("plan", "rv")}>
            <div className={cx("plan-head")}>
              <b>{t.free.name}</b>
              <span>{t.free.badge}</span>
            </div>
            <p className={cx("intro")}>{t.free.intro}</p>
            <ul>
              {t.free.items.map((item, i) => (
                <li key={item}>
                  <Icon name="check" />
                  <span>
                    {item}
                    {i === lastFree && <em>{t.free.newTag}</em>}
                  </span>
                </li>
              ))}
            </ul>
            <p className={cx("note")}>{t.free.note}</p>
          </article>
          <article className={cx("plan", "pro", "rv", "d1")}>
            <div className={cx("plan-head")}>
              <b>{t.pro.name}</b>
              <span>{t.pro.badge}</span>
            </div>
            <p className={cx("lede")}>{t.pro.lede}</p>
            <div className={cx("slots")} role="img" aria-label={t.pro.slotsLabel}>
              {["1", "2", "3"].map((n) => (
                <i key={n} className={cx("slot")}>{n}</i>
              ))}
              <i className={cx("slot", "four")}>4</i>
              <i className={cx("slot", "more")}>+</i>
              <span>{t.pro.slotsText}</span>
            </div>
            <ul>
              {t.pro.items.map((item) => (
                <li key={item}>
                  <Icon name="check" />
                  {item}
                </li>
              ))}
            </ul>
            <a className={cx("btn", "btn-white")} href="#download">
              {t.pro.cta}
              <Icon name="arrow" />
            </a>
            <p className={cx("price-note")}>{t.pro.price}</p>
          </article>
        </div>
      </div>
    </section>
  );
}
