"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Locale } from "@/i18n/translations";
import type { HomeCopy } from "@/content/home";
import { cx } from "@/components/site/cx";
import { demoLines, demoShares, ME } from "@/lib/demo";
import { formatAmountInput, formatMoney } from "@/lib/money";
import { parseAmountToCents } from "@/lib/split";

const R = 80;
const C = 2 * Math.PI * R;
const SW = 22;
const GAP = 7;
const MAX_CENTS = 100_000_000_00;

type Spring = { s: number; l: number; vs: number; vl: number; ts: number; tl: number };

/** Hero card: pick an amount and people, the share ring and "who owes whom" sentences follow. Nothing is saved. */
export function SplitDemo({ t, locale }: { t: HomeCopy["demo"]; locale: Locale }) {
  const reduce = useReducedMotion();
  const people = t.people;
  const order = useMemo(() => people.map((p) => p.id), [people]);
  const [preset, setPreset] = useState(0);
  const [text, setText] = useState(() => formatAmountInput(t.presets[0].cents, locale));
  const [included, setIncluded] = useState(() => new Set(order));
  const [payer, setPayer] = useState(ME);
  const [hint, setHint] = useState("");
  const [shake, setShake] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  const parsed = parseAmountToCents(text);
  const tooBig = parsed !== null && parsed > MAX_CENTS;
  const total = parsed !== null && !tooBig ? parsed : 0;
  const invalid = text.trim() !== "" && parsed === null;
  const shares = demoShares(order, included, total);
  const lines = demoLines(order, included, payer, total);
  const n = included.size;
  const splitLabel = n === 1 ? t.one : t.equal(n);
  const byId = Object.fromEntries(people.map((p) => [p.id, p]));
  const payerP = byId[payer];
  const fieldHint = invalid ? t.invalid : tooBig ? t.tooBig : hint;

  // Slices grow in after a beat on first load.
  useEffect(() => {
    const id = setTimeout(() => setReady(true), reduce ? 0 : 450);
    return () => clearTimeout(id);
  }, [reduce]);

  useEffect(() => {
    if (!hint) return;
    const id = setTimeout(() => setHint(""), 2200);
    return () => clearTimeout(id);
  }, [hint]);

  // Ring: one slice per person, moved by a small spring.
  const sliceRefs = useRef<(SVGCircleElement | null)[]>([]);
  const springs = useRef<Spring[]>(people.map(() => ({ s: 0, l: 0, vs: 0, vl: 0, ts: 0, tl: 0 })));
  const raf = useRef(0);

  useEffect(() => {
    let cum = 0;
    people.forEach((p, i) => {
      const inc = ready && included.has(p.id);
      const frac = inc ? (total > 0 ? shares[p.id] / total : 1 / n) : 0;
      springs.current[i].ts = cum;
      springs.current[i].tl = frac;
      cum += frac;
    });

    const render = () => {
      springs.current.forEach((sp, i) => {
        const el = sliceRefs.current[i];
        if (!el) return;
        const l = Math.max(0, Math.min(1, sp.l));
        if (l > 0.995) {
          el.setAttribute("stroke-dasharray", `${C} 0`);
          el.setAttribute("stroke-dashoffset", "0");
          el.style.opacity = "1";
          return;
        }
        const dash = l * C - SW - GAP;
        if (dash <= 0.5) {
          el.setAttribute("stroke-dasharray", `0.01 ${C}`);
          el.setAttribute("stroke-dashoffset", String(-(sp.s * C + (l * C) / 2)));
          el.style.opacity = String(Math.min(1, ((l * C) / (SW + GAP)) * 1.2));
        } else {
          el.setAttribute("stroke-dasharray", `${dash} ${C}`);
          el.setAttribute("stroke-dashoffset", String(-(sp.s * C + SW / 2 + GAP / 2)));
          el.style.opacity = "1";
        }
      });
    };

    if (reduce) {
      springs.current.forEach((sp) => {
        sp.l = sp.tl;
        sp.s = sp.ts;
      });
      render();
      return;
    }

    let last = performance.now();
    const frame = (now: number) => {
      const dt = Math.min(0.032, (now - last) / 1000 || 0.016);
      last = now;
      const K = 190, D = 17, sub = 4, h = dt / sub;
      let moving = false;
      for (const sp of springs.current) {
        for (let k = 0; k < sub; k++) {
          sp.vl += (K * (sp.tl - sp.l) - D * sp.vl) * h;
          sp.l += sp.vl * h;
          sp.vs += (K * (sp.ts - sp.s) - D * sp.vs) * h;
          sp.s += sp.vs * h;
        }
        if (Math.abs(sp.tl - sp.l) > 1e-4 || Math.abs(sp.vl) > 1e-3 || Math.abs(sp.ts - sp.s) > 1e-4 || Math.abs(sp.vs) > 1e-3) moving = true;
        else {
          sp.l = sp.tl;
          sp.s = sp.ts;
          sp.vl = sp.vs = 0;
        }
      }
      render();
      raf.current = moving ? requestAnimationFrame(frame) : 0;
    };
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf.current);
  }, [ready, included, total, n, people, shares, reduce]);

  const toggle = (id: string) => {
    if (included.has(id)) {
      if (included.size === 1) {
        setShake(null);
        requestAnimationFrame(() => setShake(id));
        setHint(t.atLeastOne);
        return;
      }
      const next = new Set(included);
      next.delete(id);
      setIncluded(next);
    } else {
      setIncluded(new Set([...included, id]));
    }
  };

  const sentence = (line: (typeof lines)[number]) => {
    const amt = formatMoney(line.cents, locale);
    const p = byId[line.id];
    if (line.kind === "owesYou") return t.owesYou(p.name, amt);
    if (line.kind === "youOwe") return t.youOwe(payerP, amt);
    return t.owes(p.name, payerP, amt);
  };

  const mine = (() => {
    if (total <= 0) return "";
    const totalTxt = formatMoney(total, locale);
    if (included.has(ME)) {
      const amt = formatMoney(shares[ME], locale);
      return payer === ME ? t.mineAndPaid(amt, totalTxt) : `${t.mine(amt)}.`;
    }
    return payer === ME ? t.noShareBack(totalTxt) : t.noShare;
  })();

  return (
    <div className={cx("demo")} aria-label={t.label} role="group">
      <div className={cx("demo-top")}>
        <span className={cx("badge")}>{t.badge}</span>
        <div className={cx("presets")} role="group" aria-label={t.presetsLabel}>
          {t.presets.map((p, i) => (
            <button
              key={p.name}
              type="button"
              className={cx("preset")}
              aria-pressed={preset === i}
              onClick={() => {
                setPreset(i);
                setText(formatAmountInput(p.cents, locale));
              }}
            >
              {p.name}
            </button>
          ))}
        </div>
      </div>
      <div className={cx("demo-grid")}>
        <div className={cx("d-amount")}>
          <label htmlFor="demo-amount">{preset >= 0 ? t.presets[preset].name : t.amountLabel}</label>
          <div className={cx("amount-field")}>
            {t.currency === "$" && <span>$</span>}
            <input
              id="demo-amount"
              type="text"
              inputMode="decimal"
              autoComplete="off"
              value={text}
              aria-describedby="demo-amount-hint"
              aria-invalid={invalid || tooBig}
              onChange={(e) => {
                setPreset(-1);
                setText(e.target.value);
              }}
              onBlur={() => {
                if (total > 0) setText(formatAmountInput(total, locale));
              }}
            />
            {t.currency !== "$" && <span>{t.currency}</span>}
          </div>
          <div className={cx("amount-hint")} id="demo-amount-hint" aria-live="polite">
            {fieldHint}
          </div>
        </div>
        <div className={cx("d-ring")}>
          <div className={cx("ring-box")}>
            <svg viewBox="0 0 200 200" aria-hidden="true">
              <circle className={cx("track")} cx="100" cy="100" r={R} fill="none" strokeWidth={SW} />
              <g transform="rotate(-90 100 100)">
                {people.map((p, i) => (
                  <circle
                    key={p.id}
                    ref={(el) => {
                      sliceRefs.current[i] = el;
                    }}
                    cx="100"
                    cy="100"
                    r={R}
                    fill="none"
                    stroke={p.color}
                    strokeWidth={SW}
                    strokeLinecap="round"
                    strokeDasharray={`0.01 ${C}`}
                    style={{ opacity: 0 }}
                  />
                ))}
              </g>
            </svg>
            <div className={cx("ring-center")}>
              <small>{splitLabel}</small>
              <b>{formatMoney(total, locale)}</b>
            </div>
          </div>
        </div>
        <div className={cx("d-people")}>
          <div className={cx("d-label")}>
            {t.included} <span style={{ fontWeight: 400 }}>{t.includedHint}</span>
          </div>
          <div className={cx("people")}>
            {people.map((p) => {
              const inc = included.has(p.id);
              return (
                <button
                  key={p.id}
                  type="button"
                  className={cx("person", shake === p.id && "nope")}
                  aria-pressed={inc}
                  style={{ "--c": p.color, "--tint": p.tint } as React.CSSProperties}
                  onClick={() => toggle(p.id)}
                  onAnimationEnd={() => setShake(null)}
                >
                  <span className={cx("av")}>{p.initial}</span>
                  <span className={cx("nm")}>{p.name}</span>
                  <span className={cx("sh")}>{inc ? (ready && total > 0 ? formatMoney(shares[p.id], locale) : "") : t.notIncluded}</span>
                </button>
              );
            })}
          </div>
        </div>
        <div className={cx("d-payer")}>
          <div className={cx("d-label")} id="demo-payer">
            {t.payer}
          </div>
          <div className={cx("payers")} role="radiogroup" aria-labelledby="demo-payer">
            {people.map((p) => (
              <button
                key={p.id}
                type="button"
                role="radio"
                aria-checked={payer === p.id}
                className={cx("payer")}
                style={{ "--tint": p.tint } as React.CSSProperties}
                onClick={() => setPayer(p.id)}
              >
                <i>{p.initial}</i>
                {p.name}
              </button>
            ))}
          </div>
        </div>
        <div className={cx("d-out")}>
          <div className={cx("d-out-head")}>
            <h3>{t.outTitle}</h3>
            <span>{splitLabel}</span>
          </div>
          <div className={cx("lines")} aria-live="polite">
            <AnimatePresence initial={false} mode="popLayout">
              {total > 0 && lines.length > 0 ? (
                lines.map((line) => {
                  const p = byId[line.id];
                  return (
                    <motion.div
                      key={line.id}
                      layout={!reduce}
                      className={cx("line")}
                      initial={reduce ? false : { opacity: 0, y: 10, filter: "blur(4px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      exit={reduce ? undefined : { opacity: 0, x: -14 }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <span className={cx("pair")}>
                        <i style={{ "--tint": p.tint } as React.CSSProperties}>{p.initial}</i>
                        <i style={{ "--tint": payerP.tint } as React.CSSProperties}>{payerP.initial}</i>
                      </span>
                      <span>{sentence(line)}</span>
                    </motion.div>
                  );
                })
              ) : (
                <motion.div key="empty" className={cx("line", "empty")} initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  {total > 0 ? t.nobody : t.empty}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <p className={cx("mine")}>{mine}</p>
        </div>
      </div>
    </div>
  );
}
