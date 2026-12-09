"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useI18n } from "@/i18n/I18nContext";
import { homeCopy } from "@/content/home";
import { screenSrc, SCREEN_H, SCREEN_W, type AppScreen } from "@/content/screens";
import { cx } from "@/components/site/cx";
import { Icon } from "@/components/site/Icon";

const SHOTS: AppScreen[] = ["add", "split", "balances", "settled"];

/** "How it works": the phone stays pinned while four steps scroll past. */
export function Story() {
  const { locale } = useI18n();
  const t = homeCopy[locale].story;
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const stepsRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const sdt = CSS.supports("animation-timeline: view()");
    let ticking = false;
    const update = () => {
      ticking = false;
      const steps = stepsRef.current?.querySelectorAll("[data-step]");
      if (!steps) return;
      const ref = window.innerHeight * (window.innerWidth <= 860 ? 0.8 : 0.55);
      let a = 0;
      steps.forEach((s, i) => {
        if (s.getBoundingClientRect().top < ref) a = i;
      });
      setActive(a);
      if (!sdt && stepsRef.current && sectionRef.current) {
        const r = stepsRef.current.getBoundingClientRect();
        const p = Math.max(0, Math.min(1, -r.top / (r.height - window.innerHeight)));
        sectionRef.current.style.setProperty("--p", String(p));
      }
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section className={cx("section", "story")} id="how-it-works" ref={sectionRef}>
      <div className={cx("wrap")}>
        <div className={cx("section-head", "rv")}>
          <span className={cx("eyebrow")}>
            <span className={cx("o")} />
            {t.eyebrow}
          </span>
          <h2 className={cx("h2")}>{t.title}</h2>
        </div>
        <div className={cx("story-grid")}>
          <ol className={cx("story-steps")} ref={stepsRef}>
            <li className={cx("rail")} aria-hidden="true" />
            {t.steps.map((s, i) => (
              <li key={s.tag} data-step className={cx("step", i === active && "on", i < active && "done")}>
                <span className={cx("tag")}>
                  <span className={cx("step-no")} aria-hidden="true" />
                  {s.tag}
                </span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
                <span className={cx("quote")}>
                  <i style={{ "--tint": s.qt } as React.CSSProperties}>
                    {s.qi || <Icon name="check" className={cx("quote-check")} />}
                  </i>
                  {s.quote}
                </span>
              </li>
            ))}
          </ol>
          <div className={cx("story-phone")}>
            <div className={cx("phone")}>
              <div className={cx("screen")}>
                {SHOTS.map((shot, i) => (
                  <Image
                    key={shot}
                    unoptimized
                    className={cx("shot", i === active && "on")}
                    src={screenSrc(shot, locale)}
                    alt={i === active ? t.steps[i].title : ""}
                    aria-hidden={i !== active}
                    width={SCREEN_W}
                    height={SCREEN_H}
                    loading={i === 0 ? undefined : "lazy"}
                  />
                ))}
              </div>
            </div>
            <div className={cx("prog")} aria-hidden="true">
              <div className={cx("prog-label")}>
                <svg viewBox="0 0 56 56">
                  <circle cx="28" cy="28" r="22" fill="none" stroke="#E4E1EE" strokeWidth="7" />
                  <circle className={cx("arc")} cx="28" cy="28" r="22" fill="none" stroke="#630ED4" strokeWidth="7" strokeLinecap="round" pathLength={100} />
                </svg>
                <b>{active + 1}</b>
              </div>
              <span>/ 4</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
