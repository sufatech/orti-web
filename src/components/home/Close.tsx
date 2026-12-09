"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { useI18n } from "@/i18n/I18nContext";
import { homeCopy } from "@/content/home";
import { screenSrc } from "@/content/screens";
import { cx } from "@/components/site/cx";
import { StoreBadges } from "@/components/site/StoreBadges";
import { Phone } from "./Phone";
import { useOnceInView } from "./useInView";

const SLICES = [
  { color: "#630ED4", offset: -4 },
  { color: "#4A8FE0", offset: -29 },
  { color: "#F2A93B", offset: -54 },
  { color: "#B095F7", offset: -79 },
];

export function Close() {
  const { locale } = useI18n();
  const c = homeCopy[locale];
  const t = c.close;
  const reduce = useReducedMotion();
  const ringRef = useRef<HTMLDivElement>(null);
  const [wide, setWide] = useState(false);
  const [closed, setClosed] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useOnceInView(
    ringRef,
    () => {
      timers.current.push(setTimeout(() => setWide(true), reduce ? 0 : 250));
      timers.current.push(setTimeout(() => setClosed(true), reduce ? 0 : 300));
    },
    0.6,
  );
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  return (
    <section className={cx("close")} id="download">
      <div className={cx("wrap")}>
        <div className={cx("close-card")}>
          <div className={cx("rv")}>
            <h2>{t.title}</h2>
            <p>{t.body}</p>
            <StoreBadges labels={c.store} />
          </div>
          <div className={cx("close-vis")}>
            <Phone src={screenSrc("welcome", locale)} alt={t.screenAlt} />
            <div className={cx("big-ring", closed && "closed")} ref={ringRef} aria-hidden="true">
              <svg viewBox="0 0 100 100">
                {SLICES.map((sl) => (
                  <circle
                    key={sl.color}
                    className={cx("sl")}
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke={sl.color}
                    strokeWidth="12"
                    strokeLinecap="round"
                    pathLength={100}
                    style={{ strokeDasharray: reduce && wide ? "100 0" : wide ? "25 75" : "17 83", strokeDashoffset: sl.offset }}
                  />
                ))}
                <circle className={cx("full")} cx="50" cy="50" r="40" fill="none" stroke="#630ED4" strokeWidth="12" pathLength={100} />
                <path className={cx("tick")} d="M36 51 l9 9 l19 -20" fill="none" stroke="#630ED4" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" pathLength={100} transform="rotate(90 50 50)" />
              </svg>
              <span className={cx("lbl")}>{t.settled}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
