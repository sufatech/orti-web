import fs from "node:fs";
import path from "node:path";
import type { Locale } from "@/i18n/translations";
import { siteConfig } from "@/config/site";
import { legalCopy } from "@/content/pages-copy";
import PrivacyTr from "@/content/privacy-policy.mdx";
import PrivacyEn from "@/content/privacy-policy-en.mdx";
import TermsTr from "@/content/terms-of-service.mdx";
import TermsEn from "@/content/terms-of-service-en.mdx";
import { Icon } from "@/components/site/Icon";
import { Toc } from "./Toc";

const DOCS = {
  privacy: { tr: { file: "privacy-policy.mdx", Text: PrivacyTr }, en: { file: "privacy-policy-en.mdx", Text: PrivacyEn } },
  terms: { tr: { file: "terms-of-service.mdx", Text: TermsTr }, en: { file: "terms-of-service-en.mdx", Text: TermsEn } },
};

/** The numbered sections ("## 3. Title") of a legal text, for the contents list. */
function sections(file: string, prefix: string) {
  const source = fs.readFileSync(path.join(process.cwd(), "src/content", file), "utf8");
  return [...source.matchAll(/^## (\d+)\. (.+)$/gm)].map((m) => ({ id: `${prefix}-${m[1]}`, title: m[2] }));
}

/** Section headings get the id the contents list links to ("bolum-3" / "section-3") and can take focus. */
const heading = (prefix: string) =>
  function Heading({ children }: { children?: React.ReactNode }) {
    const n = /^(\d+)\./.exec(String(children))?.[1];
    return (
      <h2 id={n && `${prefix}-${n}`} tabIndex={-1}>
        {children}
      </h2>
    );
  };
const HEADING = { tr: heading(legalCopy.tr.section), en: heading(legalCopy.en.section) };
const Nothing = () => null;

/** Privacy policy and terms: the legal text as written (MDX), in the site's reading layout with a contents list. */
export function LegalPage({ doc, locale }: { doc: keyof typeof DOCS; locale: Locale }) {
  const t = legalCopy[locale];
  const head = t[doc];
  const { file, Text } = DOCS[doc][locale];

  return (
    <main id="main">
      <div className="wrap page">
        <header className="page__head rv">
          <h1>{head.title}</h1>
          {head.sub && <p className="page__sub">{head.sub}</p>}
          <p className="page__meta">{head.meta}</p>
        </header>
        <div className="legal">
          <Toc label={t.contents} items={sections(file, t.section)} />
          <article className="prose paper">
            {doc === "privacy" && (
              <aside className="box" aria-labelledby="brief">
                <h2 id="brief">{t.brief.title}</h2>
                <ul className="ticks">
                  {t.brief.items.map((item) => (
                    <li key={item}>
                      <Icon id="check" />
                      <span>{item}</span>
                    </li>
                  ))}
                  <li>
                    <Icon id="check" />
                    <span>
                      {t.brief.last[0]}
                      <a href={`mailto:${siteConfig.supportEmail}`}>{siteConfig.supportEmail}</a>
                      {t.brief.last[1]}
                    </span>
                  </li>
                </ul>
              </aside>
            )}
            <Text components={{ h2: HEADING[locale], hr: Nothing }} />
          </article>
        </div>
      </div>
    </main>
  );
}
