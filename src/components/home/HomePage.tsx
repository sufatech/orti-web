import Link from "next/link";
import type { GuideLocale } from "@/i18n/translations";
import { anchors } from "@/content/chrome";
import { homeCopy } from "@/content/home";
import { Faq } from "@/components/site/Faq";
import { Icon } from "@/components/site/Icon";
import { Phone, Screen } from "@/components/site/Phone";
import { Stores } from "@/components/site/Stores";
import { formatMoney } from "@/lib/money";
import { splitPeople, splitSentence } from "@/lib/playground";
import { pathFor } from "@/lib/routes";
import { AV } from "./motion";
import { Playground } from "./Playground";
import { ProCard } from "./ProCard";
import { RingClose } from "./RingClose";
import { Start } from "./Start";
import { Untangle } from "./Untangle";

const stagger = (i: number) => ({ "--i": i }) as React.CSSProperties;

const MARK = (
  <svg className="plan__ring" viewBox="212 212 600 600" fill="none" aria-hidden="true">
    <path d="M711.9,519.0 A200,200 0 1 1 505.0,312.1" stroke="currentColor" strokeWidth="100" strokeLinecap="round" />
    <circle cx="653.4" cy="370.6" r="50" fill="currentColor" />
  </svg>
);

const FAN_ICONS = [
  <path key="home" d="M12 3.2l9 7.6h-2.6V20h-4.6v-5.6h-3.6V20H5.6v-9.2H3z" />,
  <path key="trip" d="M21.5 15.2v-2l-7.8-4.9V4.2a1.7 1.7 0 0 0-3.4 0v4.1l-7.8 4.9v2l7.8-2.5v4.6L8 18.9v1.6l4-1.1 4 1.1v-1.6l-2.3-1.6v-4.6z" />,
  <g key="friends">
    <circle cx="12" cy="8.5" r="3" />
    <circle cx="5" cy="10" r="2.2" />
    <circle cx="19" cy="10" r="2.2" />
    <path d="M6.5 18.5c0-3 2.4-4.8 5.5-4.8s5.5 1.8 5.5 4.8zM1 18.5c0-2.3 1.6-3.9 4-3.9.5 0 1 .1 1.4.2-1 1-1.6 2.3-1.6 3.7zM23 18.5c0-2.3-1.6-3.9-4-3.9-.5 0-1 .1-1.4.2 1 1 1.6 2.3 1.6 3.7z" />
  </g>,
];

