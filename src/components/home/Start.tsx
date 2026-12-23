"use client";

import { useRef, useState } from "react";
import type { GuideLocale } from "@/i18n/translations";
import type { HomeCopy } from "@/content/home";
import { Icon } from "@/components/site/Icon";
import { Screen } from "@/components/site/Phone";
import { arrowNav } from "./motion";

const delay = (d: number) => ({ "--d": d }) as React.CSSProperties;
const OFF_ICONS = ["food", "plane", "basket"];

/** Section 5: four ways to start; each tab swaps the phone screen. */
export function Start({ locale, t, id }: { locale: GuideLocale; t: HomeCopy["start"]; id: string }) {
  const [tab, setTab] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const on = (i: number, base: string) => (tab === i ? `${base} is-on` : base); // .is-on also (re)starts a mock's sequence
  const { scan, off } = t;

  return (
    <section className="start" id={id}>
      <div className="wrap start__grid">
        <div>
          <div className="rv">
            <h2>{t.title}</h2>
            <p className="lead">{t.lead}</p>
          </div>
          <div className="tabs" id="tabs" role="tablist" aria-label={t.tabsLabel}>
            {t.tabs.map((item, i) => (
              <button
                key={item.title}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                className="tab"
                type="button"
                role="tab"
                aria-selected={tab === i}
                aria-controls="start-panel"
                id={`tab-${i}`}
                tabIndex={tab === i ? 0 : -1}
                onClick={() => setTab(i)}
                onKeyDown={(e) =>
                  arrowNav(e, t.tabs.length, i, (n) => {
                    setTab(n);
                    tabs.current[n]?.focus();
                  })
                }
              >
                <b>{item.title}</b>
                <span>{item.text}</span>
              </button>
            ))}
          </div>
          <p className="start__desc" id="start-desc" aria-hidden="true">
            {t.tabs[tab].text}
          </p>
        </div>
        <div className="start__stage" id="start-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} data-tone={tab}>
          <div className="phonewrap">
            <p className="offbanner">
              <Icon id="wifi-off" />
              {t.offline}
            </p>
            <div className="phone">
              <div className="phone__screen">
                <Screen className={on(0, "scr")} name="01-welcome" locale={locale} alt={t.welcomeAlt} />
                <Screen className={on(1, "scr")} name="06-invite-preview" locale={locale} alt={t.inviteAlt} />
                <div className={on(2, "scr mock mock--scan")} role="img" aria-label={scan.label}>
                  <div className="mock__bar">
                    <span>9:41</span>
                    <Icon id="signal" />
                    <Icon id="wifi" />
                    <Icon id="battery" />
                  </div>
                  <div className="mock__sheet">
                    <div className="mock__top">
                      <i>
                        <Icon id="x" />
                      </i>
                      <span>{scan.group}</span>
                    </div>
                    <div className="mock__amount" style={delay(0)}>
                      <span className="fill">
                        <b className="ph">0</b>
                        <b className="val">{scan.amount}</b>
                      </span>
                      <em>{scan.code}</em>
                      <svg className="ok">
                        <use href="#i-check" />
                      </svg>
                    </div>
                    <div className="mock__input" style={delay(0)}>
                      <span className="fill">
                        <span className="ph">{scan.what}</span>
                        <span className="val">{scan.value}</span>
                      </span>
                    </div>
                    <div className="mock__cats" style={delay(1)}>
                      <span>{scan.cats[0]}</span>
                      <span className="pick">
                        {scan.cats[1]}
                        <svg className="ok">
                          <use href="#i-check" />
                        </svg>
                      </span>
                      <span>{scan.cats[2]}</span>
                    </div>
                    <div className="mock__row">{scan.row}</div>
                    <div className="mock__row mock__row--plain" style={delay(2)}>
                      <span>{scan.details}</span>
                      <span className="fill">
                        <span className="ph">{scan.today}</span>
                        <span className="val">{scan.date}</span>
                      </span>
                      <svg className="ok">
                        <use href="#i-check" />
                      </svg>
                    </div>
                    <div className="mock__save">{scan.save}</div>
                  </div>
                  <div className="receipt">
                    <b>{scan.shop}</b>
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                    <p>
                      <span>{scan.total}</span>
                      <span>{scan.receiptTotal}</span>
                    </p>
                    <span className="receipt__scan" />
                  </div>
                </div>
                <div className={on(3, "scr mock mock--off")} role="img" aria-label={off.label}>
                  <div className="mock__bar">
                    <span>9:41</span>
                    <span className="net">
                      <span className="net__off">
                        <Icon id="plane" />
                      </span>
                      <span className="net__on">
                        <Icon id="signal" />
                        <Icon id="wifi" />
                      </span>
                    </span>
                    <Icon id="battery" />
                  </div>
                  <div className="mock__head">
                    <i />
                    <div>
                      <b>{off.group}</b>
                      <span>{off.people}</span>
                    </div>
                  </div>
                  <div className="mock__list">
                    <b>{off.list}</b>
                    {off.rows.map((row, i) => (
                      <div className={i ? "mock__exp" : "mock__exp mock__exp--new"} key={row.name}>
                        <i>
                          <Icon id={OFF_ICONS[i]} />
                        </i>
                        <div>
                          <b>{row.name}</b>
                          <span>{row.by}</span>
                        </div>
                        <div>
                          <b>{row.amount}</b>
                          {i === 0 && (
                            <span className="fill">
                              <span className="b-local">{off.local}</span>
                              <span className="b-sync">{off.synced}</span>
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mock__save">{off.add}</div>
                </div>
              </div>
            </div>
            <p className="start__cap">{t.inviteNote}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
