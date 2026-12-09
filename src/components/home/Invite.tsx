"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { useI18n } from "@/i18n/I18nContext";
import { homeCopy } from "@/content/home";
import { screenSrc } from "@/content/screens";
import { cx } from "@/components/site/cx";
import { Icon } from "@/components/site/Icon";
import { Phone } from "./Phone";
import { useOnceInView } from "./useInView";

const CODE = "482715";

/** Joining by invite: the code fills in, the group is found, then the real preview screen takes over. */
export function Invite() {
  const { locale } = useI18n();
  const t = homeCopy[locale].invite;
  const reduce = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const [typed, setTyped] = useState(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const play = (from: number) => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    const at = (ms: number, fn: () => void) => timers.current.push(setTimeout(fn, reduce ? 0 : ms));
    if (from === 0) {
      setStep(0);
      setTyped(0);
      for (let k = 1; k <= 6; k++) at(300 + k * 260, () => setTyped(k));
      at(2500, () => setStep(1));
      at(4300, () => setStep(2));
    } else {
      setTyped(6);
      setStep(from);
    }
  };

  useOnceInView(stageRef, () => play(0), 0.5);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  return (
    <section className={cx("section")} id="invite">
      <div className={cx("wrap", "join")}>
        <div>
          <div className={cx("section-head", "rv")} style={{ marginBottom: 0 }}>
            <span className={cx("eyebrow")}>
              <span className={cx("o")} />
              {t.eyebrow}
            </span>
            <h2 className={cx("h2")}>{t.title}</h2>
            <p className={cx("lead")}>{t.lead}</p>
          </div>
          <ol className={cx("join-steps", "rv")}>
            {t.steps.map((s, i) => (
              <li key={s.title}>
                <button type="button" aria-current={step === i ? "step" : undefined} onClick={() => play(i)}>
                  <b>{s.title}</b>
                  <span>{s.body}</span>
                </button>
              </li>
            ))}
          </ol>
          <p className={cx("join-note", "rv")}>
            <Icon name="check" />
            <span>{t.note}</span>
          </p>
        </div>
        <div className={cx("join-stage", "rv", "d1")} data-s={step} ref={stageRef}>
          <Phone src={screenSrc("invite", locale)} alt={t.screenAlt} />
          <div className={cx("float", "f-code")} aria-hidden="true">
            <small>{t.codeLabel}</small>
            <div className={cx("boxes")}>
              {CODE.split("").map((d, k) => (
                <i key={k} className={cx(k === typed && "cur", k < typed && "fill")}>
                  {k < typed ? d : ""}
                </i>
              ))}
            </div>
            <div className={cx("found")}>
              <span className={cx("stamp")}>
                <Icon name="sun" />
              </span>
              <span>
                {t.group}
                <em>{t.groupMeta}</em>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
