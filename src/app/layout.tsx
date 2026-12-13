import type { Metadata, Viewport } from "next";
import { Manrope, Noto_Sans_Arabic, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { headers } from "next/headers";
import { I18nProvider } from "@/i18n/I18nContext";
import { isGuideLocale, languages } from "@/i18n/translations";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

// Plus Jakarta Sans has no Russian or Arabic letters. These two fill in for them (see site.css); they are
// not preloaded, so only a page that shows such letters downloads them.
const cyrillic = Manrope({ variable: "--font-cyrillic", subsets: ["cyrillic"], display: "swap", preload: false });
const arabic = Noto_Sans_Arabic({ variable: "--font-arabic", subsets: ["arabic"], display: "swap", preload: false });

export const viewport: Viewport = {
  themeColor: "#630ED4",
};

export const metadata: Metadata = {
  title: "Orti | Ortak Harcama ve Grup Bütçe Yönetimi",
  description: "Orti ile ev arkadaşlarınızla, tatil grubunuzla veya ailenizle ortak harcamalarınızı kolayca takip edin ve adil bir şekilde bölüşün.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "https://orti.app"),
  // Smart banner only when the numeric App Store id is configured.
  ...(siteConfig.appleAppId ? { other: { "apple-itunes-app": `app-id=${siteConfig.appleAppId}` } } : {}),
  openGraph: {
    title: "Orti | Ortak Harcama ve Grup Bütçe Yönetimi",
    description: "Ortak harcamalarınızı kolayca takip edin ve adil bir şekilde bölüşün.",
    url: "https://orti.app",
    siteName: "Orti",
    locale: "tr_TR",
    type: "website",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const h = await headers();
  const forced = h.get("x-locale");
  const forcedLocale = isGuideLocale(forced) ? forced : undefined;
  const language = languages[forcedLocale ?? "tr"];
  return (
    <html lang={language.tag} dir={language.dir} className={`${plusJakartaSans.variable} ${cyrillic.variable} ${arabic.variable}`}>
      <body className="antialiased min-h-screen flex flex-col bg-surface text-text-main">
        <I18nProvider forcedLocale={forcedLocale}>
          {children}
        </I18nProvider>
      </body>
    </html>
  );
}
