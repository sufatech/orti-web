import { arabic, cyrillic, latin } from "@/components/root/fonts";
import { SiteDocument } from "@/components/root/SiteDocument";

export { siteMetadata as metadata, siteViewport as viewport } from "@/lib/seo";

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return (
    <SiteDocument lang="en" fonts={`${latin.variable} ${cyrillic.variable} ${arabic.variable}`}>
      {children}
    </SiteDocument>
  );
}
