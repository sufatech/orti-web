import type { Locale } from "@/i18n/translations";
import { siteConfig } from "@/config/site";
import { chrome } from "@/content/chrome";
import { Icon } from "./Icon";

/** The two store buttons. */
export function Stores({ locale }: { locale: Locale }) {
  const t = chrome[locale].store;
  return (
    <div className="stores">
      <a className="store" href={siteConfig.links.appStore}>
        <Icon id="apple" />
        <span>
          <small>{t.appStore}</small>
          <b>App Store</b>
        </span>
      </a>
      <a className="store" href={siteConfig.links.googlePlay}>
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
export function Cta({ locale }: { locale: Locale }) {
  const t = chrome[locale].cta;
  return (
    <section className="panel panel--lilac cta">
      <div className="wrap">
        <h2>{t.title}</h2>
        <p>{t.text}</p>
        <Stores locale={locale} />
      </div>
    </section>
  );
}
