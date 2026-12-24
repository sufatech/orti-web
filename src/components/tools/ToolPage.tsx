import { GuideCard } from "@/components/guides/GuideCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { Faq } from "@/components/site/Faq";
import { Cta } from "@/components/site/Stores";
import { toolCopy, toolGuides, tools, type Tool } from "@/content/tools";
import type { GuideLocale } from "@/i18n/translations";
import { guideById } from "@/lib/guides";
import { splitPeople } from "@/lib/playground";
import { pathFor } from "@/lib/routes";
import { faqJsonLd, webApplicationJsonLd } from "@/lib/seo";
import { FuelTool } from "./FuelTool";
import { RentTool } from "./RentTool";
import { SplitTool } from "./SplitTool";
import { ToolCards } from "./ToolCards";

const stagger = (i: number) => ({ "--i": i }) as React.CSSProperties;

/** A calculator page: the calculator first, then how it works, questions and what to read next. */
export function ToolPage({ tool, locale }: { tool: Tool; locale: GuideLocale }) {
  const { ui, ...copy } = toolCopy[locale];
  const t = copy[tool];
  const names = splitPeople(locale).slice(1).map((p) => p.name);

  return (
    <main id="main">
      <JsonLd data={[webApplicationJsonLd({ name: t.name, description: t.meta.description, path: pathFor(`tool-${tool}`, locale), locale }), faqJsonLd(t.faq)]} />
      <div className="wrap page page--tool">
        <header className="page__head">
          <h1>{t.title}</h1>
          <p className="lead">{t.lead}</p>
        </header>
        {tool === "split" && <SplitTool locale={locale} f={copy.split.f} ui={ui} names={names} />}
        {tool === "rent" && <RentTool locale={locale} f={copy.rent.f} ui={ui} names={names} />}
        {tool === "fuel" && <FuelTool locale={locale} f={copy.fuel.f} ui={ui} />}
        <p className="calc__note">{ui.note}</p>
      </div>
      <section className="panel" aria-labelledby="how">
        <div className="wrap">
          <h2 id="how">{ui.how}</h2>
          <ol className="facts4 facts4--3">
            {t.how.map((step, i) => (
              <li className="rv" style={stagger(i)} key={step.title}>
                <b>{step.title}</b>
                <span>{step.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="panel" aria-labelledby="questions">
        <div className="wrap faq">
          <h2 id="questions">{ui.faq}</h2>
          <Faq items={t.faq} />
        </div>
      </section>
      <section className="open" aria-labelledby="read">
        <div className="wrap">
          <h2 id="read">{ui.read}</h2>
          <ul className="gcs">
            {toolGuides[tool].map((id, i) => (
              <GuideCard key={id} guide={guideById(locale, id)} index={i} />
            ))}
          </ul>
          <ToolCards locale={locale} tools={tools.filter((other) => other !== tool)} title={ui.others} />
        </div>
      </section>
      <Cta locale={locale} />
      <div className="page__end" />
    </main>
  );
}
