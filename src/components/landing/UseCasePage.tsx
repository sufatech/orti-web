import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { Phone } from "@/components/home/Phone";
import { StoreBadges } from "@/components/site/StoreBadges";
import { Icon } from "@/components/site/Icon";
import { cx } from "@/components/site/cx";
import { landing, type LandingId, type LandingScreen } from "@/content/landing";
import { guidesMeta } from "@/content/guides-meta";
import { homeCopy } from "@/content/home";
import { screenSrc, type AppScreen } from "@/content/screens";
import type { Locale } from "@/i18n/translations";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";

/** Which current app screen illustrates each use-case step. */
const SCREEN: Record<LandingScreen, AppScreen> = {
  "add-expense": "add",
  "group-debts": "balances",
  "debt-simplify": "balances",
  "settle-up": "settled",
};

export function UseCasePage({ id, locale }: { id: LandingId; locale: Locale }) {
  const c = landing[id][locale];
  const home = homeCopy[locale];
  const guide = guidesMeta[c.guideId as keyof typeof guidesMeta][locale];
  const homePath = locale === "en" ? "/en" : "/";
  const homeName = locale === "en" ? "Home" : "Ana sayfa";
  const others = (Object.keys(landing) as LandingId[]).filter((o) => o !== id);

  return (
    <main className={cx("page")}>
      <JsonLd
        data={[
          faqJsonLd(c.faq),
          breadcrumbJsonLd([
            { name: homeName, path: homePath },
            { name: c.breadcrumb, path: c.path },
          ]),
        ]}
      />

      <section className={cx("sub-hero")}>
        <div className={cx("hero-bg")} aria-hidden="true">
          <i />
        </div>
        <div className={cx("wrap", "hero-grid")}>
          <div className={cx("hero-copy")}>
            <span className={cx("eyebrow")}>
              <span className={cx("o")} />
              {c.eyebrow}
            </span>
            <h1 className={cx("sub-h1")}>{c.h1}</h1>
            <p className={cx("lead")}>{c.lead}</p>
            <StoreBadges labels={home.store} />
          </div>
          <div className={cx("sub-hero-vis")}>
            <Phone src={screenSrc(SCREEN[c.steps[0].screen], locale)} alt={c.steps[0].alt} priority />
          </div>
        </div>
      </section>

      <section className={cx("section")}>
        <div className={cx("wrap")}>
          <div className={cx("section-head", "rv")}>
            <h2 className={cx("h2")}>{c.stepsTitle}</h2>
          </div>
          <ol className={cx("sub-steps")}>
            {c.steps.map((step, i) => (
              <li key={step.title} className={cx("sub-step", "rv", i === 1 && "d1", i === 2 && "d2")}>
                <span className={cx("num")}>{i + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
                <Phone src={screenSrc(SCREEN[step.screen], locale)} alt={step.alt} />
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={cx("section")}>
        <div className={cx("wrap")}>
          <div className={cx("section-head", "rv")}>
            <h2 className={cx("h2")}>{c.goodTitle}</h2>
          </div>
          <ul className={cx("sub-list", "rv")}>
            {c.good.map((g) => (
              <li key={g}>
                <Icon name="check" />
                {g}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={cx("section")}>
        <div className={cx("wrap", "faq-grid")}>
          <div className={cx("section-head", "rv")} style={{ margin: 0 }}>
            <h2 className={cx("h2")}>{c.faqTitle}</h2>
          </div>
          <div>
            <div className={cx("faq", "rv")}>
              {c.faq.map((f, i) => (
                <details key={f.q} open={i === 0}>
                  <summary>
                    {f.q}
                    <i aria-hidden="true" />
                  </summary>
                  <p className={cx("ans")}>{f.a}</p>
                </details>
              ))}
            </div>
            <nav className={cx("sub-links")}>
              <Link href={guide.path}>
                {locale === "en" ? "Guide: " : "Rehber: "}
                {guide.title}
                <Icon name="arrow" />
              </Link>
              {others.map((o) => (
                <Link key={o} href={landing[o][locale].path}>
                  {landing[o][locale].breadcrumb}
                  <Icon name="arrow" />
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </section>

      <section className={cx("close", "sub-cta")}>
        <div className={cx("wrap")}>
          <div className={cx("close-card")}>
            <div>
              <h2>{c.ctaTitle}</h2>
              <p>{c.ctaBody}</p>
              <StoreBadges labels={home.store} />
            </div>
            <div className={cx("close-vis")}>
              <Phone src={screenSrc("welcome", locale)} alt={home.close.screenAlt} />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
