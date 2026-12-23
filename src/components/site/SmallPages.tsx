import Link from "next/link";
import { siteLocale, type GuideLocale } from "@/i18n/translations";
import { siteConfig } from "@/config/site";
import { homeCopy } from "@/content/home";
import { contactCopy, deleteCopy, legalCopy } from "@/content/pages-copy";
import { pathFor } from "@/lib/routes";
import { Icon } from "./Icon";

const stagger = (i: number) => ({ "--i": i }) as React.CSSProperties;
const mail = `mailto:${siteConfig.supportEmail}`;

export function ContactPage({ locale }: { locale: GuideLocale }) {
  const t = contactCopy[locale];
  const questions = homeCopy[locale].faq.items;

  return (
    <main id="main">
      <div className="wrap page">
        <header className="page__head rv">
          <h1>{t.title}</h1>
          <p className="lead">{t.lead}</p>
        </header>
        <div className="box mail rv">
          <div>
            <h2>{siteConfig.supportEmail}</h2>
            <p>{t.reply}</p>
          </div>
          <a className="btn btn--lg" href={mail}>
            {t.write}
          </a>
        </div>
        <section className="topics" aria-labelledby="topics">
          <h2 id="topics">{t.topicsTitle}</h2>
          <ul className="cards">
            {t.topics.map((topic, i) => (
              <li className="rv" style={stagger(i)} key={topic.title}>
                <Link href={`${pathFor("home", locale)}#${questions[topic.faq].id}`}>
                  <b>{topic.title}</b>
                  <span>{topic.text}</span>
                  <Icon id="arrow" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}

export function DeleteAccountPage({ locale }: { locale: GuideLocale }) {
  const t = deleteCopy[locale];
  const request = `${mail}?subject=${encodeURIComponent(t.mail.subject)}&body=${encodeURIComponent(t.mail.body)}`;

  return (
    <main id="main">
      <div className="wrap page">
        <header className="page__head rv">
          <h1>{t.title}</h1>
          <p className="lead">{t.lead}</p>
        </header>
        <div className="ways">
          <section className="way rv" aria-labelledby="way-app">
            <h2 id="way-app">{t.app.title}</h2>
            <p className="way__note">{t.app.note}</p>
            <ol className="steps">
              {t.app.steps.map(([before, bold, after]) => (
                <li key={before}>
                  <span>
                    {before}
                    {bold && <strong>{bold}</strong>}
                    {after}
                  </span>
                </li>
              ))}
            </ol>
          </section>
          <section className="way rv" style={stagger(1)} aria-labelledby="way-mail">
            <h2 id="way-mail">{t.mail.title}</h2>
            <p className="way__note">{t.mail.note}</p>
            <p>
              {t.mail.text[0]}
              <a className="text-link" href={mail}>
                {siteConfig.supportEmail}
              </a>
              {t.mail.text[1]}
            </p>
            <a className="btn" href={request}>
              {t.mail.button}
            </a>
          </section>
        </div>
        <p className="warn rv">
          <strong>{t.warn[0]}</strong>
          {t.warn[1]}
        </p>
        <div className="after">
          <section className="box rv" aria-labelledby="deleted">
            <h2 id="deleted">{t.deleted.title}</h2>
            <ul className="ticks">
              {t.deleted.items.map((item) => (
                <li key={item}>
                  <Icon id="check" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
          <section className="box box--plain rv" style={stagger(1)} aria-labelledby="kept">
            <h2 id="kept">{t.kept.title}</h2>
            <p>{t.kept.text}</p>
            <ul className="dots">
              {t.kept.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
              <li>
                {t.kept.ask[0]}
                <a href={mail}>{siteConfig.supportEmail}</a>
                {t.kept.ask[1]}
              </li>
            </ul>
          </section>
        </div>
        <p className="more">
          {t.more[0]}
          <Link className="text-link" href={`${pathFor("privacy", locale)}#${legalCopy[siteLocale(locale)].section}-9`}>
            {t.more[1]}
          </Link>
          {t.more[2]}
        </p>
      </div>
    </main>
  );
}
