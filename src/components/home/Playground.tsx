"use client";

import { useRef, useState } from "react";
import type { GuideLocale } from "@/i18n/translations";
import type { HomeCopy } from "@/content/home";
import { computeSplit, donutArcs, leftText, money, pendingSentence, percent, prefill, splitPeople, splitSentence, type SplitMode, type SplitState } from "@/lib/playground";
import { AV, arrowNav } from "./motion";

const C = 2 * Math.PI * 80;
const SEGMENTS = ["#7C4DFF", "#3B86DB", "#DE9B1F", "#B38F5A"];

/** Section 3: the visitor plays with a real split, as on the app's split screen. */
export function Playground({ locale, t, id }: { locale: GuideLocale; t: HomeCopy["play"]; id: string }) {
  const people = splitPeople(locale);
  const [split, setSplit] = useState<SplitState>({ amount: t.range.value * 100, payer: 0, mode: 0, included: [true, true, true, true], typed: ["", "", "", ""] });
  const [touched, setTouched] = useState(false);
  const chips = useRef<(HTMLButtonElement | null)[]>([]);

  const { mode } = split;
  const r = computeSplit(split, locale);
  const say = r.done ? splitSentence(r.shares, split.payer, locale) : pendingSentence(r, mode, locale);
  const sayClass = r.done ? "js-say" : "js-say is-pending";

  const setAmount = (amount: number) => {
    const next = { ...split, amount };
    setSplit(mode === 1 && !touched ? { ...next, typed: prefill(next, locale) } : next);
  };
  const setMode = (i: SplitMode) => {
    const next = { ...split, mode: i };
    setSplit(i ? { ...next, typed: prefill(next, locale) } : next);
    if (i) setTouched(false);
  };
  const toggle = (i: number) => {
    if (split.included[i] && split.included.filter(Boolean).length === 1) return; // keep at least one person
    setSplit({ ...split, included: split.included.map((on, n) => (n === i ? !on : on)) });
  };
  const type = (i: number, value: string) => {
    setSplit({ ...split, typed: split.typed.map((v, n) => (n === i ? value : v)) });
    setTouched(true);
  };

  return (
    <section className="play" id={id}>
      <div className="play__panel">
        <div className="wrap play__grid">
          <div>
            <div className="rv">
              <h2>{t.title}</h2>
              <p className="lead">{t.lead}</p>
            </div>
            <div className="result">
              <small>{t.resultLabel}</small>
              <p id="split-say" className={sayClass} aria-live="polite">
                {say}
              </p>
            </div>
          </div>

          <div className="sheet" data-mode={mode}>
            <div className="sheet__amount">
              <output id="split-amount" className="num" htmlFor="split-range">
                {money(split.amount, locale)}
              </output>
              <span>{t.expense}</span>
            </div>
            <input id="split-range" type="range" min={t.range.min} max={t.range.max} step={t.range.step} value={split.amount / 100} aria-label={t.amountLabel} onChange={(e) => setAmount(Number(e.target.value) * 100)} />

            <h3 id="payer-label">{t.payer}</h3>
            <div className="chips" id="split-payer" role="radiogroup" aria-labelledby="payer-label">
              {people.map((p, i) => (
                <button
                  key={p.name}
                  ref={(el) => {
                    chips.current[i] = el;
                  }}
                  className="chip"
                  type="button"
                  role="radio"
                  aria-checked={split.payer === i}
                  tabIndex={split.payer === i ? 0 : -1}
                  onClick={() => setSplit({ ...split, payer: i })}
                  onKeyDown={(e) =>
                    arrowNav(e, people.length, i, (n) => {
                      setSplit({ ...split, payer: n });
                      chips.current[n]?.focus();
                    })
                  }
                >
                  <span className={`av${AV[i]}`}>{p.name[0]}</span>
                  {p.name}
                </button>
              ))}
            </div>

            <p className={`sheet__say ${sayClass}`} aria-live="polite">
              {say}
            </p>

            <div className="seg" id="split-mode" style={{ "--n": 3 } as React.CSSProperties} data-on={mode} role="group" aria-label={t.modeLabel}>
              {t.modes.map((label, i) => (
                <button key={label} type="button" aria-pressed={mode === i} onClick={() => setMode(i as SplitMode)}>
                  {label}
                </button>
              ))}
            </div>

            <div className="donut">
              <svg viewBox="0 0 200 200" aria-hidden="true">
                <circle cx="100" cy="100" r="80" stroke="#ECE8F3" />
                {donutArcs(r).map((arc, i) => (
                  <circle key={i} cx="100" cy="100" r="80" stroke={SEGMENTS[i]} style={{ strokeDasharray: `${arc.length} ${C - arc.length}`, strokeDashoffset: arc.offset, opacity: arc.on ? 1 : 0 }} />
                ))}
              </svg>
              <div className="donut__mid">
                <span id="split-label">{r.done ? t.mine : r.left > 0 ? t.left : t.over}</span>
                <b id="split-mine" className="num">
                  {r.done ? money(r.shares[0], locale) : leftText(r, mode, locale)}
                </b>
              </div>
            </div>

            <h3>{t.who}</h3>
            <ul className="who" id="split-who">
              {people.map((p, i) => {
                const on = r.values[i] > 0;
                return (
                  <li key={p.name} className={on ? undefined : "is-out"}>
                    <span className={`av${AV[i]}`}>{p.name[0]}</span>
                    <span className="who__name">
                      {p.name}
                      <span className="who__share num">{!on ? t.out : mode === 1 ? percent(Math.round((r.values[i] / r.target) * 100) * 100, locale) : money(r.shares[i], locale)}</span>
                    </span>
                    <button className="who__btn" type="button" aria-pressed={on} aria-label={`${p.name}: ${on ? t.removeLabel : t.addLabel}`} onClick={() => toggle(i)}>
                      {on ? t.remove : t.add}
                    </button>
                    <label className="who__field">
                      <input type="text" inputMode="decimal" autoComplete="off" value={split.typed[i]} aria-label={`${p.of} ${mode === 2 ? t.fieldPercent : t.fieldAmount}`} onChange={(e) => type(i, e.target.value)} />
                      <span aria-hidden="true">{mode === 2 ? "%" : t.currency}</span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
