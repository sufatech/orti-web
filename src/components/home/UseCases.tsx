"use client";

import { useI18n } from "@/i18n/I18nContext";
import { homeCopy } from "@/content/home";
import { cx } from "@/components/site/cx";
import { Icon, type IconName } from "@/components/site/Icon";

export function UseCases() {
  const { locale } = useI18n();
  const t = homeCopy[locale].cases;
  return (
    <section className={cx("section")} id="groups">
      <div className={cx("wrap")}>
        <div className={cx("section-head", "rv")}>
          <span className={cx("eyebrow")}>
            <span className={cx("o")} />
            {t.eyebrow}
          </span>
          <h2 className={cx("h2")}>{t.title}</h2>
        </div>
        <div className={cx("cases")}>
          {t.items.map((it, i) => (
            <article key={it.name} className={cx("case", it.tone, "rv", i === 1 && "d1", i === 2 && "d2")}>
              <div className={cx("case-head")}>
                <span className={cx("stamp")}>
                  <Icon name={it.icon as IconName} />
                </span>
                <div>
                  <b>{it.name}</b>
                  <small>{it.meta}</small>
                </div>
              </div>
              <div className={cx("case-bal")}>
                <span className={cx("dir", it.dir)}>
                  <Icon name={it.dir === "in" ? "in" : "out"} />
                  {it.dir === "in" ? t.owedToYou : t.youOwe}
                </span>
                <div className={cx("big")}>
                  {it.whole}
                  <small className={cx("k")}>{it.frac}</small>
                </div>
              </div>
              <p>{it.body}</p>
              <ul>
                {it.bullets.map((b) => (
                  <li key={b}>
                    <Icon name="check" />
                    {b}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <p className={cx("pro-hint", "rv")}>
          <b>{t.hintBadge}</b>
          <span>
            {t.hintBefore}
            <a href="#plans">{t.hintLink}</a>.
          </span>
        </p>
      </div>
    </section>
  );
}
