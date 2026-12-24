import "@/app/globals.css";
import "@/app/site.css";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Sprite } from "@/components/site/Icon";
import { Reveals } from "@/components/site/Reveals";
import { I18nProvider } from "@/i18n/I18nContext";
import { languages, type GuideLocale } from "@/i18n/translations";
import { siteFonts } from "./fonts";

/**
 * The whole document of a public page. The language comes from the route (one root layout per group:
 * (tr), (en), [lang]), never from the request, so these pages are built once and can be cached.
 *
 * `measure` adds our own visit counter, which a Cloudflare Worker serves on this domain: daily totals, no cookies,
 * no visitor id. It must stay off pages whose address can carry a secret or a personal code: invite and group links
 * (OpenDocument has no counter) and the 404 page, which answers any unknown address.
 */
export function SiteDocument({ lang, children, measure = true }: { lang: GuideLocale; children: React.ReactNode; measure?: boolean }) {
  return (
    <html lang={languages[lang].tag} dir={languages[lang].dir} className={siteFonts}>
      <body className="antialiased min-h-screen flex flex-col bg-surface text-text-main">
        <I18nProvider lang={lang}>
          <div className="site">
            <Sprite />
            <Navbar />
            {children}
            <Footer />
            <Reveals />
          </div>
        </I18nProvider>
        {measure && <script src="/_o/o.js" defer />}
      </body>
    </html>
  );
}
