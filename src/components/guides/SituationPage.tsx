import Link from "next/link";
import type { GuideLocale } from "@/i18n/translations";
import { chrome, situationNames, situationTone } from "@/content/chrome";
import { situations, type Situation } from "@/content/guide-slugs";
import { situationCopy, situationLabels } from "@/content/situations";
import { situationTools } from "@/content/tools";
import { JsonLd } from "@/components/seo/JsonLd";
import { ToolCards } from "@/components/tools/ToolCards";
import { Faq } from "@/components/site/Faq";
import { Phone, Screen } from "@/components/site/Phone";
import { Cta } from "@/components/site/Stores";
import { guidesFor } from "@/lib/guides";
import { pathFor } from "@/lib/routes";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";
import { GuideCard, Scene } from "./GuideCard";

const stagger = (i: number) => ({ "--i": i }) as React.CSSProperties;

/** One template, three situations: trips, flatmates, friend groups. */
export function SituationPage({ situation, locale }: { situation: Situation; locale: GuideLocale }) {
  const t = situationCopy[locale][situation];
  const labels = situationLabels[locale];
  const names = situationNames[locale];
  const guidesPath = pathFor("guides", locale);

  return (
    <main id="main">
      <JsonLd
        data={[
          faqJsonLd(t.faq),
          breadcrumbJsonLd([
            { name: chrome[locale].nav.guides, path: guidesPath },
            { name: names[situation], path: pathFor(`situation-${situation}`, locale) },
          ]),
        ]}
      />
      <div className="wrap page page--sit">
        <header className="page__head rv">
          <nav className="crumb" aria-label={labels.crumb}>
            <ol>
              <li>
                <Link href={guidesPath}>{chrome[locale].nav.guides}</Link>
              </li>
              <li aria-current="page">{names[situation]}</li>
            </ol>
          </nav>
          <h1>{t.title}</h1>
          <p className="lead">{t.lead}</p>
          <nav className="switch" aria-label={labels.others}>
            {situations.map((s) => (
              <Link key={s} href={pathFor(`situation-${s}`, locale)} aria-current={s === situation ? "page" : undefined}>
                {names[s]}
              </Link>
            ))}
          </nav>
        </header>
      </div>
      <section className="panel" aria-labelledby="steps">
        <div className="wrap">
          <h2 id="steps">{t.stepsTitle}</h2>
          <ol className="steps">
            {t.steps.map((step, i) => (
              <li className="rv" style={stagger(i)} key={step.title}>
                <Phone>
                  <Screen name={step.image} locale={locale} alt={step.alt} />
                </Phone>
                <div>
                  <span className="steps__n" aria-hidden="true">
                    {i + 1}
                  </span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="open" aria-labelledby="facts">
        <div className="wrap">
          <h2 id="facts">{t.factsTitle}</h2>
          <ul className="facts4">
            {t.facts.map((fact, i) => (
              <li className="rv" style={stagger(i)} key={fact.title}>
                <b>{fact.title}</b>
                <span>{fact.text}</span>
              </li>
            ))}
          </ul>
          <ToolCards locale={locale} tools={situationTools[situation]} />
          <div className="readhead rv">
            <div className={`readhead__art tone--${situationTone[situation]}`}>
              <Scene situation={situation} />
            </div>
            <div>
              <h2>{t.readTitle}</h2>
              <p>{t.readText}</p>
            </div>
          </div>
          <ul className="gcs">
            {guidesFor(locale, situation).map((guide, i) => (
              <GuideCard key={guide.id} guide={guide} index={i} wide={i === 0} />
            ))}
          </ul>
        </div>
      </section>
      <section className="panel" aria-labelledby="questions">
        <div className="wrap faq">
          <h2 id="questions">{t.faqTitle}</h2>
          <Faq items={t.faq} />
        </div>
      </section>
      <Cta locale={locale} />
      <div className="page__end" />
    </main>
  );
}
