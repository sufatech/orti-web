import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("terms", "tr");

export default function Page() {
  return <LegalPage doc="terms" locale="tr" />;
}
