"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/i18n/translations";
import type { HomeCopy } from "@/content/home";
import { Icon } from "@/components/site/Icon";
import { formatMoney } from "@/lib/money";
import { splitPeople } from "@/lib/playground";
import { countTo, reducedMotion } from "./motion";

// Tune the ring's scroll timing here. Both are fractions of the viewport height, measured from the top.
const RING_START = 1.1; // p = 0 when the purple panel's top edge is here (1 = bottom edge of the screen, so 1.1 is just before it enters)
const RING_END = 0.52; // p = 1 when the centre of what you are looking at is here: the ring (desktop) or ring + checklist (phone)
const C = 2 * Math.PI * 250;
const money = (n: number, locale: Locale) => formatMoney(n * 100, locale).replace(" ", "\u00a0");

/** Section 6: payments are recorded and the ring closes as you scroll through the section. */
export function RingClose({ locale, t, id }: { locale: Locale; t: HomeCopy["close"]; id: string }) {
  const you = splitPeople(locale)[0];
  const total = t.payments.reduce((a, p) => a + p.amount, 0);

  const [count, setCount] = useState(0);
  const section = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const arc = useRef<SVGCircleElement>(null);
  const left = useRef<HTMLElement>(null);
  const lastPaid = useRef<HTMLLIElement>(null);

  useEffect(() => {
    // The payments tick off at these points of the ring; the last one just before it is whole
    const paidAt = t.payments.map((_, i) => (i === t.payments.length - 1 ? 0.995 : t.payments.slice(0, i + 1).reduce((a, p) => a + p.amount, 0) / total));
    const setRing = (p: number) => {
      ring.current!.dataset.p = p.toFixed(3);
      // Arc length is exactly the scroll progress. Both ends move toward the dot; at 0.75 it is the logo, at 1 the dot is absorbed.
      arc.current!.style.strokeDasharray = `${C * p} ${C}`;
      arc.current!.style.strokeDashoffset = String((-C * (1 - p)) / 2);
      arc.current!.style.opacity = p > 0.002 ? "1" : "0";
      setCount(paidAt.filter((at) => p >= at).length);
    };
    if (reducedMotion()) {
      const frame = requestAnimationFrame(() => setRing(1));
      return () => cancelAnimationFrame(frame);
    }

    let visible = false;
    let ticking = false;
    const onScroll = () => {
      if (!visible || ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const vh = window.innerHeight;
        const top = panel.current!.getBoundingClientRect().top;
        const box = ring.current!.getBoundingClientRect();
        const stacked = window.matchMedia("(max-width: 860px)").matches; // phone layout: ring above the checklist
        const focus = (box.top + (stacked ? lastPaid.current!.getBoundingClientRect().bottom : box.bottom)) / 2 - top; // focus centre, measured from the panel top
        setRing(Math.max(0, Math.min(1, (RING_START * vh - top) / (focus + (RING_START - RING_END) * vh))));
      });
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      onScroll();
    });
    io.observe(section.current!);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [t.payments, total]);

  const owed = total - t.payments.slice(0, count).reduce((a, p) => a + p.amount, 0);
  useEffect(() => {
    if (left.current) countTo(left.current, owed, (n) => money(n, locale));
  }, [owed, locale]);

  const closed = count === t.payments.length;
  return (
    <section className={closed ? "close is-closed" : "close"} id={id} ref={section}>
      <div className="close__panel" ref={panel}>
        <div className="wrap close__grid">
          <div className={closed ? "ring is-closed" : "ring"} id="ring" ref={ring}>
            <svg viewBox="212 212 600 600" aria-hidden="true">
              <circle className="ring__track" cx="512" cy="512" r="250" />
              {/* rotated so the path starts at the dot: the gap is centred on it and closes from both ends */}
              <circle className="ring__arc" cx="512" cy="512" r="250" transform="rotate(-45 512 512)" ref={arc} style={{ strokeDasharray: `0 ${C}`, strokeDashoffset: -C / 2, opacity: 0 }} />
              <circle className="ring__dot" cx="688.8" cy="335.2" r="31" />
            </svg>
            <div className="ring__mid" aria-hidden="true">
              <div className="ring__left">
                {t.leftLabel}
                <b id="ring-left" className="num" ref={left} data-v={total}>
                  {money(total, locale)}
                </b>
              </div>
              <div className="ring__done">
                <svg viewBox="0 0 48 48">
                  <path pathLength="1" d="M10 25l9.5 9.5L38 15" />
                </svg>
              </div>
            </div>
          </div>
          <div className="close__copy">
            <h2>{t.title}</h2>
            <p className="lead">{t.lead}</p>
            <p className="paid__how">{t.how}</p>
            <ul className="paid" id="paid">
              {t.payments.map((p, i) => {
                const state = <b>{i < count ? t.paid : t.owes}</b>;
                const sum = <span className="num">{formatMoney(p.amount * 100, locale)}</span>;
                return (
                  <li key={p.name} className={i < count ? "is-paid" : undefined} ref={i === t.payments.length - 1 ? lastPaid : undefined}>
                    <span className="tick">
                      <Icon id="check" />
                    </span>
                    <span>
                      {locale === "en" ? (
                        <>
                          {p.name} {state} {you.to} {sum}
                        </>
                      ) : (
                        <>
                          {p.name} {you.to} {sum} {state}
                        </>
                      )}
                      <small>
                        {t.recordedBy} {p.by}
                      </small>
                    </span>
                  </li>
                );
              })}
            </ul>
            <p className="close__done">{t.done}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
