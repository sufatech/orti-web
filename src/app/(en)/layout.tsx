import { SiteDocument } from "@/components/root/SiteDocument";

export { siteMetadata as metadata, siteViewport as viewport } from "@/lib/seo";

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return (
    <SiteDocument lang="en">
      {children}
    </SiteDocument>
  );
}
