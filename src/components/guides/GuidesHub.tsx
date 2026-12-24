import Link from "next/link";
import type { GuideLocale } from "@/i18n/translations";
import { chrome, situationNames, situationTone } from "@/content/chrome";
import { featuredGuideId, situations } from "@/content/guide-slugs";
import { guidesUi } from "@/content/guides-ui";
import { tools } from "@/content/tools";
import { JsonLd } from "@/components/seo/JsonLd";
import { ToolCards } from "@/components/tools/ToolCards";
import { Icon } from "@/components/site/Icon";
import { Cta } from "@/components/site/Stores";
import { guideById, guidesFor } from "@/lib/guides";
import { pathFor } from "@/lib/routes";
import { breadcrumbJsonLd } from "@/lib/seo";
import { GuideCard, guideKind, Scene, Spot } from "./GuideCard";
import { HubFilter } from "./HubFilter";

/** The guides hub: one featured guide, then every guide grouped by situation. */
export function GuidesHub({ locale }: { locale: GuideLocale }) {
  const ui = guidesUi[locale].hub;
  const names = situationNames[locale];
  const featured = guideById(locale, featuredGuideId);

  return (
    <main id="main">
      <JsonLd data={breadcrumbJsonLd([{ name: chrome[locale].nav.guides, path: pathFor("guides", locale) }])} />
      <div className="wrap page page--hub">
        <header className="page__head rv">
          <h1>{ui.title}</h1>
          <p className="lead">{ui.lead}</p>
          <HubFilter label={ui.filter} options={[{ value: "", label: ui.all }, ...situations.map((s) => ({ value: s, label: names[s] }))]} />
        </header>
        <article className="feat rv" id="feat" data-sit={featured.meta.situation}>
          <div className={`feat__art tone--${situationTone[featured.meta.situation]}`}>
            <Spot id={featured.id} />
          </div>
          <div className="feat__body">
            <p className="feat__meta">
              {names[featured.meta.situation]} · {guideKind(featured)}
            </p>
            <h2>
              <Link href={featured.path}>{featured.meta.title}</Link>
            </h2>
            <p className="feat__ans">{featured.meta.shortAnswer}</p>
            <span className="feat__go">
              {ui.featured}
              <Icon id="arrow" />
            </span>
          </div>
        </article>
      </div>
      {situations.map((s, n) => (
        <section className={n % 2 ? "open sit sit--flip" : "panel sit"} data-sit={s} aria-labelledby={`g-${s}`} key={s}>
          <div className="wrap">
            <header className="sit__head rv">
              <div className={`sit__art tone--${situationTone[s]}`}>
                <Scene situation={s} />
              </div>
              <div className="sit__txt">
                <h2 id={`g-${s}`}>{names[s]}</h2>
                <p>{ui.situations[s].text}</p>
                <Link className="sit__go" href={pathFor(`situation-${s}`, locale)}>
                  {ui.situations[s].go}
                  <Icon id="arrow" />
                </Link>
              </div>
            </header>
            <ul className="gcs">
              {guidesFor(locale, s).map((guide, i) => (
                <GuideCard key={guide.id} guide={guide} index={i} wide={i === 0} />
              ))}
            </ul>
          </div>
        </section>
      ))}
      <section className="open">
        <div className="wrap">
          <ToolCards locale={locale} tools={tools} />
        </div>
      </section>
      <Cta locale={locale} campaign="rehber" />
      <div className="page__end" />
    </main>
  );
}
