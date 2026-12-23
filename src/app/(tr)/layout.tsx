import { arabic, cyrillic } from "@/components/root/fonts";
import { turkish } from "@/components/root/font-turkish";
import { SiteDocument } from "@/components/root/SiteDocument";

export { siteMetadata as metadata, siteViewport as viewport } from "@/lib/seo";

export default function TurkishLayout({ children }: { children: React.ReactNode }) {
  return (
    <SiteDocument lang="tr" fonts={`${turkish.variable} ${cyrillic.variable} ${arabic.variable}`}>
      {children}
    </SiteDocument>
  );
}
