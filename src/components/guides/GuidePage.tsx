import Link from "next/link";
import { chrome, situationNames, situationTone } from "@/content/chrome";
import { guidesUi } from "@/content/guides-ui";
import { guideTool, toolCopy } from "@/content/tools";
import { JsonLd } from "@/components/seo/JsonLd";
import { Icon } from "@/components/site/Icon";
import { Phone, Screen } from "@/components/site/Phone";
import { Stores } from "@/components/site/Stores";
import { type Amount, type Block, type ExampleBlock } from "@/lib/guide-parser";
import { initials } from "@/lib/initials";
import { guideBySlug, type Guide } from "@/lib/guides";
import { pathFor } from "@/lib/routes";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/seo";
import { CopyButton } from "./CopyButton";
import { GuideCard, guideKind, Spot } from "./GuideCard";

type Ui = (typeof guidesUi)["tr"]["guide"];

/** The first two guides went live with the previous site; the rest with this one. */
const PUBLISHED: Record<string, string> = { "tatile-cikmadan-once": "2026-11-03", "ev-arkadasi-fatura-duzeni": "2026-11-03" };
const SEGMENTS = ["var(--seg-1)", "var(--seg-2)", "var(--seg-3)", "var(--seg-4)", "#4FAE7B", "#4A0AA3", "#8DB6EE"];
const css = (vars: Record<string, string | number>) => vars as React.CSSProperties;
/** An amount keeps its own order ("$70", "-20 €") inside right-to-left text. */
const money = (text: string) => <bdi>{text}</bdi>;

function Avatar({ name, index }: { name: string; index?: number }) {
  return (
    <i className="av" style={index === undefined ? undefined : css({ "--c": SEGMENTS[index % SEGMENTS.length] })}>
      {initials(name)}
    </i>
  );
}

/** ```ornek: a number card. tur: esit | tutar | denge; without tur it stays a sentence. */
function Example({ ex, ui }: { ex: ExampleBlock; ui: Ui }) {
  if (!ex.tur) {
    return (
      <figure className="exc exc--txt">
        <figcaption className="exc__tag">{ui.example}</figcaption>
        <p>{ex.metin}</p>
      </figure>
    );
  }
  const head = (mode: string, total?: string) => (
    <figcaption className="exc__head">
      <span>
        <span className="exc__tag">{ui.example}</span>
        <b className="exc__t">{ex.baslik}</b>
        <span className="exc__by">{mode}</span>
      </span>
      {total && <b className="exc__sum num">{money(total)}</b>}
    </figcaption>
  );

  if (ex.tur === "denge") {
    const rows = ex.satirlar ?? [];
    const max = Math.max(...rows.map((r) => Math.abs(r.cents)));
    return (
      <figure className="exc">
        {head(ui.balance)}
        <ul className="exc__net">
          {rows.map((r) => (
            <li className={r.cents > 0 ? "is-pos" : r.cents < 0 ? "is-neg" : "is-zero"} key={r.name}>
              <Avatar name={r.name} />
              <span className="exc__n">{r.name}</span>
              <span className="exc__nb">
                <i style={css({ "--f": (Math.abs(r.cents) / max).toFixed(3) })} />
              </span>
              <b className="num">
                {money(r.text.replace(/^[+\-−]/, ""))}
                <small>{r.cents > 0 ? ` ${ui.owed}` : r.cents < 0 ? ` ${ui.owes}` : ""}</small>
              </b>
            </li>
          ))}
        </ul>
        <p className="exc__txt">{ex.metin}</p>
      </figure>
    );
  }

  const equal = ex.tur === "esit";
  const rows: Amount[] = equal ? (ex.kisiler ?? []).map((name) => ({ name, text: ex.pay ?? "", cents: 1 })) : (ex.paylar ?? []);
  const mode = equal ? ui.equal + (ex.odeyen ? ` · ${ui.paidBy(ex.odeyen)}` : "") : ui.byAmount;
  return (
    <figure className="exc">
      {head(mode, ex.toplam)}
      <div className="exc__bar" aria-hidden="true">
        {rows.map((r, i) => (
          <i key={r.name} style={css({ "--f": equal ? 1 : r.cents / 100, "--c": SEGMENTS[i % SEGMENTS.length], "--n": i })} />
        ))}
      </div>
      <ul className="exc__rows">
        {rows.map((r, i) => (
          <li key={r.name}>
            <Avatar name={r.name} index={i} />
            <span className="exc__n">{r.name}</span>
            <b className="num">{money(r.text)}</b>
          </li>
        ))}
        {(equal ? (ex.haric ?? []) : []).map((name) => (
          <li className="is-out" key={name}>
            <Avatar name={name} />
            <span className="exc__n">{name}</span>
            <b>{ui.notIncluded}</b>
          </li>
        ))}
      </ul>
      <p className="exc__txt">{ex.metin}</p>
    </figure>
  );
}

function GuideBlock({ block, ui }: { block: Block; ui: Ui }) {
  switch (block.kind) {
    case "p":
      return <p>{block.text}</p>;
    case "ornek":
      return <Example ex={block} ui={ui} />;
    case "mesaj":
      // A sent chat bubble with a copy button. `not`: who writes, or when.
      return (
        <figure className="msg">
          {block.not && <figcaption>{block.not}</figcaption>}
          <blockquote>
            <p>{block.metin}</p>
          </blockquote>
          <CopyButton text={block.metin} label={ui.copy} done={ui.copied} />
        </figure>
      );
    case "liste":
      // Boxes can be ticked; nothing is stored.
      return (
        <figure className="chk">
          {block.baslik && <figcaption>{block.baslik}</figcaption>}
          <ul>
            {block.rows.map((row) => (
              <li key={row}>
                <label>
                  <input type="checkbox" />
                  <span className="chk__box">
                    <Icon id="check" />
                  </span>
                  <span>{row}</span>
                </label>
              </li>
            ))}
          </ul>
        </figure>
      );
    case "karar":
      // Decision table: situation, then what to do.
      return (
        <figure className="dec">
          {block.baslik && <figcaption>{block.baslik}</figcaption>}
          <dl>
            {block.rows.map((row) => (
              <div key={row.when}>
                <dt>{row.when}</dt>
                <dd>
                  <Icon id="arrow" />
                  <span>{row.then}</span>
                </dd>
              </div>
            ))}
          </dl>
        </figure>
      );
  }
}

