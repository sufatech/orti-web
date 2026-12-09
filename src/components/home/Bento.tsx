"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { useI18n } from "@/i18n/I18nContext";
import { homeCopy } from "@/content/home";
import { screenSrc } from "@/content/screens";
import { cx } from "@/components/site/cx";
import { Icon, type IconName } from "@/components/site/Icon";
import { Phone } from "./Phone";
import { useOnceInView } from "./useInView";

export function Bento() {
  const { locale } = useI18n();
  const t = homeCopy[locale].bento;
  return (
    <section className={cx("section")} id="features">
      <div className={cx("wrap")}>
        <div className={cx("section-head", "rv")}>
          <span className={cx("eyebrow")}>
            <span className={cx("o")} />
            {t.eyebrow}
          </span>
          <h2 className={cx("h2")}>{t.title}</h2>
        </div>
        <div className={cx("bento")}>
          <article className={cx("tile", "t-phone", "wide", "lilac", "rv")}>
            <div>
              <h3>{t.receipt.title}</h3>
              <p>{t.receipt.body}</p>
            </div>
            <Phone src={screenSrc("receipt", locale)} alt={t.receipt.alt} />
          </article>
          <Simplify t={t.simplify} />
          {t.tiles.map((tile, i) => (
            <article key={tile.title} className={cx("tile", "t-small", "rv", i % 3 === 1 && "d1", i % 3 === 2 && "d2")}>
              <span className={cx("ico")}>
                <Icon name={tile.icon as IconName} />
              </span>
              <h3>
                {tile.title}
                {"tag" in tile && tile.tag && <span className={cx("tag")}>{tile.tag}</span>}
              </h3>
              <p>{tile.body}</p>
            </article>
          ))}
          <div className={cx("tile", "t-note", "rv")}>
            <Icon name="shield" />
            <p>{t.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

type SimplifyCopy = (typeof homeCopy)["tr"]["bento"]["simplify"];

/** Ali → Can → Deniz becomes Ali → Deniz: two payments turn into one. */
function Simplify({ t }: { t: SimplifyCopy }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const [stage, setStage] = useState(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const play = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    if (reduce) {
      setStage(2);
      return;
    }
    setStage(0);
    timers.current.push(setTimeout(() => setStage(1), 80));
    timers.current.push(setTimeout(() => setStage(2), 1900));
  }, [reduce]);

  useOnceInView(ref, play, 0.5);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const [a, b, c] = t.names;
  return (
    <article className={cx("tile", "t-simplify", "rv")} ref={ref}>
      <div>
        <h3>{t.title}</h3>
        <p>{t.body}</p>
        <div className={cx("counter")}>
          <span className={cx("n", stage === 2 && "ok")}>
            <b key={stage === 2 ? 1 : 2}>{stage === 2 ? 1 : 2}</b> {t.payments}
          </span>
          <button type="button" className={cx("replay")} onClick={play}>
            <Icon name="replay" />
            {t.replay}
          </button>
        </div>
      </div>
      <div className={cx("sim", stage >= 1 && "s1", stage === 2 && "s2")}>
        <svg viewBox="30 0 500 262" role="img" aria-label={t.aria}>
          <g className={cx("chain")} fill="none" stroke="#9A93AD" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M110 190 Q 180 236 244 196" pathLength={100} />
            <path d="M316 196 Q 380 236 450 190" pathLength={100} />
            <path className={cx("head")} d="M232 190 l12 6 l-8 11" />
            <path className={cx("head")} d="M438 184 l12 6 l-8 11" />
            <text className={cx("lbl")} x="177" y="254" textAnchor="middle">{t.amount}</text>
            <text className={cx("lbl")} x="383" y="254" textAnchor="middle">{t.amount}</text>
          </g>
          <g className={cx("direct")} fill="none" stroke="#630ED4" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M110 116 Q 280 6 450 116" pathLength={100} />
            <path className={cx("head")} d="M444.7 103.1 L450 116 L436 116.6" />
            <text className={cx("lbl")} x="280" y="52" textAnchor="middle">{t.direct}</text>
          </g>
          <g className={cx("node")} style={{ "--tint": "#DCE8F8" } as React.CSSProperties}>
            <circle cx="80" cy="160" r="36" />
            <text x="80" y="160">{a[0]}</text>
          </g>
          <text className={cx("name")} x="80" y="222">{a}</text>
          <g className={cx("via")}>
            <g className={cx("node")} style={{ "--tint": "#FCE9C8" } as React.CSSProperties}>
              <circle cx="280" cy="160" r="36" />
              <text x="280" y="160">{b[0]}</text>
            </g>
            <text className={cx("name")} x="280" y="222">{b}</text>
          </g>
          <g className={cx("node")} style={{ "--tint": "#EEE7FD" } as React.CSSProperties}>
            <circle cx="480" cy="160" r="36" />
            <text x="480" y="160">{c[0]}</text>
          </g>
          <text className={cx("name")} x="480" y="222">{c}</text>
        </svg>
      </div>
    </article>
  );
}
