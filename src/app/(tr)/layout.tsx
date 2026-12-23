import { SiteDocument } from "@/components/root/SiteDocument";

export { siteMetadata as metadata, siteViewport as viewport } from "@/lib/seo";

export default function TurkishLayout({ children }: { children: React.ReactNode }) {
  return (
    <SiteDocument lang="tr">
      {children}
    </SiteDocument>
  );
}
