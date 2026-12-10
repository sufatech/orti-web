"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/i18n/translations";
import type { HomeCopy } from "@/content/home";
import { Icon } from "@/components/site/Icon";
import { formatMoney } from "@/lib/money";
import { splitPeople } from "@/lib/playground";
import { debtGrid, expenseDebts, fewestPayments, netBalances, tanglePaths } from "@/lib/tangle";
import { AV, countTo, reducedMotion } from "./motion";

const NODES: [number, number][] = [
  [240, 70],
  [400, 200],
  [240, 330],
  [80, 200],
];
const FILLS = ["#E6DCFB", "#DCE9FB", "#FDE4BA", "#DDF0E3"];
const SIMPLE = ["M366 172 L280 102", "M240 286 L240 118", "M114 172 L200 102"];
const TANGLE = tanglePaths(NODES);
const initials = (name: string) => (name === "Sen" ? "Sn" : name.slice(0, 2));

/** Section 4: twelve thin arrows collapse to three while the twelve entries glide into the three payments. */
export function Untangle({ locale, t, id }: { locale: Locale; t: HomeCopy["untangle"]; id: string }) {
  const people = splitPeople(locale);
  const payments = fewestPayments(netBalances(expenseDebts(t.expenses, people.length), people.length));
  const debts = debtGrid(t.expenses, payments, people.length);
  const amount = (n: number) => formatMoney(n * 100, locale);

  const [simple, setSimple] = useState(false);
  const graph = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLElement>(null);
  const debtEls = useRef<(HTMLLIElement | null)[]>([]);
  const payEls = useRef<(HTMLLIElement | null)[]>([]);

  // Shows Orti's version by itself, a moment after the graph scrolls into view
  useEffect(() => {
    if (reducedMotion()) {
      const frame = requestAnimationFrame(() => setSimple(true));
      return () => cancelAnimationFrame(frame);
    }
    let timer: ReturnType<typeof setTimeout>;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        timer = setTimeout(() => setSimple(true), 1100);
      },
      { threshold: 0.45 },
    );
    io.observe(graph.current!);
    return () => {
      io.disconnect();
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    debtEls.current.forEach((debt, i) => {
      const to = payEls.current[Math.floor(i / t.expenses.length)]; // each row of debts nets into one payment
      if (!debt || !to) return;
      const dx = to.offsetLeft + to.offsetWidth / 2 - debt.offsetLeft - debt.offsetWidth / 2;
      const dy = to.offsetTop + to.offsetHeight / 2 - debt.offsetTop - debt.offsetHeight / 2;
      debt.style.transform = simple ? `translate(${dx}px, ${dy}px) scale(.55)` : "";
    });
    if (count.current) countTo(count.current, simple ? payments.length : debts.length, String);
  }, [simple, t.expenses.length, payments.length, debts.length]);

  return (
    <section className="untangle" id={id}>
      <div className="wrap untangle__grid">
        <div className={simple ? "graph" : "graph is-tangled"} id="graph" ref={graph}>
          <svg viewBox="0 0 480 400" role="img" aria-labelledby="graph-title">
            <title id="graph-title">{t.graphTitle}</title>
            <defs>
              <marker id="ah" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M1 1.5L8 5L1 8.5" fill="none" stroke="#B7A3D6" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </marker>
            </defs>
            <g className="tangle" id="tangle">
              {TANGLE.map((d, i) => (
                <path key={d} style={{ "--i": i } as React.CSSProperties} pathLength="1" markerEnd="url(#ah)" d={d} />
              ))}
            </g>
            <g className="simple">
              {SIMPLE.map((d, i) => (
                <path key={d} style={{ "--i": i } as React.CSSProperties} pathLength="1" markerEnd="url(#ah)" d={d} />
              ))}
            </g>
            <g>
              {NODES.map(([x, y], i) => (
                <g key={people[i].name}>
                  <circle cx={x} cy={y} r="34" fill={FILLS[i]} stroke="#fff" strokeWidth="4" />
                  <text x={x} y={y + 5}>
                    {people[i].name}
                  </text>
                </g>
              ))}
            </g>
          </svg>
          <p className="graph__count" aria-hidden="true">
            <b id="graph-n" className="num" ref={count} data-v={debts.length}>
              {debts.length}
            </b>
            <span id="graph-unit">{simple ? t.payments : t.debts}</span>
          </p>
          <div className="debts">
            {/* one column per expense; each row nets into one payment below */}
            <ul className="debts__all" aria-label={t.debtsLabel}>
              {debts.map((d, i) => (
                <li
                  className="debt"
                  style={{ "--i": i } as React.CSSProperties}
                  key={i}
                  ref={(el) => {
                    debtEls.current[i] = el;
                  }}
                >
                  <span className="debt__avs" aria-hidden="true">
                    <span className={`av${AV[d.from]}`}>{initials(people[d.from].name)}</span>
                    <Icon id="arrow" />
                    <span className={`av${AV[d.to]}`}>{initials(people[d.to].name)}</span>
                  </span>
                  <span className="debt__who">{locale === "en" ? `${people[d.from].name} to ${people[d.to].to}` : `${people[d.from].name}, ${people[d.to].to}`}</span>
                  <b className="num">{amount(d.amount)}</b>
                </li>
              ))}
            </ul>
            <ul className="pays" aria-label={t.paysLabel}>
              {payments.map((p, i) => (
                <li
                  style={{ "--i": i } as React.CSSProperties}
                  key={p.from}
                  ref={(el) => {
                    payEls.current[i] = el;
                  }}
                >
                  <span className={`av${AV[p.from]}`}>{people[p.from].name[0]}</span>
                  {people[p.from].name}
                  <Icon id="arrow" />
                  <span className="sr">{t.pays}</span>
                  {people[p.to].name}
                  <b className="num">{amount(p.amount)}</b>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div>
          <div className="rv">
            <h2>{t.title}</h2>
            <p className="lead">{t.lead}</p>
          </div>
          <ul className="ledger">
            {t.expenses.map((e) => (
              <li key={e.name}>
                {e.name}{" "}
                <span className="num">
                  {amount(e.total)} · {e.paid}
                </span>
              </li>
            ))}
          </ul>
          <div className="seg" id="graph-mode" data-on={simple ? 1 : 0} role="group" aria-label={t.viewLabel}>
            {t.views.map((label, i) => (
              <button key={label} type="button" aria-pressed={(i === 1) === simple} onClick={() => setSimple(i === 1)}>
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