/** The home page, top to bottom: the bill arrives, Orti splits it, the debts untangle, the ring closes. */
export function HomePage({ locale }: { locale: GuideLocale }) {
  const t = homeCopy[locale];
  const a = anchors[locale];
  const people = splitPeople(locale);
  const each = t.hero.total / people.length;

  return (
    <main id="main">
      {/* 1. The bill arrives: the ring is open */}
      <section className="hero">
        <div className="wrap hero__grid">
          <div>
            <h1>
              <span>{t.hero.title[0]}</span>
              <span>{t.hero.title[1]}</span>
            </h1>
            <p className="lead">{t.hero.lead}</p>
            <Stores locale={locale} />
            <p className="hero__note">{t.hero.note}</p>
          </div>

          <div className="stage">
            <svg className="stage__ring" viewBox="212 212 600 600" fill="none" aria-hidden="true">
              <path d="M781.8,521.4 A270,270 0 1 1 502.6,242.2" pathLength="1" stroke="#E0D2FA" strokeWidth="34" strokeLinecap="round" />
              <circle cx="702.9" cy="321.1" r="22" fill="#E0D2FA" />
            </svg>
            <Phone>
              <Screen name="03-group-detail" locale={locale} alt={t.hero.screenAlt} eager />
            </Phone>
            <div className="splitcard" role="img" aria-label={t.hero.cardLabel}>
              <div className="splitcard__top">
                <span>{t.hero.expense}</span>
                <b className="num">{formatMoney(t.hero.total, locale)}</b>
              </div>
              <div className="splitbar">
                {people.map((p, i) => (
                  <i key={p.name} style={stagger(i)} />
                ))}
              </div>
              <ul className="splitcard__people">
                {people.map((p, i) => (
                  <li key={p.name} style={stagger(i)}>
                    <span className={`av${AV[i]}`}>{p.name[0]}</span>
                    <span className="num">{formatMoney(each, locale)}</span>
                  </li>
                ))}
              </ul>
              <p className="splitcard__say">{splitSentence(people.map(() => each), 0, locale).slice(0, -1)}</p>
            </div>
            <div className="paidpill" aria-hidden="true">
              <span className="tick">
                <svg>
                  <use href="#i-check" />
                </svg>
              </span>
              {t.hero.paid}
            </div>
          </div>
        </div>
      </section>

      {/* 2. The awkward silence */}
      <section className="awk">
        <div className="wrap awk__grid">
          <div className="rv">
            <h2>{t.awkward.title}</h2>
            <p className="awk__quote">{t.awkward.quote}</p>
            <p className="lead">{t.awkward.lead}</p>
          </div>
          <div className="chat">
            {t.awkward.chat.map((line, i) => (
              <div className="bubble rv" style={stagger(i)} key={line}>
                <span className={`av${AV[i + 1]}`}>{people[i + 1].name[0]}</span>
                <p>
                  <b>{people[i + 1].name}</b>
                  {line}
                </p>
              </div>
            ))}
            <div className="bubble bubble--me rv" style={stagger(3)}>
              <p>{t.awkward.me}</p>
            </div>
            <p className="chat__turn rv" style={stagger(5)}>
              {t.awkward.turn}
            </p>
            <div className="say rv" style={stagger(6)}>
              <span className="say__avs">
                <span className={`av${AV[1]}`}>{people[1].name[0]}</span>
                <span className="av">{people[0].name[0]}</span>
              </span>
              <span>
                <small>{t.awkward.sayLabel}</small>
                {t.awkward.say}
              </span>
            </div>
          </div>
        </div>
      </section>

      <Playground locale={locale} t={t.play} id={a.split} />
      <Untangle locale={locale} t={t.untangle} id={a.untangle} />
      <Start locale={locale} t={t.start} id={a.start} />
      <RingClose locale={locale} t={t.close} id={a.close} />

      {/* 7. What it costs, what people ask */}
      <section className="plans" id={a.plans}>
        <div className="wrap">
          <div className="plans__head rv">
            <h2>{t.plans.title}</h2>
            <p className="lead">{t.plans.lead}</p>
          </div>
          <div className="plans__grid">
            <div className="plan plan--free">
              <div className="plan__ringwrap">{MARK}</div>
              <p className="pmark">{t.plans.free.mark}</p>
              <h3>{t.plans.free.title}</h3>
              <p>{t.plans.free.text}</p>
              <ul>
                {t.plans.free.items.map((item) => (
                  <li key={item}>
                    <Icon id="check" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="plan__price">{t.plans.free.note}</p>
            </div>
            <ProCard>
              <div className="plan__ringwrap">
                {MARK}
                <i className="plan__sheen" />
              </div>
              <div className="plan__edge" aria-hidden="true" />
              <p className="pmark">
                <svg className="spk" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M9,4Q10.44,11.56 18,13Q10.44,14.44 9,22Q7.56,14.44 0,13Q7.56,11.56 9,4Z" />
                  <path d="M19,0.5Q19.72,4.28 23.5,5Q19.72,5.72 19,9.5Q18.28,5.72 14.5,5Q18.28,4.28 19,0.5Z" />
                  <path d="M19,15.5Q19.56,18.44 22.5,19Q19.56,19.56 19,22.5Q18.44,19.56 15.5,19Q18.44,18.44 19,15.5Z" />
                </svg>
                <span className="pmark__name">
                  <svg className="pmark__orti" viewBox="32 66 152 64" fill="none" stroke="currentColor" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label="Orti">
                    <circle cx="56" cy="106.5" r="18" />
                    <path d="M95,124.5 L95,100 C95,91 103,88 114,88.5" />
                    <path d="M133,73 L133,114 C133,122 143,124.5 152,124" />
                    <line x1="133" y1="88" x2="152" y2="88" />
                    <line x1="175.5" y1="89" x2="175.5" y2="124.5" />
                    <circle cx="176" cy="73.5" r="7.3" fill="currentColor" stroke="none" />
                  </svg>
                  <b>Pro</b>
                </span>
              </p>
              <h3>{t.plans.pro.title}</h3>
              <p>{t.plans.pro.text}</p>
              <ul>
                {t.plans.pro.items.map((item) => (
                  <li key={item.title}>
                    <i>
                      <Icon id="pro" />
                    </i>
                    <div>
                      <b>{item.title}</b>
                      <span>{item.text}</span>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="plan__price">{t.plans.pro.note}</p>
            </ProCard>
          </div>
          <p className="plans__note">{t.plans.note}</p>
        </div>
      </section>

      {/* Questions. Each has a stable id: /#soru-... scrolls to it and opens it */}
      <section className="faqs" id={a.faq}>
        <div className="wrap faq">
          <h2>{t.faq.title}</h2>
          <Faq
            items={t.faq.items.map((item) => ({
              id: item.id,
              q: item.q,
              a: item.a.map((part) =>
                typeof part === "string" ? (
                  part
                ) : (
                  <Link key={part.page} href={pathFor(part.page, locale)}>
                    {part.text}
                  </Link>
                ),
              ),
            }))}
          />
        </div>
      </section>

      {/* 8. Download */}
      <section className="end" id={a.download}>
        <div className="end__panel">
          <div className="wrap end__grid">
            <div>
              <h2>{t.end.title}</h2>
              <p className="lead">{t.end.lead}</p>
              <Stores locale={locale} />
            </div>
            <ul className="fan" aria-label={t.end.fanLabel}>
              {t.end.fan.map((group, i) => (
                <li key={group.name}>
                  <i>
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      {FAN_ICONS[i]}
                    </svg>
                  </i>
                  <div>
                    <b>{group.name}</b>
                    <span>{group.kind}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