/** A guide page, built from its Markdown file (content/guides/<locale>/<slug>.md). */
export function GuidePage({ guide }: { guide: Guide }) {
  const { locale, meta } = guide;
  const ui = guidesUi[locale].guide;
  const situation = situationNames[locale][meta.situation];
  const guidesPath = pathFor("guides", locale);
  const situationPath = pathFor(`situation-${meta.situation}`, locale);
  const related = meta.related.flatMap((slug) => guideBySlug(locale, slug) ?? []);
  const tool = guideTool[guide.id];
  const prep = meta.type === "hazirlik";

  return (
    <main id="main">
      <JsonLd
        data={[
          articleJsonLd({ title: meta.title, description: meta.summary, path: guide.path, datePublished: PUBLISHED[guide.id] ?? "2026-12-10", locale }),
          breadcrumbJsonLd([
            { name: chrome[locale].nav.guides, path: guidesPath },
            { name: situation, path: situationPath },
            { name: meta.title, path: guide.path },
          ]),
        ]}
      />
      <div className="wrap page">
        <div className="read">
          <header className="page__head rv">
            <nav className="crumb" aria-label={ui.crumb}>
              <ol>
                <li>
                  <Link href={guidesPath}>{chrome[locale].nav.guides}</Link>
                </li>
                <li>
                  <Link href={situationPath}>{situation}</Link>
                </li>
              </ol>
            </nav>
            <h1>{meta.title}</h1>
            <p className="guide__meta">
              {situation} · {guideKind(guide)}
            </p>
          </header>
          <div className="pull rv">
            <div className="pull__txt">
              <h2>{ui.short}</h2>
              <p>{meta.shortAnswer}</p>
              {tool && (
                <Link className="sit__go" href={pathFor(`tool-${tool}`, locale)}>
                  {toolCopy[locale][tool].name}
                  <Icon id="arrow" />
                </Link>
              )}
            </div>
            <div className={`pull__art tone--${situationTone[meta.situation]}`}>
              <Spot id={guide.id} />
            </div>
          </div>
          <article className="guide paper">
            {guide.parts.map((part, i) => {
              const pct = Math.round((100 * (i + 1)) / guide.parts.length);
              return (
                <section className="rule rv" key={part.heading}>
                  <h2>
                    <svg className="rn" viewBox="0 0 44 44" aria-hidden="true">
                      <circle cx="22" cy="22" r="17" fill="none" stroke="var(--lilac-2)" strokeWidth="6" />
                      <circle className="rn__arc" cx="22" cy="22" r="17" fill="none" stroke="var(--purple)" strokeWidth="6" strokeLinecap="round" pathLength="100" strokeDasharray={`${pct} 100`} style={css({ "--len": pct })} transform="rotate(-90 22 22)" />
                      <text x="22" y="22.5" textAnchor="middle" dominantBaseline="central">
                        {i + 1}
                      </text>
                    </svg>
                    <span>{part.heading}</span>
                  </h2>
                  {part.blocks.map((block, n) => (
                    <GuideBlock block={block} ui={ui} key={n} />
                  ))}
                </section>
              );
            })}
            {guide.warn && (
              <aside className="careful rv" aria-labelledby="heads-up">
                <svg viewBox="0 0 44 44" aria-hidden="true">
                  <circle cx="22" cy="22" r="17" fill="none" stroke="currentColor" strokeWidth="6" />
                  <rect x="19.5" y="12" width="5" height="13" rx="2.5" fill="currentColor" />
                  <circle cx="22" cy="31" r="3" fill="currentColor" />
                </svg>
                <div>
                  <h2 id="heads-up">{ui.warn}</h2>
                  <p>{guide.warn}</p>
                </div>
              </aside>
            )}
            {guide.orti && (
              <aside className="ortibox rv" aria-labelledby="in-orti">
                <div className="ortibox__txt">
                  <h2 id="in-orti">{ui.orti}</h2>
                  <p>{guide.orti}</p>
                  <Stores locale={locale} campaign={guide.id} />
                </div>
                <div className="ortibox__shot">
                  <Phone>
                    <Screen name={prep ? "03-group-detail" : "04b-split"} locale={locale} alt={prep ? ui.shots.group : ui.shots.split} />
                  </Phone>
                </div>
              </aside>
            )}
            {guide.follow && (
              <section className="follow rv">
                <h2>{guide.follow.heading}</h2>
                <p>{guide.follow.text}</p>
              </section>
            )}
          </article>
          <section className="related" aria-labelledby="next">
            <h2 id="next">{ui.next}</h2>
            <ul className="gcs gcs--rows">
              {related.map((g, i) => (
                <GuideCard key={g.id} guide={g} index={i} />
              ))}
            </ul>
            <Link className="sit__go" href={guidesPath}>
              {ui.all}
              <Icon id="arrow" />
            </Link>
          </section>
        </div>
      </div>
    </main>
  );
}
