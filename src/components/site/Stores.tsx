import type { GuideLocale } from "@/i18n/translations";
import { storeLinks } from "@/lib/store-links";
import { chrome } from "@/content/chrome";
import { Icon } from "./Icon";

/** The two store buttons. `campaign` tags the links on the guides (see lib/store-links). */
export function Stores({ locale, campaign }: { locale: GuideLocale; campaign?: string }) {
  const t = chrome[locale].store;
  const links = storeLinks(campaign);
  return (
    <div className="stores">
      <a className="store" href={links.appStore}>
        <Icon id="apple" />
        <span>
          <small>{t.appStore}</small>
          <b>App Store</b>
        </span>
      </a>
      <a className="store" href={links.googlePlay}>
        <Icon id="play" />
        <span>
          <small>{t.googlePlay}</small>
          <b>Google Play</b>
        </span>
      </a>
    </div>
  );
}

/** The closing "download" panel of the inner pages. */
export function Cta({ locale, campaign }: { locale: GuideLocale; campaign?: string }) {
  const t = chrome[locale].cta;
  return (
    <section className="panel panel--lilac cta">
      <div className="wrap">
        <h2>{t.title}</h2>
        <p>{t.text}</p>
        <Stores locale={locale} campaign={campaign} />
      </div>
    </section>
  );
}
